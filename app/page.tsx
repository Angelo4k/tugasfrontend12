/*Walaupun Merah bisa jalan*/
"use client";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 border-8 border-black flex flex-col items-center">
      {/* HEADER */}
      <header className="w-full flex justify-between items-center px-8 py-4 bg-gray-200 border-b-4 border-black">
        <h1 className="font-bold text-lg">🖥️ My Portfolio</h1>
        <nav className="flex space-x-4">
          {["Projects", "Blog", "Learn", "Clone me", "Find me"].map((item) => (
            <button
              key={item}
              className="border-2 border-black px-3 py-1 hover:bg-black hover:text-white transition"
            >
              {item}
            </button>
          ))}
        </nav>
      </header>

      {/* HERO SECTION */}
      <section className="flex flex-col md:flex-row justify-between items-center w-full max-w-5xl px-10 py-16 border-b-4 border-black">
        <div>
          <h2 className="text-5xl font-extrabold mb-4">Hello. <br /> I'm Angelo.</h2>
          <p className="text-lg mb-4">
            I'm a web developer using <strong>Next.js</strong> & <strong>Tailwind CSS</strong>.
          </p>
          <button className="border-2 border-black px-4 py-2 hover:bg-black hover:text-white transition">
            <a
              href="https://github.com/angelo4k/"
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-black px-4 py-2 hover:bg-black hover:text-white transition"
            >
              GitHub
            </a>
          </button>
          <button className="border-2 border-black px-4 py-2 hover:bg-black hover:text-white transition">
            <a
              href="mailto:angelowijaya2328@gmail.com"
              className="border-2 border-black px-4 py-2 hover:bg-black hover:text-white transition"
            >
              Gmail
            </a>
          </button>
        </div>

        <Image
          src="/image.jpg"
          alt="Angelo Ardiana Wijaya"
          width={300}
          height={300}
          className="border-4 border-black mt-8 md:mt-0"
        />
      </section>

      {/* QUICK LINKS */}
      <section className="w-full max-w-5xl px-10 py-6 bg-gray-200 border-b-4 border-black">
        <h3 className="font-bold text-xl mb-4">Quick links</h3>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {["Blog", "Projects", "About", "Contact", "Hire Me"].map((item) => (
            <button
              key={item}
              className="border-2 border-black py-2 hover:bg-black hover:text-white transition"
            >
              {item} →
            </button>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section className="w-full max-w-5xl px-10 py-12">
        <h3 className="text-3xl font-bold mb-8">Projects</h3>
        <div className="grid md:grid-cols-2 gap-6">
          {[1, 2].map((p) => (
            <div
              key={p}
              className="border-4 border-black bg-white shadow-[5px_5px_0_#000] p-6"
            >
              <div className="border-b-2 border-black pb-2 mb-3 text-sm">
                2025-11-03
              </div>
              <Image
                src={p === 1 ? "/Project1.jpg" : "/Project2.png"}
                alt="Project"
                width={400}
                height={200}
                className="border-2 border-black mb-3"
              />
              <h4 className="text-xl font-bold">Project {p}</h4>
              <p className="text-sm mb-3">
                Deskripsi singkat tentang proyek yang kamu kerjakan, dibuat dengan React, Next.js, dan Tailwind CSS.
              </p>
              <button className="border-2 border-black px-4 py-2 hover:bg-black hover:text-white transition">
                View project
              </button>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
