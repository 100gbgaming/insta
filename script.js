// Tab Switching
function showTab(e, id) {
    document.querySelectorAll('.content-pane').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    e.currentTarget.classList.add('active');
}

// Sub-Tab Switching
function showSub(e, id) {
    document.querySelectorAll('.sub-pane').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.pill').forEach(b => b.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    e.currentTarget.classList.add('active');
}

// Data Sets
const datasets = {
    sources: [{l: 'Profile', v: '43.0%'}, {l: 'Reels tab', v: '35.8%'}, {l: 'Feed', v: '17.1%'}, {l: 'Explore', v: '3.2%'}],
    age: [{l: '13-17', v: '18.9%'}, {l: '18-24', v: '56.1%'}, {l: '25-34', v: '19.9%'}, {l: '35-44', v: '2.8%'}],
    country: [{l: 'India', v: '94.5%'}, {l: 'Canada', v: '1.3%'}, {l: 'Pakistan', v: '0.9%'}, {l: 'US', v: '0.8%'}],
    gender: [{l: 'Men', v: '96.4%'}, {l: 'Women', v: '3.6%'}]
};

// Render List Helper
function render(id, items) {
    const el = document.getElementById(id);
    if (!el) return;
    el.innerHTML = items.map(i => `
        <div class="bar-row">
            <label>${i.l}</label>
            <div class="bar-bg"><div class="bar-fill pink" style="width:${i.v}"></div></div>
            <span>${i.v}</span>
        </div>`).join('');
}

document.addEventListener('DOMContentLoaded', () => {
    render('sources-list', datasets.sources);
    render('age-view', datasets.age);
    render('country-view', datasets.country);
    render('gender-view', datasets.gender);

    // Initializing Chart
    new Chart(document.getElementById('retentionChart'), {
        type: 'line',
        data: {
            labels: ['0:00', '0:05', '0:10', '0:14'],
            datasets: [{
                data: [100, 80, 40, 25],
                borderColor: '#D62976',
                borderWidth: 3,
                tension: 0.4,
                pointRadius: 0
            }]
        },
        options: {
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                y: { min: 0, max: 100, ticks: { stepSize: 50, callback: v => v + '%' } },
                x: { grid: { display: false } }
            }
        }
    });
});
