import requests
import json
import time

# URLs de los Webhooks
URL_FINAL = 'https://n8n.srv1263947.hstgr.cloud/webhook/nodo-alpha-final'
URL_AI    = 'https://n8n.srv1263947.hstgr.cloud/webhook/nodo-alpha-ai'

# Datos de prueba (Lead ficticio con web)
payload = {
    "timestamp": "2024-02-07T21:30:00Z",
    "nombre": "Test Cliente IA",
    "email": "marcoancegu50@gmail.com", # Tu correo para ver si te llega la respuesta al cliente
    "telefono": "+34600000000",
    "sector": "Clinic / Health",
    "web": "Sí",
    "url_web": "https://example.com", # Web simple para que el scraper no falle
    "problema": "I get few leads",
    "idioma": "es",
    "source": "manual_test"
}

headers = {'Content-Type': 'application/json'}

print(f"--- 🚀 Enviando Test a NODO ALPHA ---")

# 1. Enviar al Sistema Estable
try:
    print(f"📡 Enviando a FINAL ({URL_FINAL})...")
    r1 = requests.post(URL_FINAL, json=payload, headers=headers)
    print(f"✅ FINAL Response: {r1.status_code} - {r1.text}")
except Exception as e:
    print(f"❌ FINAL Error: {e}")

# 2. Enviar al Agente IA
try:
    print(f"🧠 Enviando a AI AGENT ({URL_AI})...")
    r2 = requests.post(URL_AI, json=payload, headers=headers)
    print(f"✅ AI Response: {r2.status_code} - {r2.text}")
except Exception as e:
    print(f"❌ AI Error: {e}")

print("--- Test Finalizado ---")
