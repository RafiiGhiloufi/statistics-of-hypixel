// هايبكسل العربية - الإصدار الجديد
// المطور: رفيع

// البيانات
const SITE_DATA = {
    version: '2.0.0',
    lastUpdate: '2024-03-20',
    developer: 'رفيع',
    contactEmail: 'ref3e@example.com',
    discordTag: 'Ref3e#1234',
    twitter: '@Ref3e_Analyst'
};

// تهيئة الموقع
function initSite() {
    console.log(`🎮 هايبكسل العربية v${SITE_DATA.version} - بواسطة ${SITE_DATA.developer}`);
    
    // إخفاء شاشة التحميل
    setTimeout(() => {
        document.querySelector('.loading-screen').style.opacity = '0';
        setTimeout(() => {
            document.querySelector('.loading-screen').style.display = 'none';
        }, 500);
    }, 2000);
    
    // إعداد الموقع
    setupNavigation();
    setupTheme();
    setupCounters();
    setupCharts();
    setupStats();
    setupArticles();
    setupTabs();
    setupContactForm();
    setupEffects();
    setupScrollAnimations();
    
    // تحديث التاريخ
    updateCurrentDate();
}

// إعداد التنقل
function setupNavigation() {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // تبديل القائمة
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            navToggle.innerHTML = navMenu.classList.contains('active') 
                ? '<i class="fas fa-times"></i>' 
                : '<i class="fas fa-bars"></i>';
        });
    }
    
    // إغلاق القائمة عند النقر على رابط
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            if (navToggle) {
                navToggle.innerHTML = '<i class="fas fa-bars"></i>';
            }
            
            // إضافة تأثير للنقر
            link.style.transform = 'scale(0.95)';
            setTimeout(() => {
                link.style.transform = '';
            }, 200);
        });
    });
    
    // تتبع التمرير لتغيير الرابط النشط
    window.addEventListener('scroll', () => {
        const sections = document.querySelectorAll('section[id]');
        const scrollY = window.pageYOffset + 100;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop;
            const sectionId = section.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => link.classList.remove('active'));
                const activeLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
                if (activeLink) activeLink.classList.add('active');
            }
        });
    });
}

// إعداد السمة
function setupTheme() {
    const themeToggle = document.getElementById('themeToggle');
    const savedTheme = localStorage.getItem('theme') || 'light';
    
    // تطبيق السمة المحفوظة
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
    
    // تبديل السمة
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';
            
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            updateThemeIcon(newTheme);
            
            // تأثير التحول
            document.body.style.transition = 'background-color 0.5s ease';
            setTimeout(() => {
                document.body.style.transition = '';
            }, 500);
        });
    }
}

function updateThemeIcon(theme) {
    const icon = document.querySelector('#themeToggle i');
    if (icon) {
        icon.className = theme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
    }
}

// العدادات المتحركة
function setupCounters() {
    const counters = document.querySelectorAll('.counter');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-target'));
                animateCounter(counter, target);
                observer.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element, target) {
    let current = 0;
    const increment = target / 100;
    const duration = 2000;
    const stepTime = duration / 100;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target.toFixed(1);
            clearInterval(timer);
        } else {
            element.textContent = current.toFixed(1);
        }
    }, stepTime);
}

