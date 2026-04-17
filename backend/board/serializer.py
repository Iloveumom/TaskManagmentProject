import rest_framework.serializers as serializers
from .models import Board
class BoardSerializer(serializers.ModelSerializer):
    class Meta:
        model=Board
        fields="__all__"
        read_only_fields = ["owner"]    
        