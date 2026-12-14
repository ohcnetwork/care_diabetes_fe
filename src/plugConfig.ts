export const PLUG_SLUG = "care_diabetes_fe";

type PlugConfigMeta = Record<string, unknown>;

interface PlugConfig {
  slug: string;
  meta: PlugConfigMeta;
}

declare global {
  interface Window {
    CARE_API_URL?: string;
    __CARE_PLUGIN_RUNTIME__?: { meta: Record<string, PlugConfigMeta> };
  }
}

const url = (path: string) => `${window.CARE_API_URL ?? ""}${path}`;

async function request<T>(path: string, init?: RequestInit) {
  const response = await fetch(url(path), {
    ...init,
    headers: {
      Authorization: `Bearer ${localStorage.getItem("care_access_token")}`,
      "Content-Type": "application/json",
    },
  });
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw Object.assign(new Error(body.detail ?? response.statusText), {
      status: response.status,
    });
  }
  return (await response.json()) as T;
}

/** The meta CARE loaded this plug with (env and API config merged). */
export const runtimeMeta = (): PlugConfigMeta =>
  window.__CARE_PLUGIN_RUNTIME__?.meta[PLUG_SLUG] ?? {};

/**
 * Saves the hidden links to the plug's API config. A plug enabled only through
 * REACT_ENABLED_APPS has no API config yet, so one is created from the meta
 * CARE loaded it with.
 */
export async function saveHiddenNavItems(hidden: string[]) {
  const path = `/api/v1/plug_config/${PLUG_SLUG}/`;
  try {
    const config = await request<PlugConfig>(path);
    await request(path, {
      method: "PATCH",
      body: JSON.stringify({
        slug: PLUG_SLUG,
        meta: { ...config.meta, hidden_nav_items: hidden },
      }),
    });
  } catch (error) {
    if ((error as { status?: number }).status !== 404) throw error;
    await request("/api/v1/plug_config/", {
      method: "POST",
      body: JSON.stringify({
        slug: PLUG_SLUG,
        meta: { ...runtimeMeta(), hidden_nav_items: hidden },
      }),
    });
  }
}
