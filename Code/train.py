import pandas as pd
from sklearn.ensemble import RandomForestClassifier
import joblib  # This is the library used to save/load models

print("Loading data...")
crop_df = pd.read_csv('Crop_recommendation.csv')
crop_df.columns = crop_df.columns.str.strip() 

# FIX FOR YOUR ERROR: Force the label column to be read as string categories
crop_df['label'] = crop_df['label'].astype(str)

X_crop = crop_df[['N', 'P', 'K', 'temperature', 'humidity', 'ph', 'rainfall']]
y_crop = crop_df['label']

print("Training Random Forest Model...")
crop_model = RandomForestClassifier(n_estimators=100, random_state=42)
crop_model.fit(X_crop, y_crop)

print("Calculating Expert System Baselines...")
crop_means = crop_df.groupby('label').mean().to_dict(orient='index')

# SAVE THE TRAINED MODEL AND STATS
joblib.dump(crop_model, 'trained_crop_model.pkl')
joblib.dump(crop_means, 'crop_xai_stats.pkl')
print("Success! Model and XAI stats saved as .pkl files.")