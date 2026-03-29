import { redirect } from "next/navigation";

/** 旧URL互換: ナビからは削除し、共有の受け取りは設定内で行います。 */
export default function JoinPage() {
  redirect("/settings");
}
