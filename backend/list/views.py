from django.shortcuts import render
from rest_framework import viewsets
from .models import List
from .serializer import ListSerializer

# Create your views here.
class ListViewSet(viewsets.ModelViewSet):
    queryset = List.objects.all()
    serializer_class = ListSerializer
