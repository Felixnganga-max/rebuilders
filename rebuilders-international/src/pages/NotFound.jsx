import Button from "../components/Button";

export default function NotFound() {
  return (
    <section className="container-x grid min-h-[70vh] place-items-center pt-32 text-center">
      <div>
        <p className="text-brand-purple font-display text-8xl font-extrabold">404</p>
        <h1 className="mt-2 text-3xl font-extrabold">This page is still being rebuilt</h1>
        <div className="mt-8"><Button to="/">Back to Home</Button></div>
      </div>
    </section>
  );
}
