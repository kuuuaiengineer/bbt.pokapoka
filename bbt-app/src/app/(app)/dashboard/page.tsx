import { redirect } from "next/navigation";

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ owner?: string }>;
}) {
  const sp = await searchParams;
  if (sp.owner) {
    redirect(`/calendar?owner=${encodeURIComponent(sp.owner)}`);
  }
  redirect("/calendar");
}
