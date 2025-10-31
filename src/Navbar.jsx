// import { FaFacebookF, 
//     FaTwitter,
//      FaYoutube,
//       FaLinkedin,
//        FaSearch,
//         FaShoppingCart,
//          FaBars,
//      } from "react-icons/fa";
//      import { AiOutlineMenu } from "react-icons/ai";

// const Navbar = () => {
//   return (
// //    <header className="w-full ">
// //    {/* left */}
// //    <div className="flex items-center gap-2">
// //       <img
// //         src="https://gramentheme.com/html/fresheat/assets/img/logo/logo.svg"
// //         alt="Logo"
// //         className="h-10 w-10"
// //       />
// //       <div>
// //         <h1 className="font-bold text-lg">FRESHEAT</h1>
// //         <span className="text-xs">RESPONDENT</span>
// //       </div>
// //     </div>
// //     {/* right */}
// //   {/* Top Bar */}
// //   <div className="bg-red-600 text-white flex justify-between items-center px-6 py-1 text-sm">
// //     <div className="flex items-center gap-2">
// //       <span>🕒</span>
// //       <span>09:00 am - 06:00 pm</span>
// //     </div>
// //     <div className="flex items-center gap-3">
// //       <span>Follow Us:</span>
// //       <FaFacebookF />
// //       <FaTwitter />
// //       <FaYoutube />
// //       <FaLinkedin />
// //     </div>
// //   </div>

// //   {/* Main Navbar */}
// //   <div className="bg-[#0a1128] text-white flex justify-between items-center px-6 py-4">
// //     {/* Left Section - Logo */}
// //     {/* <div className="flex items-center gap-2">
// //       <img
// //         src="https://gramentheme.com/html/fresheat/assets/img/logo/logo.svg"
// //         alt="Logo"
// //         className="h-10 w-10"
// //       />
// //       <div>
// //         <h1 className="font-bold text-lg">FRESHEAT</h1>
// //         <span className="text-xs">RESPONDENT</span>
// //       </div>
// //     </div> */}

// //     {/* Center Menu */}
// //     <nav className="hidden lg:flex items-center gap-8 font-semibold">
// //       {["Home", "About Us", "Shop", "Pages", "Blog", "Contact Us"].map((item, idx) => (
// //         <a key={idx} href="#" className="flex items-center gap-1 hover:text-orange-500">
// //           {item} <span className="text-sm font-bold">+</span>
// //         </a>
// //       ))}
// //     </nav>

// //     {/* Right Section - Icons */}
// //     <div className="flex items-center gap-4">
// //       <FaSearch className="text-lg cursor-pointer" />
// //       <div className="relative cursor-pointer">
// //         <FaShoppingCart className="text-lg" />
// //         <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs w-4 h-4 flex items-center justify-center rounded-full">
// //           3
// //         </span>
// //       </div>
// //       <FaBars className="text-xl lg:hidden cursor-pointer" />
// //     </div>
// //   </div>
// // </header>
// <div className="w-full flex">
//    {/* left */}
//    <div className="w-[20%]  h-full flex items-center px-2">
//   <img
//         src="https://gramentheme.com/html/fresheat/assets/img/logo/logo.svg"
//         alt="Logo"
//         className="h-29 w-full"
//       />
//    </div>
//       {/* right */}
//       <div className="w-[80%]">
//          <header className="w-full ">
 
   
//   {/* Top Bar */}
//   <div className="bg-red-600 text-white flex justify-between items-center px-6 py-3 text-sm">
//     <div className="flex items-center gap-2">
//       <span>🕒</span>
//       <span>09:00 am - 06:00 pm</span>
//     </div>
//     <div className="flex items-center gap-3">
//       <span>Follow Us:</span>
//       <FaFacebookF />
//       <FaTwitter />
//       <FaYoutube />
//       <FaLinkedin />
//     </div>
//   </div>

//   {/* Main Navbar */}
//   <div className="bg-[#0a1128] text-white flex justify-between items-center px-6 py-7">
//     {/* Left Section - Logo */}
//     {/* <div className="flex items-center gap-2">
//       <img
//         src="https://gramentheme.com/html/fresheat/assets/img/logo/logo.svg"
//         alt="Logo"
//         className="h-10 w-10"
//       />
//       <div>
//         <h1 className="font-bold text-lg">FRESHEAT</h1>
//         <span className="text-xs">RESPONDENT</span>
//       </div>
//     </div> */}

