alert("Welcome to my portfolio");
const hour = new Date().getHours(); 
let greeting = hour < 12 ? "Good Morning" : hour < 17 ? "Good Afternoon" : 
"Good Evening"; 
document.getElementById("greeting").textContent = greeting + ", I am Shahina";
document.querySelector("#year").textContent = new Date().getFullYear();
const btn = document.getElementById("themeBtn"); 
btn.addEventListener("click", () => { 
  document.body.classList.toggle("dark"); 
  btn.textContent = document.body.classList.contains("dark") ? "Light" : 
"Dark"; 
}); 
const form = document.getElementById("contactForm"); 
const msg = document.getElementById("formMsg"); 
 
form.addEventListener("submit", (e) => { 
  e.preventDefault(); 
  const name = form.name.value.trim(); 
  const email = form.email.value.trim(); 
  const text = form.msg.value.trim(); 
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; 
 
  if (name.length < 3) { 
    msg.textContent = "Name must have at least 3 characters."; 
  } else if (!emailPattern.test(email)) { 
    msg.textContent = "Enter a valid email address."; 
  } else if (text.length < 10) { 
    msg.textContent = "Message must have at least 10 characters."; 
  } else { 
    msg.textContent = "Thank you, " + name + "! Your message is ready to send."; 
    form.reset(); 
  } 
});