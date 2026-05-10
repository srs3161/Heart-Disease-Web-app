#CSC- 403
#
#Authors: Satyendra Raj Singh
# This is the backend server that powers our heart disease prediction app
# Think of it like a calculator - users send in their health data, and we calculate the risk
# We're using Flask which is a simple Python tool for building web servers

# These are like tools we need to use - we import them to get their powers
from flask import Flask, request, jsonify  # Flask helps us create a web server
from flask_cors import CORS  # This lets our website talk to this server
import joblib  # This tool helps us load our AI model
import json  # This reads and writes data in JSON format
import numpy as np  # Math tool for working with numbers
import pandas as pd  # Data tool for organizing information
import shap  # This tool explains which factors matter most in our predictions

# Create our main server application
# Think of this like starting a restaurant - now we can serve requests
app = Flask(__name__)

# Allow our React website to talk to this server
# Without this, the website and server can't communicate
CORS(app)

# loading  the heart disease prediction model that was trained earlier in jupyter notebook 
gb_model = joblib.load('model.pkl')

# Load healthy person reference values so we can compare users to healthy people
with open('healthy_avg.json', 'r') as f:
    healthy_data = json.load(f)
    healthy_avg = pd.Series(healthy_data[0])

# Creating  an explainer to understand which health factors matter most for each person
explainer = shap.TreeExplainer(gb_model)

# Get the general importance of each health factor from the model
feature_importance = gb_model.feature_importances_

# List of health factors in the exact order the model expects them
feature_names = ['gender', 'chest pain type', 'exercise angina', 'oldpeak', 'ST slope']

# Create a map of factor names to their importance scores (as percentages)
importance_dict = dict(zip(feature_names, feature_importance * 100))

# This our endpoint receives user's health data and returns their risk prediction in dashboard 

@app.route('/api/predict', methods=['POST'])
def predict():
    """
    This endpoint receives a user's health data and returns their risk prediction
    The user sends: sex, chestPainType, exerciseAngina, oldpeak, stSlope
    We return: prediction, riskScore, riskLevel, personalizedFeatureImportance
    """
    # Try to process the request, but catch any errors that happen
    try:
        # Get the data the user sent us
        data = request.get_json()
        
        # Extracting  the health information from the user's data and send it to frontend later 
        # Converting  all values to decimal numbers
        sex = float(data.get('sex'))
        chest_pain_type = float(data.get('chestPainType'))
        exercise_angina = float(data.get('exerciseAngina'))
        oldpeak = float(data.get('oldpeak'))
        st_slope = float(data.get('stSlope'))
        
        # Put all the numbers into an array - the model needs them organized this way
        # The double brackets create the right shape for the model
        features = np.array([[sex, chest_pain_type, exercise_angina, oldpeak, st_slope]])
        
        # Converting  the array to a DataFrame with proper labels and columns name accordingly
        # The model knows what each column means by looking at the column names using pandas libraries 
        features_df = pd.DataFrame(
            features,
            columns=['sex', 'chest pain type', 'exercise angina', 'oldpeak', 'ST slope']
        )
        
        # Ask  to your  model to make a prediction
        # It returns 0 which ius no disease and 1 for disease 
        prediction = gb_model.predict(features_df)[0]
        
        # Getting  the confidence score for both outcomes and predict 
        # Returns something like [0.3, 0.7] meaning 30% no disease, 70% has disease, calculate it in percentasge 
        prediction_proba = gb_model.predict_proba(features_df)[0]
        
        # Getting   the heart disease probability and convert to percentage and showing on dashboard lateron 
        # If prediction proba[1] is 0.75, then risk_score is 75%
        risk_score = prediction_proba[1] * 100
        
        # Deciding  what level of risk this is either high or low or moderate 
        # We use simple rules: above 70% is High, 40-70% is Moderate, below 40% is Low according to the risk probobality 
        if risk_score >= 70:
            risk_level = 'High'
        elif risk_score >= 40:
            risk_level = 'Moderate'
        else:
            risk_level = 'Low'
        
        # Calculating the  SHAP values to understand this specific prediction
        # SHAP tells us which factors pushed the prediction up or down which can beuse for feature importance 
        shap_values = explainer.shap_values(features_df)
        
        # Get just the heart disease prediction explanation (not the healthy one)
        # For our binary classification, we need [1][0]
        shap_values_positive = shap_values[1][0] if isinstance(shap_values, list) else shap_values[0]
        
        # Converting  to absolute values - we just care about how much they matter
        # Not whether they increased or decreased the prediction
        shap_importance = np.abs(shap_values_positive)
        
        # Find the smallest and largest importance values
        min_shap = np.min(shap_importance)
        max_shap = np.max(shap_importance)
        
        # Scaling  everything to a 0-100 range so it's easy to understand and patient can read it and understand it 
        # The least important factor gets 0, most important gets 100
        if max_shap - min_shap > 0:
            # Use the standard scaling formula
            shap_importance_normalized = ((shap_importance - min_shap) / (max_shap - min_shap)) * 100
        else:
            # If all factors matter the same, give them all 50
            shap_importance_normalized = np.full_like(shap_importance, 50.0)
        
        # Creating  a python  dictionary matching factor names to their importance scores using zip 
        personalized_importance_dict = dict(zip(feature_names, shap_importance_normalized))
        
        # Putting  together all the information we want to send back to the user
        response = {
            'prediction': int(prediction),  # 0 or 1 meas healthy or unhealthy
            'riskScore': round(risk_score, 2),  # Percentage rounded to 2 decimals points
            'riskLevel': risk_level,  # Low, Moderate, or High level 
            'personalizedFeatureImportance': personalized_importance_dict  # Which factors matter to get score 
        }
        
        # Sending  the response back as JSON with a success status (200)
        return jsonify(response), 200
    
    # If something goes wrong, catch the error and give satutus error to user 
    except Exception as e:
        # Send back the error message with a failure status (400), with error message 
        return jsonify({'error': str(e)}), 400

