const navButtons = document.querySelectorAll(".card-nav button");
const cardForms = document.querySelector(".card-form .forms");
const activeBar = document.querySelector(".active-bar");
const cardHeroInner = document.querySelector(".card-hero-inner");

// ==========================
// PINDAH SIGN IN / SIGN UP
// ==========================

function selectView(view) {
  navButtons.forEach((button) => {
    button.classList.remove("active");

    if (button.classList.contains(view)) {
      button.classList.add("active");
    }
  });

  if (view === "signin") {
    cardForms.style.top = "0";
    activeBar.style.top = "33.33%";
    cardHeroInner.style.top = "0";
  } else {
    cardForms.style.top = "-100%";
    activeBar.style.top = "66.66%";
    cardHeroInner.style.top = "-100%";
  }
}

// ==========================
// PESAN
// ==========================

function showFormMessage(form, text, isError = true) {
  let message = form.querySelector(".form-message");

  if (!message) {
    message = document.createElement("p");
    message.className = "form-message";

    const submitButton = form.querySelector('button[type="submit"]');
    form.insertBefore(message, submitButton);
  }

  message.textContent = text;
  message.style.color = isError ? "#ff5f6d" : "#4cd964";
  message.style.fontSize = "12px";
  message.style.margin = "4px 0";
}

// ==========================
// LOGIN & REGISTER
// ==========================

function handleFormSubmit(formId, url) {
  const form = document.getElementById(formId);

  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const button = form.querySelector('button[type="submit"]');
    const originalText = button.textContent;

    button.disabled = true;
    button.textContent = "LOADING...";

    try {
      const formData = new FormData(form);

      const response = await fetch(url, {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      console.log("Response PHP:", data);

      // Jika gagal
      if (!data.success) {
        showFormMessage(
          form,
          data.message || "Terjadi kesalahan.",
          true
        );
        return;
      }

      // Jika berhasil
      showFormMessage(
        form,
        data.message || "Berhasil!",
        false
      );

      // ==========================
      // SIGN UP BERHASIL
      // ==========================

      if (formId === "signup") {
        form.reset();

        setTimeout(() => {
          selectView("signin");
        }, 1000);

        return;
      }

      // ==========================
      // SIGN IN BERHASIL
      // ==========================

      if (formId === "signin") {
        if (data.redirect) {
          window.location.href = data.redirect;
        }
      }

    } catch (error) {
      console.error(error);

      showFormMessage(
        form,
        "Gagal menghubungi server.",
        true
      );

    } finally {
      button.disabled = false;
      button.textContent = originalText;
    }
  });
}

// Jalankan
handleFormSubmit("signin", "login.php");
handleFormSubmit("signup", "register.php");