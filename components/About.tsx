"use client"
import Image from "next/image";

interface AboutProps {
  variant?: 'brief' | 'full';
}

const About: React.FC<AboutProps> = ({ variant = 'full' }) => {
  return (
    <section>
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="relative z-10 max-w-6xl px-6 py-12 grid md:grid-cols-2 gap-12 items-center text-white">
        
        <div className="flex justify-center md:justify-start">
          <div className="relative w-full h-64 md:w-full md:h-96 rounded-2xl overflow-hidden shadow-lg border-2 border-cyan-400">
            <Image
              src="/about.jpeg"
              alt="Samuel Nanbam Luka"
              layout="fill"
              objectFit="cover"
              priority
            />
          </div>
        </div>

        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6">
            About Me
          </h1>
          <p className="text-lg text-gray-300 leading-relaxed">
            Hi, I&apos;m
            <span className="text-cyan-400 font-semibold px-2">Samuel Nanbam Luka</span>, 
            a passionate full-stack developer who loves building modern, scalable, and user-friendly web applications.
            I specialize in
             <span className="text-purple-400 px-2">Html, Css, JavaScript, Next.js, React, Node.js, and Docker,</span> 
            and I enjoy solving real-world problems with clean code and creative designs.
          </p>

          {variant === 'full' && (
            <p className="mt-6 text-lg text-gray-300 leading-relaxed">
              Beyond coding, I&apos;m interested in open-source contributions, tech communities, 
              and continuous learning. My goal is to make an impact by creating innovative 
              solutions that help people and businesses thrive in the digital world.
            </p>
          )}
        </div>
      </div>
    </div>
    </section>
  );
};

export default About;