// resources.js
document.addEventListener('DOMContentLoaded', () => {
    let resources = getResources();
    const grid = document.getElementById('resources-grid');
    const pagination = document.getElementById('pagination');
    let currentPage = 1;
    const perPage = 6;

    function applyFilters() {
        const search = document.getElementById('search-resources').value.toLowerCase();
        const cat = document.getElementById('filter-category').value;
        const type = document.getElementById('filter-type').value;
        const diff = document.getElementById('filter-difficulty').value;

        return resources.filter(r => {
            let matchSearch = r.title.toLowerCase().includes(search);
            let matchCat = !cat || r.category === cat;
            let matchType = !type || r.type === type;
            let matchDiff = !diff || r.difficulty === diff;
            return matchSearch && matchCat && matchType && matchDiff;
        });
    }

    function render() {
        let filtered = applyFilters();
        let totalPages = Math.ceil(filtered.length / perPage);
        if(currentPage > totalPages) currentPage = 1;
        let start = (currentPage - 1) * perPage;
        let paginated = filtered.slice(start, start + perPage);

        grid.innerHTML = paginated.length ? paginated.map(r => `
            <div class="col-md-4 col-sm-6 mb-4">
                <div class="resource-card">
                    <img src="${r.img}" alt="${r.title}">
                    <div class="resource-body">
                        <div class="d-flex justify-content-between mb-2">
                            <span class="badge bg-primary">${r.category}</span>
                            <span class="badge ${r.difficulty==='Beginner'?'bg-success':r.difficulty==='Intermediate'?'bg-warning':'bg-danger'}">${r.difficulty}</span>
                        </div>
                        <h5 class="card-title">${r.title}</h5>
                        <p class="text-muted"><i class="fas fa-file-alt me-1"></i>${r.type}</p>
                        <a href="#" class="btn btn-sm btn-outline-primary w-100">View Resource</a>
                    </div>
                </div>
            </div>
        `).join('') : '<div class="col-12 text-center"><p>No resources found matching your criteria.</p></div>';

        // Pagination
        pagination.innerHTML = '';
        for(let i=1; i<=totalPages; i++) {
            pagination.innerHTML += `<li class="page-item ${i===currentPage?'active':''}"><a class="page-link" href="#">${i}</a></li>`;
        }
        pagination.querySelectorAll('.page-link').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                currentPage = parseInt(e.target.innerText);
                render();
            });
        });
    }

    // Event Listeners for filters
    ['search-resources', 'filter-category', 'filter-type', 'filter-difficulty'].forEach(id => {
        document.getElementById(id).addEventListener('input', render);
        document.getElementById(id).addEventListener('change', render);
    });

    document.getElementById('clear-filters').addEventListener('click', () => {
        document.getElementById('search-resources').value = '';
        document.getElementById('filter-category').value = '';
        document.getElementById('filter-type').value = '';
        document.getElementById('filter-difficulty').value = '';
        render();
    });

    render();
});