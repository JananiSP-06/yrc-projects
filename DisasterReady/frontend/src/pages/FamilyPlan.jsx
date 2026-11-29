import { Plus, Printer, Trash2 } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import Callout from '../components/ui/Callout';
import useLocalStorage from '../hooks/useLocalStorage';

const EMPTY = { contacts: [{ name: '', relation: '', phone: '' }], outOfArea: '', meet1: '', meet2: '', safePlaces: '', comms: '', assistance: '', pets: '' };

function Field({ id, label, hint, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block font-heading font-semibold">{label}</label>
      {hint && <p className="mb-1 text-sm text-ink-soft">{hint}</p>}
      {children}
    </div>
  );
}
const input = 'min-h-[48px] w-full rounded-2xl border-2 border-ink/20 bg-white px-4 py-2 focus:border-ocean-deep';

export default function FamilyPlan() {
  const [plan, setPlan] = useLocalStorage('dr.familyplan', EMPTY);
  const set = (k, v) => setPlan({ ...plan, [k]: v });
  const setContact = (i, k, v) => set('contacts', plan.contacts.map((c, idx) => (idx === i ? { ...c, [k]: v } : c)));
  const clear = () => { if (window.confirm('Clear your whole family plan from this device?')) setPlan(EMPTY); };

  return (
    <>
      <PageHeader title="Family Emergency Plan" intro="Fill this in with your family. Everything stays on this device. Nothing is sent or shown to anyone." tone="bg-ocean-light" />
      <section className="section">
        <div className="container-page grid max-w-4xl gap-6">
          <Callout tone="safe" title="Private by design">Your plan is saved only in this browser. Clearing your browser data removes it. Print a copy and keep it where the whole family can find it. Do not share it publicly.</Callout>

          <div className="chunky p-5 sm:p-6">
            <h2 className="text-2xl">Emergency contacts</h2>
            <p className="mb-3 text-ink-soft">Emergency number for India: 112.</p>
            <div className="grid gap-4">
              {plan.contacts.map((c, i) => (
                <div key={i} className="grid gap-2 rounded-2xl bg-cream p-3 sm:grid-cols-[1fr_1fr_1fr_auto]">
                  <input aria-label={`Contact ${i + 1} name`} className={input} placeholder="Name" value={c.name} onChange={(e) => setContact(i, 'name', e.target.value)} />
                  <input aria-label={`Contact ${i + 1} relationship`} className={input} placeholder="Relationship" value={c.relation} onChange={(e) => setContact(i, 'relation', e.target.value)} />
                  <input aria-label={`Contact ${i + 1} phone`} type="tel" inputMode="tel" className={input} placeholder="Phone number" value={c.phone} onChange={(e) => setContact(i, 'phone', e.target.value)} />
                  <button type="button" aria-label={`Remove contact ${i + 1}`} disabled={plan.contacts.length === 1} onClick={() => set('contacts', plan.contacts.filter((_, idx) => idx !== i))} className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-ink/20 bg-white disabled:opacity-40"><Trash2 size={18} /></button>
                </div>
              ))}
            </div>
            <button type="button" className="btn btn-white btn-sm mt-3" onClick={() => set('contacts', [...plan.contacts, { name: '', relation: '', phone: '' }])}><Plus size={16} aria-hidden="true" /> Add a contact</button>
          </div>

          <div className="chunky grid gap-5 p-5 sm:p-6">
            <h2 className="text-2xl">Where to meet</h2>
            <Field id="meet1" label="Meeting point near home" hint="Somewhere easy to find, such as a corner, a park gate or a temple."><input id="meet1" className={input} value={plan.meet1} onChange={(e) => set('meet1', e.target.value)} /></Field>
            <Field id="meet2" label="Meeting point outside the neighbourhood" hint="In case you cannot return home."><input id="meet2" className={input} value={plan.meet2} onChange={(e) => set('meet2', e.target.value)} /></Field>
            <Field id="safe" label="Nearby safe locations" hint="For example a school, a shelter or a relative's house on high ground."><textarea id="safe" rows={3} className={input} value={plan.safePlaces} onChange={(e) => set('safePlaces', e.target.value)} /></Field>
          </div>

          <div className="chunky grid gap-5 p-5 sm:p-6">
            <h2 className="text-2xl">Staying in touch</h2>
            <Field id="out" label="Contact person outside your area" hint="Everyone calls or messages this person to say they are safe."><input id="out" className={input} value={plan.outOfArea} onChange={(e) => set('outOfArea', e.target.value)} /></Field>
            <Field id="comms" label="Family communication arrangements" hint="Who calls whom? Which messaging app? What if phones do not work?"><textarea id="comms" rows={3} className={input} value={plan.comms} onChange={(e) => set('comms', e.target.value)} /></Field>
          </div>

          <div className="chunky grid gap-5 p-5 sm:p-6">
            <h2 className="text-2xl">Special needs</h2>
            <Field id="assist" label="Special assistance requirements" hint="Mobility, medicines, hearing or sight needs, babies, and who will help."><textarea id="assist" rows={3} className={input} value={plan.assistance} onChange={(e) => set('assistance', e.target.value)} /></Field>
            <Field id="pets" label="Pets" hint="Where will pets go? What do they need?"><textarea id="pets" rows={2} className={input} value={plan.pets} onChange={(e) => set('pets', e.target.value)} /></Field>
          </div>

          <div className="no-print flex flex-wrap gap-3">
            <button type="button" className="btn btn-primary" onClick={() => window.print()}><Printer size={18} aria-hidden="true" /> Print my plan</button>
            <button type="button" className="btn btn-white" onClick={clear}><Trash2 size={18} aria-hidden="true" /> Clear plan</button>
          </div>
        </div>
      </section>
    </>
  );
}
