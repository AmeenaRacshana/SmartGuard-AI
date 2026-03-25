// --- Mock Data Layer ---

const AegisData = {
    // Official Dashboard Stats
    stats: {
        totalHazards: 1432,
        aiPredictedOutbreaks: 3,
        slaBreaches: 12,
        activeFieldWorkers: 408 // Represents ASHA / Frontline syncs
    },

    // AI Predictions (5-10 days ahead)
    predictions: {
        districts: ['Lucknow', 'Varanasi', 'Gorakhpur'],
        diseases: ['Dengue', 'Typhoid', 'Cholera'],
        chartData: {
            labels: ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5', 'Day 6', 'Day 7', 'Day 8', 'Day 9', 'Day 10'],
            datasets: [
                {
                    label: 'Predicted Dengue Risk (Lucknow) - AI Model Alpha',
                    data: [12, 19, 23, 29, 35, 42, 58, 65, 80, 92], // Rising drastically implies outbreak
                    borderColor: '#ff0844',
                    backgroundColor: 'rgba(255, 8, 68, 0.1)',
                    tension: 0.4,
                    fill: true
                },
                {
                    label: 'Predicted Typhoid Risk (Gotakhpur) - AI Model Beta',
                    data: [5, 8, 9, 12, 14, 15, 15, 16, 15, 14], // Stable
                    borderColor: '#f6d365',
                    backgroundColor: 'rgba(246, 211, 101, 0.1)',
                    tension: 0.4,
                    fill: true
                }
            ]
        }
    },

    // Map Hotspots - High Density "Big Data" Simulation (Uttar Pradesh)
    hotspots: [
        // LUCKNOW HUB
        { lat: 26.8480, lng: 80.9450, type: 'Dengue Cluster', severity: 'red', title: 'Gomti Nagar Sec B - 12 AI Predictive Cases' },
        { lat: 26.8450, lng: 80.9470, type: 'Drainage Block', severity: 'red', title: 'Aminabad Drain - Solid Waste Clog' },
        { lat: 26.8440, lng: 80.9420, type: 'Waterlogging', severity: 'yellow', title: 'Hazratganj - 2ft Stagnation' },
        { lat: 26.8490, lng: 80.9480, type: 'Worker [Active]', severity: 'blue', title: 'UP-W809 - GeoVerified' },
        { lat: 26.8430, lng: 80.9490, type: 'Mosquito Site', severity: 'yellow', title: 'Abandoned Site (Ward 4)' },
        { lat: 26.8475, lng: 80.9410, type: 'Zero-Risk', severity: 'green', title: 'Alambagh - Fogging Done' },
        { lat: 26.8420, lng: 80.9440, type: 'SLA Breach', severity: 'red', title: 'Zone 5 Dustbin - Overdue 48h' },
        { lat: 26.8520, lng: 80.9540, type: 'Prediction Alert', severity: 'yellow', title: 'Indira Nagar - Rise in Malaria cases' },
        { lat: 26.8390, lng: 80.9390, type: 'Worker [Active]', severity: 'blue', title: 'UP-W402 - Commencing cleanup' },
        { lat: 26.8560, lng: 80.9600, type: 'Zero-Risk', severity: 'green', title: 'Mahanagar - Sanitized' },
        
        // KANPUR
        { lat: 26.4499, lng: 80.3319, type: 'Critical Outbreak', severity: 'red', title: 'Kanpur Central - Severe Typhoid Cluster' },
        { lat: 26.4600, lng: 80.3400, type: 'Drone Dispatch', severity: 'blue', title: 'Kanpur Ariel Sweep Node' },
        { lat: 26.4400, lng: 80.3200, type: 'Waterlogging', severity: 'yellow', title: 'Swaroop Nagar - Flooding' },
        { lat: 26.4700, lng: 80.3500, type: 'Zero-Risk', severity: 'green', title: 'Civil Lines - Cleared' },
        { lat: 26.4350, lng: 80.3150, type: 'SLA Breach', severity: 'red', title: 'Kidwai Nagar - Sewage Overflow' },

        // VARANASI
        { lat: 25.3176, lng: 82.9739, type: 'River Contamination', severity: 'red', title: 'Dashashwamedh Ghat - Toxic Waste' },
        { lat: 25.3200, lng: 82.9800, type: 'Worker [Active]', severity: 'blue', title: 'UP-W112 - River cleaning initiated' },
        { lat: 25.3100, lng: 82.9600, type: 'Mosquito Site', severity: 'yellow', title: 'Assi Ghat - Stagnant puddles' },
        { lat: 25.3300, lng: 82.9900, type: 'Zero-Risk', severity: 'green', title: 'Sarnath - Drone Disinfected' },
        
        // PRAYAGRAJ
        { lat: 25.4358, lng: 81.8463, type: 'Dengue Cluster', severity: 'red', title: 'Civil Lines - High Vector Risk' },
        { lat: 25.4400, lng: 81.8500, type: 'Waterlogging', severity: 'yellow', title: 'Sangam Area - Post-rain flood' },
        { lat: 25.4300, lng: 81.8400, type: 'Worker [Active]', severity: 'blue', title: 'UP-W777 - Trash removal' },
        
        // AGRA
        { lat: 27.1767, lng: 78.0081, type: 'SLA Breach', severity: 'red', title: 'Tajganj - Waste piled 72 Hrs' },
        { lat: 27.1800, lng: 78.0100, type: 'Worker [Active]', severity: 'blue', title: 'UP-W901 - SLA Emergency Response' },
        { lat: 27.1700, lng: 78.0000, type: 'Zero-Risk', severity: 'green', title: 'Fatehabad Road - Safe Zone' },

        // GORAKHPUR
        { lat: 26.7606, lng: 83.3732, type: 'AI Predictive Alert', severity: 'yellow', title: 'Gorakhnath - Rising Encephalitis Vectors' },
        { lat: 26.7700, lng: 83.3800, type: 'Drainage Block', severity: 'red', title: 'Gita Press Area - Overflow' },
        
        // MEERUT
        { lat: 28.9845, lng: 77.7064, type: 'Critical Outbreak', severity: 'red', title: 'Meerut Cantt - Viral Fever Spike' },
        { lat: 28.9900, lng: 77.7100, type: 'Worker [Active]', severity: 'blue', title: 'UP-W221 - Area Scan' }
    ],

    // SLA Breaches
    slaList: [
        { id: 'SLA-1011', district: 'Lucknow', issue: 'Garbage Dump uncleared for > 48hrs (High Dengue Risk)', time: '-12 Hrs Overdue', status: 'escalated' },
        { id: 'SLA-1012', district: 'Varanasi', issue: 'Sewer Line Clogged - Repeated Citizen Reports', time: '-24 Hrs Overdue', status: 'escalated' },
        { id: 'SLA-1013', district: 'Gorakhpur', issue: 'Mosquito Fogging delayed by local authority', time: '-4 Hrs Overdue', status: 'warn' }
    ],

    // Citizen Reports Map Feed (Dynamic State Persistence)
    initQueries: () => {
        if (!localStorage.getItem('aegis_queries_empty_v1')) {
            const defaultQueries = []; // Start completely empty for the demo!
            localStorage.setItem('aegis_queries_empty_v1', JSON.stringify(defaultQueries));
        }
    },
    getQueries: () => JSON.parse(localStorage.getItem('aegis_queries_empty_v1')) || [],
    addQuery: (query) => {
        const queries = AegisData.getQueries();
        queries.unshift(query);
        localStorage.setItem('aegis_queries_empty_v1', JSON.stringify(queries));
    },
    updateQueryStatus: (id, newStatus, extra = {}) => {
        const queries = AegisData.getQueries();
        const index = queries.findIndex(q => q.id === id);
        if(index > -1) {
            queries[index].status = newStatus;
            if(extra.workerName) queries[index].workerName = extra.workerName;
            if(extra.hasEvidence) queries[index].hasEvidence = extra.hasEvidence;
            if(extra.redZone) queries[index].redZone = extra.redZone;
            localStorage.setItem('aegis_queries_empty_v1', JSON.stringify(queries));
        }
    },

    // --- Enterprise Geo-Auditing ---
    getAuditLogs: () => JSON.parse(localStorage.getItem('smartguard_audit_logs')) || [],
    addAuditLog: (log) => {
        const logs = AegisData.getAuditLogs();
        logs.unshift(log); // Add to top stack
        localStorage.setItem('smartguard_audit_logs', JSON.stringify(logs));
    }
};

AegisData.initQueries();
