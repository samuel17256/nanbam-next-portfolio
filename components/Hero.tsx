import Image from "next/image";
import Link from "next/link";

const Hero = () => {
  return (
    <div>
      <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center max-w-6xl px-6">
        <div className="flex justify-center md:justify-end order-1 md:order-2">
          <div className="relative w-[250px] h-[250px] sm:w-[300px] sm:h-[300px] md:w-96 md:h-96 overflow-hidden rounded-full shadow-lg border-4 border-cyan-400 lg:mb-30 animate-scaleIn">
            <Image
              src="/profile.png"
              alt="Samuel Luka"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>

        <div className="text-center md:text-left order-2 md:order-1 space-y-6 animate-fadeUp">
          <h1 className="text-5xl md:text-6xl font-extrabold text-white leading-tight">
            Hi, I&apos;m
            <span className="text-transparent bg-clip-text bg-gradient-to-r px-4 from-cyan-400 to-purple-400">
              Samuel Nanbam Luka
            </span>
          </h1>

          <p className="mt-6 text-lg text-gray-300 max-w-lg mx-auto md:mx-0">
            A passionate developer building modern web apps with Next.js, React,
            Node.js, and Docker.
          </p>
          <div className="mt-8 flex gap-4 justify-center md:justify-start">
            <Link
              href="#projects"
              className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-purple-600 text-white rounded-xl shadow-lg hover:opacity-90 transition"
            >
              View My Work
            </Link>
            <Link
              href="#contact"
              className="px-6 py-3 border border-cyan-400 rounded-xl hover:bg-cyan-400 hover:text-black transition"
            >
              Contact Me
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
