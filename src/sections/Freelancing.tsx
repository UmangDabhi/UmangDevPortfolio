import { ArrowUpRight, Bot, Brush, Layers3, Palette, ShoppingBag, Users, Workflow } from "lucide-react";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { profile } from "../data/portfolio";

const services = [
  { icon: Layers3, title: "Websites and platforms", text: "Responsive business websites, content platforms, portals, and custom web applications." },
  { icon: ShoppingBag, title: "E-commerce", text: "Online storefronts, product journeys, catalogue setup, and connected commerce workflows." },
  { icon: Bot, title: "AI and automation", text: "Practical AI features, assistants, and workflow automations designed around real tasks." },
  { icon: Workflow, title: "Apps and integrations", text: "Web and mobile app experiences, APIs, CRM workflows, and third-party integrations." },
  { icon: Palette, title: "UI/UX design", text: "User flows, wireframes, interface design, and clickable prototypes for digital products." },
  { icon: Brush, title: "Graphic design", text: "Digital campaign assets, social graphics, and visual collateral for product launches." },
];

const Freelancing = () => (
  <section id="freelancing" className="py-24 sm:py-32 relative overflow-hidden">
    <div className="absolute -top-16 right-0 w-96 h-96 rounded-full bg-glow-cyan/[0.06] blur-[100px]" aria-hidden />
    <div className="section-shell relative">
      <SectionHeading index="02" label="CodeBoss Freelance Studio" title="A flexible team for the work ahead" />
      <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-6">
        <Reveal className="glass-card glass-card-hover p-7 sm:p-9">
          <p className="text-mist-300 leading-relaxed max-w-2xl">
            CodeBoss is led by co-founders Umang Dabhi and Kishan Godhaniya. We work directly with clients to shape the right scope, then bring in additional specialists or partner companies when a project needs more capacity or a specific skill set.
          </p>
          <div className="grid sm:grid-cols-2 gap-3 mt-8">
            {services.map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-4">
                <Icon className="h-4 w-4 text-glow-cyan mb-3" aria-hidden />
                <h3 className="text-sm font-semibold text-mist-100">{title}</h3>
                <p className="text-xs leading-relaxed text-mist-500 mt-1.5">{text}</p>
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.1} className="flex flex-col gap-5">
          <div className="glass-card p-7 sm:p-8 flex-1">
            <div className="flex items-center gap-3 mb-5">
              <Users className="h-5 w-5 text-glow-cyan" aria-hidden />
              <h3 className="font-display font-bold text-mist-100">Clear scope. Flexible delivery.</h3>
            </div>
            <ul className="space-y-3 text-sm text-mist-400">
              <li><span className="text-glow-cyan">01 /</span> Start with a free 15–30 minute discovery conversation.</li>
              <li><span className="text-glow-cyan">02 /</span> Choose a fixed project, milestone plan, or ongoing support.</li>
              <li><span className="text-glow-cyan">03 /</span> Pricing adapts to requirements, complexity, schedule, and team needs.</li>
            </ul>
            <p className="text-xs text-mist-500 leading-relaxed mt-5">Every quote is tailored to the actual brief. We can phase delivery or adjust scope to fit priorities and budget.</p>
          </div>
          <a href={`mailto:${profile.email}?subject=${encodeURIComponent("CodeBoss project enquiry")}`} className="group flex items-center justify-between gap-4 rounded-2xl border border-glow-cyan/25 bg-glow-cyan/[0.08] p-6 hover:bg-glow-cyan/[0.13] transition-colors">
            <span>
              <span className="block text-xs font-mono uppercase tracking-[0.18em] text-glow-cyan">Free 15–30 minute project discussion</span>
              <span className="block font-display font-semibold text-mist-100 mt-2">Explore the next step with CodeBoss</span>
            </span>
            <ArrowUpRight className="h-5 w-5 text-glow-cyan transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden />
          </a>
        </Reveal>
      </div>
    </div>
  </section>
);

export default Freelancing;
