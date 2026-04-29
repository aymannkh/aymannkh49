from django.db import models


class Coach(models.Model):
    name = models.CharField(max_length=120)
    specialty = models.CharField(max_length=160)
    weekly_load = models.CharField(max_length=80)

    def __str__(self):
        return self.name


class SubscriptionPlan(models.Model):
    title = models.CharField(max_length=120)
    price = models.PositiveIntegerField()
    perks = models.TextField()
    members_count = models.PositiveIntegerField(default=0)

    def __str__(self):
        return self.title


class ClubLocation(models.Model):
    city = models.CharField(max_length=120)
    address = models.CharField(max_length=255)
    hours = models.CharField(max_length=80, default="6h - 23h")
    is_open_all_week = models.BooleanField(default=True)
    has_multi_club_access = models.BooleanField(default=True)

    class Meta:
        ordering = ["city"]

    def __str__(self):
        return self.city


class Challenge(models.Model):
    STATUS_CHOICES = [
        ("Actif", "Actif"),
        ("Planifie", "Planifie"),
        ("Termine", "Termine"),
    ]

    title = models.CharField(max_length=140)
    category = models.CharField(max_length=80)
    target = models.CharField(max_length=200)
    reward = models.CharField(max_length=200)
    participants_count = models.PositiveIntegerField(default=0)
    status = models.CharField(max_length=32, choices=STATUS_CHOICES, default="Planifie")
    period_label = models.CharField(max_length=80)

    class Meta:
        ordering = ["title"]

    def __str__(self):
        return self.title


class Offer(models.Model):
    title = models.CharField(max_length=120)
    price_label = models.CharField(max_length=80)
    subtitle = models.CharField(max_length=160)
    perks = models.TextField(help_text="One benefit per line.")
    is_featured = models.BooleanField(default=False)

    class Meta:
        ordering = ["title"]

    def __str__(self):
        return self.title


class BlogPost(models.Model):
    title = models.CharField(max_length=160)
    excerpt = models.TextField()
    cta_label = models.CharField(max_length=80, default="Lire la suite")
    published = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return self.title


class Member(models.Model):
    STATUS_CHOICES = [
        ("Actif", "Actif"),
        ("Renouvellement", "Renouvellement"),
        ("Suspendu", "Suspendu"),
    ]

    name = models.CharField(max_length=120)
    goal = models.CharField(max_length=160)
    attendance = models.CharField(max_length=20, default="0%")
    status = models.CharField(max_length=32, choices=STATUS_CHOICES, default="Actif")
    plan = models.ForeignKey(
        SubscriptionPlan,
        null=True,
        blank=True,
        on_delete=models.SET_NULL,
        related_name="members",
    )

    def __str__(self):
        return self.name


class Payment(models.Model):
    STATUS_CHOICES = [
        ("Paye", "Paye"),
        ("En attente", "En attente"),
    ]

    METHOD_CHOICES = [
        ("Carte bancaire", "Carte bancaire"),
        ("Especes", "Especes"),
        ("Virement", "Virement"),
    ]

    CARD_BRAND_CHOICES = [
        ("", "Aucune"),
        ("Visa", "Visa"),
        ("Mastercard", "Mastercard"),
        ("CMI", "CMI"),
        ("American Express", "American Express"),
    ]

    member = models.ForeignKey(Member, on_delete=models.CASCADE, related_name="payments")
    amount = models.PositiveIntegerField()
    method = models.CharField(max_length=32, choices=METHOD_CHOICES)
    card_brand = models.CharField(max_length=32, choices=CARD_BRAND_CHOICES, blank=True, default="")
    card_last4 = models.CharField(max_length=4, blank=True, default="")
    linked_card = models.BooleanField(default=False)
    status = models.CharField(max_length=32, choices=STATUS_CHOICES)
    created_at = models.DateTimeField(auto_now_add=True)


class TrainingClass(models.Model):
    title = models.CharField(max_length=120)
    coach = models.ForeignKey(Coach, null=True, blank=True, on_delete=models.SET_NULL, related_name="classes")
    attendees = models.PositiveIntegerField(default=0)
    capacity = models.PositiveIntegerField(default=1)
    time = models.CharField(max_length=64)

    def __str__(self):
        return self.title


class AIRecommendation(models.Model):
    member = models.ForeignKey(Member, on_delete=models.CASCADE, related_name="recommendations")
    recommendation = models.TextField()
    confidence = models.CharField(max_length=20)
    created_at = models.DateTimeField(auto_now_add=True)


class SecurityLog(models.Model):
    message = models.CharField(max_length=255)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]
