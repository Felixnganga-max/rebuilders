import useContent from "../../hooks/useContent";
import { PostCard } from "../cards";
import SectionHeading from "../SectionHeading";
import CardRow from "../CardRow";

export default function BlogPreview() {
  const { posts } = useContent();
  if (!posts.length) return null;
  return (
    <section className="pb-14 pt-8 md:pb-24">
      <div className="container-x">
        <SectionHeading center pill="From the Blog" title="Latest" highlight="insights" text="Short reads on growth, leadership, mentorship and wellbeing." />
        <CardRow cols="md:grid-cols-3" className="mt-8 md:mt-12">
          {posts.slice(0, 3).map((p) => <div key={p.id}><PostCard post={p} /></div>)}
        </CardRow>
      </div>
    </section>
  );
}