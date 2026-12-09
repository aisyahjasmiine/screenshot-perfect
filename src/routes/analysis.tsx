
import { createFileRoute, Link } from '@tanstack/react-router';
import { useState, useRef } from 'react';
import { AlertTriangle, CircleCheck, ScanText, BellRing, ArrowRight, ExternalLink, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion';
import { AppShell, DemoLabel } from '@/features/contracts/app-shell';
import { useContract } from '@/features/contracts/contract-context';
import { campusContract, campusSummary, demoClauses, riskLabels, type Risk } from '@/features/contracts/demo';

export const Route = createFileRoute('/analysis')({
  head: () => ({
    meta: [
      { title: 'Contract assessment — TermWise' },
      { name: 'description', content: 'Explore the clearly labelled CampusPlus demonstration: subscription costs, contractual concerns, and practical consumer actions.' },
      { property: 'og:title', content: 'Contract assessment — TermWise' },
      { property: 'og:description', content: 'Understand the cost and concerns in the CampusPlus demonstration contract.' },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:card', content: 'summary_large_image' }
    ]
  }),
  component: Analysis
});

function Analysis() {
  const { demoAnalysed, setDemoAnalysed, setText } = useContract();
  const [filter, setFilter] = useState<Risk | 'all'>('all');
  const summaryRef = useRef<HTMLDialogElement>(null);
  const [language, setLanguage] = useState<'en' | 'es'>('en');
  const spanish = language === 'es';

  if (!demoAnalysed) return (
    <AppShell>
      <div className="empty-state">
        <ScanText size={42}/>
        <h1>Your clearer picture starts here.</h1>
        <p>Choose the CampusPlus demonstration to explore its predefined assessment, or go back to your contract.</p>
        <div className="empty-actions">
          <Button onClick={() => {
            setText(campusContract);
            setDemoAnalysed(true);
          }}>
            Explore CampusPlus assessment
            <ArrowRight/>
          </Button>
          <Button variant="outline" asChild>
            <Link to="/">Your contract</Link>
          </Button>
        </div>
      </div>
    </AppShell>
  );

  const concerns = demoClauses.filter(
    c => filter === 'all' || c.risk === filter
  );

  return (
    <AppShell>
      <div className="page-topline">
        <div className="eyebrow">
          <ScanText size={13}/> YOUR CONTRACT, IN PLAIN ENGLISH
        </div>
        <DemoLabel/>
      </div>

      <h1 className="page-heading">
        The small print. <span className="heading-accent">The big picture.</span>
      </h1>

      <p className="page-description">
        Your CampusPlus membership, explained. Here’s what to know about the costs, your rights, and the terms worth a closer look.
      </p>

      <div className="inline-message">
        <strong>Predefined demonstration — not AI-generated.</strong> The contract wording is illustrative and was written for this example. Risk classifications are informational, not a finding that any term is unlawful.
      </div>

      {/* SIMPLE SUMMARY BUTTON */}

      <div style={{
        margin: '24px 0',
        padding: '20px',
        background: '#f0f7f5',
        border: '1px solid #c8ded6',
        borderRadius: '14px'
      }}>
        <h2 style={{
          fontSize: '20px',
          fontWeight: 700,
          color: '#183b35',
          marginBottom: '8px'
        }}>
          Prefer a simpler explanation?
        </h2>
