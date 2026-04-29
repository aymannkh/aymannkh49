import django.db.models.deletion
from django.db import migrations, models


class Migration(migrations.Migration):
    dependencies = [
        ("club", "0001_initial"),
    ]

    operations = [
        migrations.CreateModel(
            name="BlogPost",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("title", models.CharField(max_length=160)),
                ("excerpt", models.TextField()),
                ("cta_label", models.CharField(default="Lire la suite", max_length=80)),
                ("published", models.BooleanField(default=True)),
                ("created_at", models.DateTimeField(auto_now_add=True)),
            ],
            options={"ordering": ["-created_at"]},
        ),
        migrations.CreateModel(
            name="ClubLocation",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("city", models.CharField(max_length=120)),
                ("address", models.CharField(max_length=255)),
                ("hours", models.CharField(default="6h - 23h", max_length=80)),
                ("is_open_all_week", models.BooleanField(default=True)),
                ("has_multi_club_access", models.BooleanField(default=True)),
            ],
            options={"ordering": ["city"]},
        ),
        migrations.CreateModel(
            name="Offer",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("title", models.CharField(max_length=120)),
                ("price_label", models.CharField(max_length=80)),
                ("subtitle", models.CharField(max_length=160)),
                ("perks", models.TextField(help_text="One benefit per line.")),
                ("is_featured", models.BooleanField(default=False)),
            ],
            options={"ordering": ["title"]},
        ),
        migrations.AddField(
            model_name="payment",
            name="card_brand",
            field=models.CharField(blank=True, choices=[("", "Aucune"), ("Visa", "Visa"), ("Mastercard", "Mastercard"), ("CMI", "CMI"), ("American Express", "American Express")], default="", max_length=32),
        ),
        migrations.AddField(
            model_name="payment",
            name="card_last4",
            field=models.CharField(blank=True, default="", max_length=4),
        ),
        migrations.AddField(
            model_name="payment",
            name="linked_card",
            field=models.BooleanField(default=False),
        ),
        migrations.AlterField(
            model_name="payment",
            name="method",
            field=models.CharField(choices=[("Carte bancaire", "Carte bancaire"), ("Especes", "Especes"), ("Virement", "Virement")], max_length=32),
        ),
    ]
