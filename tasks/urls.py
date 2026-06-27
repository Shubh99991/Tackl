from django.urls import path, include
from rest_framework.routers import DefaultRouter

# Add CustomAuthToken right here inside this import statement:
from .views import TaskViewSet, DashboardStatsView, register_user, logout_user, CustomAuthToken

router = DefaultRouter()
router.register(r'tasks', TaskViewSet, basename='task')

urlpatterns = [
    path('', include(router.urls)),
    path('dashboard/stats/', DashboardStatsView.as_view(), name='dashboard-stats'),
    
    # Authentication Endpoints
    path('auth/register/', register_user, name='register'),
    path('auth/login/', CustomAuthToken.as_view(), name='login'), # Now Python knows exactly what this is!
    path('auth/logout/', logout_user, name='logout'),
]