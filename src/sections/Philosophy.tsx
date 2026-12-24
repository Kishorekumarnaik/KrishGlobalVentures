import { Engraving } from "../components/Engraving";
import { Glow, Reveal, SectionHeading } from "../components/motion";

const PRINCIPLES = [
  {
    n: "01",
    title: "LONG-TERM THINKING",
    text: "We focus on developing businesses with a perspective that extends beyond immediate opportunities.",
  },
  {
    n: "02",
    title: "DISCIPLINED EXECUTION",
    text: "Vision creates direction. Execution transforms that direction into a working enterprise.",
  },
  {
    n: "03",
    title: "STRATEGIC INNOVATION",
    text: "We embrace technology, evolving markets and new approaches to solving real-world problems.",
  },
  {
    n: "04",
    title: "SUSTAINABLE GROWTH",
    text: "We believe in reinvestment, operational discipline and building foundations that can support long-term development.",
  },
];

export function Philosophy() {
  return (
    <section id="philosophy" className="relative overflow-clip bg-[#ede2d1] py-24 sm:py-32">
      <Glow className="-right-20 top-0 h-[28rem] w-[28rem]" tint="bg-[#f5efe4]" />
      <Engraving pattern="rosette" x={0.92} y={0.3} size={0.78} opacity={0.8} />
      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading eyebrow="OUR PHILOSOPHY" title={["Built With Purpose.", "Driven By Vision."]} />
          <Reveal delay={0.15}>
            <p className="max-w-md leading-relaxed text-[#302a23]/85">
              We believe businesses should be built with a long-term perspective rather than short-term pressure. Our
              approach values clarity of vision, reinvestment, patience and disciplined execution.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {PRINCIPLES.map((item, i) => (
            <Reveal key={item.n} delay={i * 0.12} from="flip" className="h-full">
              <div className="group relative h-full overflow-hidden rounded-[24px] bg-[#f5efe4] p-8 ring-1 ring-[#171512]/10 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_28px_60px_-24px_rgba(23,21,18,0.3)]">
                <span className="absolute inset-x-0 bottom-0 h-full origin-bottom scale-y-0 bg-gradient-to-t from-[#e5d1b6]/70 to-transparent transition-transform duration-700 ease-out group-hover:scale-y-100" />
                <span className="font-serif-display relative block text-6xl font-medium text-[#d9c19f] transition-all duration-500 group-hover:-translate-y-1 group-hover:text-[#9a7f5c]">
                  {item.n}
                </span>
                <h3 className="relative mt-6 font-display text-[15px] font-extrabold tracking-[0.14em] text-[#171512]">
                  {item.title}
                </h3>
                <p className="relative mt-3 leading-relaxed text-[#302a23]/80">{item.text}</p>
                <span className="relative mt-7 block h-px w-full origin-left scale-x-0 bg-gradient-to-r from-[#9a7f5c] to-transparent transition-transform duration-700 group-hover:scale-x-100" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
