import { BookingDemo } from "@/components/site/BookingDemo";
import { FindPlan } from "@/components/site/Packages";
import { Mark } from "@/components/site/Mark";
import { pricingPlans, money } from "@/config/pricing";

const notifications = [
  ["Appointment confirmed", "Tomorrow at 10:30 am"],
  ["WhatsApp reminder sent", "Delivered to the patient"],
  ["Follow-up booked", "Next Friday at 4:00 pm"],
];
const schedule = [
  ["09:00", "New patient visit"],
  ["10:30", "Braces review"],
  ["12:00", "Cleaning"],
  ["02:30", "Consultation"],
  ["04:00", "Follow-up"],
];

function Diary() {
  return (
    <div className="diary-scene" aria-hidden="true">
      <div className="diary">
        <div className="rings">
          {Array.from({ length: 13 }, (_, i) => (
            <i key={i} />
          ))}
        </div>
        <div className="diary-heading">
          Appointments <Mark />
        </div>
        <div className="diary-paper">
          {schedule.map(([time, item]) => (
            <div className="diary-entry" key={time}>
              <span>{time}</span>
              <span>{item}</span>
              {time === "10:30" && (
                <svg viewBox="0 0 131 53" fill="none">
                  <path d="M95 6C50-2 1 13 4 31c3 21 84 21 110 7C148 19 99 1 62 5" />
                </svg>
              )}
            </div>
          ))}
        </div>
      </div>
      <div className="notification-stack">
        {notifications.map(([title, detail]) => (
          <div className="notification" key={title}>
            <Mark />
            <div>
              <strong>{title}</strong>
              <small>{detail}</small>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function HeroSection() {
  return (
    <section className="hero">
      <div className="wrap hero-wrap">
        <div className="hero-copy">
          <p className="eyebrow">For dental clinics in Pakistan</p>
          <h1>
            A fuller calendar.
            <br />
            <em>A calmer clinic.</em>
          </h1>
          <p className="lead">
            We help patients find your clinic on Google, book on WhatsApp and remember their next
            visit.
          </p>
          <div className="actions">
            <FindPlan />
            <a href="/how-it-works" className="demo-link" data-demo-open="" aria-haspopup="dialog">
              Try a reminder
            </a>
          </div>
          <p className="hero-price">
            Plans from PKR {money(pricingPlans[0].price)}/month. <a href="#plans">Compare plans</a>
          </p>
        </div>
        <Diary />
      </div>
      <dialog id="booking-dialog" aria-labelledby="example-heading">
        <form method="dialog">
          <button aria-label="Close example">×</button>
        </form>
        <p className="eyebrow">Interactive demo</p>
        <h2 id="example-heading">Try a patient reminder</h2>
        <BookingDemo />
        <FindPlan />
      </dialog>
    </section>
  );
}
