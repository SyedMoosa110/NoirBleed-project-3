// About Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    initializeAboutPage();
});

function initializeAboutPage() {
    setupScrollAnimations();
    setupStatsAnimation();
    setupTeamInteractions();
    setupProcessTimeline();
    setupParallaxEffects();
    setupCTAButtons();
}

function setupScrollAnimations() {
    // Create intersection observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animatedElements = document.querySelectorAll(`
        .story-content,
        .value-card,
        .team-member,
        .process-step,
        .sustainability-content,
        .stats-grid
    `);
    
    animatedElements.forEach(el => {
        el.classList.add('animate-on-scroll');
        observer.observe(el);
    });
}

function setupStatsAnimation() {
    const statsCards = document.querySelectorAll('.stat-card');
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                animateStatNumber(entry.target);
                entry.target.classList.add('animated');
            }
        });
    }, { threshold: 0.5 });
    
    statsCards.forEach(card => statsObserver.observe(card));
}

function animateStatNumber(statCard) {
    const statNumber = statCard.querySelector('.stat-number');
    const targetText = statNumber.textContent;
    
    // Extract number and suffix
    const numberMatch = targetText.match(/(\d+(?:\.\d+)?)/);
    const suffix = targetText.replace(/[\d\.]/g, '');
    
    if (!numberMatch) return;
    
    const targetNumber = parseFloat(numberMatch[1]);
    const duration = 2000; // 2 seconds
    const startTime = Date.now();
    
    function updateNumber() {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function (ease-out)
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const currentNumber = Math.floor(targetNumber * easeOut);
        
        statNumber.textContent = currentNumber + suffix;
        
        if (progress < 1) {
            requestAnimationFrame(updateNumber);
        } else {
            statNumber.textContent = targetText; // Ensure final value is exact
        }
    }
    
    updateNumber();
}

function setupTeamInteractions() {
    const teamMembers = document.querySelectorAll('.team-member');
    
    teamMembers.forEach(member => {
        const memberImage = member.querySelector('.member-image');
        const memberInfo = member.querySelector('.member-info');
        
        // Add hover effects
        member.addEventListener('mouseenter', () => {
            member.classList.add('hovered');
            addFloatingEffect(memberImage);
        });
        
        member.addEventListener('mouseleave', () => {
            member.classList.remove('hovered');
            removeFloatingEffect(memberImage);
        });
        
        // Social links interaction
        const socialLinks = member.querySelectorAll('.member-social a');
        socialLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                handleSocialClick(link, member);
            });
        });
        
        // Add click to expand bio functionality
        memberInfo.addEventListener('click', () => {
            expandMemberBio(member);
        });
    });
}

function addFloatingEffect(element) {
    let startTime = null;
    let animationId;
    
    function animate(timestamp) {
        if (!startTime) startTime = timestamp;
        const elapsed = timestamp - startTime;
        
        const yOffset = Math.sin(elapsed * 0.003) * 3; // Gentle floating motion
        element.style.transform = `translateY(${yOffset}px) scale(1.05)`;
        
        animationId = requestAnimationFrame(animate);
    }
    
    animationId = requestAnimationFrame(animate);
    element.floatingAnimation = animationId;
}

function removeFloatingEffect(element) {
    if (element.floatingAnimation) {
        cancelAnimationFrame(element.floatingAnimation);
        element.style.transform = 'translateY(0) scale(1)';
    }
}

function handleSocialClick(link, member) {
    const platform = link.textContent;
    const memberName = member.querySelector('h3').textContent;
    
    // Create popup notification
    const notification = createNotification(`Opening ${memberName}'s ${platform} profile...`);
    
    // Simulate social media link opening
    setTimeout(() => {
        notification.remove();
        // In a real implementation, this would open the actual social media profile
        console.log(`Opening ${platform} profile for ${memberName}`);
    }, 1000);
}

function expandMemberBio(member) {
    const existingExpanded = document.querySelector('.member-expanded');
    if (existingExpanded) {
        collapseMemberBio(existingExpanded);
    }
    
    if (member.classList.contains('expanded')) {
        collapseMemberBio(member);
        return;
    }
    
    member.classList.add('expanded');
    
    // Add expanded content
    const memberInfo = member.querySelector('.member-info');
    const expandedContent = document.createElement('div');
    expandedContent.className = 'member-expanded';
    expandedContent.innerHTML = `
        <div class="expanded-bio">
            <p>More detailed information about this team member would appear here, including their background, experience, and contributions to NoIrBleed.</p>
            <div class="member-achievements">
                <h5>Key Achievements:</h5>
                <ul>
                    <li>Led 50+ successful design projects</li>
                    <li>Collaborated with underground artists worldwide</li>
                    <li>Pioneered sustainable printing techniques</li>
                </ul>
            </div>
        </div>
        <button class="close-expanded" onclick="collapseMemberBio(this.closest('.team-member'))">
            ×
        </button>
    `;
    
    memberInfo.appendChild(expandedContent);
    
    // Animate in
    requestAnimationFrame(() => {
        expandedContent.classList.add('visible');
    });
}

