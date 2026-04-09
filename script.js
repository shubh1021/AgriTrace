const translations = {
    en: {
        app_title: "AgroAssist Analytics",
        farm_selector: "Operational Farm",
        nav_dashboard: "Dashboard",
        nav_reports: "Historical Reports",
        nav_settings: "System Settings",
        select_date: "Analysis Date:",
        input_title: "Farm Telemetry & Soil Metrics",
        input_subtitle: "Live data binding via CSV. Override sliders manually if needed.",
        nitrogen: "Nitrogen (N)",
        phosphorus: "Phosphorus (P)",
        potassium: "Potassium (K)",
        temperature: "Temperature (°C)",
        humidity: "Humidity (%)",
        ph: "Soil pH",
        rainfall: "Rainfall (mm)",
        analyze_btn: "Run Analysis Matrix",
        sync_status: "Syncing Dataset...",
        results_title: "Agronomist Field Report",
        empty_report: "Awaiting telemetry data trigger for prescriptive analytics.",
        crop_suitability: "Recommended Crops",
        safety_guardrail: "Safety Guardrail Alert",
        toxicity_warning: "Critical: High Nitrogen limits detected. Block Urea prescription to prevent root toxicity.",
        fertilizer_prescription: "Fertilizer Prescription",
        presc_1: "Inject 25kg DAP/acre for Phosphorus optimization.",
        presc_2: "Add 10kg MOP/acre to stabilize Potassium.",
        presc_normal: "Soil metrics stabilized. Continue standard organic protocols.",
        crop_1: "Wheat", crop_2: "Maize", crop_3: "Sugarcane", crop_4: "Rice", crop_5: "Soybean", crop_6: "Cotton", crop_7: "Chickpea",
        pesticide_alerts: "Pesticide Alerts",
        rainfall_trend: "Rainfall Trend",
        temperature_trend: "Temperature Trend",
        yield_summary: "Yield Summary",
        nav_farm: "Operational Farm"
    },
    // Hi/Mr abbreviated for this script
    hi: {
        app_title: "कृषि-सहायक एनालिटिक्स",
        farm_selector: "परिचालन खेत",
        nav_dashboard: "डैशबोर्ड",
        nav_reports: "ऐतिहासिक रिपोर्ट",
        nav_settings: "सिस्टम सेटिंग्स",
        select_date: "विश्लेषण तिथि:",
        input_title: "खेत टेलीमेट्री मेट्रिक्स",
        input_subtitle: "सीएसवी के माध्यम से लाइव डेटा।",
        nitrogen: "नाइट्रोजन (N)",
        phosphorus: "फास्फोरस (P)",
        potassium: "पोटेशियम (K)",
        temperature: "तापमान (°C)",
        humidity: "नमी (%)",
        ph: "मिट्टी का पीएच (pH)",
        rainfall: "वर्षा (मिमी)",
        analyze_btn: "विश्लेषण मैट्रिक्स चलाएं",
        sync_status: "डेटा सिंक हो रहा है...",
        results_title: "कृषिविज्ञानी खेत रिपोर्ट",
        empty_report: "विश्लेषण के लिए डेटा की प्रतीक्षा कर रहा है।",
        crop_suitability: "अनुशंसित फसलें",
        safety_guardrail: "सुरक्षा अलर्ट",
        toxicity_warning: "महत्वपूर्ण: उच्च नाइट्रोजन का स्तर पाया गया! यूरिया का उपयोग रोकें।",
        fertilizer_prescription: "उर्वरक नुस्खा",
        presc_1: "फास्फोरस के लिए 25 किलो डीएपी (DAP) लगाएं।",
        presc_2: "पोटेशियम के लिए 10 किलो एमओपी (MOP) डालें।",
        presc_normal: "मिट्टी के मानक अनुकूल श्रेणीत आहेत।",
        crop_1: "गेहूँ", crop_2: "मक्का", crop_3: "गन्ना", crop_4: "चावल", crop_5: "सोयाबीन", crop_6: "कपास", crop_7:"चना",
        pesticide_alerts: "कीटनाशक अलर्ट",
        rainfall_trend: "वर्षा का रुझान",
        temperature_trend: "तापमान का रुझान",
        yield_summary: "उपज सारांश",
        nav_farm: "परिचालन खेत"
    },
    mr: {
        app_title: "कृषी-सहाय्यक विश्लेषण",
        farm_selector: "ऑपरेशनल शेत",
        nav_dashboard: "डॅशबोर्ड",
        nav_reports: "ऐतिहासिक अहवाल",
        nav_settings: "सिस्टम सेटिंग्ज",
        select_date: "विश्लेषण तारीख:",
        input_title: "शेती टेलिमेट्री मेट्रिक्स",
        input_subtitle: "सीएसव्ही द्वारे थेट डेटा बाइंडिंग.",
        nitrogen: "नायट्रोजन (N)",
        phosphorus: "फॉस्फरस (P)",
        potassium: "पोटॅशियम (K)",
        temperature: "तापमान (°C)",
        humidity: "आर्द्रता (%)",
        ph: "मातीचा सामू (pH)",
        rainfall: "पाऊस (मिमी)",
        analyze_btn: "विश्लेषण चालवा",
        sync_status: "डेटा सिंक करत आहे...",
        results_title: "कृषीतज्ज्ञ क्षेत्र अहवाल",
        empty_report: "अहवाल तयार करण्यासाठी डेटाची प्रतीक्षा करत आहे.",
        crop_suitability: "शिफारस केलेली पिके",
        safety_guardrail: "सुरक्षा इशारा",
        toxicity_warning: "गंभीर: उच्च नायट्रोजन पातळी! युरियाचा वापर थांबवा.",
        fertilizer_prescription: "खत शिफारस",
        presc_1: "फॉस्फरससाठी 25 किलो डीएपी (DAP) वापरा.",
        presc_2: "पोटॅशियम राखण्यासाठी 10 किलो एमओपी (MOP) घाला.",
        presc_normal: "मातीचे मानक योग्य श्रेणीत आहेत.",
        crop_1: "गहू", crop_2: "मका", crop_3: "ऊस", crop_4: "तांदूळ", crop_5: "सोयाबीन", crop_6: "कापूस", crop_7:"हरभरा",
        pesticide_alerts: "कीटकनाशक सूचना",
        rainfall_trend: "पावसाचा कल",
        temperature_trend: "तापमानाचा कल",
        yield_summary: "उत्पन्न सारांश",
        nav_farm: "ऑपरेशनल शेत"
    }
};

