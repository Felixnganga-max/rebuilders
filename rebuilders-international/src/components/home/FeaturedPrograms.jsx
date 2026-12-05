import { programs } from "../../lib/mockData";
import { ProgramCard } from "../cards";
import SectionHeading from "../SectionHeading";
import Button from "../Button";
import Reveal, { RevealItem, Stagger } from "../Reveal";

export default function FeaturedPrograms() {
  return (
    <section className="bg-brand-mist py-24">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading pill="Featured Programs" title="Programs that" highlight="change trajectories" />
          <Reveal from="right"><Button to="/what-we-do#programs" variant="outline">View All Programs</Button></Reveal>
        </div>
        <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {programs.slice(0, 3).map((p) => (
            <RevealItem key={p.id}><ProgramCard p={p} /></RevealItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
