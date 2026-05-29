document.addEventListener("DOMContentLoaded", () => {
    // Carousel logic for About Us Section
    const carousel = document.querySelector(".carousel");
    const dotsContainer = document.querySelector(".carousel-dots");
    const items = document.querySelectorAll(".carousel-item");
    const totalItems = items.length;
    let currentIndex = 0;
  
    // Create navigation dots dynamically
    for (let i = 0; i < totalItems; i++) {
      const dot = document.createElement("div");
      dot.classList.add("dot");
      if (i === 0) dot.classList.add("active");
      dot.addEventListener("click", () => {
        goToSlide(i);
      });
      dotsContainer.appendChild(dot);
    }
  
    const dots = document.querySelectorAll(".dot");
  
    function goToSlide(index) {
      currentIndex = index;
      updateCarousel();
    }
  
    // Auto-scroll every 20 seconds
    setInterval(() => {
      currentIndex = (currentIndex + 1) % totalItems;
      updateCarousel();
    }, 20000);
  
    function updateCarousel() {
      carousel.style.transform = `translateX(-${currentIndex * 100}%)`;
      dots.forEach((dot, i) => {
        dot.classList.toggle("active", i === currentIndex);
      });
    }
  
    // Services scroll logic
    const servicesContainer = document.querySelector(".services-container");
    const scrollLeftButton = document.getElementById("scroll-left");
    const scrollRightButton = document.getElementById("scroll-right");
  
    scrollLeftButton.addEventListener("click", () => {
      servicesContainer.scrollBy({
        left: -300,
        behavior: "smooth",
      });
    });
  
    scrollRightButton.addEventListener("click", () => {
      servicesContainer.scrollBy({
        left: 300,
        behavior: "smooth",
      });
    });
  
    // Portfolio carousel logic
    const portfolioCarousel = document.querySelector(".portfolio-carousel");
    const portfolioItems = document.querySelectorAll(".portfolio-item");
    let portfolioIndex = 0;
  
    document.querySelector(".nav-left").addEventListener("click", () => {
      portfolioIndex = (portfolioIndex > 0) ? portfolioIndex - 1 : portfolioItems.length - 1;
      updatePortfolioCarousel();
    });
  
    document.querySelector(".nav-right").addEventListener("click", () => {
      portfolioIndex = (portfolioIndex < portfolioItems.length - 1) ? portfolioIndex + 1 : 0;
      updatePortfolioCarousel();
    });
  
    function updatePortfolioCarousel() {
      portfolioCarousel.style.transform = `translateX(-${portfolioIndex * 100}%)`;
    }
  
    // Did You Know messages
    const messages = [
      "64% of small businesses with a website reported an increase in their customer base. (Source: GoDaddy)",
      "Businesses that use digital marketing grow 2.8 times faster than those that do not. (Source: Deloitte)",
      "Having a mobile-friendly website can increase engagement by 60%. (Source: Google)",
      "Small businesses with a social media presence see 32% higher sales than those without. (Source: Statista)",
      "Over 70% of consumers research online before making a purchase decision. (Source: Nielsen)",
    ];
    const randomIndex = Math.floor(Math.random() * messages.length);
    document.getElementById("did-you-know-message").textContent = messages[randomIndex];
  
    // Open and Close Overlay
    document.getElementById("open-overlay").addEventListener("click", () => {
      const overlayWrapper = document.getElementById("offer-overlay-wrapper");
      overlayWrapper.style.display = "flex";
      overlayWrapper.style.animation = "slideIn 0.5s forwards";
    });
  
    document.getElementById("close-overlay").addEventListener("click", () => {
      const overlayWrapper = document.getElementById("offer-overlay-wrapper");
      overlayWrapper.style.animation = "slideOut 0.5s forwards";
      setTimeout(() => {
        overlayWrapper.style.display = "none";
      }, 500);
    });
  
    // Wizard Form Logic
    const formSteps = document.querySelectorAll(".form-step");
    const progressBarSteps = document.querySelectorAll(".progress-bar-step");
    let currentStep = 0;
  
    function updateFormSteps() {
      formSteps.forEach((step, index) => {
        step.classList.toggle("active", index === currentStep);
      });
  
      progressBarSteps.forEach((step, index) => {
        step.classList.toggle("active", index <= currentStep);
      });
  
      // Update Sign Board preview when navigating to step 3
      if (currentStep === 2) {
        updateSignBoardPreview();
      }
    }
  
    // Logo Preview
    const logoInput = document.getElementById("logo-text");
    const logoPreview = document.getElementById("logo-preview");
    logoInput.addEventListener("input", () => {
      logoPreview.textContent = logoInput.value.trim().charAt(0).toUpperCase() || "A";
    });
  
    // Business Card Preview
    const businessNameInput = document.getElementById("business-card-text");
    const taglineInput = document.getElementById("business-card-tagline");
    const businessNamePreview = document.querySelector("#business-card-preview .name");
    const taglinePreview = document.querySelector("#business-card-preview .tagline");
  
    businessNameInput.addEventListener("input", () => {
      businessNamePreview.textContent = businessNameInput.value || "Your Business Name";
    });
  
    taglineInput.addEventListener("input", () => {
      taglinePreview.textContent = taglineInput.value || "Your Tagline";
    });
  
    // Sign Board Preview
    const signNamePreview = document.getElementById("sign-board-name");
    const signTaglinePreview = document.getElementById("sign-board-tagline");
    const signAddressPreview = document.getElementById("sign-board-address-preview");
    const addressInput = document.getElementById("sign-board-address");
  
    function updateSignBoardPreview() {
      signNamePreview.textContent = businessNameInput.value || "Your Business Name";
      signTaglinePreview.textContent = taglineInput.value || "Your Tagline";
      signAddressPreview.textContent = addressInput.value || "Your Address";
    }
  
    addressInput.addEventListener("input", () => {
      signAddressPreview.textContent = addressInput.value || "Your Address";
    });
  
    // Brochure Preview
    const brochureInput = document.getElementById("brochure-text");
    const brochurePreview = document.getElementById("brochure-preview");
  
    brochureInput.addEventListener("input", () => {
      brochurePreview.textContent = brochureInput.value || "Brochure Preview";
    });
  
    // Navigation
    document.querySelectorAll(".next-btn").forEach((button) => {
      button.addEventListener("click", () => {
        if (currentStep < formSteps.length - 1) currentStep++;
        updateFormSteps();
      });
    });
  
    document.querySelectorAll(".prev-btn").forEach((button) => {
      button.addEventListener("click", () => {
        if (currentStep > 0) currentStep--;
        updateFormSteps();
      });
    });

  });

  
  document.getElementById("wizard-form").addEventListener("submit", (e) => {
    const name = document.getElementById("additional-name").value.trim();
    const phone = document.getElementById("additional-phone").value.trim();
    const email = document.getElementById("additional-email").value.trim();

    if (!name || !phone || !email) {
        e.preventDefault();
        alert("Please fill out all required fields!");
        return;
    }

});





