import { CheckCheck, RotateCcw } from "lucide-react";
import { BrandIcon } from "./Brand";

function ClinicSchedule() {
  return (
    <div className="clinic-log">
      <div className="log-title">
        Clinic CRM <span>Tomorrow</span>
      </div>
      <div className="log-slots">
        <div className="log-entry patient-slot">
          <strong data-slot="">10:30 am</strong>
          <span>Braces review</span>
        </div>
        <div className="log-entry">
          <strong>11:30 am</strong>Cleaning
        </div>
        <div className="log-entry">
          <strong>2:30 pm</strong>Consultation
        </div>
      </div>
      <div className="log-status" role="status" aria-atomic="true">
        <svg viewBox="0 0 32 32" width="32" height="32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="14" />
          <path d="M10 16l4 4 8-9" />
        </svg>
        <div>
          <strong data-status="">Awaiting reply</strong>
          <small data-summary="">10:30 am reserved</small>
        </div>
      </div>
    </div>
  );
}

export function BookingDemo() {
  return (
    <div className="booking" data-booking="start">
      <div className="chat-panel">
        <div className="chat-title">
          <BrandIcon name="whatsapp" /> Your dental clinic <small>Example</small>
        </div>
        <div className="chat-body">
          <p className="bubble">
            Hi! Your visit is tomorrow at 10:30 am. Does that time still work for you?
            <CheckCheck size={16} />
          </p>
          <div data-options="start">
            <button type="button" data-answer="confirm">
              Confirm visit
            </button>
            <button type="button" data-answer="change">
              Reschedule
            </button>
          </div>
          <div aria-live="polite" aria-atomic="true">
            <div data-options="change" hidden>
              <p className="response">I need a different time.</p>
              <p className="bubble">Which time works better tomorrow?</p>
              <button type="button" data-answer="noon">
                12:00 pm
              </button>
              <button type="button" data-answer="late">
                4:00 pm
              </button>
            </div>
            <div data-options="done" hidden>
              <p className="response" data-reply="" />
              <p className="bubble" data-result="" />
            </div>
          </div>
        </div>
      </div>
      <ClinicSchedule />
      <button type="button" className="restart" data-answer="start" hidden>
        <RotateCcw size={14} /> Start again
      </button>
    </div>
  );
}