//     {/* Center Menu */}
//     <nav className="hidden lg:flex items-center gap-8 font-semibold">
//       {["Home", "About Us", "Shop", "Pages", "Blog", "Contact Us"].map((item, idx) => (
//         <a key={idx} href="#" className="flex items-center gap-1 hover:text-orange-500">
//           {item} <span className="text-sm font-bold">+</span>
//         </a>
//       ))}
//     </nav>

//     {/* Right Section - Icons */}
//     <div className="flex items-center gap-4">
//     <AiOutlineMenu  className="text-lg"/>
//       <FaSearch className="text-lg cursor-pointer" />
//       <div className="relative cursor-pointer">
//         <FaShoppingCart className="text-lg" />
//         {/* <AiOutlineMenu  className="text-lg"/> */}

//         <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs w-4 h-4 flex items-center justify-center rounded-full">
//           3
//         </span>
//       </div>
//       <FaBars className="text-xl lg:hidden cursor-pointer" />
//     </div>
//   </div>
// </header>
//    </div>
// </div>
//   );
// };

// export default Navbar;

import {
  FaFacebookF,
  FaTwitter,
  FaYoutube,
  FaLinkedin,
  FaSearch,
  FaShoppingCart,
  FaBars,
} from "react-icons/fa";
import { AiOutlineMenu } from "react-icons/ai";
import { useState } from "react";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow">
      {/* Top Bar */}
      <div className="bg-red-600 text-white flex flex-col md:flex-row justify-between items-center px-4 md:px-6 py-2 text-sm">
        <div className="flex items-center gap-2 mb-2 md:mb-0">
          <span>🕒</span>
          <span>09:00 am - 06:00 pm</span>
        </div>
        <div className="flex items-center gap-3">
          <span>Follow Us:</span>
          <FaFacebookF className="cursor-pointer hover:text-gray-200" />
          <FaTwitter className="cursor-pointer hover:text-gray-200" />
          <FaYoutube className="cursor-pointer hover:text-gray-200" />
          <FaLinkedin className="cursor-pointer hover:text-gray-200" />
        </div>
      </div>

      {/* Main Navbar */}
      <div className="bg-[#0a1128] text-white flex justify-between items-center px-4 md:px-6 py-4 relative">
        {/* Left Section - Logo */}
        <div className="flex items-center gap-2 w-[50%] md:w-auto">
          <img
            src="https://gramentheme.com/html/fresheat/assets/img/logo/logo.svg"
            alt="Logo"
            className="h-10 w-10"
          />
          <div className="hidden sm:block">
            <h1 className="font-bold text-lg">FRESHEAT</h1>
            <span className="text-xs">RESPONDENT</span>
          </div>
        </div>

        {/* Center Menu (Desktop) */}
        <nav className="hidden lg:flex items-center gap-8 font-semibold">
          {["Home", "About Us", "Shop", "Pages", "Blog", "Contact Us"].map(
            (item, idx) => (
              <a
                key={idx}
                href="#"
                className="flex items-center gap-1 hover:text-orange-500 transition"
              >
                {item}
              </a>
            )
          )}
        </nav>

        {/* Right Section - Icons */}
        <div className="flex items-center gap-4">
          <FaSearch className="text-lg cursor-pointer hover:text-orange-500" />
          <div className="relative cursor-pointer">
            <FaShoppingCart className="text-lg hover:text-orange-500" />
            <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs w-4 h-4 flex items-center justify-center rounded-full">
              3
            </span>
          </div>
          <FaBars
            className="text-2xl cursor-pointer lg:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          />
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="absolute top-full left-0 w-full bg-[#0a1128] text-white flex flex-col items-center gap-4 py-6 lg:hidden transition-all duration-300">
            {["Home", "About Us", "Shop", "Pages", "Blog", "Contact Us"].map(
              (item, idx) => (
                <a
                  key={idx}
                  href="#"
                  className="text-lg hover:text-orange-500 transition"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item}
                </a>
              )
            )}
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
