const nodemailer = require('nodemailer');
const User = require('../models/User');
const ContactGroup = require('../models/ContactGroup');
const { ROLES } = require('../auth');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'purnavidyadharg@gmail.com',
    pass: 'ivgw udsg aoic bxxg',
  },
});

const normalizeEmailRecipients = (emailSet, emails = []) => {
  emails.forEach((email) => {
    const clean = (email || '').trim();
    if (clean && clean.includes('@')) {
      emailSet.add(clean);
    }
  });
};

exports.mockBroadcast = async (alert, channels, audience) => {
  const summary = {
    totalSent: 0,
    recipientTypeCount: { community: 0, health_worker: 0, admin: 0 },
    sentAt: new Date(),
    manualRecipients: { phones: 0, emails: 0 },
    groupRecipients: 0,
  };

  try {
    let query = {};
    if (audience === 'affected_area' || audience === 'district') {
      query = { location: { $regex: new RegExp(alert.location, 'i') } };
    }

    const users = await User.find(query).select('email role');
    const emailRecipients = new Set();

    users.forEach((u) => {
      if (u.email && u.email.includes('@')) {
        emailRecipients.add(u.email);
      }
      if (summary.recipientTypeCount[u.role] !== undefined) {
        summary.recipientTypeCount[u.role] += 1;
      } else if (u.role === ROLES.NATIONAL_ADMIN) {
        summary.recipientTypeCount.admin += 1;
      }
    });

    summary.totalSent = users.length;

    if (alert.manualEmails && alert.manualEmails.length > 0) {
      summary.manualRecipients.emails = alert.manualEmails.length;
      normalizeEmailRecipients(emailRecipients, alert.manualEmails);
      summary.totalSent += alert.manualEmails.length;
    }

    if (alert.targetGroups && alert.targetGroups.length > 0) {
      const groups = await ContactGroup.find({ _id: { $in: alert.targetGroups } });
      groups.forEach((group) => {
        summary.groupRecipients += group.contacts.length;
        normalizeEmailRecipients(emailRecipients, group.contacts);
      });
      summary.totalSent += summary.groupRecipients;
    }

    if (emailRecipients.size > 0 && channels && channels.includes('email')) {
      const emailList = Array.from(emailRecipients);
      await Promise.all(
        emailList.map(async (toEmail) => {
          try {
            await transporter.sendMail({
              from: '"Smart Health Alert" <purnavidyadharg@gmail.com>',
              to: toEmail,
              subject: `🚨 ${alert.level.toUpperCase()} ALERT: ${alert.location}`,
              html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
                  <div style="background: ${
                    alert.level === 'critical' || alert.level === 'Red'
                      ? '#ef4444'
                      : alert.level === 'high' || alert.level === 'Orange'
                      ? '#f97316'
                      : '#f59e0b'
                  }; padding: 25px; text-align: center;">
                    <h1 style="color: white; margin: 0; font-size: 24px; text-transform: uppercase;">${alert.level} Health Alert</h1>
                  </div>
                  <div style="padding: 30px; background: #ffffff;">
                    <h2 style="margin-top: 0; color: #1e293b; font-size: 20px;">Alert for ${alert.location}</h2>
                    <p style="font-size: 16px; color: #475569; line-height: 1.6; background: #f8fafc; padding: 15px; border-radius: 8px; border-left: 4px solid #cbd5e1;">${alert.message}</p>
                    <div style="margin-top: 30px; padding: 15px; border-top: 1px solid #e2e8f0; font-size: 13px; color: #64748b; display: flex; justify-content: space-between;">
                      <span><strong>Date:</strong> ${new Date().toLocaleDateString()}</span>
                      <span><strong>Source:</strong> Health Department</span>
                    </div>
                  </div>
                  <div style="background: #f1f5f9; padding: 12px; text-align: center; border-top: 1px solid #e2e8f0; font-size: 11px; color: #94a3b8;">Sent via Smart Health System</div>
                </div>
              `,
            });
          } catch (err) {
            console.error(`[Email Service] Failed to send to ${toEmail}:`, err.message);
          }
        })
      );
    }
  } catch (error) {
    console.error('[BROADCAST SYSTEM] Error:', error);
  }

  return summary;
};
