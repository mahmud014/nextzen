"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { getSession } from "@/lib/auth";

export default function AuthGuard({
  children,
  role,
}: {
  children: React.ReactNode;
  role?: "admin" | "customer";
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const session = getSession();
    if (!session) {
      router.replace(`/login?next=${encodeURIComponent(pathname)}`);
      return;
    }
    if (role === "admin" && session.role !== "admin") {
      router.replace("/dashboard");
      return;
    }
    setAllowed(true);
  }, [pathname, role, router]);

  if (!allowed) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center text-sm text-gray-500">
        Checking your session…
      </div>
    );
  }
  return <>{children}</>;
}
