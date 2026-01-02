console.log("GeoStrategy Dashboard Initialized");

// Global State
let currentState = null;

document.addEventListener('DOMContentLoaded', () => {
    fetchState();
    setupNavigation();
    setupTurnButton();
});

function setupNavigation() {
    const links = document.querySelectorAll('#sidebar-nav a');
    const sections = document.querySelectorAll('.view-section');

    links.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();

            // Visual Active State
            links.forEach(l => {
                l.classList.remove('bg-primary/10', 'border-primary');
                l.classList.add('border-transparent');
                l.querySelector('.material-symbols-outlined').classList.remove('text-primary');
                l.querySelector('.material-symbols-outlined').classList.add('text-slate-400');
            });
            e.currentTarget.classList.add('bg-primary/10', 'border-primary');
            e.currentTarget.classList.remove('border-transparent');
            e.currentTarget.querySelector('.material-symbols-outlined').classList.add('text-primary');
            e.currentTarget.querySelector('.material-symbols-outlined').classList.remove('text-slate-400');

            const target = e.currentTarget.dataset.target;
            console.log(`Navigating to ${target}`);

            // Hide all sections
            sections.forEach(s => s.classList.add('hidden'));

            // Show target section
            const targetSection = document.getElementById(`view-${target}`);
            if (targetSection) {
                targetSection.classList.remove('hidden');
            } else {
                console.warn(`Section view-${target} not found, defaulting to dashboard`);
                document.getElementById('view-dashboard').classList.remove('hidden');
            }
        });
    });
}

function setupTurnButton() {
    const btn = document.querySelector('button.bg-primary'); // The "PRÓXIMO TURNO" button
    if(btn) {
        btn.addEventListener('click', () => {
            console.log("Advancing turn...");
            fetch('/api/next_turn', { method: 'POST' })
                .then(r => r.json())
                .then(data => {
                    updateUI(data);
                })
                .catch(err => console.error(err));
        });
    }

    // Setup Action Buttons (Delegation)
    document.body.addEventListener('click', (e) => {
        if (e.target.closest('[data-action]')) {
            const btn = e.target.closest('[data-action]');
            const action = btn.dataset.action;
            const payload = btn.dataset.payload ? JSON.parse(btn.dataset.payload) : {};

            console.log(`Executing action: ${action}`, payload);

            fetch('/api/action', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ type: action, payload: payload })
            })
            .then(r => r.json())
            .then(res => {
                if (res.success) {
                    console.log("Action success:", res.message);
                    alert(res.message); // Simple feedback for now
                    fetchState(); // Refresh state to show changes
                } else {
                    console.error("Action failed:", res.message);
                    alert("Erro: " + res.message);
                }
            });
        }
    });
}

function fetchState() {
    fetch('/api/state')
        .then(r => r.json())
        .then(data => {
            updateUI(data);
        })
        .catch(err => console.error(err));
}

