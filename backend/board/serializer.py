import rest_framework.serializers as serializers
from .models import Board
class BoardSerializer(serializers.ModelSerializer):
    name = serializers.CharField(
        required=True,
        allow_blank=False,
        error_messages={
            "required": "Board Name is required",
            "blank": "Title cannot be empty"
        }
    )
    class Meta:
        model=Board
        fields="__all__"
        read_only_fields = ["owner"]    
        