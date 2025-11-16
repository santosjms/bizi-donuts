import { motion } from "framer-motion";

const Sprinkles = () => {
  const colors = [
    "bg-primary",
    "bg-secondary",
    "bg-accent",
    "bg-mint",
    "bg-sky",
  ];

  const sprinkles = Array.from({ length: 25 }, (_, i) => ({
    id: i,
    color: colors[Math.floor(Math.random() * colors.length)],
    left: `${Math.random() * 100}%`,
    delay: Math.random() * 10,
    duration: 8 + Math.random() * 4,
  }));

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {sprinkles.map((sprinkle) => (
        <motion.div
          key={sprinkle.id}
          className={`absolute w-2 h-4 rounded-full ${sprinkle.color} opacity-60`}
          style={{ left: sprinkle.left, top: "-50px" }}
          animate={{
            y: ["0vh", "110vh"],
            rotate: [0, 360],
            opacity: [10, 10, 10, 10],
          }}
          transition={{
            duration: sprinkle.duration,
            repeat: Infinity,
            delay: sprinkle.delay,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
};

export default Sprinkles;