function collapseMemberBio(member) {
    member.classList.remove('expanded');
    const expandedContent = member.querySelector('.member-expanded');
    if (expandedContent) {
        expandedContent.classList.add('closing');
        setTimeout(() => expandedContent.remove(), 300);
    }
}

function setupProcessTimeline() {
    const processSteps = document.querySelectorAll('.process-step');
    
    // Add sequential animation on scroll
    const timelineObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const stepIndex = Array.from(processSteps).indexOf(entry.target);
                setTimeout(() => {
                    entry.target.classList.add('animate-step');
                    addStepNumber(entry.target, stepIndex + 1);
                }, stepIndex * 200); // Stagger animation
            }
        });
    }, { threshold: 0.3 });
    
    processSteps.forEach(step => timelineObserver.observe(step));
    
    // Add interactive hover effects
    processSteps.forEach((step, index) => {
        step.addEventListener('mouseenter', () => {
            highlightProcessStep(step, index);
        });
        
        step.addEventListener('mouseleave', () => {
            unhighlightProcessStep(step);
        });
        
        // Add click to show more details
        step.addEventListener('click', () => {
            showProcessDetails(step, index + 1);
        });
    });
}

function addStepNumber(step, number) {
    const stepNumber = step.querySelector('.step-number');
    if (stepNumber) {
        stepNumber.style.animation = 'pulse 0.6s ease';
        stepNumber.addEventListener('animationend', () => {
            stepNumber.style.animation = '';
        });
    }
}

function highlightProcessStep(step, index) {
    step.classList.add('highlighted');
    
    // Add connecting line animation to previous steps
    const allSteps = document.querySelectorAll('.process-step');
    for (let i = 0; i <= index; i++) {
        allSteps[i].classList.add('connected');
    }
}

function unhighlightProcessStep(step) {
    step.classList.remove('highlighted');
    
    // Remove connecting line animation
    const allSteps = document.querySelectorAll('.process-step');
    allSteps.forEach(s => s.classList.remove('connected'));
}

function showProcessDetails(step, stepNumber) {
    const processDetails = {
        1: {
            title: "Inspiration Deep Dive",
            content: "Our creative process begins with immersive research into street culture, underground art movements, and urban lifestyle trends. We spend time in local communities, attend street art events, and collaborate with emerging artists to capture authentic inspiration."
        },
        2: {
            title: "Artist Partnership",
            content: "We carefully select underground artists whose vision aligns with our brand aesthetic. Each partnership is built on mutual respect and creative freedom, ensuring artists can express their authentic voice while contributing to the NoIrBleed narrative."
        },
        3: {
            title: "Design Excellence",
            content: "Our design process involves multiple iterations, color psychology testing, and technical refinement. We use advanced design software and traditional art techniques to ensure every element serves both aesthetic and functional purposes."
        },
        4: {
            title: "Premium Manufacturing",
            content: "We work exclusively with certified manufacturers who meet our strict quality and ethical standards. Every piece undergoes rigorous quality control, from fabric selection to final packaging, ensuring consistent excellence."
        },
        5: {
            title: "Exclusive Launch",
            content: "Each design is released in carefully planned limited quantities. We create anticipation through strategic marketing, engage our community for feedback, and ensure every drop feels like a special event for our customers."
        }
    };
    
    const detail = processDetails[stepNumber];
    if (!detail) return;
    
    // Create modal for process details
    const modal = createProcessModal(detail.title, detail.content, stepNumber);
    document.body.appendChild(modal);
    
    // Show modal
    requestAnimationFrame(() => {
        modal.classList.add('visible');
        document.body.style.overflow = 'hidden';
    });
}

