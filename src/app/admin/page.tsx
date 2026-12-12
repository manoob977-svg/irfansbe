import type { Metadata } from "next";
import { AdminPortal } from "@/components/AdminPortal";
import { getAdminSession } from "@/lib/admin-auth";
import { getAllBloggerLabelsAsync } from "@/lib/blogger";
import { SITE_CONFIG } from "@/lib/site-config";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Post Editor | IRFAN SBE",
  alternates: {
    canonical: `${SITE_CONFIG.url}/admin`,
  },
  openGraph: {
    title: "Admin Post Editor | IRFAN SBE",
    url: `${SITE_CONFIG.url}/admin`,
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminPage() {
  const session = await getAdminSession();
  const labels = (await getAllBloggerLabelsAsync()).map((item) => item.label);

  return (
    <AdminPortal
      initialAuthenticated={session.authenticated}
      initialUsername={session.username ?? "admin"}
      existingLabels={labels}
    />
  );
}
