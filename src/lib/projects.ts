export type ProjectStatus = 'ongoing' | 'completed';
export type ProjectStatusFilter = 'all' | ProjectStatus;

export const PROJECT_FILTERS: ProjectStatusFilter[] = ['all', 'ongoing', 'completed'];

/** Pure status filter for the Projects page (no URL sync — state is client-only). */
export function filterProjects<T extends { status: ProjectStatus }>(
  cards: readonly T[],
  status: ProjectStatusFilter,
): T[] {
  return status === 'all' ? [...cards] : cards.filter((card) => card.status === status);
}
