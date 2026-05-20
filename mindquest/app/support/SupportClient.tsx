"use client";
import { useState } from "react";
import Link from "next/link";

type Contact = { id?: number; name: string; phone: string };

type Props = {
  signedIn: boolean;
  initialContacts: Contact[];
};

export default function SupportClient({ signedIn, initialContacts }: Props) {
  const [contacts, setContacts] = useState<Contact[]>(() => {
    const padded = [...initialContacts];
    while (padded.length < 3) padded.push({ name: "", phone: "" });
    return padded.slice(0, 3);
  });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  function update(i: number, field: "name" | "phone", value: string) {
    setContacts((cs) => cs.map((c, idx) => (idx === i ? { ...c, [field]: value } : c)));
    setSaved(false);
  }

  async function save() {
    setSaving(true);
    setSaved(false);
    try {
      const payload = contacts
        .filter((c) => c.name.trim() && c.phone.trim())
        .map(({ name, phone }) => ({ name, phone }));
      const res = await fetch("/api/progress/contacts", {
        method: "PUT",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ contacts: payload }),
      });
      if (res.ok) setSaved(true);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="flex flex-col gap-6 p-6 pt-8">
      <div>
        <Link href="/" className="text-xs font-semibold text-ink-500">
          ← Back
        </Link>
        <h1 className="mt-2 text-2xl font-bold text-ink-900">
          You're not alone.
        </h1>
        <p className="mt-1 text-sm text-ink-700">
          If you or someone you know is in crisis, please reach out. These lines
          are free and confidential.
        </p>
      </div>

      <section className="card">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-sage-700">
          24/7 lifelines
        </h2>
        <div className="mt-3 flex flex-col gap-3">
          <CrisisRow
            title="988 Suicide & Crisis Lifeline (US)"
            body="Call or text 988"
            href="tel:988"
            cta="Call 988"
          />
          <CrisisRow
            title="Crisis Text Line"
            body="Text HOME to 741741 (US/Canada)"
            href="sms:741741?body=HOME"
            cta="Open SMS"
          />
          <CrisisRow
            title="Outside the US"
            body="The IASP maintains an international directory of crisis lines."
            href="https://www.iasp.info/resources/Crisis_Centres/"
            cta="Find a line near you"
            external
          />
        </div>
      </section>

      <section className="card">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-sage-700">
          Your trusted contacts
        </h2>
        <p className="mt-1 text-xs text-ink-500">
          Up to 3 people you can reach out to quickly. Stored only on your
          account — never shared.
        </p>

        {!signedIn ? (
          <div className="mt-3 rounded-xl bg-amber-50 px-3 py-2 text-sm text-amber-900">
            Log in to save personal contacts.{" "}
            <Link href="/login" className="font-semibold underline">
              Log in
            </Link>
          </div>
        ) : (
          <div className="mt-3 flex flex-col gap-3">
            {contacts.map((c, i) => (
              <div key={i} className="flex gap-2">
                <input
                  placeholder="Name"
                  value={c.name}
                  onChange={(e) => update(i, "name", e.target.value)}
                  className="flex-1 rounded-xl border border-ink-100 bg-white px-3 py-2 text-sm outline-none focus:border-sage-500"
                />
                <input
                  placeholder="Phone"
                  value={c.phone}
                  onChange={(e) => update(i, "phone", e.target.value)}
                  className="flex-1 rounded-xl border border-ink-100 bg-white px-3 py-2 text-sm outline-none focus:border-sage-500"
                />
                {c.phone.trim() && (
                  <a
                    href={`tel:${c.phone.replace(/[^0-9+]/g, "")}`}
                    className="btn-secondary text-xs"
                  >
                    Call
                  </a>
                )}
              </div>
            ))}
            <button className="btn-primary" onClick={save} disabled={saving}>
              {saving ? "Saving…" : saved ? "Saved ✓" : "Save contacts"}
            </button>
          </div>
        )}
      </section>

      <section className="card">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-sage-700">
          Find professional support
        </h2>
        <p className="mt-1 text-sm text-ink-700">
          MindQuest is educational — for ongoing care, please connect with a
          licensed clinician.
        </p>
        <a
          className="btn-secondary mt-3 w-full"
          href="https://www.psychologytoday.com/us/therapists"
          target="_blank"
          rel="noreferrer"
        >
          Therapist directory →
        </a>
      </section>
    </div>
  );
}

function CrisisRow({
  title,
  body,
  href,
  cta,
  external,
}: {
  title: string;
  body: string;
  href: string;
  cta: string;
  external?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-ink-100 bg-white p-3">
      <div>
        <div className="text-sm font-semibold text-ink-900">{title}</div>
        <div className="text-xs text-ink-700">{body}</div>
      </div>
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noreferrer" : undefined}
        className="btn-primary text-xs"
      >
        {cta}
      </a>
    </div>
  );
}
