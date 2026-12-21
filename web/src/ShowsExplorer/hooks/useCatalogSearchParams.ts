import { useCatalogUrl } from "../libs/catalogUrl";
import { useSearchDraft } from "../stores/showSearch";

export function useCatalogSearchParams() {
  const url = useCatalogUrl();
  const draft = useSearchDraft(url.locationKey);
  return { ...url, query: draft ?? url.params.query };
}
