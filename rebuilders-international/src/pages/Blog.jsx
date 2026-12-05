import useContent from "../hooks/useContent";
import { img } from "../lib/images";
import PageHero from "../components/PageHero";
import { PostCard } from "../components/cards";
import { RevealItem, Stagger } from "../components/Reveal";
import CardRow from "../components/CardRow";

export default function Blog() {
  const { posts } = useContent();
  return (
    <>
      <PageHero image={img.womanWriting} pill="Blog" title="Insights for the" highlight="rebuilding journey" text="Articles on growth, leadership, mentorship and wellbeing." />
      <section className="py-24">
        <div className="container-x">
          {posts.length === 0 ? (
            <p className="text-center text-brand-ink/60">No posts yet. Check back soon.</p>
          ) : (
            <CardRow cols="md:grid-cols-2 lg:grid-cols-3">
              {posts.map((p) => <RevealItem key={p.id}><PostCard post={p} /></RevealItem>)}
            </CardRow>
          )}
        </div>
      </section>
    </>
  );
}
