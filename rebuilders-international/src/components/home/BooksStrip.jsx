import { books } from "../../lib/mockData";
import { BookCard } from "../cards";
import SectionHeading from "../SectionHeading";
import Button from "../Button";
import Reveal, { RevealItem, Stagger } from "../Reveal";

export default function BooksStrip() {
  return (
    <section className="bg-brand-mist py-24">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading pill="Books" title="Read, reflect," highlight="rebuild" />
          <Reveal from="right"><Button to="/books" variant="outline">Shop All Books</Button></Reveal>
        </div>
        <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {books.map((b) => <RevealItem key={b.id}><BookCard b={b} /></RevealItem>)}
        </Stagger>
      </div>
    </section>
  );
}
