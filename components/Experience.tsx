import Section from "./Section";
import FadeIn from "./FadeIn";
import { experiences } from "@/data/experience";

export default function Experience() {
  return (
    <Section id="experience">
      <FadeIn>
        <p className="font-mono text-cyan-400 text-xs tracking-[0.25em] uppercase mb-4">
          03. Experience
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-slate-100 mb-14">
          Where I&apos;ve worked
        </h2>
      </FadeIn>

      <div className="relative">
        {/* Vertical timeline line */}
        <div className="absolute left-0 top-2 bottom-2 w-px bg-slate-800" />

        <div className="space-y-14 pl-10">
          {experiences.map((exp, i) => (
            <FadeIn key={i} delay={i * 0.1} direction="left">
              <div className="relative">
                {/* Glowing dot */}
                <div className="absolute -left-[41px] top-1.5 w-3 h-3 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.7)]" />

                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between mb-3">
                  <div>
                    <h3 className="text-lg font-bold text-slate-100">
                      {exp.role}
                    </h3>
                    <p className="text-cyan-400 text-sm font-medium mt-0.5">
                      {exp.company}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-slate-500 mt-1 sm:mt-0 shrink-0">
                    {exp.period}
                  </span>
                </div>

                <ul className="space-y-2.5 mt-3">
                  {exp.bullets.map((bullet, j) => (
                    <li
                      key={j}
                      className="flex gap-3 text-slate-400 text-sm leading-relaxed"
                    >
                      <span className="text-cyan-400 mt-0.5 shrink-0 text-xs">
                        ▸
                      </span>
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </Section>
  );
}
