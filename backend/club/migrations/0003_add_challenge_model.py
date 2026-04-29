from django.db import migrations, models


class Migration(migrations.Migration):
    dependencies = [
        ("club", "0002_expand_database_for_clubs_offers_and_cards"),
    ]

    operations = [
        migrations.CreateModel(
            name="Challenge",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("title", models.CharField(max_length=140)),
                ("category", models.CharField(max_length=80)),
                ("target", models.CharField(max_length=200)),
                ("reward", models.CharField(max_length=200)),
                ("participants_count", models.PositiveIntegerField(default=0)),
                (
                    "status",
                    models.CharField(
                        choices=[("Actif", "Actif"), ("Planifie", "Planifie"), ("Termine", "Termine")],
                        default="Planifie",
                        max_length=32,
                    ),
                ),
                ("period_label", models.CharField(max_length=80)),
            ],
            options={"ordering": ["title"]},
        ),
    ]
