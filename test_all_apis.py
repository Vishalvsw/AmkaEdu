import requests
import json

BASE_URL = "http://localhost:8000/api"
print("=" * 60)
print("AMKA EduLink API Testing")
print("=" * 60)

# 1. Test Login
print("\n1. Testing Login...")
login_data = {"email": "admin@edulink.com", "password": "admin123"}
response = requests.post(f"{BASE_URL}/auth/login", json=login_data)
print(f"   Status: {response.status_code}")
if response.status_code == 200:
    token = response.json()["access_token"]
    print(f"   âœ… Login successful")
    print(f"   Token: {token[:50]}...")
else:
    print(f"   âŒ Login failed: {response.text}")
    exit()

headers = {"Authorization": f"Bearer {token}"}

# 2. Test Dashboard Stats
print("\n2. Testing Dashboard Stats...")
response = requests.get(f"{BASE_URL}/dashboard/stats", headers=headers)
print(f"   Status: {response.status_code}")
if response.status_code == 200:
    data = response.json()
    print(f"   í³Š Total Students: {data.get('total_students', 0)}")
    print(f"   í³Š Pending Admissions: {data.get('pending_admissions', 0)}")
    print(f"   í³Š Active Agents: {data.get('total_agents', 0)}")
    print(f"   í³Š Total Revenue: â‚¹{data.get('total_revenue', 0):,}")

# 3. Test Get Students
print("\n3. Testing Get Students...")
response = requests.get(f"{BASE_URL}/students", headers=headers)
print(f"   Status: {response.status_code}")
if response.status_code == 200:
    students = response.json()
    print(f"   í±¥ Total Students: {len(students)}")
    for s in students[:3]:
        print(f"      - {s['name']} | {s['course']} | {s['status']}")

# 4. Test Create Student
print("\n4. Testing Create Student...")
new_student = {
    "name": "Test Student",
    "email": f"test_{hash('test')}@example.com",
    "phone": "9876543210",
    "course": "Test Course"
}
response = requests.post(f"{BASE_URL}/students", json=new_student, headers=headers)
print(f"   Status: {response.status_code}")
if response.status_code == 200:
    print(f"   âœ… Student created: {response.json()['name']}")

# 5. Test Get Colleges
print("\n5. Testing Get Colleges...")
response = requests.get(f"{BASE_URL}/colleges", headers=headers)
print(f"   Status: {response.status_code}")
if response.status_code == 200:
    colleges = response.json()
    print(f"   í¿« Total Colleges: {len(colleges)}")
    for c in colleges[:3]:
        print(f"      - {c['name']} | {c['course']} | â‚¹{c['commission']:,}")

print("\n" + "=" * 60)
print("API Testing Complete!")
print("=" * 60)
