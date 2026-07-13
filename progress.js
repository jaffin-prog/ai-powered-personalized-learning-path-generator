// progress.js
document.addEventListener('DOMContentLoaded', () => {
    // Weekly Chart
    const wCtx = document.getElementById('weeklyChart');
    if(wCtx) {
        new Chart(wCtx, {
            type: 'bar',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                datasets: [{ label: 'Hours', data: [2, 1.5, 3, 2.5, 4, 1, 2], backgroundColor: '#2563EB', borderRadius: 5 }]
            },
            options: { responsive: true, scales: { y: { beginAtZero: true } } }
        });
    }

    // Completion Chart
    const cCtx = document.getElementById('completionChart');
    if(cCtx) {
        new Chart(cCtx, {
            type: 'doughnut',
            data: {
                labels: ['Completed', 'Remaining'],
                datasets: [{ data: [25, 75], backgroundColor: ['#22C55E', '#e2e8f0'], borderWidth: 0 }]
            },
            options: { cutout: '70%' }
        });
    }
});