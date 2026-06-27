from rest_framework import serializers
from django.contrib.auth.models import User
from .models import Task
from django.utils import timezone

class TaskSerializer(serializers.ModelSerializer):
    # This shows the username string instead of just an ID number in the JSON response
    assigned_to_username = serializers.ReadOnlyField(source='assigned_to.username')

    class Meta:
        model = Task
        fields = [
            'id', 'title', 'description', 'assigned_to', 
            'assigned_to_username', 'priority', 'status', 
            'due_date', 'created_at'
        ]

    def validate_due_date(self, value):
        # Re-enforcing the date validation rule on the API layer
        if value < timezone.now().date():
            raise serializers.ValidationError("Due date cannot be in the past.")
        return value