let currentLang = 'en';

// Initialization
document.addEventListener("DOMContentLoaded", () => {
    loadAllDatasets().then(() => {
        initFarmSelector();
        initLanguageToggles();
        initSliders();
        
        document.getElementById('analyze-btn').addEventListener('click', generateReportTrigger);

        // Initial load
        const farmSelect = document.getElementById('farm-selector');
        if (farmSelect.options.length > 0) {
            populateDatesForFarm(farmSelect.value);
        }
    });
});


function parseCSV(csvText) {
    if (!csvText) return [];
    const lines = csvText.trim().split('\n').map(l => l.trim()).filter(l => l);
    if (lines.length < 2) return [];
    const headers = lines[0].split(',').map(h => h.trim());
    return lines.slice(1).map(line => {
        const values = line.split(',').map(v => v.trim());
        const obj = {};
        headers.forEach((h, i) => obj[h] = values[i]);
        return obj;
    });
}

function loadAllDatasets() {
    return new Promise((resolve) => {
        if (!window.appDataRaw) {
            console.warn("No raw data found in window.appDataRaw");
            resolve();
            return;
        }

        const datasets = {};
        for (const [key, csv] of Object.entries(window.appDataRaw)) {
            datasets[key] = parseCSV(csv);
        }

        window.appDatasets = {
            ...datasets,
            getLatestEntry: (dataset) => dataset && dataset.length > 0 ? dataset[dataset.length - 1] : null,
            getHistory: (dataset, filterKey, filterValue) => {
                if (!dataset) return [];
                return dataset.filter(d => d[filterKey] === filterValue);
            }
        };

        // Specific handling for AgroData (the main telemetry DB)
        if (window.appDataRaw['Crop_recommendation']) {
            window.rawCSVData = window.appDataRaw['Crop_recommendation'];
            parseAgroData();
        }

        console.log("All datasets loaded:", Object.keys(datasets));
        resolve();
    });
}

