import { motion } from "framer-motion";

const FloatingDonut = () => {
  return (
    <>
      <motion.div
        animate={{
          y: [0, -20, 0],
          rotate: [0, 10, -10, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="fixed top-20 right-10 text-8xl opacity-20 pointer-events-none hidden lg:block z-50"
      >
        🍩
      </motion.div>

      <motion.div
        animate={{
          y: [0, 20, 0],
          rotate: [0, -10, 10, 0],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
        className="fixed bottom-40 left-10 text-6xl opacity-15 pointer-events-none hidden lg:block z-50"
      >
        🧁
      </motion.div>

      <motion.div
        animate={{
          y: [0, -15, 0],
          x: [0, 10, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
        className="fixed top-1/2 right-20 text-5xl opacity-10 pointer-events-none hidden lg:block z-50"
      >
        ✨
      </motion.div>
    </>
  );
};

export default FloatingDonut;
