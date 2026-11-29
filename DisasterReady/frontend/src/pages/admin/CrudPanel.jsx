import { useState } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { ErrorBox, Loading } from '../../components/ui/DataState';
import useApi from '../../hooks/useApi';
import { errorMessage, fieldErrors } from '../../services/api';

const input = 'min-h-[44px] w-full rounded-xl border-2 border-ink/20 bg-white px-3 focus:border-ocean-deep';

/**
 * A small, reusable admin screen: list, add, edit and delete.
 * `fields` describe the form. `toPayload(form, isNew)` builds the request body. Server messages are shown as they come.
 */
export default function CrudPanel({ title, load, deps = [], fields, blank, toForm = (x) => x, toPayload, onCreate, onUpdate, onDelete, rowTitle, rowSub, expand, noCreate }) {
  const { data, loading, error, reload } = useApi(load, deps);
  const [editing, setEditing] = useState(null); // null | 'new' | item
  const [form, setForm] = useState(blank);
  const [msg, setMsg] = useState({ text: '', fields: {}, ok: false });
  const [busy, setBusy] = useState(false);
  const [open, setOpen] = useState(null);

  const isNew = editing === 'new';
  const start = (item) => { setEditing(item); setForm(item === 'new' ? blank : toForm(item)); setMsg({ text: '', fields: {}, ok: false }); };
  const set = (name) => (e) => setForm((f) => ({ ...f, [name]: e.target.value }));

  const save = async (e) => {
    e.preventDefault();
    setBusy(true); setMsg({ text: '', fields: {}, ok: false });
    try {
      const body = toPayload(form, isNew);
      if (isNew) await onCreate(body); else await onUpdate(editing, body);
      setEditing(null);
      reload();
      setMsg({ text: 'Saved.', fields: {}, ok: true });
    } catch (err) {
      setMsg({ text: err.message && !err.response ? err.message : errorMessage(err), fields: fieldErrors(err), ok: false });
    } finally { setBusy(false); }
  };

  const remove = async (item) => {
    if (!window.confirm(`Delete "${rowTitle(item)}"? This cannot be undone.`)) return;
    try { await onDelete(item); reload(); setMsg({ text: 'Deleted.', fields: {}, ok: true }); } catch (err) { setMsg({ text: errorMessage(err), fields: {}, ok: false }); }
  };

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl">{title}</h2>
        {!noCreate && <button type="button" className="btn btn-primary btn-sm" onClick={() => start('new')}><Plus size={16} aria-hidden="true" /> Add new</button>}
      </div>
      {msg.text && !editing && <p className={`mb-3 rounded-2xl border-2 p-3 ${msg.ok ? 'border-leaf-deep bg-leaf-light' : 'border-rose-deep bg-rose-light'}`} role={msg.ok ? 'status' : 'alert'}>{msg.text}</p>}

      {editing && (
        <form onSubmit={save} className="chunky mb-6 grid gap-3 bg-ocean-light/50 p-4 sm:grid-cols-2" aria-label={isNew ? 'Add new' : 'Edit'}>
          {fields.filter((f) => !f.createOnly || isNew).map((f) => {
            const id = `f-${title}-${f.name}`.replace(/\s+/g, '-');
            const wide = f.type === 'textarea' || f.type === 'json';
            return (
              <div key={f.name} className={wide ? 'sm:col-span-2' : ''}>
                <label htmlFor={id} className="mb-1 block text-sm font-bold">{f.label}</label>
                {f.type === 'textarea' || f.type === 'json' ? (
                  <textarea id={id} rows={f.rows || (f.type === 'json' ? 8 : 3)} value={form[f.name] ?? ''} onChange={set(f.name)} className={`${input} py-2 ${f.type === 'json' ? 'font-mono text-sm' : ''}`} />
                ) : f.type === 'select' ? (
                  <select id={id} value={form[f.name] ?? ''} onChange={set(f.name)} className={input}>
                    {(f.options || []).map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                  </select>
                ) : (
                  <input id={id} type={f.type || 'text'} value={form[f.name] ?? ''} onChange={set(f.name)} className={input} />
                )}
                {f.help && <p className="mt-1 text-xs text-ink-soft">{f.help}</p>}
                {msg.fields[f.name] && <p className="mt-1 text-sm text-rose-deep" role="alert">{msg.fields[f.name]}</p>}
              </div>
            );
          })}
          {msg.text && <p className="rounded-2xl border-2 border-rose-deep bg-rose-light p-3 sm:col-span-2" role="alert">{msg.text}</p>}
          <div className="flex gap-3 sm:col-span-2">
            <button type="submit" className="btn btn-primary btn-sm" disabled={busy}>{busy ? 'Saving...' : 'Save'}</button>
            <button type="button" className="btn btn-white btn-sm" onClick={() => setEditing(null)}>Cancel</button>
          </div>
        </form>
      )}

      {loading && <Loading />}
      {error && <ErrorBox error={error} onRetry={reload} />}
      {data && (data.length ? (
        <ul className="grid gap-2">
          {data.map((item, i) => (
            <li key={item.id ?? i} className="chunky p-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="min-w-0"><span className="block font-heading font-bold">{rowTitle(item)}</span>{rowSub && <span className="block truncate text-sm text-ink-soft">{rowSub(item)}</span>}</span>
                <span className="flex flex-wrap gap-2">
                  {expand && <button type="button" className="btn btn-white btn-sm" aria-expanded={open === item.id} onClick={() => setOpen(open === item.id ? null : item.id)}>{expand.label}</button>}
                  <button type="button" className="btn btn-white btn-sm" onClick={() => start(item)} aria-label={`Edit ${rowTitle(item)}`}><Pencil size={14} aria-hidden="true" /> Edit</button>
                  <button type="button" className="btn btn-white btn-sm" onClick={() => remove(item)} aria-label={`Delete ${rowTitle(item)}`}><Trash2 size={14} aria-hidden="true" /> Delete</button>
                </span>
              </div>
              {expand && open === item.id && <div className="mt-4 border-t-2 border-ink/10 pt-4">{expand.render(item)}</div>}
            </li>
          ))}
        </ul>
      ) : <p className="chunky p-5">Nothing here yet.</p>)}
    </div>
  );
}
