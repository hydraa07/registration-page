
(function () {
  "use strict";

  const form           = document.getElementById("registrationForm");
  const submitBtn      = document.getElementById("submitBtn");
  const successOverlay = document.getElementById("successOverlay");

  /* ── Phone auto-format ── */
  const phoneEl = document.getElementById("phone");
  if (phoneEl) {
    phoneEl.addEventListener("input", function () {
      let d = this.value.replace(/\D/g, "").substring(0, 10);
      if (d.length > 6)
        this.value = "(" + d.substring(0,3) + ") " + d.substring(3,6) + "-" + d.substring(6);
      else if (d.length > 3)
        this.value = "(" + d.substring(0,3) + ") " + d.substring(3);
      else if (d.length > 0)
        this.value = "(" + d;
      else
        this.value = d;
    });
  }

  /* ── NPI digits only ── */
  const npiEl = document.getElementById("npi");
  if (npiEl) {
    npiEl.addEventListener("input", function () {
      this.value = this.value.replace(/\D/g, "").substring(0, 10);
    });
  }

  /* ── TIN auto-format ── */
  const tinEl = document.getElementById("tin");
  if (tinEl) {
    tinEl.addEventListener("input", function () {
      let d = this.value.replace(/\D/g, "").substring(0, 9);
      this.value = d.length > 2 ? d.substring(0,2) + "-" + d.substring(2) : d;
    });
  }

  /* ── Submit ── */
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    submitBtn.disabled = true;
    submitBtn.querySelector(".btn-text").classList.add("d-none");
    submitBtn.querySelector(".btn-loader").classList.remove("d-none");
    setTimeout(() => {
      successOverlay.classList.remove("d-none");
    }, 1600);
  });

})();
