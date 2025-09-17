import React from "react";
import Image from "next/image";

const projects = [
  {
    title: "Personal Blog",
    tech: "React, TailwindCSS",
    description:
      "Created a responsive blog application where users can create, read, and interact with posts. Focused on clean UI, fast performance, and reusable components.",
    image: "/blogs.png", 
    link: "https://blog-posts-mu.vercel.app/", 
  },
  {
    title: "Movie Stream",
    tech: "React, TMDB API",
    description:
      "A movie search app with filtering and dynamic data fetching from TMDB.",
    image: "/movie.png",
    link: "https://movie-stream-jade.vercel.app/",
  },
  {
    title: "Health & Fitness App",
    tech: "HTML, CSS, JavaScript",
    description:
      "Developed a responsive fitness tracking app to log workouts and monitor progress.",
    image: "/fitzen.png",
    link: "https://blockfuse-hackathon.vercel.app/",
  },
];

const Projects: React.FC = () => {
  return (
    <section id="projects" className="relative py-20 text-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-extrabold text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-cyan-50 to-purple-50">
          My Projects
        </h2>

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-gradient-to-b from-gray-900 to-gray-800 rounded-xl shadow-lg overflow-hidden hover:scale-105 transition transform"
            >
              <div className="relative w-full h-48">
                <Image
                  src={project.image}
                  alt={project.title}
                  layout="fill"
                  objectFit="cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-semibold mb-2">{project.title}</h3>
                <p className="text-sm text-gray-400">{project.tech}</p>
                <p className="text-gray-300 mt-3">{project.description}</p>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-4 px-4 py-2 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-lg text-sm font-semibold hover:opacity-90 transition"
                >
                  View Project
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
