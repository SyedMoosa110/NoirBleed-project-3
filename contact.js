// Contact Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    initializeContactPage();
});

function initializeContactPage() {
    setupContactForm();
    setupFAQs();
    setupSocialLinks();
    setupSupportCards();
}

function setupContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateContactForm()) {
            submitContactForm();
        }
    });
    
    // Real-time validation
    const inputs = contactForm.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.addEventListener('blur', () => validateField(input));
        input.addEventListener('input', () => clearFieldError(input));
    });
}

function validateContactForm() {
    const form = document.getElementById('contactForm');
    const formData = new FormData(form);
    let isValid = true;
    
    // Required fields validation
    const requiredFields = ['firstName', 'lastName', 'email', 'subject', 'message'];
    
    requiredFields.forEach(fieldName => {
        const field = form.querySelector(`[name="${fieldName}"]`);
        if (!formData.get(fieldName) || formData.get(fieldName).trim() === '') {
            showFieldError(field, 'This field is required');
            isValid = false;
        }
    });
    
    // Email validation
    const email = formData.get('email');
    if (email && !isValidEmail(email)) {
        const emailField = form.querySelector('[name="email"]');
        showFieldError(emailField, 'Please enter a valid email address');
        isValid = false;
    }
    
    // Phone validation (if provided)
    const phone = formData.get('phone');
    if (phone && !isValidPhone(phone)) {
        const phoneField = form.querySelector('[name="phone"]');
        showFieldError(phoneField, 'Please enter a valid phone number');
        isValid = false;
    }
    
    return isValid;
}

function validateField(field) {
    const value = field.value.trim();
    const fieldName = field.name;
    
    // Clear previous errors
    clearFieldError(field);
    
    // Check if required field is empty
    if (field.hasAttribute('required') && !value) {
        showFieldError(field, 'This field is required');
        return false;
    }
    
    // Specific validations
    switch (fieldName) {
        case 'email':
            if (value && !isValidEmail(value)) {
                showFieldError(field, 'Please enter a valid email address');
                return false;
            }
            break;
        case 'phone':
            if (value && !isValidPhone(value)) {
                showFieldError(field, 'Please enter a valid phone number');
                return false;
            }
            break;
        case 'firstName':
        case 'lastName':
            if (value && value.length < 2) {
                showFieldError(field, 'Name must be at least 2 characters long');
                return false;
            }
            break;
        case 'message':
            if (value && value.length < 10) {
                showFieldError(field, 'Message must be at least 10 characters long');
                return false;
            }
            break;
    }
    
    return true;
}

function showFieldError(field, message) {
    const formGroup = field.closest('.form-group');
    let errorElement = formGroup.querySelector('.field-error');
    
    if (!errorElement) {
        errorElement = document.createElement('span');
        errorElement.className = 'field-error';
        errorElement.style.cssText = 'color: #ff0040; font-size: 0.875rem; margin-top: 0.25rem; display: block;';
        formGroup.appendChild(errorElement);
    }
    
    errorElement.textContent = message;
    field.style.borderColor = '#ff0040';
}

function clearFieldError(field) {
    const formGroup = field.closest('.form-group');
    const errorElement = formGroup.querySelector('.field-error');
    
    if (errorElement) {
        errorElement.remove();
    }
    
    field.style.borderColor = '';
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidPhone(phone) {
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    const cleanPhone = phone.replace(/[\s\-\(\)]/g, '');
    return phoneRegex.test(cleanPhone);
}

function submitContactForm() {
    const form = document.getElementById('contactForm');
    const formData = new FormData(form);
    const submitBtn = form.querySelector('.submit-btn');
    
    // Show loading state
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = 'Sending... ⏳';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // Generate unique message ID
        const messageId = generateMessageId();
        const subject = formData.get('subject');
        
        // Show success modal
        showContactSuccess(messageId, subject);
        
        // Reset form
        form.reset();
        
        // Restore button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Subscribe to newsletter if checked
        if (formData.get('newsletter') === 'yes') {
            subscribeToNewsletter(formData.get('email'));
        }
        
    }, 2000);
}

function generateMessageId() {
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 1000);
    return `#MSG-2025-${timestamp.toString().slice(-6)}${random.toString().padStart(3, '0')}`;
}

