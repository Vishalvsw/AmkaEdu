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
    print("   Login successful")
    print(f"   Token: {token[:50]}...")
else:
    print(f"   Login failed: {response.text}")
    exit()

headers = {"Authorization": f"Bearer {token}"}

# 2. Test Dashboard Stats
print("\n2. Testing Dashboard Stats...")
response = requests.get(f"{BASE_URL}/dashboard/stats", headers=headers)
print(f"   Status: {response.status_code}")
if response.status_code == 200:
    data = response.json()
    print(f"   Total Students: {data.get('total_students', 0)}")
    print(f"   Pending Admissions: {data.get('pending_admissions', 0)}")
    print(f"   Active Agents: {data.get('total_agents', 0)}")
    print(f"   Total Revenue: Rs.{data.get('total_revenue', 0):,}")

# 3. Test Get Students
print("\n3. Testing Get Students...")
response = requests.get(f"{BASE_URL}/students", headers=headers)
print(f"   Status: {response.status_code}")
if response.status_code == 200:
    students = response.json()
    print(f"   Total Students: {len(students)}")
    for s in students[:3]:
        print(f"      - {s['name']} | {s['course']} | {s['status']}")

# 4. Test Create Student
print("\n4. Testing Create Student...")
import time
new_student = {
    "name": "Test Student",
    "email": f"test_{int(time.time())}@example.com",
    "phone": "9876543210",
    "course": "Test Course"
}
response = requests.post(f"{BASE_URL}/students", json=new_student, headers=headers)
print(f"   Status: {response.status_code}")
if response.status_code == 200:
    print(f"   Student created: {response.json()['name']}")

# 5. Test Get Colleges
print("\n5. Testing Get Colleges...")
response = requests.get(f"{BASE_URL}/colleges", headers=headers)
print(f"   Status: {response.status_code}")
if response.status_code == 200:
    colleges = response.json()
    print(f"   Total Colleges: {len(colleges)}")
    for c in colleges[:3]:
        print(f"      - {c['name']} | {c['course']} | Rs.{c['commission']:,}")

print("\n" + "=" * 60)
print("API Testing Complete!")
print("=" * 60)
