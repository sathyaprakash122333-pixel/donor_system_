from django.test import TestCase
from rest_framework.test import APIClient

from .models import Donor, Request


class FinderApiTests(TestCase):
    def setUp(self):
        self.client = APIClient()

    def test_search_returns_matching_donor(self):
        Donor.objects.create(
            name='Anita',
            blood_group='A+',
            phone='9876543210',
            location='Chennai',
        )

        response = self.client.get(
            '/search-donor',
            {'blood_group': 'A+', 'location': 'chennai'},
        )

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.data['count'], 1)
        self.assertEqual(response.data['donors'][0]['name'], 'Anita')

    def test_registering_donor_notifies_pending_requests(self):
        pending_request = Request.objects.create(
            blood_group='O+',
            phone='9123456780',
            location='Madurai',
        )

        response = self.client.post(
            '/add-donor',
            {
                'name': 'Rahul',
                'blood_group': 'O+',
                'phone': '9988776655',
                'location': 'madurai',
            },
            format='json',
        )

        pending_request.refresh_from_db()

        self.assertEqual(response.status_code, 201)
        self.assertEqual(len(response.data['notifications']), 1)
        self.assertTrue(pending_request.is_notified)