// المخططات
function setupCharts() {
    // مخطط المنصات
    const platformCtx = document.getElementById('platformChart');
    if (platformCtx) {
        new Chart(platformCtx.getContext('2d'), {
            type: 'doughnut',
            data: {
                labels: ['يوتيوب', 'ديسكورد', 'تويتش', 'تيك توك', 'أخرى'],
                datasets: [{
                    data: [35, 28, 18, 12, 7],
                    backgroundColor: [
                        '#FF0000',
                        '#7289DA',
                        '#9146FF',
                        '#000000',
                        '#666666'
                    ],
                    borderWidth: 2,
                    borderColor: '#FFFFFF'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        rtl: true,
                        labels: {
                            color: getComputedStyle(document.documentElement).getPropertyValue('--dark-charcoal'),
                            font: {
                                family: 'Cairo',
                                size: 12
                            },
                            padding: 20
                        }
                    }
                },
                cutout: '65%',
                animation: {
                    animateScale: true,
                    animateRotate: true,
                    duration: 2000
                }
            }
        });
    }
    
    // مخطط الألعاب
    const gamesCtx = document.getElementById('gamesChart');
    if (gamesCtx) {
        new Chart(gamesCtx.getContext('2d'), {
            type: 'bar',
            data: {
                labels: ['BedWars', 'SkyBlock', 'SkyWars', 'Murder Mystery', 'Build Battle'],
                datasets: [{
                    label: 'نسبة اللاعبين',
                    data: [40, 25, 15, 12, 8],
                    backgroundColor: [
                        '#FF5555',
                        '#55FF55',
                        '#5555FF',
                        '#FFAA00',
                        '#AA00AA'
                    ],
                    borderWidth: 0,
                    borderRadius: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                indexAxis: 'y',
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    x: {
                        beginAtZero: true,
                        max: 50,
                        grid: {
                            color: 'rgba(0, 0, 0, 0.1)'
                        },
                        ticks: {
                            callback: value => value + '%'
                        }
                    },
                    y: {
                        grid: {
                            display: false
                        }
                    }
                },
                animation: {
                    duration: 2000
                }
            }
        });
        
        // تحديث قائمة الألعاب
        updateGamesList();
    }
    
    // مخططات التحليل
    setupAnalysisCharts();
}

function updateGamesList() {
    const gamesList = document.querySelector('.games-list');
    if (!gamesList) return;
    
    const games = [
        { name: 'BedWars', percent: 40, color: '#FF5555' },
        { name: 'SkyBlock', percent: 25, color: '#55FF55' },
        { name: 'SkyWars', percent: 15, color: '#5555FF' },
        { name: 'Murder Mystery', percent: 12, color: '#FFAA00' },
        { name: 'Build Battle', percent: 8, color: '#AA00AA' }
    ];
    
    gamesList.innerHTML = games.map(game => `
        <div class="game-item" data-game="${game.name}">
            <div class="game-name">${game.name}</div>
            <div class="game-popularity">
                <div class="popularity-bar">
                    <div class="popularity-fill" style="width: ${game.percent}%; background: ${game.color};"></div>
                </div>
                <div class="popularity-percent">${game.percent}%</div>
            </div>
        </div>
    `).join('');
}

function setupAnalysisCharts() {
    // مخطط الجنس
    const genderCtx = document.getElementById('genderChart');
    if (genderCtx) {
        new Chart(genderCtx.getContext('2d'), {
            type: 'pie',
            data: {
                labels: ['ذكور', 'إناث'],
                datasets: [{
                    data: [85, 15],
                    backgroundColor: ['#00C2FF', '#FF6B35'],
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }
    
    // مخطط المناطق
    const regionCtx = document.getElementById('regionChart');
    if (regionCtx) {
        new Chart(regionCtx.getContext('2d'), {
            type: 'polarArea',
            data: {
                labels: ['السعودية', 'مصر', 'الإمارات', 'الجزائر', 'المغرب'],
                datasets: [{
                    data: [35, 25, 15, 12, 13],
                    backgroundColor: [
                        '#006400',
                        '#C8102E',
                        '#FF0000',
                        '#007A3D',
                        '#C1272D'
                    ]
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false
            }
        });
    }
    
    // مخطط العمر
    const ageCtx = document.getElementById('ageChart');
    if (ageCtx) {
        new Chart(ageCtx.getContext('2d'), {
            type: 'line',
            data: {
                labels: ['13-15', '16-18', '19-21', '22-24', '25+'],
                datasets: [{
                    label: 'عدد اللاعبين',
                    data: [15, 30, 25, 20, 10],
                    borderColor: '#00C2FF',
                    backgroundColor: 'rgba(0, 194, 255, 0.1)',
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }
}

// الإحصائيات
function setupStats() {
    const stats = [
        {
            icon: 'fas fa-users',
            value: '4.2M+',
            label: 'لاعب عربي نشط',
            desc: 'تقدير بناءً على بيانات 2024'
        },
        {
            icon: 'fas fa-money-bill-wave',
            value: '$120M+',
            label: 'قيمة السوق السنوية',
            desc: 'إيرادات محتملة من العالم العربي'
        },
        {
            icon: 'fas fa-video',
            value: '200+',
            label: 'قناة يوتيوب عربية',
            desc: 'تنتج محتوى عن هايبكسل'
        },
        {
            icon: 'fas fa-eye',
            value: '150M+',
            label: 'مشاهدة شهرية',
            desc: 'على المحتوى العربي'
        },
        {
            icon: 'fab fa-discord',
            value: '50+',
            label: 'سيرفر ديسكورد',
            desc: 'مخصص للاعبين العرب'
        },
        {
            icon: 'fas fa-chart-line',
            value: '25%',
            label: 'معدل النمو السنوي',
            desc: 'أعلى من المعدل العالمي'
        }
    ];
    
    const statsGrid = document.querySelector('.stats-grid');
    if (statsGrid) {
        statsGrid.innerHTML = stats.map((stat, index) => `
            <div class="stat-card" style="animation-delay: ${index * 0.1}s">
                <div class="stat-card-icon">
                    <i class="${stat.icon}"></i>
                </div>
                <div class="stat-card-value">${stat.value}</div>
                <div class="stat-card-label">${stat.label}</div>
                <div class="stat-card-desc">${stat.desc}</div>
            </div>
        `).join('');
    }
}

// المقالات
function setupArticles() {
    const articles = [
        {
            category: 'تحليل سوق',
            title: 'السوق العربي للألعاب: فرص غير مستغلة',
            excerpt: 'دراسة متعمقة عن حجم سوق الألعاب في العالم العربي وإمكانيات النمو.',
            date: '15 مارس 2024',
            readTime: '5 دقائق'
        },
        {
            category: 'سلوك اللاعب',
            title: 'كيف يلعب العرب في هايبكسل؟',
            excerpt: 'تحليل سلوك اللاعب العربي وأنماط اللعب المختلفة.',
            date: '10 مارس 2024',
            readTime: '7 دقائق'
        },
        {
            category: 'إستراتيجية',
            title: 'خطة التوطين للشرق الأوسط',
            excerpt: 'كيف يمكن لـهايبكسل التوسع في السوق العربي بنجاح.',
            date: '5 مارس 2024',
            readTime: '8 دقائق'
        },
        {
            category: 'تحليل تقني',
            title: 'أداء السيرفرات في المنطقة',
            excerpt: 'دراسة تقنية عن أداء سيرفرات هايبكسل في الشرق الأوسط.',
            date: '1 مارس 2024',
            readTime: '6 دقائق'
        },
        {
            category: 'تسويق',
            title: 'إستراتيجية التسويق للمجتمع العربي',
            excerpt: 'كيفية التواصل الفعال مع اللاعب العربي.',
            date: '25 فبراير 2024',
            readTime: '5 دقائق'
        },
        {
            category: 'إحصائيات',
            title: 'أرقام وحقائق عن اللاعبين العرب',
            excerpt: 'إحصائيات حديثة تجيب على كل التساؤلات.',
            date: '20 فبراير 2024',
            readTime: '4 دقائق'
        }
    ];
    
    const articlesGrid = document.querySelector('.articles-grid');
    if (articlesGrid) {
        articlesGrid.innerHTML = articles.map(article => `
            <div class="article-card">
                <div class="article-image">
                    <span class="article-category">${article.category}</span>
                </div>
                <div class="article-content">
                    <h3 class="article-title">${article.title}</h3>
                    <p class="article-excerpt">${article.excerpt}</p>
                    <div class="article-meta">
                        <span class="article-date">${article.date}</span>
                        <span class="article-read-time">${article.readTime} قراءة</span>
                    </div>
                </div>
            </div>
        `).join('');
    }
}

// التبويبات
function setupTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const tabId = button.getAttribute('data-tab');
            
            // تحديد الأزرار النشطة
            tabButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // إظهار المحتوى النشط
            tabPanes.forEach(pane => pane.classList.remove('active'));
            document.getElementById(tabId).classList.add('active');
            
            // تأثير التحول
            button.style.transform = 'scale(0.95)';
            setTimeout(() => {
                button.style.transform = '';
            }, 200);
        });
    });
}

// نموذج الاتصال
function setupContactForm() {
    // لا شيء إضافي هنا، الدوال موجودة بالفعل
}

// التأثيرات
function setupEffects() {
    // تأثيرات الماوس
    document.addEventListener('mousemove', (e) => {
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;
        
        document.querySelectorAll('.floating-block').forEach((block, index) => {
            const speed = (index + 1) * 0.5;
            const xOffset = (x - 0.5) * 20 * speed;
            const yOffset = (y - 0.5) * 20 * speed;
            
            block.style.transform = `translate(${xOffset}px, ${yOffset}px)`;
        });
    });
    
    // تأثيرات التمرير
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        const heroBg = document.querySelector('.hero-bg');
        if (heroBg) {
            heroBg.style.transform = `translateY(${rate}px)`;
        }
    });
}

// تأثيرات التمرير للعناصر
function setupScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                
                // تأثيرات خاصة لكل قسم
                if (entry.target.id === 'stats') {
                    animateStats();
                }
            }
        });
    }, { threshold: 0.1 });
    
    // مراقبة جميع الأقسام
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
}

