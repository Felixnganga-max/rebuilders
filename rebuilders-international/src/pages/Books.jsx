import useContent from "../hooks/useContent";
import { img } from "../lib/images";
import PageHero from "../components/PageHero";
import { BookCard } from "../components/cards";
import { RevealItem, Stagger } from "../components/Reveal";
import CardRow from "../components/CardRow";
import PaymentInfo from "../components/PaymentInfo";
import EmptyState from "../components/EmptyState";

export default function Books() {
  const { books } = useContent();
  return (
    <>
      <PageHero image={img.books2} pill="Books" title="Words that help you" highlight="rebuild" text="Books by Doris on leadership, healing and purpose. Order on WhatsApp, pay using the details below, and we will arrange delivery." />
      <section className="py-24">
        <div className="container-x">
          {books.length === 0 ? (
            <EmptyState title="No books yet" text="New books will be listed here soon." />
          ) : (
            <CardRow cols="md:grid-cols-2 lg:grid-cols-4">
              {books.map((b) => <RevealItem key={b.id}><BookCard b={b} /></RevealItem>)}
            </CardRow>
          )}
        </div>
      </section>
      <PaymentInfo />
    </>
  );
}
