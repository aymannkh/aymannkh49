from django.db.models import F, Sum
from rest_framework import viewsets
from rest_framework.decorators import api_view
from rest_framework.response import Response

from .models import AIRecommendation, BlogPost, Challenge, ClubLocation, Coach, Member, Offer, Payment, SecurityLog, SubscriptionPlan, TrainingClass
from .serializers import (
    AIRecommendationSerializer,
    BlogPostSerializer,
    ChallengeSerializer,
    ClubLocationSerializer,
    CoachSerializer,
    MemberSerializer,
    OfferSerializer,
    PaymentSerializer,
    SecurityLogSerializer,
    SubscriptionPlanSerializer,
    TrainingClassSerializer,
)


class CoachViewSet(viewsets.ModelViewSet):
    queryset = Coach.objects.all().order_by("name")
    serializer_class = CoachSerializer


class SubscriptionPlanViewSet(viewsets.ModelViewSet):
    queryset = SubscriptionPlan.objects.all().order_by("title")
    serializer_class = SubscriptionPlanSerializer


class ClubLocationViewSet(viewsets.ModelViewSet):
    queryset = ClubLocation.objects.all()
    serializer_class = ClubLocationSerializer


class ChallengeViewSet(viewsets.ModelViewSet):
    queryset = Challenge.objects.all()
    serializer_class = ChallengeSerializer


class OfferViewSet(viewsets.ModelViewSet):
    queryset = Offer.objects.all()
    serializer_class = OfferSerializer


class BlogPostViewSet(viewsets.ModelViewSet):
    queryset = BlogPost.objects.filter(published=True)
    serializer_class = BlogPostSerializer


class MemberViewSet(viewsets.ModelViewSet):
    queryset = Member.objects.select_related("plan").all().order_by("name")
    serializer_class = MemberSerializer


class PaymentViewSet(viewsets.ModelViewSet):
    queryset = Payment.objects.select_related("member").all().order_by("-created_at")
    serializer_class = PaymentSerializer


class TrainingClassViewSet(viewsets.ModelViewSet):
    queryset = TrainingClass.objects.select_related("coach").all().order_by("title")
    serializer_class = TrainingClassSerializer


class AIRecommendationViewSet(viewsets.ModelViewSet):
    queryset = AIRecommendation.objects.select_related("member").all().order_by("-created_at")
    serializer_class = AIRecommendationSerializer


class SecurityLogViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = SecurityLog.objects.all()
    serializer_class = SecurityLogSerializer


@api_view(["GET"])
def dashboard_stats(request):
    active_members = Member.objects.filter(status="Actif").count()
    total_revenue = SubscriptionPlan.objects.aggregate(total=Sum("price"))["total"] or 0
    paid_payments = Payment.objects.filter(status="Paye").count()
    full_classes = TrainingClass.objects.filter(attendees__gte=F("capacity")).count()
    clubs_count = ClubLocation.objects.count()
    active_challenges = Challenge.objects.filter(status="Actif").count()
    offers_count = Offer.objects.count()
    blog_posts_count = BlogPost.objects.filter(published=True).count()
    return Response(
        {
            "active_members": active_members,
            "total_revenue": total_revenue,
            "paid_payments": paid_payments,
            "full_classes": full_classes,
            "clubs_count": clubs_count,
            "active_challenges": active_challenges,
            "offers_count": offers_count,
            "blog_posts_count": blog_posts_count,
        }
    )