document.addEventListener("DOMContentLoaded", () => {
  const mobileBannerStep = document.getElementById("mobile-banner-step");
  const wizardContainer = document.getElementById("wizard-container");
  const startWizardButton = document.getElementById("start-wizard");

  const showMobileBanner = () => {
      const isWizardActive = wizardContainer.style.display === "block";

      if (window.innerWidth <= 768 && !isWizardActive) {
          mobileBannerStep.style.display = "block";
          wizardContainer.style.display = "none";
      } else {
          mobileBannerStep.style.display = "none";
          wizardContainer.style.display = "block";
      }
  };

  window.addEventListener("resize", () => {
      const isFormActive = document.querySelector("#wizard-form").classList.contains("active");
      if (!isFormActive) showMobileBanner();
  });

  startWizardButton.addEventListener("click", () => {
      mobileBannerStep.style.display = "none";
      wizardContainer.style.display = "block";
      currentStep = 0;
      updateFormSteps();
  });

  // Initialize on page load
  showMobileBanner();
});


  



document.getElementById('wizard-form').addEventListener('submit', function (e) {
  e.preventDefault();

  const formData = new FormData(this);
  const overlayWrapper = document.getElementById('offer-overlay-wrapper');

  // Close the overlay and show the loading popup
  overlayWrapper.style.display = "none"; // Close the overlay
  document.body.insertAdjacentHTML(
      "beforeend",
      `<div id="confirmation-popup" style="display:flex; flex-direction:column; justify-content:center; align-items:center; position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.5); z-index:1000;">
          <div style="background:white; padding:20px; border-radius:10px; text-align:center; max-width:300px;">
              <img src="Images/loading.gif" alt="Loading..." style="width:50px; margin-bottom:10px;">
              <p>Submitting your request, please wait...</p>
          </div>
      </div>`
  );

  // Submit the form data
  fetch('send-Boffer.php', {
      method: 'POST',
      body: formData,
  })
      .then(response => response.json())
      .then(data => {
          const popup = document.getElementById('confirmation-popup');
          if (data.status === 'success') {
              // Replace the loader with the success message
              popup.innerHTML = `
                  <div style="background:white; padding:20px; border-radius:10px; text-align:center; max-width:300px;">
                      <h2>Thank You!</h2>
                      <p>${data.message}</p>
                      <button onclick="window.location.reload();" style="background:#000; color:white; border:none; padding:10px 20px; border-radius:5px; cursor:pointer;">OK</button>
                  </div>`;
          } else {
              // Replace the loader with an error message
              popup.innerHTML = `
                  <div style="background:white; padding:20px; border-radius:10px; text-align:center; max-width:300px;">
                      <h2>Error</h2>
                      <p>${data.message}</p>
                      <button onclick="document.getElementById('confirmation-popup').remove();" style="background:#000; color:white; border:none; padding:10px 20px; border-radius:5px; cursor:pointer;">Close</button>
                  </div>`;
          }
      })
      .catch(error => {
          console.error('Error:', error);
          const popup = document.getElementById('confirmation-popup');
          popup.innerHTML = `
              <div style="background:white; padding:20px; border-radius:10px; text-align:center; max-width:300px;">
                  <h2>Error</h2>
                  <p>Something went wrong. Please try again later.</p>
                  <button onclick="document.getElementById('confirmation-popup').remove();" style="background:#000; color:white; border:none; padding:10px 20px; border-radius:5px; cursor:pointer;">Close</button>
              </div>`;
      });
});
