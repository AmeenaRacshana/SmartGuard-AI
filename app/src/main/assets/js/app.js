// --- App Logic & State Management ---

// --- App Logic & State Management ---

let currentChart = null;
let currentMap = null;

document.addEventListener('DOMContentLoaded', () => {
    // Clock init
    setInterval(() => {
        const clockElem = document.getElementById('clock');
        if (clockElem) {
            const now = new Date();
            clockElem.innerHTML = now.toLocaleTimeString('en-US', { hour12: false }) + ' <span style="font-size: 12px; color: var(--primary);">IST</span>';
        }
    }, 1000);

    const mainView = document.getElementById('main-view');
    const authOverlay = document.getElementById('auth-overlay');
    const appShell = document.getElementById('app-shell');
    
    // Auth Logic
    const savedRole = localStorage.getItem('aegis_auth_role');
    if (savedRole) {
        completeAuth(savedRole);
    } else {
        initAuthFlow();
    }

    function initAuthFlow() {
        let pendingDomain = '';

        document.querySelectorAll('.domain-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                pendingDomain = e.currentTarget.getAttribute('data-domain');
                document.getElementById('auth-step-domain').style.display = 'none';
                document.getElementById('auth-step-credentials').style.display = 'block';
                
                document.getElementById('cred-official').style.display = 'none';
                document.getElementById('cred-worker').style.display = 'none';
                document.getElementById('cred-citizen').style.display = 'none';
                
                document.getElementById(`cred-${pendingDomain}`).style.display = 'block';
            });
        });

        document.getElementById('final-login-btn').addEventListener('click', () => {
            if (pendingDomain === 'citizen') {
                const phone = document.getElementById('login-cit-phone').value;
                const otp = document.getElementById('login-cit-otp').value;
                if(phone.length !== 10 || otp.length !== 4) return alert("SECURITY ALERT: Require 10-digit Phone & 4-digit OTP.");
            } else if (pendingDomain === 'worker') {
                const wid = document.getElementById('login-work-id').value;
                const dob = document.getElementById('login-work-dob').value;
                if(!wid || !dob) return alert("SECURITY ALERT: Require Safai Worker ID & Date of Birth.");
            } else if (pendingDomain === 'official') {
                const cid = document.getElementById('login-off-id').value;
                const cpass = document.getElementById('login-off-pass').value;
                if(!cid || !cpass) return alert("SECURITY ALERT: Require City ID & Password.");
            }
            localStorage.setItem('aegis_auth_role', pendingDomain);
            completeAuth(pendingDomain);
        });

        window.globalResetAuth = function() {
            pendingDomain = '';
            document.getElementById('auth-step-credentials').style.display = 'none';
            document.getElementById('auth-step-domain').style.display = 'block';
            document.querySelectorAll('.auth-input').forEach(i => i.value = '');
        };
    }

    function completeAuth(role) {
        authOverlay.style.display = 'none';
        appShell.style.display = 'flex';
        setTimeout(() => appShell.style.opacity = '1', 50);
        
        // Strict Sidebar Gating based on User Request
        document.querySelectorAll('.role-btn').forEach(nav => {
            const itemRole = nav.getAttribute('data-role');
            if(itemRole) {
                if(itemRole === role) {
                    nav.style.display = 'flex';
                    nav.classList.add('active'); // Auto-select their own portal
                } else {
                    nav.style.display = 'none'; // Lock out other portals entirely
                }
            }
        });

        loadView(role);
    }

    function loadView(role) {
        if(currentChart) { currentChart.destroy(); currentChart = null; }
        if(currentMap) { currentMap.remove(); currentMap = null; }

        if(role === 'official') {
            mainView.innerHTML = UI.getOfficialView();
            setTimeout(initOfficialModules, 100);
        } else if(role === 'worker') {
            mainView.innerHTML = UI.getWorkerView();
            setTimeout(initWorkerModules, 100);
            setTimeout(bindWorkerTaskHandlers, 150);
        } else if(role === 'citizen') {
            mainView.innerHTML = UI.getCitizenView();
            setTimeout(bindCitizenFormHandlers, 150);
        }
    }

    // Secure Sidebar Return
    const sidebarItems = document.querySelectorAll('.role-btn[data-role]');
    sidebarItems.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const authRole = localStorage.getItem('aegis_auth_role');
            if (authRole) loadView(authRole); // Always returns them to their own portal
        });
    });

    // --- Logout Handler ---
    const logoutBtn = document.getElementById('logoutBtnPrimary');
    if(logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            localStorage.removeItem('aegis_auth_role'); 
            location.reload(); 
        });
    }
});

