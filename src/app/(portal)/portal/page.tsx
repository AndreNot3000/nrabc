import * as React from "react";
import { getSessionUser } from "@/modules/auth/services/session.service";
import { getPortalDashboardData } from "@/modules/portal/services/portal.service";
import { PortalDashboardView } from "@/modules/portal/components/PortalDashboardView";

export const metadata = {
  title: "Member Sanctuary Dashboard | New Revelation Assembly",
  description:
    "View your registered event passes, volunteer schedule, giving statement, and pastoral prayer requests.",
};

export default async function MemberPortalDashboardPage() {
  const sessionUser = await getSessionUser();
  const userId = sessionUser ? sessionUser.id : "usr-member-01";

  const dashboardData = await getPortalDashboardData(userId);

  return (
    <div className="py-2">
      <PortalDashboardView data={dashboardData} />
    </div>
  );
}
