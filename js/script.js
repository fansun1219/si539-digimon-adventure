const yearSpan = document.getElementById("year");
if (yearSpan !== null) {
  yearSpan.textContent = new Date().getFullYear();
}

/* Source: https://developer.mozilla.org/en-US/docs/Web/API/Location/hash */
/* Source: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/replace */
const hashName = window.location.hash.replace("#", "");

/* Source: https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-pressed */
/* Source: https://developer.mozilla.org/en-US/docs/Web/API/Element/getAttribute */
/* Source: https://developer.mozilla.org/en-US/docs/Web/API/Element/setAttribute */
function showForm(formName) {
  const button = document.getElementById("btn-" + formName);
  const profile = document.getElementById("profile-" + formName);
  const section = document.getElementById(button.getAttribute("data-partner"));
  const oldName = section.getAttribute("data-current");

  if (oldName !== formName) {
    document.getElementById("profile-" + oldName).style.display = "none";
    document.getElementById("btn-" + oldName).setAttribute("aria-pressed", "false");
  }

  profile.style.display = "grid";
  button.setAttribute("aria-pressed", "true");
  section.setAttribute("data-current", formName);
}

const formButtons = document.querySelectorAll(".form-btn");

/* Source: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for */
for (let i = 0; i < formButtons.length; i++) {
  formButtons[i].addEventListener("click", function (event) {
    showForm(event.currentTarget.getAttribute("data-form"));
  });
}

const partnerButtons = document.querySelectorAll(".partner-btn");

function showPartner(partnerId) {
  for (let i = 0; i < partnerButtons.length; i++) {
    const id = partnerButtons[i].getAttribute("data-partner");
    if (id === partnerId) {
      document.getElementById(id).style.display = "block";
      partnerButtons[i].setAttribute("aria-pressed", "true");
    } else {
      document.getElementById(id).style.display = "none";
      partnerButtons[i].setAttribute("aria-pressed", "false");
    }
  }
}

for (let i = 0; i < partnerButtons.length; i++) {
  partnerButtons[i].addEventListener("click", function (event) {
    showPartner(event.currentTarget.getAttribute("data-partner"));
  });
}

if (partnerButtons.length > 0) {
  showPartner(partnerButtons[0].getAttribute("data-partner"));
}

if (hashName !== "") {
  const hashButton = document.getElementById("btn-" + hashName);
  const hashSection = document.getElementById(hashName);
  /* Source: https://developer.mozilla.org/en-US/docs/Web/API/Element/tagName */
  /* Source: https://developer.mozilla.org/en-US/docs/Web/API/Window/load_event */
  /* Source: https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/focus */
  if (hashButton !== null) {
    showPartner(hashButton.getAttribute("data-partner"));
    showForm(hashName);
    window.addEventListener("load", function () {
      hashButton.focus();
    });
  } else if (hashSection !== null && hashSection.tagName === "SECTION") {
    showPartner(hashName);
  }
}

function setArc(button, isOpen) {
  const body = document.getElementById(button.getAttribute("aria-controls"));
  const icon = button.querySelector(".arc-toggle");

  if (isOpen) {
    body.style.display = "block";
    button.setAttribute("aria-expanded", "true");
    icon.textContent = "−";
  } else {
    body.style.display = "none";
    button.setAttribute("aria-expanded", "false");
    icon.textContent = "+";
  }
}

const arcButtons = document.querySelectorAll(".arc-btn");

/* Source: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for */
for (let i = 0; i < arcButtons.length; i++) {
  arcButtons[i].addEventListener("click", function (event) {
    const clicked = event.currentTarget;
    if (clicked.getAttribute("aria-expanded") === "true") {
      setArc(clicked, false);
    } else {
      setArc(clicked, true);
    }
  });
  setArc(arcButtons[i], false);
}

if (arcButtons.length > 0) {
  let target = null;
  if (hashName !== "") {
    target = document.getElementById(hashName);
  }

  if (target !== null) {
    /* Source: https://developer.mozilla.org/en-US/docs/Web/API/Element/closest */
    const arc = target.closest(".arc");
    setArc(arc.querySelector(".arc-btn"), true);
    window.addEventListener("load", function () {
      target.focus();
    });
  } else {
    setArc(arcButtons[0], true);
  }
}
