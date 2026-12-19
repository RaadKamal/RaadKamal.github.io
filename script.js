

    document.getElementById('menu-btn').addEventListener('click', function() {

        this.classList.toggle('active');

        const mobileMenu = document.getElementById('mobile-menu');

        mobileMenu.classList.toggle('hidden');

    });



    // Close mobile menu when clicking on a link

    document.querySelectorAll('#mobile-menu a').forEach(link => {

        link.addEventListener('click', () => {

            document.getElementById('mobile-menu').classList.add('hidden');

            document.getElementById('menu-btn').classList.remove('active');

        });

    });


    document.addEventListener('DOMContentLoaded', () => {

            const typewriterElement = document.getElementById('myTypewriterText');

            const textContent = typewriterElement.textContent;

            const numberOfCharacters = textContent.length;



            // Set the CSS variable

            typewriterElement.style.setProperty('--characters', numberOfCharacters);



            // You might want to adjust the animation duration based on character count

            // For instance, 0.15s per character:

            // typewriterElement.style.animationDuration = `${numberOfCharacters * 0.15}s`;

            // If you do this, remove the 3.5s from the CSS

        });

   (() => {
  if (!window.matchMedia || !window.matchMedia("(pointer: fine)").matches) return;

  const CONFIG = {
    moteCount: 44,
    spreadRadius: 72,
    arrowScale: 1
  };

  document.documentElement.classList.add("sd-active");

  const canvas = document.getElementById("sd-canvas");
  const ctx = canvas.getContext("2d", { alpha: true });
  const pointerEl = document.getElementById("sd-pointer");
  const arrowSvg = document.getElementById("sd-arrow-svg");

  arrowSvg.style.width = `${24 * CONFIG.arrowScale}px`;
  arrowSvg.style.height = `${24 * CONFIG.arrowScale}px`;

  let w = 0;
  let h = 0;
  let dpr = 1;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener("resize", resize);

  const mouse = {
    x: w * 0.5,
    y: h * 0.5,
    vx: 0,
    vy: 0,
    visible: false
  };

  const cloud = {
    x: mouse.x,
    y: mouse.y
  };

  const motes = [];
  const bursts = [];

  function spawnMote(initial = false) {
    const angle = Math.random() * Math.PI * 2;
    const dist = Math.pow(Math.random(), 0.55) * CONFIG.spreadRadius;
    const radius = 0.7 + Math.pow(Math.random(), 2.2) * 2.1;
    const isBlueTinted = Math.random() < 0.24;

    return {
      ox: Math.cos(angle) * dist,
      oy: Math.sin(angle) * dist,
      vx: (Math.random() - 0.5) * 0.28,
      vy: -0.06 - Math.random() * 0.24,
      radius,
      phase: Math.random() * Math.PI * 2,
      twinkleSpeed: 0.018 + Math.random() * 0.032,
      driftPhase: Math.random() * Math.PI * 2,
      driftSpeed: 0.008 + Math.random() * 0.016,
      alpha: initial ? 0.35 + Math.random() * 0.65 : 0,
      maxAlpha: 0.35 + Math.random() * 0.65,
      tint: isBlueTinted ? "205, 228, 255" : "255, 255, 255",
      lag: 0.045 + Math.random() * 0.085,
      x: mouse.x + Math.cos(angle) * dist,
      y: mouse.y + Math.sin(angle) * dist
    };
  }

  for (let i = 0; i < CONFIG.moteCount; i++) {
    motes.push(spawnMote(true));
  }

  function updateInteractiveState(target) {
    if (!target || !(target instanceof Element)) {
      pointerEl.classList.remove("hovering", "text-mode");
      return;
    }

    const isText = Boolean(
      target.closest(
        'input:not([type="button"]):not([type="submit"]):not([type="reset"]):not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="color"]), textarea, [contenteditable="true"]'
      )
    );

    if (isText) {
      pointerEl.classList.add("text-mode");
      pointerEl.classList.remove("hovering");
      return;
    }

    pointerEl.classList.remove("text-mode");

    const isInteractive = Boolean(
      target.closest('a, button, [role="button"], select, label, summary, [data-cursor="hover"]')
    );

    pointerEl.classList.toggle("hovering", isInteractive);
  }

  window.addEventListener("pointermove", (e) => {
    mouse.vx = e.clientX - mouse.x;
    mouse.vy = e.clientY - mouse.y;
    mouse.x = e.clientX;
    mouse.y = e.clientY;

    pointerEl.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0)`;

    if (!mouse.visible) {
      mouse.visible = true;
      cloud.x = mouse.x;
      cloud.y = mouse.y;
      motes.forEach((m) => {
        m.x = mouse.x + m.ox;
        m.y = mouse.y + m.oy;
      });
      pointerEl.classList.add("visible");
    }

    updateInteractiveState(e.target);
  }, { passive: true });

  window.addEventListener("pointerdown", (e) => {
    pointerEl.classList.add("pressed");

    for (const m of motes) {
      const dx = m.x - e.clientX;
      const dy = m.y - e.clientY;
      const d = Math.hypot(dx, dy) || 1;
      const push = Math.max(0, (100 - d) / 100) * 6.5;
      m.vx += (dx / d) * push;
      m.vy += (dy / d) * push;
    }

    for (let i = 0; i < 8; i++) {
      const angle = (Math.PI * 2 * i) / 8 + (Math.random() - 0.5) * 0.4;
      const speed = 1.4 + Math.random() * 2.2;
      bursts.push({
        x: e.clientX + 6,
        y: e.clientY + 6,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        radius: 0.9 + Math.random() * 1.4,
        alpha: 0.95
      });
    }
  }, { passive: true });

  window.addEventListener("pointerup", () => {
    pointerEl.classList.remove("pressed");
  }, { passive: true });

  document.addEventListener("mouseleave", () => {
    mouse.visible = false;
    pointerEl.classList.remove("visible");
  });

  document.addEventListener("mouseenter", () => {
    mouse.visible = true;
    pointerEl.classList.add("visible");
  });

  function render() {
    ctx.clearRect(0, 0, w, h);

    if (mouse.visible) {
      cloud.x += (mouse.x + 8 - cloud.x) * 0.14;
      cloud.y += (mouse.y + 8 - cloud.y) * 0.14;

      for (const m of motes) {
        m.phase += m.twinkleSpeed;
        m.driftPhase += m.driftSpeed;

        m.ox += m.vx + Math.cos(m.driftPhase) * 0.12;
        m.oy += m.vy + Math.sin(m.driftPhase * 0.9) * 0.12;
        m.vx *= 0.92;
        m.vy *= 0.92;

        const distFromOrigin = Math.hypot(m.ox, m.oy);
        if (distFromOrigin > CONFIG.spreadRadius * 1.25) {
          m.ox *= 0.94;
          m.oy *= 0.94;
        }

        const targetX = cloud.x + m.ox;
        const targetY = cloud.y + m.oy;
        m.x += (targetX - m.x) * m.lag;
        m.y += (targetY - m.y) * m.lag;

        if (m.alpha < m.maxAlpha) {
          m.alpha = Math.min(m.maxAlpha, m.alpha + 0.02);
        }

        const twinkle = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(m.phase));
        const a = m.alpha * twinkle;

        if (m.radius > 1.55) {
          const glow = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.radius * 3.4);
          glow.addColorStop(0, `rgba(${m.tint}, ${a * 0.55})`);
          glow.addColorStop(1, `rgba(${m.tint}, 0)`);
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(m.x, m.y, m.radius * 3.4, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = `rgba(${m.tint}, ${a})`;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    for (let i = bursts.length - 1; i >= 0; i--) {
      const b = bursts[i];
      b.x += b.vx;
      b.y += b.vy;
      b.vx *= 0.93;
      b.vy *= 0.93;
      b.alpha -= 0.032;

      if (b.alpha <= 0) {
        bursts.splice(i, 1);
        continue;
      }

      ctx.fillStyle = `rgba(255, 255, 255, ${b.alpha})`;
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
      ctx.fill();
    }

    requestAnimationFrame(render);
  }

  requestAnimationFrame(render);
})();




    // Highlight active navigation link

    const sections = document.querySelectorAll('section');

    const navLinks = document.querySelectorAll('.nav-link');



    window.addEventListener('scroll', () => {

        let current = '';



        sections.forEach(section => {

            const sectionTop = section.offsetTop;

            const sectionHeight = section.clientHeight;



            if (window.pageYOffset >= (sectionTop - 100)) {

                current = section.getAttribute('id');

            }

        });



        navLinks.forEach(link => {

            link.classList.remove('active');

            if (link.getAttribute('href') === `#${current}`) {

                link.classList.add('active');

            }

        });

    });



    // Animate skill bars on scroll

  /*  const skillBars = document.querySelectorAll('.skill-bar');



    const animateSkillBars = () => {

        skillBars.forEach(bar => {

            const width = bar.style.width;

            bar.style.width = '0';

            setTimeout(() => {

                bar.style.width = width;

            }, 100);

        });

    };



    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                animateSkillBars();

                observer.unobserve(entry.target);

            }

        });

    }, { threshold: 0.1 });



    document.querySelectorAll('#skills').forEach(section => {

        observer.observe(section);

    });
*/
    document.addEventListener('DOMContentLoaded', function() {

        const sendMessageButton = document.getElementById('sendMessageButton');



        sendMessageButton.addEventListener('click', function() {

            const recipient = 'mostafaraadkamal9@gmail.com';

            const subject = encodeURIComponent('Inquiry for an Interview');

            const body = encodeURIComponent('Hello, I am contacting you...');

            const mailtoLink = `mailto:${recipient}?subject=${subject}&body=${body}`;



// Create a temporary <a> element

            const tempLink = document.createElement('a');

            tempLink.href = mailtoLink;

            tempLink.style.display = 'none'; // Hide it from the user

            document.body.appendChild(tempLink);



// Programmatically click the link

            tempLink.click();



// Remove the temporary link

            document.body.removeChild(tempLink);

        });

    });







    document.addEventListener('DOMContentLoaded', () => {

        const iconContainer = document.querySelector('.icon-container-js');

        const icons = document.querySelectorAll('.icon-container-js .icon-item-js');

        const staggerDelay = 600;



        const observer = new IntersectionObserver((entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

// The icon container is now in the viewport

                    icons.forEach((icon, index) => {

                        setTimeout(() => {

                            icon.classList.add('visible');

                        }, index * staggerDelay);

                    });



// REMOVED: observer.unobserve(iconContainer);

                } else {

// The icon container is no longer in the viewport

// Optionally, you might want to reset the state of the icons here

                    icons.forEach(icon => {

                        icon.classList.remove('visible');

                    });

                }

            });

        }, {

            threshold: 0.1 // Trigger when at least 10% of the container is visible

        });



