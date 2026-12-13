import { useEffect, useState } from 'react';

// VIOLATION: No AbortController cleanup; fast typing causes stale results to overwrite newer ones
export function SearchBox({ query }: { query: string }) {
  const [items, setItems] = useState([]);
  useEffect(() => {
    fetch(`/api/search?q=${query}`).then((r) => r.json()).then(setItems);
  }, [query]);
  return <div>{items.length}</div>;
}
