import requests
import json

url = "http://localhost:8000/api/auth/login"

# Test with admin credentials
admin_data = {
    "email": "admin@edulink.com",
    "password": "admin123"
}

print("Testing admin login...")
response = requests.post(url, json=admin_data)
print(f"Status: {response.status_code}")
if response.status_code == 200:
    print("✅ Login successful!")
    print(f"Token: {response.json()['access_token'][:50]}...")
else:
    print(f"❌ Login failed: {response.text}")

print("\n" + "="*50 + "\n")

# Test with counselor credentials
counselor_data = {
    "email": "counselor@edulink.com",
    "password": "counselor123"
}

print("Testing counselor login...")
response = requests.post(url, json=counselor_data)
print(f"Status: {response.status_code}")
if response.status_code == 200:
    print("✅ Login successful!")
else:
    print(f"❌ Login failed: {response.text}")
