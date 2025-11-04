// ============================================
// Navbar Scroll Effect
// ============================================
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// ============================================
// Mobile Menu Toggle
// ============================================
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    
    // Cambiar ícono del botón
    const icon = menuToggle.querySelector('i');
    if (navMenu.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// Cerrar menú al hacer clic en un enlace
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const icon = menuToggle.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    });
});

// ============================================
// Smooth Scroll para Enlaces Ancla
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
// Scroll Animations (Fade In)
// ============================================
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

// Observar todos los elementos con clase fade-in
document.addEventListener('DOMContentLoaded', () => {
    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(el => observer.observe(el));
});

// ============================================
// Back to Top Button
// ============================================
const backToTopButton = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTopButton.classList.add('visible');
    } else {
        backToTopButton.classList.remove('visible');
    }
});

backToTopButton.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ============================================
// Form Validation and Submission
// ============================================
const inscriptionForm = document.getElementById('inscriptionForm');
const successMessage = document.getElementById('successMessage');

// Función para validar email
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Función para validar teléfono (colombiano)
function validatePhone(phone) {
    const re = /^[0-9]{7,10}$/;
    return re.test(phone.replace(/\s/g, ''));
}

// Función para validar documento (solo números)
function validateDocument(document) {
    const re = /^[0-9]{7,12}$/;
    return re.test(document.replace(/\s/g, ''));
}

// Función para mostrar error
function showError(input, message) {
    input.classList.add('error');
    const errorSpan = input.parentElement.querySelector('.error-message');
    if (errorSpan) {
        errorSpan.textContent = message;
    }
}

// Función para limpiar error
function clearError(input) {
    input.classList.remove('error');
    const errorSpan = input.parentElement.querySelector('.error-message');
    if (errorSpan) {
        errorSpan.textContent = '';
    }
}

// Validación en tiempo real
const formInputs = inscriptionForm.querySelectorAll('input, select');
formInputs.forEach(input => {
    // Validación al perder el foco
    input.addEventListener('blur', () => {
        validateField(input);
    });

    // Limpiar error al empezar a escribir
    input.addEventListener('input', () => {
        if (input.classList.contains('error')) {
            clearError(input);
        }
    });
});

// Función para validar cada campo
function validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    let errorMessage = '';

    // Validar campo requerido
    if (field.hasAttribute('required') && !value) {
        isValid = false;
        errorMessage = 'Este campo es obligatorio';
    }

    // Validaciones específicas por tipo de campo
    if (value && field.type === 'email') {
        if (!validateEmail(value)) {
            isValid = false;
            errorMessage = 'Ingresa un email válido';
        }
    }

    if (value && field.id === 'telefono') {
        if (!validatePhone(value)) {
            isValid = false;
            errorMessage = 'Ingresa un teléfono válido (7-10 dígitos)';
        }
    }

    if (value && field.id === 'documento') {
        if (!validateDocument(value)) {
            isValid = false;
            errorMessage = 'Ingresa un documento válido (7-12 dígitos)';
        }
    }

    if (value && field.id === 'nombre') {
        if (value.length < 3) {
            isValid = false;
            errorMessage = 'El nombre debe tener al menos 3 caracteres';
        }
    }

    if (value && field.id === 'ciudad') {
        if (value.length < 2) {
            isValid = false;
            errorMessage = 'Ingresa una ciudad válida';
        }
    }

    // Validar checkbox de términos
    if (field.id === 'terminos' && field.type === 'checkbox') {
        if (!field.checked) {
            isValid = false;
            errorMessage = 'Debes aceptar los términos y condiciones';
        }
    }

    if (!isValid) {
        showError(field, errorMessage);
    } else {
        clearError(field);
    }

    return isValid;
}

// Manejar envío del formulario
inscriptionForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Validar todos los campos
    let isFormValid = true;
    formInputs.forEach(input => {
        if (!validateField(input)) {
            isFormValid = false;
        }
    });

    // Validar checkbox de términos
    const terminosCheckbox = document.getElementById('terminos');
    if (!validateField(terminosCheckbox)) {
        isFormValid = false;
    }

    // Si el formulario es válido, mostrar mensaje de éxito
    if (isFormValid) {
        // Ocultar formulario
        inscriptionForm.style.display = 'none';
        
        // Mostrar mensaje de éxito
        successMessage.classList.remove('hidden');
        
        // Scroll suave al mensaje
        successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });

        // Opcional: Resetear formulario después de unos segundos
        // setTimeout(() => {
        //     inscriptionForm.reset();
        //     inscriptionForm.style.display = 'block';
        //     successMessage.classList.add('hidden');
        // }, 5000);
    } else {
        // Scroll al primer campo con error
        const firstError = inscriptionForm.querySelector('.error');
        if (firstError) {
            firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
            firstError.focus();
        }
    }
});

