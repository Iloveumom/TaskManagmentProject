from rest_framework import serializers
from .models import List
from tasks.models import Task


class TaskSerializer(serializers.ModelSerializer):

    class Meta:
        model = Task
        fields = "__all__"

    def validate(self, data):
        title = data.get("title")

        if not title or not title.strip():
            raise serializers.ValidationError({
                "title": "Task title cannot be empty"
            })

        return data


class ListSerializer(serializers.ModelSerializer):
    tasks = TaskSerializer(many=True, read_only=True)

    class Meta:
        model = List
        fields = "__all__"

    def validate(self, data):
        title = data.get("title")

        if not title or not title.strip():
            raise serializers.ValidationError({
                "title": "List title cannot be empty"
            })

        return data