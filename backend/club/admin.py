from django.contrib import admin

from .models import AIRecommendation, BlogPost, Challenge, ClubLocation, Coach, Member, Offer, Payment, SecurityLog, SubscriptionPlan, TrainingClass


@admin.register(Coach)
class CoachAdmin(admin.ModelAdmin):
    list_display = ("name", "specialty", "weekly_load")
    search_fields = ("name", "specialty")


@admin.register(SubscriptionPlan)
class SubscriptionPlanAdmin(admin.ModelAdmin):
    list_display = ("title", "price", "members_count")
    search_fields = ("title",)


@admin.register(ClubLocation)
class ClubLocationAdmin(admin.ModelAdmin):
    list_display = ("city", "hours", "is_open_all_week", "has_multi_club_access")
    search_fields = ("city", "address")


@admin.register(Challenge)
class ChallengeAdmin(admin.ModelAdmin):
    list_display = ("title", "category", "participants_count", "status", "period_label")
    list_filter = ("status", "category")
    search_fields = ("title", "category", "target", "reward")


@admin.register(Offer)
class OfferAdmin(admin.ModelAdmin):
    list_display = ("title", "price_label", "is_featured")
    list_filter = ("is_featured",)
    search_fields = ("title", "subtitle")


@admin.register(BlogPost)
class BlogPostAdmin(admin.ModelAdmin):
    list_display = ("title", "published", "created_at")
    list_filter = ("published",)
    search_fields = ("title", "excerpt")


@admin.register(Member)
class MemberAdmin(admin.ModelAdmin):
    list_display = ("name", "goal", "status", "plan")
    list_filter = ("status", "plan")
    search_fields = ("name", "goal")


@admin.register(Payment)
class PaymentAdmin(admin.ModelAdmin):
    list_display = ("member", "amount", "method", "card_brand", "linked_card", "status", "created_at")
    list_filter = ("method", "card_brand", "linked_card", "status")
    search_fields = ("member__name", "card_last4")


@admin.register(TrainingClass)
class TrainingClassAdmin(admin.ModelAdmin):
    list_display = ("title", "coach", "attendees", "capacity", "time")
    search_fields = ("title", "coach__name")


@admin.register(AIRecommendation)
class AIRecommendationAdmin(admin.ModelAdmin):
    list_display = ("member", "confidence", "created_at")
    search_fields = ("member__name", "recommendation")


@admin.register(SecurityLog)
class SecurityLogAdmin(admin.ModelAdmin):
    list_display = ("message", "created_at")
    search_fields = ("message",)
