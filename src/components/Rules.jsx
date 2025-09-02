import { motion } from "motion/react";

const Rules = ({ setScore, setShowRules }) => {
  return (
    <motion.div
      className="fixed inset-0 flex justify-center items-center"
      initial={{ y: "100vh", opacity: 0 }}
      animate={{
        y: 0,
        opacity: 1,
        transition: { duration: 0.8, ease: "easeInOut", type: "spring" },
      }}
      exit={{
        opacity: 0,
        transition: { duration: 0.8, ease: "easeInOut", type: "spring" },
      }}
    >
      <div className="flex flex-col p-8 gap-8 rounded-lg bg-white">
        <div className="flex justify-between items-center">
          <p className="text-3xl text-[var(--dark-text)] font-bold">RULES</p>
          <img
            src="images/icon-close.svg"
            onClick={() => setShowRules(false)}
            className="rounded-full aspect-square h-10 p-2 cursor-pointer hover:rotate-180 transition-all duration-400 ease-in-out hover:bg-gray-200 text-gray-300"
          />
        </div>
        <img src="images/image-rules-bonus.svg" />
        <motion.button
          onClick={() => {
            setScore(0);
            setShowRules(false);
          }}
          whileHover={{ scale: 1.02 }}
          className="px-6 py-2 cursor-pointer rounded-lg border-3 border-[var(--dark-text)] text-[var(--dark-text)] tracking-wider font-bold self-center"
        >
          RESET SCORE
        </motion.button>
      </div>
    </motion.div>
  );
};

export default Rules;