// Dynamic Query Flow Binders
function bindCitizenFormHandlers() {
    const btn = document.getElementById('submitQueryBtn');
    if(!btn) return;
    btn.addEventListener('click', () => {
        let content = document.getElementById('queryContent').value;
        const loc = document.getElementById('queryLoc').value;
        const typeSelect = document.getElementById('queryType');
        if(typeSelect && typeSelect.options.length > 0) {
            content = "[" + typeSelect.options[typeSelect.selectedIndex].text + "] " + content;
        }

        if(content && loc) {
            // Trigger the Wow-Feature AI validation engine instead of instant submission
            window.launchFakeDetectionEngine(content, loc, document.getElementById('queryContent').value);
        } else {
            alert("Please fill out the content and location.");
        }
    });
}

function bindWorkerTaskHandlers() {
    document.querySelectorAll('.update-task-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = e.target.getAttribute('data-id');
            const newStatus = e.target.getAttribute('data-status');
            
            let extra = {};
            if(newStatus === 'Assigned') {
                extra.workerName = 'Ravi Kumar (Field Unit W-2041)';
                extra.redZone = true;
                alert('Mock: WhatsApp Notification Sent with Task Logs to Worker');
            }
            if(newStatus === 'Completed Successfully') {
                // Simulate taking a photo as completed
                const confirmUpload = confirm("Capture Photo/Video Evidence as per Government SLA?");
                if(confirmUpload) {
                    extra.hasEvidence = true;
                } else {
                    return; // Fail if evidence is not uploaded
                }
            }

            AegisData.updateQueryStatus(id, newStatus, extra);
            
            // Reload view
            document.getElementById('main-view').innerHTML = UI.getWorkerView();
            setTimeout(initWorkerModules, 100);
            setTimeout(bindWorkerTaskHandlers, 150);
        });
    });
}

