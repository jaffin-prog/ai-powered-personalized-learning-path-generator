// learning-path.js
document.addEventListener('DOMContentLoaded', () => {
    const pathContainer = document.querySelector('.learning-path-modules');
    if(!pathContainer) return;

    // Simple AI Logic based on hardcoded or assessment data
    const user = getCurrentUser();
    let path = [
        { title: "HTML Fundamentals", status: "completed", lessons: 5, completed: 5 },
        { title: "CSS Styling", status: "completed", lessons: 6, completed: 6 },
        { title: "JavaScript Essentials", status: "active", lessons: 5, completed: 2 },
        { title: "Advanced JavaScript & OOP", status: "locked", lessons: 5, completed: 0 },
        { title: "React Fundamentals", status: "locked", lessons: 6, completed: 0 },
        { title: "Node.js & Express", status: "locked", lessons: 5, completed: 0 },
        { title: "Database (SQL/NoSQL)", status: "locked", lessons: 4, completed: 0 },
        { title: "Final Capstone Project", status: "locked", lessons: 1, completed: 0 }
    ];

    // Calculate overall progress
    let totalLessons = path.reduce((a,b) => a + b.lessons, 0);
    let completedLessons = path.reduce((a,b) => a + b.completed, 0);
    let pct = Math.round((completedLessons / totalLessons) * 100);
    document.querySelector('.progress-value').innerText = pct + '%';

    pathContainer.innerHTML = path.map((mod, i) => {
        let modPct = Math.round((mod.completed / mod.lessons) * 100);
        let statusClass = mod.status === 'completed' ? 'completed' : mod.status === 'active' ? 'active' : '';
        let badgeHtml = mod.status === 'completed' ? '<span class="badge bg-success">Completed</span>' : 
                        mod.status === 'active' ? '<span class="badge bg-primary">In Progress</span>' : 
                        '<span class="badge bg-secondary">Not Started</span>';

        return `
        <div class="path-module mb-4">
            <div class="module-header" data-bs-toggle="collapse" data-bs-target="#dyn-mod-${i}">
                <div class="d-flex align-items-center">
                    <div class="module-number ${statusClass}">${i + 1}</div>
                    <div class="module-info"><h5>${mod.title}</h5><p>Module ${i + 1}</p></div>
                </div>
                <div class="module-status d-flex align-items-center gap-2">${badgeHtml}<i class="fas fa-chevron-down"></i></div>
            </div>
            <div class="collapse ${mod.status === 'active' || mod.status === 'completed' ? 'show' : ''}" id="dyn-mod-${i}">
                <div class="module-content">
                    <div class="module-progress mb-3">
                        <div class="progress"><div class="progress-bar ${mod.status==='completed'?'bg-success':'bg-primary'}" style="width: ${modPct}%"></div></div>
                        <small class="text-muted">${mod.completed}/${mod.lessons} lessons completed</small>
                    </div>
                    <div class="lesson-list">
                        ${Array(mod.lessons).fill(0).map((_, j) => {
                            let isDone = j < mod.completed;
                            let isCurrent = !isDone && j === mod.completed && mod.status === 'active';
                            let isLocked = !isDone && !isCurrent;
                            let icon = isDone ? '<i class="fas fa-check-circle text-success"></i>' : 
                                       isCurrent ? '<i class="fas fa-play-circle text-primary"></i>' : 
                                       '<i class="fas fa-lock text-muted"></i>';
                            let btn = isDone ? `<a href="resources.html" class="btn btn-sm btn-outline-primary">Review</a>` :
                                      isCurrent ? `<a href="resources.html" class="btn btn-sm btn-primary">Continue</a>` :
                                      `<button class="btn btn-sm btn-outline-secondary" disabled>Locked</button>`;
                            return `<div class="lesson-item ${isCurrent?'active':''}"><div class="lesson-icon">${icon}</div><div class="lesson-info"><h6>Lesson ${j + 1}</h6><small>15 min • Video</small></div><div class="lesson-actions">${btn}</div></div>`;
                        }).join('')}
                    </div>
                </div>
            </div>
        </div>`;
    }).join('');
});