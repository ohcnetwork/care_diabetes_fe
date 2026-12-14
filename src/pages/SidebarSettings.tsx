import { useState } from "react";

import {
  DEFAULT_HIDDEN_NAV_ITEMS,
  FACILITY_NAV_LINKS,
  type FacilityNavLink,
} from "@/navLinks";
import { runtimeMeta, saveHiddenNavItems } from "@/plugConfig";

const savedHiddenNavItems = (): string[] => {
  const hidden = runtimeMeta().hidden_nav_items;
  return Array.isArray(hidden) ? hidden : [...DEFAULT_HIDDEN_NAV_ITEMS];
};

/** Admin page: choose which facility sidebar links everyone sees. */
export default function SidebarSettings() {
  const [hidden, setHidden] = useState(() => new Set(savedHiddenNavItems()));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string>();

  const toggle = (id: string, visible: boolean) => {
    setHidden((current) => {
      const next = new Set(current);
      if (visible) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const save = async () => {
    setSaving(true);
    setError(undefined);
    try {
      await saveHiddenNavItems([...hidden]);
      // CARE reads plug configs once at load, so reload to apply them.
      window.location.reload();
    } catch (e) {
      setError((e as Error).message);
      setSaving(false);
    }
  };

  const renderLink = (link: FacilityNavLink, parentHidden = false) => {
    const inputId = `care-diabetes-nav-${link.id}`;
    const visible = !hidden.has(link.id);
    return (
      <li key={link.id}>
        <label
          htmlFor={inputId}
          className="flex cursor-pointer items-center justify-between gap-4 px-4 py-3"
        >
          <span className={parentHidden ? "text-muted-foreground" : undefined}>
            <span className="block text-sm font-medium">{link.label}</span>
            <span className="block font-mono text-xs text-muted-foreground">
              {link.id}
            </span>
          </span>
          <input
            id={inputId}
            type="checkbox"
            className="size-4 cursor-pointer"
            checked={visible}
            disabled={saving || parentHidden}
            onChange={(event) => toggle(link.id, event.target.checked)}
          />
        </label>
        {link.children && (
          <ul className="ml-6 border-l border-border">
            {link.children.map((child) =>
              renderLink(child, parentHidden || !visible),
            )}
          </ul>
        )}
      </li>
    );
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6 p-4">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold">Facility sidebar</h1>
        <p className="text-sm text-muted-foreground">
          Choose the links shown in every facility&apos;s sidebar. A hidden page
          still opens by its URL.
        </p>
      </div>

      <ul className="divide-y divide-border rounded-lg border border-border bg-white">
        {FACILITY_NAV_LINKS.map((link) => renderLink(link))}
      </ul>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <div className="flex justify-end gap-2">
        <button
          type="button"
          className="rounded-md border border-border px-4 py-2 text-sm font-medium"
          disabled={saving}
          onClick={() => setHidden(new Set(DEFAULT_HIDDEN_NAV_ITEMS))}
        >
          Reset to default
        </button>
        <button
          type="button"
          className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground disabled:opacity-50"
          disabled={saving}
          onClick={save}
        >
          {saving ? "Saving…" : "Save"}
        </button>
      </div>
    </div>
  );
}
