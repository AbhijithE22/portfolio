  tailwind.config = {
            theme: {
                extend: {
                    fontFamily: {
                        sans: ['Inter', 'sans-serif'],
                        serif: ['DM Serif Display', 'serif'],
                    },
                    colors: {
                        midnight: '#030508',
                        glass: 'rgba(255, 255, 255, 0.02)',
                        accent: '#6366f1',
                        borderGlass: 'rgba(255, 255, 255, 0.08)',
                    },
                    animation: {
                        'pulse-slow': 'pulse 8s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                    }
                }
            }
        }
 // Use requestAnimationFrame for smoother page switching
        function showPage(pageId) {
            const sections = document.querySelectorAll('.page-section');
            const links = document.querySelectorAll('.nav-link');
            const target = document.getElementById(pageId);
            
            if (!target || target.classList.contains('active')) return;

            // Update UI Links immediately for perceived speed
            links.forEach(l => {
                if(l.getAttribute('data-page') === pageId) l.classList.add('active');
                else l.classList.remove('active');
            });

            // Smooth transition with simple opacity fade
            sections.forEach(s => {
                if(s.classList.contains('active')) {
                    s.style.opacity = '0';
                    s.style.transform = 'translateY(10px)';
                    setTimeout(() => {
                        s.classList.remove('active');
                        requestAnimationFrame(() => {
                            target.classList.add('active');
                            requestAnimationFrame(() => {
                                target.style.opacity = '1';
                                target.style.transform = 'translateY(0)';
                            });
                        });
                    }, 250);
                }
            });

            // Fallback for direct load or quick clicks
            if(!document.querySelector('.page-section.active')) {
                target.classList.add('active');
            }

            // Performance: scroll to top without heavy layout re-calc
            window.scrollTo({ top: 0, behavior: 'instant' });
        }

        // // Contact Form Handling with Feedback
        // const contactForm = document.getElementById('contactForm');
        // const successMsg = document.getElementById('formSuccess');

        // contactForm.addEventListener('submit', (e) => {
        //     e.preventDefault();
        //     const btn = contactForm.querySelector('button');
        //     const originalText = btn.innerHTML;
            
        //     btn.innerHTML = '<span class="inline-block animate-pulse">ENCRYPTING...</span>';
        //     btn.disabled = true;

        //     // Simulate network latency for UX
        //     setTimeout(() => {
        //         contactForm.classList.add('hidden');
        //         successMsg.classList.remove('hidden');
        //     }, 1200);
        // });

        function resetForm() {
            contactForm.reset();
            contactForm.classList.remove('hidden');
            successMsg.classList.add('hidden');
            const btn = contactForm.querySelector('button');
            btn.innerHTML = 'Initiate Transmission';
            btn.disabled = false;
        }

        // Initial Load
        window.addEventListener('load', () => {
            // Check for hash in URL or default to home
            const hash = window.location.hash.substring(1);
            showPage(hash || 'home');
        });

   
    // emailjs

//     (function () {
//         emailjs.init("EtCHUlou0pAGFd-Yb");
//     })();

//     const form = document.getElementById("contactForm");
//     const successBox = document.getElementById("formSuccess");

//     form.addEventListener("submit", function (e) {
//         e.preventDefault();

//     emailjs.send(
//         "service_8lt63ws",
//         "template_opcytfn",
//         {
//             name: document.getElementById("name").value,
//             email: document.getElementById("email").value,
//             message: document.getElementById("message").value,
//         }
//     )
//     .then(() => {
//         form.classList.add("hidden");
//         successBox.classList.remove("hidden");
//     })
//     .catch((error) => {
//         alert("Failed to send message. Please try again.");
//         console.error(error);
//     });
// });

// function resetForm() {
//     form.reset();
//     successBox.classList.add("hidden");
//     form.classList.remove("hidden");
// }








(function () {
    emailjs.init("EtCHUlou0pAGFd-Yb");
})();

const form = document.getElementById("contactForm");
const successBox = document.getElementById("formSuccess");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const btn = form.querySelector("button");
    btn.innerHTML = '<span class="inline-block animate-pulse">SENDING...</span>';
    btn.disabled = true;

    emailjs.send(
        "service_8lt63ws",
        "template_opcytfn",
        {
            name: document.getElementById("name").value,
            email: document.getElementById("email").value,
            message: document.getElementById("message").value,
        }
    )
    .then(() => {
        form.classList.add("hidden");
        successBox.classList.remove("hidden");
        btn.innerHTML = "Send Message";
        btn.disabled = false;
    })
    .catch((error) => {
        alert("Failed to send message. Please try again.");
        console.error(error);
        btn.innerHTML = "Send Message";
        btn.disabled = false;
    });
});

function resetForm() {
    form.reset();
    successBox.classList.add("hidden");
    form.classList.remove("hidden");
}


