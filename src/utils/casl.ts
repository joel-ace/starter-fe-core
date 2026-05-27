import { createMongoAbility, type MongoAbility } from '@casl/ability';
import type { Ability } from '../types/rbc.types';

export type AppAbility = MongoAbility;

/**
 * Mirrors the backend's interpolateConditions in AbilityRegistryService.
 * Resolves ${varName} placeholders in condition values against a context map.
 */
const interpolateConditions = (
  conditions: Record<string, unknown>,
  context: Record<string, unknown>,
): Record<string, unknown> => {
  const resolved: Record<string, unknown> = {};

  for (const [key, value] of Object.entries(conditions)) {
    if (value !== null && typeof value === 'object' && !Array.isArray(value)) {
      resolved[key] = interpolateConditions(value as Record<string, unknown>, context);
      continue;
    }

    const templateMatch = typeof value === 'string' ? /^\$\{(.+)\}$/.exec(value) : null;
    if (!templateMatch) {
      resolved[key] = value;
      continue;
    }

    const varName = templateMatch[1] ?? '';
    resolved[key] = varName && varName in context ? context[varName] : value;
  }

  return resolved;
};

/**
 * Builds a CASL MongoAbility from raw computed abilities, resolving any
 * condition templates against the given context before handing off to CASL.
 *
 * Context shape mirrors the backend: { userId, 'user.id': userId }.
 */
export const buildAbility = (
  computedAbilities: Ability[],
  context: Record<string, unknown>,
): AppAbility => {
  const rules = computedAbilities.map((ability) => ({
    action: ability.action,
    subject: ability.subject,
    conditions: ability.conditions
      ? interpolateConditions(ability.conditions, context)
      : undefined,
    fields: ability.fields,
    inverted: ability.inverted,
  }));

  return createMongoAbility(rules);
};
