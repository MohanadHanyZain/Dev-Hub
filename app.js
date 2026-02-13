// الانتظار حتى يتم تحميل الصفحة بالكامل
window.addEventListener('load', () => {
    const loader = document.getElementById('main-loader');
    const progressBar = document.getElementById('loader-progress');
    
    // تحريك شريط التحميل
    if(progressBar) progressBar.style.width = '100%';
    
    // إخفاء الشاشة بعد 800 مللي ثانية
    setTimeout(() => {
        if(loader) {
            loader.classList.add('loader-hide');
            // تفعيل أنيميشن الدخول للمحتوى الرئيسي
            document.querySelector('main').classList.add('page-fade-in');
        }
    }, 800);
});

// وظائف القائمة الجانبية (Drawer)
const menuBtn = document.getElementById('menu-toggle-btn');
const closeBtn = document.getElementById('close-drawer');
const sideDrawer = document.getElementById('side-drawer');
const overlay = document.getElementById('drawer-overlay');

function toggleMenu() {
    sideDrawer.classList.toggle('drawer-hidden');
    overlay.classList.toggle('hidden');
}

if(menuBtn) menuBtn.addEventListener('click', toggleMenu);
if(closeBtn) closeBtn.addEventListener('click', toggleMenu);
if(overlay) overlay.addEventListener('click', toggleMenu);

// تحديث التاريخ تلقائياً
const dateElement = document.getElementById('display-date');
if(dateElement) {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    dateElement.textContent = new Date().toLocaleDateString('en-US', options);
}