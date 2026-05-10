
var typed= new Typed(".text",{
    strings: ["FRONTEND DEVELOPER", "WEB DESIGN", "WEB DEVELOPER"],
    typeSpeed: 100,
    backSpeed: 100,
    backDelay: 1000,
    loop:true
});

// alert("hello");
 let menuIcon = document.querySelector('#menu-icon');
  let navbar = document.querySelector('.navbar');

  menuIcon.onclick = () => {
    navbar.classList.toggle('active');
  }
  //  document.getElementById("contactForm").addEventListener("submit", function(e) {
  //   e.preventDefault(); // page reload rokta hai

  //   let name = document.getElementById("name").value;
  //   let email = document.getElementById("email").value;
  //   let subject = document.getElementById("subject").value;
  //   let message = document.getElementById("message").value;

  //   console.log("Name:", name);
  //   console.log("Email:", email);
  //   console.log("Subject:", subject);
  //   console.log("Message:", message);

  //   alert("Thank you " + name + "! Your message has been received.");

  //   // form clear karne ke liye
  //   document.getElementById("contactForm").reset();
  // });



  document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault(); // page reload rokta hai

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let subject = document.getElementById("subject").value;
    let message = document.getElementById("message").value;

    console.log("Name:", name);
    console.log("Email:", email);
    console.log("Subject:", subject);
    console.log("Message:", message);

    // Backend me data bhejne ka code
    fetch("http://localhost:5000/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message })
    })
    .then(res => res.json())
    .then(data => alert(data.message))
    .catch(err => alert("Error saving data"));

    // form clear karne ke liye
    document.getElementById("contactForm").reset();
});
