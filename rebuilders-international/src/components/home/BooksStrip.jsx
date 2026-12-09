import useContent from "../../hooks/useContent";
import { BookCard } from "../cards";
import SectionHeading from "../SectionHeading";
import Button from "../Button";
import Reveal, { RevealItem, Stagger } from "../Reveal";
import CardRow from "../CardRow";

export default function BooksStrip() {
  const { books } = useContent();
  if (!books.length) return null;
  return (
    <section className="bg-brand-mist py-24">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading pill="Books" title="Read, reflect," highlight="rebuild" />
          <Reveal from="right"><Button to="/books" variant="outline">Shop All Books</Button></Reveal>
        </div>
        <CardRow cols="md:grid-cols-2 lg:grid-cols-4" className="mt-12">
          {books.map((b) => <RevealItem key={b.id}><BookCard b={b} /></RevealItem>)}
        </CardRow>
      </div>
    </section>
  );
}
