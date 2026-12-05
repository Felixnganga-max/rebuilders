import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import useContent from "../hooks/useContent";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";

export default function BlogPost() {
  const { id } = useParams();
  const { posts } = useContent();
  const post = posts.find((p) => p.id === id);

  if (!post) {
    return (
      <section className="container-x py-40 text-center">
        <h1 className="text-3xl font-extrabold">Post not found</h1>
        <Link to="/blog" className="mt-6 inline-block font-bold text-brand-purple">Back to blog</Link>
      </section>
    );
  }
  return (
    <>
      <PageHero image={post.image} pill={post.category} title={post.title} text={`${post.date} · ${post.readTime}`} />
      <article className="container-x max-w-3xl py-16">
        <Reveal><p className="whitespace-pre-line text-lg leading-8 text-brand-ink/80">{post.body || post.excerpt}</p></Reveal>
        <Link to="/blog" className="mt-10 inline-flex items-center gap-2 font-bold text-brand-purple"><ArrowLeft size={18} /> All posts</Link>
      </article>
    </>
  );
}
