document.addEventListener("DOMContentLoaded", function () {

const form = document.getElementById("contactForm");

if(form){

form.addEventListener("submit", function(e){

e.preventDefault();

const name = document.getElementById("name").value.trim();
const email = document.getElementById("email").value.trim();
const message = document.getElementById("message").value.trim();

// Validation
if(name === "" || email === "" || message === ""){
    alert("Please fill in all fields.");
    return;
}

// Email Validation
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(!emailPattern.test(email)){
    alert("Please enter a valid email address.");
    return;
}

// Create submission object
const submission = {
    name: name,
    email: email,
    message: message,
    date: new Date().toLocaleString()
};
// Get existing submissions
let submissions = JSON.parse(localStorage.getItem("triporaSubmissions")) || [];

// Add new submission
submissions.push(submission);

// Save back to LocalStorage
localStorage.setItem("triporaSubmissions", JSON.stringify(submissions));

// Success Message
const success=document.getElementById("successMessage");

success.style.display="block";

setTimeout(()=>{

success.style.display="none";

},3000);
// Clear Form
form.reset();

});

}

});