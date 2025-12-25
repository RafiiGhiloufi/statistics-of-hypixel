// تأثيرات متقدمة لموقع هايبكسل العربية

class HypixelEffects {
    constructor() {
        this.init();
    }
    
    init() {
        console.log("✨ تهيئة التأثيرات المتقدمة...");
        
        // تأثيرات التمرير
        this.setupScrollEffects();
        
        // تأثيرات الماوس
        this.setupMouseEffects();
        
        // تأثيرات العناصر
        this.setupElementEffects();
        
        // تأثيرات الخلفية
        this.setupBackgroundEffects();
        
        // تأثيرات الانتقال
        this.setupTransitionEffects();
    }
    
    // تأثيرات التمرير
    setupScrollEffects() {
        let lastScroll = 0;
        const navbar = document.querySelector('.navbar');
        
        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;
            
            // تأثير الشفافية على التنقل
            if (navbar) {
                if (currentScroll > 100) {
                    navbar.style.backgroundColor = 'rgba(248, 250, 252, 0.95)';
                    navbar.style.backdropFilter = 'blur(10px)';
                    navbar.style.boxShadow = 'var(--shadow-soft)';
                } else {
                    navbar.style.backgroundColor = '';
                    navbar.style.backdropFilter = '';
                    navbar.style.boxShadow = '';
                }
            }
            
            // تأثير البارالاكس
            this.applyParallaxEffects(currentScroll);
            
            // تأثير التلاشي للعناصر
            this.applyFadeEffects(currentScroll);
            
            // تأثير المكعبات المتحركة
            this.applyBlockEffects(currentScroll);
            
            lastScroll = currentScroll;
        });
    }
    
    applyParallaxEffects(scrollY) {
        // خلفية الهيرو
        const heroBg = document.querySelector('.hero-bg');
        if (heroBg) {
            const speed = 0.5;
            const yPos = -(scrollY * speed);
            heroBg.style.transform = `translateY(${yPos}px)`;
        }
        
        // المكعبات الطافية
        document.querySelectorAll('.floating-block').forEach((block, index) => {
            const speed = (index + 1) * 0.2;
            const yPos = -(scrollY * speed);
            const xPos = Math.sin(scrollY * 0.01 + index) * 20;
            
            block.style.transform = `translate(${xPos}px, ${yPos}px) rotateX(${scrollY * 0.01}deg) rotateY(${scrollY * 0.02}deg)`;
        });
        
        // الكرة العربية
        const globe = document.querySelector('.arab-globe');
        if (globe) {
            const rotation = scrollY * 0.05;
            globe.style.transform = `translate(-50%, -50%) rotate(${rotation}deg)`;
        }
    }
    
    applyFadeEffects(scrollY) {
        const sections = document.querySelectorAll('section');
        const windowHeight = window.innerHeight;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            
            // حساب مدى ظهور القسم
            const fadeStart = sectionTop - windowHeight * 0.8;
            const fadeEnd = sectionTop + sectionHeight * 0.2;
            
            if (scrollY > fadeStart && scrollY < fadeEnd) {
                const progress = (scrollY - fadeStart) / (fadeEnd - fadeStart);
                const opacity = Math.min(1, progress * 1.5);
                
                // تأثير التلاشي للمحتوى
                const content = section.querySelector('.section-header');
                if (content) {
                    content.style.opacity = opacity;
                    content.style.transform = `translateY(${(1 - opacity) * 20}px)`;
                }
            }
        });
    }
    
    applyBlockEffects(scrollY) {
        // تأثير تموج المكعبات
        const blocks = document.querySelectorAll('.floating-block');
        blocks.forEach((block, index) => {
            const wave = Math.sin(scrollY * 0.005 + index) * 10;
            block.style.filter = `hue-rotate(${wave}deg)`;
        });
    }
    
    // تأثيرات الماوس
    setupMouseEffects() {
        let mouseX = 0;
        let mouseY = 0;
        let windowWidth = window.innerWidth;
        let windowHeight = window.innerHeight;
        
        // تتبع حركة الماوس
        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            
            // تحديث تأثيرات الماوس
            this.updateMouseEffects(mouseX, mouseY, windowWidth, windowHeight);
        });
        
        // تحديث حجم النافذة
        window.addEventListener('resize', () => {
            windowWidth = window.innerWidth;
            windowHeight = window.innerHeight;
        });
        
        // تأثيرات النقر
        this.setupClickEffects();
    }
    
    updateMouseEffects(x, y, width, height) {
        // حساب النسب
        const xPercent = x / width;
        const yPercent = y / height;
        
        // تأثير حركة المكعبات مع الماوس
        document.querySelectorAll('.floating-block').forEach((block, index) => {
            const sensitivity = (index + 1) * 0.3;
            const xMove = (xPercent - 0.5) * 40 * sensitivity;
            const yMove = (yPercent - 0.5) * 40 * sensitivity;
            
            block.style.transform += ` translate(${xMove}px, ${yMove}px)`;
        });
        
        // تأثير الإضاءة مع الماوس
        const glow = document.createElement('div');
        glow.className = 'mouse-glow';
        glow.style.left = `${x}px`;
        glow.style.top = `${y}px`;
        glow.style.background = `radial-gradient(circle at center, 
            rgba(0, 194, 255, 0.2) 0%, 
            transparent 70%)`;
        
        document.body.appendChild(glow);
        
        // إزالة التأثير القديم
        setTimeout(() => glow.remove(), 300);
        
        // تأثير الماوس على الأزرار
        document.querySelectorAll('.btn, .nav-link, .platform-item, .game-item').forEach(element => {
            const rect = element.getBoundingClientRect();
            const elementX = rect.left + rect.width / 2;
            const elementY = rect.top + rect.height / 2;
            
            const distance = Math.sqrt(
                Math.pow(x - elementX, 2) + 
                Math.pow(y - elementY, 2)
            );
            
            const maxDistance = 200;
            const intensity = Math.max(0, 1 - (distance / maxDistance));
            
            if (intensity > 0.1) {
                element.style.transform = `scale(${1 + intensity * 0.05})`;
                element.style.boxShadow = `0 0 ${intensity * 30}px rgba(0, 194, 255, ${intensity * 0.3})`;
            } else {
                element.style.transform = '';
                element.style.boxShadow = '';
            }
        });
    }
    
    setupClickEffects() {
        document.addEventListener('click', (e) => {
            // تأثير النقر (موجة)
            const ripple = document.createElement('div');
            ripple.className = 'click-ripple';
            ripple.style.left = `${e.clientX}px`;
            ripple.style.top = `${e.clientY}px`;
            
            document.body.appendChild(ripple);
            
            // إزالة التأثير بعد الانتهاء
            setTimeout(() => {
                ripple.style.opacity = '0';
                ripple.style.transform = 'scale(2)';
                
                setTimeout(() => ripple.remove(), 600);
            }, 10);
            
            // تأثير اهتزاز للعنصر المنقور عليه
            const target = e.target;
            if (target.classList.contains('btn') || 
                target.classList.contains('nav-link') ||
                target.closest('.btn') || 
                target.closest('.nav-link')) {
                
                const element = target.classList.contains('btn') || target.classList.contains('nav-link') 
                    ? target 
                    : target.closest('.btn') || target.closest('.nav-link');
                
                if (element) {
                    element.style.animation = 'none';
                    setTimeout(() => {
                        element.style.animation = 'clickShake 0.5s ease';
                    }, 10);
                }
            }
        });
    }
    
    // تأثيرات العناصر
    setupElementEffects() {
        // تأثيرات ظهور العناصر
        this.setupAppearEffects();
        
        // تأثيرات البطاقات
        this.setupCardEffects();
        
        // تأثيرات الأزرار
        this.setupButtonEffects();
        
        // تأثيرات النصوص
        this.setTextEffects();
    }
    
    setupAppearEffects() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // تأثير ظهور حسب نوع العنصر
                    const element = entry.target;
                    
                    if (element.classList.contains('stat-card')) {
                        element.style.animation = `slideUp 0.6s ease ${element.dataset.index * 0.1}s forwards`;
                    } else if (element.classList.contains('insight-card')) {
                        element.style.animation = `fadeIn 0.8s ease ${element.dataset.index * 0.15}s forwards`;
                    } else if (element.classList.contains('article-card')) {
                        element.style.animation = `scaleIn 0.7s ease ${element.dataset.index * 0.1}s forwards`;
                    } else {
                        element.style.animation = 'fadeIn 0.5s ease forwards';
                    }
                    
                    observer.unobserve(element);
                }
            });
        }, { threshold: 0.1 });
        
        // مراقبة العناصر
        document.querySelectorAll('.stat-card, .insight-card, .article-card, .platform-item, .game-item').forEach((element, index) => {
            element.dataset.index = index;
            element.style.opacity = '0';
            observer.observe(element);
        });
    }
    
    setupCardEffects() {
        // تأثير البطاقات عند التحويم
        document.querySelectorAll('.stat-card, .insight-card, .article-card').forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-10px) scale(1.02)';
                card.style.boxShadow = 'var(--shadow-medium)';
                
                // تأثير إضاءة الحواف
                card.style.borderImage = 'linear-gradient(45deg, var(--hypixel-blue), var(--accent-teal)) 1';
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = '';
                card.style.boxShadow = '';
                card.style.borderImage = '';
            });
        });
    }
    
    setupButtonEffects() {
        // تأثير الأزرار عند التحويم
        document.querySelectorAll('.btn').forEach(button => {
            button.addEventListener('mouseenter', function() {
                // تأثير توهج
                const glow = document.createElement('div');
                glow.className = 'btn-glow-effect';
                this.appendChild(glow);
                
                // تأثير اهتزاز خفيف
                this.style.animation = 'btnPulse 2s infinite';
            });
            
            button.addEventListener('mouseleave', function() {
                // إزالة التأثيرات
                const glow = this.querySelector('.btn-glow-effect');
                if (glow) glow.remove();
                
                this.style.animation = '';
            });
        });
    }
    
    setTextEffects() {
        // تأثير النصوص المتحركة
        const animatedTexts = document.querySelectorAll('.hero-title, .section-title, .highlight');
        
        animatedTexts.forEach(text => {
            // تأثير الكتابة للنص الرئيسي
            if (text.classList.contains('hero-title')) {
                this.applyTypewriterEffect(text);
            }
            
            // تأثير التوهج
            if (text.classList.contains('highlight')) {
                setInterval(() => {
                    text.style.filter = `hue-rotate(${Math.random() * 360}deg)`;
                }, 3000);
            }
        });
    }
    
    applyTypewriterEffect(element) {
        const text = element.textContent;
        element.textContent = '';
        
        let i = 0;
        const typewriter = setInterval(() => {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
            } else {
                clearInterval(typewriter);
            }
        }, 50);
    }
    
    // تأثيرات الخلفية
    setupBackgroundEffects() {
        // تأثير الجسيمات
        this.createParticles();
        
        // تأثير التموج
        this.createRippleEffect();
        
        // تأثير التدرج المتحرك
        this.createMovingGradient();
    }
    
    createParticles() {
        const container = document.querySelector('.hero-bg');
        if (!container) return;
        
        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            
            // خصائص عشوائية
            const size = Math.random() * 4 + 1;
            const posX = Math.random() * 100;
            const posY = Math.random() * 100;
            const duration = Math.random() * 10 + 10;
            const delay = Math.random() * 5;
            
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            particle.style.left = `${posX}%`;
            particle.style.top = `${posY}%`;
            particle.style.animationDuration = `${duration}s`;
            particle.style.animationDelay = `${delay}s`;
            
            // لون عشوائي من ألوان الموقع
            const colors = ['#00C2FF', '#0D9488', '#EA580C', '#4F46E5'];
            particle.style.background = colors[Math.floor(Math.random() * colors.length)];
            
            container.appendChild(particle);
        }
    }
    
    createRippleEffect() {
        const ripples = document.querySelector('.ripple-container');
        if (!ripples) {
            const container = document.createElement('div');
            container.className = 'ripple-container';
            document.querySelector('.hero')?.appendChild(container);
        }
        
        // إنشاء تموجات دورية
        setInterval(() => {
            const ripple = document.createElement('div');
            ripple.className = 'ripple';
            
            const size = Math.random() * 100 + 50;
            const duration = Math.random() * 3 + 2;
            
            ripple.style.width = `${size}px`;
            ripple.style.height = `${size}px`;
            ripple.style.animationDuration = `${duration}s`;
            
            document.querySelector('.ripple-container')?.appendChild(ripple);
            
            // إزالة بعد الانتهاء
            setTimeout(() => ripple.remove(), duration * 1000);
        }, 2000);
    }
    
    createMovingGradient() {
        const gradient = document.querySelector('.moving-gradient');
        if (!gradient) {
            const grad = document.createElement('div');
            grad.className = 'moving-gradient';
            document.body.appendChild(grad);
        }
        
        // تحريك التدرج باستمرار
        let angle = 0;
        setInterval(() => {
            angle = (angle + 0.5) % 360;
            document.querySelector('.moving-gradient').style.background = 
                `linear-gradient(${angle}deg, 
                 rgba(0, 194, 255, 0.1) 0%, 
                 rgba(13, 148, 136, 0.1) 50%, 
                 rgba(234, 88, 12, 0.1) 100%)`;
        }, 50);
    }
    
    // تأثيرات الانتقال بين الصفحات
    setupTransitionEffects() {
        // تأثير الانتقال عند النقر على الروابط
        document.querySelectorAll('a[href^="#"]').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                
                const targetId = link.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    // تأثير التلاشي
                    document.body.style.opacity = '0.7';
                    document.body.style.transition = 'opacity 0.3s ease';
                    
                    // الانتقال إلى العنصر
                    setTimeout(() => {
                        targetElement.scrollIntoView({ behavior: 'smooth' });
                        
                        // استعادة التلاشي
                        setTimeout(() => {
                            document.body.style.opacity = '1';
                        }, 300);
                    }, 200);
                }
            });
        });
        
        // تأثير تحميل الصفحة
        window.addEventListener('load', () => {
            document.body.style.animation = 'pageLoad 1s ease';
            
            // إزالة الرسوم المتحركة بعد الانتهاء
            setTimeout(() => {
                document.body.style.animation = '';
            }, 1000);
        });
    }
}

