import django.db.models.deletion
from django.db import migrations, models


class Migration(migrations.Migration):
    initial = True

    dependencies = []

    operations = [
        migrations.CreateModel(
            name="Coach",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("name", models.CharField(max_length=120)),
                ("specialty", models.CharField(max_length=160)),
                ("weekly_load", models.CharField(max_length=80)),
            ],
        ),
        migrations.CreateModel(
            name="SecurityLog",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("message", models.CharField(max_length=255)),
                ("created_at", models.DateTimeField(auto_now_add=True)),
            ],
            options={"ordering": ["-created_at"]},
        ),
        migrations.CreateModel(
            name="SubscriptionPlan",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("title", models.CharField(max_length=120)),
                ("price", models.PositiveIntegerField()),
                ("perks", models.TextField()),
                ("members_count", models.PositiveIntegerField(default=0)),
            ],
        ),
        migrations.CreateModel(
            name="Member",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("name", models.CharField(max_length=120)),
                ("goal", models.CharField(max_length=160)),
                ("attendance", models.CharField(default="0%", max_length=20)),
                (
                    "status",
                    models.CharField(
                        choices=[("Actif", "Actif"), ("Renouvellement", "Renouvellement"), ("Suspendu", "Suspendu")],
                        default="Actif",
                        max_length=32,
                    ),
                ),
                (
                    "plan",
                    models.ForeignKey(blank=True, null=True, on_delete=django.db.models.deletion.SET_NULL, related_name="members", to="club.subscriptionplan"),
                ),
            ],
        ),
        migrations.CreateModel(
            name="AIRecommendation",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("recommendation", models.TextField()),
                ("confidence", models.CharField(max_length=20)),
                ("created_at", models.DateTimeField(auto_now_add=True)),
                ("member", models.ForeignKey(on_delete=django.db.models.deletion.CASCADE, related_name="recommendations", to="club.member")),
            ],
        ),
        migrations.CreateModel(
            name="Payment",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("amount", models.PositiveIntegerField()),
                ("method", models.CharField(choices=[("Carte", "Carte"), ("Especes", "Especes"), ("Virement", "Virement")], max_length=32)),
                ("status", models.CharField(choices=[("Paye", "Paye"), ("En attente", "En attente")], max_length=32)),
                ("created_at", models.DateTimeField(auto_now_add=True)),
                ("member", models.ForeignKey(on_delete=django.db.models.deletion.CASCADE, related_name="payments", to="club.member")),
            ],
        ),
        migrations.CreateModel(
            name="TrainingClass",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("title", models.CharField(max_length=120)),
                ("attendees", models.PositiveIntegerField(default=0)),
                ("capacity", models.PositiveIntegerField(default=1)),
                ("time", models.CharField(max_length=64)),
                (
                    "coach",
                    models.ForeignKey(blank=True, null=True, on_delete=django.db.models.deletion.SET_NULL, related_name="classes", to="club.coach"),
                ),
            ],
        ),
    ]
