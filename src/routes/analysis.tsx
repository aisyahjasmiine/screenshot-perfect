              {riskLabels[r]} ({demoClauses.filter(c => c.risk === r).length})
            </Button>
          ))}
        </div>

        <Accordion type="multiple">
          {concerns.map(c => (
            <AccordionItem
              key={c.clause}
              value={c.clause}
              className="concern-card"
            >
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
