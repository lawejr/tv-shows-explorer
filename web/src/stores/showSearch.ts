import { create } from "zustand";

type SearchDraft = {
  locationKey: string;
  query: string;
};

const useSearchStore = create<{ draft: SearchDraft | null }>(() => ({ draft: null }));

export function useSearchDraft(locationKey: string) {
  return useSearchStore((state) => (state.draft?.locationKey === locationKey ? state.draft.query : undefined));
}

export function setSearchDraft(locationKey: string, query: string) {
  useSearchStore.setState({ draft: { locationKey, query } });
}

export function clearSearchDraft(locationKey: string) {
  if (useSearchStore.getState().draft?.locationKey === locationKey) {
    useSearchStore.setState({ draft: null });
  }
}
