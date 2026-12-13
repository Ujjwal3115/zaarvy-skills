// VIOLATION: UI component directly imports database client
import { db } from '@/server/db';

export async function BillingBadge({ orgId }: { orgId: string }) {
  const org = await db.org.findUnique({ where: { id: orgId } });
  return <span>{org?.plan}</span>;
}
