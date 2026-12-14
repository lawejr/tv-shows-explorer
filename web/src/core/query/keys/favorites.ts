export const favoritesQueryKey = (email: string | null) => ["favorites", email] as const;

export const favoritesMutationKey = (email: string | null, sessionId: number | null) =>
  ["favorites", email, sessionId] as const;
