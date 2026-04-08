from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response

from .models import Donor, Request
from .serializers import DonorSerializer, RequestSerializer, SearchDonorSerializer


@api_view(['POST'])
@permission_classes([AllowAny])
def add_donor(request):
    serializer = DonorSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    donor = serializer.save()

    matching_requests = Request.objects.filter(
        blood_group=donor.blood_group,
        location__iexact=donor.location,
        is_notified=False,
    )

    notifications = []
    for pending_request in matching_requests:
        notification_message = 'New donor available for your request'
        notifications.append(
            {
                'request_id': pending_request.id,
                'requester_phone': pending_request.phone,
                'message': notification_message,
            },
        )
        print(
            '[Notification]',
            f'Simulated message to {pending_request.phone}: {notification_message}',
        )

    if notifications:
        matching_requests.update(is_notified=True)

    return Response(
        {
            'message': 'Donor registered successfully.',
            'donor': DonorSerializer(donor).data,
            'notifications': notifications,
        },
        status=status.HTTP_201_CREATED,
    )


@api_view(['GET'])
@permission_classes([AllowAny])
def search_donor(request):
    serializer = SearchDonorSerializer(data=request.query_params)
    serializer.is_valid(raise_exception=True)

    donors = Donor.objects.filter(
        blood_group=serializer.validated_data['blood_group'],
        location__iexact=serializer.validated_data['location'],
    )

    donor_data = DonorSerializer(donors, many=True).data
    return Response(
        {
            'count': len(donor_data),
            'message': 'Matching donors found.' if donor_data else 'No donor found',
            'donors': donor_data,
        },
    )


@api_view(['POST'])
@permission_classes([AllowAny])
def add_request(request):
    serializer = RequestSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    blood_request = serializer.save()

    return Response(
        {
            'message': (
                'Request saved successfully. You will be notified when a matching donor '
                'registers.'
            ),
            'request': RequestSerializer(blood_request).data,
        },
        status=status.HTTP_201_CREATED,
    )


@api_view(['GET'])
@permission_classes([AllowAny])
def all_donors(request):
    donors = Donor.objects.all()
    serializer = DonorSerializer(donors, many=True)
    return Response({'count': len(serializer.data), 'donors': serializer.data})
