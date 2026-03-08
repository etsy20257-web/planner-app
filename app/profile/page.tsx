'use client';

import { useEffect, useState } from 'react';
import { AppShell } from '@/components/app-shell';
import { storage } from '@/lib/storage';
import { ProfileData } from '@/lib/types';

export default function ProfilePage() {
  const [profile, setProfile] = useState<ProfileData>({
    name: '',
    email: '',
    bio: '',
    theme: 'light',
  });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setProfile(storage.getProfile());
  }, []);

  const saveProfile = () => {
    storage.setProfile(profile);
    setSaved(true);
    setTimeout(() => setSaved(false), 1500);
  };

  return (
    <AppShell>
      <div className="space-y-6">
        <section className="card p-6">
          <h1 className="text-3xl font-bold">Profile</h1>
          <p className="mt-2 text-muted">Customize your user profile and keep the experience personal.</p>
        </section>

        <section className="card p-6 space-y-4">
          <input value={profile.name} onChange={(e) => setProfile((current) => ({ ...current, name: e.target.value }))} className="input" placeholder="Full name" />
          <input value={profile.email} onChange={(e) => setProfile((current) => ({ ...current, email: e.target.value }))} className="input" placeholder="Email address" />
          <textarea value={profile.bio} onChange={(e) => setProfile((current) => ({ ...current, bio: e.target.value }))} className="input min-h-32" placeholder="Short bio" />
          <button onClick={saveProfile} className="btn-primary">{saved ? 'Saved' : 'Save profile'}</button>
        </section>
      </div>
    </AppShell>
  );
}
