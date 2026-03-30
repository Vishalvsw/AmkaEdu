import requests
import json

BASE_URL = "http://localhost:8000"

print("=" * 50)
print("TESTING AMKA EDULINK BACKEND")
print("=" * 50)

# Step 1: Health Check
print("\n1. Testing Health Check...")
response = requests.get(f"{BASE_URL}/health")
print(f"   Status: {response.status_code}")
print(f"   Response: {response.json()}")

# Step 2: Login
print("\n2. Testing Login...")
login_data = {
    "email": "admin@amka.com",
    "password": "admin123",
    "role": "admin"
}
response = requests.post(f"{BASE_URL}/api/auth/login", json=login_data)
print(f"   Status: {response.status_code}")

if response.status_code == 200:
    token = response.json()["access_token"]
    print(f"   ‚úÖ Token received: {token[:50]}...")
    
    # Step 3: Dashboard Stats
    print("\n3. Testing Dashboard Stats...")
    headers = {"Authorization": f"Bearer {token}"}
    response = requests.get(f"{BASE_URL}/api/dashboard/stats", headers=headers)
    print(f"   Status: {response.status_code}")
    if response.status_code == 200:
        data = response.json()
        print(f"   Ì≥ä Total Students: {data.get('total_students', 0)}")
        print(f"   Ì≥ä Pending Admissions: {data.get('pending_admissions', 0)}")
        print(f"   Ì≥ä Active Agents: {data.get('total_agents', 0)}")
        print(f"   Ì≥ä Total Revenue: ‚Çπ{data.get('total_revenue', 0):,}")
    
    # Step 4: Recent Applications
    print("\n4. Testing Recent Applications...")
    response = requests.get(f"{BASE_URL}/api/dashboard/recent-applications?limit=5", headers=headers)
    print(f"   Status: {response.status_code}")
    if response.status_code == 200:
        apps = response.json()
        print(f"   Ì≥ù Found {len(apps)} recent applications")
        for app in apps[:3]:
            print(f"      - {app['student_name']} | {app['course']} | {app['status']}")
else:
    print(f"   ‚ùå Login failed: {response.text}")

print("\n" + "=" * 50)
print("TEST COMPLETE")
print("=" * 50)
