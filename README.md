# care_diabetes_fe

A CARE plug (Vite + module federation) that turns
[care_fe](https://github.com/ohcnetwork/care_fe) into a lite build for diabetes
clinics. Sign-in and facility selection work as in core CARE. Inside a
facility:

- The sidebar shows only **Appointments**, **Search Patients** and
  **Settings**.
- The facility overview page redirects to **Search Patients**, so users land
  there when they open a facility.

The plug has no UI of its own. It uses two host contracts:

| What                    | Manifest field                   | Host side                                                                         |
| ----------------------- | -------------------------------- | --------------------------------------------------------------------------------- |
| Hide core sidebar links | `hiddenNavItems`                 | `NavigationLink.id`, applied in `NavMain` (`docs/care-apps-architecture-note.md`) |
| Replace the overview    | `overrides` → `FacilityOverview` | Component overrides (`docs/care-apps-plugin-overrides.md`)                        |

Hiding a link does not block the page: it still opens by URL, and the backend
still enforces permissions.

## Host requirements

- A care_fe version whose `PluginManifest` has `hiddenNavItems`.
- `FacilityOverview` in the host's build-time allowlist. Without it the
  override is skipped without an error and the overview page shows:

  ```env
  REACT_MFE_REGISTERED_COMPONENTS=FacilityOverview
  ```

  Append it if the deployment already lists other components.

## Enable

Add the plug to the host's `REACT_ENABLED_APPS` (or configure it through the
`plug_config` API):

```env
REACT_ENABLED_APPS=ohcnetwork/care_diabetes_fe@<host>/assets/remoteEntry.js
```

## Develop

```bash
npm ci
npm run dev        # builds, then rebuilds on change and serves dist/ (port 4173 or $PORT)
```

The federated entry is served at `<preview-url>/assets/remoteEntry.js`.

For source-level development with hot reload, put a copy of the plug in the
host's `apps/` directory. The host's dev server loads `apps/*/src/manifest.*`
directly. A symlink does not work: the host's discovery does not follow it.

```bash
rsync -a --exclude node_modules --exclude dist --exclude .git \
  ~/ohc.network/care_diabetes_fe/ <care_fe>/apps/care_diabetes_fe/
```

## Routing

care_fe uses TanStack Router. `@tanstack/react-router` is a shared federation
module, so the plug renders inside the host's router and navigates with it.
The plug does not know the host's route tree: link and navigate by absolute
path (`/facility/${facilityId}/patients`), not by typed route ids. Keep the
`@tanstack/react-router` version in `package.json` the same as the host's.

## Contract types

`src/types.ts` copies the parts of care_fe's `PluginManifest` this plug uses.
Update it when the host contract changes.
