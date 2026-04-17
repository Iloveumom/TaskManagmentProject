from django.contrib import admin
from .models import Task
# Register model
@admin.register(Task)
class TaskAdmin(admin.ModelAdmin):
    list_display = ('title', 'description', 'created_at', 'updated_at', 'list')
    search_fields = ('title', 'description')
    list_filter = ('created_at', 'updated_at', 'list')
    ordering = ('created_at',)  
    
    
