from django.shortcuts import render

from django.http import HttpResponse
from rest_framework import viewsets
from .models import Task
from .serializer import TaskSerializer
class TaskViewSet(viewsets.ModelViewSet):
    serializer_class = TaskSerializer
    queryset = Task.objects.all()
    def get_queryset(self):
        return Task.objects.filter(list__board__owner=self.request.user)

    def perform_create(self, serializer):
        task_list = serializer.validated_data.get("list")

        if task_list.board.owner != self.request.user:
            raise serializers.ValidationError("Not allowed")

        serializer.save()