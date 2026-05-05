import { motion } from 'framer-motion';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { BarChart as BarChartIcon, Plus, FileText } from 'lucide-react';
import CustomTooltip from './CustomTooltip';

const BarChartCard = ({ 
  data, 
  isNationalAdmin, 
  onAddClick, 
  onDeleteLocation, 
  isHealthWorker 
}) => {
  return (
    <motion.div 
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="glass-panel card" 
      style={{ padding: '1.5rem' }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{ padding: '0.5rem', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '0.5rem' }}>
            <BarChartIcon size={20} color="#10b981" />
          </div>
          <div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.25rem' }}>
              Village Health Status
            </h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Top 10 affected locations</p>
          </div>
        </div>
        {isHealthWorker && (
          <motion.button
            className="btn btn-primary"
            style={{ padding: '0.5rem 1rem', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onAddClick}
          >
            <Plus size={16} />
            Add Case
          </motion.button>
        )}
      </div>

      <div style={{ height: '300px' }}>
        {data && data.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 70 }}>
              <defs>
                <linearGradient id="casesGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10b981" stopOpacity={0.9} />
                  <stop offset="100%" stopColor="#059669" stopOpacity={0.7} />
                </linearGradient>
                <linearGradient id="registeredGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0ea5e9" stopOpacity={0.9} />
                  <stop offset="100%" stopColor="#0284c7" stopOpacity={0.7} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" strokeOpacity={0.2} />
              <XAxis
                dataKey="name"
                angle={-45}
                textAnchor="end"
                height={80}
                interval={0}
                tick={{ fill: 'var(--text-main)', fontSize: 11, fontWeight: 500 }}
                stroke="var(--border-color)"
              />
              <YAxis
                tick={{ fill: 'var(--text-main)', fontSize: 12 }}
                stroke="var(--border-color)"
                allowDecimals={false}
              />
              <Tooltip 
                content={<CustomTooltip isNationalAdmin={isNationalAdmin} />} 
                cursor={{ fill: 'rgba(16, 185, 129, 0.05)' }} 
              />
              <Bar
                dataKey="cases"
                fill="url(#casesGradient)"
                radius={[8, 8, 0, 0]}
                name="Total Cases"
                onClick={(data) => onDeleteLocation(data.name)}
                cursor={isNationalAdmin ? 'pointer' : 'default'}
              />
              <Bar
                dataKey="registered"
                fill="url(#registeredGradient)"
                radius={[8, 8, 0, 0]}
                name="Registered"
                onClick={(data) => onDeleteLocation(data.name)}
                cursor={isNationalAdmin ? 'pointer' : 'default'}
              />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div style={{
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--text-muted)'
          }}>
            <FileText size={56} opacity={0.3} />
            <p style={{ marginTop: '1rem', fontWeight: 600 }}>No data available</p>
            <p style={{ fontSize: '0.9rem', opacity: 0.7 }}>Submit reports to see statistics</p>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default BarChartCard;