function animateStats() {
    const statCards = document.querySelectorAll('.stat-card');
    statCards.forEach((card, index) => {
        card.style.animation = `slideInLeft 0.6s ease ${index * 0.1}s forwards`;
        card.style.opacity = '0';
        card.style.transform = 'translateX(-30px)';
    });
}

// دالة التمرير للقسم
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const headerHeight = document.querySelector('.navbar').offsetHeight;
        const sectionTop = section.offsetTop - headerHeight;
        
        window.scrollTo({
            top: sectionTop,
            behavior: 'smooth'
        });
    }
}

// عرض نموذج الاتصال
function showContactForm() {
    scrollToSection('contact');
    
    // تأثير التركيز
    const form = document.querySelector('.contact-form');
    if (form) {
        form.style.animation = 'none';
        setTimeout(() => {
            form.style.animation = 'pulse 1s';
        }, 10);
    }
}

// إرسال إلى هايبكسل
function sendToHypixel() {
    const email = document.getElementById('senderEmail').value;
    
    if (!email && !confirm('⚠️ لم تدخل بريدك الإلكتروني. هل تريد المتابعة؟')) {
        return;
    }
    
    // إظهار نموذج التأكيد
    showModal('messageModal');
    
    // تسجيل الحدث
    logEvent('hypixel_contact', { email: email || 'anonymous' });
    
    // محاكاة الإرسال
    setTimeout(() => {
        console.log('📧 تم إرسال التحليل إلى هايبكسل');
    }, 1000);
}

