// Global State Simulation
let state = {
    view: 'LANDING', // LANDING, CITIZEN_LOGIN, CITIZEN_COMPLAINT, WORKER_DASHBOARD, OFFICIAL_DASHBOARD
    userAadhaar: null,
    complaints: JSON.parse(localStorage.getItem('complaints')) || []
};

// Ensure container exists
const appContainer = document.getElementById('app');

// App initialization
function render() {
    appContainer.innerHTML = ''; // clear

    switch (state.view) {
        case 'LANDING':
            renderLanding();
            break;
        case 'CITIZEN_LOGIN':
            renderCitizenLogin();
            break;
        case 'CITIZEN_COMPLAINT':
            renderComplaintForm();
            break;
        case 'WORKER_DASHBOARD':
            renderWorkerDashboard();
            break;
        case 'OFFICIAL_DASHBOARD':
            renderOfficialDashboard();
            break;
    }
}

function setView(view) {
    state.view = view;
    render();
}

function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerText = message;
    document.body.appendChild(toast);
    
    // Trigger animation
    setTimeout(() => toast.classList.add('show'), 100);
    
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 500);
    }, 3000);
}

// ================= Views =================

function renderLanding() {
    appContainer.innerHTML = `
        <h1>Civic-Health Platform</h1>
        <p>Select your role to continue into the unified system.</p>
        
        <button class="btn btn-primary" onclick="setView('CITIZEN_LOGIN')">
            🧑‍🤝‍🧑 Citizen Portal
        </button>
        <button class="btn" onclick="setView('WORKER_DASHBOARD')">
            👷 Frontline Worker (Safai/ASHA)
        </button>
        <button class="btn" onclick="setView('OFFICIAL_DASHBOARD')">
            🏛️ District Official
        </button>
    `;
}

function renderCitizenLogin() {
    appContainer.innerHTML = `
        <div class="header-area">
            <button class="back-btn" onclick="setView('LANDING')">← Back</button>
            <h2>Citizen Login</h2>
            <div style="width: 40px;"></div> <!-- Spacer -->
        </div>
        <p>Enter your 12-digit Aadhaar Number to report an issue.</p>
        
        <div class="input-group">
            <label>Aadhaar Number</label>
            <input type="number" id="aadhaar-input" class="input-control" placeholder="XXXX XXXX XXXX" inputmode="numeric">
        </div>
        
        <button class="btn btn-primary" onclick="handleLogin()">Verify & Continue</button>
    `;
}

function handleLogin() {
    const input = document.getElementById('aadhaar-input').value;
    if (input.length >= 10) { // Simulating validation
        state.userAadhaar = input;
        setView('CITIZEN_COMPLAINT');
    } else {
        alert('Please enter a valid Aadhaar number.');
    }
}

function renderComplaintForm() {
    appContainer.innerHTML = `
        <div class="header-area">
            <button class="back-btn" onclick="setView('CITIZEN_LOGIN')">← Back</button>
            <h2>Report Hazard</h2>
            <div style="width: 40px;"></div>
        </div>
        
        <div class="input-group">
            <label>Describe the issue (Text or Voice)</label>
            <textarea id="desc-input" class="input-control" rows="3" placeholder="E.g., Stagnant water on main road..."></textarea>
        </div>

        <div class="media-grid">
            <div class="media-btn" onclick="mockBhojpuriVoice()">
                <div class="media-icon">🎙️</div>
                <div>Voice (Bhojpuri)</div>
            </div>
            <div class="media-btn" onclick="mockMediaUpload('Image')">
                <div class="media-icon">📷</div>
                <div>Add Photo</div>
            </div>
            <div class="media-btn" onclick="mockMediaUpload('Video')">
                <div class="media-icon">🎥</div>
                <div>Add Video</div>
            </div>
            <div class="media-btn" onclick="mockLocation()">
                <div class="media-icon">📍</div>
                <div>GPS Tag</div>
            </div>
        </div>
        
        <div id="map-preview" style="display: none; width: 100%; height: 150px; border-radius: 12px; overflow: hidden; margin-bottom: 16px; border: 1px solid var(--card-border);">
            <iframe width="100%" height="100%" frameborder="0" src="https://maps.google.com/maps?q=Lucknow&t=&z=15&ie=UTF8&iwloc=&output=embed"></iframe>
        </div>
        
        <button class="btn btn-primary" onclick="submitComplaint()">Submit Hazard Report</button>
    `;
}

