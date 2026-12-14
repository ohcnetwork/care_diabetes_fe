import type { ComponentType, ReactNode } from "react";

/**
 * The fields of care_fe's `PluginManifest` (src/pluginTypes.ts) this plug
 * uses. The plug does not import care_fe, so keep these in step with it.
 */
export interface PluginManifest {
  plugin: string;
  /** Ids of core sidebar links to hide (`NavigationLink.id`). */
  hiddenNavItems?: readonly string[];
  /** Pages: a path pattern maps to a render function. */
  routes?: Record<string, (params: Record<string, string>) => ReactNode>;
  adminNavItems?: NavigationLink[];
  overrides?: readonly PluginOverride[];
}

export interface PluginOverride {
  /** Name core registered the component under (`REACT_MFE_REGISTERED_COMPONENTS`). */
  component: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  replacement: ComponentType<any>;
  priority?: number;
  description?: string;
}

export interface NavigationLink {
  /** Start it with the plug name, so it does not clash with core. */
  id: string;
  /** Start a section before this item. */
  section?: string | null;
  name: string;
  url: string;
  icon?: ReactNode;
}