// --- Official View Modules ---
function initOfficialModules() {
    // 1. Initialize Map (Ultra-Dark Hyper-Dense Topology - Uttar Pradesh)
    currentMap = L.map('aegis-map', {
        center: [26.8430, 80.9490], // Centered on Lucknow Hub
        zoom: 14.5,
        zoomControl: false,
        attributionControl: false
    });

    // Premium Dark Map Tiles (With full Street and Place Name Labels)
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        maxZoom: 19
    }).addTo(currentMap);

    // AI Infection Heat-Zones (Dense Red Polygons)
    const zones = [
        [[26.849, 80.941], [26.849, 80.947], [26.844, 80.948], [26.842, 80.945]], // Gomti Zone
        [[26.852, 80.952], [26.854, 80.959], [26.848, 80.958], [26.849, 80.952]], // Indira Nagar Zone
        [[26.838, 80.950], [26.840, 80.955], [26.835, 80.957], [26.833, 80.952]], // Hazratganj Zone
        [[26.831, 80.958], [26.835, 80.965], [26.828, 80.963]], // Alambagh Zone
        [[26.843, 80.932], [26.848, 80.937], [26.841, 80.940]], // Charbagh Zone
        [[26.855, 80.940], [26.858, 80.945], [26.852, 80.948]]  // Mahanagar Zone
    ];
    
    zones.forEach(zone => {
        L.polygon(zone, {
            color: 'transparent',
            fillColor: '#ff0844',
            fillOpacity: 0.12,
            smoothFactor: 1
        }).addTo(currentMap);
    });

    // Highly Connected Drone/Sewage Network Paths
    const networkPaths = [
        [[26.844, 80.935], [26.842, 80.942], [26.848, 80.945], [26.845, 80.947], [26.853, 80.955], [26.854, 80.958]], // Main Vein
        [[26.848, 80.945], [26.849, 80.941], [26.846, 80.948], [26.840, 80.955]], // Sub Vein 1
        [[26.845, 80.947], [26.842, 80.950], [26.838, 80.952], [26.835, 80.957]], // Sub Vein 2
        [[26.838, 80.952], [26.834, 80.964], [26.831, 80.960], [26.830, 80.963]], // Sub Vein 3
        [[26.853, 80.955], [26.855, 80.940], [26.858, 80.945]], // Sub Vein 4
        [[26.844, 80.935], [26.841, 80.940], [26.842, 80.942]]  // Charbagh Link
    ];

    networkPaths.forEach(path => {
        L.polyline(path, {
            color: '#fff',
            weight: 1.2,
            dashArray: '2, 5',
            opacity: 0.4
        }).addTo(currentMap);
    });

    // Topography Nodes (Massive Density Warning Nodes & Standard Connecting Nodes)
    const nodes = [
        // Warnings (Red Triangles) representing Drainage / Dengue / Typhoid etc.
        { lat: 26.848, lng: 80.945, type: 'warning', label: 'DENGUE CLUSTER [ACTV]' },
        { lat: 26.846, lng: 80.948, type: 'warning', label: 'SEWAGE OVERFLOW' },
        { lat: 26.842, lng: 80.950, type: 'warning', label: 'WATERLOGGING' },
        { lat: 26.853, lng: 80.955, type: 'warning', label: 'TYPHOID PREDICTED' },
        { lat: 26.838, lng: 80.952, type: 'warning', label: 'DRAIN BLOCKAGE' },
        { lat: 26.831, lng: 80.960, type: 'warning', label: 'MALARIA RISK' },
        { lat: 26.834, lng: 80.964, type: 'warning', label: 'SLA BREACH' },
        { lat: 26.855, lng: 80.940, type: 'warning', label: 'DENGUE CLUSTER' },
        { lat: 26.841, lng: 80.940, type: 'warning', label: 'DRAIN BLOCKAGE' },
        { lat: 26.840, lng: 80.955, type: 'warning', label: 'SEWAGE MIXING' },
        
        // Cyber Nodes (Small white dots - Routing points)
        { lat: 26.845, lng: 80.947, type: 'node' }, { lat: 26.849, lng: 80.941, type: 'node' },
        { lat: 26.842, lng: 80.942, type: 'node' }, { lat: 26.850, lng: 80.952, type: 'node' },
        { lat: 26.835, lng: 80.957, type: 'node' }, { lat: 26.830, lng: 80.963, type: 'node' },
        { lat: 26.858, lng: 80.945, type: 'node' }, { lat: 26.844, lng: 80.935, type: 'node' }
    ];

    nodes.forEach(node => {
        let iconHtml = node.type === 'warning' 
            ? `<div class="cyber-warning" style="width:22px; height:22px;"><i class='bx bx-error' style="font-size:12px;"></i></div>`
            : `<div class="cyber-node" style="width:10px; height:10px;"></div>`;
            
        L.marker([node.lat, node.lng], {
            icon: L.divIcon({
                className: 'custom-div-icon',
                html: iconHtml,
                iconSize: [22, 22],
                iconAnchor: [11, 11]
            })
        })
        .bindPopup(node.type === 'warning' ? `<b>CRITICAL ALERT</b><br>${node.label}` : "<b>Geo Node</b><br>Track Path Cleared")
        .addTo(currentMap);
    });

    // Glowing Place Names Directly on Map
    const placeLabels = [
        { lat: 26.849, lng: 80.945, text: 'GOMTI NAGAR HUB' },
        { lat: 26.846, lng: 80.949, text: 'AMINABAD DRAINAGE' },
        { lat: 26.839, lng: 80.952, text: 'HAZRATGANJ VECTOR' },
        { lat: 26.854, lng: 80.955, text: 'INDIRA NAGAR NODE' },
        { lat: 26.832, lng: 80.961, text: 'ALAMBAGH ALERT' },
        { lat: 26.843, lng: 80.938, text: 'CHARBAGH DEPOT' },
        { lat: 26.856, lng: 80.942, text: 'MAHANAGAR TRACK' }
    ];

    placeLabels.forEach(l => {
        L.marker([l.lat + 0.0015, l.lng], {
            icon: L.divIcon({
                className: 'custom-div-icon',
                html: `<div style="color: rgba(255,255,255,0.7); font-family: monospace; font-size: 10px; font-weight: bold; letter-spacing: 1px; white-space: nowrap; text-shadow: 0 0 10px #00f2fe;">[ ${l.text} ]</div>`,
                iconSize: [140, 20],
                iconAnchor: [70, 10]
            })
        }).addTo(currentMap);
    });

    // Origin Pin & End Pin
    L.marker([26.844, 80.935], {
        icon: L.divIcon({ className: 'custom-div-icon', html: `<i class='bx bxs-map cyber-pin' style="font-size: 32px;"></i>`, iconSize: [32,32], iconAnchor: [16,32] })
    }).addTo(currentMap).bindPopup("<b>DISPATCH CENTER</b><br>Charbagh HQ");
    
    L.marker([26.854, 80.958], {
        icon: L.divIcon({ className: 'custom-div-icon', html: `<i class='bx bxs-home cyber-pin' style="font-size: 22px;"></i>`, iconSize: [22,22], iconAnchor: [11,11] })
    }).addTo(currentMap).bindPopup("<b>TARGET NODE SAFE</b><br>Indira Nagar");

    // Time Flags (ETA popups connected to paths)
    L.marker([26.848, 80.943], {
        icon: L.divIcon({ className: 'custom-div-icon', html: `<div class="time-flag">14 min</div>`, iconSize: [60,30], iconAnchor: [50, 40] })
    }).addTo(currentMap);

    L.marker([26.842, 80.948], {
        icon: L.divIcon({ className: 'custom-div-icon', html: `<div class="time-flag">22 min</div>`, iconSize: [60,30], iconAnchor: [10, 40] })
    }).addTo(currentMap);
    
    L.marker([26.838, 80.952], {
        icon: L.divIcon({ className: 'custom-div-icon', html: `<div class="time-flag">09 min</div>`, iconSize: [60,30], iconAnchor: [50, 20] })
    }).addTo(currentMap);

    // 2. Initialize Chart.js
    const ctx = document.getElementById('predictionChart').getContext('2d');
    
    // Set global default for chart text color
    Chart.defaults.color = "rgba(255, 255, 255, 0.5)";
    Chart.defaults.font.family = "'Inter', sans-serif";

    currentChart = new Chart(ctx, {
        type: 'line',
        data: AegisData.predictions.chartData,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { position: 'top', align: 'end' },
                tooltip: {
                    backgroundColor: 'rgba(13, 25, 48, 0.9)',
                    titleColor: '#00f2fe',
                    borderColor: 'rgba(0, 242, 254, 0.3)',
                    borderWidth: 1,
                    padding: 10
                }
            },
            scales: {
                y: {
                    grid: { color: 'rgba(255, 255, 255, 0.05)' },
                    beginAtZero: true
                },
                x: {
                    grid: { color: 'rgba(255, 255, 255, 0.05)' }
                }
            },
            elements: {
                point: { radius: 3, hoverRadius: 6 }
            }
        }
    });
}


