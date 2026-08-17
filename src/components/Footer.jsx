import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Linkedin, Mail, ShieldAlert } from 'lucide-react';
import logoImg from '../assets/logo.png';

// Inline WhatsApp SVG — lucide-react doesn't include this brand icon
const WhatsAppIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.558 4.115 1.535 5.845L.057 23.428a.75.75 0 0 0 .916.948l5.703-1.498A11.951 11.951 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.907 0-3.693-.513-5.228-1.407l-.374-.222-3.884 1.02 1.034-3.774-.244-.389A9.953 9.953 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
  </svg>
);

const Footer = () => {
  return (
    <footer className="bg-[#0A0A1B] border-t border-white/5 pt-12 pb-6">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand Column */}
          <div className="flex flex-col gap-4">
            <Link to="/" className="flex items-center gap-2">
              <img src={logoImg} alt="MncSphere Logo" className="h-8 w-8 rounded-lg object-cover border border-violet-500/30 shadow-md" />
              <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-cyan-400 bg-clip-text text-2xl font-bold text-transparent">
                MncSphere
              </span>
            </Link>
            <p className="text-sm text-gray-400">
              The premier resource sharing and networking platform for college students. Build, share, and grow together.
            </p>
            <div className="text-xs text-gray-500 space-y-1.5 pt-1">
              <p>
                <span className="font-semibold text-gray-400">Founder:</span>{' '}
                <a
                  href="https://linkedin.com/in/pawan-saw-9b1133382"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-violet-400 hover:text-violet-300 transition-colors font-medium"
                >
                  Pawan Saw
                </a>{' '}
                (<a href="mailto:psaw59693@gmail.com" className="hover:text-gray-300 transition-colors">psaw59693@gmail.com</a>)
              </p>
              <div>
                <p className="font-semibold text-gray-400 mb-1">Contributors:</p>
                <ul className="space-y-1 pl-1">
                  <li>
                    •{' '}
                    <a
                      href="https://www.linkedin.com/in/virendra-chabral-132207321"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-violet-400 hover:text-violet-300 transition-colors font-medium"
                    >
                      Virendra Chabral
                    </a>{' '}
                    (<a href="mailto:virendrachabral208@gmail.com" className="hover:text-gray-300 transition-colors">virendrachabral208@gmail.com</a>)
                  </li>
                  <li>
                    •{' '}
                    <a
                      href="https://www.linkedin.com/in/himanshu-kumar-0a3491361"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-violet-400 hover:text-violet-300 transition-colors font-medium"
                    >
                      Himanshu
                    </a>{' '}
                    (<a href="mailto:himanshudav31@gmail.com" className="hover:text-gray-300 transition-colors">himanshudav31@gmail.com</a>)
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link to="/resources" className="hover:text-violet-400">Notes & Papers</Link></li>
              <li><Link to="/community" className="hover:text-violet-400">Student Forums</Link></li>
              <li><Link to="/placements" className="hover:text-violet-400">Placement Prep</Link></li>
              <li><Link to="/college" className="hover:text-violet-400">Academic Notices</Link></li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Connect</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link to="/community" className="hover:text-violet-400">Ask Seniors</Link></li>
              <li><Link to="/marketplace" className="hover:text-violet-400">Buy/Sell Books</Link></li>
              <li><Link to="/college" className="hover:text-violet-400">Academic Notices</Link></li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Support</h4>
            <p className="text-sm text-gray-400 mb-4">Have questions? Reach out to our admin team.</p>
            <div className="flex items-center gap-4 text-gray-400">
              <a href="#" className="hover:text-white"><Github className="h-5 w-5" /></a>
              <a href="https://linkedin.com/in/pawan-saw-9b1133382" target="_blank" rel="noopener noreferrer" className="hover:text-violet-400 transition-colors"><Linkedin className="h-5 w-5" /></a>
              <a href="mailto:mnchubs1911@gmail.com" className="hover:text-violet-400 transition-colors" title="Email Support"><Mail className="h-5 w-5" /></a>
              <a href="https://chat.whatsapp.com/HUwj0dhOoRfDu2lXhNWdQ8" target="_blank" rel="noopener noreferrer" className="hover:text-green-400 transition-colors" title="Join WhatsApp Community"><WhatsAppIcon className="h-5 w-5" /></a>
            </div>
          </div>
        </div>

        <hr className="border-white/5 my-6" />

        <div className="flex flex-col md:flex-row items-center justify-between text-xs text-gray-400 gap-4">
          <p>© {new Date().getFullYear()} MncSphere. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Use</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
