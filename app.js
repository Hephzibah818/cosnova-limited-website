/**
 * COSNOVA LIMITED - LUXURY REAL ESTATE WEB APPLICATION
 * RC: 8938058 | Head Office: Suite 212 Wetland plaza, plot 529 Jabi Abuja
 */

document.addEventListener('DOMContentLoaded', () => {
  // Official Properties Database (Accurately reflecting provided documentation)
  const propertiesData = [
    {
      id: 'dynamic-boulevard',
      title: 'Dynamic Boulevard',
      estateName: 'Dynamic Boulevard',
      location: 'Adjacent Gilmor yard, Guzape 2, Abuja',
      shortLoc: 'Guzape 2',
      titleDoc: 'FCDA C of O',
      startingPriceNum: 11000000,
      startingPrice: '₦11,000,000',
      image: 'properties images/dynamic boulevard .jpeg',
      description: 'Exclusive luxury residential living adjacent to Gilmor Yard in Guzape 2. Featuring signature terrace duplexes and opulent penthouses with verified FCDA C of O.',
      features: [
        'FCDA Certificate of Occupancy (C of O)',
        'Adjacent to Gilmor yard, Guzape 2',
        '24/7 Gated Security & Perimeter Surveillance',
        'Modern Paved Access Roads & Drainage',
        'Underground Infrastructure & Dedicated Power',
        'High Capital Appreciation Corridor'
      ],
      units: [
        { sqm: '180 SQM', type: '2-Bedroom Terrace Duplex', price: '₦11M', priceNum: 11000000 },
        { sqm: '250 SQM', type: '4-Bedroom Terrace Duplex', price: '₦15M', priceNum: 15000000 },
        { sqm: '350 SQM', type: '4-Bedroom Semi Detached Penthouse with Attached BQ', price: '₦21M', priceNum: 21000000 },
        { sqm: '500 SQM', type: '4-Bedroom Fully Detached Penthouse with Attached BQ', price: '₦30M', priceNum: 30000000 }
      ]
    },
    {
      id: 'elite-city',
      title: 'Cosnova-Elite City',
      estateName: 'Cosnova-Elite City Pyakasa',
      location: 'Pyakasa, Landmark: City walk, Airport road Abuja',
      shortLoc: 'Pyakasa / Airport Rd',
      titleDoc: 'FCDA C of O',
      startingPriceNum: 6000000,
      startingPrice: '₦6,000,000',
      image: 'properties images/elite city .jpeg',
      description: 'A master-planned residential community strategically located at Pyakasa along Airport Road near City Walk. High-yield residential living with FCDA C of O.',
      features: [
        'FCDA Certificate of Occupancy (C of O)',
        'City Walk, Airport Road Landmark',
        'Controlled Gated Community Entry',
        'Continuous Treated Water & Grid Electricity',
        'Eco-Friendly Greenery & Landscaped Boulevards',
        'Investment Friendly with Bulk Flat Options'
      ],
      units: [
        { sqm: '250 SQM', type: '4-Bedroom Terrace Duplex with BQ', price: '₦6M', priceNum: 6000000 },
        { sqm: '350 SQM', type: '4-Bedroom Semi Detached Duplex with BQ', price: '₦8.4M', priceNum: 8400000 },
        { sqm: '500 SQM', type: '5-Bedroom Fully Detached with BQ', price: '₦12M', priceNum: 12000000 },
        { sqm: '750 SQM', type: '6 Units 3-Bedroom Bulk of Flats', price: '₦18M', priceNum: 18000000 }
      ]
    },
    {
      id: 'hampstead-estate',
      title: 'HampStead Estate',
      estateName: 'HampStead Estate',
      location: 'Guzape 2, Beside Gilmor yard, Abuja',
      shortLoc: 'Guzape 2',
      titleDoc: 'FCDA R of O',
      startingPriceNum: 12000000,
      startingPrice: '₦12,000,000',
      image: 'properties images/hampstead estate .jpeg',
      description: 'A prestigious hilltop enclave in Guzape 2, beside Gilmor yard. Designed for discerning homeowners seeking architectural elegance and serenity with FCDA R of O.',
      features: [
        'FCDA Right of Occupancy (R of O)',
        'Beside Gilmor yard, Guzape 2 Prime Zone',
        'Armed Patrol Security & Smart Access Gate',
        'Asphalted Roads with Covered Storm Drainage',
        'Fiber-Optic Internet & Subterranean Power',
        'Panoramic Topography & Serene Ambience'
      ],
      units: [
        { sqm: '250 SQM', type: '4-Bedroom Terrace Duplex with Attached BQ', price: '₦12M', priceNum: 12000000 },
        { sqm: '350 SQM', type: '4-Bedroom Semi Detached Duplex with Attached BQ', price: '₦18M', priceNum: 18000000 },
        { sqm: '500 SQM', type: '5-Bedroom Fully Detached Duplex with Attached BQ', price: '₦25M', priceNum: 25000000 }
      ]
    },
    {
      id: 'everstead-katampe',
      title: 'Everstead Estate II',
      estateName: 'Everstead Estate II Katampe Extension',
      location: 'Katampe Extension, Behind Harmony Hills, Abuja',
      shortLoc: 'Katampe Extension',
      titleDoc: 'FCDA APPROVED',
      startingPriceNum: 20160000,
      startingPrice: '₦20.16M',
      image: 'estate promo price/katampe promo .jpeg',
      description: 'Exclusive elevated residential enclave in Katampe Extension behind Harmony Hills with FCDA Approval. Available with Year-End Promotional pricing.',
      features: [
        'FCDA Approved Title Documentation',
        'Behind Harmony Hills, Katampe Extension',
        'Year-End 10% Promotional Pricing',
        'Modern High-Elevation Architecture',
        'Fully Detached Duplexes & Block of Flats',
        'Secure Gated Residential Enclave'
      ],
      units: [
        { sqm: '180 SQM', type: '3-Bedroom Terrace Duplex with BQ', price: '₦20.16M (Promo)', priceNum: 20160000 },
        { sqm: '350 SQM', type: '4-Bedroom Fully Detached with BQ', price: '₦39.2M (Promo)', priceNum: 39200000 },
        { sqm: '400 SQM', type: '5-Bedroom Fully Detached with BQ', price: '₦44.8M (Promo)', priceNum: 44800000 },
        { sqm: '500 SQM', type: '6-Bedroom Fully Detached with BQ', price: '₦56M (Promo)', priceNum: 56000000 },
        { sqm: '750 SQM', type: '6 Units 3-Bedroom Block of Flats', price: '₦84M (Promo)', priceNum: 84000000 }
      ]
    }
  ];

  // Mobile Navigation Drawer Toggle
  const mobileToggle = document.getElementById('mobileToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerBackdrop = document.getElementById('drawerBackdrop');
  const drawerClose = document.getElementById('drawerClose');
  const drawerLinks = document.querySelectorAll('.drawer-link, .drawer-sublink');

  function openDrawer() {
    mobileDrawer.classList.add('active');
    drawerBackdrop.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    mobileDrawer.classList.remove('active');
    drawerBackdrop.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (mobileToggle) mobileToggle.addEventListener('click', openDrawer);
  if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
  if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeDrawer);

  drawerLinks.forEach(link => {
    link.addEventListener('click', closeDrawer);
  });

  // Active Navigation Highlight on Scroll
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let current = '';
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 120;
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });

    // Scroll to top button visibility
    const scrollTopBtn = document.getElementById('scrollTopBtn');
    if (scrollTopBtn) {
      if (scrollY > 500) {
        scrollTopBtn.classList.add('visible');
      } else {
        scrollTopBtn.classList.remove('visible');
      }
    }
  });

  // Scroll to top click
  const scrollTopBtn = document.getElementById('scrollTopBtn');
  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Property Filters
  const filterButtons = document.querySelectorAll('.filter-tab-btn');
  const propertyCards = document.querySelectorAll('.property-card');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterVal = btn.getAttribute('data-filter');

      propertyCards.forEach(card => {
        if (filterVal === 'all' || card.getAttribute('data-estate') === filterVal) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // Hero Quick Search Filter Form
  const quickSearchForm = document.getElementById('quickSearchForm');
  if (quickSearchForm) {
    quickSearchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const estateSelect = document.getElementById('searchEstate').value;
      
      if (estateSelect !== 'all') {
        const targetSection = document.getElementById(estateSelect);
        if (targetSection) {
          targetSection.scrollIntoView({ behavior: 'smooth' });
          return;
        }
      }

      // Otherwise scroll to properties section
      const propSec = document.getElementById('properties');
      if (propSec) {
        propSec.scrollIntoView({ behavior: 'smooth' });
        // Set filter tab if specific
        const tabBtn = document.querySelector(`.filter-tab-btn[data-filter="${estateSelect}"]`);
        if (tabBtn) tabBtn.click();
      }
    });
  }

  // Lightbox Modal Functionality for Flyers
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxDoc = document.getElementById('lightboxDoc');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxCloseFooter = document.getElementById('lightboxCloseFooter');
  const lightboxDownloadBtn = document.getElementById('lightboxDownloadBtn');
  const lightboxBookInspectionBtn = document.getElementById('lightboxBookInspectionBtn');

  function openLightbox(imageSrc, title, titleDoc) {
    if (!lightboxModal) return;
    lightboxImg.src = imageSrc;
    lightboxTitle.textContent = title;
    lightboxDoc.textContent = titleDoc;
    lightboxDownloadBtn.setAttribute('href', imageSrc);
    lightboxDownloadBtn.setAttribute('download', `${title}-Flyer.jpeg`);
    
    lightboxModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightboxModal) return;
    lightboxModal.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxCloseFooter) lightboxCloseFooter.addEventListener('click', closeLightbox);
  if (lightboxBookInspectionBtn) {
    lightboxBookInspectionBtn.addEventListener('click', () => {
      const currentTitle = lightboxTitle ? lightboxTitle.textContent : '';
      let estateId = 'dynamic-boulevard';
      if (currentTitle.toLowerCase().includes('elite')) {
        estateId = 'elite-city';
      } else if (currentTitle.toLowerCase().includes('hampstead')) {
        estateId = 'hampstead-estate';
      } else if (currentTitle.toLowerCase().includes('katampe') || currentTitle.toLowerCase().includes('everstead')) {
        estateId = 'everstead-katampe';
      }
      closeLightbox();
      openInspectionModal(estateId);
    });
  }
  if (lightboxModal) {
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) closeLightbox();
    });
  }

  // Keyboard accessibility: ESC closes modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (lightboxModal && lightboxModal.classList.contains('active')) {
        closeLightbox();
      }
      if (inspectionModal && inspectionModal.classList.contains('active')) {
        closeInspectionModal();
      }
    }
  });

  // Attach Lightbox triggers to all flyer buttons and image cards
  document.querySelectorAll('[data-action="view-flyer"]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const estateId = btn.getAttribute('data-estate');
      const estate = propertiesData.find(p => p.id === estateId);
      if (estate) {
        openLightbox(estate.image, estate.estateName, estate.titleDoc);
      }
    });
  });

  // Also attach click trigger to entire property cards and flyer boxes for seamless interaction
  document.querySelectorAll('.property-card, .estate-flyer-box').forEach(card => {
    card.addEventListener('click', (e) => {
      // Don't trigger flyer modal if clicking sub-actions like inspection or specs link
      if (e.target.closest('[data-action="book-inspection"]') || e.target.closest('a[href^="#"]')) {
        return;
      }
      const estateId = card.getAttribute('data-estate');
      const estate = propertiesData.find(p => p.id === estateId);
      if (estate) {
        openLightbox(estate.image, estate.estateName, estate.titleDoc);
      }
    });
  });

  // Attach Lightbox triggers to promo flyer buttons
  document.querySelectorAll('[data-action="view-promo"]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const src = btn.getAttribute('data-src');
      const title = btn.getAttribute('data-title') || 'Promotional Flyer';
      const doc = btn.getAttribute('data-doc') || 'Special Offer';
      if (src) {
        openLightbox(src, title, doc);
      }
    });
  });

  // Inspection Booking Modal
  const inspectionModal = document.getElementById('inspectionModal');
  const inspectionClose = document.getElementById('inspectionClose');
  const inspectionForm = document.getElementById('inspectionForm');
  const inspectionEstateSelect = document.getElementById('inspectionEstate');

  function openInspectionModal(estateId = 'dynamic-boulevard') {
    if (!inspectionModal) return;
    if (inspectionEstateSelect && estateId) {
      inspectionEstateSelect.value = estateId;
    }
    inspectionModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeInspectionModal() {
    if (!inspectionModal) return;
    inspectionModal.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (inspectionClose) inspectionClose.addEventListener('click', closeInspectionModal);
  if (inspectionModal) {
    inspectionModal.addEventListener('click', (e) => {
      if (e.target === inspectionModal) closeInspectionModal();
    });
  }

  document.querySelectorAll('[data-action="book-inspection"]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const estateId = btn.getAttribute('data-estate') || 'dynamic-boulevard';
      openInspectionModal(estateId);
    });
  });

  if (inspectionForm) {
    inspectionForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('inspName').value.trim();
      const phone = document.getElementById('inspPhone').value.trim();
      const estate = document.getElementById('inspectionEstate').value;
      const date = document.getElementById('inspDate').value;
      const time = document.getElementById('inspTime').value;

      const estateObj = propertiesData.find(p => p.id === estate);
      const estateName = estateObj ? estateObj.estateName : estate;

      const waMessage = encodeURIComponent(
        `Hello Cosnova Limited, my name is ${name}. I would like to book a site inspection for *${estateName}* on ${date} at ${time}. My phone/WhatsApp: ${phone}`
      );
      showToast(`Inspection request prepared for ${name} at ${estateName} on ${date} (${time}). Redirecting to WhatsApp…`);
      closeInspectionModal();
      inspectionForm.reset();
      setTimeout(() => {
        window.open(`https://wa.me/2348039830967?text=${waMessage}`, '_blank');
      }, 1200);
    });
  }

  // Interactive Payment Plan & Mortgage Calculator
  const calcEstateSelect = document.getElementById('calcEstate');
  const calcUnitSelect = document.getElementById('calcUnit');
  const calcDepositRange = document.getElementById('calcDepositRange');
  const calcDepositVal = document.getElementById('calcDepositVal');
  const calcTenureSelect = document.getElementById('calcTenure');

  const calcDisplayPrice = document.getElementById('calcDisplayPrice');
  const calcDisplayDeposit = document.getElementById('calcDisplayDeposit');
  const calcDisplayBalance = document.getElementById('calcDisplayBalance');
  const calcDisplayMonthly = document.getElementById('calcDisplayMonthly');
  const calcSelectedUnitName = document.getElementById('calcSelectedUnitName');

  function populateCalcUnits(estateId) {
    if (!calcUnitSelect) return;
    const estate = propertiesData.find(p => p.id === estateId) || propertiesData[0];
    calcUnitSelect.innerHTML = '';
    estate.units.forEach((u, idx) => {
      const opt = document.createElement('option');
      opt.value = u.priceNum;
      opt.dataset.sqm = u.sqm;
      opt.dataset.type = u.type;
      opt.textContent = `${u.sqm} - ${u.type} (${u.price})`;
      if (idx === 0) opt.selected = true;
      calcUnitSelect.appendChild(opt);
    });
    updateCalculator();
  }

  function updateCalculator() {
    if (!calcUnitSelect || !calcDisplayPrice) return;
    const selectedOption = calcUnitSelect.options[calcUnitSelect.selectedIndex];
    if (!selectedOption) return;

    const totalPrice = parseInt(selectedOption.value, 10);
    const depositPercent = Math.max(40, parseInt(calcDepositRange.value, 10));
    const tenureMonths = parseInt(calcTenureSelect.value, 10);

    const depositAmount = Math.round(totalPrice * (depositPercent / 100));
    const balanceAmount = totalPrice - depositAmount;
    const monthlyPayment = tenureMonths > 0 ? Math.round(balanceAmount / tenureMonths) : balanceAmount;

    calcDepositVal.textContent = `${depositPercent}%`;
    calcDisplayPrice.textContent = `₦${totalPrice.toLocaleString()}`;
    calcDisplayDeposit.textContent = `₦${depositAmount.toLocaleString()}`;
    calcDisplayBalance.textContent = `₦${balanceAmount.toLocaleString()}`;
    calcDisplayMonthly.textContent = `₦${monthlyPayment.toLocaleString()}`;
    calcSelectedUnitName.textContent = `${selectedOption.dataset.sqm} ${selectedOption.dataset.type}`;
  }

  if (calcEstateSelect) {
    calcEstateSelect.addEventListener('change', (e) => {
      populateCalcUnits(e.target.value);
    });
  }

  if (calcUnitSelect) {
    calcUnitSelect.addEventListener('change', updateCalculator);
  }

  if (calcDepositRange) {
    calcDepositRange.addEventListener('input', updateCalculator);
  }

  if (calcTenureSelect) {
    calcTenureSelect.addEventListener('change', updateCalculator);
  }

  // Lock In Payment Plan Button
  const lockPaymentPlanBtn = document.getElementById('lockPaymentPlanBtn');
  if (lockPaymentPlanBtn) {
    lockPaymentPlanBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const estateText = calcEstateSelect ? calcEstateSelect.options[calcEstateSelect.selectedIndex].text : '';
      const unitText = calcSelectedUnitName ? calcSelectedUnitName.textContent : '';
      const priceText = calcDisplayPrice ? calcDisplayPrice.textContent : '';
      const depositText = calcDisplayDeposit ? calcDisplayDeposit.textContent : '';
      const depositPct = calcDepositVal ? calcDepositVal.textContent : '40%';
      const balanceText = calcDisplayBalance ? calcDisplayBalance.textContent : '';
      const monthlyText = calcDisplayMonthly ? calcDisplayMonthly.textContent : '';
      const tenureText = calcTenureSelect ? calcTenureSelect.options[calcTenureSelect.selectedIndex].text : '';

      const waMsg = encodeURIComponent(
        `Hello Cosnova Limited, I would like to lock in an installment payment plan for:\n\n*Development:* ${estateText}\n*Unit:* ${unitText}\n*Total Price:* ${priceText}\n*Initial Deposit (${depositPct}):* ${depositText}\n*Remaining Balance:* ${balanceText}\n*Structure:* ${tenureText} (~${monthlyText}/month)\n\nPlease guide me on the reservation and documentation process.`
      );
      showToast(`Redirecting your payment plan simulation (${depositPct} deposit) to Cosnova Limited on WhatsApp...`);
      setTimeout(() => {
        window.open(`https://wa.me/2348039830967?text=${waMsg}`, '_blank');
      }, 1200);
    });
  }

  // Initialize calculator with first estate
  if (calcEstateSelect) {
    populateCalcUnits(calcEstateSelect.value);
  }

  // Main Contact Form Submission
  const mainContactForm = document.getElementById('mainContactForm');
  if (mainContactForm) {
    mainContactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('contactName').value.trim();
      const email = document.getElementById('contactEmail').value.trim();
      const phone = document.getElementById('contactPhone').value.trim();
      const subject = document.getElementById('contactSubject').value;
      const message = document.getElementById('contactMessage').value.trim();

      const waMessage = encodeURIComponent(
        `Hello Cosnova Limited,\n\nMy name is ${name}.\nEmail: ${email}\nPhone: ${phone}\nInterested in: ${subject}\n\n${message}`
      );
      showToast(`Thank you, ${name}! Redirecting your inquiry to Cosnova Limited on WhatsApp…`);
      mainContactForm.reset();
      setTimeout(() => {
        window.open(`https://wa.me/2348039830967?text=${waMessage}`, '_blank');
      }, 1200);
    });
  }

  // ==========================================================================
  // AMENITIES AUTO-PLAYING SLIDESHOW CONTROLLER (Continuous Smooth Zoom)
  // ==========================================================================
  const slideshowContainer = document.getElementById('amenitiesSlideshow');
  if (slideshowContainer) {
    const slides = slideshowContainer.querySelectorAll('.amenity-slide');
    const dots = slideshowContainer.querySelectorAll('.indicator-dot');
    const prevBtn = document.getElementById('slidePrevBtn');
    const nextBtn = document.getElementById('slideNextBtn');
    const expandBtn = document.getElementById('slideshowExpandBtn');

    let currentSlide = 0;
    const totalSlides = slides.length;
    let slideInterval = null;
    const slideDuration = 4500; // 4.5 seconds per slide transition

    function goToSlide(index) {
      slides[currentSlide].classList.remove('active');
      if (dots[currentSlide]) dots[currentSlide].classList.remove('active');

      currentSlide = (index + totalSlides) % totalSlides;

      slides[currentSlide].classList.add('active');
      if (dots[currentSlide]) dots[currentSlide].classList.add('active');
    }

    function nextSlide() {
      goToSlide(currentSlide + 1);
    }

    function prevSlide() {
      goToSlide(currentSlide - 1);
    }

    function startAutoPlay() {
      if (!slideInterval) {
        slideInterval = setInterval(nextSlide, slideDuration);
      }
    }

    function stopAutoPlay() {
      if (slideInterval) {
        clearInterval(slideInterval);
        slideInterval = null;
      }
    }

    // Controls
    if (nextBtn) {
      nextBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        nextSlide();
        stopAutoPlay();
        startAutoPlay();
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        prevSlide();
        stopAutoPlay();
        startAutoPlay();
      });
    }

    dots.forEach((dot, idx) => {
      dot.addEventListener('click', (e) => {
        e.stopPropagation();
        goToSlide(idx);
        stopAutoPlay();
        startAutoPlay();
      });
    });

    // Pause on user hover
    slideshowContainer.addEventListener('mouseenter', stopAutoPlay);
    slideshowContainer.addEventListener('mouseleave', startAutoPlay);

    // Expand current slide in high-resolution Lightbox
    if (expandBtn) {
      expandBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const activeSlide = slides[currentSlide];
        const src = activeSlide.getAttribute('data-src') || activeSlide.querySelector('img').src;
        const title = activeSlide.getAttribute('data-title') || 'Estate Amenity Showcase';
        const sub = activeSlide.getAttribute('data-sub') || 'Cosnova Limited Architecture';
        openLightbox(src, title, sub);
      });
    }

    // Start auto-play
    startAutoPlay();
  }

  // Toast Notification System
  function showToast(message) {
    let toastContainer = document.getElementById('toastContainer');
    if (!toastContainer) {
      toastContainer = document.createElement('div');
      toastContainer.id = 'toastContainer';
      toastContainer.className = 'toast-container';
      document.body.appendChild(toastContainer);
    }

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C5A059" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
        <polyline points="22 4 12 14.01 9 11.01"></polyline>
      </svg>
      <span>${message}</span>
    `;

    toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(100%)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 4500);
  }

  // Keyboard accessibility: ESC key closes modals
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeLightbox();
      closeInspectionModal();
      closeDrawer();
    }
  });
});
