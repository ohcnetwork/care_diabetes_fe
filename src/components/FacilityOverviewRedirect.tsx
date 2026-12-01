import { Navigate } from "@tanstack/react-router";

/**
 * Replaces core's `FacilityOverview`, so every link to a facility's overview
 * (dashboard, facility switcher, breadcrumbs) opens Search Patients instead.
 *
 * The plug does not know the host's route tree, so it navigates by absolute
 * path. `@tanstack/react-router` is shared with the host, so this uses the
 * host's router.
 */
export default function FacilityOverviewRedirect({
  facilityId,
}: {
  facilityId: string;
}) {
  return <Navigate to={`/facility/${facilityId}/patients`} replace />;
}
