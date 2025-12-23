import React from "react";

const Header = () => {
  return (
    <div className="flex justify-between items-center bg-amber-50 px-6 py-4 text-sm">
      
      {/* Left - Logo */}
      <div className="font-bold text-lg">
        Logo
      </div>

      {/* Center - Menu */}
      <div>
        <ul className="flex gap-6">
          <li className="cursor-pointer hover:text-blue-600">Home</li>
          <li className="cursor-pointer hover:text-blue-600">Our Service</li>
          <li className="cursor-pointer hover:text-blue-600">About Us</li>
        </ul>
      </div>

      {/* Right - Contact Button */}
      <div className="border-2 border-blue-600 text-blue-600 px-4 py-1 rounded cursor-pointer hover:bg-blue-600 hover:text-white transition">
  Contact Us
</div>

    </div>
  );
};

export default Header;
