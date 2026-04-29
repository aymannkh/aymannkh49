# Ouvrir le site

Le projet peut maintenant s ouvrir directement depuis `index.html`.

## Option 1

Double-clique sur `index.html`.

## Option 2

Ouvre-le avec un petit serveur local si tu preferes.

## Connexion backend

Si Django tourne sur `http://127.0.0.1:8000`, l interface essaie de charger:

- membres
- abonnements
- paiements
- cours
- coachs
- recommandations
- logs securite

Sinon, elle bascule automatiquement en mode mock local.

## Lancer Django REST

```bash
cd backend
pip install -r requirements.txt
python manage.py migrate
python manage.py loaddata club/fixtures/seed.json
python manage.py runserver
```
