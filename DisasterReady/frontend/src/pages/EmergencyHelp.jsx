import { ExternalLink, PhoneCall } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import IconArt from '../components/illustrations/IconArt';
import Callout from '../components/ui/Callout';
import Button from '../components/ui/Button';
import { CALL_TIPS, EMERGENCY_NUMBER, OFFICIAL_LINKS } from '../data/resources';
import useApi from '../hooks/useApi';
import { Loading, OfflineNote } from '../components/ui/DataState';
import { fallbackResources, fetchResources } from '../services/content';

const GROUPS = [
  { title: 'Official disaster alerts', text: 'Sachet is the official alert service. Check it for warnings in your area.', link: OFFICIAL_LINKS[1] },
  { title: 'Weather information', text: 'IMD gives forecasts, heat alerts, cyclone bulletins and rain warnings.', link: OFFICIAL_LINKS[2] },
  { title: 'NDMA resources', text: 'Guidelines, safety material and links to State Disaster Management Authorities.', link: OFFICIAL_LINKS[0] },
  { title: 'Training and research', text: 'NIDM offers disaster-management learning material.', link: OFFICIAL_LINKS[3] },
  { title: 'Emergency response service', text: 'The national emergency response system behind the 112 number.', link: OFFICIAL_LINKS[4] },
];

export default function EmergencyHelp() {
  const { data: resources, loading, offline } = useApi(fetchResources, [], { fallback: fallbackResources });
  const known = new Set(OFFICIAL_LINKS.map((l) => l.url));
  const added = (resources || []).filter((r) => !known.has(r.websiteUrl));
  return (
    <>
      <PageHeader title="Emergency Help" intro="If someone is in danger right now, call 112." tone="bg-rose-light" art={<IconArt name="phone" className="h-full w-full" />}>
        <div className="mt-5"><Button href={`tel:${EMERGENCY_NUMBER}`} variant="alert" className="text-xl"><PhoneCall aria-hidden="true" /> Call {EMERGENCY_NUMBER}</Button></div>
      </PageHeader>
      <section className="section">
        <div className="container-page grid gap-10">
          <Callout tone="danger" title="This website is for learning">DisasterReady does not replace emergency services or official instructions. In an emergency, follow your local authorities.</Callout>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="chunky bg-sun-light p-5 sm:p-6">
              <h2 className="text-2xl">When you call {EMERGENCY_NUMBER}</h2>
              <p className="mt-1 text-ink-soft">{EMERGENCY_NUMBER} is India's single emergency number. It connects you to police, fire and ambulance services.</p>
              <ol className="mt-3 list-decimal space-y-2 pl-5">{CALL_TIPS.map((t) => <li key={t}>{t}</li>)}</ol>
            </div>
            <div className="chunky bg-leaf-light p-5 sm:p-6">
              <h2 className="text-2xl">Evacuation guidance</h2>
              <p className="mt-3">Official evacuation orders come from your district or state authorities. Follow them straight away. Take your emergency kit, help children and older people, and use the routes the authorities tell you to use.</p>
              <h3 className="mt-4 text-lg">First aid</h3>
              <p>Take a first aid course from a recognised organisation, such as the Indian Red Cross Society, so you can help while waiting for medical care.</p>
            </div>
          </div>

          <OfflineNote show={offline} />
          {loading && <Loading label="Loading resources..." />}
          <div>
            <h2 className="mb-4 text-2xl sm:text-3xl">Official resources</h2>
            <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {GROUPS.map((g) => (
                <li key={g.title} className="chunky p-5">
                  <h3 className="text-xl">{g.title}</h3>
                  <p className="mt-1 text-ink-soft">{g.text}</p>
                  <a href={g.link.url} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-[44px] items-center gap-2 font-heading font-semibold text-ocean-deep underline underline-offset-4">Visit {g.link.title}<ExternalLink size={16} aria-label="opens in a new tab" /></a>
                </li>
              ))}
              {added.map((r) => (
                <li key={r.id} className="chunky p-5">
                  <h3 className="text-xl">{r.title}</h3>
                  <p className="mt-1 text-ink-soft">{r.description}</p>
                  <a href={r.websiteUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-[44px] items-center gap-2 font-heading font-semibold text-ocean-deep underline underline-offset-4">Visit website<ExternalLink size={16} aria-label="opens in a new tab" /></a>
                </li>
              ))}
              <li className="chunky p-5">
                <h3 className="text-xl">State disaster management authorities</h3>
                <p className="mt-1 text-ink-soft">Every state has its own authority with local alerts and advice. NDMA's website can help you find yours.</p>
                <a href={OFFICIAL_LINKS[0].url} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-[44px] items-center gap-2 font-heading font-semibold text-ocean-deep underline underline-offset-4">Start at NDMA<ExternalLink size={16} aria-label="opens in a new tab" /></a>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
