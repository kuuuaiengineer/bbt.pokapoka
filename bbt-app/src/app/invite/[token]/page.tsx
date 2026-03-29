import { InviteAcceptClient } from "./InviteAcceptClient";

export default async function InviteTokenPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  return <InviteAcceptClient token={decodeURIComponent(token)} />;
}
