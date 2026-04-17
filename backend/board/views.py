from django.shortcuts import render
from rest_framework import viewsets
from .models import Board   
from .serializer import BoardSerializer
from rest_framework.generics import ListCreateAPIView
from rest_framework.exceptions import PermissionDenied
from list.models import List
from list.serializer import ListSerializer


# Create your views here.
class BoardViewSet(viewsets.ModelViewSet):
    serializer_class=BoardSerializer 
    queryset = Board.objects.all()
    def get_queryset(self):
        return Board.objects.filter(owner=self.request.user)

    def perform_create(self, serializer):
        serializer.save(owner=self.request.user)

#new api for list of boards of a user
class BoardListAPView(ListCreateAPIView):
    serializer_class=ListSerializer 
    def get_queryset(self):
        board_id = self.kwargs.get("board_id")
        board_qs = Board.objects.filter(id=board_id, owner=self.request.user)   
       # Check if the board exists and belongs to the user
        if not board_qs.exists():
            raise PermissionDenied("You do not have permission to access this board.")
        return List.objects.filter(board_id=board_id)  
    def perform_create(self, serializer):
        board_id = self.kwargs.get("board_id")
        board_qs = Board.objects.filter(id=board_id, owner=self.request.user)   
        if not board_qs.exists():
            raise PermissionDenied("You do not have permission to access this board.")
        serializer.save(board=board_qs.first())
