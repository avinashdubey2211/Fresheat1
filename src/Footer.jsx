// import React from "react";
// import {
//   FaMapMarkerAlt,
//   FaEnvelope,
//   FaPhoneAlt,
//   FaFacebookF,
//   FaTwitter,
//   FaLinkedinIn,
//   FaYoutube,
//   FaAngleRight,
// } from "react-icons/fa";

// const Footer = () => {
//   return (
//     <footer className="bg-[#0a1425] text-white">
//       {/* Top Contact Info */}
//       <div className="bg-orange-500 py-8 px-6 lg:px-16 flex flex-col lg:flex-row items-center justify-between gap-6 rounded-b-2xl">
//         <div className="flex items-center gap-4">
//           <FaMapMarkerAlt className="text-3xl" />
//           <div>
//             <p className="font-semibold">Address</p>
//             <p className="text-white/90 text-sm">4648 Rocky Road Philadelphia</p>
//           </div>
//         </div>
//         <div className="flex items-center gap-4">
//           <FaEnvelope className="text-3xl" />
//           <div>
//             <p className="font-semibold">Send Email</p>
//             <p className="text-white/90 text-sm">info@example.com</p>
//           </div>
//         </div>
//         <div className="flex items-center gap-4">
//           <FaPhoneAlt className="text-3xl" />
//           <div>
//             <p className="font-semibold">Call Emergency</p>
//             <p className="text-white/90 text-sm">+88 0123 654 99</p>
//           </div>
//         </div>
//       </div>

//       {/* Main Footer Section */}
//       <div className="py-12 px-6 lg:px-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
//         {/* Logo & About */}
//         <div>
//           <div className="flex items-center gap-2 mb-4">
//             <img
//               src="https://gramentheme.com/html/fresheat/assets/img/logo/logoWhite.svg"
//               alt="Fresheat Logo"
//               className="w-36"
//             />
//           </div>
//           <p className="text-gray-400 text-sm leading-relaxed mb-4">
//             Phasellus ultricies aliquam volutpat ullamcorper laoreet neque,
//             a lacinia curabitur lacinia mollis.
//           </p>
//           <div className="flex gap-3 mt-4">
//             <a href="#" className="w-9 h-9 border border-gray-500 flex items-center justify-center hover:bg-orange-500 transition">
//               <FaFacebookF />
//             </a>
//             <a href="#" className="w-9 h-9 border border-gray-500 flex items-center justify-center hover:bg-orange-500 transition">
//               <FaTwitter />
//             </a>
//             <a href="#" className="w-9 h-9 border border-gray-500 flex items-center justify-center hover:bg-orange-500 transition">
//               <FaLinkedinIn />
//             </a>
//             <a href="#" className="w-9 h-9 border border-gray-500 flex items-center justify-center hover:bg-orange-500 transition">
//               <FaYoutube />
//             </a>
//           </div>
//         </div>

//         {/* Quick Links */}
//         <div>
//           <h3 className="font-bold text-lg mb-4 relative">
//             Quick Links
//             <span className="block w-10 h-[2px] bg-orange-500 mt-1"></span>
//           </h3>
//           <ul className="space-y-2 text-gray-400 text-sm">
//             <li className="flex items-center gap-2 hover:text-orange-500 transition">
//               <FaAngleRight /> About Us
//             </li>
//             <li className="flex items-center gap-2 hover:text-orange-500 transition">
//               <FaAngleRight /> Our Gallery
//             </li>
//             <li className="flex items-center gap-2 hover:text-orange-500 transition">
//               <FaAngleRight /> Our Blogs
//             </li>
//             <li className="flex items-center gap-2 hover:text-orange-500 transition">
//               <FaAngleRight /> FAQ’s
//             </li>
//             <li className="flex items-center gap-2 hover:text-orange-500 transition">
//               <FaAngleRight /> Contact Us
//             </li>
//           </ul>
//         </div>

//         {/* Our Menu */}
//         <div>
//           <h3 className="font-bold text-lg mb-4 relative">
//             Our Menu
//             <span className="block w-10 h-[2px] bg-orange-500 mt-1"></span>
//           </h3>
//           <ul className="space-y-2 text-gray-400 text-sm">
//             <li className="flex items-center gap-2 hover:text-orange-500 transition">
//               <FaAngleRight /> Burger King
//             </li>
//             <li className="flex items-center gap-2 hover:text-orange-500 transition">
//               <FaAngleRight /> Pizza King
//             </li>
//             <li className="flex items-center gap-2 hover:text-orange-500 transition">
//               <FaAngleRight /> Fresh Food
//             </li>
//             <li className="flex items-center gap-2 hover:text-orange-500 transition">
//               <FaAngleRight /> Vegetable
//             </li>
//             <li className="flex items-center gap-2 hover:text-orange-500 transition">
//               <FaAngleRight /> Desserts
//             </li>
//           </ul>
//         </div>

//         {/* Contact Us */}
//         <div>
//           <h3 className="font-bold text-lg mb-4 relative">
//             Contact Us
//             <span className="block w-10 h-[2px] bg-orange-500 mt-1"></span>
//           </h3>
//           <p className="text-gray-400 text-sm">
//             Monday – Friday: <span className="text-white font-semibold">8am – 4pm</span>
//           </p>
//           <p className="text-gray-400 text-sm mb-4">
//             Saturday: <span className="text-white font-semibold">8am – 12am</span>
//           </p>

//           <div className="flex mb-3">
//             <input
//               type="email"
//               placeholder="Your email address"
//               className="p-3 w-full rounded-l-md text-black bg-white text-sm outline-none"
//             />
//             <button className="bg-orange-500 px-4 rounded-r-md text-white font-bold hover:bg-orange-600 transition">
//               →
//             </button>
//           </div>