function updateUI(data) {
    currentState = data;
    console.log("State updated:", data);

    // Update Header Stats
    if (data.player) {
        // Date
        const dateEl = document.querySelector('.text-xl.font-bold.text-white');
        if(dateEl) dateEl.innerText = data.date;

        // Money
        const moneyEl = document.evaluate("//span[contains(text(),'Tesouro')]/following-sibling::div/span[contains(@class,'font-mono')]", document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
        if(moneyEl) moneyEl.innerText = `$${(data.player.money).toFixed(2)}T`;

        // Pop
        const popEl = document.evaluate("//span[contains(text(),'População')]/following-sibling::div/span[contains(@class,'font-mono')]", document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
        if(popEl) popEl.innerText = `${data.player.attributes.population_millions}M`;

        // Stability
        const stabEl = document.evaluate("//span[contains(text(),'Estabilidade')]/following-sibling::div/span[contains(@class,'font-mono')]", document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
        if(stabEl) stabEl.innerText = `${(data.player.attributes.stability_index * 100).toFixed(0)}%`;

        // GDP Card
        const gdpEl = document.evaluate("//span[contains(text(),'PIB (Trilhões)')]/following-sibling::span", document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
        if(gdpEl) gdpEl.innerText = `$${data.player.attributes.gdp_trillions}T`;
    }

    // Rankings
    if (data.rankings) {
        const tbody = document.querySelector('tbody'); // Only targets the first tbody, which is fine if it's the dashboard one.
        // Better: Use specific IDs for tables. Assuming dashboard is first.
        // Actually, let's target by proximity or use the view logic.
        // The dashboard table is inside the first view.
        const dashboardTableBody = document.querySelector('#view-dashboard tbody');

        if(dashboardTableBody) {
            dashboardTableBody.innerHTML = ''; // Clear
            data.rankings.forEach(r => {
                const tr = document.createElement('tr');
                tr.className = "border-b border-white/5 hover:bg-white/5 transition-colors";
                if(r.name === data.player.name) tr.classList.add('bg-primary/5', 'border-l-2', 'border-l-primary');

                tr.innerHTML = `
                    <td class="py-3 pl-2 font-mono font-bold ${r.name === data.player.name ? 'text-white' : 'text-slate-300'}">${String(r.rank).padStart(2, '0')}</td>
                    <td class="py-3">
                        <div class="flex items-center gap-3">
                            <div class="w-6 h-6 rounded-full bg-slate-700 bg-cover"></div>
                            <span class="font-medium text-white">${r.name}</span>
                            ${r.name === data.player.name ? '<span class="text-[10px] bg-primary/20 text-primary px-1 rounded">VOCÊ</span>' : ''}
                        </div>
                    </td>
                    <td class="py-3 text-right font-mono text-primary font-bold">${(r.power * 10).toFixed(0)}</td>
                    <td class="py-3 pr-2 text-right text-success text-xs font-mono">-</td>
                `;
                dashboardTableBody.appendChild(tr);
            });
        }
    }

    // Diplomacy List
    if (data.diplomacy_list && document.getElementById('diplomacy-table-body')) {
        const diploBody = document.getElementById('diplomacy-table-body');
        diploBody.innerHTML = '';
        data.diplomacy_list.forEach(c => {
             if(c.id === data.player.id) return;
             const tr = document.createElement('tr');
             tr.className = "border-b border-white/5 hover:bg-white/5 transition-colors";
             tr.innerHTML = `
                <td class="p-3 text-white font-medium">${c.name}</td>
                <td class="p-3 text-slate-400 text-sm">${c.alignment}</td>
                <td class="p-3 text-sm">
                    <div class="w-full bg-white/10 rounded-full h-1.5 mt-1">
                        <div class="bg-blue-500 h-1.5 rounded-full" style="width: ${c.relation}%"></div>
                    </div>
                </td>
                <td class="p-3 flex gap-2">
                    <button class="bg-primary/20 hover:bg-primary/30 text-primary text-xs px-2 py-1 rounded"
                        data-action="diplomacy_improve" data-payload='{"target_id": "${c.id}"}'>Melhorar</button>
                    <button class="bg-white/10 hover:bg-white/20 text-white text-xs px-2 py-1 rounded"
                        data-action="diplomacy_alliance" data-payload='{"target_id": "${c.id}"}'>Aliança</button>
                </td>
             `;
             diploBody.appendChild(tr);
        });
    }

    // Update Economy View
    if (data.market && document.getElementById('market-table')) {
        const marketTable = document.getElementById('market-table');
        marketTable.innerHTML = '';
        for (const [res, price] of Object.entries(data.market)) {
            const div = document.createElement('div');
            div.className = "flex justify-between items-center bg-black/40 p-2 rounded border border-white/5";
            div.innerHTML = `
                <span class="text-white capitalize">${res}</span>
                <span class="font-mono text-success">$${price.toFixed(2)}</span>
            `;
            marketTable.appendChild(div);
        }
    }

    if (data.player && data.player.resources_balance && document.getElementById('resources-balance-list')) {
        const resList = document.getElementById('resources-balance-list');
        resList.innerHTML = '';
        for (const [res, bal] of Object.entries(data.player.resources_balance)) {
             const div = document.createElement('div');
             const isPositive = bal > 0;
            div.className = "flex justify-between items-center bg-black/40 p-2 rounded border border-white/5";
            div.innerHTML = `
                <span class="text-white capitalize">${res}</span>
                <div class="flex flex-col items-end">
                    <span class="font-mono ${isPositive ? 'text-success' : 'text-danger'} font-bold">${bal > 0 ? '+' : ''}${bal}</span>
                    <span class="text-[10px] text-slate-500">${isPositive ? 'Exportando' : 'Importando'}</span>
                </div>
            `;
            resList.appendChild(div);
        }
    }

    // Update Military View
    if (data.player && data.player.military) {
        const mil = data.player.military;
        document.getElementById('mil-active').innerText = (mil.manpower_active / 1000).toFixed(1) + 'k';
        document.getElementById('mil-reserve').innerText = (mil.manpower_reserve / 1000).toFixed(1) + 'k';
        document.getElementById('mil-quality').innerText = (mil.equipment_quality * 100).toFixed(0) + '%';
    }
}