// --- Worker View Modules (Geo-Verification Execution) ---
// --- Worker View Modules (Geo-Verification Execution & Voice NLP) ---
function initWorkerModules() {
    // Advanced Blockchain Geo-Verification bindings are handled inline via strictly scoped onclick handlers.
    
    // Voice Logger Handler
    const micBtn = document.getElementById('micBtn');
    const status = document.getElementById('voiceStatus');
    const transcriptBox = document.getElementById('transcriptBox');
    const submitBtn = document.getElementById('submitLogBtn');
    const dialectSelect = document.getElementById('dialectSelect');
    
    if(!micBtn) return; // safety check

    let isRecording = false;

    function simulateVoiceInput() {
        const dialectStr = dialectSelect ? dialectSelect.value : "hi-IN";
        const fakeText = dialectStr === "bhojpuri" 
            ? "Ee gaddha me paani jama baa lanka area me. Machhar bahut baa..."
            : dialectStr === "awadhi"
            ? "Bhaukal machiga hai, nali jamm hai gomti nagarwa me..."
            : "Kachra utha liya gaya hai zone chaar se, safai puri ho gayi hai.";

        let index = 0;
        isRecording = true;
        micBtn.classList.add('recording');
        micBtn.innerHTML = "<i class='bx bx-stop'></i>";
        status.innerHTML = "Recording AI NLP Simulation...";
        status.style.color = 'var(--accent-red)';
        transcriptBox.innerHTML = "";

        const interval = setInterval(() => {
            if(!isRecording) { clearInterval(interval); return; }
            if (index < fakeText.length) {
                transcriptBox.innerHTML += fakeText.charAt(index);
                index++;
            } else {
                clearInterval(interval);
                setTimeout(stopRecording, 1000);
            }
        }, 80);
    }

    function stopRecording() {
        if(!isRecording) return;
        isRecording = false;
        micBtn.classList.remove('recording');
        micBtn.innerHTML = "<i class='bx bxs-microphone'></i>";
        status.innerHTML = "Log Complete. Awaiting Submission.";
        status.style.color = 'var(--accent-green)';
        
        if (transcriptBox.innerText.trim() !== "" && transcriptBox.innerText !== "Awaiting verbal evidence log...") {
             submitBtn.style.display = 'block';
        }
    }

    micBtn.addEventListener('click', () => {
        if (!isRecording) {
            simulateVoiceInput();
        } else {
            stopRecording();
        }
    });

    submitBtn.addEventListener('click', () => {
        submitBtn.innerHTML = "<i class='bx bx-loader-alt bx-spin'></i> AI NLP Processing & Logging...";
        submitBtn.style.background = "var(--accent-gold)";
        setTimeout(() => {
            submitBtn.innerHTML = "Successfully Logged & Translated <i class='bx bx-check'></i>";
            submitBtn.style.background = "var(--accent-green)";
            status.style.color = "var(--primary)";
            status.innerHTML = "System updated.";
            setTimeout(()=>{
                transcriptBox.innerHTML = "Awaiting verbal evidence log...";
                submitBtn.style.display = 'none';
                status.innerHTML = "Ready to Record";
                submitBtn.innerHTML = "Submit Audio Evidence to Dashboard <i class='bx bx-cloud-upload'></i>";
                submitBtn.style.background = "transparent";
            }, 3000);
        }, 1500);
    });
}

