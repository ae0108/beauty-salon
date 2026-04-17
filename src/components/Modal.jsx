import { motion } from 'framer-motion';

const Modal = ({ isOpen, onClose, children }) => {
  if (!isOpen) return null;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      onClick={onClose}
    >
      <div className="bg-white p-8 rounded-lg max-w-md w-full" onClick={(e) => e.stopPropagation()}>
        {children}
        <button onClick={onClose} className="mt-4 text-accent">Закрыть</button>
      </div>
    </motion.div>
  );
};

export default Modal;