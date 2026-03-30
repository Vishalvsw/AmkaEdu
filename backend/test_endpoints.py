import requests
import json

BASE_URL = "http://localhost:8000/api"

print("=" * 50)
print("TESTING AMKA EDULINK API")
print("=" * 50)

# 1. Test Register Agent
print("\n1. Testing Register Agent...")
register_data = {
    "name": "Test Agent",
    "email": "testagent@example.com",
    "password": "agent123",
    "phone": "9876543210",
    "company": "Test Edu Consultancy"
}
response = requests.post(f"{BASE_URL}/auth/register-agent", json=register_data)
print(f"   Status: {response.status_code}")
if response.status_code == 200:
    print(f"   ✅ Agent registered: {response.json()['email']}")
else:
    print(f"   ❌ Error: {response.text}")

# 2. Test Login as Admin
print("\n2. Testing Login as Admin...")
login_data = {"email": "admin@edulink.com", "password": "admin123", "role": "admin"}
response = requests.post(f"{BASE_URL}/auth/login", json=login_data)
print(f"   Status: {response.status_code}")
if response.status_code == 200:
    token = response.json()["access_token"]
    print(f"   ✅ Login successful")
    print(f"   Token: {token[:50]}...")
    
    # 3. Test Get Students
    print("\n3. Testing Get Students...")
    headers = {"Authorization": f"Bearer {token}"}
    response = requests.get(f"{BASE_URL}/students/", headers=headers)
    print(f"   Status: {response.status_code}")
    if response.status_code == 200:
        students = response.json()
        print(f"   ✅ Found {len(students)} students")
        for s in students[:3]:
            print(f"      - {s['name']} | {s['course']} | {s['status']}")
    else:
        print(f"   ❌ Error: {response.text}")
else:
    print(f"   ❌ Login failed: {response.text}")

print("\n" + "=" * 50)
print("TEST COMPLETE")
print("=" * 50)
