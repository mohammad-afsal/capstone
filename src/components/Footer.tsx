import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <span className="text-2xl font-bold bg-gradient-to-r from-[#FFB00F] to-[#FF4D00] bg-clip-text text-transparent">
              Capstone
            </span>
            <p className="mt-4 text-white/60 max-w-md leading-relaxed">
              At Capstone Business Intelligence, we craft exceptional platforms
              for knowledge sharing and networking. Our expertise lies in
              connecting government and private sectors through transformative
              global conferences.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/"
                  className="text-white/60 hover:text-white transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-white/60 hover:text-white transition-colors"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  // to="/services"
                  to="/"
                  className="text-white/60 hover:text-white transition-colors"
                >
                  Services
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-4">Services</h4>
            <ul className="space-y-3">
              <li className="text-white/60">Exhibitions</li>
              <li className="text-white/60">Conferences</li>
              <li className="text-white/60">B2B Events</li>
              <li className="text-white/60">CXO Boardrooms</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-sm">
            © 2026 Capstone Events. All rights reserved.
          </p>
          <div className="flex gap-6">
            <span className="text-white/40 text-sm hover:text-white/60 cursor-pointer transition-colors">
              Privacy Policy
            </span>
            <span className="text-white/40 text-sm hover:text-white/60 cursor-pointer transition-colors">
              Terms of Service
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
