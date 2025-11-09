// ===== Smooth Scroll Animation =====
window.addEventListener("scroll", reveal);
const downloadBtn = document.getElementById("download-cv");
if (downloadBtn) {
  downloadBtn.addEventListener("click", function (e) {
    e.preventDefault();
    // view the pdf in same tab 
    window.open("./src/Prasad_Wadikar_Resume.pdf", "_blank");


    // const link = document.createElement("a");
    // link.href = "./src/Prasad_Wadikar_Resume.pdf"; // Update with the actual path to your CV
    // link.download = "Prasad_Wadikar_Resume.pdf";
    // link.click();
  });
}

function reveal() {
  const reveals = document.querySelectorAll("section");
  for (let i = 0; i < reveals.length; i++) {
    const windowHeight = window.innerHeight;
    const elementTop = reveals[i].getBoundingClientRect().top;
    const revealPoint = 150;

    if (elementTop < windowHeight - revealPoint) {
      reveals[i].classList.add("active");
    } else {
      reveals[i].classList.remove("active");
    }
  }
}

// ===== Optional: Responsive Menu Toggle (for later use) =====
const menuIcon = document.querySelector(".menu-icon");
const navLinks = document.querySelector(".nav-links");

if (menuIcon) {
  menuIcon.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    menuIcon.classList.toggle("open");
  });
}
