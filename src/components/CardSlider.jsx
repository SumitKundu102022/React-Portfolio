import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import designer from "../assets/gallery/designer.jpg";
import animation from "../assets/gallery/designer.jpg";
import developer from "../assets/gallery/developer.jpg";
import editor from "../assets/gallery/editor.jpg";
import gamer from "../assets/gallery/gamer.jpg";
import marketer from "../assets/gallery/marketer.jpg";
import { FaLinkedin } from "react-icons/fa";

// Updated card data to match the provided image
const cards = [
  {
    id: 1,
    image: animation, // Placeholder for image
    category: "ANIMATION",
    title: "Micro Animation Designs",
    description:
      "The small animations and interactions that make a big difference in user experience and how to implement them effectively in your designs.",
    author: {
      name: "David Park",
      role: "12 June 2025",
      avatar: <FaLinkedin />, // Placeholder for avatar
    },
  },
  {
    id: 2,
    image: gamer, // Placeholder for image
    category: "DESIGN",
    title: "Modern UI Trends for 2025",
    description:
      "Explore the latest user interface design trends that are shaping the digital landscape this year. From neuromorphism to glassmorphism and beyond.",
    author: {
      name: "Alex Smith",
      role: "UI Designer",
      avatar: <FaLinkedin />, // Placeholder for avatar
    },
  },
  {
    id: 3,
    image: developer, // Placeholder for image
    category: "DEVELOPMENT",
    title: "Best Frontend Frameworks",
    description:
      "A comprehensive comparison of the most popular frontend frameworks and libraries that developers are using to build modern web applications.",
    author: {
      name: "Jessica Chen",
      role: "Developer",
      avatar: <FaLinkedin />, // Placeholder for avatar
    },
  },
  {
    id: 4,
    image: editor, // Placeholder for image
    category: "UX RESEARCH",
    title: "Understanding User Journeys",
    description:
      "Mapping out user journeys is essential for creating intuitive and effective product experiences. Learn how to do it right.",
    author: {
      name: "Michael Green",
      role: "UX Researcher",
      avatar: <FaLinkedin />, // Placeholder for avatar
    },
  },
  {
    id: 5,
    image: marketer, // Placeholder for image
    category: "UX RESEARCH",
    title: "Understanding User Journeys",
    description:
      "Mapping out user journeys is essential for creating intuitive and effective product experiences. Learn how to do it right.",
    author: {
      name: "Michael Green",
      role: "UX Researcher",
      avatar: <FaLinkedin />, // Placeholder for avatar
    },
  },
  // {
  //   id: 6,
  //   image: developer, // Placeholder for image
  //   category: "UX RESEARCH",
  //   title: "Understanding User Journeys",
  //   description:
  //     "Mapping out user journeys is essential for creating intuitive and effective product experiences. Learn how to do it right.",
  //   author: {
  //     name: "Michael Green",
  //     role: "UX Researcher",
  //     avatar: designer, // Placeholder for avatar
  //   },
  // },
];

const CardSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCardsCount, setVisibleCardsCount] = useState(3); // Default for large screens

  // Determine how many cards are visible at once to calculate translateX
  // This is a simplified approach, for more precise control, use media queries in JS or adjust widths
  const getVisibleCardsCount = () => {
    if (window.innerWidth >= 1024) return 3; // lg screens
    if (window.innerWidth >= 768) return 2; // md screens
    return 1; // sm screens and below
  };

  useEffect(() => {
    const handleResize = () => {
      setVisibleCardsCount(getVisibleCardsCount());
    };

    window.addEventListener("resize", handleResize);
    // Set initial count on mount
    handleResize();

    return () => window.removeEventListener("resize", handleResize);
  }, []); // Run only once on mount

  const goToNext = () => {
    setCurrentIndex((prevIndex) => {
      // Calculate the last possible start index to prevent empty space at the end
      const maxIndex = cards.length - visibleCardsCount;
      if (prevIndex >= maxIndex) {
        return 0; // Loop back to start
      }
      return prevIndex + 1;
    });
  };

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => {
      if (prevIndex === 0) {
        // Loop back to the end, making sure the last set of cards is visible
        const maxIndex = cards.length - visibleCardsCount;
        return maxIndex < 0 ? 0 : maxIndex; // Handle case where cards.length < visibleCardsCount
      }
      return prevIndex - 1;
    });
  };

  // Adjust `translateX` based on current number of visible cards
  const translateXValue = `-${currentIndex * (100 / visibleCardsCount)}%`;

  return (
    // 1. **Change the wrapper class:** Use `xl:px-0` to remove the horizontal padding on extra-large screens
    // which allows the arrows to be closer to the edge, if the inner container also has padding.
    // However, the key to placing it *between* the cards and the outer div is using negative margin
    // or a different parent for positioning, but sticking to the current structure:
    // **The `px-4` on the parent is what's pushing the `left-0` arrow inward.**
    <div className="relative w-full max-w-6xl mx-auto py-12 px-4 rounded-lg shadow-inner">
      {" "}
      <h2 className="my-20 text-center text-4xl">
        Gallery
        <span className="text-neutral-500"> Me</span>
      </h2>
      {/* The `overflow-hidden` div holds the cards, which will be the *effective* boundary. */}
      <div className="overflow-hidden relative pb-8">
        <motion.div
          className="flex"
          animate={{ translateX: translateXValue }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          {cards.map((card, index) => (
            <div
              key={card.id}
              className="flex-shrink-0 w-full sm:w-1/2 md:w-1/3 p-4" // Responsive widths
            >
              <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 h-full flex flex-col overflow-hidden">
                {/* Card Image */}
                <div className="relative">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-full h-40 object-cover rounded-t-xl"
                  />
                  <span className="absolute top-4 left-4 bg-purple-200 text-purple-800 text-xs font-semibold px-3 py-1 rounded-full">
                    {card.category}
                  </span>
                </div>

                {/* Card Content */}
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    {card.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 flex-grow">
                    {card.description}
                  </p>

                  {/* Author Info */}
                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
                    <div className="flex items-center">
                      {/* <img
                        src={card.author.avatar}
                        alt={card.author.name}
                        className="w-9 h-9 rounded-full mr-3 border-2 border-gray-100"
                      /> */}
                      <div className="w-9 h-9 rounded-full mr-3 border-2 flex justify-center items-center text-2xl text-purple-600 border-gray-100">
                        {card.author.avatar}
                      </div>

                      <div>
                        <p className="text-sm font-medium text-gray-800">
                          {card.author.name}
                        </p>
                        <p className="text-xs text-gray-500">
                          {card.author.role}
                        </p>
                      </div>
                    </div>
                    <button className="bg-purple-600 hover:bg-purple-700 text-white text-sm font-semibold py-2 px-4 rounded-full transition-colors duration-300">
                      Read More
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
      {/* Navigation Arrows - Adjusted Positioning */}
      <button
        onClick={goToPrevious}
        // 2. Adjust positioning:
        // - `top-1/2` and `-translate-y-1/2` keep it vertically centered.
        // - `left-4` and `sm:left-8` and removing `-translate-x-1/2` moves it *inside* the outer padding (`px-4`)
        // - The `z-20` is for good measure to ensure it's above the cards.
        className="absolute top-1/2 left-0 -translate-y-1/8 bg-white text-purple-600 p-2 rounded-full shadow-lg z-20 hover:bg-gray-50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-75"
      >
        <ChevronLeft size={24} strokeWidth={2.5} />
      </button>
      <button
        onClick={goToNext}
        // 3. Adjust positioning:
        // - `top-1/2` and `-translate-y-1/2` keep it vertically centered.
        // - `right-4` and `sm:right-8` and removing `translate-x-1/2` moves it *inside* the outer padding (`px-4`)
        className="absolute top-1/2 right-0 -translate-y-1/8 bg-white text-purple-600 p-2 rounded-full shadow-lg z-20 hover:bg-gray-50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-75"
      >
        <ChevronRight size={24} strokeWidth={2.5} />
      </button>
      {/* Dot Indicators */}
      <div className="flex justify-center mt-8 space-x-2">
        {cards.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`h-2.5 w-2.5 rounded-full transition-colors duration-300 ${
              currentIndex === idx
                ? "bg-purple-600"
                : "bg-gray-300 hover:bg-gray-400"
            }`}
          ></button>
        ))}
      </div>
    </div>
  );
};

export default CardSlider;
