import FacilityOverviewRedirect from "@/components/FacilityOverviewRedirect";
import type { PluginManifest } from "@/types";

const manifest: PluginManifest = {
  plugin: "care_diabetes_fe",

  // The lite facility sidebar keeps Appointments, Search Patients and
  // Settings. Ids: care_fe docs/care-apps-architecture-note.md.
  hiddenNavItems: [
    "facility.overview",
    "facility.queues",
    "facility.encounters",
    "facility.locations",
    "facility.services",
    "facility.referrals",
    "facility.resources",
    "facility.users",
    "facility.billing",
  ],

  overrides: [
    {
      // Needs `FacilityOverview` in the host's REACT_MFE_REGISTERED_COMPONENTS.
      component: "FacilityOverview",
      replacement: FacilityOverviewRedirect,
      description: "care_diabetes_fe: open Search Patients, not the overview",
    },
  ],
};

export default manifest;
