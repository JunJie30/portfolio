import FadeIn from "./FadeIn";

export default function Hero() {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Subtle grid background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(34, 211, 238, 0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(34, 211, 238, 0.04) 1px, transparent 1px)
          `,
          backgroundSize: "64px 64px",
        }}
      />
      {/* Radial glow from top */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(34, 211, 238, 0.08), transparent 70%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
        <FadeIn delay={0.1}>
          <p className="font-mono text-cyan-400 text-xs md:text-sm tracking-[0.3em] uppercase mb-6">
            Hi, I&apos;m
          </p>
        </FadeIn>

        <FadeIn delay={0.2}>
          <h1 className="text-6xl md:text-8xl font-bold tracking-tight mb-5">
            <span
              style={{
                background:
                  "linear-gradient(135deg, #e2e8f0 20%, #22d3ee 60%, #a855f7 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Jun Keat
            </span>
          </h1>
        </FadeIn>

        <FadeIn delay={0.3}>
          <p className="font-mono text-slate-400 text-sm md:text-base mb-6 tracking-wide">
            <span className="text-cyan-400">&lt;</span>
            {"AI Software Developer"}
            <span className="text-cyan-400"> /&gt;</span>
          </p>
        </FadeIn>

        <FadeIn delay={0.4}>
          <p className="text-slate-400 text-base md:text-lg leading-relaxed mb-10 max-w-md mx-auto">
            Building intelligent agents and LLM-powered systems that deliver
            real-world impact through full-stack web architectures.
          </p>
        </FadeIn>

        <FadeIn delay={0.5}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 bg-cyan-400 text-slate-950 font-semibold px-7 py-3 rounded-lg hover:bg-cyan-300 transition-colors text-sm"
            >
              View Projects
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 border border-slate-700 text-slate-300 font-semibold px-7 py-3 rounded-lg hover:border-slate-500 hover:text-white transition-colors text-sm"
            >
              Get In Touch
            </a>
          </div>
        </FadeIn>
      </div>

      {/* Scroll indicator */}
      <FadeIn delay={0.8} className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="font-mono text-slate-600 text-[10px] tracking-[0.3em] uppercase">
          scroll
        </span>
        <div className="w-px h-10 bg-gradient-to-b from-slate-600 to-transparent" />
      </FadeIn>
    </div>
  );
}
