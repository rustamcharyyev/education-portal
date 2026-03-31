export function jsonError(message: string, status = 400) {
  return Response.json({ error: message }, { status });
}

export function jsonSuccess(data: Record<string, unknown> = {}, status = 200) {
  return Response.json({ success: true, ...data }, { status });
}
