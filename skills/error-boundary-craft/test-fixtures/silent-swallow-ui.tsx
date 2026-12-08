import { useEffect, useState } from 'react';

export function UserList() {
  const [users, setUsers] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/users')
      .then((r) => r.json())
      .then(setUsers)
      // VIOLATION: Silent error swallow + no loading/error/empty UI state
      .catch(() => {});
  }, []);

  return <ul>{users.map((u) => <li key={u.id}>{u.name}</li>)}</ul>;
}
