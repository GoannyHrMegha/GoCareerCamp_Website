// "use client";

// import React from "react";
// import Image from "next/image";
// import Navbar from "../../../components/Navbar";
// import Footer from "../../../components/Footer";

// const HomePage = () => {
//   return (
//     <>
//       <Navbar />

//       {/* Spacer so content doesn’t hide under fixed navbar */}
//       <div className="pt-24"></div>

//       {/* Hero Section */}
//       <section className="relative h-screen w-full">
//         <Image
//           src="/images/about.jpg"
//           alt="Go Career Camp Hero"
//           fill
//           priority
//           className="object-cover"
//         />
//         <div className="absolute inset-0 bg-black/50"></div>
//         <div className="relative z-10 flex flex-col items-center justify-center text-center text-white h-full px-4">
//           <h1 className="text-4xl md:text-6xl font-bold">
//             GO CAREER CAMP – Internship & Training Program
//           </h1>
//           <p className="mt-6 text-lg md:text-2xl max-w-3xl">
//             Industry-focused internship and training program designed to make
//             students job-ready and confident professionals.
//           </p>
//         </div>
//       </section>

//       {/* About Section */}
//       <section className="bg-gray-50 py-16 px-6">
//         <div className="max-w-7xl mx-auto text-center mb-12">
//           <h2 className="text-3xl md:text-4xl font-bold text-blue-900">
//             About Go Careers
//           </h2>
//           <p className="mt-4 text-gray-600 max-w-3xl mx-auto">
//             Empowering students and job seekers with real-world opportunities,
//             internships, and career insights.
//           </p>
//         </div>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
//           <div className="bg-blue-900 p-8 rounded-xl shadow-md text-white">
//             <h3 className="text-xl font-semibold mb-4">Career Opportunities</h3>
//             <p>
//               Go Careers provides internships and practical exposure tailored to
//               industry needs.
//             </p>
//           </div>
//           <div className="bg-blue-900 p-8 rounded-xl shadow-md text-white">
//             <h3 className="text-xl font-semibold mb-4">Job Updates & Empowerment</h3>
//             <p>
//               Stay updated with internship openings and gain confidence in
//               career decision-making.
//             </p>
//           </div>
//           <div className="bg-blue-900 p-8 rounded-xl shadow-md text-white">
//             <h3 className="text-xl font-semibold mb-4">Go Cam Studios & Internships</h3>
//             <p>
//               Flexible internship options that promote creativity and
//               empowerment.
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* Are You The Right Fit */}
//       <section className="py-16 px-6">
//         <div className="max-w-7xl mx-auto text-center">
//           <h3 className="text-2xl font-bold text-blue-900 mb-8">
//             Are You the Right Fit?
//           </h3>
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
//             {[
//               "ReactJS Developer",
//               "React Native Developer",
//               "Node.js Developer",
//               "Website Developer",
//               "UI/UX Developer",
//               "Graphic Designer",
//               "QA Automation",
//               "Digital Marketer",
//             ].map((role, index) => (
//               <div
//                 key={index}
//                 className="bg-blue-900 text-white p-4 rounded-lg shadow hover:bg-blue-700 transition"
//               >
//                 {role}
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Current Openings */}
//       <section className="py-16 px-6 bg-gray-50">
//         <div className="max-w-7xl mx-auto text-center mb-10">
//           <h3 className="text-2xl font-bold text-blue-900">
//             Current Openings
//           </h3>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-7xl mx-auto">
//           <div className="bg-blue-900 p-8 rounded-xl shadow-md">
//             <h4 className="text-xl font-semibold text-white-900">
//               MERN Stack Developer
//             </h4>
//             <p className="text-sm text-white-500 mb-4">Full Time</p>
//             <ul className="list-disc pl-5 space-y-2 text-white-700">
//               <li>Build responsive UIs with React.js</li>
//               <li>Develop APIs with Node.js & Express.js</li>
//               <li>Manage MongoDB databases</li>
//               <li>Integrate front and back end</li>
//             </ul>
//           </div>

//           <div className="bg-blue-900 p-8 rounded-xl shadow-md">
//             <h4 className="text-xl font-semibold text-white-900">
//               React Native Developer
//             </h4>
//             <p className="text-sm text-white-500 mb-4">Full Time</p>
//             <ul className="list-disc pl-5 space-y-2 text-white-700">
//               <li>Build mobile apps for Android & iOS</li>
//               <li>Convert designs into working code</li>
//               <li>Reusable components & API integration</li>
//             </ul>
//           </div>
//             {/* Android Developer */}
//                   <div className="bg-blue-900 p-8 rounded-xl shadow-md">
//                     <h4 className="text-xl font-semibold text-white-900">
//                       Android Developer
//                     </h4>
//                     <p className="text-sm text-gray-500 mb-4">Full Time</p>

//                     <ul className="list-disc pl-5 font-white space-y-2 text-white-700">
//                       <li>Design and maintain advanced Android applications</li>
//                       <li>Implement complex UI/UX navigation flows</li>
//                       <li>Integrate applications with RESTful APIs</li>
//                       <li>Fix bugs and improve app performance</li>
//                     </ul>
//                   </div>

//                   {/* Digital Marketer */}
//                   <div className="bg-blue-900 p-8 rounded-xl shadow-md">
//                     <h4 className="text-xl font-semibold text-White-900">
//                       Digital Marketer
//                     </h4>
//                     <p className="text-sm text-gray-500 mb-4">Full Time</p>

//                     <ul className="list-disc pl-5 space-y-2 font-white text-white-700">
//                       <li>Create digital marketing strategies</li>
//                       <li>Manage blogs, social media, and email content</li>
//                       <li>Handle SEO, SEM, and PPC campaigns</li>
//                       <li>Run ads on Facebook, Instagram & LinkedIn</li>
//                     </ul>
//                   </div>

            
          
          
//         </div>
//       </section>

//       <Footer />
//     </>
//   );
// };

// export default HomePage;