// تعريف أنيميشن CSS الإضافية
const style = document.createElement('style');
style.textContent = `
    /* تأثيرات جديدة */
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
    
    @keyframes scaleIn {
        from {
            opacity: 0;
            transform: scale(0.9);
        }
        to {
            opacity: 1;
            transform: scale(1);
        }
    }
    
    @keyframes btnPulse {
        0%, 100% {
            box-shadow: 0 0 0 0 rgba(0, 194, 255, 0.4);
        }
        50% {
            box-shadow: 0 0 0 10px rgba(0, 194, 255, 0);
        }
    }
    
    @keyframes clickShake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
        20%, 40%, 60%, 80% { transform: translateX(5px); }
    }
    
    @keyframes particleFloat {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 0;
        }
        10% {
            opacity: 1;
        }
        90% {
            opacity: 1;
        }
        100% {
            transform: translateY(-100px) rotate(360deg);
            opacity: 0;
        }
    }
    
    @keyframes rippleExpand {
        0% {
            transform: scale(0);
            opacity: 1;
        }
        100% {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    @keyframes pageLoad {
        0% {
            opacity: 0;
            transform: translateY(20px);
        }
        100% {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    /* أنماط التأثيرات */
    .mouse-glow {
        position: fixed;
        width: 100px;
        height: 100px;
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        transform: translate(-50%, -50%);
        animation: fadeOut 0.3s ease forwards;
    }
    
    @keyframes fadeOut {
        to { opacity: 0; }
    }
    
    .click-ripple {
        position: fixed;
        width: 20px;
        height: 20px;
        border-radius: 50%;
        background: rgba(0, 194, 255, 0.6);
        pointer-events: none;
        z-index: 10000;
        transform: translate(-50%, -50%);
        animation: ripple 0.6s ease-out forwards;
    }
    
    @keyframes ripple {
        to {
            transform: translate(-50%, -50%) scale(20);
            opacity: 0;
        }
    }
    
    .btn-glow-effect {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
        animation: glowSlide 1s linear infinite;
        border-radius: inherit;
    }
    
    @keyframes glowSlide {
        0% { transform: translateX(-100%); }
        100% { transform: translateX(100%); }
    }
    
    .particle {
        position: absolute;
        border-radius: 50%;
        pointer-events: none;
        animation: particleFloat linear infinite;
    }
    
    .ripple {
        position: absolute;
        border: 2px solid rgba(0, 194, 255, 0.3);
        border-radius: 50%;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        animation: rippleExpand ease-out forwards;
    }
    
    .moving-gradient {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: -1;
        opacity: 0.3;
    }
    
    /* نافذة مخصصة */
    .custom-modal {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(15, 23, 42, 0.9);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 2000;
        opacity: 0;
        transition: opacity 0.3s ease;
        padding: 20px;
    }
    
    .custom-modal.active {
        opacity: 1;
    }
    
    .custom-modal-content {
        background: var(--pure-white);
        border-radius: var(--radius-lg);
        max-width: 500px;
        width: 100%;
        max-height: 80vh;
        overflow-y: auto;
        transform: translateY(30px);
        transition: transform 0.3s ease;
        box-shadow: var(--shadow-strong);
    }
    
    .custom-modal.active .custom-modal-content {
        transform: translateY(0);
    }
    
    .custom-modal-header {
        padding: 20px;
        border-bottom: 1px solid var(--light-gray);
        display: flex;
        justify-content: space-between;
        align-items: center;
    }
    
    .custom-modal-header h3 {
        margin: 0;
        color: var(--dark-charcoal);
        display: flex;
        align-items: center;
        gap: 10px;
    }
    
    .custom-modal-close {
        background: none;
        border: none;
        font-size: 1.5rem;
        color: var(--soft-gray);
        cursor: pointer;
        width: 30px;
        height: 30px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 50%;
        transition: all var(--transition-normal);
    }
    
    .custom-modal-close:hover {
        background: var(--light-gray);
        color: var(--dark-charcoal);
    }
    
    .custom-modal-body {
        padding: 20px;
    }
    
    /* تأثيرات استجابة للهاتف */
    @media (max-width: 768px) {
        .mouse-glow,
        .click-ripple,
        .particle,
        .ripple {
            display: none;
        }
    }
`;

document.head.appendChild(style);

// تهيئة التأثيرات عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', () => {
    window.hypixelEffects = new HypixelEffects();
});

console.log("🎭 تأثيرات هايبكسل العربية جاهزة!");