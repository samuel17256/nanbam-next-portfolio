import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

export default function ResumePage() {
  return (
    <main className="max-w-4xl mx-auto px-6 py-16 text-white">
      <section className="text-center mb-12">
        <img
          src="/profile.png"
          alt="Samuel Nanbam Luka"
          className="w-32 h-32 mx-auto rounded-full object-cover border-4 border-cyan-400 shadow-lg mb-4"
        />
        <h1 className="text-4xl font-extrabold mb-2">Samuel Nanbam Luka</h1>
        <p className="text-lg text-gray-300">
          Frontend Developer | Full-Stack Enthusiast
        </p>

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
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 mb-2">
          Summary
        </h2>
        <p className="text-gray-300 leading-relaxed">
          Passionate frontend developer with experience building responsive web
          applications using React, Next.js, and TailwindCSS. Skilled in API
          integration and creating user-friendly interfaces. Always eager to
          learn and take on new challenges.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 mb-2">
          Skills
        </h2>
        <ul className="grid grid-cols-2 md:grid-cols-3 gap-3 text-gray-300">
          <li>JavaScript / TypeScript</li>
          <li>React / Next.js</li>
          <li>Node.js / Express</li>
          <li>TailwindCSS</li>
          <li>MongoDB / PostgreSQL</li>
          <li>Git / GitHub</li>
        </ul>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 mb-2">
          Experience
        </h2>
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-semibold">Frontend Developer Intern</h3>
            <p className="text-gray-400">Blockfuse Labs — Jan 2024 Present</p>
            <ul className="list-disc list-inside text-gray-300 mt-2 space-y-1">
              <li>
                Built responsive dashboards with React, improving user
                engagement by 25%.
              </li>
              <li>Collaborated with backend team to integrate REST APIs.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 mb-2">
          Projects
        </h2>
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-semibold">Personal Blog</h3>
            <p className="text-gray-400">React, TailwindCSS</p>
            <p className="text-gray-300">
              Created a responsive blog platform where users can browse, read,
              and interact with posts. Focused on clean UI, reusable components,
              and smooth user experience.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold">Movie Finder</h3>
            <p className="text-gray-400">React, TMDB API</p>
            <p className="text-gray-300">
              A movie search app with filtering and dynamic data fetching from
              TMDB.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-semibold">Health & Fitness App</h3>
            <p className="text-gray-400">HTML, CSS, JavaScript</p>
            <p className="text-gray-300">
              Developed a responsive fitness tracking application that allows
              users to log workouts, monitor progress, and stay motivated with
              an intuitive interface.
            </p>
          </div>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 mb-2">
          Education
        </h2>
        <p className="text-gray-300">N.C.E Integrated Science (2020)</p>
      </section>

      <section className="text-center mt-16">
        <a
          href="/resume.pdf"
          download
          className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-purple-400 text-black font-semibold shadow hover:scale-105 transition"
        >
          Download Resume (PDF)
        </a>
      </section>
    </main>
  );
}
