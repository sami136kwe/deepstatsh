"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { setTheme, useTheme } from "@/components/ThemeToggle";
import { apiFetch } from "@/lib/client/api";
import { useT } from "@/lib/i18n/client";

type Values = { display_name: string; language: "fr" | "en" };

export function ProfileForm({ initial }: { initial: Values }) {
  const t = useT();
  const router = useRouter();
  const theme = useTheme();
  const [values, setValues] = useState(initial);
  const [state, setState] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [deleting, setDeleting] = useState(false);

  const update = <K extends keyof Values>(key: K, value: Values[K]) => {
    setValues((v) => ({ ...v, [key]: value }));
    setState("idle");
  };

  async function save(event: React.FormEvent) {
    event.preventDefault();
    setState("saving");
    try {
      await apiFetch("/api/profile", {
        method: "PATCH",
        json: { ...values, display_name: values.display_name.trim() || null },
      });
      setState("saved");
      router.refresh();
    } catch {
      setState("error");
    }
  }

  async function deleteAccount() {
    if (!window.confirm(t.profile.deleteConfirm)) return;
    setDeleting(true);
    try {
      await apiFetch("/api/account", { method: "DELETE" });
      router.replace("/");
      router.refresh();
    } catch {
      setDeleting(false);
      setState("error");
    }
  }

  return (
    <div className="flex flex-col gap-8">
      <form onSubmit={save} className="flex flex-col gap-6">
        <label className="flex flex-col gap-1.5 text-sm font-semibold">
          {t.profile.displayName}
          <input className="input font-normal" maxLength={60} value={values.display_name} onChange={(e) => update("display_name", e.target.value)} />
        </label>

        <fieldset className="flex flex-col gap-2">
          <legend className="mb-2 text-sm font-semibold">{t.common.language}</legend>
          <div className="flex gap-2">
            {(["fr", "en"] as const).map((l) => (
              <label key={l} className={`btn-ghost cursor-pointer ${values.language === l ? "border-accent text-accent" : ""}`}>
                <input type="radio" name="language" className="sr-only" checked={values.language === l} onChange={() => update("language", l)} />
                {l === "fr" ? "Français" : "English"}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="flex items-center gap-3">
          <button type="submit" className="btn-primary" disabled={state === "saving"}>
            {t.common.save}
          </button>
          <span role="status" className={state === "error" ? "text-sm text-danger" : "text-sm text-ok"}>
            {state === "saved" ? t.common.saved : state === "error" ? t.common.error : ""}
          </span>
        </div>
      </form>

      <fieldset className="flex flex-col gap-2">
        <legend className="mb-2 text-sm font-semibold">{t.profile.theme}</legend>
        <div className="flex gap-2">
          {(
            [
              ["system", t.profile.themeSystem],
              ["light", t.profile.themeLight],
              ["dark", t.profile.themeDark],
            ] as const
          ).map(([value, label]) => (
            <label key={value} className={`btn-ghost cursor-pointer ${theme === value ? "border-accent text-accent" : ""}`}>
              <input type="radio" name="theme" className="sr-only" checked={theme === value} onChange={() => setTheme(value)} />
              {label}
            </label>
          ))}
        </div>
      </fieldset>

      <section className="flex flex-col gap-3 border-t border-line pt-6">
        <h2 className="text-lg font-semibold">{t.profile.data}</h2>
        <div className="flex flex-wrap gap-2">
          <a href="/api/account/export" className="btn-ghost" download>
            {t.profile.export}
          </a>
          <form action="/auth/signout" method="post">
            <button type="submit" className="btn-ghost">
              {t.nav.signOut}
            </button>
          </form>
          <button type="button" className="btn-danger" onClick={deleteAccount} disabled={deleting}>
            {t.profile.deleteAccount}
          </button>
        </div>
      </section>
    </div>
  );
}