function createProcessModal(title, content, stepNumber) {
    const modal = document.createElement('div');
    modal.className = 'process-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <div class="step-indicator">Step ${stepNumber}</div>
                <h3>${title}</h3>
                <button class="close-modal" onclick="closeProcessModal(this)">×</button>
            </div>
            <div class="modal-body">
                <p>${content}</p>
                <div class="process-visual">
                    <div class="step-icon">🎨</div>
                </div>
            </div>
        </div>
    `;
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeProcessModal(modal.querySelector('.close-modal'));
        }
    });
    
    return modal;
}

function closeProcessModal(button) {
    const modal = button.closest('.process-modal');
    modal.classList.add('closing');
    document.body.style.overflow = '';
    
    setTimeout(() => {
        modal.remove();
    }, 300);
}

function setupParallaxEffects() {
    const parallaxElements = document.querySelectorAll('.about-hero, .sustainability-section');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        parallaxElements.forEach(element => {
            const rect = element.getBoundingClientRect();
            const isVisible = rect.top < window.innerHeight && rect.bottom >= 0;
            
            if (isVisible) {
                element.style.backgroundPositionY = rate + 'px';
            }
        });
    });
}

function setupCTAButtons() {
    const ctaButtons = document.querySelectorAll('.cta-button, .cta-button-outline');
    
    ctaButtons.forEach(button => {
        // Add ripple effect on click
        button.addEventListener('click', function(e) {
            createRippleEffect(e, this);
        });
        
        // Add hover tracking effect
        button.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width) * 100;
            const y = ((e.clientY - rect.top) / rect.height) * 100;
            
            this.style.setProperty('--mouse-x', x + '%');
            this.style.setProperty('--mouse-y', y + '%');
        });
    });
}

function createRippleEffect(e, element) {
    const rect = element.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    ripple.style.cssText = `
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        transform: scale(0);
        animation: ripple 0.6s linear;
        left: ${x}px;
        top: ${y}px;
        width: 20px;
        height: 20px;
        margin-left: -10px;
        margin-top: -10px;
        pointer-events: none;
    `;
    
    element.style.position = 'relative';
    element.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

function createNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-icon">${type === 'success' ? '✅' : 'ℹ️'}</span>
            <span class="notification-message">${message}</span>
        </div>
    `;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#00ff00' : '#333'};
        color: ${type === 'success' ? '#000' : '#fff'};
        padding: 1rem 1.5rem;
        border-radius: 8px;
        z-index: 1000;
        animation: slideInNotification 0.3s ease;
        max-width: 300px;
    `;
    
    document.body.appendChild(notification);
    
    return notification;
}

// Utility functions for interactive elements
function setupValueCards() {
    const valueCards = document.querySelectorAll('.value-card');
    
    valueCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px) scale(1.02)';
            card.style.boxShadow = '0 20px 40px rgba(0, 255, 0, 0.1)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
            card.style.boxShadow = '';
        });
        
        // Add click interaction for more details
        card.addEventListener('click', () => {
            showValueDetails(card);
        });
    });
}

function showValueDetails(card) {
    const title = card.querySelector('h3').textContent;
    const description = card.querySelector('p').textContent;
    
    const valueDetails = {
        'Our Mission': 'We believe fashion should be a form of self-expression that challenges the status quo. Every piece we create is designed to empower individuals to stand out from the crowd and make a statement about who they are.',
        'Quality First': 'Our commitment to quality goes beyond just materials. We invest in the best printing technology, work with skilled artisans, and conduct extensive quality testing to ensure every piece meets our impossibly high standards.',
        'Artist Collaboration': 'We provide emerging artists with a platform to showcase their work to a global audience while ensuring they receive fair compensation and creative control over their contributions to our brand.',
        'Sustainable Practices': 'Environmental responsibility is core to our values. We use eco-friendly inks, sustainable materials, and work with manufacturers who share our commitment to reducing environmental impact.',
        'Community Driven': 'Our community is more than customers – they\'re collaborators, critics, and co-creators. We actively listen to feedback, involve our community in design decisions, and celebrate their creativity.',
        'Limited Editions': 'By keeping our runs limited, we ensure exclusivity while also reducing waste. Each design tells a story, and once that story is told, we move on to new narratives and fresh creativity.'
    };
    
    const fullDescription = valueDetails[title] || description;
    
    // Create expanded view
    const expandedCard = document.createElement('div');
    expandedCard.className = 'value-expanded';
    expandedCard.innerHTML = `
        <div class="expanded-content">
            <div class="expanded-header">
                <div class="value-icon">${card.querySelector('.value-icon').textContent}</div>
                <h3>${title}</h3>
                <button class="close-expanded" onclick="this.parentElement.parentElement.parentElement.remove()">×</button>
            </div>
            <div class="expanded-body">
                <p>${fullDescription}</p>
            </div>
        </div>
    `;
    
    expandedCard.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.9);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1000;
        animation: fadeIn 0.3s ease;
    `;
    
    document.body.appendChild(expandedCard);
    document.body.style.overflow = 'hidden';
    
    expandedCard.addEventListener('click', (e) => {
        if (e.target === expandedCard) {
            expandedCard.remove();
            document.body.style.overflow = '';
        }
    });
}