function parseAgroData() {
    if (!window.rawCSVData) return;
    const db = {};
    const data = parseCSV(window.rawCSVData);
    
    data.forEach(item => {
        let label = item.label;
        if (!label) return;
        
        let rawDate = item.Date;
        let dateKey = rawDate;
        if (rawDate && rawDate.includes('/')) {
            const parts = rawDate.split('/');
            if(parts.length === 3) {
                dateKey = `${parts[2]}-${parts[0].padStart(2, '0')}-${parts[1].padStart(2, '0')}`;
            }
        }
        
        let farmId = "Farm_" + label.charAt(0).toUpperCase() + label.slice(1);
        if (!db[farmId]) db[farmId] = {};
        
        db[farmId][dateKey] = {
            nitrogen: parseFloat(item.N),
            phosphorus: parseFloat(item.P),
            potassium: parseFloat(item.K),
            temperature: parseFloat(item.temperature),
            humidity: parseFloat(item.humidity),
            ph: parseFloat(item.ph),
            rainfall: parseFloat(item.rainfall),
            originalLabel: item.label
        };
    });
    window.AgroData = db;
    window.AgroFarms = Object.keys(db).sort();
}


// Localization
function updateLanguage(lang) {
    currentLang = lang;
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });

    const analyzeBtnText = document.querySelector('#analyze-btn span');
    analyzeBtnText.textContent = translations[lang]['analyze_btn'];
    
    if(!document.getElementById('results-display').classList.contains('hidden')){
         generateReport(); 
    }
}

function initLanguageToggles() {
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            updateLanguage(e.target.getAttribute('data-lang'));
        });
    });
}

// Data Binding via data.js
function initFarmSelector() {
    const db = window.AgroData || {};
    const farms = window.AgroFarms || [];
    
    const selector = document.getElementById('farm-selector');
    farms.forEach(farm => {
        const opt = document.createElement('option');
        opt.value = farm;
        // Format name nicely
        opt.textContent = farm.replace('_', ' ');
        selector.appendChild(opt);
    });

    selector.addEventListener('change', (e) => {
        populateDatesForFarm(e.target.value);
    });

    // Date picker event
    document.getElementById('dataset-date').addEventListener('change', (e) => {
        bindDataToSensors(document.getElementById('farm-selector').value, e.target.value);
    });
}

function populateDatesForFarm(farmId) {
    const db = window.AgroData || {};
    const datePicker = document.getElementById('dataset-date');
    
    if (db[farmId]) {
        const dates = Object.keys(db[farmId]).sort(); // oldest to newest
        if (dates.length > 0) {
            datePicker.min = dates[0];
            datePicker.max = dates[dates.length - 1];
            // Select the most recent date by default
            datePicker.value = dates[dates.length - 1]; 
            
            // Trigger bind
            bindDataToSensors(farmId, datePicker.value);
            
            // Visual feedback
            const syncStatus = document.getElementById('db-status');
            syncStatus.classList.remove('offline');
            syncStatus.querySelector('span:last-child').textContent = "Synced Node: " + farmId;
        }
    }
}

function bindDataToSensors(farmId, dateString) {
    const db = window.AgroData || {};
    const record = db[farmId]?.[dateString];
    
    if (record) {
        updateSliderParam('nitrogen', record.nitrogen);
        updateSliderParam('phosphorus', record.phosphorus);
        updateSliderParam('potassium', record.potassium);
        updateSliderParam('temperature', record.temperature);
        updateSliderParam('humidity', record.humidity);
        updateSliderParam('ph', record.ph);
        updateSliderParam('rainfall', record.rainfall);

        // Store original label in DOM for the AI output to utilize
        document.getElementById('agri-form').dataset.trueLabel = record.originalLabel;
    }
}

