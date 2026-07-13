// dashboard.js
document.addEventListener('DOMContentLoaded', () => {
    // Render Progress Chart
    const ctx = document.getElementById('progressChart');
    if(ctx) {
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                datasets: [{
                    label: 'Hours Studied',
                    data: [2, 1.5, 3, 2.5, 4, 1, 2],
                    borderColor: '#2563EB',
                    backgroundColor: 'rgba(37, 99, 235, 0.1)',
                    fill: true, tension: 0.4
                }]
            },
            options: { responsive: true, scales: { y: { beginAtZero: true } } }
        });
    }

    // Render Recommended Courses
    const courseGrid = document.getElementById('recommended-courses');
    if(courseGrid) {
        const resources = getResources().slice(0, 3);
        courseGrid.innerHTML = resources.map(r => `
            <div class="col-md-4 mb-3">
                <div class="resource-card">
                    <img src="${r.img}" class="card-img-top" alt="${r.title}">
                    <div class="resource-body">
                        <span class="badge bg-primary mb-2">${r.category}</span>
                        <h6>${r.title}</h6>
                        <a href="resources.html" class="btn btn-sm btn-outline-primary w-100 mt-2">Start Learning</a>
                    </div>
                </div>
            </div>
        `).join('');
    }

    // Render Recent Activities
    const actList = document.getElementById('recent-activities');
    if(actList) {
        const activities = [
            { icon: 'fa-check', text: 'Completed "CSS Flexbox Guide"', time: '2 hours ago' },
            { icon: 'fa-play', text: 'Started "JS ES6 Features"', time: '5 hours ago' },
            { icon: 'fa-trophy', text: 'Earned "Fast Starter" Badge', time: '1 day ago' }
        ];
        actList.innerHTML = activities.map(a => `
            <div class="activity-item">
                <div class="activity-icon"><i class="fas ${a.icon}"></i></div>
                <div><p class="mb-0" style="font-size:0.9rem">${a.text}</p><small class="text-muted">${a.time}</small></div>
            </div>
        `).join('');
    }
});