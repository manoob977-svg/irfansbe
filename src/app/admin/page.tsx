import type { Metadata } from "next";
import { AdminPortal } from "@/components/AdminPortal";
import { getAdminSession } from "@/lib/admin-auth";
import { getAllBloggerLabels } from "@/lib/blogger";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Post Editor | IRFAN SBE",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminPage() {
  const session = await getAdminSession();
  const labels = getAllBloggerLabels().map((item) => item.label);

  return (
    <AdminPortal
      initialAuthenticated={session.authenticated}
      initialUsername={session.username ?? "admin"}
      existingLabels={labels}
    />
  );
}
