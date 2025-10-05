"use client";
import { motion } from "framer-motion";

const About = () => {
  return (
    <div className="relative h-screen flex flex-col md:flex-row space-y-8 items-center justify-center text-center object-cover mx-5">
      <motion.img
        initial={{ x: -300, opacity: 0 }}
        transition={{ duration: 1.2 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        animate={{ x: 0, opacity: 1 }}
        className="md:mb-0 w-40 h-40 rounded-full object-cover sm:flex md:rounded-lg md:w-[320px] md:h-[420px] xl:w-[400px] xl:h-[500px] mx-4"
        src="professional pic.png"
      />
      <div className="text-left object-cover w-4/5 lg:w-1/2 rounded-lg p-4 text-gray-200 mt-0">
        <h2 className="text-white text-3xl font-semibold lg:text-6xl scroll-px-10 mb-6">
          About Me
        </h2>
        <p className="mt-4 font-normal text-md text-lg
        ">
          Hello, I am {<span className="text-cyan-400 font-semibold text-lg">Tirth Thakkar </span> } I am a passionate Full Stack Developer with 2+ years of experience in crafting seamless digital solutions. My journey began at a young age, turning curiosity into creativity and creativity into code. <span className=" font-semibold ">  With an Advanced Diploma in Computer Systems Technology – Information Systems Engineering from Sheridan College </span>, I bring both technical expertise and design thinking to the table. I specialize in building pixel-perfect, user-friendly, and scalable web applications that don’t just meet expectations but create memorable digital experiences. </p>
      </div>
    </div>
  );
};

export default About;
