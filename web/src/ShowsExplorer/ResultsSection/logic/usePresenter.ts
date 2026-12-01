import type { Show } from "@/models/show";

export interface Props {
  shows: Show[];
  selectedShow: Show | null;
  page: number;
  isSearching: boolean;
  resultKey: string;
  onSelect: (id: number) => void;
  favoriteIds: Set<number>;
  onToggleFavorite: (show: Show) => void;
}

export function usePresenter(props: Props) {
  return props;
}
