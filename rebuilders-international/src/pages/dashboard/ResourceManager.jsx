import { useMemo, useState } from "react";
import toast from "react-hot-toast";
import { Pencil, Plus, Search, Trash2 } from "lucide-react";
import useContent from "../../hooks/useContent";
import { Btn, Card, ConfirmDialog, ImageField, Label, PageHeader, SlideOver } from "../../components/dashboard/ui";

function FieldInput({ field, value, onChange }) {
  if (field.type === "image") return <ImageField label={field.label} value={value} onChange={onChange} />;
  const common = {
    id: `f-${field.name}`,
    className: "input",
    value: value ?? "",
    required: field.required,
    placeholder: field.placeholder,
    onChange: (e) => onChange(e.target.value),
  };
  return (
    <div>
      <label htmlFor={common.id}><Label>{field.label}{field.required ? " *" : ""}</Label></label>
      {field.type === "textarea" ? (
        <textarea rows={field.rows || 4} {...common} />
      ) : field.type === "select" ? (
        <select {...common}>
          {field.options.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      ) : (
        <input type="text" {...common} />
      )}
    </div>
  );
}

/** Generic list + add/edit panel + delete confirmation, driven by a config from resources.js. */
export default function ResourceManager({ config }) {
  const content = useContent();
  const items = content[config.key];
  const titleField = config.titleField || "title";
  const hasImage = config.fields.some((f) => f.type === "image");
  const imageField = config.fields.find((f) => f.type === "image")?.name;

  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState(null); // null | { id?: string, values }
  const [deleting, setDeleting] = useState(null);
  const [saving, setSaving] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((x) => JSON.stringify(x).toLowerCase().includes(q));
  }, [items, query]);

  const startAdd = () => setEditing({ values: { ...config.defaults } });
  const startEdit = (item) => setEditing({ id: item.id, values: { ...item } });
  const setValue = (name, v) => setEditing((e) => ({ ...e, values: { ...e.values, [name]: v } }));

  const save = async (e) => {
    e.preventDefault();
    const { id, values } = editing;
    setSaving(true);
    try {
      if (id) {
        await content.updateItem(config.key, id, values);
        toast.success(`${config.singular} updated`);
      } else {
        await content.addItem(config.key, values);
        toast.success(`${config.singular} added. It is now live on the website.`);
      }
      setEditing(null);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  const confirmDelete = async () => {
    try {
      await content.removeItem(config.key, deleting.id);
      toast(`${config.singular} deleted`);
      setDeleting(null);
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <>
      <PageHeader
        title={config.title}
        description={config.description}
        actions={<Btn onClick={startAdd}><Plus size={16} /> Add {config.singular.toLowerCase()}</Btn>}
      />

      <Card
        title={`${items.length} ${items.length === 1 ? "item" : "items"}`}
        actions={
          <div className="relative w-full sm:w-64">
            <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-brand-ink/40" />
            <input className="input !py-2 !pl-9 text-sm" placeholder="Search..." value={query} onChange={(e) => setQuery(e.target.value)} aria-label={`Search ${config.title}`} />
          </div>
        }
        className="[&>div]:!p-0"
      >
        {filtered.length === 0 ? (
          <div className="px-5 py-16 text-center">
            <p className="font-bold">{items.length === 0 ? `No ${config.title.toLowerCase()} yet` : "Nothing matches your search"}</p>
            <p className="mt-1 text-sm text-brand-ink/60">{items.length === 0 ? "Add the first one and it will appear on the website straight away." : "Try a different word."}</p>
            {items.length === 0 && <Btn className="mt-5" onClick={startAdd}><Plus size={16} /> Add {config.singular.toLowerCase()}</Btn>}
          </div>
        ) : (
          <ul className="divide-y divide-brand-ink/10">
            {filtered.map((item) => (
              <li key={item.id} className="flex items-center gap-4 px-5 py-4 hover:bg-brand-mist/60">
                {hasImage && (
                  <div className="hidden h-14 w-20 shrink-0 overflow-hidden bg-brand-ink/10 sm:block">
                    {item[imageField] && <img src={item[imageField]} alt="" className="h-full w-full object-cover" />}
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <p className="truncate font-bold">{item[titleField] || "Untitled"}</p>
                  <p className="truncate text-sm text-brand-ink/60">{config.subtitle(item)}</p>
                </div>
                <div className="flex shrink-0 gap-1">
                  <button type="button" onClick={() => startEdit(item)} aria-label={`Edit ${item[titleField]}`} className="p-2 text-brand-ink/60 transition hover:bg-brand-purple-soft hover:text-brand-purple"><Pencil size={18} /></button>
                  <button type="button" onClick={() => setDeleting(item)} aria-label={`Delete ${item[titleField]}`} className="p-2 text-brand-ink/60 transition hover:bg-red-50 hover:text-red-600"><Trash2 size={18} /></button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Card>

      <SlideOver
        open={!!editing}
        title={editing?.id ? `Edit ${config.singular.toLowerCase()}` : `Add ${config.singular.toLowerCase()}`}
        onClose={() => setEditing(null)}
        footer={
          <>
            <Btn variant="outline" onClick={() => setEditing(null)}>Cancel</Btn>
            <Btn disabled={saving} onClick={() => document.getElementById("resource-form")?.requestSubmit()}>{saving ? "Saving..." : editing?.id ? "Save changes" : `Add ${config.singular.toLowerCase()}`}</Btn>
          </>
        }
      >
        {editing && (
          <form id="resource-form" onSubmit={save} className="space-y-5">
            {config.fields.map((f) => (
              <FieldInput key={f.name} field={f} value={editing.values[f.name]} onChange={(v) => setValue(f.name, v)} />
            ))}
          </form>
        )}
      </SlideOver>

      <ConfirmDialog
        open={!!deleting}
        title={`Delete this ${config.singular.toLowerCase()}?`}
        message={`"${deleting?.[titleField] || ""}" will be removed from the website. This cannot be undone.`}
        onConfirm={confirmDelete}
        onCancel={() => setDeleting(null)}
      />
    </>
  );
}
