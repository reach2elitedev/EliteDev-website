const hamburger = document.getElementById("hamburger");
const nav = document.querySelector("nav");

hamburger.addEventListener("click", () => {
    nav.classList.toggle("active");
});
const slides = document.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.dot');

  let currentSlide = 0;

  function showSlide(index){

    slides.forEach((slide)=>{
      slide.classList.remove('active');
    });

    dots.forEach((dot)=>{
      dot.classList.remove('active');
    });

    slides[index].classList.add('active');
    dots[index].classList.add('active');
  }

  dots.forEach((dot,index)=>{
    dot.addEventListener('click', ()=>{
      currentSlide = index;
      showSlide(currentSlide);
    });
  });

  function autoSlide(){

    currentSlide++;

    if(currentSlide >= slides.length){
      currentSlide = 0;
    }

    showSlide(currentSlide);
  }

  setInterval(autoSlide, 5000);

</script>
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let subject = document.getElementById("subject").value;
  let message = document.getElementById("message").value;
  let status = document.getElementById("status");

  if (!name || !email || !subject || !message) {
    status.style.color = "red";
    status.innerText = "Please fill all fields!";
    return;
  }

  if (!email.includes("@")) {
    status.style.color = "red";
    status.innerText = "Please enter a valid email!";
    return;
  }

  status.style.color = "lightgreen";
  status.innerText = "Message sent successfully!";

  // Reset form
  this.reset();
});


 
