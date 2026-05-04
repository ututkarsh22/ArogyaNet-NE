require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { connectDB } = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const reportRoutes = require('./routes/reportRoutes');
const contactRoutes = require('./routes/contactRoutes');
const alertRoutes = require('./routes/alertRoutes');
const supportRoutes = require('./routes/supportRoutes');
const statsRoutes = require('./routes/statsRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(
  cors({
    origin: [
      'https://smart-health-pi.vercel.app',
      'https://smart-health-na9jmbqp2-adityavermaasn02-4985s-projects.vercel.app',
      'http://localhost:5173'
    ],
    credentials: true,
  })
);
app.use(express.json());

app.get('/', (req, res) => {
  res.send(`
        <div style="font-family: sans-serif; text-align: center; padding: 50px;">
            <h1 style="color: #059669;">Smart Health API is Running 🚀</h1>
            <p>Environment: <strong>${process.env.NODE_ENV || 'development'}</strong></p>
            <p>Database Mode: <strong>${require('./config/db').isMongoConnected() ? 'MongoDB' : 'Local JSON'}</strong></p>
        </div>
    `);
});

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/contacts', contactRoutes);
app.use('/api/alerts', alertRoutes);
app.use('/api/support', supportRoutes);
app.use('/api/stats', statsRoutes);

connectDB();

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});
