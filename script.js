/**
 * ERUM Beauty Studio - Luxury Client Experience Script
 * Handles Interactive Booking, Custom Consultation Engine, Filtered Reviews, and Floating WhatsApp Assistance
 */

document.addEventListener('DOMContentLoaded', () => {
  // --- Navigation & Header ---
  const header = document.getElementById('luxury-header');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileCloseBtn = document.getElementById('mobile-close-btn');
  const menuLinks = document.querySelectorAll('.mobile-link');

  // Sticky Header scroll effect
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('bg-white/95', 'backdrop-blur-md', 'shadow-md', 'border-b', 'border-[#F0D7E2]');
      header.classList.remove('bg-transparent');
    } else {
      header.classList.remove('bg-white/95', 'backdrop-blur-md', 'shadow-md', 'border-b', 'border-[#F0D7E2]');
      header.classList.add('bg-transparent');
    }
  });

  // Toggle Mobile Menu
  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.remove('translate-x-full');
    });
  }

  if (mobileCloseBtn && mobileMenu) {
    mobileCloseBtn.addEventListener('click', () => {
      mobileMenu.classList.add('translate-x-full');
    });
  }

  menuLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (mobileMenu) mobileMenu.classList.add('translate-x-full');
    });
  });


  // --- Interactive Services Tabs ---
  const serviceTabs = document.querySelectorAll('.service-tab');
  const serviceGrids = document.querySelectorAll('.service-grid');

  serviceTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetCategory = tab.getAttribute('data-category');

      serviceTabs.forEach(t => {
        t.classList.remove('border-[#D96C9D]', 'text-[#D96C9D]', 'font-semibold');
        t.classList.add('border-transparent', 'text-[#6F6F6F]');
      });
      tab.classList.add('border-[#D96C9D]', 'text-[#D96C9D]', 'font-semibold');
      tab.classList.remove('border-transparent', 'text-[#6F6F6F]');

      serviceGrids.forEach(grid => {
        if (grid.id === `grid-${targetCategory}`) {
          grid.classList.remove('hidden');
          grid.classList.add('grid');
        } else {
          grid.classList.add('hidden');
          grid.classList.remove('grid');
        }
      });
    });
  });


  // --- Interactive Multi-Step Appointment Booking Modal ---
  const bookBtns = document.querySelectorAll('.book-now-trigger');
  const bookingModal = document.getElementById('booking-modal');
  const closeModalBtn = document.getElementById('close-booking-modal');
  const stepIndicators = document.querySelectorAll('.step-indicator');
  const formSteps = document.querySelectorAll('.form-step');
  const nextStepBtns = document.querySelectorAll('.next-step-btn');
  const prevStepBtns = document.querySelectorAll('.prev-step-btn');
  
  // Step Form Data
  let bookingData = {
    service: '',
    serviceName: '',
    date: '',
    time: '',
    name: '',
    phone: '',
    requests: ''
  };

  let currentStep = 1;

  // Open Modal
  bookBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const directService = btn.getAttribute('data-service');
      const directServiceName = btn.getAttribute('data-service-name');
      
      if (directService && directServiceName) {
        bookingData.service = directService;
        bookingData.serviceName = directServiceName;
        
        // Auto-select in the dropdown if it matches
        const selectElem = document.getElementById('booking-service-select');
        if (selectElem) {
          selectElem.value = directService;
        }
      }
      
      if (bookingModal) {
        bookingModal.classList.remove('hidden');
        setTimeout(() => {
          bookingModal.classList.add('active');
        }, 10);
      }
      resetBookingForm();
    });
  });

  // Close Modal
  if (closeModalBtn && bookingModal) {
    closeModalBtn.addEventListener('click', () => {
      bookingModal.classList.remove('active');
      setTimeout(() => {
        bookingModal.classList.add('hidden');
      }, 300);
    });
  }

  // Next Step Action
  nextStepBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      if (validateStep(currentStep)) {
        goToStep(currentStep + 1);
      }
    });
  });

  // Previous Step Action
  prevStepBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      goToStep(currentStep - 1);
    });
  });

  function resetBookingForm() {
    currentStep = 1;
    goToStep(1);
    // Set default tomorrow date
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const dateInput = document.getElementById('booking-date');
    if (dateInput) {
      dateInput.value = tomorrow.toISOString().split('T')[0];
      dateInput.min = tomorrow.toISOString().split('T')[0];
    }
  }

  function goToStep(step) {
    currentStep = step;
    
    formSteps.forEach((stepEl, idx) => {
      if (idx + 1 === step) {
        stepEl.classList.remove('hidden');
      } else {
        stepEl.classList.add('hidden');
      }
    });

    stepIndicators.forEach((ind, idx) => {
      if (idx + 1 <= step) {
        ind.classList.add('bg-[#D96C9D]', 'text-white');
        ind.classList.remove('bg-gray-100', 'text-[#6F6F6F]');
      } else {
        ind.classList.remove('bg-[#D96C9D]', 'text-white');
        ind.classList.add('bg-gray-100', 'text-[#6F6F6F]');
      }
    });

    // Toggle button visibility based on step
    prevStepBtns.forEach(btn => {
      if (step === 1) {
        btn.classList.add('hidden');
      } else {
        btn.classList.remove('hidden');
      }
    });

    nextStepBtns.forEach(btn => {
      if (step === 4) {
        btn.classList.add('hidden');
      } else {
        btn.classList.remove('hidden');
      }
    });

    const confirmBookingBtn = document.getElementById('confirm-booking-btn');
    if (confirmBookingBtn) {
      if (step === 4) {
        confirmBookingBtn.classList.remove('hidden');
      } else {
        confirmBookingBtn.classList.add('hidden');
      }
    }

    // Populate summary if going to step 4 (Review/Submit)
    if (step === 4) {
      const selectElem = document.getElementById('booking-service-select');
      bookingData.serviceName = selectElem ? selectElem.options[selectElem.selectedIndex].text : '';
      bookingData.date = document.getElementById('booking-date')?.value || '';
      bookingData.time = document.getElementById('booking-time')?.value || '';
      bookingData.name = document.getElementById('booking-name')?.value || '';
      bookingData.phone = document.getElementById('booking-phone')?.value || '';
      bookingData.requests = document.getElementById('booking-requests')?.value || 'None';

      document.getElementById('summary-service').innerText = bookingData.serviceName;
      document.getElementById('summary-date').innerText = bookingData.date;
      document.getElementById('summary-time').innerText = bookingData.time;
      document.getElementById('summary-client').innerText = bookingData.name;
      document.getElementById('summary-phone').innerText = bookingData.phone;
    }
  }

  function validateStep(step) {
    if (step === 1) {
      const selectElem = document.getElementById('booking-service-select');
      if (!selectElem.value) {
        alert('Please select a luxury service to proceed.');
        return false;
      }
    } else if (step === 2) {
      const dateElem = document.getElementById('booking-date');
      const timeElem = document.getElementById('booking-time');
      if (!dateElem.value || !timeElem.value) {
        alert('Please choose a preferred Date and Time.');
        return false;
      }
    } else if (step === 3) {
      const nameElem = document.getElementById('booking-name');
      const phoneElem = document.getElementById('booking-phone');
      if (!nameElem.value.trim() || !phoneElem.value.trim()) {
        alert('Please fill in your Name and WhatsApp Contact Number.');
        return false;
      }
    }
    return true;
  }

  // Confirm and redirect to WhatsApp
  const confirmBookingBtn = document.getElementById('confirm-booking-btn');
  if (confirmBookingBtn) {
    confirmBookingBtn.addEventListener('click', () => {
      // Format premium message
      const text = `Hello ERUM Beauty Studio, I would like to book a luxury appointment.

✨ *BOOKING DETAILS* ✨
👑 *Service:* ${bookingData.serviceName}
📅 *Preferred Date:* ${bookingData.date}
⏰ *Preferred Time:* ${bookingData.time}

👤 *CLIENT PROFILE*
💕 *Name:* ${bookingData.name}
📱 *WhatsApp/Phone:* ${bookingData.phone}
💌 *Special Requests:* ${bookingData.requests}

Please confirm if this slot is available. Thank you!`;

      const encodedText = encodeURIComponent(text);
      const whatsappUrl = `https://wa.me/923342657741?text=${encodedText}`;
      
      // Open in new window/tab
      window.open(whatsappUrl, '_blank');
      
      // Close modal
      if (bookingModal) {
        bookingModal.classList.remove('active');
        setTimeout(() => {
          bookingModal.classList.add('hidden');
        }, 300);
      }
    });
  }


  // --- Interactive VIP Floating Assistance Widget ---
  const whatsappWidgetTrigger = document.getElementById('whatsapp-widget-trigger');
  const whatsappWidgetBubble = document.getElementById('whatsapp-widget-bubble');
  const closeWidgetBubble = document.getElementById('close-widget-bubble');

  if (whatsappWidgetTrigger && whatsappWidgetBubble) {
    // Open widget greeting bubble on click
    whatsappWidgetTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      whatsappWidgetBubble.classList.toggle('scale-0');
      whatsappWidgetBubble.classList.toggle('opacity-0');
    });

    if (closeWidgetBubble) {
      closeWidgetBubble.addEventListener('click', (e) => {
        e.stopPropagation();
        whatsappWidgetBubble.classList.add('scale-0', 'opacity-0');
      });
    }

    // Close on outside click
    document.addEventListener('click', () => {
      whatsappWidgetBubble.classList.add('scale-0', 'opacity-0');
    });

    whatsappWidgetBubble.addEventListener('click', (e) => {
      e.stopPropagation(); // prevent closing
    });
  }


  // --- Luxury Beauty Consultation & Package Engine ---
  const consultForm = document.getElementById('consultation-form');
  const consultResult = document.getElementById('consult-result');
  const consultRecommendation = document.getElementById('consult-recommendation');
  const consultBookBtn = document.getElementById('consult-book-btn');

  if (consultForm) {
    consultForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const focus = document.getElementById('consult-focus').value;
      const subtype = document.getElementById('consult-subtype').value;
      
      if (!focus || !subtype) {
        alert('Please select both options to reveal your customized service recommendation.');
        return;
      }

      let recommendationTitle = '';
      let recommendationDescription = '';
      let recommendedProducts = '';
      let estDuration = '';
      let estPriceRange = '';

      // Consultation Matrix
      if (focus === 'bridal') {
        recommendationTitle = 'The Royal Heritage Bridal Signature Package';
        recommendationDescription = 'Our top-tier luxury package crafted specifically for discerning brides. Includes premium long-wear HD foundation, meticulous traditional or modern eye makeup, custom hair styling with heavy draping/setting, and pre-bridal organic radiant skin therapies.';
        recommendedProducts = 'Estée Lauder Double Wear, Anastasia Beverly Hills, Kryolan Professional, Olaplex Hair Care.';
        estDuration = '3.5 - 4.5 Hours';
        estPriceRange = 'Exclusive VIP Bridal Pricing';
      } else if (focus === 'hair') {
        if (subtype === 'transform') {
          recommendationTitle = 'Luxury Keratin & Hair Transformation Therapy';
          recommendationDescription = 'Designed for absolute rejuvenation of hair health, eliminating frizz and establishing high-gloss glass-like reflection. Includes custom deep structural repair treatment, high-end protein wash, and designer blowdry/cut.';
          recommendedProducts = 'Olaplex Professional, L’Oréal Serie Expert, Moroccanoil Serum.';
          estDuration = '2.5 - 3 Hours';
          estPriceRange = 'Premium Styling Tier';
        } else {
          recommendationTitle = 'Signature Rose-Gold Dimensional Coloring & Blowdry';
          recommendationDescription = 'Bespoke custom balayage, highlight, or luxury root tint styled specifically with warm rich tones to complement your features. Includes premium tone protection seal and voluminous model blowdry.';
          recommendedProducts = 'Wella Professionals, Schwarzkopf Premium, Kerastase Styling.';
          estDuration = '2 - 3 Hours';
          estPriceRange = 'Designer Coloring Tier';
        }
      } else if (focus === 'skin') {
        recommendationTitle = 'The Illuminating Pearl & High-Frequency Facial Treatment';
        recommendationDescription = 'An elite skin therapy using organic botanical extracts, vitamin serums, and clinical-grade high frequency rollers. Delivers deep cellular renewal, clearing spots, tightening contours, and offering an immediate luminous rose-petal glow.';
        recommendedProducts = 'Dermalogica Luxury, Janssen Cosmetics, Organic Floral Oils.';
        estDuration = '1.5 Hours';
        estPriceRange = 'Advanced Aesthetics';
      } else {
        // body / pamper
        recommendationTitle = 'The Velvet Touch Manicure, Pedicure & Glow Combo';
        recommendationDescription = 'Complete hand and feet pampering. Includes mineral salt soak, lavender exfoliation, dead-skin relief, professional nail shaping with rose gel paint, and a refreshing premium herbal facial scrub.';
        recommendedProducts = 'OPI Professional, Janssen Skin Care, Botanical Organic Scrubs.';
        estDuration = '2 Hours';
        estPriceRange = 'Essential Pampering';
      }

      // Display recommendation
      if (consultResult && consultRecommendation) {
        consultRecommendation.innerHTML = `
          <div class="border-b border-[#F0D7E2] pb-4 mb-4">
            <span class="text-xs font-semibold uppercase tracking-widest text-[#D96C9D]">YOUR BESPOKE RECOMMENDATION</span>
            <h4 class="font-serif-luxury text-2xl text-[#2C2C2C] mt-1 font-bold">${recommendationTitle}</h4>
          </div>
          <p class="text-[#6F6F6F] text-sm leading-relaxed mb-4">${recommendationDescription}</p>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-[#2C2C2C] bg-[#FFF8FB] p-3 rounded-lg border border-[#F0D7E2]">
            <div>
              <span class="text-[#6F6F6F] block">LUXURY PRODUCTS USED</span>
              <strong class="font-semibold">${recommendedProducts}</strong>
            </div>
            <div>
              <span class="text-[#6F6F6F] block">ESTIMATED DURATION</span>
              <strong class="font-semibold">${estDuration}</strong>
            </div>
            <div>
              <span class="text-[#6F6F6F] block">SERVICE CATEGORY</span>
              <strong class="font-semibold text-[#D96C9D]">${estPriceRange}</strong>
            </div>
          </div>
        `;

        consultResult.classList.remove('hidden');
        consultResult.classList.add('result-card-anim');

        // Configure direct WhatsApp booking button for the consultation package
        if (consultBookBtn) {
          consultBookBtn.onclick = () => {
            const text = `Hello ERUM Beauty Studio, I completed your Custom Beauty Consultation and was recommended the:

👑 *${recommendationTitle}*

I would like to book this package. Could you help me select a date? Thank you!`;
            window.open(`https://wa.me/923342657741?text=${encodeURIComponent(text)}`, '_blank');
          };
        }
      }
    });
  }


  // --- Interactive Testimonials filter ---
  const reviewCategoryBtns = document.querySelectorAll('.review-filter-btn');
  const reviewCards = document.querySelectorAll('.review-card');

  reviewCategoryBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');

      // Update button visual
      reviewCategoryBtns.forEach(b => {
        b.classList.remove('bg-[#D96C9D]', 'text-white');
        b.classList.add('bg-white', 'text-[#6F6F6F]', 'border-[#F0D7E2]');
      });
      btn.classList.add('bg-[#D96C9D]', 'text-white');
      btn.classList.remove('bg-white', 'text-[#6F6F6F]', 'border-[#F0D7E2]');

      // Filter cards
      reviewCards.forEach(card => {
        if (filter === 'all' || card.getAttribute('data-category') === filter) {
          card.classList.remove('hidden');
          card.classList.add('block');
        } else {
          card.classList.add('hidden');
          card.classList.remove('block');
        }
      });
    });
  });


  // --- Luxury Contact Form Submission Handler ---
  const contactForm = document.getElementById('luxury-contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('contact-name').value;
      const email = document.getElementById('contact-email').value || 'Not provided';
      const service = document.getElementById('contact-service').value;
      const message = document.getElementById('contact-message').value;

      if (!name || !service || !message) {
        alert('Please fill in your Name, select a Service, and write your Message.');
        return;
      }

      // Format custom WhatsApp text for direct messaging
      const text = `Hello ERUM Beauty Studio, I would like to inquire about your premium services.

✨ *CONTACT INQUIRY* ✨
👤 *Client Name:* ${name}
📧 *Email Address:* ${email}
💆 *Service Interest:* ${service}

📝 *Inquiry Message:*
"${message}"

Please get back to me. Thank you!`;

      const encodedText = encodeURIComponent(text);
      window.open(`https://wa.me/923342657741?text=${encodedText}`, '_blank');
      contactForm.reset();
    });
  }

  // --- Scroll Progress Bar Indicator ---
  const scrollProgress = document.createElement('div');
  scrollProgress.className = 'fixed top-0 left-0 h-[3px] bg-gradient-to-r from-[#D96C9D] to-[#C88A9A] z-[100] transition-all duration-100';
  scrollProgress.style.width = '0%';
  document.body.appendChild(scrollProgress);

  window.addEventListener('scroll', () => {
    const windowScroll = document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (windowScroll / height) * 100;
    scrollProgress.style.width = `${scrolled}%`;
  });
});
