import { Link, useLocation } from '@tanstack/react-router';
import { ShieldCheck, LockKeyhole, ArrowUpRight, FileText, ScanText, BellRing, Check, CircleHelp, X } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { Button } from '@/components/ui/button';
const steps = [{ path: '/' as const, name: 'Your contract', icon: FileText }, { path: '/analysis' as const, name: 'Understand the terms', icon: ScanText }, { path: '/protection' as const, name: 'Protect your subscription', icon: BellRing }];
export function AppShell({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const [help, setHelp] = useState(false);
  const current = steps.findIndex(s => s.path === pathname);
  return <div className="app-shell">
    <header className="site-header"><div className="header-inner"><Link to="/" className="brand"><span className="brand-icon"><ShieldCheck /></span>Term<span className="text-primary">Wise</span></Link><div className="header-actions"><span className="privacy-note"><LockKeyhole size={14} /> Private by design</span><Button variant="ghost" onClick={() => setHelp(!help)} aria-expanded={help}><CircleHelp size={16} />How it works<ArrowUpRight size={14} /></Button></div></div></header>
    {help && <section className="help-band"><div><strong>Your contract. A clearer picture.</strong><p>Load the CampusPlus example to explore a predefined assessment, then create a renewal reminder. Other contracts can be pasted or uploaded, but live AI analysis is not connected in this prototype. Your contract stays in this browser session; no account is needed.</p></div><Button variant="ghost" size="icon" aria-label="Close help" onClick={() => setHelp(false)}><X /></Button></section>}
    <nav className="step-nav" aria-label="Contract steps"><div className="steps-inner">{steps.map((step, i) => <Link key={step.path} to={step.path} className={`step-link ${current === i ? 'step-active' : ''}`}><span className="step-number">{current > i ? <Check size={14} /> : i + 1}</span><span>{step.name}</span>{i < 2 && <span className="step-line" />}</Link>)}</div></nav>
    <main className="main-content">{children}</main>
    <footer className="site-footer"><div><ShieldCheck size={17} /><span>Clarity for your contracts. Confidence for your decisions.</span></div><p>TermWise provides informational guidance, not definitive legal advice.</p><span className="footer-note">Made for consumers, not companies.</span></footer>
  </div>;
}
export function DemoLabel() { return <span className="demo-label"><span /> CampusPlus demonstration</span>; }
