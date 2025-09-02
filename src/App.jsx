import { useEffect, useState } from "react";
import "./App.css";
import { AnimatePresence, motion } from "motion/react";
import Rules from "./components/Rules";
import BottomCont from "./components/BottomCont";

function App() {
  const [score, setScore] = useState(0);
  const [showRules, setShowRules] = useState(false);

  return (
    <div className="w-screen min-h-screen px-6 py-12 sm:p-8 flex justify-center bg-[image:var(--main-bg)]">
      <div id="play-area" className={`max-w-240 w-full flex flex-col relative`}>
        <motion.div
          id="top-cont"
          className="border-3 w-full rounded-lg px-4 py-2 sm:px-6 sm:py-4 flex justify-between border-[var(--header-outline)]"
          initial={{ y: "100%", opacity: 0 }}
          animate={{
            y: 0,
            opacity: 1,
            transition: { duration: 0.4, type: "spring" },
          }}
        >
          <img src="images/logo-bonus.svg" className="h-22 sm:h-27" />
          <div className="w-22 sm:w-27 aspect-square py-3 bg-white rounded-sm flex flex-col items-center justify-between">
            <p className="text-sm sm:text-lg text-[var(--score-text)] font-semibold">
              SCORE
            </p>
            <p className="text-4xl font-bold sm:text-6xl text-[var(--dark-text)]">
              {score}
            </p>
          </div>
        </motion.div>
        <BottomCont score={score} setScore={setScore} />
        <motion.button
          whileHover={{
            scale: 1.02,
            transition: { duration: 0.2, ease: "easeInOut" },
          }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowRules(true)}
          className="cursor-pointer hover:shadow-[0_0_5px_0_white] border-3 border-[var(--header-outline)] px-6 py-2 rounded-md tracking-wider grow-0 self-center lg:self-end lg:translate-y-[-25%] text-xl font-semibold text-white"
        >
          RULES
        </motion.button>
      </div>
      <AnimatePresence>
        {showRules && <Rules setScore={setScore} setShowRules={setShowRules} />}
      </AnimatePresence>
    </div>
  );
}

export default App;
