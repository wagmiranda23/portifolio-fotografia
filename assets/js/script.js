// DOM Elements
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const navbar = document.querySelector('.navbar');
const navLinks = document.querySelectorAll('.nav-link');

// Mobile Navigation Toggle
navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    });
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Portfolio Filter Functionality
const filterButtons = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');
        
        const filterValue = button.getAttribute('data-filter');
        
        portfolioItems.forEach(item => {
            if (filterValue === 'all') {
                item.style.display = 'block';
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'scale(1)';
                }, 100);
            } else {
                if (item.classList.contains(filterValue)) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 100);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            }
        });
    });
});

// Modal Functionality
const modal = document.getElementById('imageModal');
const modalBody = document.getElementById('modalBody');

// Modal data for different portfolio items
const modalData = {
    modal1: {
        title: 'Retrato Profissional',
        description: 'Sessão de retratos corporativos realizados em estúdio com iluminação profissional. Foco na expressão natural e elegância do cliente.',
        details: 'Equipamento: Canon EOS R5, Lente 85mm f/1.4<br>Iluminação: Softbox e reflector<br>Pós-produção: Adobe Lightroom e Photoshop'
    },
    modal2: {
        title: 'Casamento Elegante',
        description: 'Cobertura completa de cerimônia e recepção, capturando momentos únicos e emocionantes do casal e convidados.',
        details: 'Duração: 8 horas<br>Local: Igreja e salão de festas<br>Estilo: Fotojornalismo e retratos posados'
    },
    modal3: {
        title: 'Pôr do Sol',
        description: 'Fotografia de paisagem capturada durante o golden hour, destacando as cores vibrantes do céu e a silhueta das montanhas.',
        details: 'Localização: Serra da Mantiqueira<br>Horário: 18:30<br>Técnica: HDR para maior dinâmica'
    },
    modal4: {
        title: 'Ensaio Família',
        description: 'Sessão familiar em ambiente natural, focando na conexão e momentos espontâneos entre os membros da família.',
        details: 'Duração: 2 horas<br>Local: Parque urbano<br>Estilo: Lifestyle e posed portraits'
    },
    modal5: {
        title: 'Evento Corporativo',
        description: 'Cobertura profissional de evento empresarial, documentando apresentações, networking e momentos importantes.',
        details: 'Tipo: Conferência anual<br>Participantes: 200 pessoas<br>Foco: Palestrantes e interações'
    },
    modal6: {
        title: 'Montanhas',
        description: 'Paisagem montanhosa capturada durante uma expedição fotográfica, mostrando a grandiosidade da natureza.',
        details: 'Altitude: 1800m<br>Condições: Neblina matinal<br>Equipamento: Drone e câmera DSLR'
    }
};

// Open modal function
function openModal(modalId) {
    const data = modalData[modalId];
    if (data) {
        modalBody.innerHTML = `
            <h2>${data.title}</h2>
            <div class="placeholder-image" style="height: 300px; margin: 20px 0;">
                <i class="fas fa-image"></i>
                <p>Imagem em alta resolução aqui</p>
            </div>
            <p style="margin-bottom: 15px; line-height: 1.6;">${data.description}</p>
            <div style="background: #f8f9fa; padding: 15px; border-radius: 8px;">
                <strong>Detalhes Técnicos:</strong><br>
                ${data.details}
            </div>
        `;
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

// Close modal function
function closeModal() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.style.display === 'block') {
        closeModal();
    }
});

// Contact Form Handling
const contactForm = document.querySelector('.contact-form');
contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(this);
    const name = formData.get('name');
    const email = formData.get('email');
    const subject = formData.get('subject');
    const message = formData.get('message');
    
    // Simple validation
    if (!name || !email || !subject || !message) {
        alert('Por favor, preencha todos os campos.');
        return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Por favor, insira um email válido.');
        return;
    }
    
    // Simulate form submission (replace with actual backend integration)
    const submitButton = this.querySelector('.btn-primary');
    const originalText = submitButton.textContent;
    
    submitButton.textContent = 'Enviando...';
    submitButton.disabled = true;
    
    setTimeout(() => {
        alert('Mensagem enviada com sucesso! Retornarei em breve.');
        this.reset();
        submitButton.textContent = originalText;
        submitButton.disabled = false;
    }, 2000);
});

// Scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Add animation classes and observe elements
document.addEventListener('DOMContentLoaded', () => {
    // Animate section headers
    document.querySelectorAll('.section-header').forEach(header => {
        header.classList.add('fade-in');
        observer.observe(header);
    });
    
    // Animate portfolio items
    document.querySelectorAll('.portfolio-item').forEach((item, index) => {
        item.classList.add('fade-in');
        item.style.transitionDelay = `${index * 0.1}s`;
        observer.observe(item);
    });
    
    // Animate about content
    const aboutText = document.querySelector('.about-text');
    const aboutImage = document.querySelector('.about-image');
    
    if (aboutText) {
        aboutText.classList.add('slide-in-left');
        observer.observe(aboutText);
    }
    
    if (aboutImage) {
        aboutImage.classList.add('slide-in-right');
        observer.observe(aboutImage);
    }
    
    // Animate contact items
    document.querySelectorAll('.contact-item').forEach((item, index) => {
        item.classList.add('fade-in');
        item.style.transitionDelay = `${index * 0.2}s`;
        observer.observe(item);
    });
    
    // Animate contact form
    const contactFormEl = document.querySelector('.contact-form');
    if (contactFormEl) {
        contactFormEl.classList.add('slide-in-right');
        observer.observe(contactFormEl);
    }
});

// Typing effect for hero title
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Initialize typing effect when page loads
window.addEventListener('load', () => {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        typeWriter(heroTitle, originalText, 80);
    }
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    const heroContent = document.querySelector('.hero-content');
    
    if (hero && heroContent) {
        const rate = scrolled * -0.5;
        heroContent.style.transform = `translateY(${rate}px)`;
    }
});

// Add loading animation
document.addEventListener('DOMContentLoaded', () => {
    // Create loading overlay
    const loadingOverlay = document.createElement('div');
    loadingOverlay.id = 'loading-overlay';
    loadingOverlay.innerHTML = `
        <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100vh; background: white; position: fixed; top: 0; left: 0; width: 100%; z-index: 9999;">
            <div style="width: 50px; height: 50px; border: 5px solid #f3f3f3; border-top: 5px solid #007bff; border-radius: 50%; animation: spin 1s linear infinite;"></div>
            <p style="margin-top: 20px; font-size: 1.2rem; color: #333;">Carregando Portfólio...</p>
        </div>
        <style>
            @keyframes spin {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
            }
        </style>
    `;
    
    document.body.appendChild(loadingOverlay);
    
    // Remove loading overlay after page loads
    window.addEventListener('load', () => {
        setTimeout(() => {
            loadingOverlay.style.opacity = '0';
            setTimeout(() => {
                loadingOverlay.remove();
            }, 500);
        }, 1000);
    });
});

// Add active nav link highlighting based on scroll position
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollY >= sectionTop - 200) {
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

// Image lazy loading simulation
function lazyLoadImages() {
    const images = document.querySelectorAll('.placeholder-image');
    
    images.forEach(img => {
        img.addEventListener('mouseenter', () => {
            if (!img.classList.contains('loaded')) {
                img.style.background = '#e3f2fd';
                img.classList.add('loaded');
            }
        });
    });
}

// Initialize lazy loading
document.addEventListener('DOMContentLoaded', lazyLoadImages);