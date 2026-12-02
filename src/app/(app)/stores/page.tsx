import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { listStores } from "@/lib/data";

export default async function StoresIndex() {
  await requireUser();
  const stores = await listStores();
  const first = stores.find((s) => s.is_active) ?? stores[0];
  if (!first) redirect("/settings");
  redirect(`/stores/${first.code}`);
}
