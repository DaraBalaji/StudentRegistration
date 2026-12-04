const form = document.querySelector("form");
const studentTable = document.querySelector("#studentTable tbody");

form.addEventListener("submit", function(event) {
  event.preventDefault();

  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  const mobile = document.getElementById("mobile").value;
  const mobileDigits = mobile.replace(/\D/g, "");

  if (mobileDigits.length < 7 || mobileDigits.length > 15) {
    alert("Enter a valid mobile number.");
    return;
  }

  const student = [
    document.getElementById("name").value,
    document.getElementById("roll").value,
    document.getElementById("email").value,
    document.getElementById("department").value,
    document.getElementById("year").value,
    document.getElementById("dob").value
  ];

  const row = studentTable.insertRow();

  student.forEach(function(value) {
    row.insertCell().textContent = value;
  });

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.textContent = "Delete";
  deleteButton.addEventListener("click", function() {
    row.remove();
  });

  row.insertCell().appendChild(deleteButton);
  form.reset();
});