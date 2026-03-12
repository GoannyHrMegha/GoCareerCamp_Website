// "use client";

// import React from "react";
// import Image from "next/image";
// import Navbar from "../../../components/Navbar";
// import Footer from "../../../components/Footer";

// const page = () => {
//   return (
//     <div>
//       <Navbar />

//       {/* Program Image Section */}
//       <section className="w-full">
//         <Image
//           src="/images/program.jpg"
//           alt="Program Overview"
//           width={1920}
//           height={700}
//           className="w-full h-[70vh] object-cover"
//           priority
//         />
//       </section>

//       {/* Section: Program Highlights */}
//       <section className="py-16 w-full bg-blue-900">
//         <div className="max-w-7xl mx-auto px-6">
//           <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 text-center">
//             Program Highlights
//           </h2>

//           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
//             {[
//               {
//                 title: "3-Month Structured Program",
//                 desc: "Structured timeline to build skills progressively.",
//               },
//               {
//                 title: "Real-Time Industry Projects",
//                 desc: "Hands-on projects that mimic real-world work.",
//               },
//               {
//                 title: "Daily Mentorship & Monitoring",
//                 desc: "Guided support to track your learning and growth.",
//               },
//               {
//                 title: "Personality & Communication Training",
//                 desc: "Build confidence and soft skills for interviews.",
//               },
//               {
//                 title: "Internship Certificate",
//                 desc: "Recognized certificate to showcase your achievement.",
//               },
//               {
//                 title: "Affordable Monthly Fees",
//                 desc: "High-value program at a reasonable cost.",
//               },
//             ].map((card, i) => (
//               <div
//                 key={i}
//                 className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition"
//               >
//                 <h3 className="text-xl font-black text-gray-900 mb-2">
//                   {card.title}
//                 </h3>
//                 <p className="text-gray-700">{card.desc}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       <Footer />
//     </div>
//   );
// };

// export default page;
