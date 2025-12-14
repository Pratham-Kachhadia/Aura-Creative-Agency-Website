// Contact Form JavaScript

document.addEventListener('DOMContentLoaded', function() {
    
    const contactForm = document.getElementById('contactForm');
    
    if (!contactForm) {
        return; // Exit if not on contact page
    }

    // Form validation and submission
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            business: document.getElementById('business').value,
            services: document.getElementById('services').value,
            budget: document.getElementById('budget').value,
            timeline: document.getElementById('timeline').value,
            message: document.getElementById('message').value,
            hearabout: document.getElementById('hearabout').value
        };

        // Validate required fields
        if (!formData.name || !formData.email || !formData.services || !formData.message) {
            showNotification('Please fill in all required fields.', 'error');
            return;
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            showNotification('Please enter a valid email address.', 'error');
            return;
        }

        // Show loading state
        const submitBtn = contactForm.querySelector('.submit-btn');
        const originalBtnText = submitBtn.textContent;
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;

        // Simulate form submission (replace with actual API call)
        setTimeout(() => {
            console.log('Form Data:', formData);
            
            // Show success message
            showNotification('Thank you! We\'ll get back to you within 24 hours.', 'success');
            
            // Reset form
            contactForm.reset();
            submitBtn.textContent = originalBtnText;
            submitBtn.disabled = false;
            
            // In production, you would send this data to your server:
            // fetch('/api/contact', {
            //     method: 'POST',
            //     headers: {
            //         'Content-Type': 'application/json',
            //     },
            //     body: JSON.stringify(formData)
            // })
            // .then(response => response.json())
            // .then(data => {
            //     showNotification('Thank you! We\'ll get back to you within 24 hours.', 'success');
            //     contactForm.reset();
            // })
            // .catch(error => {
            //     showNotification('Something went wrong. Please try again.', 'error');
            // })
            // .finally(() => {
            //     submitBtn.textContent = originalBtnText;
            //     submitBtn.disabled = false;
            // });
            
        }, 1500);
    });

    // Real-time validation for email field
    const emailInput = document.getElementById('email');
    emailInput.addEventListener('blur', function() {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (this.value && !emailRegex.test(this.value)) {
            this.style.borderColor = '#6B2138';
            showNotification('Please enter a valid email address.', 'error');
        } else {
            this.style.borderColor = '';
        }
    });

    // Real-time validation for required fields
    const requiredFields = contactForm.querySelectorAll('[required]');
    requiredFields.forEach(field => {
        field.addEventListener('blur', function() {
            if (!this.value) {
                this.style.borderColor = '#6B2138';
            } else {
                this.style.borderColor = '';
            }
        });

        field.addEventListener('input', function() {
            if (this.value) {
                this.style.borderColor = '';
            }
        });
    });

    // Character counter for message textarea
    const messageTextarea = document.getElementById('message');
    const charCounter = document.createElement('div');
    charCounter.className = 'char-counter';
    charCounter.textContent = '0 characters';
    messageTextarea.parentNode.appendChild(charCounter);

    messageTextarea.addEventListener('input', function() {
        const length = this.value.length;
        charCounter.textContent = `${length} character${length !== 1 ? 's' : ''}`;
        
        if (length > 500) {
            charCounter.style.color = '#6B2138';
        } else {
            charCounter.style.color = '';
        }
    });

    // Add focus/blur effects
    const inputs = contactForm.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });

        input.addEventListener('blur', function() {
            if (!this.value) {
                this.parentElement.classList.remove('focused');
            }
        });
    });

    // Notification system
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        setTimeout(() => notification.classList.add('show'), 10);
        
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 4000);
    }
});

// Add styles for notifications and enhancements
const style = document.createElement('style');
style.textContent = `
    .notification {
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 16px 24px;
        border-radius: 8px;
        background: white;
        box-shadow: 0 4px 20px rgba(107, 33, 56, 0.15);
        font-size: 14px;
        font-weight: 500;
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        max-width: 350px;
    }

    .notification.show {
        transform: translateX(0);
    }

    .notification-success {
        border-left: 4px solid #4CAF50;
        color: #2E7D32;
    }

    .notification-error {
        border-left: 4px solid #6B2138;
        color: #6B2138;
    }

    .notification-info {
        border-left: 4px solid #C4B8B0;
        color: #1A1315;
    }

    .char-counter {
        font-size: 12px;
        color: #999;
        margin-top: 8px;
        text-align: right;
        transition: color 0.3s ease;
    }

    .form-group.focused label {
        color: #6B2138;
        transform: translateY(-2px);
    }

    .submit-btn:disabled {
        opacity: 0.6;
        cursor: not-allowed;
    }

    @media (max-width: 768px) {
        .notification {
            right: 10px;
            left: 10px;
            max-width: none;
        }
    }
`;
document.head.appendChild(style);