// Sliders UI
function initSliders() {
    const inputs = ['nitrogen', 'phosphorus', 'potassium', 'temperature', 'humidity', 'ph', 'rainfall'];
    inputs.forEach(id => {
        const slider = document.getElementById(id);
        const display = getDisplayElement(id);
        if (slider && display) {
            slider.addEventListener('input', (e) => {
                display.textContent = e.target.value;
                document.getElementById('db-status').querySelector('span:last-child').textContent = "Manual Override";
                document.getElementById('db-status').classList.add('offline');
            });
        }
    });
    // Load datasets after sliders are ready
    if (window.appDatasets && window.appDatasets.loadAllDatasets) {
        window.appDatasets.loadAllDatasets().then(populateDashboard);
    }
}


function getDisplayElement(id) {
    const map = {
        temperature: 'temp',
        humidity: 'hum',
        potassium: 'k',
        ph: 'ph',
        rainfall: 'rain'
    };
    const suffix = map[id] || id.charAt(0);
    return document.getElementById(`val-${suffix}`);
}

function updateSliderParam(id, value) {
    const slider = document.getElementById(id);
    const display = getDisplayElement(id);
    if(slider && display) {
        slider.value = value;
        display.textContent = value;
    }
}

// AI Emulation Subroutines
function generateReportTrigger() {
    const btn = document.getElementById('analyze-btn');
    const span = btn.querySelector('span');
    const loader = btn.querySelector('.loader');

    span.classList.add('hidden');
    loader.classList.remove('hidden');

    setTimeout(() => {
        span.classList.remove('hidden');
        loader.classList.add('hidden');
        generateReport();
    }, 800);
}

