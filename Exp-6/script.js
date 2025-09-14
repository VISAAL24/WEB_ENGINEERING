document.getElementById("jobForm").addEventListener("submit", function(e) {
  e.preventDefault();
  let isValid = true;
  let messages = [];

  const fullname = document.getElementById("fullname").value.trim();
  if (!/^[A-Za-z ]+$/.test(fullname)) {
    messages.push("Full name must contain only letters and spaces.");
    isValid = false;
  }

  const email = document.getElementById("email").value.trim();
  const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/;
  if (!emailPattern.test(email)) {
    messages.push("Invalid email format.");
    isValid = false;
  }

  const mobile = document.getElementById("mobile").value.trim();
  if (!/^[0-9]{10}$/.test(mobile)) {
    messages.push("Mobile number must be exactly 10 digits.");
    isValid = false;
  }

  const dob = new Date(document.getElementById("dob").value);
  const today = new Date();
  let age = today.getFullYear() - dob.getFullYear();
  const m = today.getMonth() - dob.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
    age--;
  }
  if (isNaN(dob.getTime()) || age < 18) {
    messages.push("You must be at least 18 years old.");
    isValid = false;
  }

  const gender = document.querySelector('input[name="gender"]:checked');
  if (!gender) {
    messages.push("Please select your gender.");
    isValid = false;
  }

  const position = document.getElementById("position").value;
  if (position === "") {
    messages.push("Please select a position.");
    isValid = false;
  }

  const resume = document.getElementById("resume").files[0];
  if (!resume) {
    messages.push("Please upload your resume.");
    isValid = false;
  } else if (!resume.name.endsWith(".pdf")) {
    messages.push("Resume must be a PDF file.");
    isValid = false;
  }

  const address = document.getElementById("address").value.trim();
  if (address.length < 10) {
    messages.push("Address must be at least 10 characters long.");
    isValid = false;
  }

  if (isValid) {
    alert("Application Submitted Successfully!");
    document.getElementById("jobForm").reset();
  } else {
    alert(messages.join("\n"));
  }
});