let mockMedia = [];

function mockBhojpuriVoice() {
    // Simulating Voice to Text AI Translation
    const desc = document.getElementById('desc-input');
    desc.value = "[Voice Input: Bhojpuri] -> [AI Translated: Severe water logging and garbage dump block near the Basti.]";
    showToast("Voice processed and translated.");
}

function mockMediaUpload(type) {
    mockMedia.push(type);
    showToast(`📸 ${type} added successfully!`);
}

function mockLocation() {
    showToast(`📍 Ward 4 Location Tagged`);
    mockMedia.push("Location: Lucknow, Ward 4");
    const mapPreview = document.getElementById('map-preview');
    if(mapPreview) mapPreview.style.display = 'block';
}

function submitComplaint() {
    const desc = document.getElementById('desc-input').value;
    if (!desc) {
        alert('Please provide some details for the hazard.');
        return;
    }

    const newComplaint = {
        id: 'QID-' + Math.floor(Math.random() * 90000 + 10000), // Random 5 digit Query ID
        aadhaar: state.userAadhaar,
        desc: desc,
        media: mockMedia,
        status: 'Open',
        timestamp: new Date().toISOString(),
        slaDeadline: new Date(Date.now() + 4 * 60 * 60 * 1000).toISOString() // 4 Hour SLA
    };

    state.complaints.unshift(newComplaint);
    localStorage.setItem('complaints', JSON.stringify(state.complaints));
    
    // Reset mock state
    mockMedia = [];
    
    showToast(`✅ Submitted! Query ID: ${newComplaint.id}`);
    
    // Route back to landing shortly after
    setTimeout(() => {
        setView('LANDING');
    }, 2000);
}

function renderWorkerDashboard() {
    let listHTML = state.complaints.map(c => `
        <div class="ticket-card">
            <div class="ticket-header">
                <span>${c.id}</span>
                <span class="badge ${c.status === 'Open' ? 'badge-danger' : ''}">${c.status}</span>
            </div>
            <div style="font-size: 14px; margin-bottom: 8px;">${c.desc}</div>
            <div style="font-size: 12px; color: #8b949e;">Media: ${c.media.join(', ') || 'None'}</div>
        </div>
    `).join('');

    if(state.complaints.length === 0) listHTML = "<p>No active hazards reported.</p>";

    appContainer.innerHTML = `
        <div class="header-area">
            <button class="back-btn" onclick="setView('LANDING')">← Back</button>
            <h2>Worker App</h2>
            <div style="width: 40px;"></div>
        </div>
        
        <p>Field Log & Assigned Cleanups</p>
        <div class="complaint-list" style="max-height: 60vh; overflow-y: auto;">
            ${listHTML}
        </div>
    `;
}

function renderOfficialDashboard() {
    let listHTML = state.complaints.map(c => {
        const remaining = Math.max(0, Math.floor((new Date(c.slaDeadline) - new Date()) / (1000 * 60 * 60)));
        return `
        <div class="ticket-card" style="border-left: 4px solid var(--danger-color)">
            <div class="ticket-header">
                <span>${c.id}</span>
                <span class="badge badge-danger">SLA: ${remaining} hrs left</span>
            </div>
            <div style="font-size: 14px; margin-bottom: 8px;">${c.desc}</div>
        </div>
    `}).join('');

    if(state.complaints.length === 0) listHTML = "<p>No SLA breaches active.</p>";

    appContainer.innerHTML = `
        <div class="header-area">
            <button class="back-btn" onclick="setView('LANDING')">← Back</button>
            <h2>Official Dashboard</h2>
            <div style="width: 40px;"></div>
        </div>
        
        <p>Live 2D Ward SLA Breach Monitor</p>

        <div style="width: 100%; height: 200px; border-radius: 12px; overflow: hidden; margin-bottom: 16px; border: 1px solid var(--card-border); pointer-events: none;">
            <iframe width="100%" height="100%" frameborder="0" src="https://maps.google.com/maps?q=Lucknow&t=&z=12&ie=UTF8&iwloc=&output=embed"></iframe>
        </div>

        <div class="complaint-list" style="max-height: 40vh; overflow-y: auto;">
            ${listHTML}
        </div>
    `;
}

// Initial Render
render();
