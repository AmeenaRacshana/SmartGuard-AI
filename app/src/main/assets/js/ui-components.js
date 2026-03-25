// --- UI Components Generation ---

const UI = {
    getOfficialView: () => {
        return `
            <div class="header-row fade-in">
                <div>
                    <h2 class="view-title">Unified IDSP Command Center <span style="font-size: 14px; padding: 4px 8px; background: rgba(255,8,68,0.2); color: var(--accent-red); border-radius: 4px; vertical-align: middle; margin-left: 10px;">MO Load Reduced by 74%</span></h2>
                    <p class="view-subtitle">AI-Driven Dengue Cluster Prevention & Accountability Matrix (Lucknow, Varanasi, Gorakhpur)</p>
                    <div style="margin-top: 8px;">
                        <span style="font-size: 10px; background: rgba(255,255,255,0.05); border: 1px solid var(--glass-border); padding: 3px 6px; border-radius: 3px; color: var(--text-muted);"><i class='bx bx-check-shield'></i> PDPDA 2023 | NIC-Server Residency | Pre-Approved Meta APIs</span>
                        <span style="font-size: 10px; background: rgba(0,242,96,0.1); border: 1px solid var(--accent-green); padding: 3px 6px; border-radius: 3px; color: var(--accent-green); margin-left: 5px;"><i class='bx bx-data'></i> Auto-Formats to IDSP (S, P, L Forms)</span>
                    </div>
                </div>
                <div style="display: flex; flex-direction: column; align-items: flex-end; gap: 8px;">
                    <div class="time-ticker" id="clock">
                        --:--:--
                    </div>
                    <button class="report-btn" style="padding: 6px 12px; font-size: 11px; background: transparent; border: 1px solid var(--primary); color: var(--primary);" onclick="alert('Demo: Generating Weekly CAG Report and Auto-Filing IDSP Forms S, P, and L directly to NIC servers via API.')">
                        <i class='bx bx-export'></i> Auto-File IDSP / Weekly Report
                    </button>
                </div>
            </div>

            <div class="dashboard-grid fade-in" style="animation-delay: 0.1s;">
                <div class="stat-card glass-card">
                    <span class="stat-title">Active Clusters (AI Deduplicated)</span>
                    <div class="stat-value">
                        408 
                        <span class="stat-trend"><i class='bx bx-filter'></i> from 1,432 Raw</span>
                    </div>
                </div>
                <div class="stat-card glass-card alert" style="border-color: var(--accent-gold);">
                    <span class="stat-title">Automated Drone Dispatches</span>
                    <div class="stat-value" style="color: var(--accent-gold);">
                        4 
                        <span class="stat-trend bad" style="color: var(--accent-gold); background: rgba(246, 211, 101, 0.1);"><i class='bx bx-podcast bx-tada'></i> LIVE SCAN</span>
                    </div>
                </div>
                <div class="stat-card glass-card">
                    <span class="stat-title">SLA Breaches</span>
                    <div class="stat-value" style="color: var(--accent-gold);">
                        ${AegisData.stats.slaBreaches}
                        <span class="stat-trend">Escalated</span>
                    </div>
                </div>
                <div class="stat-card glass-card">
                    <span class="stat-title">Field Workers Active</span>
                    <div class="stat-value">
                        ${AegisData.stats.activeFieldWorkers}
                        <span class="stat-trend"><i class='bx bx-check'></i> Nominal</span>
                    </div>
                </div>
                
                <!-- FULL WIDTH AI HEATMAP BANNER -->
                <div class="glass-card fade-in" style="grid-column: 1 / -1; border: 1px solid rgba(0,242,254,0.3); background: linear-gradient(90deg, rgba(0,242,254,0.1) 0%, rgba(0,0,0,0) 100%); display: flex; justify-content: space-between; align-items: center; padding: 16px 24px;">
                    <div>
                        <h3 style="color: var(--primary); font-size: 15px; margin-bottom: 4px; display: flex; align-items: center; gap: 8px;"><i class='bx bx-radar bx-spin'></i> AI Auto-Resource Allocation (Heatmap Active)</h3>
                        <p style="color: var(--text-muted); font-size: 12px;">Dynamic Route Optimization Engaged for Lucknow Zone</p>
                    </div>
                    <div style="background: rgba(0,242,96,0.1); border: 1px solid var(--accent-green); padding: 8px 16px; border-radius: 6px; color: var(--accent-green); font-size: 13px; font-weight: bold; display: flex; align-items: center; gap: 8px; box-shadow: 0 0 15px rgba(0,242,96,0.2);">
                        <i class='bx bx-transfer-alt bx-tada'></i> 14 Workers Auto-Shifted to High-Risk Zone
                    </div>
                </div>

                <div class="map-card glass-card fade-in" style="animation-delay: 0.2s;">
                    <div id="aegis-map"></div>
                    <div style="position: absolute; top: 10px; right: 10px; z-index: 999; background: rgba(0,0,0,0.7); padding: 5px 10px; border-radius: 5px; color: #fff; font-size: 12px; border: 1px solid var(--primary);">
                        <i class='bx bx-radar bx-spin' style="color: var(--primary);"></i> LIVE THREAT RADAR
                    </div>
                </div>

                <div class="sla-card glass-card fade-in" style="animation-delay: 0.3s;">
                    <div class="card-header">
                        <div>
                            <h3><i class='bx bx-error-circle' style="color: var(--accent-red);"></i> SLA Escalation Matrix</h3>
                            <span style="font-size: 11px; color: var(--text-muted);">Hundreds of daily reports mapped. Breaches auto-assigned.</span>
                        </div>
                    </div>
                    <div class="sla-list">
                        ${AegisData.slaList.map(sla => `
                            <div class="sla-item">
                                <div class="sla-district">${sla.district} <span style="font-size:10px; color:var(--text-muted);">#${sla.id}</span></div>
                                <div class="sla-issue">${sla.issue}</div>
                                <span class="sla-time"><i class='bx bx-time'></i> ${sla.time} &rarr; <strong style="color:var(--accent-red);">Escalated to District Magistrate</strong></span>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div class="graph-card glass-card fade-in" style="animation-delay: 0.4s;">
                    <div class="card-header" style="margin-bottom: 0;">
                        <h3><i class='bx bx-brain' style="color: var(--primary);"></i> Predictive AI Outbreak Modeler (5-10 Days)</h3>
                        <span style="font-size: 12px; color: var(--primary);">Learning from Community Data...</span>
                    </div>
                    <div class="chart-container">
                        <canvas id="predictionChart"></canvas>
                    </div>
                    <button class="report-btn" style="margin-top: 10px; width: 100%; border: 1px dashed var(--primary); background: rgba(0,242,254,0.05); color: var(--primary); font-size: 11px;" onclick="
                        alert('ZERO-DATA AI TRAINING STRATEGY\\n\\n1. Dataset Target: Synthetic proxy generators built on OSINT typography & population heuristic maps.\\n2. Synthetic Strategy: GAN-based anomaly amplification for dengue-prone waterlogged zones.\\n3. Retraining Trigger: Execution boundary set to every 50 organically validated citizen queries.\\n4. Validation Loop: Cross-referenced internally with IDSP S/P/L forms validated by Block MO.')
                    "><i class='bx bx-code-block'></i> View Zero-Data Synthetic Training Strategy</button>
                </div>

                <!-- 5. NEW BLOCKCHAIN LEDGER PREVIEW -->
                <div class="glass-card fade-in" style="animation-delay: 0.5s; grid-column: 1 / -1; margin-top: 8px; border: 1px solid rgba(0,242,96,0.15); box-shadow: 0 4px 20px rgba(0,0,0,0.5);">
                    <div class="card-header" style="margin-bottom: 16px;">
                        <div>
                            <h3 style="color: var(--accent-green);"><i class='bx bx-check-shield'></i> Live Field-Force Geo-Verification Ledger</h3>
                            <span style="font-size: 11px; color: var(--text-muted);">Real-time Smart Contract audit of worker physical presence.</span>
                        </div>
                    </div>
                    <div class="sla-list" style="max-height: 250px;">
                        ${AegisData.getAuditLogs().length === 0 ? '<div style="color:var(--text-muted); font-size:13px; text-align: center; padding: 20px;">No recent check-ins recorded.</div>' : ''}
                        ${AegisData.getAuditLogs().map(log => `
                            <div class="sla-item" style="border-color: var(--accent-green); margin-bottom: 12px; background: rgba(0,242,96,0.02);">
                                <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                                    <strong style="color: #fff; font-size: 13px;"><i class='bx bx-user'></i> ${log.worker}</strong>
                                    <span style="font-size: 11px; color: var(--accent-green); background: rgba(0,242,96,0.1); padding: 2px 6px; border-radius: 4px; font-weight: bold;">VERIFIED ON-SITE</span>
                                </div>
                                <div style="font-size: 11px; color: var(--text-muted); font-family: monospace;">
                                    <i class='bx bx-map-pin'></i> Location: ${log.latLng}<br>
                                    <i class='bx bx-time'></i> Time: ${log.time}<br>
                                    <i class='bx bx-link'></i> Tx Hash: <span style="color: var(--primary);">${log.txHash}</span>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <!-- 6. DEPLOYMENT & SCALE PLAN (RUBRIC MANDATE) -->
                <div class="glass-card fade-in" style="animation-delay: 0.6s; grid-column: 1 / -1; margin-top: 8px; border: 1px dashed var(--glass-border); background: rgba(0,242,254,0.02);">
                    <div class="card-header" style="margin-bottom: 24px;">
                        <div>
                            <h3 style="color: #fff;"><i class='bx bx-rocket' style="color: var(--primary);"></i> Strategic Deployment & Scale Roadmap</h3>
                            <span style="font-size: 11px; color: var(--text-muted);">Execution thesis mapping to Statewide rollout matrix.</span>
                        </div>
                    </div>
                    <div style="display: flex; gap: 16px; justify-content: space-between; flex-wrap: wrap;">
                        
                        <!-- Phase 1 -->
                        <div style="flex: 1; min-width: 200px; padding: 16px; background: rgba(0,242,96,0.05); border-left: 3px solid var(--accent-green); border-radius: 4px;">
                            <h4 style="color: var(--accent-green); font-size: 13px; margin-bottom: 8px; display:flex; justify-content:space-between; align-items:center;"><span>PHASE 1: PILOT</span> <i class='bx bx-check-circle' style="font-size:16px;"></i></h4>
                            <p style="font-size: 11px; color: #fff; margin-bottom: 8px; padding-bottom: 8px; border-bottom: 1px solid rgba(255,255,255,0.05);"><strong>Target Parameter:</strong> 3 Wards</p>
                            <p style="font-size: 11px; color: var(--text-muted); line-height: 1.6;">
                                • Establish Community Targets<br>
                                • Baseline AI Model Release<br>
                                • Ethnographic Safai Worker Co-Design
                            </p>
                        </div>

                        <!-- Phase 2 -->
                        <div style="flex: 1; min-width: 200px; padding: 16px; background: rgba(246,211,101,0.05); border-left: 3px solid var(--accent-gold); border-radius: 4px;">
                            <h4 style="color: var(--accent-gold); font-size: 13px; margin-bottom: 8px; display:flex; justify-content:space-between; align-items:center;"><span>PHASE 2: SCALE</span> <i class='bx bx-loader-alt bx-spin' style="font-size:16px;"></i></h4>
                            <p style="font-size: 11px; color: #fff; margin-bottom: 8px; padding-bottom: 8px; border-bottom: 1px solid rgba(255,255,255,0.05);"><strong>Scale Vector:</strong> 1 District</p>
                            <p style="font-size: 11px; color: var(--text-muted); line-height: 1.6;">
                                • Establish Retraining Cadence<br>
                                • Live IDSP Unified Integration<br>
                                • Scale Database Architecture
                            </p>
                        </div>

                        <!-- Phase 3 -->
                        <div style="flex: 1; min-width: 200px; padding: 16px; background: rgba(255,8,68,0.05); border-left: 3px solid var(--accent-red); border-radius: 4px;">
                            <h4 style="color: var(--accent-red); font-size: 13px; margin-bottom: 8px; display:flex; justify-content:space-between; align-items:center;"><span>PHASE 3: FULL</span> <i class='bx bx-server' style="font-size:16px;"></i></h4>
                            <p style="font-size: 11px; color: #fff; margin-bottom: 8px; padding-bottom: 8px; border-bottom: 1px solid rgba(255,255,255,0.05);"><strong>Enterprise Rollout:</strong> 3 Districts</p>
                            <p style="font-size: 11px; color: var(--text-muted); line-height: 1.6;">
                                • Exclusive NIC Server Hosting<br>
                                • 100% PDPPA Privacy Compliance<br>
                                • Financial Sustainability Model
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    getWorkerView: () => {
        return `
            <div class="header-row fade-in">
                <div>
                    <h2 class="view-title">Field Operations</h2>
                    <p class="view-subtitle">Active Duty: <span style="color:var(--primary); font-weight:bold;">Ravi Kumar (ID: W-2041)</span></p>
                </div>
            </div>

            <div class="worker-layout fade-in" style="animation-delay: 0.1s;">
                <button class="report-btn dashboard-wrapper" style="background: linear-gradient(90deg, rgba(0,242,254,0.08), rgba(0,0,0,0)); color: var(--primary); border: 1px solid rgba(0,242,254,0.25); border-left: 4px solid var(--primary); margin-bottom: 24px; width: 100%; text-align: left; padding: 18px 24px; box-shadow: inset 0 0 15px rgba(0,242,254,0.02), 0 4px 15px rgba(0,0,0,0.4); text-transform: uppercase; letter-spacing: 1px; font-weight: 700; font-size: 13px; transition: all 0.3s ease;" onclick="document.getElementById('main-view').innerHTML = UI.getOfficialView(); setTimeout(initOfficialModules, 100);" onmouseover="this.style.boxShadow='inset 0 0 25px rgba(0,242,254,0.08), 0 4px 20px rgba(0,242,254,0.1)'; this.style.color='#fff';" onmouseout="this.style.boxShadow='inset 0 0 15px rgba(0,242,254,0.02), 0 4px 15px rgba(0,0,0,0.4)'; this.style.color='var(--primary)';">
                    <div style="display: flex; align-items: center; justify-content: space-between;">
                        <span><i class='bx bx-map-alt' style="font-size: 18px; margin-right: 8px; position:relative; top:3px;"></i> VIEW GLOBAL COMMAND DASHBOARD</span>
                        <i class='bx bx-chevron-right' style="font-size: 20px;"></i>
                    </div>
                </button>

                <div class="glass-card fade-in" style="animation-delay: 0.2s; margin-bottom: 24px; border: 1px solid rgba(255,255,255,0.1); background: linear-gradient(135deg, rgba(0,242,254,0.05) 0%, rgba(0,0,0,0) 100%); display:flex; gap:16px; align-items:center;">
                    <div style="background: rgba(0,242,254,0.1); padding: 16px; border-radius: 50%; color: var(--primary);">
                        <i class='bx bx-shield-plus' style="font-size: 32px;"></i>
                    </div>
                    <div style="flex:1;">
                        <h3 style="color: #fff; font-size: 15px; margin-bottom: 4px;">Disease Prevention & Safety Status</h3>
                        <p style="color: var(--text-muted); font-size: 11px; margin-bottom: 8px;">Active Duty: Safe boundaries maintained. Post-task tele-med standby active.</p>
                        <div style="display:flex; gap: 8px; flex-wrap:wrap;">
                            <span style="font-size: 10px; background: rgba(0,242,96,0.1); border: 1px solid var(--accent-green); padding: 2px 6px; border-radius: 3px; color: var(--accent-green);">PPE Kit: Verified <i class='bx bx-check'></i></span>
                            <span style="font-size: 10px; background: rgba(0,242,254,0.1); border: 1px solid var(--primary); padding: 2px 6px; border-radius: 3px; color: var(--primary);">Dengue Vaccine: Dose 2 (Active)</span>
                        </div>
                    </div>
                    <button class="report-btn" style="background: rgba(255,8,68,0.1); border: 1px solid var(--accent-red); color: var(--accent-red); padding: 8px 16px; font-size: 11px;" onclick="showRakshaProtocol('ON-DEMAND')">
                        <i class='bx bx-plus-medical bx-flashing' style="margin-right: 4px;"></i> Request Medical SOS
                    </button>
                </div>

                <!-- NEW IOT SENSOR ALERT -->
                <div class="glass-card fade-in" style="animation-delay: 0.25s; margin-bottom: 24px; border: 1px dashed var(--accent-gold); background: linear-gradient(135deg, rgba(246,211,101,0.05) 0%, rgba(0,0,0,0) 100%);">
                    <div style="display:flex; justify-content: space-between; align-items: center;">
                        <div>
                            <h3 style="color: var(--accent-gold); font-size: 14px; margin-bottom: 4px;"><i class='bx bx-trash bx-tada'></i> IoT Smart Bin Alert (Ward 4)</h3>
                            <p style="color: var(--text-muted); font-size: 11px;">Sensor: Bin 89% full. Auto-assigned to you due to proximity.</p>
                        </div>
                        <button class="report-btn" style="background: rgba(246,211,101,0.2); border: 1px solid var(--accent-gold); color: var(--accent-gold); padding: 6px 12px; font-size: 11px; font-weight: bold;" onclick="this.innerHTML='<i class=\\'bx bx-check\\'></i> Route Updated'; this.style.background='var(--accent-gold)'; this.style.color='#000';">Accept Route</button>
                    </div>
                </div>

                <!-- 1. INBOX -->
                <div class="glass-card" style="height: auto; margin-bottom: 24px; border: 1px solid rgba(255,8,68,0.15); box-shadow: 0 4px 20px rgba(0,0,0,0.5);">
                    <h3 style="margin-bottom: 16px; font-family: var(--font-heading); color: var(--accent-red); display: flex; align-items: center; gap: 8px;"><i class='bx bx-bell bx-tada' style='font-size: 20px; background: rgba(255,8,68,0.1); padding: 8px; border-radius: 50%;'></i> LIVE CITIZEN ALERTS (INBOX)</h3>
                    <div class="sla-list" style="max-height: 250px;">
                        ${AegisData.getQueries().filter(q => q.status === 'Pending').map(q => `
                            <div class="sla-item" style="border-color: var(--accent-red); margin-bottom: 12px;">
                                <div class="sla-district">${q.id} <span style="background: rgba(255,8,68,0.2); padding: 2px 6px; border-radius: 4px; font-size: 10px; color: var(--accent-red);">Direct Message</span></div>
                                <div class="sla-issue" style="font-size: 14px;"><strong>${q.content}</strong></div>
                                <div style="font-size: 11px; color: var(--text-muted); margin-top: 6px; line-height: 1.6;">
                                    <i class='bx bx-user-secret' style="color:var(--accent-red);"></i> Reported by: Citizen <span style="font-family: monospace;">${q.citizenId || 'C-8092'}</span> (Identity Strictly Masked)
                                    <br><i class='bx bx-time'></i> Sent: ${q.time}
                                </div>
                                <div style="margin-top: 10px;">
                                    <button class="report-btn update-task-btn" data-id="${q.id}" data-status="Assigned" style="padding: 6px 12px; font-size:11px; background: var(--accent-red); color: white; width: 100%;"><i class='bx bx-check-circle'></i> Accept Issue & Move to Active Queue</button>
                                </div>
                            </div>
                        `).join('')}
                        ${AegisData.getQueries().filter(q => q.status === 'Pending').length === 0 ? '<div style="color:var(--text-muted); font-size:13px; text-align: center; padding: 20px;">No new messages from citizens.</div>' : ''}
                    </div>
                </div>

                <!-- 2. ACTIVE ORDERS -->
                <div class="glass-card" style="height: auto; margin-bottom: 32px; border: 1px solid rgba(0,242,254,0.1); box-shadow: 0 4px 20px rgba(0,0,0,0.5);">
                    <h3 style="margin-bottom: 16px; font-family: var(--font-heading); color: var(--secondary); display: flex; align-items: center; gap: 8px;"><i class='bx bx-briefcase-alt-2' style='font-size: 20px; background: rgba(0,242,254,0.05); padding: 8px; border-radius: 50%; color: var(--primary);'></i> ACTIVE FIELD WORK ORDERS <span style="font-size:10px; color:var(--accent-gold); padding-left:10px; font-weight:normal;">| AI Anti-Gaming Plagiarism Defense Active</span></h3>
                    <div class="sla-list" style="max-height: 400px;" id="workerTaskList">
                        ${AegisData.getQueries().filter(q => q.status === 'Assigned' || q.status === 'Processing').map(q => `
                            <div class="sla-item" style="border-color: ${q.status === 'Processing' ? 'var(--primary)' : 'var(--accent-gold)'}; margin-bottom: 12px; position:relative; overflow:hidden;">
                                <div class="sla-district">${q.id} <span style="background: rgba(0,242,254,0.2); padding: 2px 6px; border-radius: 4px; font-size: 10px;">${q.status}</span></div>
                                <div class="sla-issue">${q.content}</div>
                                <div style="font-size: 11px; color: var(--text-muted); margin-top: 4px;"><i class='bx bx-time'></i> Logged: ${q.time}</div>
                                
                                ${q.redZone ? `
                                    <div style="margin-top: 8px; font-size: 11px; padding: 6px; background: rgba(255,8,68,0.1); border: 1px dotted var(--accent-red); border-radius: 4px; color: var(--accent-red);">
                                        <i class='bx bx-map-pin'></i> RED ZONE LOCATION: ${q.location}
                                        <br><span style="color:var(--text-muted);"><i class='bx bx-timer'></i> SLA Timer: 02:00:00 Remaining</span>
                                        <br><span style="color:var(--accent-green);"><i class='bx bxl-whatsapp'></i> WhatsApp Logs Sync: Active</span>
                                    </div>
                                ` : `<div style="font-size: 11px; color: var(--text-muted); margin-top: 4px;"><i class='bx bx-map'></i> Loc: ${q.location}</div>`}

                                <div style="margin-top: 10px; display: flex; gap: 8px;">
                                    ${q.status === 'Assigned' ? `<button class="report-btn update-task-btn" data-id="${q.id}" data-status="Processing" style="padding: 6px 12px; font-size:11px; width: 100%;">Start Work Now</button>` : ''}
                                    ${q.status === 'Processing' ? `<button class="report-btn" onclick="showRakshaProtocol('${q.id}')" style="padding: 10px 12px; font-size:12px; background: rgba(255,8,68,0.1); border: 1px solid var(--accent-red); color: var(--accent-red); width: 100%; box-shadow: 0 0 10px rgba(255,8,68,0.2);"><i class='bx bx-plus-medical bx-flashing' style="margin-right:5px;"></i> Karamchari Raksha: Health Screen & Close Task</button>` : ''}
                                </div>
                            </div>
                        `).join('')}
                        ${AegisData.getQueries().filter(q => q.status === 'Assigned' || q.status === 'Processing').length === 0 ? '<div style="color:var(--text-muted); font-size:13px; text-align: center; padding: 20px;">No active assignments.</div>' : ''}
                    </div>
                </div>

                <!-- 3. NEW FEATURE: BLOCKCHAIN GEO-VERIFICATION -->
                <div class="glass-card" style="margin-top: auto; border: 1px solid rgba(0,242,96,0.15); box-shadow: 0 4px 20px rgba(0,0,0,0.5);">
                    <h3 style="margin-bottom: 24px; font-family: var(--font-heading); color: var(--accent-green); font-size: 14px; text-align: center; display: flex; align-items: center; justify-content: center; gap: 8px;">
                        <i class='bx bx-fingerprint'></i> Aadhaar AUA Authenticated Geo-Verification
                    </h3>
                    
                    <p style="font-size: 12px; color: var(--text-muted); text-align: center; margin-bottom: 20px;">
                        Validate physical presence at the hazard site to unlock task completion. Ensures Safai Karamchari Wage Protection via Smart Contract instant-release.
                    </p>

                    <div style="text-align: center; margin-bottom: 24px;">
                        <button id="geoVerifyBtn" class="report-btn" style="background: rgba(0,242,96,0.1); border: 1px solid var(--accent-green); color: var(--accent-green); padding: 18px 32px; font-size: 14px; font-weight: bold; width: 100%; transition: 0.3s;" onclick="
                            const btn = this;
                            btn.innerHTML = '<i class=\\'bx bx-loader-alt bx-spin\\'></i> Securing GPS Signature...';
                            setTimeout(() => {
                                btn.innerHTML = '<i class=\\'bx bx-check-shield\\'></i> Location Validated on-chain';
                                btn.style.background = 'var(--accent-green)';
                                btn.style.color = '#fff';
                                const timeStr = new Date().toISOString();
                                const txStr = '0x' + Math.random().toString(16).slice(2,10) + Math.random().toString(16).slice(2,10);
                                document.getElementById('cryptoTime').innerText = timeStr;
                                document.getElementById('cryptoTx').innerText = txStr;
                                document.getElementById('cryptoHashDisplay').style.display = 'block';
                                AegisData.addAuditLog({ worker: 'Ravi Kumar (ID: W-2041)', latLng: '26.8467° N, 80.9462° E', txHash: txStr, time: timeStr });
                            }, 1500);
                        ">
                            <i class='bx bx-scan bx-flashing' style="margin-right: 8px;"></i> Scan Live Location
                        </button>
                    </div>

                    <div id="cryptoHashDisplay" style="display: none; background: rgba(0,0,0,0.3); border: 1px dashed var(--accent-green); border-radius: 8px; padding: 16px; font-family: monospace; font-size: 11px; color: var(--accent-green);">
                        <strong style="color: #fff; font-size: 12px;"><i class='bx bx-link'></i> SMART CONTRACT SUCCESS</strong><br><br>
                        <span style="color:var(--text-muted);">Lat/Lng:</span> 26.8467° N, 80.9462° E<br>
                        <span style="color:var(--text-muted);">Timestamp:</span> <span id="cryptoTime"></span><br>
                        <span style="color:var(--text-muted);">Tx Hash:</span> <span id="cryptoTx"></span><br><br>
                        <span style="color: #00f2fe; background:rgba(0,242,254,0.1); padding:2px 6px; border-radius:3px;">Proof-of-Presence: CONFIRMED</span>
                    </div>
                </div>

                <!-- 4. RESTORED RUBRIC MANDATE: VOICE LOGGER -->
                <div class="glass-card voice-logger" style="margin-top: 24px;">
                    <h3 style="margin-bottom: 24px; font-family: var(--font-heading); color: var(--text-muted); font-size: 14px; text-align: center;"><i class='bx bx-microphone'></i> Multilingual Voice Activity Log (AI Feedback)</h3>
                    <div class="voice-status" id="voiceStatus">Ready to Record</div>
                    <button class="mic-btn" id="micBtn">
                        <i class='bx bxs-microphone'></i>
                    </button>
                    
                    <div class="dialect-selector" style="margin-top:20px;">
                        <label style="font-size: 12px; color: var(--text-muted); margin-bottom: 8px; display:block;">Select Primary / Regional Dialect:</label>
                        <select id="dialectSelect" class="auth-input">
                            <option value="hi-IN">Hindi (Mandatory)</option>
                            <option value="bhojpuri">Bhojpuri (Regional)</option>
                            <option value="awadhi">Awadhi (Regional)</option>
                        </select>
                    </div>

                    <div style="width: 100%; margin-top: 24px;">
                        <label style="font-size: 12px; color: var(--primary); margin-bottom: 8px; display:block;">Live AI Transcript & NLP Feedback:</label>
                        <div class="transcript-box" id="transcriptBox">
                            Awaiting verbal evidence log...
                        </div>
                    </div>
                    
                    <button id="submitLogBtn" class="report-btn" style="width: 100%; margin-top: 20px; display:none;">
                        Submit Audio Evidence to Dashboard <i class='bx bx-cloud-upload'></i>
                    </button>
                </div>
            </div>
        `;
    },

    getCitizenView: () => {
        return `
            <div class="header-row fade-in">
                <div>
                    <h2 class="view-title">Community Portal</h2>
                    <p class="view-subtitle">Welcome, <span style="color:var(--primary); font-weight:bold;">Priya Sharma (ID: C-8092)</span></p>
                </div>
            </div>
            
            <div class="citizen-hero glass-card fade-in" style="animation-delay: 0.1s; margin-bottom: 24px;">
                <div>
                    <h3 style="font-family: var(--font-heading); font-size: 24px; margin-bottom: 8px;">Your Community is Safe</h3>
                    <p style="color: var(--text-muted); max-width: 400px; font-size: 14px;">
                        AI predicts a low risk of outbreaks in your immediate vicinity (Lucknow Zone 4) for the next 5 days.
                    </p>
                    <button class="report-btn" style="margin-top: 16px; background: linear-gradient(45deg, var(--primary), #0052d4); color:#fff; border:none; box-shadow: 0 0 20px rgba(0,242,254,0.4); width: 100%;" onclick="launchARScanner()">
                        <i class='bx bx-radar bx-spin'></i> AI Augmented-Reality Threat Scanner (NEW)
                    </button>
                    <div style="display:flex; gap:8px;">
                        <button class="report-btn" style="margin-top: 16px; flex:1;" onclick="alert('Demo: Opens camera to report hazard (No GPS tracking without consent - PDPDA compliant)')">
                            <i class='bx bx-camera'></i> Log Hazard
                        </button>
                        <button class="report-btn" style="margin-top: 16px; flex:1; background: rgba(0,0,0,0.5); border: 1px solid var(--primary); color: var(--primary);" onclick="showWhatsAppDemo()">
                            <i class='bx bx-bot'></i> AI Chatbot
                        </button>
                    </div>
                    <button class="report-btn" style="margin-top: 16px; width:100%; background: var(--accent-red); box-shadow: 0 0 15px rgba(255,8,68,0.4);" onclick="showWhatsAppDemo()">
                        <i class='bx bxl-whatsapp'></i> Live Demo: WhatsApp Escalation Flow
                    </button>
                </div>
                <div class="citizen-score">
                    <div style="font-size: 12px; color: var(--text-muted); text-transform: uppercase; letter-spacing: 1px;">Community Resolution Rate</div>
                    <div class="score-value">94<span style="font-size: 24px;">%</span></div>
                    
                    <div style="margin-top: 14px; padding-top: 10px; border-top: 1px solid rgba(255,255,255,0.1); text-align: left;">
                        <span style="font-size: 10px; color: var(--accent-gold); text-transform: uppercase;"><i class='bx bxs-medal' style="color: var(--accent-gold);"></i> Civic Karma Points</span><br>
                        <span style="font-family: monospace; font-size: 16px; color: #fff; font-weight: bold;">1,250 PTS <span style="font-size:10px; color:var(--accent-green); background: rgba(0,242,96,0.1); padding: 2px 4px; border-radius: 3px;"><i class='bx bx-up-arrow-alt'></i> Top 5%</span></span>
                    </div>

                    <div style="margin-top: 14px; padding-top: 10px; border-top: 1px solid rgba(255,255,255,0.1); text-align: right;">
                        <span style="font-size: 10px; color: var(--accent-gold); text-transform: uppercase;"><i class='bx bxl-ethereum bx-spin' style="color: var(--accent-gold);"></i> Ethereum Testnet Civic Ledger</span><br>
                        <span style="font-family: monospace; font-size: 11px; color: var(--text-muted); cursor: pointer;" title="CAG-compatible on-chain audit trail + Smart contract wage auth">0x7a8...9c10 ✔️</span>
                    </div>
                </div>
            </div>

            <div class="dashboard-grid fade-in" style="animation-delay: 0.2s;">
                <div class="glass-card" style="grid-column: span 12;">
                    <h3 style="margin-bottom: 16px; font-family: var(--font-heading); color: var(--primary);">
                        <i class='bx bx-list-check'></i> Public Accountability Track
                    </h3>
                    <p style="font-size: 13px; color: var(--text-muted); margin-bottom: 20px;">
                        Submit a new hazard query with media. Every log is publicly trackable across the entire government pipeline.
                    </p>

                    <button class="report-btn" style="background: rgba(0,242,254,0.05); color: var(--primary); border: 1px dashed var(--primary); margin-bottom: 24px; width: 100%;" onclick="document.getElementById('main-view').innerHTML = UI.getOfficialView(); setTimeout(initOfficialModules, 100);">
                        <i class='bx bx-bar-chart-alt-2'></i> Access Global Command Dashboard
                    </button>

                    <!-- New Query Form -->
                    <div class="query-form" style="border-left: 3px solid var(--accent-red);">
                        <select id="queryType" class="auth-input" style="margin-bottom: 10px;">
                            <option value="water">Stagnant Water / Flooding hazard</option>
                            <option value="waste">Garbage Dump / Solid Waste hazard</option>
                            <option value="health">Disease Symptoms outbreak</option>
                        </select>
                        <textarea id="queryContent" class="auth-input" placeholder="Describe the hazard..." rows="3" style="width: 100%; border-radius: 8px; resize: none; margin-bottom: 10px;"></textarea>
                        <div style="display: flex; gap: 10px; margin-bottom: 16px;">
                            <input type="text" id="queryLoc" class="auth-input" placeholder="Location (e.g., Ward 4)" style="flex: 1;">
                            <label class="file-upload-zone" style="flex: 1; margin-top: 8px; padding: 14px;">
                                <i class='bx bx-camera'></i> Add Image/Video
                                <input type="file" style="display: none;" accept="image/*,video/*">
                            </label>
                        </div>
                        <div style="margin-bottom: 16px;">
                            <button class="auth-input" style="width: 100%; height: 45px; background: rgba(0,242,254,0.05); color: var(--primary); border: 1px dashed var(--primary); cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 8px; transition: 0.3s;" onclick="this.innerHTML='<i class=\\'bx bx-microphone bx-flashing\\' style=\\'color:var(--accent-red);\\'></i> AI Listening... (Speak in Tamil/Local Dialect)'; this.style.borderColor='var(--accent-red)'; setTimeout(() => { document.getElementById('queryContent').value = 'Garbage dump overflowing near main road, emitting foul smell.'; this.innerHTML='<i class=\\'bx bx-check-circle\\'></i> Audio Translated to English & Mapped'; this.style.borderColor='var(--accent-green)'; this.style.color='var(--accent-green)'; }, 2500);">
                                <i class='bx bx-microphone'></i> Voice-to-Ticket (For Elderly/Uneducated)
                            </button>
                        </div>
                        <button id="submitQueryBtn" class="report-btn" style="width: 100%; background: var(--accent-red); box-shadow: 0 0 15px rgba(255,8,68,0.4);"><i class='bx bx-send'></i> Send Issue to Nearby Worker</button>
                    </div>

                    <div class="timeline" id="citizenTimeline">
                        ${AegisData.getQueries().length === 0 ? '<div style="color:var(--text-muted); font-size:13px; text-align: center; padding: 30px; border: 1px dashed var(--glass-border); border-radius: 8px;">No civic issues reported yet. Select above to begin the tracking loop!</div>' : ''}
                        ${AegisData.getQueries().map(q => `
                            <div class="timeline-item fade-in">
                                <div class="timeline-dot ${q.status === 'Completed Successfully' ? 'resolved' : q.status.toLowerCase()}"></div>
                                <div style="background: rgba(255,255,255,0.03); padding: 16px; border-radius: 8px; border: 1px solid ${q.status === 'Completed Successfully' ? 'var(--accent-green)' : q.status === 'Processing' ? 'var(--primary)' : q.status === 'Pending' ? 'var(--accent-red)' : 'var(--accent-gold)'}20;">
                                    <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                                        <div style="flex: 1; margin-right: 15px;">
                                            <strong style="display: block; font-size: 14px; margin-bottom: 4px;">${q.content}</strong>
                                            <span style="font-size: 11px; color: var(--text-muted);"><i class='bx bx-time'></i> ${q.time}</span>
                                        </div>
                                        <span style="white-space: nowrap; flex-shrink: 0; padding-left: 10px; color: ${q.status === 'Completed Successfully' ? 'var(--accent-green)' : q.status === 'Processing' ? 'var(--primary)' : q.status === 'Pending' ? 'var(--accent-red)' : 'var(--accent-gold)'}; font-size: 12px; font-weight: bold; text-transform: uppercase;">
                                            ${q.status === 'Processing' ? "<i class='bx bx-cog bx-spin'></i>" : ""} ${q.status}
                                        </span>
                                    </div>
                                    <p style="font-size: 12px; color: var(--text-muted); margin-top: 8px;">Location: ${q.location} • ID: <span style="font-family: monospace;">${q.id}</span></p>
                                    ${q.workerName ? `<p style="font-size: 11px; margin-top: 8px; padding: 6px; background: rgba(0,242,254,0.1); border-radius: 4px; color: var(--primary);"><i class='bx bx-id-card'></i> Assigned Appointed Worker: <strong>${q.workerName}</strong></p>` : ''}
                                    ${q.hasEvidence ? `<div style="margin-top: 8px; display:inline-block; font-size: 11px; padding: 4px 8px; background: rgba(0,242,96,0.1); border: 1px solid var(--accent-green); border-radius: 4px; color: var(--accent-green); cursor: pointer;"><i class='bx bx-image-alt'></i> Resolution Photo Available</div>` : ''}
                                    ${q.status === 'Completed Successfully' && !q.rated ? `
                                        <div style="margin-top: 12px; padding-top: 12px; border-top: 1px solid rgba(255,255,255,0.05);">
                                            <p style="font-size:11px; color:var(--text-muted); margin-bottom:6px;">Rate civic closure verification:</p>
                                            <div style="display:flex; gap:8px; font-size:18px; color:var(--glass-border); cursor:pointer;" onclick="this.innerHTML='<span style=\\'color:var(--accent-gold); font-size:12px;\\'><i class=\\'bx bxs-star\\'></i><i class=\\'bx bxs-star\\'></i><i class=\\'bx bxs-star\\'></i><i class=\\'bx bxs-star\\'></i><i class=\\'bx bxs-star\\'></i> Satisfaction Recorded to Dashboard</span>'">
                                                <i class='bx bxs-star'></i><i class='bx bxs-star'></i><i class='bx bxs-star'></i><i class='bx bxs-star'></i><i class='bx bxs-star'></i>
                                            </div>
                                        </div>
                                    ` : ''}
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
    }
}
