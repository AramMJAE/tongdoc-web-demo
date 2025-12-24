/**
 * TongDoc Demo - Main JavaScript
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initMobileMenu();
    initCarousel();
    initPortfolioFilter();
    initPortfolioModal();
    initContactForm();
    initSmoothScroll();
});

/**
 * Mobile Menu Toggle
 */
function initMobileMenu() {
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('.nav');

    if (menuBtn && nav) {
        menuBtn.addEventListener('click', function() {
            nav.classList.toggle('active');

            // Toggle hamburger animation
            const spans = menuBtn.querySelectorAll('span');
            spans.forEach((span, index) => {
                if (nav.classList.contains('active')) {
                    if (index === 0) span.style.transform = 'rotate(45deg) translate(5px, 5px)';
                    if (index === 1) span.style.opacity = '0';
                    if (index === 2) span.style.transform = 'rotate(-45deg) translate(7px, -6px)';
                } else {
                    span.style.transform = '';
                    span.style.opacity = '';
                }
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!nav.contains(e.target) && !menuBtn.contains(e.target)) {
                nav.classList.remove('active');
                const spans = menuBtn.querySelectorAll('span');
                spans.forEach(span => {
                    span.style.transform = '';
                    span.style.opacity = '';
                });
            }
        });
    }
}

/**
 * Carousel Functionality
 */
function initCarousel() {
    const carousel = document.querySelector('.carousel');
    if (!carousel) return;

    const inner = carousel.querySelector('.carousel-inner');
    const items = carousel.querySelectorAll('.carousel-item');
    const prevBtn = carousel.querySelector('.carousel-btn.prev');
    const nextBtn = carousel.querySelector('.carousel-btn.next');
    const indicators = carousel.querySelectorAll('.indicator');

    let currentSlide = 0;
    const totalSlides = items.length;
    let autoSlideInterval;

    function goToSlide(index) {
        if (index < 0) index = totalSlides - 1;
        if (index >= totalSlides) index = 0;

        currentSlide = index;
        inner.style.transform = `translateX(-${currentSlide * 100}%)`;

        // Update indicators
        indicators.forEach((ind, i) => {
            ind.classList.toggle('active', i === currentSlide);
        });
    }

    function nextSlide() {
        goToSlide(currentSlide + 1);
    }

    function prevSlide() {
        goToSlide(currentSlide - 1);
    }

    function startAutoSlide() {
        autoSlideInterval = setInterval(nextSlide, 5000);
    }

    function stopAutoSlide() {
        clearInterval(autoSlideInterval);
    }

    // Event Listeners
    if (prevBtn) prevBtn.addEventListener('click', () => { stopAutoSlide(); prevSlide(); startAutoSlide(); });
    if (nextBtn) nextBtn.addEventListener('click', () => { stopAutoSlide(); nextSlide(); startAutoSlide(); });

    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            stopAutoSlide();
            goToSlide(index);
            startAutoSlide();
        });
    });

    // Touch/Swipe support
    let touchStartX = 0;
    let touchEndX = 0;

    carousel.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
        stopAutoSlide();
    });

    carousel.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
        startAutoSlide();
    });

    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;

        if (diff > swipeThreshold) {
            nextSlide();
        } else if (diff < -swipeThreshold) {
            prevSlide();
        }
    }

    // Start auto-slide
    startAutoSlide();

    // Pause on hover
    carousel.addEventListener('mouseenter', stopAutoSlide);
    carousel.addEventListener('mouseleave', startAutoSlide);
}

/**
 * Portfolio Filter
 */
