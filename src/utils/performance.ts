import { useRef } from 'react';
import type { Ability } from '../types/rbc.types';

export function areAbilitiesEqual(a: Ability[], b: Ability[]): boolean {
  if (a === b) return true;
  if (a.length !== b.length) return false;

  // Create sets of stringified abilities for comparison
  const setA = new Set(a.map((ability) => JSON.stringify(ability)));
  const setB = new Set(b.map((ability) => JSON.stringify(ability)));

  if (setA.size !== setB.size) return false;

  for (const item of setA) {
    if (!setB.has(item)) return false;
  }

  return true;
}

export function shallowEqual<T extends Record<string, unknown>>(a: T, b: T): boolean {
  if (a === b) return true;

  const keysA = Object.keys(a);
  const keysB = Object.keys(b);

  if (keysA.length !== keysB.length) return false;

  for (const key of keysA) {
    if (a[key] !== b[key]) return false;
  }

  return true;
}

export function useStableReference<T>(value: T, isEqual: (a: T, b: T) => boolean = Object.is): T {
  const ref = useRef<T>(value);

  if (!isEqual(ref.current, value)) {
    ref.current = value;
  }

  return ref.current;
}
