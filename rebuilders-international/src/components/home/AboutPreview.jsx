import { stats } from "../../lib/mockData";
import { img } from "../../lib/images";
import Photo from "../Photo";
import Icon from "../Icon";
import Button from "../Button";
import Parallax, { Float } from "../Parallax";
import SectionHeading from "../SectionHeading";
import Reveal, { RevealItem, Stagger } from "../Reveal";

export default function AboutPreview() {
  return (
    <section className="overflow-hidden py-24">
      <div className="container-x grid items-center gap-16 lg:grid-cols-2">
        <Reveal from="left" className="relative mx-auto h-[420px] w-full max-w-lg sm:h-[500px]">
          <Parallax speed={30} rotate={2} className="absolute inset-y-0 right-0 w-3/4">
            <div className="h-full border-8 border-white bg-brand-purple shadow-card"><Photo src={img.twoWomenLaugh} alt="Two women laughing together" className="h-full w-full" /></div>
          </Parallax>
          <Parallax speed={-40} rotate={4} className="absolute bottom-0 left-0 h-1/2 w-1/2">
            <div className="h-full border-8 border-white bg-brand-black shadow-card"><Photo src={img.twoWomenChairs} alt="Two women in conversation" className="h-full w-full" /></div>
          </Parallax>
          <Float className="absolute left-0 top-10" duration={4.5}>
            <div className="-rotate-6  bg-brand-purple px-6 py-4 text-center text-white shadow-card">
              <p className="font-display text-4xl font-extrabold">10+</p>
              <p className="text-sm font-bold">Years of Experience</p>
            </div>
          </Float>
        </Reveal>

        <div>
          <SectionHeading pill="Get To Know Us" title="Meet the heart behind" highlight="Rebuilders" text="Rebuilders International exists to help people and organizations rebuild stronger foundations, one honest conversation at a time." />
          <Stagger className="mt-8 grid grid-cols-2 gap-6">
            {stats.map((s) => (
              <RevealItem key={s.id} from="right">
                <div className="flex items-center gap-4">
                  <span className="grid h-14 w-14 shrink-0 place-items-center  bg-brand-purple-soft text-brand-purple"><Icon name={s.icon} size={26} /></span>
                  <div>
                    <p className="font-display text-2xl font-extrabold">{s.value}</p>
                    <p className="text-sm text-brand-ink/70">{s.label}</p>
                  </div>
                </div>
              </RevealItem>
            ))}
          </Stagger>
          <Reveal delay={0.2} className="mt-10"><Button to="/about">More About Us</Button></Reveal>
        </div>
      </div>
    </section>
  );
}