// Initialize additional interactions
document.addEventListener('DOMContentLoaded', function() {
    setupValueCards();
});

// Add CSS styles for animations and interactions
const aboutStyles = document.createElement('style');
aboutStyles.textContent = `
    .animate-on-scroll {
        opacity: 0;
        transform: translateY(50px);
        transition: all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
    }
    
    .animate-on-scroll.animate-in {
        opacity: 1;
        transform: translateY(0);
    }
    
    .team-member.hovered {
        transform: scale(1.05);
        transition: transform 0.3s ease;
    }
    
    .process-step.highlighted {
        background: linear-gradient(135deg, rgba(0, 255, 0, 0.1), rgba(0, 255, 0, 0.05));
        border: 1px solid rgba(0, 255, 0, 0.3);
        transform: translateX(10px);
        transition: all 0.3s ease;
    }
    
    .process-step.animate-step {
        animation: slideInFromLeft 0.8s ease forwards;
    }
    
    .process-step.connected::after {
        content: '';
        position: absolute;
        top: 50%;
        right: -20px;
        width: 40px;
        height: 2px;
        background: linear-gradient(90deg, #00ff00, transparent);
        animation: drawLine 0.5s ease forwards;
    }
    
    .member-expanded {
        opacity: 0;
        transform: translateY(20px);
        transition: all 0.3s ease;
        margin-top: 1rem;
        padding: 1rem;
        background: rgba(0, 255, 0, 0.05);
        border-radius: 8px;
        border: 1px solid rgba(0, 255, 0, 0.2);
    }
    
    .member-expanded.visible {
        opacity: 1;
        transform: translateY(0);
    }
    
    .member-expanded.closing {
        opacity: 0;
        transform: translateY(-20px);
    }
    
    .process-modal {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.9);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1000;
        opacity: 0;
        transition: opacity 0.3s ease;
    }
    
    .process-modal.visible {
        opacity: 1;
    }
    
    .process-modal.closing {
        opacity: 0;
    }
    
    .process-modal .modal-content {
        background: #111;
        border: 1px solid #333;
        border-radius: 12px;
        padding: 2rem;
        max-width: 500px;
        width: 90%;
        transform: translateY(50px);
        transition: transform 0.3s ease;
    }
    
    .process-modal.visible .modal-content {
        transform: translateY(0);
    }
    
    .step-indicator {
        background: #00ff00;
        color: #000;
        padding: 0.25rem 0.75rem;
        border-radius: 1rem;
        font-size: 0.875rem;
        font-weight: bold;
        display: inline-block;
        margin-bottom: 1rem;
    }
    
    .value-card {
        cursor: pointer;
        transition: all 0.3s ease;
    }
    
    .value-expanded .expanded-content {
        background: #111;
        border: 1px solid #00ff00;
        border-radius: 12px;
        padding: 2rem;
        max-width: 600px;
        width: 90%;
        position: relative;
    }
    
    .expanded-header {
        display: flex;
        align-items: center;
        gap: 1rem;
        margin-bottom: 1.5rem;
        border-bottom: 1px solid #333;
        padding-bottom: 1rem;
    }
    
    .close-expanded {
        position: absolute;
        top: 1rem;
        right: 1rem;
        background: none;
        border: none;
        color: #fff;
        font-size: 1.5rem;
        cursor: pointer;
        padding: 0.5rem;
        border-radius: 50%;
        width: 40px;
        height: 40px;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    
    .close-expanded:hover {
        background: rgba(255, 255, 255, 0.1);
    }
    
    @keyframes slideInFromLeft {
        from {
            opacity: 0;
            transform: translateX(-100px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes drawLine {
        from { width: 0; }
        to { width: 40px; }
    }
    
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.1); }
        100% { transform: scale(1); }
    }
    
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    @keyframes slideInNotification {
        from { transform: translateX(100%); }
        to { transform: translateX(0); }
    }
    
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
    
    /* Responsive adjustments */
    @media (max-width: 768px) {
        .process-step.highlighted {
            transform: translateY(-5px);
        }
        
        .process-modal .modal-content {
            padding: 1.5rem;
            margin: 1rem;
        }
        
        .value-expanded .expanded-content {
            padding: 1.5rem;
            margin: 1rem;
        }
        
        .team-member.hovered {
            transform: scale(1.02);
        }
    }
`;

document.head.appendChild(aboutStyles);