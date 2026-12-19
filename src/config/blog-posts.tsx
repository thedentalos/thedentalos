import type { BlogPost } from "@/types";
import Link from "next/link";

export const blogPosts: BlogPost[] = [
  {
    slug: "reduce-no-shows-whatsapp-dental-clinic",
    title: "WhatsApp reminders for dental appointments",
    date: "2026-07-01",
    excerpt:
      "Try a short reminder message, give patients a way to reschedule and check whether fewer appointments go unattended.",
    author: "DentalOS",
    body: (
      <>
        <p>
          Imagine a patient who knows at lunchtime that they can’t make tomorrow’s visit. A quick reply
          today gives your front desk time to offer the slot to someone else. Make that reply easy.
        </p>
        <h2>Ask how the patient wants to hear from you</h2>
        <p>
          At booking, ask whether they want WhatsApp appointment reminders. Confirm the number, record
          their choice and explain how to stop the messages. Follow the{" "}
          <a href="https://business.whatsapp.com/policy">WhatsApp Business Messaging Policy</a> and keep
          clinical details out of reminders.
        </p>
        <h2>Test one message the day before</h2>
        <blockquote>
          Hi, this is the front desk at [clinic]. Does tomorrow at 10:30 am still work? Reply YES to
          confirm, CHANGE for another time or STOP to end reminders.
        </blockquote>
        <p>
          Send a test to a staff member first. Check that replies reach a person who can change the
          schedule, and that a cancelled booking won’t trigger another reminder. You can{" "}
          <Link href="/how-it-works">try the rescheduling example</Link> here.
        </p>
        <h2>Check the appointment book each week</h2>
        <p>
          Count visits that took place and those missed without notice. Divide missed visits by the sum
          of those two counts. Record cancellations and reschedules separately. Compare similar weeks
          and include the counts so a quiet week doesn’t distort the picture.
        </p>
      </>
    ),
  },
  {
    slug: "google-business-profile-dentists-pakistan",
    title: "Google Business Profile for dentists in Pakistan",
    date: "2026-07-05",
    excerpt:
      "Check your clinic’s Google Maps pin, hours, photos and booking links from a patient’s phone before spending more on ads.",
    author: "DentalOS",
    body: (
      <>
        <p>
          Ask someone who has never visited your practice to find the entrance, check Saturday hours and
          call reception using only your Google listing. Note the first place they hesitate.
        </p>
        <h2>Check the details that affect a first visit</h2>
        <ol>
          <li>
            Confirm that the practice controls its verified profile. Use the clinic name on your sign
            and choose the category that best describes the practice.
          </li>
          <li>
            Check the map pin from the street. Add a current picture of the entrance and explain the
            floor or landmark on your website.
          </li>
          <li>
            Test the listed phone number and website on a mobile connection. Make sure a branch page
            connects to that branch.
          </li>
          <li>Check special hours before holidays or a change in your Ramadan schedule.</li>
        </ol>
        <p>
          Google explains how relevance, distance and prominence influence local results in its{" "}
          <a href="https://support.google.com/business/answer/7091?hl=en">local ranking guide</a>.
        </p>
        <h2>Invite honest feedback</h2>
        <p>
          Make the same review link available to everyone after a visit. Skip incentives and keep
          personal information out of public replies. See{" "}
          <a href="https://support.google.com/business/answer/3474122?hl=en">
            Google’s review guidance
          </a>
          .
        </p>
        <h2>Follow the enquiry</h2>
        <p>
          Ask reception to record which calls came from Maps, then total how many became attended
          visits. Compare the next four weeks with the previous four and note holidays or closures.
        </p>
      </>
    ),
  },
  {
    slug: "recall-reminders-vs-new-patient-ads",
    title: "Patient recalls or new dental ads? How to choose",
    date: "2026-07-08",
    excerpt:
      "Compare two ways to fill an open appointment slot using your own staff time, campaign spend and attended visits.",
    author: "DentalOS",
    body: (
      <>
        <p>
          Look at the next month’s empty slots with your receptionist. Are you short of new enquiries,
          or are patients who planned a follow-up leaving without a next appointment?
        </p>
        <h2>When to test recalls</h2>
        <p>
          Start with a small group due back according to the clinic’s own schedule. Exclude anyone
          already booked or who hasn’t agreed to receive this type of message. Ask whether they would
          like a time, let them decline and keep a member of staff available to handle replies.
        </p>
        <h2>When to test an ad</h2>
        <p>
          If follow-ups are already booked and you have room for new patients, choose one service and
          one location. Run a short campaign with a spending limit. Give the front desk a way to
          identify those enquiries and record how many lead to visits.
        </p>
        <h2>Compare the cost per attended visit</h2>
        <p>
          For each group, add staff time at its hourly cost, messaging costs, creative work and ad
          spend. Divide by the number of visits that took place. In a hypothetical campaign, PKR 12,000
          spent for six attended visits is PKR 2,000 per visit. If nobody attends, report the full cost
          and zero visits.
        </p>
        <p>
          Track new and returning patients separately. A patient who was already planning to return may
          have come back without a reminder. Treat the first month as a starting point.
        </p>
      </>
    ),
  },
];
