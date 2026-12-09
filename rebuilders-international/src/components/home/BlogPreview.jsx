import useContent from "../../hooks/useContent";
import { PostCard } from "../cards";
import SectionHeading from "../SectionHeading";
import { RevealItem, Stagger } from "../Reveal";
import CardRow from "../CardRow";

export default function BlogPreview() {
  const { posts } = useContent();
  if (!posts.length) return null;
  return (
    <section className="pb-24 pt-8">
      <div className="container-x">
        <SectionHeading center pill="From the Blog" title="Latest" highlight="insights" text="Short reads on growth, leadership, mentorship and wellbeing." />
        <CardRow cols="md:grid-cols-3" className="mt-12">
          {posts.slice(0, 3).map((p) => <RevealItem key={p.id}><PostCard post={p} /></RevealItem>)}
        </CardRow>
      </div>
    </section>
  );
}