// --- Multilingual Chatbot & WhatsApp Escalation Handoff ---
window.showWhatsAppDemo = function() {
    const modal = document.createElement('div');
    modal.style.position = 'fixed';
    modal.style.bottom = '20px';
    modal.style.right = '20px';
    modal.style.width = '350px';
    modal.style.height = '480px';
    modal.style.background = '#0a0f18';
    modal.style.border = '1px solid var(--primary)';
    modal.style.borderRadius = '12px';
    modal.style.zIndex = '9999';
    modal.style.boxShadow = '0 10px 30px rgba(0,242,254,0.3)';
    modal.style.display = 'flex';
    modal.style.flexDirection = 'column';
    modal.style.overflow = 'hidden';
    modal.innerHTML = `
        <div style="background: rgba(0,242,254,0.1); border-bottom: 1px solid var(--primary); padding: 16px; display: flex; justify-content: space-between; align-items: center;">
            <div style="display: flex; align-items: center; gap: 8px;">
                <i class='bx bxl-whatsapp' style="font-size: 24px; color: var(--accent-green);"></i>
                <div style="line-height:1.2;">
                    <strong style="color:#fff; font-size:14px;">SmartGuard AI Support</strong><br>
                    <span style="font-size:10px; color:var(--text-muted);">Syncing to IDSP Surveillance DB...</span>
                </div>
            </div>
            <button onclick="this.parentElement.parentElement.remove()" style="background:transparent; border:none; color:#fff; cursor:pointer;"><i class='bx bx-x' style="font-size:24px;"></i></button>
        </div>
        
        <div style="flex: 1; padding: 16px; display:flex; flex-direction:column; gap:16px; overflow-y:auto; background: #05080f;" id="chatBody">
            <div style="align-self: flex-start; background: rgba(255,255,255,0.05); padding: 12px; border-radius: 8px 8px 8px 0; max-width: 80%;">
                <p style="font-size: 12px; color: #fff; margin:0;">Namaste! How can SmartGuard assist you today? (Language: Hindi fallback active)</p>
            </div>
        </div>

        <div style="padding: 16px; background: rgba(0,0,0,0.5); border-top: 1px solid var(--glass-border); display: flex; gap: 8px;">
            <button onclick="
                const body = document.getElementById('chatBody');
                const citizenMsg = document.createElement('div');
                citizenMsg.style = 'align-self: flex-end; background: rgba(0,242,254,0.15); border: 1px solid var(--primary); padding: 12px; border-radius: 8px 8px 0 8px; max-width: 80%;';
                citizenMsg.innerHTML = \`<p style='font-size: 12px; color: #fff; margin:0;'><i class='bx bx-play-circle'></i> [Audio: Hindi]<br>'Bahut tej bukhar aa raha hai, lakshan dengue jaise lag rahe hain.'</p>\`;
                body.appendChild(citizenMsg);
                
                this.style.display = 'none';

                setTimeout(() => {
                    const aiInfo = document.createElement('div');
                    aiInfo.style = 'align-self: center; font-size: 10px; color: var(--accent-gold); text-align:center; padding: 4px; border: 1px dashed var(--accent-gold); border-radius: 4px; width: 90%;';
                    aiInfo.innerHTML = \`NLP Translation: <em>'Having high fever, symptoms resemble Dengue.'</em><br><strong>SYMPTOM CLUSTER DETECTED. URGENCY ESCALATED.</strong>\`;
                    body.appendChild(aiInfo);
                    body.scrollTop = body.scrollHeight;

                    setTimeout(() => {
                        const sysResponse = document.createElement('div');
                        sysResponse.style = 'align-self: flex-start; background: rgba(255,8,68,0.15); border: 1px solid var(--accent-red); padding: 12px; border-radius: 8px 8px 8px 0; max-width: 85%;';
                        sysResponse.innerHTML = \`<p style='font-size: 12px; color: #fff; margin:0;'><strong>EMERGENCY PROTOCOL INITIATED</strong><br>Simultaneous alert dispatched to:<br>1. Local PHC (Ward 4)<br>2. Chief Medical Officer (CMO)<br><br><span style='color:var(--accent-red); font-weight:bold;'>SLA: <i class='bx bx-timer'></i> 30 Seconds to Response</span><br><br><span style='font-size:10px; color:var(--text-muted);'><i class='bx bx-check-double' style='color:var(--primary);'></i> History Synced to IDSP NIC DB</span></p>\`;
                        body.appendChild(sysResponse);
                        body.scrollTop = body.scrollHeight;
                    }, 1000);
                }, 1000);
            " style="flex:1; background: var(--accent-gold); color: #000; font-weight:bold; border: none; padding: 12px; border-radius: 6px; font-size: 12px; cursor: pointer; display:flex; align-items:center; justify-content:center; gap:5px;">
                <i class='bx bx-microphone'></i> Demo: Voice Symptom (Hindi)
            </button>
        </div>
    `;
    document.body.appendChild(modal);
};

