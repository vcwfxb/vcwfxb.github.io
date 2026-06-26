// 导航栏滚动效果
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// 手机端菜单
function toggleMenu() {
    document.querySelector('.nav-links').classList.toggle('active');
}

// 点击导航链接后关闭手机菜单
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        document.querySelector('.nav-links').classList.remove('active');
    });
});

// 滚动渐入动画
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

// 技能条动画
const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const fills = entry.target.querySelectorAll('.skill-fill');
            fills.forEach(fill => {
                const width = fill.style.width;
                fill.style.width = '0';
                setTimeout(() => {
                    fill.style.width = width;
                }, 200);
            });
        }
    });
}, { threshold: 0.3 });

document.querySelectorAll('.skills-grid').forEach(el => skillObserver.observe(el));

// 联系表单
function sendMessage() {
    const inputs = document.querySelectorAll('.contact-form input, .contact-form textarea');
    let allFilled = true;

    inputs.forEach(input => {
        if (!input.value.trim()) {
            allFilled = false;
            input.style.borderColor = '#e74c3c';
            setTimeout(() => {
                input.style.borderColor = '#e8ddd2';
            }, 2000);
        }
    });

    if (!allFilled) {
        alert('请填写所有字段哦 ✨');
        return;
    }

    // 模拟发送
    const btn = document.querySelector('.btn-submit');
    btn.textContent = '发送中...';
    btn.disabled = true;

    setTimeout(() => {
        alert('感谢你的留言！我会尽快回复 💛');
        inputs.forEach(input => input.value = '');
        btn.textContent = '发送消息 💌';
        btn.disabled = false;
    }, 1000);
}
