import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useState } from 'react';
import { API_URL } from '../../config';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const QuickReportModal = ({ isOpen, onClose, onSuccess }) => {
  const { token, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    location: '',
    cases: 1,
    registered: 0,
    severity: 'Low',
    state: 'Assam'
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.location.trim()) {
      alert('Please enter a location');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(`${API_URL}/api/reports`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          location: form.location,
          severity: form.severity,
          symptoms: ['Fever'],
          count: form.cases,
          registeredCases: form.registered,
          state: form.state,
          waterSource: 'Other'
        })
      });

      const data = await res.json();

      if (res.ok) {
        onClose();
        setForm({ location: '', cases: 1, registered: 0, severity: 'Low', state: 'Assam' });
        onSuccess();
        alert('Report added successfully!');
      } else if (res.status === 401) {
        onClose();
        logout();
        alert('Your session has expired. Please login again to continue.');
        navigate('/login');
      } else {
        alert(`Failed to add report: ${data.error}`);
      }
    } catch (err) {
      console.error('Error adding report:', err);
      alert(`Error adding report: ${err.message}`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="modal-content"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Quick Add Case</h3>
              <button onClick={onClose} className="btn-icon-only">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Village/Location</label>
                <input
                  type="text"
                  className="form-input"
                  required
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  placeholder="e.g., Guwahati"
                  autoFocus
                />
              </div>

              <div className="form-group">
                <label className="form-label">State</label>
                <select
                  className="form-input"
                  value={form.state}
                  onChange={(e) => setForm({ ...form, state: e.target.value })}
                >
                  <option value="Assam">Assam</option>
                  <option value="Arunachal Pradesh">Arunachal Pradesh</option>
                  <option value="Manipur">Manipur</option>
                  <option value="Meghalaya">Meghalaya</option>
                  <option value="Mizoram">Mizoram</option>
                  <option value="Nagaland">Nagaland</option>
                  <option value="Sikkim">Sikkim</option>
                  <option value="Tripura">Tripura</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Total Cases</label>
                <input
                  type="number"
                  min="1"
                  className="form-input"
                  value={form.cases}
                  onChange={(e) => setForm({ ...form, cases: parseInt(e.target.value) || 1 })}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Registered Cases</label>
                <input
                  type="number"
                  min="0"
                  className="form-input"
                  value={form.registered}
                  onChange={(e) => setForm({ ...form, registered: parseInt(e.target.value) || 0 })}
                />
                <small style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.25rem', display: 'block' }}>
                  Officially registered with health authorities
                </small>
              </div>

              <div className="form-group">
                <label className="form-label">Severity</label>
                <select
                  className="form-input"
                  value={form.severity}
                  onChange={(e) => setForm({ ...form, severity: e.target.value })}
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                style={{ width: '100%' }}
                disabled={submitting}
              >
                {submitting ? 'Adding...' : 'Add Case'}
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default QuickReportModal;
