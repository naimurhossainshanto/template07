import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter, FaEnvelope } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Footer = () => {
  const navigate = useNavigate();

  const quickLinks = ["Menu", "Reservation", "Online Order"];

  return (
    <footer className="bg-[#C0B9B3] text-[#111] mt-12">
      <div className="max-w-6xl mx-auto px-6 py-8 md:flex md:justify-between md:items-start">
        {/* Left: Logo & Description */}
        <div className="mb-6 md:mb-0">
          <h2
            onClick={() => navigate("/")}
            className="text-2xl font-bold mb-2 cursor-pointer hover:scale-105 transition-transform"
          >
            Exmle
          </h2>
          <p className="text-gray-800 max-w-xs">
            Delicious cakes and desserts, made with love. Order online or reserve your table today!
          </p>
        </div>

        {/* Center: Quick Links */}
        <div className="mb-6 md:mb-0">
          <h3 className="font-semibold mb-2">Quick Links</h3>
          <ul>
            {quickLinks.map((link) => (
              <li
                key={link}
                className="py-1 cursor-pointer hover:text-black transition"
                onClick={() => {
                  const target = document.getElementById(link.toLowerCase().replace(" ", ""));
                  if (target) target.scrollIntoView({ behavior: "smooth" });
                }}
              >
                {link}
              </li>
            ))}
          </ul>
        </div>

        {/* Right: Social & Contact */}
        <div>
          <h3 className="font-semibold mb-2">Connect With Us</h3>
          <div className="flex gap-4 text-gray-800 mb-2">
            <FaFacebookF className="cursor-pointer hover:text-black transition" />
            <FaInstagram className="cursor-pointer hover:text-black transition" />
            <FaTwitter className="cursor-pointer hover:text-black transition" />
            <FaEnvelope className="cursor-pointer hover:text-black transition" />
          </div>
          <p className="text-gray-700 text-sm">Email: info@exmle.com</p>
        </div>
      </div>

      {/* Bottom */}
      <div className="bg-[#BDA0A2] text-center py-4 text-gray-800 text-sm">
        &copy; {new Date().getFullYear()} Exmle. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
