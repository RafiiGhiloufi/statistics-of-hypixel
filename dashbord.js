// لوحة التحكم التفاعلية - هايبكسل العربية

// تهيئة جميع المخططات والبيانات
function initDashboard() {
    console.log("🚀 تهيئة لوحة التحكم...");
    
    // تحميل البيانات
    loadDashboardData();
    
    // إعداد المخططات
    initAllCharts();
    
    // إعداد العدادات
    initAnimatedCounters();
    
    // إعداد التفاعلات
    initDashboardInteractions();
    
    // تحديث البيانات تلقائياً
    startLiveUpdates();
}

// تحميل بيانات اللوحة
function loadDashboardData() {
    const data = window.HYPIEXEL_DATA || HYPIEXEL_DATA;
    
    // تحديث الإحصائيات الرئيسية
    updateMainStats(data.mainStats);
    
    // تحديث توزيع المنصات
    updatePlatformDistribution(data.platformDistribution);
    
    // تحديث الألعاب الشعبية
    updatePopularGames(data.popularGames);
    
    // تحديث التحليل الديموغرافي
    updateDemographics(data.demographics);
    
    // تحديث المقترحات
    updateRecommendations(data.recommendations);
    
    // تحديث التوقعات
    updateProjections(data.projections);
    
    console.log("✅ تم تحميل بيانات اللوحة");
}

// تحديث الإحصائيات الرئيسية
function updateMainStats(stats) {
    const container = document.querySelector('.stats-grid');
    if (!container) return;
    
    container.innerHTML = stats.map((stat, index) => `
        <div class="stat-card" data-stat="${stat.id}" style="--card-delay: ${index * 0.1}s">
            <div class="stat-card-icon" style="color: ${stat.color}">
                <i class="${stat.icon}"></i>
            </div>
            <div class="stat-card-value" style="color: ${stat.color}">
                ${stat.prefix}<span id="${stat.id}Value">0</span>${stat.suffix}
            </div>
            <div class="stat-card-label">${stat.label}</div>
            <div class="stat-card-desc">${stat.description}</div>
            <div class="stat-card-growth">
                <i class="fas fa-arrow-up"></i>
                <span>${stat.growth}</span>
            </div>
            <div class="stat-card-chart">
                <canvas id="${stat.id}Chart"></canvas>
            </div>
        </div>
    `).join('');
}