// Start observing the icon container

        if (iconContainer) {

            observer.observe(iconContainer);

        }

    });



    ScrollReveal({

        reset: true,

        distance: '60px',

        duration: 1000,

        easing: 'ease-in-out',

        mobile: true

    });



    // Custom reveal configurations

    ScrollReveal().reveal('.reveal-top', {

        origin: 'top',

        distance: '40px',

        duration: 1200,

        delay: 200

    });



    ScrollReveal().reveal('.reveal-left', {

        origin: 'left',

        distance: '80px',

        duration: 1200,

        delay: 300

    });



    ScrollReveal().reveal('.reveal-right', {

        origin: 'right',

        distance: '80px',

        duration: 1200,

        delay: 300

    });



    ScrollReveal().reveal('.reveal-bottom', {

        origin: 'bottom',

        distance: '40px',

        duration: 1200,

        delay: 400

    });



    // Special configuration for skills section

    /*ScrollReveal().reveal('#skills .skill-bar', {

        origin: 'left',

        distance: '50px',

        duration: 1800,

        delay: (el, i) => 500 + (i * 200),

        interval: 200,

        cleanup: true,

        easing: 'cubic-bezier(0.5, 0, 0, 1)'

    });



    ScrollReveal().reveal('#skills .glass-accent', {

        origin: 'bottom',

        distance: '30px',

        duration: 1200,

        delay: (el, i) => 800 + (i * 100),

        interval: 100,

        cleanup: true

    });*/



    // You can also override default settings for specific elements using data attributes

    // like 'data-sr-delay' and 'data-sr-duration' in the HTML.

    const pdfToggleButton = document.getElementById('pdfToggleButton');

    const pdfWrapper = document.getElementById('pdfWrapper');

    const pdfViewer = document.querySelector('.pdf-viewer'); // Get the iframe/embed element



    let isPdfVisible = false; // Track the state of the PDF



    // Set initial height for collapsed state (if you want a small preview)

    // If you want it completely hidden, set height: 0 in CSS and remove this.

    // pdfWrapper.style.height = '50px'; // Example: show a 50px high preview



    pdfToggleButton.addEventListener('click', () => {

        if (isPdfVisible) {

// Collapse the PDF

            pdfWrapper.classList.add('collapsed');

            pdfWrapper.style.height = '0'; // Explicitly set height to 0 for collapsing

            pdfToggleButton.textContent = 'Expand PDF';

        } else {

// Expand the PDF

            pdfWrapper.classList.remove('collapsed');

// Set the height back to its expanded height (or auto, but fixed height is often smoother for transitions)

            pdfWrapper.style.height = '70vh' ; // Use default viewer height or 800px

            pdfToggleButton.textContent = 'Collapse';

        }

        isPdfVisible = !isPdfVisible; // Toggle the state

    });



// Initialize ScrollReveal with default config

ScrollReveal({

    reset: false,

    distance: '60px',

    duration: 400,

    delay: 1200,

    easing: 'ease-in-out',

    mobile: true

});



// Configure certificate reveal with slower staggered delays

ScrollReveal().reveal('.certificate', {

    origin: 'left',

    distance: '100px',

    duration: 1800, // Longer animation duration

    delay: (el, i) => 2100 + (i * 400),
    interval: 1500,

    easing: 'ease-in-out',


 

});

// Wait for the entire window (images, styles, etc.) to fully load
window.addEventListener('load', () => {
  const loader = document.getElementById("loader-wrapper");

  // Step 1: Start fading out the loader
  loader.style.opacity = "0";

  // Step 2: Wait 600ms for the CSS fade transition to finish, then remove the loader completely
  setTimeout(() => {
    loader.style.display = "none";
  }, 600); 
});

document.addEventListener('DOMContentLoaded', () => {
    const scrollTopBtn = document.getElementById('scrollTopBtn');

    if (scrollTopBtn) {
        scrollTopBtn.addEventListener('click', (e) => {
            // Prevent the default anchor link jump
            e.preventDefault();

            // Smooth scroll to the absolute top of the window
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});


