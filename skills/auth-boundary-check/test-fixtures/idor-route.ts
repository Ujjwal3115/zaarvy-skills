// VIOLATION: IDOR — deletes record by ID without checking session or ownership
export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  await db.project.delete({ where: { id: params.id } });
  return Response.json({ deleted: true });
}
