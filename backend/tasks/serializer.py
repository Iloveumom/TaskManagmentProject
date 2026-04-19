import rest_framework.serializers as serializers
from .models import Task
from list.models import List


class TaskSerializer(serializers.ModelSerializer):

    class Meta:
        model = Task
        fields = "__all__"
        read_only_fields = ["created_at", "updated_at"]

    # Object-level validation
    def validate(self, data):
        title = data.get("title")

        # blank title check
        if not title or not title.strip():
            raise serializers.ValidationError({
                "title": "Title cannot be empty"
            })

        #  list validation (important FK check)
        list_obj = data.get("list")

       

        # ensure list exists (extra safety)
        if list_obj is not None:
            if not List.objects.filter(id=list_obj.id).exists():
                raise serializers.ValidationError({
                    "list": "Invalid list"
                })

        return data