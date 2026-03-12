"use client";

import React, { useState } from "react";
import {
  FaInstagram,
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
} from "react-icons/fa";

const Footer: React.FC = () => {
  const [email, setEmail] = useState("");

  const handleSubscribe = () => {
    if (!email) {
      alert("Please enter your email address");
      return;
    }

    console.log("Subscribed Email:", email);
    alert("Thank you for subscribing!");
    setEmail("");
  };

  return (
    <footer className="bg-black text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-14 border-b border-white/20 pb-20">

        {/* Brand */}
        <div className="space-y-7">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-[#a67c52] rounded-lg flex items-center justify-center">
              <span className="text-white font-serif font-bold text-2xl">
                Go
              </span>
            </div>
            <span className="font-serif text-3xl tracking-tight text-white">
              CAREER CAMP
            </span>
          </div>

          <p className="text-gray-200 text-base leading-relaxed">
            With 10 years of experience in custom software development, we are the
            best results-oriented tech company in Maharashtra.
          </p>

          <div className="space-y-3 text-base text-gray-100">
            <p>📍 Pune, Maharashtra, India</p>
            <p>📞 +91 000 202 3432</p>
          </div>
        </div>

        {/* Links */}
        <div>
          <h4 className="font-serif text-2xl mb-7">Our Services</h4>
          <ul className="space-y-5 text-gray-200 text-base">
            <li><a href="#" className="hover:text-white">Home</a></li>
            <li><a href="#about" className="hover:text-white">About Us</a></li>
            <li><a href="#services" className="hover:text-white">Our Services</a></li>
            <li><a href="#why" className="hover:text-white">Who Can Join</a></li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h4 className="font-serif text-2xl mb-7">Support</h4>
          <ul className="space-y-5 text-gray-200 text-base">
            <li><a href="#" className="hover:text-white">Contact Us</a></li>
            <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-white">Terms of Service</a></li>
            <li><a href="#" className="hover:text-white">FAQs</a></li>
          </ul>
        </div>

        {/* Social + Subscribe */}
        <div>
          <h4 className="font-serif text-2xl mb-7">Keep In Touch</h4>

          <div className="flex gap-4">
            <a className="w-10 h-10 flex items-center justify-center rounded-full border border-white/30 hover:bg-[#a67c52] transition">
              <FaInstagram />
            </a>
            <a className="w-10 h-10 flex items-center justify-center rounded-full border border-white/30 hover:bg-[#a67c52] transition">
              <FaFacebookF />
            </a>
            <a className="w-10 h-10 flex items-center justify-center rounded-full border border-white/30 hover:bg-[#a67c52] transition">
              <FaTwitter />
            </a>
            <a className="w-10 h-10 flex items-center justify-center rounded-full border border-white/30 hover:bg-[#a67c52] transition">
              <FaLinkedinIn />
            </a>
          </div>

          {/* Subscribe */}
          <div className="mt-10">
            <div className="flex">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                className="bg-white/10 border border-white/20 px-5 py-3 rounded-l-lg text-base text-white placeholder-gray-300 focus:outline-none focus:border-[#a67c52] w-full"
              />
              <button
                onClick={handleSubscribe}
                className="bg-[#a67c52] px-6 py-3 rounded-r-lg text-white text-base hover:bg-[#8e6a46] transition-colors"
              >
                Go
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="max-w-7xl mx-auto px-4 mt-12 flex flex-col md:flex-row justify-between items-center text-gray-300 text-sm gap-4">
        <p>Start your career journey with Go Career Camp today.</p>
        <p>
          Developed by <span className="text-white font-medium">Goanny Technologies</span>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
