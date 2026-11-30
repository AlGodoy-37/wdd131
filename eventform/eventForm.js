const form = document.querySelector("#ticketForm");
const typeSelect = document.querySelector("#type");
const extraContainer = document.querySelector("#extraContainer");
const extraLabel = document.querySelector("#extraLabel");
const extraInput = document.querySelector("#extraInput");
const output = document.querySelector("#output");

const EVENT_CODE = "EVENT131";

// Show the hidden div and change the label depending on student or guest
function updateExtraField() {
  const value = typeSelect.value;

  if (value === "student") {
    extraLabel.textContent = "Student I#";
    extraInput.inputMode = "numeric";
    extraContainer.hidden = false;
    extraInput.required = true;
  } else if (value === "guest") {
    extraLabel.textContent = "Access Code";
    extraInput.inputMode = "text";
    extraContainer.hidden = false;
    extraInput.required = true;
  } else {
    extraContainer.hidden = true;
    extraInput.required = false;
    extraInput.value = "";
  }
}

typeSelect.addEventListener("change", function () {
  extraInput.value = ""; // clear out whatever was typed for the other type
  updateExtraField();
});
updateExtraField();

// The date has to be later than today
function isNotFutureDate(value) {
  const now = new Date();
  // build today's date as yyyy-mm-dd in local time so it matches the date input's format
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  const today = `${now.getFullYear()}-${month}-${day}`;
  // yyyy-mm-dd strings compare correctly as text
  return value <= today;
}

function showError(message) {
  output.innerHTML = "";
  const p = document.createElement("p");
  p.className = "error";
  p.textContent = message;
  output.appendChild(p);
}

form.addEventListener("submit", function (event) {
  event.preventDefault();
  output.innerHTML = "";

  const firstName = form.firstName.value.trim();
  const lastName = form.lastName.value.trim();
  const email = form.email.value.trim();
  const type = form.type.value;
  const eventDate = form.eventDate.value;
  const extra = form.extraInput.value.trim();

  // Validate the input
  if (!firstName || !lastName) {
    showError("Please enter your first and last name");
    return;
  }

  if (!email || !form.email.checkValidity()) {
    showError("Please enter a valid email");
    return;
  }

  if (!type) {
    showError("Please choose student or guest");
    return;
  }

  if (!eventDate) {
    showError("Please choose an event date");
    return;
  }

  if (isNotFutureDate(eventDate)) {
    showError("Please choose a date later than today");
    return;
  }

  // Students need a 9 digit number
  if (type === "student" && !/^\d{9}$/.test(extra)) {
    showError("Student I# must be 9 digits");
    return;
  }

  // Guests need the event code
  if (type === "guest" && extra !== EVENT_CODE) {
    showError("Access Code is not correct");
    return;
  }

  // Everything checks out, so show the ticket
  output.innerHTML = `
    <h2>Ticket Created</h2>
    <p id="ticketName"></p>
    <p>${type}</p>
    <p>${eventDate}</p>
  `;
  // textContent so anything typed in the name fields can't turn into html
  document.querySelector("#ticketName").textContent = `${firstName} ${lastName}`;

  form.reset();
  updateExtraField();
});