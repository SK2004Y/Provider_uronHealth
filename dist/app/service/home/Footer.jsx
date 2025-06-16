"use client";
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = Footer;
var link_1 = require("next/link");
var react_1 = require("react");
var fa_1 = require("react-icons/fa");
function Footer() {
    return (<footer className="bg-gray-900 text-gray-300 py-12 px-6 md:px-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Logo & Description */}
        <div>
          <h3 className="text-2xl font-bold text-white mb-4">UronHealth</h3>
          <p className="text-gray-400 leading-relaxed">
            We provide expert healthcare with doctor consultations, diagnostics,
            ambulance support, and radiology. Our gym aids recovery and promotes
            wellness—all under one roof.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <h4 className="text-xl font-semibold text-white mb-6">Quick Links</h4>
          <ul className="space-y-3">
            <li>
              <link_1.default href="/" className="hover:text-blue-500 transition">
                Home
              </link_1.default>
            </li>
            <li>
              <link_1.default href="/services" className="hover:text-blue-500 transition">
                Services
              </link_1.default>
            </li>
            <li>
              <link_1.default href="/patient/component/about" className="hover:text-blue-500 transition">
                About Us
              </link_1.default>
            </li>
            <li>
              <link_1.default href="/service/contact" className="hover:text-blue-500 transition">
                Contact
              </link_1.default>
            </li>
            <li>
              <link_1.default href="#" className="hover:text-blue-500 transition">
                Careers
              </link_1.default>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-xl font-semibold text-white mb-6">Contact Us</h4>
          <ul className="space-y-4">
            <li className="flex items-center space-x-3">
              <fa_1.FaMapMarkerAlt className="text-blue-500"/>
              <span>123 Business Street, City, Country</span>
            </li>
            <li className="flex items-center space-x-3">
              <fa_1.FaPhone className="text-blue-500"/>
              <a href="tel:+1234567890" className="hover:text-blue-500 transition">
                +1 (234) 567-890
              </a>
            </li>
            <li className="flex items-center space-x-3">
              <fa_1.FaEnvelope className="text-blue-500"/>
              <link_1.default href="mailto:info@yourcompany.com" className="hover:text-blue-500 transition">
                info@yourcompany.com
              </link_1.default>
            </li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h4 className="text-xl font-semibold text-white mb-6">Follow Us</h4>
          <div className="flex space-x-6">
            <a href="#" aria-label="Facebook" className="text-gray-400 hover:text-blue-600 transition transform hover:scale-110" target="_blank" rel="noopener noreferrer">
              <fa_1.FaFacebookF size={20}/>
            </a>
            <a href="#" aria-label="Twitter" className="text-gray-400 hover:text-blue-400 transition transform hover:scale-110" target="_blank" rel="noopener noreferrer">
              <fa_1.FaTwitter size={20}/>
            </a>
            <a href="#" aria-label="LinkedIn" className="text-gray-400 hover:text-blue-700 transition transform hover:scale-110" target="_blank" rel="noopener noreferrer">
              <fa_1.FaLinkedinIn size={20}/>
            </a>
            <a href="#" aria-label="Instagram" className="text-gray-400 hover:text-pink-500 transition transform hover:scale-110" target="_blank" rel="noopener noreferrer">
              <fa_1.FaInstagram size={20}/>
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-800 mt-10 pt-6 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} UronHealth. All rights reserved.
      </div>
    </footer>);
}
