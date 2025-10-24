import { useState } from "react";
import { FaRegUserCircle, FaSearch, FaTimes } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const [active, setActive] = useState("Menu");
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");

  const links = ["Menu", "Reservation", "Online Order"];

  // smooth scroll to section
  const handleScroll = (section) => {
    setActive(section);
    const target = document.getElementById(section.toLowerCase().replace(" ", ""));
    if (target) target.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* ---------- Desktop / Tablet Navbar ---------- */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-[#C0B9B3] text-[#111] shadow-md py-4 px-6 flex justify-between items-center">
        {/* Left: Menu Links */}
        <ul className="hidden md:flex gap-6 font-medium text-lg">
          {links.map((link) => (
            <li
              key={link}
              onClick={() => handleScroll(link)}
              className={`relative cursor-pointer transition-all duration-300 pb-1 ${
                active === link ? "text-black" : "text-[#222]"
              }`}
            >
              {link}
              <span
                className={`absolute left-0 bottom-0 h-0.5 bg-black transition-all duration-300 ${
                  active === link ? "w-full" : "w-0 hover:w-full"
                }`}
              />
            </li>
          ))}
        </ul>

        {/* Middle: Logo */}
        <div
          onClick={() => navigate("/")}
          className="text-2xl font-bold tracking-wide cursor-pointer hover:scale-105 transition-transform"
        >
          Exmle
        </div>

        {/* Right: Search + User */}
        <div className="hidden md:flex items-center gap-4">
          {/* Desktop Search Input */}
          <div className="relative flex items-center border border-gray-600 rounded-full px-3 py-1.5 focus-within:ring-2 focus-within:ring-black transition">
            <FaSearch className="text-[#222] mr-2" />
            <input
              type="text"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder="Find your cake..."
              className="bg-transparent outline-none text-[#111] placeholder-gray-700 w-40 focus:w-64 transition-all duration-300"
            />
          </div>

          {/* User Icon → Login Page */}
          <FaRegUserCircle
            size={26}
            className="text-[#222] hover:text-black transition duration-300 cursor-pointer"
            onClick={() => navigate("/login")}
          />
        </div>

        {/* Mobile Search Icon */}
        <div className="md:hidden">
          <FaSearch
            size={22}
            className="text-[#222] hover:text-black transition duration-300 cursor-pointer"
            onClick={() => setSearchOpen(true)}
          />
        </div>
      </nav>

      {/* ---------- Mobile Fullscreen Search ---------- */}
      {searchOpen && (
        <div className="fixed inset-0 bg-[#C0B9B3]/95 flex flex-col items-center justify-center z-[999]">
          <FaTimes
            size={28}
            className="absolute top-6 right-6 text-black cursor-pointer hover:rotate-90 transition-transform duration-300"
            onClick={() => setSearchOpen(false)}
          />
          <h2 className="text-3xl font-bold mb-6">Find your cake</h2>
          <input
            type="text"
            placeholder="Search..."
            className="w-3/4 max-w-md px-5 py-3 rounded-full border border-gray-600 focus:outline-none focus:ring-2 focus:ring-black text-lg text-black placeholder-gray-700"
            autoFocus
          />
        </div>
      )}

      {/* ---------- Mobile Bottom Navbar ---------- */}
      <div className="md:hidden fixed bottom-0 left-0 w-full bg-[#C0B9B3] shadow-md py-3 flex justify-around items-center text-[#111] z-50">
        {links.map((link) => (
          <button
            key={link}
            onClick={() => handleScroll(link)}
            className={`font-medium transition ${
              active === link ? "text-black font-semibold" : "text-[#333]"
            }`}
          >
            {link}
          </button>
        ))}
        <FaRegUserCircle
          size={22}
          className="text-[#222] hover:text-black transition duration-300 cursor-pointer"
          onClick={() => navigate("/login")}
        />
      </div>
    </>
  );
};

export default Navbar;
