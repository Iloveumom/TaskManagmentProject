from django.contrib import admin
from .models import List
# Register your models here.
@admin.register(List)
class ListAdmin(admin.ModelAdmin):
    list_display = ('title', 'description', 'created_at', 'updated_at', 'board__name')
    search_fields = ('title', 'description')
    list_filter = ('created_at', 'updated_at', 'board__name')
    ordering = ('created_at',)

    
