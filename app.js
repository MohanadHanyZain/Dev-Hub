// /js/app.js

(function() {
  'use strict';
  
  // ---------- GLOBAL THEME TOGGLE (dark / light + github style) ----------
  const themeToggleBtn = document.getElementById('themeToggle');
  if (themeToggleBtn) {
    // check localStorage
    const currentTheme = localStorage.getItem('devplatform-theme') || 'dark';
    if (currentTheme === 'light') {
      document.body.classList.add('light-theme');
      updateThemeIcons('light');
    } else {
      document.body.classList.remove('light-theme');
      updateThemeIcons('dark');
    }
    
    themeToggleBtn.addEventListener('click', function(e) {
      e.preventDefault();
      if (document.body.classList.contains('light-theme')) {
        document.body.classList.remove('light-theme');
        localStorage.setItem('devplatform-theme', 'dark');
        updateThemeIcons('dark');
      } else {
        document.body.classList.add('light-theme');
        localStorage.setItem('devplatform-theme', 'light');
        updateThemeIcons('light');
      }
    });
  }
  
  function updateThemeIcons(mode) {
    const btn = document.getElementById('themeToggle');
    if (!btn) return;
    const moon = btn.querySelector('.theme-icon:not(.theme-icon-light)');
    const sun = btn.querySelector('.theme-icon-light');
    if (mode === 'dark') {
      if (moon) moon.classList.remove('hide');
      if (sun) sun.classList.add('hide');
    } else {
      if (moon) moon.classList.add('hide');
      if (sun) sun.classList.remove('hide');
    }
  }
  
  // ---------- SIDEBAR COLLAPSE (persist toggle) ----------
  const sidebar = document.getElementById('sidebar');
  const sidebarToggle = document.getElementById('sidebarToggle');
  if (sidebarToggle && sidebar) {
    const isCollapsed = localStorage.getItem('sidebar-collapsed') === 'true';
    if (isCollapsed) sidebar.classList.add('collapsed');
    
    sidebarToggle.addEventListener('click', function(ev) {
      ev.preventDefault();
      sidebar.classList.toggle('collapsed');
      const collapsedNow = sidebar.classList.contains('collapsed');
      localStorage.setItem('sidebar-collapsed', collapsedNow);
    });
  }
  
  // ---------- ACTIVE NAVIGATION HIGHLIGHT (simple) ----------
  function setActiveNav() {
    const path = window.location.pathname;
    const sidebarLinks = document.querySelectorAll('.sidebar-nav a');
    sidebarLinks.forEach(link => {
      link.classList.remove('active');
      const href = link.getAttribute('href');
      // if index.html or root
      if (path.endsWith('/') && href === '/') link.classList.add('active');
      else if (path.includes(href) && href !== '/') link.classList.add('active');
      else if (path === '/' && href === '/') link.classList.add('active');
      else if (path.endsWith('index.html') && href === '/') link.classList.add('active');
    });
  }
  setActiveNav();
  
  // ---------- PLACEHOLDER UI ACTIONS (demo) ----------
  // any .download-btn shows an alert (placeholder)
  document.addEventListener('click', function(e) {
    if (e.target.classList.contains('download-btn')) {
      e.preventDefault();
      alert('📦 Demo: source code package would be downloaded (UX placeholder)');
    }
    if (e.target.classList.contains('github-theme-badge') || e.target.closest('.github-theme-badge')) {
      // also trigger theme maybe, but main button does it.
    }
  });
  
  // ---------- MINOR: COLLAPSE SIDEBAR ON MOBILE AFTER CLICK (if needed) ----------
  function handleResponsive() {
    if (window.innerWidth < 768) {
      // on mobile we may want sidebar initially collapsed? optional, but we have toggle
    }
  }
  window.addEventListener('resize', handleResponsive);
  handleResponsive();
  
  // emulation of empty nav placeholder: fix for repeated navbar/footer (static placeholders on each page)
  // replicate navbar from index? we use identical static HTML on each page, no JS needed. 
  // but we need to unify theme toggle across pages (already works)
  
})();



window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    const progressBar = document.getElementById('progress-bar');
    
    // محاكاة تحميل بسيط
    progressBar.style.width = '100%';
    
    setTimeout(() => {
        loader.classList.add('loader-hide');
        // إضافة كلاس الأنيميشن للمحتوى الرئيسي
        document.querySelector('main').classList.add('page-fade-in');
    }, 800); // وقت الانتظار قبل دخول الموقع
});

// تأثير عند الضغط على الروابط للتنقل بنعومة
document.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', e => {
        if (link.href.includes(window.location.origin) && !link.href.includes('#')) {
            e.preventDefault();
            document.body.style.opacity = '0';
            document.body.style.transition = 'opacity 0.4s ease';
            setTimeout(() => {
                window.location.href = link.href;
            }, 400);
        }
    });
});