import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="w-full border-t border-gray-800 bg-neutral-900 py-12 px-4 shadow-xl">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="space-y-4">
          <Link to="/" className="text-xl font-bold tracking-tighter text-blue-500">
            PULSE
          </Link>
          <p className="text-sm text-gray-500 max-w-xs leading-relaxed">
            Advanced video management, automated processing, and seamless streaming for the modern digital landscape.
          </p>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gray-300">Product</h4>
          <ul className="space-y-2 text-sm text-gray-500">
            <li><Link to="/features" className="hover:text-white transition-colors">Features</Link></li>
            <li><Link to="/pricing" className="hover:text-white transition-colors">Pricing</Link></li>
            <li><Link to="/api" className="hover:text-white transition-colors">API Reference</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gray-300">Company</h4>
          <ul className="space-y-2 text-sm text-gray-500">
            <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
            <li><Link to="/careers" className="hover:text-white transition-colors">Careers</Link></li>
            <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gray-300">Legal</h4>
          <ul className="space-y-2 text-sm text-gray-500">
            <li><Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
            <li><Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
            <li><Link to="/cookies" className="hover:text-white transition-colors">Cookie Policy</Link></li>
          </ul>
        </div>
      </div>

      <div className="container mx-auto mt-12 border-t border-gray-800 pt-8 text-center text-xs text-gray-600">
        &copy; {new Date().getFullYear()} Pulse Video App. Designed for performance and scale.
      </div>
    </footer>
  );
};

export default Footer;
