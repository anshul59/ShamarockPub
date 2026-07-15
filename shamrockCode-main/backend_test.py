#!/usr/bin/env python3
"""
The Shamrock API Backend Test Suite
Tests all API endpoints for The Shamrock Irish pub website
"""

import requests
import json
import sys
from datetime import datetime, timedelta
from typing import Dict, Any

class ShamrockAPITester:
    def __init__(self, base_url="https://shamrock-preview.preview.emergentagent.com"):
        self.base_url = base_url
        self.api_base = f"{base_url}/api"
        self.tests_run = 0
        self.tests_passed = 0
        self.test_results = []

    def log_test(self, name: str, success: bool, details: str = "", response_data: Dict[Any, Any] = None):
        """Log test results"""
        self.tests_run += 1
        if success:
            self.tests_passed += 1
            status = "✅ PASS"
        else:
            status = "❌ FAIL"
        
        print(f"{status} - {name}")
        if details:
            print(f"    Details: {details}")
        
        self.test_results.append({
            "name": name,
            "success": success,
            "details": details,
            "response_data": response_data
        })

    def test_api_root(self):
        """Test API root endpoint"""
        try:
            response = requests.get(f"{self.api_base}/", timeout=10)
            success = response.status_code == 200
            
            if success:
                data = response.json()
                expected_message = "The Shamrock API"
                success = data.get("message") == expected_message
                details = f"Status: {response.status_code}, Message: {data.get('message', 'None')}"
            else:
                details = f"Status: {response.status_code}"
                data = None
                
        except Exception as e:
            success = False
            details = f"Exception: {str(e)}"
            data = None
            
        self.log_test("API Root Endpoint", success, details, data)
        return success

    def test_get_menu(self):
        """Test menu endpoint"""
        try:
            response = requests.get(f"{self.api_base}/menu", timeout=10)
            success = response.status_code == 200
            
            if success:
                data = response.json()
                # Check if menu has expected structure
                required_sections = ['food', 'drinks']
                has_structure = all(section in data for section in required_sections)
                
                # Check food categories
                food_categories = ['loaded_fries', 'pub_snacks', 'classics', 'sharers', 'burgers']
                has_food = all(cat in data.get('food', {}) for cat in food_categories)
                
                # Check drinks categories  
                drink_categories = ['beers', 'whiskey', 'cocktails', 'wines']
                has_drinks = all(cat in data.get('drinks', {}) for cat in drink_categories)
                
                success = has_structure and has_food and has_drinks
                details = f"Status: {response.status_code}, Food categories: {has_food}, Drink categories: {has_drinks}"
            else:
                details = f"Status: {response.status_code}"
                data = None
                
        except Exception as e:
            success = False
            details = f"Exception: {str(e)}"
            data = None
            
        self.log_test("Get Menu Endpoint", success, details, data)
        return success

    def test_create_reservation(self):
        """Test reservation creation"""
        # Test data
        test_reservation = {
            "name": f"Test User {datetime.now().strftime('%H%M%S')}",
            "email": "test@example.com",
            "phone": "+41 79 123 45 67",
            "date": (datetime.now() + timedelta(days=1)).strftime('%Y-%m-%d'),
            "time": "19:00",
            "guests": 4,
            "special_requests": "Window table if possible"
        }
        
        try:
            response = requests.post(
                f"{self.api_base}/reservations", 
                json=test_reservation,
                headers={"Content-Type": "application/json"},
                timeout=10
            )
            success = response.status_code == 200
            
            if success:
                data = response.json()
                # Check if response has expected fields
                required_fields = ['id', 'name', 'email', 'phone', 'date', 'time', 'guests', 'created_at', 'status']
                has_fields = all(field in data for field in required_fields)
                
                # Verify data matches request
                data_matches = (
                    data.get('name') == test_reservation['name'] and
                    data.get('email') == test_reservation['email'] and
                    data.get('guests') == test_reservation['guests']
                )
                
                success = has_fields and data_matches
                details = f"Status: {response.status_code}, Fields: {has_fields}, Data matches: {data_matches}, ID: {data.get('id', 'None')}"
            else:
                details = f"Status: {response.status_code}, Response: {response.text[:200]}"
                data = None
                
        except Exception as e:
            success = False
            details = f"Exception: {str(e)}"
            data = None
            
        self.log_test("Create Reservation", success, details, data)
        return success, data.get('id') if success and data else None

    def test_get_reservations(self):
        """Test get reservations endpoint"""
        try:
            response = requests.get(f"{self.api_base}/reservations", timeout=10)
            success = response.status_code == 200
            
            if success:
                data = response.json()
                is_list = isinstance(data, list)
                details = f"Status: {response.status_code}, Is list: {is_list}, Count: {len(data) if is_list else 'N/A'}"
                success = is_list
            else:
                details = f"Status: {response.status_code}"
                data = None
                
        except Exception as e:
            success = False
            details = f"Exception: {str(e)}"
            data = None
            
        self.log_test("Get Reservations", success, details, data)
        return success

    def test_status_endpoints(self):
        """Test status check endpoints"""
        # Test create status check
        test_status = {
            "client_name": f"test_client_{datetime.now().strftime('%H%M%S')}"
        }
        
        try:
            response = requests.post(
                f"{self.api_base}/status", 
                json=test_status,
                headers={"Content-Type": "application/json"},
                timeout=10
            )
            create_success = response.status_code == 200
            
            if create_success:
                data = response.json()
                has_id = 'id' in data and 'client_name' in data and 'timestamp' in data
                create_details = f"Status: {response.status_code}, Has required fields: {has_id}"
            else:
                create_details = f"Status: {response.status_code}"
                data = None
                
        except Exception as e:
            create_success = False
            create_details = f"Exception: {str(e)}"
            data = None
        
        self.log_test("Create Status Check", create_success, create_details, data)
        
        # Test get status checks
        try:
            response = requests.get(f"{self.api_base}/status", timeout=10)
            get_success = response.status_code == 200
            
            if get_success:
                data = response.json()
                is_list = isinstance(data, list)
                get_details = f"Status: {response.status_code}, Is list: {is_list}, Count: {len(data) if is_list else 'N/A'}"
            else:
                get_details = f"Status: {response.status_code}"
                data = None
                
        except Exception as e:
            get_success = False
            get_details = f"Exception: {str(e)}"
            data = None
        
        self.log_test("Get Status Checks", get_success, get_details, data)
        
        return create_success and get_success

    def test_reservation_validation(self):
        """Test reservation validation with invalid data"""
        # Test missing required fields
        invalid_reservation = {
            "name": "Test User",
            # Missing email, phone, date, time, guests
        }
        
        try:
            response = requests.post(
                f"{self.api_base}/reservations", 
                json=invalid_reservation,
                headers={"Content-Type": "application/json"},
                timeout=10
            )
            # Should fail with 422 (validation error) or 400 (bad request)
            success = response.status_code in [400, 422]
            details = f"Status: {response.status_code} (Expected 400/422 for invalid data)"
            
        except Exception as e:
            success = False
            details = f"Exception: {str(e)}"
            
        self.log_test("Reservation Validation", success, details)
        return success

    def run_all_tests(self):
        """Run all API tests"""
        print("=" * 60)
        print("🍀 THE SHAMROCK API TEST SUITE")
        print("=" * 60)
        print(f"Testing API at: {self.api_base}")
        print()
        
        # Run tests in order
        self.test_api_root()
        self.test_get_menu()
        self.test_status_endpoints()
        
        # Test reservation flow
        reservation_success, reservation_id = self.test_create_reservation()
        self.test_get_reservations()
        self.test_reservation_validation()
        
        # Print summary
        print()
        print("=" * 60)
        print("📊 TEST SUMMARY")
        print("=" * 60)
        print(f"Total Tests: {self.tests_run}")
        print(f"Passed: {self.tests_passed}")
        print(f"Failed: {self.tests_run - self.tests_passed}")
        print(f"Success Rate: {(self.tests_passed/self.tests_run*100):.1f}%")
        
        if self.tests_passed == self.tests_run:
            print("\n🎉 ALL TESTS PASSED! API is working correctly.")
            return 0
        else:
            print(f"\n⚠️  {self.tests_run - self.tests_passed} TESTS FAILED!")
            print("\nFailed Tests:")
            for result in self.test_results:
                if not result['success']:
                    print(f"  - {result['name']}: {result['details']}")
            return 1

def main():
    tester = ShamrockAPITester()
    return tester.run_all_tests()

if __name__ == "__main__":
    sys.exit(main())