import { clearSession } from "@/lib/auth";
import { jsonSuccess } from "@/lib/api";

export async function POST() {
  await clearSession();
  return jsonSuccess();
}
