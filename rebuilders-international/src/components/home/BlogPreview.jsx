import useContent from "../../hooks/useContent";
import { PostCard } from "../cards";
import SectionHeading from "../SectionHeading";
import { RevealItem, Stagger } from "../Reveal";

export default function BlogPreview() {
  const { posts } = useContent();
  return (
    <section className="pb-24 pt-8">
      <div className="container-x">
        <SectionHeading center pill="From the Blog" title="Latest" highlight="insights" text="Short reads on growth, leadership, mentorship and wellbeing." />
        <Stagger className="mt-12 grid gap-6 md:grid-cols-3">
          {posts.slice(0, 3).map((p) => <RevealItem key={p.id}><PostCard post={p} /></RevealItem>)}
        </Stagger>
      </div>
    </section>
  );
}
