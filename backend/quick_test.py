import requests
import json

print("=== QUICK DIAGNOSTIC ===\n")

# Test health
print("1. Health Check:")
r = requests.get("http://localhost:8000/health")
print(f"   Status: {r.status_code}")
print(f"   Response: {r.json()}")

# Test login
print("\n2. Admin Login:")
r = requests.post("http://localhost:8000/api/auth/login", 
                  json={"email":"admin@edulink.com","password":"admin123","role":"admin"})
print(f"   Status: {r.status_code}")
if r.status_code == 200:
    token = r.json()["access_token"]
    print(f"   Token obtained: {token[:50]}...")
    
    # Test dashboard
    print("\n3. Dashboard Stats:")
    r = requests.get("http://localhost:8000/api/dashboard/stats",
                     headers={"Authorization": f"Bearer {token}"})
    print(f"   Status: {r.status_code}")
    if r.status_code == 200:
        print(f"   Data: {json.dumps(r.json(), indent=2)}")
else:
    print(f"   Error: {r.text}")

print("\n=== DIAGNOSTIC COMPLETE ===")