// نسخ الرسالة
function copyMessage() {
    const message = document.getElementById('message');
    message.select();
    navigator.clipboard.writeText(message.value)
        .then(() => {
            alert('✅ تم نسخ الرسالة إلى الحافظة');
            logEvent('message_copied');
        })
        .catch(err => {
            console.error('فشل النسخ:', err);
        });
}

// تعديل الرسالة
function editMessage() {
    const message = document.getElementById('message');
    message.removeAttribute('readonly');
    message.focus();
    
    // استعادة القراءة فقط بعد التعديل
    message.addEventListener('blur', function() {
        this.setAttribute('readonly', true);
    }, { once: true });
}

// تحميل التقرير
function downloadReport() {
    showModal('messageModal');
    logEvent('report_download');
    
    setTimeout(() => {
        alert('📥 سيبدأ تحميل التقرير خلال 3 ثوانٍ...');
    }, 500);
}

// فتح التقارير
function openReport(type) {
    const reports = {
        full: 'التقرير التحليلي الكامل (PDF, 45 صفحة)',
        executive: 'ملخص الإدارة التنفيذية (PDF, 10 صفحات)',
        data: 'مجموعة البيانات الخام (Excel, 5MB)',
        presentation: 'العرض التقديمي (PPT, 30 شريحة)'
    };
    
    alert(`📊 ${reports[type]} - سيتم التحضير للتحميل`);
    logEvent('report_view', { type: type });
}

