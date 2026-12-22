import { describe, expect, it } from 'vitest';
import { en } from '@/content/en';
import { filterProjects, PROJECT_FILTERS, type ProjectStatusFilter } from '@/lib/projects';

const cards = en.projects.cards;

describe('Projects status filter logic', () => {
  it('returns all cards for "all" without mutating the source array', () => {
    const result = filterProjects(cards, 'all');
    expect(result).toHaveLength(3);
    expect(result).not.toBe(cards);
    expect(result.map((card) => card.name)).toEqual([
      'Health Pal',
      'Weatherly',
      'Nutritionist Website',
    ]);
  });

  it('filters ongoing and completed statuses', () => {
    expect(filterProjects(cards, 'ongoing').map((card) => card.id)).toEqual([
      'health-pal',
      'weatherly',
    ]);
    expect(filterProjects(cards, 'completed').map((card) => card.id)).toEqual([
      'nutritionist-website',
    ]);
  });

  it('exposes the 3 filter keys in display order', () => {
    expect(PROJECT_FILTERS).toEqual(['all', 'ongoing', 'completed']);
    for (const key of PROJECT_FILTERS) {
      expect(() => filterProjects(cards, key as ProjectStatusFilter)).not.toThrow();
    }
  });
});
