import { Link } from "react-router-dom";
import { ArrowUpRight, ExternalLink, ImagePlus, Plus } from "lucide-react";
import useContent from "../../hooks/useContent";
import useAuth from "../../hooks/useAuth";
import { Card, PageHeader } from "../../components/dashboard/ui";
import { resourceList } from "./resources";

export default function Overview() {
  const content = useContent();
  const { user } = useAuth();
  const live = content.banners.find((b) => b.active);
  const recent = content.posts.slice(0, 4);
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  return (
    <>
      <PageHeader
        title={`${greeting}, ${user?.name || "Doris"}`}
        description="Everything you change here updates the website straight away."
        actions={
          <Link to="/" target="_blank" className="inline-flex items-center gap-2 border border-brand-ink/15 bg-white px-4 py-2.5 text-sm font-bold transition hover:border-brand-purple hover:text-brand-purple">
            <ExternalLink size={16} /> View website
          </Link>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {resourceList.map((r) => {
          const Icon = r.icon;
          return (
            <Link key={r.key} to={`/dashboard/${r.path}`} className="group flex items-center gap-4 border border-brand-ink/10 bg-white p-5 transition hover:border-brand-purple hover:shadow-card">
              <span className="grid h-12 w-12 shrink-0 place-items-center bg-brand-purple-soft text-brand-purple"><Icon size={22} /></span>
              <div className="min-w-0 flex-1">
                <p className="text-sm text-brand-ink/60">{r.title}</p>
                <p className="font-display text-3xl font-extrabold">{content[r.key].length}</p>
              </div>
              <ArrowUpRight size={18} className="text-brand-ink/30 transition group-hover:text-brand-purple" />
            </Link>
          );
        })}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Card title="Quick actions" className="lg:col-span-1">
          <div className="grid gap-3">
            {[
              ["/dashboard/posts", "Write a blog post", Plus],
              ["/dashboard/books", "Add a book", Plus],
              ["/dashboard/programs", "Add a program", Plus],
              ["/dashboard/banners", "Upload an ad banner", ImagePlus],
            ].map(([to, label, I]) => (
              <Link key={to} to={to} className="flex items-center justify-between border border-brand-ink/10 px-4 py-3 text-sm font-bold transition hover:border-brand-purple hover:bg-brand-purple-soft hover:text-brand-purple">
                {label}<I size={16} />
              </Link>
            ))}
          </div>
        </Card>

        <Card title="Live ad banner" description={live ? live.title : "Nothing is floating on the website"} className="lg:col-span-2" actions={<Link to="/dashboard/banners" className="text-sm font-bold text-brand-purple hover:underline">Manage</Link>}>
          <div className="aspect-[6/1] w-full overflow-hidden bg-brand-ink/10">
            {live && (live.image ? <img src={live.image} alt="" className="h-full w-full object-cover" /> : <div className="grid h-full place-items-center bg-brand-purple px-4 text-center text-sm font-extrabold text-white sm:text-lg">{live.title}</div>)}
          </div>
        </Card>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Card title="Latest blog posts" className="lg:col-span-2 [&>div]:!p-0" actions={<Link to="/dashboard/posts" className="text-sm font-bold text-brand-purple hover:underline">View all</Link>}>
          {recent.length === 0 ? (
            <p className="px-5 py-10 text-center text-brand-ink/60">No posts yet.</p>
          ) : (
            <ul className="divide-y divide-brand-ink/10">
              {recent.map((p) => (
                <li key={p.id} className="flex items-center justify-between gap-4 px-5 py-3.5">
                  <div className="min-w-0">
                    <p className="truncate font-bold">{p.title}</p>
                    <p className="text-sm text-brand-ink/60">{p.category} &middot; {p.date}</p>
                  </div>
                  <Link to={`/blog/${p.id}`} target="_blank" className="shrink-0 text-sm font-bold text-brand-purple hover:underline">View</Link>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card title="How bookings and payments work">
          <ul className="space-y-3 text-sm text-brand-ink/70">
            <li><strong className="text-brand-ink">Bookings</strong> go through Calendly. Set your links in Site settings.</li>
            <li><strong className="text-brand-ink">Payments</strong> are not taken on the website. Visitors see your payment details and pay you directly.</li>
            <li><strong className="text-brand-ink">Book orders</strong> open WhatsApp with the book name filled in.</li>
          </ul>
          <Link to="/dashboard/settings" className="mt-4 inline-block text-sm font-bold text-brand-purple hover:underline">Open site settings</Link>
        </Card>
      </div>
    </>
  );
}
