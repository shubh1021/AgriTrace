import streamlit as st
import pandas as pd
import numpy as np
import joblib

# --- 1. LOAD PRE-TRAINED MODEL ---
@st.cache_resource
def load_system():
    try:
        model = joblib.load('trained_crop_model.pkl')
        stats = joblib.load('crop_xai_stats.pkl')
        return model, stats
    except FileNotFoundError:
        st.error("Model files not found! Please run train.py first.")
        st.stop()

crop_model, crop_means = load_system()

# --- 2. EXPERT SYSTEM INFERENCE ENGINE ---
def forward_chaining_engine(current_n, current_p, current_k, target_n, target_p, target_k):
    n_deficit = target_n - current_n
    p_deficit = target_p - current_p
    k_deficit = target_k - current_k
    
    n_safe = current_n < target_n
    recommendation = ""
    
    if not n_safe:
        if p_deficit > 20 and k_deficit > 20: recommendation = "PK Fertilizer [0-52-34] (Zero Nitrogen)"
        elif p_deficit > 20: recommendation = "Single Super Phosphate (SSP) [0-16-0]"
        elif k_deficit > 20: recommendation = "Muriate of Potash (MOP) [0-0-60]"
        else: recommendation = "No Chemical Fertilizer Required (Organic Compost Only)"
    else:
        if n_deficit > 40 and p_deficit < 15 and k_deficit < 15: recommendation = "Urea [46-0-0]"
        elif p_deficit > 30 and n_deficit > 10: recommendation = "Diammonium Phosphate (DAP) [18-46-0]"
        elif n_deficit > 20 and p_deficit > 20 and k_deficit > 20: recommendation = "NPK 14-35-14 or 19-19-19"
        else: recommendation = "NPK 20-20-0"
            
    return recommendation, n_safe

# --- 3. MULTI-LINGUAL NLG ENGINE ---
def generate_farmer_explanation(recommended_crop, desired_crop, fertilizer, n, p, k, temp, rain, n_safe, soil_type, language):
    
    # Capitalize crop names for better readability in all languages
    c_des = desired_crop.upper()
    c_rec = recommended_crop.upper()
    
    if language == "English":
        exp = f"### 👨‍🌾 Agronomist Field Report for {c_des}\n\n"
        if recommended_crop == desired_crop:
            exp += f"✅ **Crop Match:** Your field's current climate and **{soil_type}** soil are an excellent natural match for **{c_des}**.\n\n"
        else:
            exp += f"⚠️ **Crop Strategy:** The weather favors {c_rec}, but I have adjusted the nutrient plan specifically for your **{soil_type}** soil to support **{c_des}**.\n\n"
            
        exp += f"🧪 **Prescription Reasoning:** I am prescribing **{fertilizer}**. "
        if not n_safe: exp += f"Your soil's Nitrogen ({n}) is too high for {c_des}. This prescription avoids extra Nitrogen to prevent root toxicity.\n\n"
        elif "Urea" in fertilizer: exp += "Severe Nitrogen deficit detected. This pure-nitrogen boost will accelerate leaf growth.\n\n"
        elif "DAP" in fertilizer: exp += "Phosphorus deficit detected. This blend will help establish a strong, deep root system.\n\n"
        else: exp += "This balanced complex fertilizer will restore your baseline fertility.\n\n"
            
        if not n_safe: exp += "🛑 **CRITICAL WARNING:** Do NOT apply Urea. It will chemically burn the roots."
        else: exp += "🌱 **Next Steps:** Apply the prescribed fertilizer evenly across the topsoil."

    elif language == "मराठी (Marathi)":
        exp = f"### 👨‍🌾 **{c_des}** साठी कृषी तज्ज्ञांचा अहवाल\n\n"
        if recommended_crop == desired_crop:
            exp += f"✅ **पीक जुळणी:** तुमच्या शेतातील हवामान आणि **{soil_type}** माती **{c_des}** साठी अतिशय योग्य आहे.\n\n"
        else:
            exp += f"⚠️ **पीक रणनीती:** हवामान {c_rec} साठी अनुकूल आहे, परंतु मी तुमच्या **{soil_type}** मातीत **{c_des}** वाढवण्यासाठी खतांचे नियोजन केले आहे.\n\n"
            
        exp += f"🧪 **खत सल्ला:** मी **{fertilizer}** वापरण्याचा सल्ला देतो. "
        if not n_safe: exp += f"तुमच्या मातीत नायट्रोजनचे प्रमाण ({n}) जास्त आहे. मुळे जळू नयेत म्हणून या खतात अतिरिक्त नायट्रोजन दिलेले नाही.\n\n"
        elif "Urea" in fertilizer: exp += "नायट्रोजनची मोठी कमतरता आहे. हे युरिया पानांच्या वाढीस मदत करेल.\n\n"
        elif "DAP" in fertilizer: exp += "फॉस्फरसची कमतरता आहे. मजबूत मुळांसाठी हे आवश्यक आहे.\n\n"
        else: exp += "कमी कस असलेल्या मातीसाठी हे संतुलित खत मातीची सुपीकता वाढवेल.\n\n"
            
        if not n_safe: exp += "🛑 **धोक्याचा इशारा:** युरिया वापरू नका, पीक जळू शकते."
        else: exp += "🌱 **पुढील पायरी:** सुचवलेले खत मातीवर समान रीतीने पसरा."

    elif language == "हिंदी (Hindi)":
        exp = f"### 👨‍🌾 **{c_des}** के लिए कृषिविज्ञानी रिपोर्ट\n\n"
        if recommended_crop == desired_crop:
            exp += f"✅ **फसल मिलान:** आपके खेत की जलवायु और **{soil_type}** मिट्टी **{c_des}** के लिए बहुत अच्छी है।\n\n"
        else:
            exp += f"⚠️ **फसल रणनीति:** मौसम {c_rec} के अनुकूल है, लेकिन मैंने आपकी **{soil_type}** मिट्टी में **{c_des}** उगाने के लिए योजना बनाई है।\n\n"
            
        exp += f"🧪 **खाद सुझाव:** मैं **{fertilizer}** का सुझाव देता हूँ। "
        if not n_safe: exp += f"मिट्टी में नाइट्रोजन ({n}) अधिक है। जड़ों को जलने से बचाने के लिए इसमें अतिरिक्त नाइट्रोजन नहीं है।\n\n"
        elif "Urea" in fertilizer: exp += "नाइट्रोजन की भारी कमी है। यह यूरिया पत्तियों के विकास में मदद करेगा।\n\n"
        elif "DAP" in fertilizer: exp += "फास्फोरस की कमी है। मजबूत जड़ों के लिए यह आवश्यक है।\n\n"
        else: exp += "यह संतुलित खाद आपकी मिट्टी की उर्वरकता को वापस लाएगी।\n\n"
            
        if not n_safe: exp += "🛑 **चेतावनी:** यूरिया का प्रयोग न करें, फसल जल सकती है।"
        else: exp += "🌱 **अगला कदम:** खाद को मिट्टी पर समान रूप से फैलाएं।"
        
    return exp

