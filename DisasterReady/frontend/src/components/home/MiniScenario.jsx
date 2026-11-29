import ScenarioPlayer from '../games/ScenarioPlayer';
import { SCENARIOS } from '../../data/scenarios';

/** The home page teaser: the first scenario (earthquake in the classroom). */
export default function MiniScenario() {
  return <ScenarioPlayer scenario={SCENARIOS[0]} />;
}
