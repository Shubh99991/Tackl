from django.db import models
from rest_framework import viewsets, views, status
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from .models import Task
from .serializers import TaskSerializer
from django.contrib.auth.models import User
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.authtoken.models import Token
from rest_framework.response import Response
from rest_framework import status
from rest_framework.authtoken.views import ObtainAuthToken

# Create a custom login view class to replace the default one
class CustomAuthToken(ObtainAuthToken):
    def post(self, request, *args, **kwargs):
        serializer = self.serializer_class(data=request.data, context={'request': request})
        serializer.is_valid(raise_exception=True)
        user = serializer.validated_data['user']
        token, created = Token.objects.get_or_create(user=user)
        return Response({
            'token': token.key,
            'username': user.username,
            'is_admin': user.is_staff or user.is_superuser # Send the admin status down
        })

class TaskViewSet(viewsets.ModelViewSet):
    permission_classes = [IsAuthenticated]
    serializer_class = TaskSerializer

    def get_queryset(self):
        user = self.request.user
        # Admin / Staff can see everything
        if user.is_staff or user.is_superuser:
            return Task.objects.all().order_by('-created_at')
        # Standard users only see tasks assigned to them
        return Task.objects.filter(assigned_to=user).order_by('-created_at')

    def perform_create(self, serializer):
        # If a standard user creates a task, force it to be assigned to themselves.
        # Admins can assign it to anyone.
        if not self.request.user.is_staff:
            serializer.save(assigned_to=self.request.user)
        else:
            serializer.save()


class DashboardStatsView(views.APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        user = request.user
        
        # Filter the counting query based on roles
        if user.is_staff or user.is_superuser:
            base_queryset = Task.objects.all()
        else:
            base_queryset = Task.objects.filter(assigned_to=user)

        stats = base_queryset.aggregate(
            total=models.Count('id'),
            pending=models.Count('id', filter=models.Q(status='PENDING')),
            in_progress=models.Count('id', filter=models.Q(status='IN_PROGRESS')),
            completed=models.Count('id', filter=models.Q(status='COMPLETED'))
        )
        return Response(stats, status=status.HTTP_OK)

    

@api_view(['POST'])
@permission_classes([AllowAny])
def register_user(request):
    username = request.data.get('username')
    password = request.data.get('password')
    email = request.data.get('email', '')

    if not username or not password:
        return Response({'error': 'Username and password are required.'}, status=status.HTTP_400_BAD_ERROR)

    if User.objects.filter(username=username).exists():
        return Response({'error': 'Username already exists.'}, status=status.HTTP_400_BAD_REQUEST)

    user = User.objects.create_user(username=username, password=password, email=email)
    token, created = Token.objects.get_or_create(user=user)
    return Response({'token': token.key, 'username': user.username}, status=status.HTTP_201_CREATED)

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def logout_user(request):
    # Simply delete the server token to invalidate the session
    request.user.auth_token.delete()
    return Response({'message': 'Logged out successfully.'}, status=status.HTTP_200_OK)