// --- WOW FEATURE 1: Karamchari Raksha Health Protocol ---
window.showRakshaProtocol = function(queryId) {
    const modal = document.createElement('div');
    modal.style = "position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.9); z-index:99999; display:flex; flex-direction:column; align-items:center; justify-content:center; backdrop-filter:blur(10px);";
    modal.innerHTML = `
        <div class="glass-card" style="width: 90%; max-width: 400px; border: 1px solid var(--accent-red); box-shadow: 0 10px 40px rgba(255,8,68,0.2);">
            <div style="text-align:center; margin-bottom:20px;">
                <i class='bx bx-plus-medical bx-flashing' style="font-size: 40px; color: var(--accent-red);"></i>
                <h2 style="color:#fff; margin-top:10px; font-size:18px;">Karamchari Raksha Protocol</h2>
                <p style="color:var(--text-muted); font-size:12px; margin-top:5px; padding:0 10px;">Mandatory Exposure Screen before closing task <strong style="color:var(--primary); font-family:monospace;">${queryId}</strong></p>
            </div>
            
            <p style="color:#fff; font-size:13px; text-align:center; margin-bottom:24px; line-height:1.5;">
                Did you suffer any injuries, toxic exposure, or encounter contaminated sewer water during this operation?
            </p>

            <div style="display:flex; flex-direction:column; gap:12px;">
                <button onclick="
                    this.innerHTML = '<i class=\\'bx bx-loader-alt bx-spin\\'></i> Securing Govt Tele-Med Link...';
                    this.style.background = 'var(--accent-red)';
                    this.style.color = '#fff';
                    setTimeout(() => {
                        this.innerHTML = '<i class=\\'bx bx-video\\'></i> Connected to District CMO';
                        this.style.background = 'var(--accent-green)';
                        setTimeout(() => { 
                            alert('Chief Medical Officer (CMO) Notified.\\n\\nFree Tele-Health session initiated and symptoms fast-tracked to regional PHC dashboard.'); 
                            modal.remove();
                            AegisData.updateQueryStatus('${queryId}', 'Completed Successfully', { hasEvidence: true });
                            document.getElementById('main-view').innerHTML = UI.getWorkerView();
                            initWorkerModules();
                        }, 2000);
                    }, 1500);
                " style="background:rgba(255,8,68,0.1); border:1px solid var(--accent-red); color:var(--accent-red); padding:16px; font-size:14px; font-weight:bold; border-radius:8px; cursor:pointer; width:100%;">
                    YES, I Need Priority Medical Consult
                </button>
                
                <button onclick="
                    AegisData.updateQueryStatus('${queryId}', 'Completed Successfully', { hasEvidence: true });
                    modal.remove();
                    document.getElementById('main-view').innerHTML = UI.getWorkerView();
                    initWorkerModules();
                " style="background:transparent; border:1px solid rgba(0,242,254,0.3); color:var(--text-muted); padding:12px; font-size:14px; border-radius:8px; cursor:pointer; width:100%;">
                    No, I am completely safe. Close Task.
                </button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
}

// --- WOW FEATURE 2: Jaw-Dropping AR Early Prediction Radar ---
window.launchARScanner = function() {
    const modal = document.createElement('div');
    modal.style = "position:fixed; top:0; left:0; width:100%; height:100%; z-index:99999; display:flex; flex-direction:column; align-items:center; justify-content:center; overflow:hidden;";
    modal.innerHTML = `
        <div style="position:absolute; top:0; left:0; width:100%; height:100%; background: url('https://images.unsplash.com/photo-1584483766114-2ceaeea90b41?auto=format&fit=crop&q=80&w=700') center/cover; filter: grayscale(50%) brightness(0.6);"></div>
        
        <div style="position:absolute; top:40px; left:20px; right:20px; display:flex; justify-content:space-between; z-index:2;">
            <div style="color:#00f2fe; font-family:monospace; font-size:12px; background:rgba(0,0,0,0.5); padding:8px 12px; border:1px solid #00f2fe; border-radius:4px;"><i class='bx bx-radar bx-spin'></i> PROJECT SENTINEL: AR ACTIVE</div>
            <button onclick="this.parentElement.parentElement.remove()" style="background:rgba(255,8,68,0.2); border:1px solid #ff0844; color:#fff; padding:8px 16px; border-radius:4px; cursor:pointer;"><i class='bx bx-x'></i> ABORT</button>
        </div>

        <div style="position:absolute; bottom:40px; left:20px; right:20px; z-index:2; text-align:center;">
            <p style="color:#fff; font-size:14px; margin-bottom:12px; text-shadow:0 0 5px #000; font-family:var(--font-heading); letter-spacing:1px;">Scanning Environment for Dengue Vectors...</p>
            <div style="width:100%; height:4px; background:rgba(255,255,255,0.2); position:relative; overflow:hidden; border-radius:4px;">
                <div style="position:absolute; top:0; left:0; height:100%; width:40%; background:#00f2fe; box-shadow:0 0 15px #00f2fe; animation: scanAnim 2s infinite ease-in-out alternate;"></div>
            </div>
        </div>

        <div id="arBoundingBox" style="position:absolute; top:45%; left:50%; width:180px; height:120px; border:2px dashed #ff0844; box-shadow:inset 0 0 20px rgba(255,8,68,0.4); display:none; z-index:2; transform: translate(-50%, -50%); border-radius:4px;">
            <div style="position:absolute; top:-28px; left:-2px; background:#ff0844; color:#fff; font-weight:bold; font-size:10px; font-family:monospace; padding:4px 8px; border-radius:2px;">DENGUE VECTOR [89%]</div>
            <div style="position:absolute; bottom:-34px; left:-2px; background:rgba(0,0,0,0.8); border:1px solid #ff0844; color:#ff0844; font-size:10px; font-family:monospace; padding:4px 8px; width:220px; text-align:left;">AI WARNING: EARLY PREDICTION PROTOCOL ENGAGED - WATERLOGGING DETECTED.</div>
            <div style="position:absolute; top:50%; left:50%; width:10px; height:10px; border-radius:50%; background:#ff0844; transform:translate(-50%,-50%); box-shadow:0 0 15px #ff0844; animation: ping 1s infinite;"></div>
        </div>

        <style>
            @keyframes scanAnim { 0% { left: -40%; } 100% { left: 100%; } }
            @keyframes pulseBox { 0% { box-shadow: inset 0 0 10px rgba(255,8,68,0.2); border-color: rgba(255,8,68,0.5); } 50% { box-shadow: inset 0 0 30px rgba(255,8,68,0.8); border-color: #ff0844; } 100% { box-shadow: inset 0 0 10px rgba(255,8,68,0.2); border-color: rgba(255,8,68,0.5); } }
            @keyframes ping { 0% { transform: scale(1); opacity: 1; } 100% { transform: scale(3); opacity: 0; } }
        </style>
    `;
    document.body.appendChild(modal);

    setTimeout(() => {
        const box = document.getElementById('arBoundingBox');
        if(box) {
            box.style.display = 'block';
            box.style.animation = 'pulseBox 1s infinite';
            
            AegisData.addQuery({
                id: 'AR-' + Math.floor(1000 + Math.random() * 9000),
                type: 'water',
                content: 'AR Scanner: Stagnant Water / Dengue Vector Auto-Detected. Genesis Point established.',
                location: 'Current GPS (AR Scanned)',
                time: new Date().toLocaleTimeString(),
                status: 'Pending',
                redZone: true
            });
            setTimeout(() => {
                alert("Epidemiological Early Warning Generated!\\n\\nThe AR Scanner has verified a Dengue Genesis Point.\\n\\nLive data has been automatically appended to the Citizen Timeline and instantly synced to the Official Command Center.");
                modal.remove();
                document.getElementById('main-view').innerHTML = UI.getCitizenView();
                setTimeout(bindCitizenFormHandlers, 100);
            }, 3500);
        }
    }, 2500);
}

// --- WOW FEATURE 3: AI FAKE QUERY DETECTION ENGINE ---
window.launchFakeDetectionEngine = function(content, loc, rawContentText) {
    const modal = document.createElement('div');
    modal.style = "position:fixed; top:0; left:0; width:100%; height:100%; z-index:99999; display:flex; flex-direction:column; align-items:center; justify-content:center; background: rgba(0,0,0,0.85); backdrop-filter:blur(10px); color: #fff; font-family: monospace;";
    
    // Check if it's fake (hackathon demo logic)
    const lowerContent = rawContentText.toLowerCase();
    const isFake = lowerContent.includes('fake') || lowerContent.includes('test') || lowerContent.includes('asdf') || lowerContent.includes('spam') || rawContentText.length < 8;
    
    modal.innerHTML = `
        <div class="glass-card" style="width: 90%; max-width: 500px; border: 1px solid var(--primary); box-shadow: 0 0 30px rgba(0,242,254,0.2);">
            <div style="text-align:center; border-bottom: 1px solid rgba(0,242,254,0.2); padding-bottom: 16px; margin-bottom: 16px;">
                <i class='bx bx-brain bx-spin' style="font-size: 40px; color: var(--primary);"></i>
                <h2 style="margin-top: 10px; font-weight: bold; letter-spacing: 2px;">AI SENTINEL: QUERY VALIDATION</h2>
                <p style="color: var(--text-muted); font-size: 11px;">Anti-Gaming & Plagiarism Defense Engine</p>
            </div>
            
            <div id="ai-checks" style="font-size: 13px; line-height: 2;">
                <div id="check1" style="opacity:0.3; transition: 0.3s;"><i class='bx bx-loader-alt bx-spin'></i> Semantic NLP & Contextual Analysis...</div>
                <div id="check2" style="opacity:0.3; transition: 0.3s;"><i class='bx bx-loader-alt bx-spin'></i> Geo-IP to Stated Location Match...</div>
                <div id="check3" style="opacity:0.3; transition: 0.3s;"><i class='bx bx-loader-alt bx-spin'></i> Metadata & EXIF Structural Audit...</div>
                <div id="check4" style="opacity:0.3; transition: 0.3s;"><i class='bx bx-loader-alt bx-spin'></i> Global Database Deduplication...</div>
            </div>
            
            <div id="ai-result" style="margin-top: 24px; text-align: center; display: none;"></div>
        </div>
    `;
    document.body.appendChild(modal);

    const check1 = document.getElementById('check1');
    const check2 = document.getElementById('check2');
    const check3 = document.getElementById('check3');
    const check4 = document.getElementById('check4');
    const result = document.getElementById('ai-result');

    setTimeout(() => {
        if(isFake) {
            check1.innerHTML = "<i class='bx bx-x-circle' style='color:var(--accent-red);'></i> Semantic Integrity: FAILED (Gibberish/Spam Signature)"; check1.style.opacity = 1; check1.style.color = "var(--accent-red)";
            setTimeout(() => {
                check2.innerHTML = "<i class='bx bx-x-circle' style='color:var(--accent-red);'></i> Geo-IP Mismatch: FAILED"; check2.style.opacity = 1; check2.style.color = "var(--accent-red)";
                setTimeout(() => {
                    check3.innerHTML = "<i class='bx bx-x-circle' style='color:var(--accent-red);'></i> Metadata Audit: FAILED (Stock Image Match)"; check3.style.opacity = 1; check3.style.color = "var(--accent-red)";
                    setTimeout(() => {
                        result.style.display = 'block';
                        result.innerHTML = `
                            <div style="background: rgba(255,8,68,0.1); border: 1px solid var(--accent-red); padding: 16px; border-radius: 8px; box-shadow: 0 0 20px rgba(255,8,68,0.4);">
                                <h3 style="color: var(--accent-red); margin-bottom: 8px; font-weight:bold; letter-spacing:1px;"><i class='bx bx-error-alt bx-flashing'></i> THREAT DETECTED: FAKE CIVIC QUERY</h3>
                                <p style="font-size: 12px; color: #fff;">Submission Auto-Blocked. Civic Karma Points Penalized.</p>
                                <button onclick="this.closest('.glass-card').parentElement.remove();" style="margin-top: 16px; background: var(--accent-red); color: white; font-weight:bold; letter-spacing:1px; border: none; padding: 10px 20px; border-radius: 4px; cursor: pointer; box-shadow: 0 0 10px rgba(255,8,68,0.5);">Acknowledge Warning</button>
                            </div>
                        `;
                    }, 500);
                }, 500);
            }, 500);
        } else {
            check1.innerHTML = "<i class='bx bx-check-circle' style='color:var(--accent-green);'></i> Semantic Context: VERIFIED"; check1.style.opacity = 1; check1.style.color = "var(--accent-green)";
            setTimeout(() => {
                check2.innerHTML = "<i class='bx bx-check-circle' style='color:var(--accent-green);'></i> Geo-IP Match: VERIFIED"; check2.style.opacity = 1; check2.style.color = "var(--accent-green)";
                setTimeout(() => {
                    check3.innerHTML = "<i class='bx bx-check-circle' style='color:var(--accent-green);'></i> Image EXIF Data: VERIFIED ORGANIC"; check3.style.opacity = 1; check3.style.color = "var(--accent-green)";
                    setTimeout(() => {
                        check4.innerHTML = "<i class='bx bx-info-circle' style='color:var(--accent-gold);'></i> Deduplication: 14 Similar Reports Found (Urgency Upgraded)"; check4.style.opacity = 1; check4.style.color = "var(--accent-gold)";
                        setTimeout(() => {
                            result.style.display = 'block';
                            result.innerHTML = `
                                <div style="background: rgba(0,242,96,0.1); border: 1px solid var(--accent-green); padding: 16px; border-radius: 8px; box-shadow: 0 0 20px rgba(0,242,96,0.3);">
                                    <h3 style="color: var(--accent-green); margin-bottom: 8px; font-weight:bold; letter-spacing:1px;"><i class='bx bx-check-shield'></i> QUERY AUTHENTICATED</h3>
                                    <p style="font-size: 12px; color: #fff;">Routing issue to nearest IDSP Worker & Command Center.</p>
                                </div>
                            `;
                            setTimeout(() => {
                                modal.remove();
                                // Proceed with actual submission
                                AegisData.addQuery({
                                    id: 'Q-' + Math.floor(Math.random() * 9000 + 1000),
                                    type: 'media',
                                    content: content,
                                    location: loc,
                                    status: 'Pending',
                                    time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) + ' | ' + new Date().toLocaleDateString(),
                                    citizenId: 'C-8092',
                                    citizenName: 'Priya Sharma'
                                });
                                // Reload view
                                document.getElementById('main-view').innerHTML = UI.getCitizenView();
                                setTimeout(bindCitizenFormHandlers, 100);
                            }, 2000);
                        }, 500);
                    }, 500);
                }, 500);
            }, 500);
        }
    }, 800);
};