# FEATURE IMPORTANCE ENDPOINT - Explain which factors matter most

@app.route('/api/feature-importance', methods=['POST'])
def get_feature_importance():
    # This endpoint takes user's health data and returns which factors matter most for them
    # Try to process the request, catch any errors
    try:
        # Get the user's data
        data = request.get_json()
        
        # Extract all the health information
        sex = float(data.get('sex'))
        chest_pain_type = float(data.get('chestPainType'))
        exercise_angina = float(data.get('exerciseAngina'))
        oldpeak = float(data.get('oldpeak'))
        st_slope = float(data.get('stSlope'))
        
        # Creating  the feature array in the right format
        features = np.array([[sex, chest_pain_type, exercise_angina, oldpeak, st_slope]])
        
        # Converting  to DataFrame with column names
        features_df = pd.DataFrame(
            features,
            columns=['sex', 'chest pain type', 'exercise angina', 'oldpeak', 'ST slope']
        )
        
        # Calculating  SHAP values for this person
        shap_values = explainer.shap_values(features_df)
        
        # Getting  the heart disease prediction explanation
        shap_values_positive = shap_values[1][0] if isinstance(shap_values, list) else shap_values[0]
        
        # Converting  to absolute values (magnitude of impact)
        shap_importance = np.abs(shap_values_positive)
        
        # Finding  the range of values
        min_shap = np.min(shap_importance)
        max_shap = np.max(shap_importance)
        
        # Scalling  to 0-100 range for easy understanding
        if max_shap - min_shap > 0:
            shap_importance_normalized = ((shap_importance - min_shap) / (max_shap - min_shap)) * 100
        else:
            shap_importance_normalized = np.full_like(shap_importance, 50.0)
        
        # Creating  a list with each factor and its importance score
        importance_list = [
            {'name': name, 'importance': round(shap_importance_normalized[i], 2)}
            for i, name in enumerate(feature_names)
        ]
        
        # Sorting  the list so most important factors appear first
        importance_list.sort(key=lambda x: x['importance'], reverse=True)
        
        # Sending  back the sorted list as JSON
        return jsonify({'featureImportance': importance_list}), 200
    
    # If something goes wrong
    except Exception as e:
        # Send back the error message
        return jsonify({'error': str(e)}), 400

# HEALTHY BASELINE ENDPOINT - Get what "normal" values look like

@app.route('/api/healthy-baseline', methods=['GET'])
def get_healthy_baseline():
    # This endpoint returns what a healthy person's average values look like
    # Try to get the healthy values
    try:
        # Create a dictionary with all the healthy reference values
        # If a value is missing, use 0 as default
        baseline = {
            'sex': round(float(healthy_avg.get('sex', 0)), 2),
            'chestPainType': round(float(healthy_avg.get('chest pain type', 0)), 2),
            'exerciseAngina': round(float(healthy_avg.get('exercise angina', 0)), 2),
            'oldpeak': round(float(healthy_avg.get('oldpeak', 0)), 2),
            'stSlope': round(float(healthy_avg.get('ST slope', 0)), 2)
        }
        
        # Send back these values as JSON
        return jsonify(baseline), 200
    
    # If something goes wrong
    except Exception as e:
        # Send back the error
        return jsonify({'error': str(e)}), 400

# HEALTH CHECK ENDPOINT - Is the server working?

@app.route('/api/health', methods=['GET'])
def health_check():
    # This is a simple check with debugging message to make sure our server is running correctly
    return jsonify({'status': 'API is running', 'model_loaded': True}), 200

# Starting  the Flask server in local host when this file runs
if __name__ == '__main__':
    app.run(
        debug=True,  
        host='0.0.0.0',  # Listening  on all network interfaces
        port=5001  
    )