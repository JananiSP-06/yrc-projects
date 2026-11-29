import { GuideStep, GUIDE_KEYS } from '../illustrations/Guides';
import Callout from '../ui/Callout';

const LABELS = {
  dch: { title: 'Drop, Cover and Hold On', steps: { drop: ['DROP', 'Get down onto your hands and knees.'], cover: ['COVER', 'Cover your head and neck. Get under a sturdy table or desk if there is one.'], hold: ['HOLD ON', 'Hold the table leg and move with it. Stay until the shaking stops.'] } },
  sdr: { title: 'Stop, Drop and Roll', steps: { stop: ['STOP', 'Do not run. Running feeds the flames.'], drop: ['DROP', 'Drop to the ground and cover your face with your hands.'], roll: ['ROLL', 'Roll over and over until the flames are out. Then get help.'] } },
};

/** Illustrated 3-step guide (earthquakes: DCH, building fires: SDR). */
export function IllustratedGuide({ set }) {
  const cfg = LABELS[set];
  return (
    <div className="mt-8">
      <h3 className="mb-4 text-2xl">{cfg.title}</h3>
      <ol className="grid gap-4 md:grid-cols-3">
        {GUIDE_KEYS(set).map((k, i) => (
          <li key={k} className="chunky overflow-hidden bg-white">
            <GuideStep set={set} step={k} className="w-full border-b-2 border-ink/15" />
            <div className="p-4">
              <p className="font-heading text-lg font-extrabold"><span className="mr-2 inline-flex h-8 w-8 items-center justify-center rounded-full bg-sun">{i + 1}</span>{cfg.steps[k][0]}</p>
              <p className="mt-1 text-ink-soft">{cfg.steps[k][1]}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Heat exhaustion vs heatstroke comparison. Heatstroke is an emergency. */
export function HeatSigns() {
  return (
    <div className="mt-8">
      <h3 className="mb-4 text-2xl">Heat exhaustion or heatstroke?</h3>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="chunky bg-sun-light p-5">
          <h4 className="text-xl">Heat exhaustion</h4>
          <p className="mt-1 font-semibold text-sun-deep">The body is struggling with heat.</p>
          <p className="mt-3 font-semibold">Signs</p>
          <ul className="list-disc pl-5">
            <li>Heavy sweating, cool and damp skin</li>
            <li>Headache, dizziness, weakness</li>
            <li>Feeling sick, muscle cramps</li>
            <li>Fast, weak pulse</li>
          </ul>
          <p className="mt-3 font-semibold">What to do</p>
          <ul className="list-disc pl-5">
            <li>Move to a cool, shaded place and lie down</li>
            <li>Loosen tight clothes</li>
            <li>Sip water or ORS slowly</li>
            <li>Cool the skin with a wet cloth</li>
            <li>If it does not improve, or the person vomits, get medical help</li>
          </ul>
        </div>
        <div className="chunky border-rose-deep bg-rose-light p-5">
          <h4 className="text-xl">Heatstroke: EMERGENCY</h4>
          <p className="mt-1 font-semibold text-rose-deep">Call 112 immediately.</p>
          <p className="mt-3 font-semibold">Signs</p>
          <ul className="list-disc pl-5">
            <li>Very hot body, red, hot skin (it may be dry or sweaty)</li>
            <li>Confusion, strange behaviour, slurred speech</li>
            <li>Fainting, fits or unconsciousness</li>
            <li>Fast pulse, throbbing headache</li>
          </ul>
          <p className="mt-3 font-semibold">While you wait for help</p>
          <ul className="list-disc pl-5">
            <li>Move the person to shade or a cooler place</li>
            <li>Cool the body with wet cloths, water and fanning</li>
            <li>Do not give drinks if the person is confused or unconscious</li>
          </ul>
        </div>
      </div>
      <Callout tone="danger" title="Suspected heatstroke needs urgent medical help." className="mt-4">Do not wait to see if it gets better.</Callout>
    </div>
  );
}
