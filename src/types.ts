import type { ComponentType } from "react";

/**
 * The fields of care_fe's `PluginManifest` (src/pluginTypes.ts) this plug
 * uses. The plug does not import care_fe, so keep these in step with it.
 */
export interface PluginManifest {
  plugin: string;
  /** Ids of core sidebar links to hide (`NavigationLink.id`). */
  hiddenNavItems?: readonly string[];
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
