import type { AbilityDefinition, AbilityGroup } from '../types/rbc.types';

export const groupAbilitiesBySubject = (abilities: AbilityDefinition[]): AbilityGroup[] => {
  const map = new Map<string, AbilityDefinition[]>();
  for (const ability of abilities) {
    if (!map.has(ability.subject)) map.set(ability.subject, []);
    map.get(ability.subject)!.push(ability);
  }
  return Array.from(map.entries()).map(([subject, abs]) => ({ subject, abilities: abs }));
};
