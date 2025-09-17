import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

const Footer = () => {
  return (
    <footer className="text-gray-300 py-10 mt-16">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h2 className="text-2xl font-bold">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
              Nanbam Luka
            </span>
          </h2>
          <p className="mt-3 text-gray-400 text-sm leading-relaxed">
            Frontend Developer passionate about building beautiful and
            functional web applications.
          </p>
        </div>

        <div>
          <h3 className="text-lg text-center font-semibold mb-3 text-white">Connect</h3>
          <div className="mt-4 flex justify-center space-x-6 text-cyan-400 text-2xl">
            <a
              href="mailto:samuelnanbam@gmail.com"
              className="hover:text-purple-400 transition"
            >
              <MdEmail />
            </a>
            <a
              href="https://github.com/samuel17256"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-purple-400 transition"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/samuel-nanbam-876215292/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-purple-400 transition"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://x.com/LukaNanbam"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-purple-400 transition"
            >
              <FaTwitter />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="text-center text-gray-500 text-sm mt-10 border-t border-gray-700 pt-6">
        © {new Date().getFullYear()} Nanbam Luka. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
