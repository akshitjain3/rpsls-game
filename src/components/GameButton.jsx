import { motion } from "motion/react";
import React from "react";

const GameButton = React.memo(
  ({
    buttonMotionVariants,
    setPlayMode,
    setUserChoice,
    type,
    classNames = "",
    setSize = true,
    insideClassNames = "",
    imageClasses = "",
    custom = 0,
    children,
    ...props
  }) => {
    return (
      <motion.button
        className={`rounded-full aspect-square ${
          setSize ? "h-25 sm:h-38" : ""
        } p-3 sm:p-4 lg:p-5 cursor-pointer ${classNames}`}
        style={{
          backgroundImage: `var(--${type}-gradient)`,
        }}
        variants={buttonMotionVariants}
        initial="initial"
        animate="animate"
        custom={custom}
        whileHover="hover"
        onClick={() => {
          setUserChoice(type);
          setPlayMode(true);
        }}
        {...props}
      >
        {children}
        <div
          className={`bg-white rounded-full h-full w-full flex justify-center items-center p-5 shadow-[var(--inner-shadow)] ${insideClassNames}`}
        >
          <img src={`images/icon-${type}.svg`} className={imageClasses} />
        </div>
      </motion.button>
    );
  }
);

export default GameButton;
