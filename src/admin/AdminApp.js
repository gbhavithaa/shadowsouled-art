import React, { useEffect, useState } from 'react';
import { Link, Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import AdminDashboard from './AdminDashboard';
import ArtworkForm from './ArtworkForm';

function Login({ onSignedIn }) {
  const [email, setEmail] = useState(''); const [password, setPassword] = useState(''); const [error, setError] = useState(''); const [busy, setBusy] = useState(false);
  async function submit(event) { event.preventDefault(); setBusy(true); setError(''); const { error: authError } = await supabase.auth.signInWithPassword({ email, password }); setBusy(false); if (authError) setError(authError.message); else onSignedIn(); }
  return <main className="admin-login"><form className="admin-login__card" onSubmit={submit}><Link className="wordmark" to="/">Shadow Souled</Link><p className="eyebrow">Private catalogue access</p><h1>Admin login</h1><label>Email<input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" /></label><label>Password<input required type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" /></label>{error && <p className="admin-error" role="alert">{error}</p>}<button className="admin-button" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button></form></main>;
}

function Shell({ children, onSignOut }) { return <main className="admin-shell"><header className="admin-header"><Link className="wordmark" to="/admin">Shadow Souled <small>admin</small></Link><nav><Link to="/admin">Catalogue</Link><Link className="admin-button admin-button--small" to="/admin/artworks/new">Add artwork</Link><button className="admin-text-button" onClick={onSignOut}>Sign out</button></nav></header>{children}</main>; }

export default function AdminApp() {
  const [state, setState] = useState('loading');
  const navigate = useNavigate();
  async function verify() {
    if (!supabase) { setState('unconfigured'); return; }
    const { data: { user } } = await supabase.auth.getUser();
    setState(user?.app_metadata?.role === 'admin' ? 'admin' : 'guest');
  }
  useEffect(() => { verify(); const { data: listener } = supabase?.auth.onAuthStateChange(() => verify()) || { data: { subscription: null } }; return () => listener.subscription?.unsubscribe(); }, []);
  async function signOut() { await supabase.auth.signOut(); navigate('/admin', { replace: true }); }
  if (!isSupabaseConfigured || state === 'unconfigured') return <main className="admin-login"><div className="admin-login__card"><h1>Admin unavailable</h1><p>Supabase environment settings are required.</p></div></main>;
  if (state === 'loading') return <main className="admin-login"><p>Checking access…</p></main>;
  if (state !== 'admin') return <Login onSignedIn={verify} />;
  return <Shell onSignOut={signOut}><Routes><Route index element={<AdminDashboard />} /><Route path="artworks" element={<AdminDashboard />} /><Route path="artworks/new" element={<ArtworkForm />} /><Route path="artworks/:id" element={<ArtworkForm />} /><Route path="*" element={<Navigate to="/admin" replace />} /></Routes></Shell>;
}