// ============================================
// Mostrar Información del Bootcamp (Modal/Dialog)
// ============================================
function showBootcampInfo(bootcampType) {
    const bootcampInfo = {
        programacion: {
            title: 'Bootcamp de Programación',
            description: 'Aprende a desarrollar aplicaciones web y móviles usando las tecnologías más demandadas del mercado. Incluye HTML, CSS, JavaScript, React, Node.js y bases de datos.',
            skills: ['JavaScript', 'React', 'Node.js', 'Bases de datos', 'Git', 'APIs REST']
        },
        ia: {
            title: 'Bootcamp de Inteligencia Artificial',
            description: 'Domina los fundamentos de machine learning, deep learning y las aplicaciones prácticas de la IA. Trabaja con Python, TensorFlow, y modelos de lenguaje.',
            skills: ['Python', 'Machine Learning', 'Deep Learning', 'TensorFlow', 'NLP', 'Computer Vision']
        },
        datos: {
            title: 'Bootcamp de Análisis de Datos',
            description: 'Convierte datos en decisiones estratégicas. Aprende análisis estadístico, visualización de datos, SQL, Python para data science y herramientas de BI.',
            skills: ['Python', 'SQL', 'Pandas', 'Tableau', 'Power BI', 'Estadística']
        },
        blockchain: {
            title: 'Bootcamp de Blockchain',
            description: 'Explora la tecnología blockchain, smart contracts, criptomonedas y desarrolla soluciones descentralizadas. Aprende Solidity y desarrollo en Ethereum.',
            skills: ['Blockchain', 'Smart Contracts', 'Solidity', 'Ethereum', 'Web3', 'DeFi']
        },
        nube: {
            title: 'Bootcamp de Arquitectura en la Nube',
            description: 'Diseña y gestiona infraestructuras escalables en la nube. Domina AWS, Azure, Docker, Kubernetes y DevOps para crear soluciones empresariales.',
            skills: ['AWS', 'Azure', 'Docker', 'Kubernetes', 'DevOps', 'CI/CD']
        },
        ciberseguridad: {
            title: 'Bootcamp de Ciberseguridad',
            description: 'Protege sistemas y datos contra amenazas cibernéticas. Aprende ethical hacking, análisis de vulnerabilidades, seguridad de redes y compliance.',
            skills: ['Ethical Hacking', 'Penetration Testing', 'Network Security', 'Cryptography', 'SOC', 'Compliance']
        }
    };

    const info = bootcampInfo[bootcampType];
    
    if (info) {
        // Crear modal simple
        const modal = document.createElement('div');
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.7);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            padding: 20px;
            animation: fadeIn 0.3s ease;
        `;

        modal.innerHTML = `
            <div style="
                background: white;
                border-radius: 20px;
                padding: 2rem;
                max-width: 600px;
                width: 100%;
                max-height: 80vh;
                overflow-y: auto;
                box-shadow: 0 10px 40px rgba(0,0,0,0.3);
                animation: slideUp 0.3s ease;
            ">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
                    <h2 style="color: #1e3a8a; margin: 0;">${info.title}</h2>
                    <button id="closeModal" style="
                        background: none;
                        border: none;
                        font-size: 1.5rem;
                        cursor: pointer;
                        color: #6b7280;
                        padding: 0;
                        width: 30px;
                        height: 30px;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                    ">×</button>
                </div>
                <p style="color: #374151; line-height: 1.7; margin-bottom: 1.5rem;">${info.description}</p>
                <div>
                    <h3 style="color: #1e3a8a; margin-bottom: 1rem;">Tecnologías que aprenderás:</h3>
                    <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
                        ${info.skills.map(skill => `
                            <span style="
                                background: #3b82f6;
                                color: white;
                                padding: 0.5rem 1rem;
                                border-radius: 20px;
                                font-size: 0.9rem;
                                font-weight: 500;
                            ">${skill}</span>
                        `).join('')}
                    </div>
                </div>
                <div style="margin-top: 2rem; text-align: center;">
                    <a href="#inscripcion" class="btn btn-primary" onclick="document.body.removeChild(document.querySelector('[style*=\"position: fixed\"]'))">Inscribirme</a>
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        // Cerrar modal
        const closeModal = () => {
            modal.style.animation = 'fadeOut 0.3s ease';
            setTimeout(() => {
                if (modal.parentNode) {
                    modal.parentNode.removeChild(modal);
                }
            }, 300);
        };

        modal.querySelector('#closeModal').addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal();
            }
        });

        // Agregar estilos de animación si no existen
        if (!document.getElementById('modalStyles')) {
            const style = document.createElement('style');
            style.id = 'modalStyles';
            style.textContent = `
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                @keyframes fadeOut {
                    from { opacity: 1; }
                    to { opacity: 0; }
                }
                @keyframes slideUp {
                    from {
                        opacity: 0;
                        transform: translateY(30px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }
}

// ============================================
// Prevenir envío del formulario con Enter en campos individuales
// ============================================
inscriptionForm.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && e.target.tagName !== 'BUTTON') {
        e.preventDefault();
        // Enfocar siguiente campo
        const inputs = Array.from(formInputs);
        const currentIndex = inputs.indexOf(e.target);
        if (currentIndex < inputs.length - 1) {
            inputs[currentIndex + 1].focus();
        }
    }
});
