// Portfolio Filtering JavaScript

document.addEventListener('DOMContentLoaded', function() {
    
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    if (filterButtons.length === 0 || portfolioItems.length === 0) {
        return; // Exit if not on portfolio page
    }

    // Filter functionality
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Filter portfolio items
            portfolioItems.forEach(item => {
                const category = item.getAttribute('data-category');
                
                if (filter === 'all' || category === filter) {
                    // Show item with animation
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 10);
                } else {
                    // Hide item with animation
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    // Initialize all items as visible
    portfolioItems.forEach(item => {
        item.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
    });

    // Video play button hover effect
    const videoItems = document.querySelectorAll('.portfolio-video');
    videoItems.forEach(item => {
        const playIcon = item.querySelector('.video-play-icon');
        if (playIcon) {
            item.addEventListener('mouseenter', function() {
                playIcon.style.transform = 'translate(-50%, -50%) scale(1.1)';
            });
            item.addEventListener('mouseleave', function() {
                playIcon.style.transform = 'translate(-50%, -50%) scale(1)';
            });
        }
    });

    // Lightbox functionality for portfolio items (optional enhancement)
    portfolioItems.forEach(item => {
        item.addEventListener('click', function() {
            const img = this.querySelector('img');
            if (img && !this.classList.contains('portfolio-video')) {
                openLightbox(img.src);
            }
        });
    });

    // Simple lightbox
    function openLightbox(src) {
        const lightbox = document.createElement('div');
        lightbox.className = 'lightbox';
        lightbox.innerHTML = `
            <div class="lightbox-content">
                <span class="lightbox-close">&times;</span>
                <img src="${src}" alt="Portfolio Image">
            </div>
        `;
        document.body.appendChild(lightbox);
        
        setTimeout(() => lightbox.classList.add('active'), 10);
        
        const close = lightbox.querySelector('.lightbox-close');
        close.addEventListener('click', () => closeLightbox(lightbox));
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) closeLightbox(lightbox);
        });
    }

    function closeLightbox(lightbox) {
        lightbox.classList.remove('active');
        setTimeout(() => lightbox.remove(), 300);
    }

    // Stagger animation on page load
    portfolioItems.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.05}s`;
    });
});

// Add lightbox styles
const style = document.createElement('style');
style.textContent = `
    .lightbox {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(26, 19, 21, 0.95);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        opacity: 0;
        transition: opacity 0.3s ease;
        cursor: pointer;
    }

    .lightbox.active {
        opacity: 1;
    }

    .lightbox-content {
        position: relative;
        max-width: 90%;
        max-height: 90%;
        cursor: default;
    }

    .lightbox-content img {
        max-width: 100%;
        max-height: 90vh;
        border-radius: 8px;
        box-shadow: 0 10px 50px rgba(0, 0, 0, 0.5);
    }

    .lightbox-close {
        position: absolute;
        top: -40px;
        right: 0;
        font-size: 36px;
        color: white;
        cursor: pointer;
        transition: transform 0.2s ease;
    }

    .lightbox-close:hover {
        transform: rotate(90deg);
    }

    @media (max-width: 768px) {
        .lightbox-close {
            top: -30px;
            font-size: 28px;
        }
    }
`;
document.head.appendChild(style);
