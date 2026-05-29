import Section from "./Section";
import FadeIn from "./FadeIn";

const skills = [
  {
    category: "Frontend",
    items: ["Next.js", "React.js", "Tailwind CSS", "TypeScript", "JavaScript"],
  },
  {
    category: "Backend",
    items: ["Node.js", "FastAPI", "Flask", "Next.js API Routes", "Prisma"],
  },
  {
    category: "AI & LLM",
    items: ["Ollama", "llama.cpp", "vLLM", "Hugging Face", "PyTorch", "TensorFlow", "Prompt Engineering"],
  },
  {
    category: "Databases & DevOps",
    items: ["PostgreSQL", "MySQL", "Docker", "n8n", "Swagger"],
  },
];

export default function About() {
  return (
    <Section id="about">
      <div className="grid lg:grid-cols-2 gap-16 items-start">
        {/* Bio */}
        <FadeIn direction="left">
          <p className="font-mono text-cyan-400 text-xs tracking-[0.25em] uppercase mb-4">
            01. About Me
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-100 leading-snug mb-6">
            Building AI that works{" "}
            <span className="text-cyan-400">in the real world</span>
          </h2>
          <div className="space-y-4 text-slate-400 leading-relaxed">
            <p>
              I&apos;m an AI Software Developer with hands-on experience building
              and integrating large language model (LLM) applications into
              production-ready systems. I specialise in designing intelligent
              agents, tool integration, and prompt engineering to enable dynamic
              AI behaviour.
            </p>
            <p>
              Experienced in full-stack development with Next.js, I&apos;m
              passionate about delivering real-world AI solutions through scalable
              web architectures and cutting-edge natural language technologies.
            </p>
            <p className="text-slate-500 text-sm font-mono">
              🎓 BSc Computer Science (Data Science) · GPA 3.8/4.0 · UTAR
            </p>
          </div>
        </FadeIn>

        {/* Skills */}
        <FadeIn direction="right" delay={0.15}>
          <div className="space-y-7">
            {skills.map(({ category, items }) => (
              <div key={category}>
                <p className="font-mono text-xs text-slate-500 uppercase tracking-[0.2em] mb-3">
                  {category}
                </p>
                <div className="flex flex-wrap gap-2">
                  {items.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1 text-sm font-mono text-cyan-400 bg-cyan-400/5 border border-cyan-400/20 rounded-full"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </Section>
  );
}
