import { audiences } from "../../lib/mockData";
import Icon from "../Icon";
import Photo from "../Photo";
import Parallax from "../Parallax";
import { Star, Squiggle } from "../Doodles";
import SectionHeading from "../SectionHeading";
import { RevealItem, Stagger } from "../Reveal";
import CardRow from "../CardRow";

export default function WhoWeServe() {
  return (
    <section className="relative overflow-hidden py-24">
      <Parallax speed={50} className="absolute right-[6%] top-20 hidden lg:block"><Star /></Parallax>
      <Parallax speed={-50} className="absolute left-[3%] bottom-16 hidden lg:block"><Squiggle /></Parallax>
      <div className="container-x relative">
        <SectionHeading center pill="Who We Serve" title="Built for every" highlight="season of growth" text="Whether you lead a company, are shaping your future or simply need a fresh start, there is a path for you." />
        <CardRow cols="md:grid-cols-3" className="mt-14">
          {audiences.map((a) => (
            <RevealItem key={a.id}>
              <div className="group h-full overflow-hidden bg-brand-mist text-center transition hover:-translate-y-2 hover:bg-brand-black hover:text-white hover:shadow-card">
                <Photo src={a.image} alt={a.title} className="h-56 w-full" imgClassName="transition duration-500 group-hover:scale-105" />
                <div className="px-8 pb-8">
                  <span className="relative z-10 -mt-10 mx-auto grid h-20 w-20 place-items-center bg-white text-brand-purple shadow-card transition group-hover:rotate-12">
                    <Icon name={a.icon} size={34} />
                  </span>
                  <h3 className="mt-5 text-2xl font-extrabold">{a.title}</h3>
                  <p className="mt-3 text-brand-ink/70 transition group-hover:text-white/70">{a.text}</p>
                </div>
              </div>
            </RevealItem>
          ))}
        </CardRow>
      </div>
    </section>
  );
}
