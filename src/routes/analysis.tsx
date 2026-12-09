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

        <p style={{
          fontSize: '16px',
          color: '#365b52',
          marginBottom: '16px'
        }}>
          Read the most important warnings in large, easy-to-read text.
        </p>

        <Button
          onClick={() => summaryRef.current?.showModal()}
          style={{
            fontSize: '18px',
            padding: '16px 24px',
            height: 'auto',
            borderRadius: '10px',
            whiteSpace: 'normal'
          }}
        >
          <ScanText size={24}/>
          Read simple summary
        </Button>
      </div>

      {/* ACCESSIBLE SUMMARY POP-UP */}

      <dialog
        ref={summaryRef}
        aria-labelledby="simple-summary-title"
        className="simple-summary-dialog"
        style={{
          position: 'fixed',
          inset: '0',
          margin: 'auto',
          width: '92%',
          maxWidth: '620px',
          maxHeight: '90vh',
          overflowY: 'auto',
          padding: '28px',
          border: '1px solid #d1d5db',
          borderRadius: '20px',
          background: '#ffffff',
          color: '#183b35',
          boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
        }}
      >
        <h2
          id="simple-summary-title"
          style={{
            fontSize: '30px',
            fontWeight: 700,
            lineHeight: '1.2',
            marginBottom: '10px'
          }}
        >
          What you need to know
        </h2>

        <p style={{
          fontSize: '17px',
          marginBottom: '20px',
          color: '#52645e'
        }}>
          CampusPlus — Simple summary
        </p>

        {[
          {
            icon: '💷',
            title: 'Your price goes up.',
            text: '£2.99 for the first 30 days. Then £9.99 every 30 days.'
          },
          {
            icon: '🔄',
            title: 'Payments are automatic.',
            text: 'You keep paying until you cancel.'
          },
          {
            icon: '⚠️',
            title: 'Watch out for extra fees.',
            text: 'Each failed payment may cost you £5 extra.'
          },
          {
            icon: '📋',
            title: 'Prices and terms can change.',
            text: 'Check your emails and the provider’s website.'
          },
          {
            icon: '📅',
            title: 'Cancel at least 10 working days early.',
            text: 'Allow time for your cancellation to be processed. Keep proof that you cancelled.'
          }
        ].map((warning) => (
          <div
            key={warning.title}
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: '16px',
              padding: '18px 0',
              borderBottom: '1px solid #e5e7eb'
            }}
          >
            <span
              aria-hidden="true"
              style={{
                fontSize: '30px',
                flexShrink: 0
              }}
            >
              {warning.icon}
            </span>

            <div>
              <h3 style={{
                fontSize: '24px',
                fontWeight: 700,
                lineHeight: '1.3',
                marginBottom: '6px'
              }}>
                {warning.title}
              </h3>

              <p style={{
                fontSize: '20px',
                lineHeight: '1.5',
                color: '#263d36'
              }}>
                {warning.text}
              </p>
            </div>
          </div>
        ))}

        <p style={{
          fontSize: '16px',
          lineHeight: '1.5',
          marginTop: '20px',
          color: '#52645e'
        }}>
          This is a simplified demonstration summary. Read the full assessment for more details about your rights.
        </p>

        <Button
          onClick={() => summaryRef.current?.close()}
          style={{
            width: '100%',
            marginTop: '24px',
            fontSize: '22px',
            padding: '16px',
            height: 'auto',
            borderRadius: '10px'
          }}
        >
          Close summary
        </Button>
      </dialog>

      <details>
        <summary>Leer resumen en español</summary>
        <div lang="es">
          <p>£2.99 los primeros 30 días. Después, £9.99 cada 30 días.</p>
          <p>Los pagos son automáticos hasta que canceles.</p>
                      <AccordionTrigger>
                <span className="concern-title">
                  {c.risk === 'green' ? (
                    <CircleCheck
                      className={`risk-${c.risk}`}
                      size={20}
                    />
                  ) : (
                    <AlertTriangle
                      className={`risk-${c.risk}`}
                      size={20}
                    />
                  )}

                  <span>
                    <span className="concern-name">
                      {c.title}
                    </span>
                    <span className="clause-label">
                      Clause {c.clause} · {riskLabels[c.risk]}
                    </span>
                  </span>
                </span>

                <span className={`risk-badge risk-${c.risk}`}>
                  {riskLabels[c.risk]}
                </span>
              </AccordionTrigger>

              <AccordionContent>
                <div className="concern-detail">
                  <h4>Original wording in the demonstration contract</h4>
                  <blockquote>{c.wording}</blockquote>

                  <div className="detail-grid">
                    <div>
                      <h4>In plain language</h4>
                      <p>{c.explanation}</p>
                    </div>

                    <div>
                      <h4>What it could mean for you</h4>
                      <p>{c.impact}</p>
                    </div>
                  </div>

                  <h4>Recommended action</h4>
                  <p>{c.action}</p>

                  <h4>Legal context</h4>

                  {'reference' in c && c.reference ? (
                    <>
                      <a
                        className="legal-link"
                        href={c.reference.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {c.reference.label}
                        <ExternalLink size={12}/>
                      </a>

                      <p>
                        This is relevant legal context, not a conclusion that this term breaches the law.
                      </p>
                    </>
                  ) : (
                    <p>
                      No specific legal reference is asserted for this item. Applicable rights depend on the circumstances.
                    </p>
                  )}
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      {/* EXISTING SUBSCRIPTION PROTECTION BUTTON */}

      <section className="analysis-bottom">
        <div>
          <h3>Don’t let the next payment surprise you.</h3>
          <p>Turn these dates into a personal renewal reminder.</p>
        </div>

        <Button asChild>
          <Link to="/protection">
            <BellRing/>
            Protect my subscription
            <ArrowRight/>
          </Link>
        </Button>
      </section>
    </AppShell>
  );
}