function generateReport() {
    const n = parseFloat(document.getElementById('nitrogen').value);
    const p = parseFloat(document.getElementById('phosphorus').value);
    const k = parseFloat(document.getElementById('potassium').value);
    const form = document.getElementById('agri-form');
    const trueLabel = form.dataset.trueLabel;

    document.getElementById('results-content').classList.add('hidden');
    const display = document.getElementById('results-display');
    display.classList.remove('hidden');

    // Reset Animation
    display.style.opacity = '0';
    setTimeout(() => display.style.transition = 'opacity 0.4s', 10);
    setTimeout(() => display.style.opacity = '1', 50);

    // Tier 1: Predictions (Injecting the true label if it exists)
    const cropList = document.getElementById('crop-list');
    cropList.innerHTML = '';

    // Map csv label to translation keys
    const lblMap = { 'rice': 'crop_4', 'maize': 'crop_2', 'chickpea': 'crop_7', 'wheat': 'crop_1' };
    let primaryMatch = lblMap[trueLabel] || 'crop_1';

    const crops = [primaryMatch, 'crop_5', 'crop_6']; // Target followed by general

    crops.forEach((cropKey, index) => {
        const span = document.createElement('span');
        span.textContent = translations[currentLang][cropKey] || translations['en'][cropKey];
        cropList.appendChild(span);
    });

    // Tier 2: Inference Rules
    const alertBox = document.getElementById('safety-alert');
    if (n > 85) {
        alertBox.style.display = 'block';
        document.getElementById('safety-message').textContent = translations[currentLang]['toxicity_warning'];
    } else {
        alertBox.style.display = 'none';
    }

    const prescList = document.getElementById('prescription-list');
    prescList.innerHTML = '';
    let issues = 0;

    // Use Fertilizer dataset for prescription
    if (window.appDatasets && window.appDatasets['fertilizer_recommendation']) {
        const fertData = window.appDatasets['fertilizer_recommendation'];
        const cropMatch = (trueLabel || 'rice').toLowerCase();
        const recommendations = fertData.filter(d => d.Crop_Type && d.Crop_Type.toLowerCase() === cropMatch);
        
        if (recommendations.length > 0) {
            const r = recommendations[0];
            prescList.innerHTML += `<li>Fertilizer: ${r['Recommended_Fertilizer']}, Recommendation: ${r['Soil_Type']} Soil protocol.</li>`;
            issues++;
        }
    }

    if (issues === 0) {
        if (p < 45) {
            prescList.innerHTML += `<li>${translations[currentLang]['presc_1']}</li>`;
            issues++;
        }
        if (k < 40) {
            prescList.innerHTML += `<li>${translations[currentLang]['presc_2']}</li>`;
            issues++;
        }
    }
    
    if (issues === 0) {
        prescList.innerHTML += `<li>${translations[currentLang]['presc_normal']}</li>`;
    }

    // Populate Pesticide Alerts
    if (window.appDatasets && window.appDatasets['pesticides']) {
        const pesticideList = document.getElementById('pesticide-list');
        const cropMatch = (trueLabel || 'rice').toLowerCase();
        const pesticides = window.appDatasets['pesticides'].filter(d => d.Item && d.Item.toLowerCase() === cropMatch);
        const top3 = pesticides.slice(0, 3);
        
        if (top3.length > 0) {
            pesticideList.innerHTML = '';
            top3.forEach(p => {
                const li = document.createElement('li');
                li.textContent = `${p.Element} (Value: ${p.Value} ${p.Unit})`;
                pesticideList.appendChild(li);
            });
            document.getElementById('pesticide-card').style.display = 'block';
        }
    }

    // Render Charts
    if (window.appDatasets) {
        if (window.appDatasets['rainfall']) {
            renderLineChart('rainfall-chart', window.appDatasets['rainfall'].slice(-30), 'average_rain_fall_mm_per_year');
            document.getElementById('rainfall-card').style.display = 'block';
        }
        if (window.appDatasets['temp']) {
            renderLineChart('temperature-chart', window.appDatasets['temp'].slice(-30), 'avg_temp');
            document.getElementById('temperature-card').style.display = 'block';
        }
        if (window.appDatasets['yield']) {
            renderLineChart('yield-chart', window.appDatasets['yield'].slice(-30), 'Value');
            document.getElementById('yield-card').style.display = 'block';
        }
    }
}



// Simple line chart renderer using Canvas
function renderLineChart(canvasId, data, valueKey) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;
    ctx.clearRect(0, 0, width, height);
    // Extract values and dates
    const values = data.map(d => parseFloat(d[valueKey] || d[Object.keys(d).find(k => k.toLowerCase().includes(valueKey))] || 0));
    const dates = data.map(d => new Date(d.Date || d.date || d[Object.keys(d).find(k => /date/i.test(k))]));
    const maxVal = Math.max(...values);
    const minVal = Math.min(...values);
    const padding = 40;
    // Draw axes
    ctx.strokeStyle = '#555';
    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, height - padding);
    ctx.lineTo(width - padding, height - padding);
    ctx.stroke();
    // Plot line
    ctx.strokeStyle = '#03D26F';
    ctx.beginPath();
    values.forEach((v, i) => {
        const x = padding + (i / (values.length - 1)) * (width - 2 * padding);
        const y = height - padding - ((v - minVal) / (maxVal - minVal)) * (height - 2 * padding);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
    });
    ctx.stroke();
}

// Populate dashboard on initial load (if needed)
function populateDashboard() {
    // This function can be expanded; currently data-driven sections are populated within generateReport.
    // Ensure fertilizer card is visible if data exists
    if (window.appDatasets && window.appDatasets.fertiliserData) {
        const latest = window.appDatasets.getLatestEntry(window.appDatasets.fertiliserData);
        if (latest) {
            const details = document.getElementById('fertilizer-details');
            if (details) {
                details.textContent = `Crop: ${latest.crop}, Fertilizer: ${latest.fertilizer}, Dosage: ${latest.dosage}`;
            }
        }
    }
}

// Ensure datasets are loaded when the page loads
window.addEventListener('load', () => {
    initSliders();
});
