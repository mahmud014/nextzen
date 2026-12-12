import type { Metadata } from "next";
import AdminApp from "@/components/admin/AdminApp";

export const metadata: Metadata = {
  title: "Admin Dashboard | NextZen",
  description: "NextZen admin dashboard.",
};

export default function Page() {
  return <AdminApp />;
}
