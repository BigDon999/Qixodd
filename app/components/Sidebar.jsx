"use client";

import { FiX, FiSearch } from "react-icons/fi";
import {
  FaFutbol,
  FaDice,
  FaTicketAlt,
  FaCoins,
  FaGift,
  FaMedal,
  FaHandshake,
  FaComments,
  FaHeadset,
  FaCog,
  FaBalanceScale,
  FaShieldAlt,
  FaGlobe,
  FaEnvelope,
} from "react-icons/fa";

export default function Sidebar({ isOpen = false, onClose = () => {} }) {
  return (
    <>
      {/* Mobile overlay */}
      <div
        className={`fixed inset-0 z-40 bg-black bg-opacity-50 md:hidden transition-opacity ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={onClose}
      />

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 z-50 h-244 w-80 bg-[#3A434B] text-white p-5 overflow-y-auto transform transition-transform duration-300
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0 md:static`}
      >
        {/* Close button (mobile only) */}
        <div className="flex justify-end md:hidden mb-4">
          <button
            onClick={onClose}
            aria-label="Close sidebar"
            className="p-2 rounded hover:bg-gray-800"
          >
            <FiX size={22} />
          </button>
        </div>

        {/* Search input */}
        <div className="mb-6">
          <div
            className="flex items-center rounded-lg px-3 py-3"
            style={{ backgroundColor: "#4C4C4C" }}
          >
            <FiSearch className="text-gray-300 mr-2" />
            <input
              type="text"
              placeholder="Search a Game..."
              className="bg-transparent outline-none w-full text-sm placeholder-gray-400"
            />
          </div>
        </div>

        {/* ONE container for menus */}
        <div className="p-4 rounded-lg" style={{ backgroundColor: "#323738" }}>
          {/* Main Menu */}
          <h3 className="text-lg font-semibold mb-4 tracking-wide">Main Menu</h3>
          <ul className="space-y-2 mb-6">
            <li className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-700 cursor-pointer">
              <FaFutbol /> <span>Sports</span>
            </li>
            <li className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-700 cursor-pointer">
              <FaDice /> <span>Casino</span>
            </li>
            <li className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-700 cursor-pointer">
              <FaTicketAlt /> <span>Lottery Draw</span>
            </li>
            <li className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-700 cursor-pointer">
              <FaCoins /> <span>Slots</span>
            </li>
            <li className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-700 cursor-pointer">
              <FaGift /> <span>Bonus</span>
            </li>
          </ul>

          {/* Social */}
          <h3 className="text-lg font-semibold mb-4 tracking-wide">Social</h3>
          <ul className="space-y-2 mb-6">
            <li className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-700 cursor-pointer">
              <FaMedal /> <span>Haven Loyalty</span>
            </li>
            <li className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-700 cursor-pointer">
              <FaHandshake /> <span>Affiliate</span>
            </li>
            <li className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-700 cursor-pointer">
              <FaComments /> <span>Forum</span>
            </li>
            <li className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-700 cursor-pointer">
              <FaHeadset /> <span>Help Desk</span>
            </li>
          </ul>

          {/* Others */}
          <h3 className="text-lg font-semibold mb-4 tracking-wide">Others</h3>
          <ul className="space-y-2">
            <li className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-700 cursor-pointer">
              <FaCog /> <span>Settings</span>
            </li>
            <li className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-700 cursor-pointer">
              <FaBalanceScale /> <span>Provably Fair</span>
            </li>
            <li className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-700 cursor-pointer">
              <FaShieldAlt /> <span>Responsible Gambling</span>
            </li>
            <li className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-700 cursor-pointer">
              <FaGlobe /> <span>Language: English</span>
            </li>
            <li className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-700 cursor-pointer">
              <FaEnvelope /> <span>Contact Us</span>
            </li>
          </ul>
        </div>
      </aside>
    </>
  );
}
