const form = document.querySelector("form");
const studentTable = document.querySelector("#studentTable tbody");

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const digits = document.getElementById("mobile").value.replace(/\D/g, "");

  if (digits.length < 7 || digits.length > 15) {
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