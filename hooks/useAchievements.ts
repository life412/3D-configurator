import { useSneakerStore } from './useSneakerStore';
import { achievements as allAchievements } from '../lib/achievements';

/**
 * Returns all achievements annotated with their unlocked status from the configurator store.
 */
export function useAchievements() {
  const unlocked = useSneakerStore(s => s.achievements);
  return allAchievements.map(a => ({ ...a, unlocked: unlocked.includes(a.id) }));
}