//           <label className="text-gray-400 text-xs flex items-center gap-2">
//             <input type="checkbox" />
//             I agree to the{" "}
//             <a href="#" className="text-orange-500 underline">
//               Privacy Policy
//             </a>
//           </label>
//         </div>
//       </div>

//       {/* Bottom Copyright */}
//       <div className="bg-[#eb0029] text-white py-4 text-sm flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8">
//         <p>© All Copyright 2024 by FreshEat</p>
//         <button className="hover:underline">Terms & Condition</button>
//         <button className="hover:underline">Privacy Policy</button>
//       </div>
//     </footer>
//   );
// };

// export default Footer;


import React from "react";
import {
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhoneAlt,
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaYoutube,
  FaAngleRight,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#0a1425] text-white w-full overflow-hidden">
      {/* Top Contact Info */}
      <div className="bg-orange-500 py-6 px-4 md:py-8 md:px-10 lg:px-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 rounded-b-2xl">
        {/* Address */}
        <div className="flex items-start md:items-center gap-4 w-full md:w-auto">
          <FaMapMarkerAlt className="text-3xl min-w-[2rem]" />
          <div>
            <p className="font-semibold text-sm md:text-base">Address</p>
            <p className="text-white/90 text-xs md:text-sm">
              4648 Rocky Road Philadelphia
            </p>
          </div>
        </div>

        {/* Email */}
        <div className="flex items-start md:items-center gap-4 w-full md:w-auto">
          <FaEnvelope className="text-3xl min-w-[2rem]" />
          <div>
            <p className="font-semibold text-sm md:text-base">Send Email</p>
            <p className="text-white/90 text-xs md:text-sm">info@example.com</p>
          </div>
        </div>

        {/* Phone */}
        <div className="flex items-start md:items-center gap-4 w-full md:w-auto">
          <FaPhoneAlt className="text-3xl min-w-[2rem]" />
          <div>
            <p className="font-semibold text-sm md:text-base">
              Call Emergency
            </p>
            <p className="text-white/90 text-xs md:text-sm">+88 0123 654 99</p>
          </div>
        </div>
      </div>

      {/* Main Footer Section */}
      <div className="py-10 px-4 md:px-10 lg:px-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Logo & About */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <img
              src="https://gramentheme.com/html/fresheat/assets/img/logo/logoWhite.svg"
              alt="Fresheat Logo"
              className="w-32 md:w-36"
            />
          </div>
          <p className="text-gray-400 text-sm leading-relaxed mb-4">
            Phasellus ultricies aliquam volutpat ullamcorper laoreet neque, a
            lacinia curabitur lacinia mollis.
          </p>
          <div className="flex gap-3 mt-4">
            {[
              <FaFacebookF />,
              <FaTwitter />,
              <FaLinkedinIn />,
              <FaYoutube />,
            ].map((icon, i) => (
              <a
                key={i}
                href="#"
                className="w-9 h-9 border border-gray-500 flex items-center justify-center hover:bg-orange-500 transition rounded-md"
              >
                {icon}
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-bold text-lg mb-4 relative">
            Quick Links
            <span className="block w-10 h-[2px] bg-orange-500 mt-1"></span>
          </h3>
          <ul className="space-y-2 text-gray-400 text-sm">
            {[
              "About Us",
              "Our Gallery",
              "Our Blogs",
              "FAQ’s",
              "Contact Us",
            ].map((item, i) => (
              <li
                key={i}
                className="flex items-center gap-2 hover:text-orange-500 transition"
              >
                <FaAngleRight /> {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Our Menu */}
        <div>
          <h3 className="font-bold text-lg mb-4 relative">
            Our Menu
            <span className="block w-10 h-[2px] bg-orange-500 mt-1"></span>
          </h3>
          <ul className="space-y-2 text-gray-400 text-sm">
            {[
              "Burger King",
              "Pizza King",
              "Fresh Food",
              "Vegetable",
              "Desserts",
            ].map((item, i) => (
              <li
                key={i}
                className="flex items-center gap-2 hover:text-orange-500 transition"
              >
                <FaAngleRight /> {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Us */}
        <div>
          <h3 className="font-bold text-lg mb-4 relative">
            Contact Us
            <span className="block w-10 h-[2px] bg-orange-500 mt-1"></span>
          </h3>
          <p className="text-gray-400 text-sm">
            Monday – Friday:{" "}
            <span className="text-white font-semibold">8am – 4pm</span>
          </p>
          <p className="text-gray-400 text-sm mb-4">
            Saturday:{" "}
            <span className="text-white font-semibold">8am – 12am</span>
          </p>

          <div className="flex mb-3">
            <input
              type="email"
              placeholder="Your email address"
              className="p-3 w-full rounded-l-md text-black bg-white text-sm outline-none"
            />
            <button className="bg-orange-500 px-4 rounded-r-md text-white font-bold hover:bg-orange-600 transition">
              →
            </button>
          </div>

          <label className="text-gray-400 text-xs flex items-start gap-2 leading-snug">
            <input type="checkbox" className="mt-[2px]" />
            <span>
              I agree to the{" "}
              <a href="#" className="text-orange-500 underline">
                Privacy Policy
              </a>
            </span>
          </label>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="bg-[#eb0029] text-white py-8 px-3 text-sm flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 text-center">
        <p>© All Copyright 2024 by FreshEat</p>
        <button className="hover:underline">Terms & Condition</button>
        <button className="hover:underline">Privacy Policy</button>
      </div>
    </footer>
  );
};

export default Footer;
