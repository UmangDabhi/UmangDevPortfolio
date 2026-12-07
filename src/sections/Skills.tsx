import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { additionalTechnologies, skillGroups } from "../data/portfolio";

const Skills = () => {
  return (
    <section id="skills" className="py-24 sm:py-32">
      <div className="section-shell">
        <SectionHeading index="05" label="Skills & tools" title="The toolbox" />
        <p className="max-w-2xl text-sm leading-relaxed text-mist-400 mb-8">
          A practical mix of technologies and engineering methods from recent product work. The stack is selected to fit each project.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillGroups.map((group, groupIndex) => (
            <Reveal key={group.category} delay={(groupIndex % 3) * 0.07} className="glass-card glass-card-hover p-7">
              <h3 className="mono-label mb-5">{group.category}</h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill.name}
                    className="rounded-full border border-glow-cyan/15 bg-glow-cyan/[0.06] px-3 py-1.5 text-xs leading-relaxed text-mist-200"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>

        {/* Marquee of additional technologies */}
        <Reveal delay={0.15} className="mt-12 relative overflow-hidden py-4 [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
          <div className="flex w-max gap-3 animate-marquee hover:[animation-play-state:paused]">
            {[...additionalTechnologies, ...additionalTechnologies].map((tech, index) => (
              <span
                key={`${tech}-${index}`}
                className="shrink-0 px-4 py-2 font-mono text-xs rounded-full bg-white/[0.03] border border-white/[0.08] text-mist-400"
              >
                {tech}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Skills;
