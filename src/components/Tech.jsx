import { FaNodeJs, FaJava, FaDocker } from "react-icons/fa";
import { RiReactjsLine } from "react-icons/ri";
import {
  SiExpress,
  SiMongodb,
  SiPostman,
  SiSelenium,
  SiNextdotjs,
} from "react-icons/si";
import { TbBrandCpp, TbBrandFramerMotion } from "react-icons/tb";
import { motion } from "framer-motion";
import { IoLogoJavascript } from "react-icons/io5";

// Alternating wave motion
const iconVariants = (duration, index) => {
  const isEven = index % 2 === 0;

  return {
    initial: {
      y: isEven ? -10 : 10,
    },

    animate: {
      y: isEven ? [10, -10] : [-10, 10],
      transition: {
        duration,
        ease: "easeInOut",
        repeat: Infinity,
        repeatType: "reverse",
      },
    },
  };
};

const Tech = () => {
  return (
    <div className="border-b border-neutral-800 pb-24">
      <motion.h2
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: -100 }}
        transition={{ duration: 1.5 }}
        className="my-20 text-center text-4xl"
      >
        Technologies
      </motion.h2>

      <motion.div
        whileInView={{ opacity: 1, x: 0 }}
        initial={{ opacity: 0, x: -100 }}
        transition={{ duration: 1.5 }}
        className="flex flex-wrap items-center justify-center gap-4"
      >
        {/* Java */}
        <motion.div
          variants={iconVariants(5, 0)}
          initial="initial"
          animate="animate"
          className="rounded-2xl border-4 border-neutral-800 p-4"
        >
          <FaJava className="text-7xl text-sky-700" title="Java" />
        </motion.div>

        {/* Next.js */}
        <motion.div
          variants={iconVariants(2.5, 1)}
          initial="initial"
          animate="animate"
          className="rounded-2xl border-4 border-neutral-800 p-4"
        >
          <SiNextdotjs className="text-7xl text-gray-300" title="Next.js" />
        </motion.div>

        {/* React */}
        <motion.div
          variants={iconVariants(1.5, 2)}
          initial="initial"
          animate="animate"
          className="rounded-2xl border-4 border-neutral-800 p-4"
        >
          <RiReactjsLine className="text-7xl text-cyan-400" title="React" />
        </motion.div>

        {/* JavaScript */}
        <motion.div
          variants={iconVariants(1.5, 3)}
          initial="initial"
          animate="animate"
          className="rounded-2xl border-4 border-neutral-800 p-4"
        >
          <IoLogoJavascript
            className="text-7xl text-yellow-400"
            title="JavaScript"
          />
        </motion.div>

        {/* Express */}
        <motion.div
          variants={iconVariants(1.5, 4)}
          initial="initial"
          animate="animate"
          className="rounded-2xl border-4 border-neutral-800 p-4"
        >
          <SiExpress className="text-7xl text-gray-400" title="Express" />
        </motion.div>

        {/* Node.js */}
        <motion.div
          variants={iconVariants(6, 5)}
          initial="initial"
          animate="animate"
          className="rounded-2xl border-4 border-neutral-800 p-4"
        >
          <FaNodeJs className="text-7xl text-green-500" title="Node.js" />
        </motion.div>

        {/* C++ */}
        <motion.div
          variants={iconVariants(6, 6)}
          initial="initial"
          animate="animate"
          className="rounded-2xl border-4 border-neutral-800 p-4"
        >
          <TbBrandCpp className="text-7xl" title="C++" />
        </motion.div>

        {/* MongoDB */}
        <motion.div
          variants={iconVariants(3.5, 7)}
          initial="initial"
          animate="animate"
          className="rounded-2xl border-4 border-neutral-800 p-4"
        >
          <SiMongodb className="text-7xl text-green-500" title="MongoDB" />
        </motion.div>

        {/* Framer Motion */}
        <motion.div
          variants={iconVariants(4, 8)}
          initial="initial"
          animate="animate"
          className="rounded-2xl border-4 border-neutral-800 p-4"
        >
          <TbBrandFramerMotion
            className="text-7xl text-rose-500"
            title="Framer Motion"
          />
        </motion.div>

        {/* Selenium */}
        <motion.div
          variants={iconVariants(3, 9)}
          initial="initial"
          animate="animate"
          className="rounded-2xl border-4 border-neutral-800 p-4"
        >
          <SiSelenium className="text-7xl text-green-500" title="Selenium" />
        </motion.div>

        {/* Postman */}
        <motion.div
          variants={iconVariants(2, 10)}
          initial="initial"
          animate="animate"
          className="rounded-2xl border-4 border-neutral-800 p-4"
        >
          <SiPostman className="text-7xl text-orange-500" title="Postman" />
        </motion.div>

        {/* Docker */}
        <motion.div
          variants={iconVariants(2, 11)}
          initial="initial"
          animate="animate"
          className="rounded-2xl border-4 border-neutral-800 p-4"
        >
          <FaDocker className="text-7xl text-blue-500" title="Docker" />
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Tech;
