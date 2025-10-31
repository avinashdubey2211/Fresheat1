// import React, { useEffect, useState } from "react";
// import AOS from "aos";
// import "aos/dist/aos.css";

// const Home = () => {
//   const paragraphs = [
//     "Spicy Fried\nChicken",
//     "CHICAGO DEEP\nBURGER KING",
//     "CHICAGO DEEP\nPIZZA KING",
//   ];

//   const [currentIndex, setCurrentIndex] = useState(0);

//   // Initialize AOS
//   useEffect(() => {
//     AOS.init({ duration: 1500 });
//   }, []);

//   // Rotate  every 3 seconds
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentIndex((prev) => (prev + 1) % paragraphs.length);
//       AOS.refresh(); 
//     }, 4000);
//     return () => clearInterval(interval);
//   }, []);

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
//         className="absolute top-1/2 left-0 px-6 md:px-12 transform -translate-y-1/2 text-white"
//   key={currentIndex}
//         data-aos="fade-left"
//       >
//         <h1 className="text-4xl md:text-5xl lg:text-2xl text-[#fc791a] font-bold">
//           Welcome FRESHEAT
//         </h1>

//         <p className="mt-4 text-7xl md:text-7xl lg:text-8xl font-bold whitespace-pre-line">
//           {paragraphs[currentIndex]}
//         </p>

//         <button className="mt-6 bg-[#eb0029] text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition">
//           Order Now
//         </button>
//       </div>
//     </div>
//   );
// };

// export default Home;
import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const Home = () => {
  const paragraphs = [
    "Spicy Fried\nChicken",
    "CHICAGO DEEP\nBURGER KING",
    "CHICAGO DEEP\nPIZZA KING",
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  // Initialize AOS
  useEffect(() => {
    AOS.init({ duration: 1500 });
  }, []);

  // Rotate text every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % paragraphs.length);
      AOS.refresh();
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

      {/* Text Overlay */}
      <div
        key={currentIndex}
        className="absolute top-1/2 left-0 px-4 sm:px-8 md:px-12 transform -translate-y-1/2 text-white"
        data-aos="fade-left"
      >
        {/* Small Heading */}
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-[#fc791a] font-bold">
          Welcome FRESHEAT
        </h1>

        {/* Rotating Text */}
        <p className="mt-3 text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-extrabold whitespace-pre-line leading-tight">
          {paragraphs[currentIndex]}
        </p>

        {/* Button */}
        <button className="mt-6 sm:mt-8 bg-[#eb0029] text-white px-5 py-2 sm:px-6 sm:py-3 rounded-lg hover:bg-orange-600 transition text-sm sm:text-base md:text-lg">
          Order Now
        </button>
      </div>
    </div>
  );
};

export default Home;