// تحديث توزيع المنصات
function updatePlatformDistribution(data) {
    const container = document.querySelector('.platform-details');
    if (!container) return;
    
    container.innerHTML = data.details.map(platform => `
        <div class="platform-item" data-platform="${platform.platform.toLowerCase()}">
            <div class="platform-icon">
                <i class="fab fa-${platform.platform === 'يوتيوب' ? 'youtube' : 
                                  platform.platform === 'ديسكورد' ? 'discord' : 
                                  platform.platform === 'تويتش' ? 'twitch' : 
                                  platform.platform === 'تيك توك' ? 'tiktok' : 'globe'}"></i>
            </div>
            <div class="platform-info">
                <h3>${platform.platform}</h3>
                <div class="platform-stats">
                    <span class="percentage">${platform.percentage}%</span>
                    <span class="count">${formatNumber(platform.players)} لاعب</span>
                </div>
                <div class="platform-details">
                    <div class="detail-item">
                        <i class="fas fa-star"></i>
                        <span>${platform.topCreators?.join('، ') || 'نشط جداً'}</span>
                    </div>
                    <div class="detail-item">
                        <i class="fas fa-eye"></i>
                        <span>${platform.avgViews ? formatNumber(platform.avgViews) + ' مشاهدة' : 
                               platform.activeMembers ? formatNumber(platform.activeMembers) + ' عضو' : 
                               platform.avgViewers ? formatNumber(platform.avgViewers) + ' مشاهد' : 
                               platform.avgLikes ? formatNumber(platform.avgLikes) + ' إعجاب' : 'نشاط عالي'}</span>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// تحديث الألعاب الشعبية
function updatePopularGames(data) {
    const container = document.querySelector('.games-list');
    if (!container) return;
    
    container.innerHTML = data.details.map(game => `
        <div class="game-item" data-game="${game.name.toLowerCase()}">
            <div class="game-header">
                <div class="game-name">${game.name}</div>
                <div class="game-popularity">
                    <div class="popularity-bar">
                        <div class="popularity-fill" style="width: ${game.popularity}%; background: ${getGameColor(game.name)};"></div>
                    </div>
                    <div class="popularity-percent">${game.popularity}%</div>
                </div>
            </div>
            <div class="game-details">
                <div class="detail-item">
                    <i class="fas fa-users"></i>
                    <span>${formatNumber(game.arabicPlayers)} لاعب عربي</span>
                </div>
                <div class="detail-item">
                    <i class="fas fa-clock"></i>
                    <span>${game.playTime} وقت لعب</span>
                </div>
                <div class="game-features">
                    ${game.features.map(feature => `<span class="feature-tag">${feature}</span>`).join('')}
                </div>
            </div>
        </div>
    `).join('');
}

// تحديث التحليل الديموغرافي
function updateDemographics(data) {
    // سيتم استخدامها في المخططات
    console.log("📊 بيانات ديموغرافية جاهزة:", data);
}

// تحديث المقترحات
function updateRecommendations(recommendations) {
    const container = document.querySelector('.recommendations-container');
    if (!container) return;
    
    container.innerHTML = recommendations.map(rec => `
        <div class="recommendation-category">
            <div class="category-header">
                <h3>${rec.category}</h3>
                <div class="category-meta">
                    <span class="priority priority-${rec.priority}">${rec.priority}</span>
                    <span class="timeline">${rec.timeline}</span>
                    <span class="impact">${rec.impact}</span>
                </div>
            </div>
            <div class="recommendation-items">
                ${rec.items.map(item => `
                    <div class="recommendation-item">
                        <div class="item-header">
                            <h4>${item.title}</h4>
                            <span class="effort effort-${item.effort}">${item.effort}</span>
                        </div>
                        <p class="item-desc">${item.description}</p>
                        <div class="item-result">
                            <i class="fas fa-chart-line"></i>
                            <span>نتيجة متوقعة: ${item.expectedResult}</span>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `).join('');
}

// تحديث التوقعات
function updateProjections(projections) {
    const container = document.querySelector('.projections-container');
    if (!container) return;
    
    container.innerHTML = Object.entries(projections).map(([year, data]) => `
        <div class="projection-card" data-year="${year}">
            <div class="projection-year">${year}</div>
            <div class="projection-data">
                <div class="data-item">
                    <i class="fas fa-users"></i>
                    <div class="data-content">
                        <div class="data-value">${data.players}</div>
                        <div class="data-label">لاعب</div>
                    </div>
                </div>
                <div class="data-item">
                    <i class="fas fa-money-bill-wave"></i>
                    <div class="data-content">
                        <div class="data-value">${data.revenue}</div>
                        <div class="data-label">إيرادات</div>
                    </div>
                </div>
                <div class="data-item">
                    <i class="fas fa-chart-line"></i>
                    <div class="data-content">
                        <div class="data-value">${data.growth}</div>
                        <div class="data-label">نمو</div>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// إعداد جميع المخططات
function initAllCharts() {
    const data = window.HYPIEXEL_DATA || HYPIEXEL_DATA;
    
    // مخطط توزيع المنصات
    initPlatformChart(data.platformDistribution);
    
    // مخطط الألعاب الشعبية
    initGamesChart(data.popularGames);
    
    // مخططات الإحصائيات
    data.mainStats.forEach(stat => {
        initStatChart(stat.id, stat.chartData, stat.color);
    });
    
    // مخططات الديموغرافيا
    initDemographicsCharts(data.demographics);
    
    console.log("📈 تم تهيئة جميع المخططات");
}

// مخطط توزيع المنصات
function initPlatformChart(data) {
    const ctx = document.getElementById('platformChart');
    if (!ctx) return;
    
    new Chart(ctx.getContext('2d'), {
        type: 'doughnut',
        data: {
            labels: data.labels,
            datasets: [{
                data: data.data,
                backgroundColor: data.colors,
                borderWidth: 3,
                borderColor: '#FFFFFF'
            }]
        },
        options: getChartOptions('نسبة اللاعبين حسب المنصة')
    });
}

// مخطط الألعاب الشعبية
function initGamesChart(data) {
    const ctx = document.getElementById('gamesChart');
    if (!ctx) return;
    
    new Chart(ctx.getContext('2d'), {
        type: 'bar',
        data: {
            labels: data.labels,
            datasets: [{
                label: 'شعبية اللعبة',
                data: data.data,
                backgroundColor: data.colors,
                borderRadius: 10,
                borderWidth: 0
            }]
        },
        options: {
            ...getChartOptions('الألعاب الأكثر شعبية'),
            indexAxis: 'y',
            scales: {
                x: {
                    beginAtZero: true,
                    max: 50,
                    ticks: {
                        callback: value => value + '%'
                    }
                }
            }
        }
    });
}

// مخطط الإحصائيات الفردية
function initStatChart(statId, data, color) {
    const ctx = document.getElementById(statId + 'Chart');
    if (!ctx) return;
    
    new Chart(ctx.getContext('2d'), {
        type: 'line',
        data: {
            labels: ['Q1 2023', 'Q2 2023', 'Q3 2023', 'Q4 2023'],
            datasets: [{
                data: data,
                borderColor: color,
                backgroundColor: color + '20',
                fill: true,
                tension: 0.4,
                borderWidth: 3
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: { enabled: false }
            },
            scales: {
                x: { display: false },
                y: { display: false }
            },
            elements: {
                point: { radius: 0 }
            }
        }
    });
}

// مخططات الديموغرافيا
function initDemographicsCharts(data) {
    // مخطط الجنس
    if (document.getElementById('genderChart')) {
        new Chart(document.getElementById('genderChart').getContext('2d'), {
            type: 'pie',
            data: {
                labels: data.gender.labels,
                datasets: [{
                    data: data.gender.data,
                    backgroundColor: data.gender.colors
                }]
            },
            options: getChartOptions('التوزيع الجنسي')
        });
    }
    
    // مخطط العمر
    if (document.getElementById('ageChart')) {
        new Chart(document.getElementById('ageChart').getContext('2d'), {
            type: 'bar',
            data: {
                labels: data.ageGroups.labels,
                datasets: [{
                    label: 'نسبة اللاعبين',
                    data: data.ageGroups.data,
                    backgroundColor: data.ageGroups.colors
                }]
            },
            options: getChartOptions('التوزيع العمري')
        });
    }
    
    // مخطط المناطق
    if (document.getElementById('regionChart')) {
        new Chart(document.getElementById('regionChart').getContext('2d'), {
            type: 'polarArea',
            data: {
                labels: data.regions.labels,
                datasets: [{
                    data: data.regions.data,
                    backgroundColor: data.regions.colors
                }]
            },
            options: getChartOptions('التوزيع الجغرافي')
        });
    }
}

// خيارات المخططات العامة
function getChartOptions(title) {
    return {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'bottom',
                rtl: true,
                labels: {
                    color: getComputedStyle(document.documentElement).getPropertyValue('--dark-charcoal'),
                    font: { family: 'Cairo', size: 12 },
                    padding: 20
                }
            },
            title: {
                display: true,
                text: title,
                color: getComputedStyle(document.documentElement).getPropertyValue('--dark-charcoal'),
                font: { family: 'Cairo', size: 16, weight: 'bold' }
            }
        },
        animation: {
            duration: 2000,
            easing: 'easeOutQuart'
        }
    };
}

// العدادات المتحركة
function initAnimatedCounters() {
    const counters = document.querySelectorAll('.stat-card-value span[id$="Value"]');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const statId = counter.id.replace('Value', '');
                const data = getStatData(statId);
                
                if (data) {
                    animateValue(counter, data.value, data.prefix, data.suffix);
                    observer.unobserve(counter);
                }
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => observer.observe(counter));
}

function getStatData(statId) {
    const data = window.HYPIEXEL_DATA || HYPIEXEL_DATA;
    return data.mainStats.find(stat => stat.id === statId);
}

function animateValue(element, target, prefix = '', suffix = '') {
    let current = 0;
    const increment = target / 100;
    const duration = 2000;
    const stepTime = duration / 100;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = formatNumber(target);
            clearInterval(timer);
        } else {
            element.textContent = formatNumber(Math.floor(current));
        }
    }, stepTime);
}

// تنسيق الأرقام
function formatNumber(num) {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
    }
    if (num >= 1000) {
        return (num / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
    }
    return num.toString();
}

// الحصول على لون اللعبة
function getGameColor(gameName) {
    const colors = {
        'bedwars': '#FF5555',
        'skyblock': '#55FF55',
        'skywars': '#5555FF',
        'murder mystery': '#FFAA00',
        'build battle': '#AA00AA'
    };
    return colors[gameName.toLowerCase()] || '#666666';
}

// إعداد تفاعلات اللوحة
function initDashboardInteractions() {
    // تفاعل المنصات
    document.querySelectorAll('.platform-item').forEach(item => {
        item.addEventListener('click', function() {
            const platform = this.dataset.platform;
            showPlatformDetails(platform);
        });
    });
    
    // تفاعل الألعاب
    document.querySelectorAll('.game-item').forEach(item => {
        item.addEventListener('click', function() {
            const game = this.dataset.game;
            showGameDetails(game);
        });
    });
    
    // تفاعل الإحصائيات
    document.querySelectorAll('.stat-card').forEach(card => {
        card.addEventListener('click', function() {
            const statId = this.dataset.stat;
            showStatDetails(statId);
        });
    });
    
    console.log("🔄 تم إعداد تفاعلات اللوحة");
}

// عرض تفاصيل المنصة
function showPlatformDetails(platform) {
    const data = window.HYPIEXEL_DATA || HYPIEXEL_DATA;
    const platformData = data.platformDistribution.details.find(
        p => p.platform.toLowerCase() === platform
    );
    
    if (!platformData) return;
    
    const modalContent = `
        <div class="platform-modal">
            <h3><i class="fab fa-${platform}"></i> ${platformData.platform}</h3>
            <div class="modal-stats">
                <div class="stat">
                    <div class="stat-value">${platformData.percentage}%</div>
                    <div class="stat-label">نسبة اللاعبين</div>
                </div>
                <div class="stat">
                    <div class="stat-value">${formatNumber(platformData.players)}</div>
                    <div class="stat-label">لاعب عربي</div>
                </div>
            </div>
            <div class="modal-details">
                <h4>أبرز القنوات/السيرفرات:</h4>
                <ul>
                    ${platformData.topCreators?.map(creator => `<li>${creator}</li>`).join('') || '<li>نشط جداً</li>'}
                </ul>
                <h4>إحصائيات إضافية:</h4>
                <p>
                    ${platformData.avgViews ? `معدل المشاهدات: ${formatNumber(platformData.avgViews)}` : ''}
                    ${platformData.activeMembers ? `أعضاء نشطين: ${formatNumber(platformData.activeMembers)}` : ''}
                    ${platformData.avgViewers ? `مشاهدين مباشرين: ${formatNumber(platformData.avgViewers)}` : ''}
                    ${platformData.avgLikes ? `إعجابات: ${formatNumber(platformData.avgLikes)}` : ''}
                </p>
            </div>
        </div>
    `;
    
    showCustomModal(modalContent, `${platformData.platform} - تحليل مفصل`);
}

// عرض تفاصيل اللعبة
function showGameDetails(game) {
    const data = window.HYPIEXEL_DATA || HYPIEXEL_DATA;
    const gameData = data.popularGames.details.find(
        g => g.name.toLowerCase() === game
    );
    
    if (!gameData) return;
    
    const modalContent = `
        <div class="game-modal">
            <h3>${gameData.name}</h3>
            <div class="game-stats">
                <div class="stat">
                    <div class="stat-value">${gameData.popularity}%</div>
                    <div class="stat-label">شعبية</div>
                </div>
                <div class="stat">
                    <div class="stat-value">${formatNumber(gameData.arabicPlayers)}</div>
                    <div class="stat-label">لاعب عربي</div>
                </div>
                <div class="stat">
                    <div class="stat-value">${gameData.playTime}</div>
                    <div class="stat-label">وقت لعب يومي</div>
                </div>
            </div>
            <div class="game-features">
                <h4>مميزات المجتمع العربي:</h4>
                <ul>
                    ${gameData.features.map(feature => `<li>${feature}</li>`).join('')}
                </ul>
            </div>
            <div class="game-insights">
                <h4>تحليل:</h4>
                <p>هذه اللعبة تحتل المركز ${getGameRank(gameData.name)} في الشعبية بين اللاعبين العرب، 
                مع تفاعل عالي ومجتمع نشط.</p>
            </div>
        </div>
    `;
    
    showCustomModal(modalContent, `${gameData.name} - تحليل مفصل`);
}

function getGameRank(gameName) {
    const ranks = {
        'BedWars': 'الأول',
        'SkyBlock': 'الثاني',
        'SkyWars': 'الثالث',
        'Murder Mystery': 'الرابع',
        'Build Battle': 'الخامس'
    };
    return ranks[gameName] || 'غير معروف';
}

// عرض تفاصيل الإحصائية
function showStatDetails(statId) {
    const data = window.HYPIEXEL_DATA || HYPIEXEL_DATA;
    const statData = data.mainStats.find(s => s.id === statId);
    
    if (!statData) return;
    
    const modalContent = `
        <div class="stat-modal">
            <h3><i class="${statData.icon}"></i> ${statData.label}</h3>
            <div class="stat-main-value">
                ${statData.prefix}${formatNumber(statData.value)}${statData.suffix}
            </div>
            <div class="stat-description">${statData.description}</div>
            <div class="stat-growth">
                <i class="fas fa-arrow-up"></i>
                <span>${statData.growth}</span>
            </div>
            <div class="stat-chart-container">
                <canvas id="statDetailChart" height="150"></canvas>
            </div>
            <div class="stat-insights">
                <h4>تحليل:</h4>
                <p>هذه الإحصائية تظهر ${getStatInsight(statId)}</p>
            </div>
        </div>
    `;
    
    showCustomModal(modalContent, `${statData.label} - تحليل مفصل`);
}

function getStatInsight(statId) {
    const insights = {
        'totalPlayers': 'قوة المجتمع العربي الكبيرة وإمكانيات النمو الهائلة',
        'marketValue': 'قيمة السوق العالية والإمكانيات الربحية الكبيرة',
        'contentCreators': 'قاعدة داعمة قوية من صناع المحتوى',
        'monthlyViews': 'انتشار واسع وشعبية كبيرة في العالم العربي',
        'discordServers': 'مجتمعات نشطة ومنظمة تدعم اللعبة',
        'engagementRate': 'تفاعل عالي وولاء كبير من اللاعبين العرب'
    };
    return insights[statId] || 'أهمية كبيرة للمجتمع العربي';
}

// عرض نافذة مخصصة
function showCustomModal(content, title) {
    const modal = document.createElement('div');
    modal.className = 'custom-modal';
    modal.innerHTML = `
        <div class="custom-modal-content">
            <div class="custom-modal-header">
                <h3>${title}</h3>
                <button class="custom-modal-close">&times;</button>
            </div>
            <div class="custom-modal-body">
                ${content}
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // إظهار النافذة
    setTimeout(() => modal.classList.add('active'), 10);
    
    // إغلاق النافذة
    modal.querySelector('.custom-modal-close').onclick = () => {
        modal.classList.remove('active');
        setTimeout(() => modal.remove(), 300);
    };
    
    // إغلاق بالنقر خارج المحتوى
    modal.onclick = (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
            setTimeout(() => modal.remove(), 300);
        }
    };
}

// تحديث البيانات تلقائياً
function startLiveUpdates() {
    // تحديث كل 30 ثانية (في الإنتاج الحقيقي)
    setInterval(() => {
        updateLiveData();
    }, 30000);
}

function updateLiveData() {
    // في الإنتاج الحقيقي، هنا نطلب البيانات من الخادم
    console.log("🔄 تحديث البيانات الحيوية...");
    
    // محاكاة تحديث البيانات
    const growthFactor = 1 + (Math.random() * 0.02); // نمو 0-2%
    
    // تحديث العدادات
    document.querySelectorAll('.stat-card-value span[id$="Value"]').forEach(counter => {
        const current = parseInt(counter.textContent.replace(/[^0-9]/g, ''));
        const newValue = Math.floor(current * growthFactor);
        counter.textContent = formatNumber(newValue);
    });
}

// تهيئة اللوحة عند تحميل الصفحة
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initDashboard);
} else {
    initDashboard();
}

// تصدير الدوال للاستخدام
window.initDashboard = initDashboard;
window.showPlatformDetails = showPlatformDetails;
window.showGameDetails = showGameDetails;
window.showStatDetails = showStatDetails;

console.log("🎮 لوحة تحكم هايبكسل العربية جاهزة!");