import { createElement } from "react";

import FacilityOverviewRedirect from "@/components/FacilityOverviewRedirect";
import { DEFAULT_HIDDEN_NAV_ITEMS } from "@/navLinks";
import SidebarSettings from "@/pages/SidebarSettings";
import type { PluginManifest } from "@/types";

const SETTINGS_PATH = "/admin/diabetes/sidebar";

const manifest: PluginManifest = {
  plugin: "care_diabetes_fe",

  // The default. An admin changes it on SETTINGS_PATH, which saves
  // `hidden_nav_items` to the plug config; care_fe uses that list instead.
  hiddenNavItems: DEFAULT_HIDDEN_NAV_ITEMS,

  routes: {
    [SETTINGS_PATH]: () => createElement(SidebarSettings),
  },

  adminNavItems: [
    {
      id: "care_diabetes_fe.sidebar",
      section: "Diabetes",
      name: "Facility sidebar",
      url: SETTINGS_PATH,
    },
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