# --- 4. STREAMLIT UI SETUP ---
st.set_page_config(page_title="AI Precision Farming", layout="wide")

st.title("🌱 Precision Agriculture Assistant")
st.markdown("### Rule-Based Crop & Fertilizer Guidance")
st.divider()

# --- SIDEBAR: CONTROLS ---
st.sidebar.header("🌍 Regional Settings")
# ADDED: Language Selector
selected_language = st.sidebar.radio("Select Report Language:", ["English", "मराठी (Marathi)", "हिंदी (Hindi)"])

# ADDED: Soil Type Selector
selected_soil = st.sidebar.selectbox("Select Soil Type:", ["Black Soil (Regur)", "Red Soil", "Alluvial / Loamy", "Sandy", "Clayey"])
st.sidebar.divider()

st.sidebar.header("📡 Live Field Sensors")
n_val = st.sidebar.slider("Nitrogen (N)", 0, 150, 120) 
p_val = st.sidebar.slider("Phosphorous (P)", 0, 150, 20)
k_val = st.sidebar.slider("Potassium (K)", 0, 150, 20)
temp_val = st.sidebar.slider("Temperature (°C)", 0.0, 50.0, 25.0)
hum_val = st.sidebar.slider("Atmospheric Humidity (%)", 0.0, 100.0, 60.0)
ph_val = st.sidebar.slider("Soil pH", 0.0, 14.0, 6.5)
rain_val = st.sidebar.slider("Rainfall (mm)", 0.0, 300.0, 100.0)

# --- 5. MAIN DASHBOARD LOGIC ---
input_data = pd.DataFrame([[n_val, p_val, k_val, temp_val, hum_val, ph_val, rain_val]], 
                          columns=['N', 'P', 'K', 'temperature', 'humidity', 'ph', 'rainfall'])
probabilities = crop_model.predict_proba(input_data)[0]
top_3_indices = np.argsort(probabilities)[-3:][::-1]
top_3_crops = [crop_model.classes_[i] for i in top_3_indices]

best_crop = top_3_crops[0]
lowest_deviation = 9999
for crop in top_3_crops:
    target_n, target_p, target_k = crop_means[crop]['N'], crop_means[crop]['P'], crop_means[crop]['K']
    deviation = abs(target_n - n_val) + abs(target_p - p_val) + abs(target_k - k_val)
    if deviation < lowest_deviation:
        lowest_deviation, best_crop = deviation, crop

predicted_crop = best_crop
available_crops = sorted(list(crop_model.classes_))

col1, col2 = st.columns([1, 1])

with col1:
    st.subheader("🌾 Planting Strategy")
    st.success(f"**AI Optimal Match:** {predicted_crop.upper()}")
    desired_crop = st.selectbox("What do you actually intend to plant?", options=available_crops, index=available_crops.index(predicted_crop))

with col2:
    st.subheader("🧪 Fertilizer Action Plan")
    target_targets = crop_means[desired_crop]
    fert_rec, n_safe = forward_chaining_engine(
        current_n=n_val, current_p=p_val, current_k=k_val,
        target_n=target_targets['N'], target_p=target_targets['P'], target_k=target_targets['K']
    )
    
    if not n_safe: st.error(f"**Action:** {fert_rec}")
    else: st.success(f"**Action:** Apply {fert_rec}")

# --- THE UNIFIED EXPLANATION ASSISTANT ---
st.divider()

# Update the button text based on language
button_text = "Generate Field Report"
if selected_language == "मराठी (Marathi)": button_text = "शेत अहवाल तयार करा"
elif selected_language == "हिंदी (Hindi)": button_text = "खेत की रिपोर्ट बनाएँ"

if st.button(button_text, type="primary"):
    # Pass the new soil and language parameters
    report = generate_farmer_explanation(
        recommended_crop=predicted_crop, 
        desired_crop=desired_crop, 
        fertilizer=fert_rec, 
        n=n_val, p=p_val, k=k_val, temp=temp_val, rain=rain_val,
        n_safe=n_safe,
        soil_type=selected_soil,
        language=selected_language
    )
    st.info(report)