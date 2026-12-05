import { books } from "../lib/mockData";
import PageHero from "../components/PageHero";
import { BookCard } from "../components/cards";
import { RevealItem, Stagger } from "../components/Reveal";
import PaymentInfo from "../components/PaymentInfo";

export default function Books() {
  return (
    <>
      <PageHero pill="Books" title="Words that help you" highlight="rebuild" text="Books by Doris on leadership, healing and purpose. Order on WhatsApp, pay using the details below, and we will arrange delivery." />
      <section className="py-24">
        <div className="container-x">
          <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {books.map((b) => <RevealItem key={b.id}><BookCard b={b} /></RevealItem>)}
          </Stagger>
        </div>
      </section>
      <PaymentInfo />
    </>
  );
}
