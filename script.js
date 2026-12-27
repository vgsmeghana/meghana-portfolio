document.getElementById("year").textContent = new Date().getFullYear();

const button = document.getElementById("copy");
button.addEventListener("click", async () => {
  const email = document.getElementById("email").textContent;
  try {
    await navigator.clipboard.writeText(email);
    button.textContent = "Email copied";
  } catch {
    button.textContent = "Select the email and copy it";
  }
});
