import { motion } from 'framer-motion';
import { Mountain } from 'lucide-react';

const HeroSection = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="hero-section"
      style={{
        position: 'relative',
        padding: '3.5rem 2.5rem',
        borderRadius: '1.5rem',
        marginBottom: '2.5rem',
        textAlign: 'center',
        border: '1px solid rgba(16, 185, 129, 0.2)',
        boxShadow: '0 20px 40px -10px rgba(0, 0, 0, 0.3)',
        overflow: 'hidden',
        minHeight: '400px'
      }}
    >
      {/* Video Background */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        overflow: 'hidden'
      }}>
        <video
          autoPlay
          muted
          playsInline
          ref={(el) => {
            if (el) {
              el.playbackRate = 0.9;
              el.ontimeupdate = () => {
                if (el.duration && el.currentTime > el.duration - 3) {
                  el.currentTime = 3;
                }
              };
            }
          }}
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            minWidth: '100%',
            minHeight: '100%',
            width: 'auto',
            height: 'auto',
            transform: 'translate(-50%, -50%)',
            objectFit: 'cover',
            opacity: 0.85
          }}
        >
          <source src={`${import.meta.env.BASE_URL}videos/ne-nature.mp4#t=3`} type="video/mp4" />
        </video>
      </div>

      {/* Gradient Overlay */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(to bottom, rgba(6, 78, 59, 0.3), rgba(6, 78, 59, 0.5))',
        zIndex: 1,
        pointerEvents: 'none'
      }} />

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 2 }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.5rem 1rem',
            background: 'rgba(255, 255, 255, 0.15)',
            backdropFilter: 'blur(4px)',
            borderRadius: '2rem',
            marginBottom: '1.5rem',
            border: '1px solid rgba(255, 255, 255, 0.2)'
          }}
        >
          <Mountain size={16} color="#34d399" />
          <span style={{ fontSize: '0.875rem', fontWeight: 600, color: '#ecfdf5' }}>
            Northeast India Health Initiative
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          style={{
            fontSize: '3.5rem',
            fontWeight: 800,
            marginBottom: '1rem',
            background: 'linear-gradient(to right, #ffffff, #a7f3d0)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            textShadow: '0 4px 12px rgba(0,0,0,0.1)'
          }}
        >
          Smart Health Dashboard
        </motion.h1>

        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          style={{
            maxWidth: '650px',
            margin: '0 auto',
            fontSize: '1.05rem',
            lineHeight: '1.6',
            color: '#d1fae5',
            fontWeight: 500,
            textShadow: '0 2px 8px rgba(0, 0, 0, 0.3)'
          }}
        >
          Real-time monitoring and early warning system for water-borne diseases across rural communities
        </motion.p>
      </div>
    </motion.div>
  );
};

export default HeroSection;
