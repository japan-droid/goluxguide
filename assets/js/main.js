// ===== GoLux Japan — Landing Page Scripts =====

// Mobile nav toggle
const navToggle = document.getElementById("navToggle");
const nav = document.getElementById("nav");

if (navToggle && nav) {
  navToggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(open));
  });

  // Close the menu after tapping a link
  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Current year in footer
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Lead form handling
const form = document.getElementById("leadForm");
const note = document.getElementById("formNote");

if (form) {
  form.addEventListener("submit", async (e) => {
    const action = form.getAttribute("action") || "";
    const configured = action && !action.includes("your-form-id");

    // If no form backend is configured yet, fall back to a pre-filled email
    // so leads are never lost.
    if (!configured) {
      e.preventDefault();
      const data = new FormData(form);
      const subject = encodeURIComponent("Japan trip inquiry — GoLux");
      const body = encodeURIComponent(
        `Name: ${data.get("name") || ""}\n` +
          `Email: ${data.get("email") || ""}\n` +
          `Travel dates: ${data.get("dates") || ""}\n` +
          `Group size: ${data.get("group_size") || ""}\n` +
          `Interested in: ${data.get("interest") || ""}\n\n` +
          `${data.get("message") || ""}`
      );
      window.location.href = `mailto:japan@goluxjapan.com?subject=${subject}&body=${body}`;
      return;
    }

    // Otherwise submit to the configured endpoint via fetch for a smooth UX
    e.preventDefault();
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn ? submitBtn.textContent : "";
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending…";
    }

    try {
      const res = await fetch(action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        form.reset();
        form.classList.add("success");
        if (note) {
          note.innerHTML =
            document.documentElement.lang === "ja"
              ? "✅ ありがとうございます！リクエストを送信しました — 24時間以内にご返信します。"
              : "✅ Thank you! Your request is on its way — we'll reply within 24 hours.";
        }
      } else {
        throw new Error("Request failed");
      }
    } catch (err) {
      if (note) {
        note.innerHTML =
          document.documentElement.lang === "ja"
            ? '送信に失敗しました。お手数ですが <a href="mailto:japan@goluxjapan.com">japan@goluxjapan.com</a> まで直接ご連絡ください。'
            : 'Something went wrong. Please email us directly at <a href="mailto:japan@goluxjapan.com">japan@goluxjapan.com</a>.';
      }
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }
    }
  });
}
