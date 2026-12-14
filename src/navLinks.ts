export interface FacilityNavLink {
  id: string;
  label: string;
  children?: readonly FacilityNavLink[];
}

/**
 * The facility sidebar's links. Ids: care_fe
 * docs/care-apps-architecture-note.md ("Hiding core navigation items").
 */
export const FACILITY_NAV_LINKS: readonly FacilityNavLink[] = [
  { id: "facility.overview", label: "Overview" },
  { id: "facility.appointments", label: "Appointments" },
  { id: "facility.queues", label: "Queues" },
  { id: "facility.patients", label: "Search Patients" },
  { id: "facility.encounters", label: "Encounters" },
  { id: "facility.locations", label: "Locations" },
  { id: "facility.services", label: "Services" },
  { id: "facility.referrals", label: "Referrals" },
  { id: "facility.resources", label: "Resources" },
  { id: "facility.users", label: "Users" },
  {
    id: "facility.billing",
    label: "Billing",
    children: [
      { id: "facility.billing.accounts", label: "Accounts" },
      { id: "facility.billing.invoices", label: "Invoices" },
      { id: "facility.billing.payments", label: "Payments" },
    ],
  },
  { id: "facility.settings", label: "Settings" },
];

/** The lite build: Appointments, Search Patients and Settings stay. */
export const DEFAULT_HIDDEN_NAV_ITEMS: readonly string[] = [
  "facility.overview",
  "facility.queues",
  "facility.encounters",
  "facility.locations",
  "facility.services",
  "facility.referrals",
  "facility.resources",
  "facility.users",
  "facility.billing",
];
