// Lim Yenzer — Portfolio interactions
(function () {
  const nav = document.querySelector(".nav");
  const toggle = document.querySelector(".nav__toggle");
  const links = document.querySelectorAll(".nav__links a");

  // Mobile menu
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", open);
  });
  links.forEach((a) =>
    a.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    })
  );

  // Border under nav once the page scrolls
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 10);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Highlight the nav link for the section on screen
  const sections = [...document.querySelectorAll("main section[id]")];
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((a) =>
          a.classList.toggle("is-active", a.getAttribute("href") === "#" + entry.target.id)
        );
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  sections.forEach((s) => spy.observe(s));

  // Fade sections in as they scroll into view
  const reveal = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          reveal.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => reveal.observe(el));

  // Count the CGPA up from 0
  const cgpa = document.querySelector("[data-count]");
  if (cgpa && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const target = parseFloat(cgpa.dataset.count);
    const start = performance.now();
    const step = (now) => {
      const t = Math.min((now - start) / 1200, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      cgpa.textContent = (target * eased).toFixed(2);
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  // Contact form: no server needed. It checks the fields, then opens the
  // visitor's email app with a ready-to-send message addressed to you.
  const MY_EMAIL = "yenzerlim921@gmail.com";
  const form = document.getElementById("contact-form");
  if (form) {
    const status = form.querySelector(".form__status");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let firstBad = null;
      form.querySelectorAll("input[required]").forEach((input) => {
        const bad = !input.value.trim() || (input.type === "email" && !input.checkValidity());
        input.closest(".field").classList.toggle("is-invalid", bad);
        if (bad && !firstBad) firstBad = input;
      });
      if (firstBad) {
        status.textContent = "Please fill in your name, a valid email, the company and the role.";
        status.className = "form__status is-error";
        firstBad.focus();
        return;
      }

      const d = Object.fromEntries(new FormData(form));
      const subject = `Opportunity: ${d.role.trim()} at ${d.company.trim()}`;
      const body = [
        `Hi Yenzer,`,
        ``,
        `Name: ${d.name.trim()}`,
        `Email: ${d.email.trim()}`,
        `Company: ${d.company.trim()}`,
        `Role: ${d.role.trim()}`,
        ``,
        d.message.trim() || "(No additional message)",
      ].join("\n");

      window.location.href =
        `mailto:${MY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      status.innerHTML =
        `Your email app should open with the message ready. Just press send. ` +
        `If nothing opens, email me at <a href="mailto:${MY_EMAIL}">${MY_EMAIL}</a>.`;
      status.className = "form__status is-ok";
    });

    form.addEventListener("input", (e) => {
      const field = e.target.closest(".field");
      if (field) field.classList.remove("is-invalid");
    });
  }

  document.getElementById("year").textContent = new Date().getFullYear();
})();
