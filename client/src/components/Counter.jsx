import { useEffect, useRef } from 'react';
import { animate } from 'framer-motion';

const Counter = ({ from = 0, to }) => {
  const nodeRef = useRef();

  useEffect(() => {
    const node = nodeRef.current;
    const controls = animate(from, to, {
      duration: 1.5,
      onUpdate(value) {
        node.textContent = value.toFixed(0);
      }
    });
    return () => controls.stop();
  }, [from, to]);

  return <span ref={nodeRef} />;
};

export default Counter;
