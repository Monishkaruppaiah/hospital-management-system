import { useMemo, useState } from "react";
import { CircleUserRound, Menu, X } from "lucide-react";

const avatars = [
  "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100",
  "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100",
  "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100",
  "https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg?auto=compress&cs=tinysrgb&w=100",
];

const navLinks = [
  { label: "Home", href: "#" },
  { label: "Our Approach", href: "#" },
  { label: "Healing Methods", href: "#" },
];

const Home = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const bulletPattern = useMemo(
    () => (
      <div className="relative h-5 w-5">
        {Array.from({ length: 9 }).map((_, index) => {
          const row = Math.floor(index / 3);
          const col = index % 3;
          return (
            <span
              key={index}
              className="absolute h-[2.5px] w-[2.5px] rounded-sm bg-white/60"
              style={{
                left: `${col * 7}px`,
                top: `${row * 7}px`,
              }}
            />
          );
        })}
      </div>
    ),
    []
  );

  return (
    <div className="relative h-screen w-screen overflow-hidden text-white">
      <div className="absolute inset-0">
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260715_082433_69699cf8-444b-4484-93cc-053e57896dfd.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          crossOrigin="anonymous"
        />
      </div>

      <div className="absolute inset-0 bg-black/20" />

      <header className="relative z-20 px-5 pt-6 sm:px-8 sm:pt-8 md:px-16 lg:px-20">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <svg
              width="32"
              height="32"
              viewBox="0 0 256 256"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="text-white md:w-9 md:h-9"
            >
              <path
                d="M 128 128 C 198.692 128 256 185.308 256 256 L 151.883 256 C 149.812 220.307 120.213 192 84 192 C 47.787 192 18.188 220.307 16.117 256 L 0 256 C 0 185.308 57.308 128 128 128 Z M 104.117 0 C 106.188 35.694 135.787 64 172 64 C 208.213 64 237.812 35.694 239.883 0 L 256 0 C 256 70.692 198.692 128 128 128 C 57.308 128 0 70.692 0 0 Z"
                fill="currentColor"
              />
            </svg>
          </div>

          <div className="hidden items-center justify-center rounded-full liquid-glass px-8 py-3 md:flex">
            {navLinks.map((link, index) => (
              <a
                key={link.label}
                href={link.href}
                className={`text-sm font-medium transition ${
                  index === 0 ? "text-white" : "text-white/70 hover:opacity-100"
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button className="hidden h-10 w-10 rounded-full liquid-glass items-center justify-center md:flex">
              <CircleUserRound className="h-5 w-5 text-white/80" strokeWidth={1.5} />
            </button>

            <button
              type="button"
              className="relative flex h-10 w-10 items-center justify-center rounded-full liquid-glass md:hidden"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <Menu
                className={`absolute inset-0 m-auto h-5 w-5 transition duration-300 ${
                  menuOpen ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"
                }`}
              />
              <X
                className={`absolute inset-0 m-auto h-5 w-5 transition duration-300 ${
                  menuOpen ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-10 md:hidden transition-all duration-500 ${
          menuOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div className="absolute inset-0 bg-black/80 backdrop-blur-xl" />
        <div className="relative z-20 flex h-full flex-col items-center justify-center gap-8 px-8 text-center text-white/90">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="transform-gpu text-2xl font-medium transition duration-500 ease-out hover:text-white"
            >
              {link.label}
            </a>
          ))}

          <div className="flex flex-col items-center gap-3 rounded-3xl bg-white/5 px-6 py-5 liquid-glass">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/5">
              <CircleUserRound className="h-5 w-5 text-white/80" strokeWidth={1.5} />
            </div>
            <span className="text-sm font-light text-white/60">Account</span>
          </div>
        </div>
      </div>

      <main className={`relative z-10 flex h-full flex-col justify-between px-5 pb-10 pt-14 sm:px-8 sm:pt-20 md:px-16 lg:px-20 ${
        menuOpen ? "pointer-events-none opacity-0" : "pointer-events-auto opacity-100"
      }`}
      >
        <section className="max-w-2xl">
          <div className="mb-5 inline-flex items-center gap-3 rounded-full px-3 py-1.5 sm:px-4 sm:py-2 liquid-glass">
            <div className="flex -space-x-2">
              {avatars.map((src, index) => (
                <img
                  key={src}
                  src={src}
                  alt={`avatar-${index}`}
                  className="h-5 w-5 rounded-full border-2 border-white/20 object-cover sm:h-6 sm:w-6"
                />
              ))}
            </div>
            <span className="text-xs font-light text-white/80 sm:text-sm">
              our path to natural wellness
            </span>
          </div>

          <h1 className="text-4xl font-normal leading-[1.05] tracking-[-0.05em] text-white sm:text-5xl md:text-6xl lg:text-7xl">
            Heal Your Body
            <br />
            Naturally
          </h1>

          <p className="mt-4 text-sm font-light text-white/70 sm:mt-5 sm:text-base md:text-lg">
            Holistic wellness. Transformative results.
          </p>

          <button className="mt-6 inline-flex rounded-full px-6 py-3 text-sm font-medium text-white transition duration-300 hover:bg-white/10 sm:mt-8 sm:px-7 sm:py-3.5 liquid-glass">
            Begin Your Journey
          </button>
        </section>

        <section className="flex flex-col gap-6 sm:flex-row sm:items-end sm:gap-10 md:gap-16">
          <div className="flex items-center gap-4">
            <div className="relative h-12 w-12 rounded-2xl bg-white/5 p-3">
              {bulletPattern}
            </div>
            <div>
              <p className="text-xl font-normal text-white sm:text-2xl md:text-3xl">48 Hours</p>
              <p className="text-xs font-light text-white/60 sm:text-sm">Initial Consultation</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="grid h-12 w-12 grid-cols-3 gap-[2px] rounded-2xl bg-white/5 p-[2px]">
              {Array.from({ length: 9 }).map((_, index) => (
                <div
                  key={index}
                  className={`h-full w-full rounded-sm ${index % 2 === 0 ? "bg-white/60" : "bg-white/0"}`}
                />
              ))}
            </div>
            <div>
              <p className="text-xl font-normal text-white sm:text-2xl md:text-3xl">Initial Consultation</p>
              <p className="text-xs font-light text-white/60 sm:text-sm">Healing Sessions</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Home;
