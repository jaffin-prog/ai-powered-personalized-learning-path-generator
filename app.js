// app.js - Global UI functions (Sidebar, Dark Mode)
document.addEventListener('DOMContentLoaded', () => {
    // Sidebar Toggle
    const sidebar = document.getElementById('sidebar');
    const toggleBtn = document.getElementById('sidebar-toggle');
    const closeBtn = document.getElementById('sidebar-close');
    
    if(toggleBtn) toggleBtn.addEventListener('click', () => sidebar.classList.toggle('show'));
    if(closeBtn) closeBtn.addEventListener('click', () => sidebar.classList.remove('show'));

    // Dark Mode
    const themeIcon = document.getElementById('theme-icon');
    const darkSwitch = document.getElementById('dark-mode-switch');
    
    if (localStorage.getItem('darkMode') === 'true') {
        document.body.classList.add('dark-mode');
        if(themeIcon) themeIcon.classList.replace('fa-moon', 'fa-sun');
        if(darkSwitch) darkSwitch.checked = true;
    }

    const toggleTheme = () => {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        localStorage.setItem('darkMode', isDark);
        if(themeIcon) themeIcon.classList.replace(isDark ? 'fa-moon' : 'fa-sun', isDark ? 'fa-sun' : 'fa-moon');
        if(darkSwitch) darkSwitch.checked = isDark;
    };

    if(themeIcon) themeIcon.addEventListener('click', toggleTheme);
    if(darkSwitch) darkSwitch.addEventListener('change', toggleTheme);
});