function showContactSuccess(messageId, subject) {
    const modal = document.getElementById('contactSuccessModal');
    document.getElementById('messageId').textContent = messageId;
    document.getElementById('messageSubject').textContent = getSubjectDisplayName(subject);
    
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function getSubjectDisplayName(subject) {
    const subjectMap = {
        'general': 'General Inquiry',
        'order': 'Order Support',
        'returns': 'Returns & Exchanges',
        'collaboration': 'Artist Collaboration',
        'wholesale': 'Wholesale Inquiry',
        'press': 'Press & Media',
        'feedback': 'Feedback'
    };
    
    return subjectMap[subject] || 'General Inquiry';
}

function closeContactModal() {
    const modal = document.getElementById('contactSuccessModal');
    modal.style.display = 'none';
    document.body.style.overflow = '';
}

function subscribeToNewsletter(email) {
    console.log('Subscribing to newsletter:', email);
    // Newsletter subscription logic would go here
}

function setupFAQs() {
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const faqItem = this.parentElement;
            const faqAnswer = faqItem.querySelector('.faq-answer');
            const toggle = this.querySelector('.faq-toggle');
            
            const isActive = faqItem.classList.contains('active');
            
            // Close all other FAQs
            document.querySelectorAll('.faq-item').forEach(item => {
                item.classList.remove('active');
                item.querySelector('.faq-toggle').textContent = '+';
                item.querySelector('.faq-answer').style.maxHeight = '0';
            });
            
            // Toggle current FAQ
            if (!isActive) {
                faqItem.classList.add('active');
                toggle.textContent = '−';
                faqAnswer.style.maxHeight = faqAnswer.scrollHeight + 'px';
            }
        });
    });
}

function toggleFaq(element) {
    // Alternative implementation for FAQ toggle
    const faqItem = element.parentElement;
    const faqAnswer = faqItem.querySelector('.faq-answer');
    const toggle = element.querySelector('.faq-toggle');
    
    const isActive = faqItem.classList.contains('active');
    
    if (isActive) {
        faqItem.classList.remove('active');
        toggle.textContent = '+';
        faqAnswer.style.maxHeight = '0';
    } else {
        // Close all other FAQs first
        document.querySelectorAll('.faq-item.active').forEach(activeItem => {
            activeItem.classList.remove('active');
            activeItem.querySelector('.faq-toggle').textContent = '+';
            activeItem.querySelector('.faq-answer').style.maxHeight = '0';
        });
        
        // Open current FAQ
        faqItem.classList.add('active');
        toggle.textContent = '−';
        faqAnswer.style.maxHeight = faqAnswer.scrollHeight + 'px';
    }
}

function setupSocialLinks() {
    const socialLinks = document.querySelectorAll('.social-link');
    
    socialLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const platform = this.classList[1]; // Get the second class name (instagram, twitter, etc.)
            const username = 'noirbleed';
            
            let url;
            switch (platform) {
                case 'instagram':
                    url = `https://instagram.com/${username}`;
                    break;
                case 'twitter':
                    url = `https://twitter.com/${username}`;
                    break;
                case 'facebook':
                    url = `https://facebook.com/${username}`;
                    break;
                case 'tiktok':
                    url = `https://tiktok.com/@${username}`;
                    break;
                default:
                    url = '#';
            }
            
            if (url !== '#') {
                window.open(url, '_blank');
            }
        });
    });
}

function setupSupportCards() {
    // Support card functionality
    window.trackOrder = function() {
        const orderNumber = prompt('Enter your order number:');
        if (orderNumber) {
            alert(`Tracking order: ${orderNumber}\n\nThis would redirect to the order tracking page.`);
        }
    };
    
    window.startReturn = function() {
        alert('This would redirect to the returns & exchanges page.');
    };
    
    window.viewSizeGuide = function() {
        alert('This would open the comprehensive size guide.');
    };
    
    window.openHelpCenter = function() {
        alert('This would redirect to the help center with FAQs and guides.');
    };
    
    window.openLiveChat = function() {
        alert('Live chat would open here. Currently available Mon-Fri 9AM-6PM EST.');
    };
    
    window.openDirections = function() {
        const address = "123 Street Art Boulevard, Creative District, New York, NY 10001";
        const mapsUrl = `https://maps.google.com/maps?q=${encodeURIComponent(address)}`;
        window.open(mapsUrl, '_blank');
    };
    
    window.scheduleVisit = function() {
        alert('This would open a calendar booking system to schedule a studio visit.');
    };
}

// Add CSS for FAQ animations
const style = document.createElement('style');
style.textContent = `
    .faq-answer {
        max-height: 0;
        overflow: hidden;
        transition: max-height 0.3s ease;
    }
    
    .faq-item.active .faq-answer {
        max-height: 200px;
        padding-top: 1rem;
    }
    
    .field-error {
        animation: fadeIn 0.3s ease;
    }
    
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(-10px); }
        to { opacity: 1; transform: translateY(0); }
    }
    
    .add-to-cart-success {
        animation: slideIn 0.3s ease;
    }
    
    @keyframes slideIn {
        from { transform: translateX(100%); }
        to { transform: translateX(0); }
    }
`;

document.head.appendChild(style);