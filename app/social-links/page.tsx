'use client';

import { useEffect, useMemo, useState } from 'react';
import { Facebook, Instagram, Linkedin, PlayCircle, Save, Music2 } from 'lucide-react';
import { AppShell } from '@/components/app-shell';
import { storage } from '@/lib/storage';
import { SocialLinks } from '@/lib/types';
import { isValidUrl } from '@/lib/utils';

const socialItems = [
  { key: 'youtube', label: 'YouTube', icon: PlayCircle },
  { key: 'facebook', label: 'Facebook', icon: Facebook },
  { key: 'instagram', label: 'Instagram', icon: Instagram },
  { key: 'tiktok', label: 'TikTok', icon: Music2 },
  { key: 'linkedin', label: 'LinkedIn', icon: Linkedin },
] as const;

export default function SocialLinksPage() {
  const [socials, setSocials] = useState<SocialLinks>({
    youtube: '',
    facebook: '',
    instagram: '',
    tiktok: '',
    linkedin: '',
  });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setSocials(storage.getSocials());
  }, []);

  const invalidFields = useMemo(
    () => socialItems.filter((item) => !isValidUrl(socials[item.key])).map((item) => item.key),
    [socials],
  );

  const handleSave = () => {
    if (invalidFields.length) return;
    storage.setSocials(socials);
    setSaved(true);
    setTimeout(() => setSaved(false), 1500);
  };

  return (
    <AppShell>
      <div className="space-y-6">
        <section className="card p-6">
          <h1 className="text-3xl font-bold">Social links</h1>
          <p className="mt-2 text-muted">Add your social media addresses. Clicking an icon opens the saved profile in a new tab.</p>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
          <div className="card p-6 space-y-4">
            {socialItems.map((item) => {
              const Icon = item.icon;
              const invalid = invalidFields.includes(item.key);
              return (
                <div key={item.key} className="rounded-3xl border border-border p-4">
                  <label className="mb-3 flex items-center gap-3 font-semibold">
                    <Icon size={18} className="text-primary" />
                    {item.label}
                  </label>
                  <input
                    value={socials[item.key]}
                    onChange={(e) => setSocials((current) => ({ ...current, [item.key]: e.target.value }))}
                    className="input"
                    placeholder={`https://${item.key}.com/yourprofile`}
                  />
                  {invalid ? <p className="mt-2 text-sm text-red-500">Please enter a valid URL.</p> : null}
                </div>
              );
            })}
            <button onClick={handleSave} className="btn-primary gap-2">
              <Save size={16} />
              {saved ? 'Saved' : 'Save links'}
            </button>
          </div>

          <div className="card p-6">
            <h2 className="text-2xl font-bold">Live icon preview</h2>
            <p className="mt-2 text-muted">Tap any icon below after saving to open the linked social platform.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              {socialItems.map((item) => {
                const Icon = item.icon;
                const href = socials[item.key] || '#';
                return (
                  <a
                    key={item.key}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex h-16 w-16 items-center justify-center rounded-3xl border border-border bg-primary/5 transition hover:-translate-y-1 hover:border-primary/50"
                  >
                    <Icon size={24} className="text-primary" />
                  </a>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
