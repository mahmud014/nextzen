import type { Metadata } from "next";
import SettingsPage from "@/components/account/SettingsPage";

export const metadata: Metadata = {
  title: "Account Settings | NextZen",
  description: "Manage your NextZen profile, security, address and preferences.",
};

export default function Page() {
  return <SettingsPage />;
}
