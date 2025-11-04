
// import React, { useEffect, useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import AOS from "aos";
// import "aos/dist/aos.css";

// const Home = () => {
//   const paragraphs = [
//     "Spicy Fried\nChicken",
//     "CHICAGO DEEP\nBURGER KING",
//     "CHICAGO DEEP\nPIZZA KING",
//   ];

//   const [currentIndex, setCurrentIndex] = useState(0);

//   // Initialize AOS once
//   useEffect(() => {
//     AOS.init({ duration: 1500 });
//   }, []);

//   // Rotate text every 4 seconds
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentIndex((prev) => (prev + 1) % paragraphs.length);
//     }, 4000);
//     return () => clearInterval(interval);
//   }, [paragraphs.length]);

//   return (
//     <div className="relative w-full h-screen">
//       {/* Background Image */}
//       <img
//         src="https://gramentheme.com/html/fresheat/assets/img/bg/bannerBG1_1.jpg"
//         alt="Banner"
//         className="w-full h-full object-cover"
//       />

//       {/* Text Overlay */}
//       <div
//         className="absolute top-1/2 left-0 px-4 sm:px-8 md:px-12 transform -translate-y-1/2 text-white"
//         data-aos="fade-left"
//       >
//         {/* Small Heading */}
//         <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-[#fc791a] font-bold">
//           Welcome FRESHEAT
//         </h1>

//         {/* Rotating Text with Framer Motion */}
//         <div className="relative mt-3 h-[100px] sm:h-[120px] md:h-[150px] lg:h-[180px] overflow-hidden">
//           <AnimatePresence mode="wait">
//             <motion.p
//               key={currentIndex}
//               initial={{ opacity: 0, y: 50 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0, y: -50 }}
//               transition={{ duration: 0.8, ease: "easeInOut" }}
//               className="absolute text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-extrabold whitespace-pre-line leading-tight"
//             >
//               {paragraphs[currentIndex]}
//             </motion.p>
//           </AnimatePresence>
//         </div>

//         {/* Button */}
//         <motion.button
//           whileHover={{ scale: 1.1 }}
//           whileTap={{ scale: 0.95 }}
//           className="mt-6 sm:mt-8 bg-[#eb0029] text-white px-5 py-2 sm:px-6 sm:py-3 rounded-lg hover:bg-orange-600 transition text-sm sm:text-base md:text-lg"
//         >
//           Order Now
//         </motion.button>
//       </div>
//     </div>
//   );
// };

// export default Home;



// import React, { useEffect, useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";

// const Home = () => {
//   const paragraphs = [
//     "Spicy Fried\nChicken",
//     "CHICAGO DEEP\nBURGER KING",
//     "CHICAGO DEEP\nPIZZA KING",
//   ];

//   const [currentIndex, setCurrentIndex] = useState(0);

//   // Rotate text every 4 seconds
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentIndex((prev) => (prev + 1) % paragraphs.length);
//     }, 4000);
//     return () => clearInterval(interval);
//   }, [paragraphs.length]);

//   return (
//     <div className="relative w-full h-screen">
//       {/* Background Image */}
//       <img
//         src="https://gramentheme.com/html/fresheat/assets/img/bg/bannerBG1_1.jpg"
//         alt="Banner"
//         className="w-full h-full object-cover"
//       />

//       {/* Text Overlay with Motion */}
//       <motion.div
//         initial={{ opacity: 0, x: -80 }}
//         animate={{ opacity: 1, x: 0 }}
//         transition={{ duration: 1.2, ease: "easeOut" }}
//         className="absolute top-1/2 left-0 px-4 sm:px-8 md:px-12 transform -translate-y-1/2 text-white"
//       >
//         {/* Small Heading */}
//         <motion.h1
//           initial={{ opacity: 0, y: -40 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 1 }}
//           className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-[#fc791a] font-bold"
//         >
//           Welcome FRESHEAT
//         </motion.h1>

//         {/* Rotating Text */}
//         <div className="relative mt-3 h-full sm:h-[120px] md:h-[150px] lg:h-[220px] overflow-hidden">
//           <AnimatePresence mode="wait">
//             <motion.p
//               key={currentIndex}
//               initial={{ opacity: 0, y: 80 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0, y: -80 }}
//               transition={{ duration: 0.9, ease: "easeInOut" }}
//               className="absolute text-4xl sm:text-5xl md:text-4xl   lg:text-4xl xl:text-8xl font-extrabold whitespace-pre-line leading-tight h-full"
//             >
//               {paragraphs[currentIndex]}
//             </motion.p>
//           </AnimatePresence>
//         </div>

//         {/* Button */}
//         <motion.button
//           whileHover={{ scale: 1.1 }}
//           whileTap={{ scale: 0.95 }}
//           transition={{ type: "spring", stiffness: 200 }}
//           className="mt-6 sm:mt-8 bg-[#eb0029] text-white px-5 py-2 sm:px-6 sm:py-3 rounded-lg hover:bg-orange-600 transition text-sm sm:text-base md:text-lg"
//         >
//           Order Now
//         </motion.button>
//       </motion.div>
//     </div>
//   );
// };

// export default Home;



import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Home = () => {
  const paragraphs = [
    "Spicy Fried\nChicken",
    "CHICAGO DEEP\nBURGER KING",
    "CHICAGO DEEP\nPIZZA KING",
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  // Rotate text every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % paragraphs.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [paragraphs.length]);

  return (
    <div className="relative w-full h-screen">
      {/* Background Image */}
      <img
        src="https://gramentheme.com/html/fresheat/assets/img/bg/bannerBG1_1.jpg"
        alt="Banner"
        className="w-full h-full object-cover"
      />

      {/* Text Overlay with Motion */}
      <motion.div
        initial={{ opacity: 0, x: -80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="absolute top-1/2 left-0 px-4 sm:px-8 md:px-12 transform -translate-y-1/2 text-white"
      >
        {/* Small Heading */}
        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-xl sm:text-2xl md:text-4xl lg:text-5xl text-[#fc791a] font-bold"
        >
          Welcome FRESHEAT
        </motion.h1>

        {/* Rotating Text */}
        <div className="relative mt-3 h-[80px] sm:h-[120px] md:h-[150px] lg:h-[220px] overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.p
              key={currentIndex}
              initial={{ opacity: 0, y: 80 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -80 }}
              transition={{ duration: 0.9, ease: "easeInOut" }}
              className="absolute text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-8xl font-extrabold whitespace-pre-line leading-tight h-full"
            >
              {paragraphs[currentIndex]}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 200 }}
          className="mt-6 sm:mt-8 bg-[#eb0029] text-white px-5 py-2 sm:px-6 sm:py-3 rounded-lg hover:bg-orange-600 transition text-sm sm:text-base md:text-lg"
        >
          Order Now
        </motion.button>
      </motion.div>
    </div>
  );
};

export default Home;
