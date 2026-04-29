from django.urls import include, path
from rest_framework.routers import DefaultRouter

from .views import (
    AIRecommendationViewSet,
    BlogPostViewSet,
    ChallengeViewSet,
    ClubLocationViewSet,
    CoachViewSet,
    MemberViewSet,
    OfferViewSet,
    PaymentViewSet,
    SecurityLogViewSet,
    SubscriptionPlanViewSet,
    TrainingClassViewSet,
    dashboard_stats,
)

router = DefaultRouter()
router.register("coaches", CoachViewSet, basename="coach")
router.register("subscriptions", SubscriptionPlanViewSet, basename="subscription")
router.register("clubs", ClubLocationViewSet, basename="club")
router.register("challenges", ChallengeViewSet, basename="challenge")
router.register("offers", OfferViewSet, basename="offer")
router.register("blog-posts", BlogPostViewSet, basename="blog-post")
router.register("members", MemberViewSet, basename="member")
router.register("payments", PaymentViewSet, basename="payment")
router.register("classes", TrainingClassViewSet, basename="training-class")
router.register("recommendations", AIRecommendationViewSet, basename="recommendation")
router.register("security-logs", SecurityLogViewSet, basename="security-log")

urlpatterns = [
    path("dashboard-stats/", dashboard_stats, name="dashboard-stats"),
    path("", include(router.urls)),
]