// مشاركة الموقع
function shareSite() {
    const url = window.location.href;
    const title = 'هايبكسل العربية - تحليل السوق العربي';
    
    if (navigator.share) {
        navigator.share({
            title: title,
            text: 'تحليل شامل للمجتمع العربي في هايبكسل',
            url: url
        });
    } else {
        navigator.clipboard.writeText(url)
            .then(() => {
                alert('✅ تم نسخ رابط الموقع إلى الحافظة');
                logEvent('site_shared');
            });
    }
}

// التمرير للأعلى
function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// تبديل السمة
function toggleTheme() {
    document.querySelector('#themeToggle').click();
}

// إغلاق النموذج
function closeModal() {
    document.getElementById('messageModal').classList.remove('active');
}

// تحميل المزيد من المقالات
function loadMoreArticles() {
    const button = document.querySelector('.articles-cta .btn');
    button.innerHTML = '<i class="fas fa-spinner fa-spin"></i><span>جاري التحميل...</span>';
    button.disabled = true;
    
    setTimeout(() => {
        // في الواقع، هنا نحمّل مقالات جديدة من الخادم
        button.innerHTML = '<i class="fas fa-check"></i><span>تم التحميل</span>';
        setTimeout(() => {
            button.innerHTML = '<i class="fas fa-plus"></i><span>تحميل المزيد</span>';
            button.disabled = false;
        }, 1500);
        
        logEvent('articles_load_more');
    }, 2000);
}

// تحديث التاريخ الحالي
function updateCurrentDate() {
    const now = new Date();
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    const dateStr = now.toLocaleDateString('ar-SA', options);
    document.getElementById('currentDate').textContent = dateStr;
}

// تسجيل الأحداث
function logEvent(eventName, data = {}) {
    const eventData = {
        event: eventName,
        timestamp: new Date().toISOString(),
        url: window.location.href,
        ...data
    };
    
    console.log('📊 Event:', eventData);
    
    // في الإصدار الحقيقي، هنا نرسل البيانات للتحليل
    try {
        const events = JSON.parse(localStorage.getItem('site_events') || '[]');
        events.push(eventData);
        localStorage.setItem('site_events', JSON.stringify(events.slice(-50)));
    } catch (e) {
        console.error('فشل حفظ الحدث:', e);
    }
}

// تحميل ملفات التتبع
function downloadTracking() {
    alert('📄 سيتم تحميل إيصال التتبع...');
    logEvent('tracking_download');
}

// تهيئة الموقع عند التحميل
document.addEventListener('DOMContentLoaded', initSite);

// تصدير الدوال للاستخدام في HTML
window.scrollToSection = scrollToSection;
window.showContactForm = showContactForm;
window.sendToHypixel = sendToHypixel;
window.copyMessage = copyMessage;
window.editMessage = editMessage;
window.downloadReport = downloadReport;
window.openReport = openReport;
window.shareSite = shareSite;
window.scrollToTop = scrollToTop;
window.toggleTheme = toggleTheme;
window.closeModal = closeModal;
window.loadMoreArticles = loadMoreArticles;
window.downloadTracking = downloadTracking;