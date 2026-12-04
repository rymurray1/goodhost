const form = document.querySelector("#inquiry");
const button = form.querySelector('button[type="submit"]');
const status = document.querySelector("#inquiry-status");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (button.disabled) return;

  const fields = new FormData(form);
  button.disabled = true;
  status.textContent = "Sending your inquiry…";

  try {
    const response = await fetch(form.action, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: fields,
    });
    const result = await response.json();
    if (!response.ok || !result.success) {
      throw new Error("Submission failed");
    }

    form.reset();
    status.textContent = "Thanks! Your inquiry was sent.";
  } catch {
    status.textContent = "We couldn’t send your inquiry. Please try again or email ryan@goodhostmusic.com.";
  } finally {
    button.disabled = false;
  }
});
