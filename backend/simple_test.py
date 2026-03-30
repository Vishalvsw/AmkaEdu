import requests

print("Simple API Test")
print("=" * 40)

# Test login
print("\n1. Testing Login...")
response = requests.post("http://localhost:8000/api/auth/login", 
                         json={"email": "admin@edulink.com", "password": "admin123"})
print(f"Status: {response.status_code}")
if response.status_code == 200:
    token = response.json()["access_token"]
    print("Login successful")
    
    # Test dashboard
    print("\n2. Testing Dashboard...")
    headers = {"Authorization": f"Bearer {token}"}
    response = requests.get("http://localhost:8000/api/dashboard/stats", headers=headers)
    print(f"Status: {response.status_code}")
    if response.status_code == 200:
        data = response.json()
        print(f"Total Students: {data.get('total_students', 0)}")
        print(f"Pending Admissions: {data.get('pending_admissions', 0)}")
        print(f"Active Agents: {data.get('total_agents', 0)}")
        print(f"Total Revenue: {data.get('total_revenue', 0)}")
else:
    print("Login failed")
    print(response.text)

print("\n" + "=" * 40)
print("Test Complete")
