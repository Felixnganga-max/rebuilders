import useContent from "../../hooks/useContent";
import { ProgramCard } from "../cards";
import SectionHeading from "../SectionHeading";
import Button from "../Button";
import Reveal, { RevealItem, Stagger } from "../Reveal";
import CardRow from "../CardRow";

export default function FeaturedPrograms() {
  const { programs } = useContent();
  if (!programs.length) return null;
  return (
    <section className="bg-brand-mist py-24">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading pill="Featured Programs" title="Programs that" highlight="change trajectories" />
          <Reveal from="right"><Button to="/what-we-do#programs" variant="outline">View All Programs</Button></Reveal>
        </div>
        <CardRow cols="md:grid-cols-2 lg:grid-cols-3" className="mt-12">
          {programs.slice(0, 3).map((p) => (
            <RevealItem key={p.id}><ProgramCard p={p} /></RevealItem>
          ))}
        </CardRow>
      </div>
    </section>
  );
}
