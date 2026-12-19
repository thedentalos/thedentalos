import Link from "next/link";
import {
  additionalServices,
  auditLink,
  billingOptions,
  calculatePrice,
  chatLink,
  introductoryGrowth,
  money,
  pricingPlans,
} from "@/config/pricing";

export function FindPlan() {
  return (
    <a href="/pricing" className="button" data-finder-open="" aria-haspopup="dialog">
      Find my plan <span aria-hidden="true">→</span>
    </a>
  );
}

export function PlanFinder() {
  return (
    <dialog id="plan-finder" aria-labelledby="finder-title">
      <form method="dialog">
        <button aria-label="Close plan finder">×</button>
      </form>
      <div data-finder-start="">
        <p className="eyebrow">Choose a starting point</p>
        <h2 id="finder-title">What would help your clinic most?</h2>
        {pricingPlans.map((plan) => (
          <button key={plan.id} type="button" data-goal={plan.id}>
            {plan.goal}
            <span aria-hidden="true">→</span>
          </button>
        ))}
        <a
          href={chatLink("I’m comparing plans. Can you help me decide what my clinic needs?")}
          className="text-link"
        >
          Talk it through on WhatsApp
        </a>
      </div>
      {pricingPlans.map((plan) => (
        <div key={plan.id} data-match={plan.id} hidden>
          <p className="eyebrow">Our suggestion</p>
          <h2 tabIndex={-1} id={`match-${plan.id}`}>
            {plan.title}
          </h2>
          <p>{plan.reason}</p>
          <p className="finder-price">PKR {money(plan.price)} / month</p>
          <a
            className="button"
            data-plan={plan.id}
            href={chatLink(
              `I’d like to discuss ${plan.title} at PKR ${money(plan.price)}/month. My priority is to ${plan.goal.toLowerCase()}.`,
            )}
            target="_blank"
            rel="noopener noreferrer"
          >
            Discuss on WhatsApp
          </a>
          <div className="finder-links">
            <Link className="text-link" href={`/pricing#${plan.id}`}>
              See what’s included
            </Link>
            <button type="button" data-restart="">
              Start over
            </button>
          </div>
        </div>
      ))}
    </dialog>
  );
}

export function Packages({ home = false }: { home?: boolean }) {
  return (
    <section id="plans" className="packages wrap" aria-label="Monthly clinic plans">
      {!home && <h2 className="sr-only">Monthly plans</h2>}
      {home && (
        <div className="split section-title">
          <h2>Plans for your clinic</h2>
          <Link className="text-link" href="/pricing">
            Full pricing and extras →
          </Link>
        </div>
      )}
      <div className="billing-row">
        <fieldset className="billing">
          <legend className="sr-only">Billing interval</legend>
          {billingOptions.map((b) => (
            <label key={b.id}>
              <input
                className="sr-only"
                type="radio"
                name="interval"
                value={b.id}
                defaultChecked={b.months === 1}
              />
              {b.label} {b.discountPercent > 0 && <small>Save {b.discountPercent}%</small>}
            </label>
          ))}
        </fieldset>
        <a className="text-link" href="/contact" data-finder-open="" aria-haspopup="dialog">
          Help me choose →
        </a>
      </div>
      <div className="plans">
        {pricingPlans.map((plan) => (
          <article className={`plan ${plan.id}`} id={plan.id} key={plan.id}>
            <h3>{plan.title}</h3>
            <p className="plan-note">{plan.note}</p>
            <div className="quotes" aria-live="polite">
              {billingOptions.map((b) => {
                const { monthly, total } = calculatePrice(plan.price, b);
                const fee =
                  b.months === 1
                    ? `PKR ${money(monthly)} monthly`
                    : `PKR ${money(total)} upfront for ${b.months} months`;
                return (
                  <div key={b.id} className={`quote ${b.id}`}>
                    <p className="cost">
                      PKR <strong>{money(monthly)}</strong> / month
                    </p>
                    <p className="terms">
                      {b.months === 1
                        ? "Cancel with 7 days’ notice."
                        : `PKR ${money(total)} upfront`}
                    </p>
                    <a
                      href={chatLink(
                        `I’m interested in the ${plan.title} plan at ${fee}. Can we discuss a start date for my clinic?`,
                      )}
                      className="button"
                      data-plan={plan.id}
                      data-term={b.id}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {plan.ctaText} <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                );
              })}
            </div>
            <ul>
              {plan.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <p className="exclusions">
        Prices are per clinic. Ad spend, messaging charges, new websites and travel outside our
        service area are separate. Team support is available on WhatsApp.
      </p>
      <div className="intro-offer">
        <p>
          <strong>New to DentalOS?</strong> Ask whether your clinic qualifies for Growth at PKR{" "}
          {money(introductoryGrowth)} a month. We’ll confirm the introductory period before you sign
          up.
        </p>
        <a
          href={chatLink(
            "Can you confirm eligibility and duration for the introductory PKR 24,999 Growth rate?",
          )}
          data-plan="intro"
          className="text-link"
          target="_blank"
          rel="noopener noreferrer"
        >
          Check eligibility ↗
        </a>
      </div>
      <PlanFinder />
    </section>
  );
}

export function Audit() {
  return (
    <section className="tint" id="audit">
      <div className="wrap section overview">
        <div>
            <p className="eyebrow">Limited-time offer</p>
            <h2>Get a <em>free clinic audit</em></h2>
        </div>
        <div>
          <p>
            We’ll review your Google listing, social profiles and booking process, then send a
            written list of fixes in priority order. No subscription required.
          </p>
          <a
              href={auditLink}
            className="text-link"
            data-plan="audit"
            target="_blank"
            rel="noopener noreferrer"
          >
              Claim my free audit on WhatsApp ↗
          </a>
        </div>
      </div>
    </section>
  );
}

export function Extras() {
  return (
    <section className="wrap section overview extras" id="extras">
      <div>
        <h2>Individual services</h2>
        <p>
          Choose a service to ask for a quote on WhatsApp. We’ll confirm the scope and price with
          your team first.
        </p>
        <p>
          For assisted reception, automation handles routine booking questions. Your team handles
          clinical questions.
        </p>
      </div>
      <ul>
        {additionalServices.map(([name, rate, unit]) => (
          <li key={name}>
            <a
              href={chatLink(`Could you quote for ${name.toLowerCase()} for my clinic?`)}
              data-plan="service"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>{name}</span>
              <strong>
                {rate ? `PKR ${rate} ${unit === "once" ? unit : "/ " + unit}` : unit} ↗
              </strong>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
