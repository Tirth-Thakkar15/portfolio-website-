"use client";
import { motion } from "framer-motion";
import { Button } from "./ui/button";

const Projects = () => {
  const projects = [
    {
    index: 1,
    name: "Brainwave",
    description:
      "Unleash the power of AI with Brainwave, the open AI chat app designed to boost your productivity and creativity. Brainwave offers real-time responses and suggestions, making it perfect for writing, brainstorming, and managing tasks. Experience seamless AI integration and upgrade your workflow with Brainwave today. ",
    image: "/brain.png",
    link: "https://brain-wave-tawny.vercel.app/"
    },
    {
    index: 2,
    name: "Nirshabharat",
    description: 
    "I developed the Nirsha Bharat website, an online fashion destination, using Shopify to create a seamless and visually appealing shopping experience. The platform showcases a curated collection of handcrafted Indian garments, including sarees, co-ord sets, and festive wear, blending traditional artistry with modern design and responsiveness. ",
    image: "/nirshabharat.png",
    link: "https://nirshabharat.com/"
    },
    {
    index: 3,
    name: "RentUP",
    description: 
    "Your Premier Destination for Home Rentals. Whether you're seeking an apartment, house, or condo, RentUp's intuitive platform streamlines your search with advanced filters and a vast array of listings, ensuring you find the perfect home to match your unique needs and preferences.",
    image: "/rent.png",
    link: "https://rent-up-real-estate-eight.vercel.app/"
    },
    {
      index: 4,
      name: "Coursean",
      description:
      "Coursean is a Your Premier Destination for Advanced Learning. Unlock a world of opportunities with our sophisticated platform, offering an extensive range of courses and professional certifications. Whether you're advancing your career, broadening your knowledge, or acquiring new skills, Coursean delivers tailored learning experiences to meet your aspirations",
      image: "/image.png",
      link: "https://coursera-clone-seven.vercel.app/"
      },
    {
    index: 5,
    name: "Jack's Bookstore",
    description:
    "Jack's Bookstore is the Ultimate Hub for Literary Treasures. Whether you're searching for the latest releases, timeless classics, or rare finds, BookNest's user-friendly platform makes book discovery effortless with advanced search options and an extensive collection, ensuring you find the perfect read tailored to your tastes",
    image: "/books.png",
    link: "https://bookstore-omega-six.vercel.app/"
    },
    
  ];
  let boxVariants = {};
  let isMobile = false;

  if (typeof window !== "undefined") {
    const isMobile = window.innerWidth < 768;

    if (!isMobile) {
      boxVariants = {
        hidden: { opacity: 0, x: 100 },
        visible: { opacity: 1, x: 0 },
      };
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 1.5 }}
      className="h-screen relative overflow-hidden text-left items-center justify-evenly flex z-0 mx-auto "
    >
      <h3 className="absolute uppercase tracking-[12px] top-24 text-3xl font-bold text-white">
        Projects
      </h3>

      <div className="relative w-full flex overflow-x-scroll overflow-y-hidden snap-x snap-mandatory z-20 mt-10 md:mt-40 lg:mt-10 xl:mt-0 scrollbar scrollbar-track-gray-400/20 scrollbar-thumb-gray-200 ">
        {projects.map((project, i) => (
          <div
            key={i}
            className="w-screen flex-shrink-0 snap-center flex flex-col space-y-2 items-center justify-center p-10 md:p-44 h-screen "
          >
            <motion.img
              variants={boxVariants}
              alt=""
              src={project.image}
              height={!isMobile ? 400 : 250}
              width={!isMobile ? 400 : 250}
              className="rounded-[10px]"
              onClick={
                () => {
                  window.open(project.link);
                }
              }
            />
            <div className="space-y-5 px-0 md:px-10 max-w-6xl flex flex-col items-center">
              <Button
              className="flex items-center justify-center text-white hover:text-[#F7AB0A] "
              variant="ghost"
              onClick={
                () => {
                  window.open(project.link);
                }
              }
              >
              <h4 className="text-xl md:text-3xl lg:text-4xl mt-4 font-semibold text-center">
                <span className="underline decoration-[#F7AB0A]/50">
                  Project {project.index} 
                </span>{" "}
                {project.name}
              </h4>
              </Button>

              <p className="text-sm md:text-lg mt-0">
                {project.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="w-full absolute top-[30%] bg-[#F7AB0A] left-0 h-[400px] -skew-y-12 opacity-10" />
    </motion.div>
  );
};

export default Projects;
