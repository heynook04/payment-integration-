from django.shortcuts import render
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from .serializers import UserSerializer
from rest_framework.permissions import AllowAny
from django.conf import settings
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
import stripe
import json

class SignUpView(APIView):
    permission_classes = [AllowAny]
    def post(self, request):
        serializer = UserSerializer(data=request.data)
        if serializer.is_valid():
            user = serializer.save()
            return Response({
                'message': 'User registered successfully',
                'user': {
                    'email': user.email,
                }
            }, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
# views.py

import json
import stripe
from django.http import JsonResponse
from django.conf import settings
from rest_framework.decorators import api_view, permission_classes

stripe.api_key = settings.STRIPE_SECRET_KEY  # Ensure this is set in your settings.py

@api_view(['POST'])
@permission_classes([AllowAny])  # Use authentication in production
def create_payment_intent(request):
    try:
        data = request.data
        amount = int(data.get('price', 0) * 100)
        currency = data.get('currency', 'usd')

        if amount <= 0:
            return Response({'error': 'Invalid amount'}, status=400)

        payment_intent = stripe.PaymentIntent.create(
            amount=amount,
            currency=currency,
        )

        return Response({'clientSecret': payment_intent['client_secret']})
    except stripe.error.StripeError as e:
        return Response({'error': str(e)}, status=403)
    except Exception as e:
        return Response({'error': 'Something went wrong'}, status=500)
