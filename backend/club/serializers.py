from rest_framework import serializers

from .models import (
    AIRecommendation,
    BlogPost,
    Challenge,
    ClubLocation,
    Coach,
    Member,
    Offer,
    Payment,
    SecurityLog,
    SubscriptionPlan,
    TrainingClass,
)


class CoachSerializer(serializers.ModelSerializer):
    class Meta:
        model = Coach
        fields = ["id", "name", "specialty", "weekly_load"]


class SubscriptionPlanSerializer(serializers.ModelSerializer):
    class Meta:
        model = SubscriptionPlan
        fields = ["id", "title", "price", "perks", "members_count"]


class ClubLocationSerializer(serializers.ModelSerializer):
    class Meta:
        model = ClubLocation
        fields = ["id", "city", "address", "hours", "is_open_all_week", "has_multi_club_access"]


class ChallengeSerializer(serializers.ModelSerializer):
    class Meta:
        model = Challenge
        fields = ["id", "title", "category", "target", "reward", "participants_count", "status", "period_label"]


class OfferSerializer(serializers.ModelSerializer):
    perks_list = serializers.SerializerMethodField()

    class Meta:
        model = Offer
        fields = ["id", "title", "price_label", "subtitle", "perks", "perks_list", "is_featured"]

    def get_perks_list(self, obj):
        return [line.strip() for line in obj.perks.splitlines() if line.strip()]


class BlogPostSerializer(serializers.ModelSerializer):
    class Meta:
        model = BlogPost
        fields = ["id", "title", "excerpt", "cta_label", "published", "created_at"]


class MemberSerializer(serializers.ModelSerializer):
    plan = SubscriptionPlanSerializer(read_only=True)
    plan_name = serializers.CharField(write_only=True, required=False, allow_blank=True)
    plan_label = serializers.CharField(source="plan.title", read_only=True)

    class Meta:
        model = Member
        fields = ["id", "name", "goal", "attendance", "status", "plan", "plan_name", "plan_label"]

    def create(self, validated_data):
        plan_name = validated_data.pop("plan_name", "")
        if plan_name:
            validated_data["plan"] = SubscriptionPlan.objects.filter(title=plan_name).first()
        return super().create(validated_data)

    def update(self, instance, validated_data):
        plan_name = validated_data.pop("plan_name", None)
        if plan_name is not None:
            validated_data["plan"] = SubscriptionPlan.objects.filter(title=plan_name).first()
        return super().update(instance, validated_data)


class PaymentSerializer(serializers.ModelSerializer):
    member_name = serializers.CharField(write_only=True, required=False)
    member_label = serializers.CharField(source="member.name", read_only=True)

    class Meta:
        model = Payment
        fields = [
            "id",
            "member_name",
            "member_label",
            "amount",
            "method",
            "card_brand",
            "card_last4",
            "linked_card",
            "status",
            "created_at",
        ]

    def create(self, validated_data):
        member_name = validated_data.pop("member_name")
        member = Member.objects.filter(name=member_name).first()
        if not member:
            raise serializers.ValidationError({"member_name": "Member not found."})
        self._normalize_card_fields(validated_data)
        validated_data["member"] = member
        return super().create(validated_data)

    def update(self, instance, validated_data):
        if "member_name" in validated_data:
            member_name = validated_data.pop("member_name")
            member = Member.objects.filter(name=member_name).first()
            if not member:
                raise serializers.ValidationError({"member_name": "Member not found."})
            validated_data["member"] = member
        self._normalize_card_fields(validated_data)
        return super().update(instance, validated_data)

    def _normalize_card_fields(self, validated_data):
        method = validated_data.get("method", "")
        if method == "Carte":
            validated_data["method"] = "Carte bancaire"
            method = "Carte bancaire"
        if method != "Carte bancaire":
            validated_data["card_brand"] = ""
            validated_data["card_last4"] = ""
            validated_data["linked_card"] = False
        else:
            validated_data["card_last4"] = str(validated_data.get("card_last4", ""))[-4:]


class TrainingClassSerializer(serializers.ModelSerializer):
    coach_name = serializers.CharField(write_only=True, required=False, allow_blank=True)
    coach_label = serializers.CharField(source="coach.name", read_only=True)

    class Meta:
        model = TrainingClass
        fields = ["id", "title", "coach_name", "coach_label", "attendees", "capacity", "time"]

    def create(self, validated_data):
        coach_name = validated_data.pop("coach_name", "")
        if coach_name:
            validated_data["coach"] = Coach.objects.filter(name=coach_name).first()
        return super().create(validated_data)


class AIRecommendationSerializer(serializers.ModelSerializer):
    member_name = serializers.CharField(write_only=True, required=False)
    member_label = serializers.CharField(source="member.name", read_only=True)

    class Meta:
        model = AIRecommendation
        fields = ["id", "member_name", "member_label", "recommendation", "confidence", "created_at"]

    def create(self, validated_data):
        member_name = validated_data.pop("member_name")
        member = Member.objects.filter(name=member_name).first()
        if not member:
            raise serializers.ValidationError({"member_name": "Member not found."})
        validated_data["member"] = member
        return super().create(validated_data)


class SecurityLogSerializer(serializers.ModelSerializer):
    class Meta:
        model = SecurityLog
        fields = ["id", "message", "created_at"]
