import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { useRef, useState } from 'react';
import { ArrowRight, FileText, Upload, LockKeyhole, ShieldCheck, ScanText, BellRing, Check, Sparkles, HeartHandshake } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AppShell } from '@/features/contracts/app-shell';
import { ContractArt } from '@/features/contracts/contract-art';
import { useContract } from '@/features/contracts/contract-context';
import { campusContract } from '@/features/contracts/demo';
export const Route = createFileRoute('/')({
  head: () => ({ meta: [{ title: 'TermWise — Know before you agree' }, { name: 'description', content: 'Understand subscription small print with TermWise. Explore contract concerns and plan renewal reminders with a clear CampusPlus demonstration.' }, { property: 'og:title', content: 'TermWise — Know before you agree' }, { property: 'og:description', content: 'A clearer picture of your subscription terms, costs, and cancellation rights.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }),
  component: ContractInput,
});
function ContractInput() {
  const { text, setText, setDemoAnalysed } = useContract();
  const navigate = useNavigate();
  const fileRef = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState('');
  const [reading, setReading] = useState(false);
  function loadExample() { setText(campusContract); setDemoAnalysed(false); setMessage('CampusPlus example loaded. Select “Analyse my contract” to explore its predefined assessment.'); }
  function analyse() {
    if (text.trim() !== campusContract.trim()) { setMessage('Live AI analysis is not connected in this prototype. Your text has not been assessed. Try the CampusPlus example for a predefined assessment, or use Subscription protection to create a reminder manually.'); return; }
    setDemoAnalysed(true); void navigate({ to: '/analysis' });
  }
  async function readPdf(file?: File) {
    if (!file) return;
    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) { setMessage('Please choose a PDF file.'); return; }
    if (file.size > 10 * 1024 * 1024) { setMessage('Please choose a PDF smaller than 10 MB.'); return; }
    setReading(true); setMessage('');
    try {
      const pdfjs = await import('pdfjs-dist');
      const worker = await import('pdfjs-dist/build/pdf.worker.min.mjs?url');
      pdfjs.GlobalWorkerOptions.workerSrc = worker.default;
      const loadingTask = pdfjs.getDocument({ data: await file.arrayBuffer() });
      const document = await loadingTask.promise;
      try {
        const pages: string[] = [];
        for (let i = 1; i <= document.numPages; i++) { const page = await document.getPage(i); const content = await page.getTextContent(); pages.push(content.items.map(item => 'str' in item ? item.str : '').join(' ')); }
        const extracted = pages.join('\n\n').trim();
        if (!extracted) { setMessage('No readable text was found. Scanned PDFs are not supported; please paste the contract text instead.'); return; }
        setText(extracted); setDemoAnalysed(false); setMessage(`Text extracted from ${file.name}. Live AI assessment is not connected; the CampusPlus demonstration is available below.`);
      } finally { await loadingTask.destroy(); }
    } catch { setMessage('This PDF could not be read. It may be encrypted or damaged. Please paste the text instead.'); }
    finally { setReading(false); if (fileRef.current) fileRef.current.value = ''; }
  }
  return <AppShell><div className="eyebrow"><ShieldCheck size={13} /> A LITTLE CLARITY GOES A LONG WAY</div><h1 className="page-heading">Know before <span className="heading-accent">you agree.</span></h1><p className="page-description">Small print shouldn’t mean big surprises. Understand your subscription<br className="hidden md:block"/> terms, spot potential concerns, and stay one step ahead of renewals.</p>
    <div className="input-layout"><section aria-label="Contract input"><div className="contract-input-header"><label className="field-label" htmlFor="contract">Your terms & conditions</label><Button variant="ghost" size="sm" disabled={reading} onClick={() => fileRef.current?.click()}><Upload size={13}/>{reading ? 'Reading PDF…' : 'Upload PDF'}</Button><input type="file" accept="application/pdf,.pdf" ref={fileRef} className="hidden" aria-label="Upload contract PDF" onChange={e => void readPdf(e.target.files?.[0])}/></div>
      <textarea id="contract" className="contract-textarea" value={text} onChange={e => { setText(e.target.value); setDemoAnalysed(false); setMessage(''); }} placeholder={'Paste your subscription terms and conditions here…\n\nInclude the sections about pricing, renewals, cancellation, and refunds for the clearest picture.'}/><div className="input-meta"><span><LockKeyhole size={11}/> Your contract stays private</span><span>{text.length.toLocaleString()} characters</span></div>
      <Button className="analyse-button" disabled={!text.trim() || reading} onClick={analyse}><ScanText size={16}/>Analyse my contract<ArrowRight size={16} className="ml-auto"/></Button>
      {message && <p className="inline-message" role="status">{message}</p>}
      <div className="example-divider">Just exploring?</div><Button className="example-button" variant="outline" onClick={loadExample}><FileText size={15}/>Try CampusPlus example<ArrowRight className="ml-auto" size={14}/></Button><p className="example-caption">An illustrative student subscription, with a predefined assessment.<br/>Demo only — not a live AI analysis.</p>
    </section><aside><ContractArt/><section className="what-to-expect"><h2>A clearer picture of what you’re agreeing to</h2><div className="expect-item"><Check size={15}/><div><h3>See the real cost</h3><p>Introductory offers, recurring charges, and extra fees.</p></div></div><div className="expect-item"><Check size={15}/><div><h3>Understand the small print</h3><p>Potential concerns, explained in everyday language.</p></div></div><div className="expect-item"><Check size={15}/><div><h3>Stay ahead of renewals</h3><p>Know when to cancel and set your own reminders.</p></div></div></section></aside></div>
    <section className="trust-band" aria-label="TermWise commitments"><div className="trust-item"><LockKeyhole/><div><strong>Your privacy comes first</strong><p>No account. No contract storage.</p></div></div><div className="trust-item"><HeartHandshake/><div><strong>Guidance, not legal jargon</strong><p>Clear explanations. Informed choices.</p></div></div><div className="trust-item"><BellRing/><div><strong>Less worry. More control.</strong><p>Reminders before the next payment.</p></div></div></section>
  </AppShell>;
}
