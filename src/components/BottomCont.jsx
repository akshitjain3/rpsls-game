import { motion, AnimatePresence } from "motion/react";
import GameButton from "./GameButton";
import { useState, useEffect } from "react";

const buttonMotionVariants = {
  hover: {
    rotate: 45,
    scale: 1.05,
    boxShadow: "var(--button-shadow)",
    transition: { duration: 0.3, ease: "easeInOut" },
  },
  initial: {
    y: "100vh",
  },
  animate: (i) => ({
    y: 0,
    transition: { duration: 0.6, type: "spring", delay: 0.05 * i },
  }),
};

const houseChoices = ["rock", "paper", "scissors", "spock", "lizard"];

const BottomCont = ({ score, setScore }) => {
  const [playMode, setPlayMode] = useState(false);
  const [houseChoice, setHouseChoice] = useState(null);
  const [userChoice, setUserChoice] = useState(null);
  const [houseFinal, setHouseFinal] = useState(false);
  const [animationKey, setAnimationKey] = useState(0);
  const [winner, setWinner] = useState(null);
  const selectRandomHouseChoice = () => {
    for (let index = 0; index < 10; index++) {
      const randomChoice = Math.floor(Math.random() * houseChoices.length);
      if (index === 0) {
        setHouseChoice(houseChoices[randomChoice]);
        continue;
      }
      setTimeout(() => {
        setHouseChoice(houseChoices[randomChoice]);
        setAnimationKey((old) => old + 1);
        if (index === 9) setHouseFinal(true);
      }, index * 400);
    }
  };

  const playAgain = () => {
    setPlayMode(false);
    setUserChoice(null);
    setHouseChoice(null);
    setHouseFinal(false);
    setWinner(null);
  };

  const checkWinner = () => {
    switch (userChoice) {
      case "rock":
        if (houseChoice === "lizard" || houseChoice === "scissors") {
          setWinner("user");
          setScore((old) => old + 1);
        } else if (houseChoice === "paper" || houseChoice === "spock") {
          setWinner("house");
          setScore(0);
        } else setWinner("draw");
        break;
      case "paper":
        if (houseChoice === "rock" || houseChoice === "spock") {
          setWinner("user");
          setScore((old) => old + 1);
        } else if (houseChoice === "scissors" || houseChoice === "lizard") {
          setWinner("house");
          setScore(0);
        } else setWinner("draw");
        break;
      case "scissors":
        if (houseChoice === "paper" || houseChoice === "lizard") {
          setWinner("user");
          setScore((old) => old + 1);
        } else if (houseChoice === "rock" || houseChoice === "spock") {
          setWinner("house");
          setScore(0);
        } else setWinner("draw");
        break;
      case "spock":
        if (houseChoice === "scissors" || houseChoice === "rock") {
          setWinner("user");
          setScore((old) => old + 1);
        } else if (houseChoice === "paper" || houseChoice === "lizard") {
          setWinner("house");
          setScore(0);
        } else setWinner("draw");
        break;
      case "lizard":
        if (houseChoice === "spock" || houseChoice === "paper") {
          setWinner("user");
          setScore((old) => old + 1);
        } else if (houseChoice === "rock" || houseChoice === "scissors") {
          setWinner("house");
          setScore(0);
        } else setWinner("draw");
        break;
      default:
        console.log("invalid user choice");
        break;
    }
  };

  useEffect(() => {
    if (userChoice) {
      selectRandomHouseChoice();
    }
  }, [userChoice]);

  useEffect(() => {
    if (userChoice && houseChoice && houseFinal) {
      setTimeout(checkWinner, 300);
    }
  }, [houseFinal]);

  return (
    <div
      id="bottom-cont"
      className="grow flex items-center justify-center mb-8 md:mb-16 lg:mb-0"
    >
      {!playMode ? (
        <div id="initial-select-cont" className="py-8">
          <div className="w-[280px] sm:w-[440px] aspect-329/313 bg-[url('images/bg-pentagon.svg')] bg-no-repeat bg-center bg-contain">
            <div className="flex flex-col h-full">
              <div className="flex-1 grow flex justify-center -translate-y-[10%]">
                <GameButton
                  type="rock"
                  buttonMotionVariants={buttonMotionVariants}
                  custom={0}
                  setPlayMode={setPlayMode}
                  setUserChoice={setUserChoice}
                />
              </div>
              <div className="flex-1 grow flex justify-between -translate-y-[20%]">
                <GameButton
                  type="spock"
                  buttonMotionVariants={buttonMotionVariants}
                  custom={1}
                  setPlayMode={setPlayMode}
                  setUserChoice={setUserChoice}
                  classNames={"translate-x-[-20%]"}
                />
                <GameButton
                  type="paper"
                  buttonMotionVariants={buttonMotionVariants}
                  custom={2}
                  setPlayMode={setPlayMode}
                  setUserChoice={setUserChoice}
                  classNames={"translate-x-[20%]"}
                />
              </div>
              <div className="flex-1 grow flex justify-evenly translate-y-[10%]">
                <GameButton
                  type="lizard"
                  buttonMotionVariants={buttonMotionVariants}
                  custom={3}
                  setPlayMode={setPlayMode}
                  setUserChoice={setUserChoice}
                  classNames={"translate-x-[-15%]"}
                />
                <GameButton
                  type="scissors"
                  buttonMotionVariants={buttonMotionVariants}
                  custom={4}
                  setPlayMode={setPlayMode}
                  setUserChoice={setUserChoice}
                  classNames={"translate-x-[15%]"}
                />
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div
          id="play-cont"
          className="py-8 lg:mt-8 px-4 sm:px-8 lg:px-4 grow flex flex-col justify-evenly"
        >
          <div className="flex justify-between grow">
            <GameButton
              type={userChoice}
              buttonMotionVariants={buttonMotionVariants}
              whileHover={""}
              setPlayMode={setPlayMode}
              setUserChoice={setUserChoice}
              setSize={false}
              classNames={`h-35 sm:h-50 lg:h-70 relative ${
                winner === "user" ? "shadow-[var(--button-shadow)]" : ""
              }`}
              imageClasses={`aspect-square sm:w-25`}
              transition={{ duration: 0.3 }}
              onClick={() => {}}
            >
              <p className="absolute -top-6 md:-top-10 left-[50%] translate-[-50%] text-2xl sm:text-4xl font-bold text-white tracking-wider uppercase text-nowrap">
                You Picked
              </p>
            </GameButton>
            {winner && (
              <motion.div
                className="hidden lg:flex justify-center items-center flex-col gap-4 self-center mt-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
              >
                <p className="text-5xl font-bold tracking-wider text-white uppercase">
                  {winner === "user"
                    ? "You win"
                    : winner === "house"
                    ? "You lose"
                    : "It's a draw"}
                </p>
                <button
                  onClick={playAgain}
                  className="cursor-pointer uppercase rounded-md px-8 py-2 bg-white text-[var(--score-text)] text-xl border-2 font-bold tracking-wider transition-all duration-200 hover:text-white hover:bg-transparent hover:border-white"
                >
                  Play Again
                </button>
              </motion.div>
            )}
            <AnimatePresence mode="wait">
              <GameButton
                type={houseChoice}
                buttonMotionVariants={buttonMotionVariants}
                initial={{ x: "var(--house-choice-initialX)", opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                whileHover={""}
                exit={{ x: "var(--house-choice-endX)", opacity: 0 }}
                transition={{ duration: 0.2 }}
                key={`${houseChoice}-${animationKey}`}
                setPlayMode={setPlayMode}
                setUserChoice={setUserChoice}
                setSize={false}
                classNames={`h-35 sm:h-50 lg:h-70 relative ${
                  winner === "house" ? "shadow-[var(--button-shadow)]" : ""
                }`}
                imageClasses={`aspect-square sm:w-25`}
                onClick={() => {}}
              >
                {houseFinal && (
                  <p className="absolute -top-6 md:-top-10 left-[50%] translate-[-50%] text-2xl sm:text-4xl font-bold text-white tracking-wider uppercase text-nowrap">
                    House Picked
                  </p>
                )}
              </GameButton>
            </AnimatePresence>
          </div>
          {winner && (
            <motion.div
              className="flex justify-center items-center flex-col gap-4 self-center mt-8 lg:hidden"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
            >
              <p className="text-5xl font-bold tracking-wider text-white uppercase">
                {winner === "user"
                  ? "You win"
                  : winner === "house"
                  ? "You lose"
                  : "It's a draw"}
              </p>
              <button
                onClick={playAgain}
                className="cursor-pointer uppercase rounded-md px-8 py-2 bg-white text-[var(--score-text)] text-xl border-2 font-bold tracking-wider transition-all duration-200 hover:text-white hover:bg-transparent hover:border-white"
              >
                Play Again
              </button>
            </motion.div>
          )}
        </div>
      )}
    </div>
  );
};

export default BottomCont;
