import { redirect } from "next/navigation";
import { getScope } from "@/lib/scope";

export default async function StoresIndex() {
  const sc = await getScope();
  const stores = sc.stores.filter((s) => sc.viewStoreIds.has(s.id));
  const first = stores.find((s) => s.is_active) ?? stores[0];
  if (!first) redirect("/settings");
  redirect(`/stores/${first.code}`);
}
