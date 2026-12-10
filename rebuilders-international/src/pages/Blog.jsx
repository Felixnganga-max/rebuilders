import useContent from "../hooks/useContent";
import { assets } from "../assets/assets";
import PageHero from "../components/PageHero";
import { PostCard } from "../components/cards";
import CardRow from "../components/CardRow";
import EmptyState from "../components/EmptyState";

export default function Blog() {
  const { posts } = useContent();
  return (
    <>
      <PageHero image={assets.reb10} pill="Blog" title="Insights for the" highlight="rebuilding journey" text="Articles on growth, leadership, mentorship and wellbeing." />
      <section className="py-10 md:py-16">
        <div className="container-x">
          {posts.length === 0 ? (
            <EmptyState title="No posts yet" text="Articles will appear here soon." />
          ) : (
            <CardRow cols="md:grid-cols-2 lg:grid-cols-3">
              {posts.map((p) => <div key={p.id}><PostCard post={p} /></div>)}
            </CardRow>
          )}
        </div>
      </section>
    </>
  );
}