function initPortfolioFilter() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    if (filterBtns.length === 0) return;

    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            const filter = this.dataset.filter;

            // Filter items
            portfolioItems.forEach(item => {
                const category = item.dataset.category;

                if (filter === 'all' || category === filter) {
                    item.style.display = 'block';
                    item.style.animation = 'fadeIn 0.5s ease';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
}

/**
 * Portfolio Modal
 */
const portfolioData = {
    1: {
        image: 'images/portfolio-1.svg',
        category: '문서작성',
        title: '기업 사업계획서',
        description: '스타트업 투자유치를 위한 사업계획서를 전문적으로 작성하였습니다. 사업 모델, 시장 분석, 재무 계획 등을 포함한 종합적인 문서를 제작하여 성공적인 투자 유치에 기여하였습니다.',
        duration: '2주',
        client: 'A 스타트업',
        scope: '사업계획서 작성, 발표자료 제작'
    },
    2: {
        image: 'images/portfolio-2.svg',
        category: '번역',
        title: '기술문서 번역',
        description: 'IT 솔루션 관련 기술문서의 영한 번역을 수행하였습니다. 전문 용어의 정확한 번역과 문맥에 맞는 자연스러운 표현으로 높은 품질의 번역물을 제공하였습니다.',
        duration: '1개월',
        client: 'B 테크 기업',
        scope: '기술문서 영한 번역 100페이지'
    },
    3: {
        image: 'images/portfolio-3.svg',
        category: '감수',
        title: '학술논문 감수',
        description: '의학 분야 SCI 논문의 전문가 감수를 진행하였습니다. 논문의 논리적 구조, 연구 방법론, 통계 분석 등을 검토하여 학술적 완성도를 높였습니다.',
        duration: '2주',
        client: 'C 대학병원',
        scope: '논문 구조 검토, 학술 표현 감수'
    },
    4: {
        image: 'images/portfolio-4.svg',
        category: '문서작성',
        title: '제품 매뉴얼',
        description: '전자제품 사용자를 위한 상세한 사용 매뉴얼을 제작하였습니다. 사용자 친화적인 구성과 명확한 설명으로 제품 사용성을 높이는 데 기여하였습니다.',
        duration: '3주',
        client: 'D 전자',
        scope: '사용자 매뉴얼, 빠른 시작 가이드'
    },
    5: {
        image: 'images/portfolio-5.svg',
        category: '번역',
        title: '법률문서 번역',
        description: '국제 비즈니스 계약서의 영한/한영 번역을 수행하였습니다. 법률 전문 번역가의 정확한 번역으로 계약 내용의 완벽한 전달을 보장하였습니다.',
        duration: '1주',
        client: 'E 법률사무소',
        scope: '계약서 양방향 번역'
    },
    6: {
        image: 'images/portfolio-6.svg',
        category: '감수',
        title: '마케팅 자료 감수',
        description: '글로벌 마케팅 캠페인을 위한 자료의 현지화 감수를 진행하였습니다. 문화적 맥락을 고려한 표현 수정으로 효과적인 마케팅 커뮤니케이션을 지원하였습니다.',
        duration: '1주',
        client: 'F 글로벌 기업',
        scope: '마케팅 자료 검토 및 현지화'
    }
};

function initPortfolioModal() {
    const modal = document.getElementById('portfolioModal');
    if (!modal) return;

    const closeBtn = modal.querySelector('.modal-close');

    closeBtn.addEventListener('click', closePortfolioModal);

    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closePortfolioModal();
        }
    });

    // ESC key to close
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closePortfolioModal();
        }
    });
}

function openPortfolioModal(id) {
    const modal = document.getElementById('portfolioModal');
    const data = portfolioData[id];

    if (!modal || !data) return;

    document.getElementById('modalImage').src = data.image;
    document.getElementById('modalImage').alt = data.title;
    document.getElementById('modalCategory').textContent = data.category;
    document.getElementById('modalTitle').textContent = data.title;
    document.getElementById('modalDescription').textContent = data.description;
    document.getElementById('modalDuration').textContent = data.duration;
    document.getElementById('modalClient').textContent = data.client;
    document.getElementById('modalScope').textContent = data.scope;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closePortfolioModal() {
    const modal = document.getElementById('portfolioModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

/**
 * Contact Form
 */
function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        // Basic validation
        const firstName = document.getElementById('firstName').value.trim();
        const lastName = document.getElementById('lastName').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();
        const privacy = document.getElementById('privacy').checked;

        if (!firstName || !lastName || !email || !message) {
            alert('필수 항목을 모두 입력해주세요.');
            return;
        }

        if (!isValidEmail(email)) {
            alert('올바른 이메일 주소를 입력해주세요.');
            return;
        }

        if (!privacy) {
            alert('개인정보 수집 및 이용에 동의해주세요.');
            return;
        }

        // Simulate form submission
        showSuccessModal();
        form.reset();
    });
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showSuccessModal() {
    const modal = document.getElementById('successModal');
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeSuccessModal() {
    const modal = document.getElementById('successModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

/**
 * Smooth Scroll for Anchor Links
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;

            e.preventDefault();
            const target = document.querySelector(href);

            if (target) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Add fadeIn animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
    }
`;
document.head.appendChild(style);

// Expose functions globally for inline onclick handlers
window.openPortfolioModal = openPortfolioModal;
window.closePortfolioModal = closePortfolioModal;
window.closeSuccessModal = closeSuccessModal;
