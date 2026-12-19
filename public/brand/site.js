// Progressive enhancements shared by the Next.js site and the portable HTML.
(() => {
  // Never include message contents, phone numbers or clinic names in events.
  function track(eventName, params = {}) {
    if (typeof window.gtag === "function") window.gtag("event", eventName, params);
  }

  function closeMenu(restoreFocus = false) {
    const menu = document.querySelector(".phone-menu[open]");
    if (!menu) return;
    menu.open = false;
    if (restoreFocus) menu.querySelector("summary").focus();
  }

  function answer(chat, choice) {
    const stage = choice === "start" || choice === "change" ? choice : "done";
    const reset = chat.querySelector(".restart");
    const options = chat.querySelectorAll("[data-options]");
    for (const group of options) group.hidden = group.dataset.options !== stage;
    reset.hidden = stage === "start";
    chat.dataset.booking = stage;
    chat.dataset.choice = choice;
    const time = { noon: "12:00 pm", late: "4:00 pm" }[choice] || "10:30 am";
    chat.querySelector("[data-slot]").textContent = time;
    chat.querySelector("[data-status]").textContent = {
      start: "Awaiting reply",
      change: "Change requested",
      done: "Patient confirmed",
    }[stage];
    chat.querySelector("[data-summary]").textContent =
      stage !== "done"
        ? "10:30 am reserved"
        : choice === "confirm"
          ? "Tomorrow at 10:30 am"
          : time + " booked · 10:30 am released";
    if (stage === "done") {
      track("reminder_demo_complete");
      chat.querySelector("[data-reply]").textContent = time + " works for me.";
      chat.querySelector("[data-result]").textContent =
        "Confirmed for tomorrow at " + time + ". See you then!";
    }
    const modal = chat.closest("dialog")?.getBoundingClientRect();
    const top = modal?.top ?? document.querySelector(".masthead").getBoundingClientRect().bottom;
    const bottom = modal?.bottom ?? window.innerHeight;
    const box = chat.getBoundingClientRect();
    if (box.top < top || box.bottom > bottom) {
      chat.scrollIntoView({
        block: box.height <= bottom - top ? "center" : stage === "done" ? "end" : "start",
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      });
    }
    chat
      .querySelector("[data-options]:not([hidden]) button, .restart:not([hidden])")
      ?.focus({ preventScroll: true });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu(true);
  });
  document.addEventListener("focusin", (event) => {
    if (!event.target.closest(".phone-menu")) closeMenu();
  });
  window.matchMedia("(min-width: 901px)").addEventListener("change", () => closeMenu());

  function showChoice(finder, id) {
    finder.querySelector("[data-finder-start]").hidden = Boolean(id);
    for (const option of finder.querySelectorAll("[data-match]")) {
      option.hidden = option.dataset.match !== id;
    }
    finder.setAttribute("aria-labelledby", id ? "match-" + id : "finder-title");
    if (finder.open) {
      finder.querySelector(id ? "[data-match]:not([hidden]) h2" : "[data-goal]").focus();
    }
  }

  document.addEventListener("change", (event) => {
    if (event.target.matches(".billing input")) {
      track("billing_change", { interval: event.target.value });
    }
  });

  document.addEventListener("click", (event) => {
    const target = event.target;
    if (target.closest('a[href^="https://wa.me/"]')) track("whatsapp_click");
    if (target.closest('a[href^="tel:"]')) track("phone_click");
    if (!target.closest(".phone-menu") || target.closest("a")) closeMenu();

    const plan = target.closest("[data-plan]");
    if (plan)
      track("plan_enquiry_click", {
        plan: plan.dataset.plan,
        interval: plan.dataset.term || "unspecified",
      });
    const dialog = document.querySelector("#booking-dialog");
    const finder = document.querySelector("#plan-finder");
    if (target.closest("[data-finder-open]") && finder?.showModal) {
      event.preventDefault();
      dialog?.close();
      showChoice(finder, null);
      finder.showModal();
      track("plan_finder_open");
    }
    if (finder?.open) {
      const goal = target.closest("[data-goal]");
      if (goal) {
        showChoice(finder, goal.dataset.goal);
        track("plan_suggested", { plan: goal.dataset.goal });
      }
      if (target.closest("[data-restart]")) showChoice(finder, null);
      if (target.closest(".finder-links a")) finder.close();
    }
    if (target.closest("[data-demo-open]") && dialog?.showModal) {
      event.preventDefault();
      dialog.showModal();
      track("reminder_demo_open");
      answer(dialog.querySelector("[data-booking]"), "start");
    }
    if (target === dialog || target === finder) {
      const rect = target.getBoundingClientRect();
      if (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      )
        target.close();
    }
    const button = target.closest("[data-answer]");
    if (button) answer(button.closest("[data-booking]"), button.dataset.answer);
  });

  document.addEventListener("submit", async (event) => {
    const form = event.target;
    if (!form.matches(".contact-form")) return;
    event.preventDefault();
    const data = new FormData(form);
    const button = form.querySelector("button");
    if (data.get("_gotcha") || button.disabled) return;
    const status = form.querySelector("[role=status]");
    // No third-party form ID is included with offline templates.
    if (!form.hasAttribute("action")) {
      const chat = new URL(form.dataset.chat);
      chat.searchParams.set(
        "text",
        [
          "Hi DentalOS, I’m " +
            data.get("name").trim() +
            " from " +
            data.get("clinic").trim() +
            ". Please call me about our clinic.",
          "My phone number is " + data.get("phone").trim() + ".",
          data.get("message").trim(),
        ]
          .join(" ")
          .trim(),
      );
      window.open(chat.href, "_blank", "noopener,noreferrer");
      track("whatsapp_draft");
      status.textContent = "Review your draft and press Send in WhatsApp to complete your enquiry.";
      return;
    }
    const error = form.querySelector("[data-error]");
    error.hidden = true;
    button.disabled = true;
    status.textContent = "Sending…";
    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
        signal: AbortSignal.timeout(15000),
      });
      if (!response.ok) throw new Error("Submission failed");
      track("generate_lead");
      form.reset();
      status.textContent = "Thanks for getting in touch. Our team will contact you shortly.";
    } catch {
      status.textContent = "";
      error.hidden = false;
      error.setAttribute("role", "alert");
    } finally {
      button.disabled = false;
    }
  });
})();
