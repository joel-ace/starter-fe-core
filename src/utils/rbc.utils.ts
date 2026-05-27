import type { AbilityDefinition, AbilityGroup, RoleWithAbilities } from '../types/rbc.types';

export const getRoleAbilityIds = (role: RoleWithAbilities | undefined): string[] =>
  (role?.abilities ?? []).filter((a) => !a.inverted && a.id).map((a) => a.id as string);

export const groupAbilitiesBySubject = (abilities: AbilityDefinition[]): AbilityGroup[] => {
  const map = new Map<string, AbilityDefinition[]>();
  for (const ability of abilities) {
    if (!map.has(ability.subject)) map.set(ability.subject, []);
    map.get(ability.subject)!.push(ability);
  }
  return Array.from(map.entries()).map(([subject, abs]) => ({ subject, abilities: abs }));
};
