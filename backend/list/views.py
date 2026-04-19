from django.shortcuts import render
from rest_framework import viewsets, serializers
from .models import List
from .serializer import ListSerializer


class ListViewSet(viewsets.ModelViewSet):
    serializer_class = ListSerializer
    queryset = List.objects.all()
    def get_queryset(self):
        return List.objects.filter(board__owner=self.request.user)

    def perform_create(self, serializer):
        board = serializer.validated_data.get("board")

        if not board:
            raise serializers.ValidationError("Board is required")

        if board.owner != self.request.user:
            raise serializers.ValidationError("Not allowed")

        serializer.save()