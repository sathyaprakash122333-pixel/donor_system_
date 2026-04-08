from django.urls import path

from .views import add_donor, add_request, all_donors, search_donor


urlpatterns = [
    path('add-donor', add_donor, name='add-donor'),
    path('search-donor', search_donor, name='search-donor'),
    path('add-request', add_request, name='add-request'),
    path('all-donors', all_donors, name='all-donors'),
]
