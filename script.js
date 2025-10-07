document.getElementById("myForm").addEventListener("submit", function(e){
  e.preventDefault(); 
  validateForm();
});

function validateForm(){
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const password = document.getElementById("password").value.trim();
  const confirmPassword = document.getElementById("confirmPassword").value.trim();
  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const phoneError = document.getElementById("phoneError");
  const passwordError = document.getElementById("passwordError");
  const confirmError = document.getElementById("confirmError");
  nameError.textContent = emailError.textContent = phoneError.textContent =
  passwordError.textContent = confirmError.textContent = "";

  let isValid = true;
  if(name.length < 5){
    nameError.textContent = "Name must be at least 5 characters.";
    isValid = false;
  }
  if(!email.includes("@")){
    emailError.textContent = "Enter a valid email address.";
    isValid = false;
  }
  if(phone.length !== 10 || isNaN(phone) || phone === "1234567890"){
    phoneError.textContent = "Enter a valid 10-digit phone number.";
    isValid = false;
  }
  if(password.length < 8 || password.toLowerCase() === "password" || password.toLowerCase() === name.toLowerCase()){
    passwordError.textContent = "Password must be at least 8 characters and not 'password' or your name.";
    isValid = false;
  }
  if(password !== confirmPassword){
    confirmError.textContent = "Passwords do not match.";
    isValid = false;
  }
  if(isValid){
    alert("Form submitted successfully!");
    document.getElementById("myForm").reset();
  }
}
