# NéphroCompagnon

Application web progressive (PWA), en français, pour les personnes atteintes d'**insuffisance rénale chronique traitées par dialyse** (hémodialyse ou dialyse péritonéale).

L'analyse détaillée des besoins se trouve dans [BESOINS.md](BESOINS.md).

## Fonctionnalités
- **Accueil** : jour de dialyse, compte à rebours avant la prochaine séance, alertes du jour, boissons, médicaments, alimentation, poids.
- **Boissons** : limite personnalisée, saisie en un toucher, aliments liquides comptés, historique sur 7 jours, astuces contre la soif.
- **Repas** : environ 100 aliments avec potassium, phosphore, sodium et protéines par portion, astuces (trempage, double cuisson), alertes (carambole), aliments personnalisés, rappel du chélateur.
- **Traitements** : horaires, jours de dialyse ou sans dialyse, prise pendant le repas, stock, renouvellement d'ordonnance, observance, rappels.
- **Séances** : poids et tension avant et après, ultrafiltration, incidents, courbes ; journal des échanges en dialyse péritonéale (alerte en cas de liquide trouble).
- **Abord vasculaire** : contrôle quotidien du frémissement de la fistule (alerte d'urgence), signes d'infection, règles de protection.
- **Analyses** : 14 paramètres, cibles modifiables, courbes, explications.
- **Suivi** : poids, tension, glycémie, température, journal du ressenti et des symptômes.
- **Rendez-vous** : export vers l'agenda du téléphone (.ics), séances récurrentes incluses.
- **Urgence** : numéros en un toucher, signes d'alerte, carte médicale plein écran.
- **Voyager**, **Démarches et soutien**, **Comprendre** (fiches pratiques).
- **Rapport** imprimable pour le néphrologue, sur 30 ou 90 jours.
- **Accessibilité** : texte jusqu'à 150 %, contraste élevé, mode sombre automatique, grandes zones tactiles.
- **Madagascar** (pays par défaut) : cuisine malgache, dépenses en ariary, démarches locales, numéros d'urgence à renseigner. France et autres pays disponibles.
- **Cathéter** : contrôle quotidien (température, pansement), alertes en cas de fièvre ou de saignement, règles selon l'emplacement, suivi de la maturation de la fistule.
- **Confidentialité** : données stockées uniquement sur l'appareil ; sauvegarde et restauration par fichier.

## Lancer l'application
Aucune dépendance ni étape de compilation :

```bash
python3 -m http.server 8000
# puis ouvrir http://localhost:8000
```

Pour l'installer sur un téléphone, hébergez le dossier sur un serveur HTTPS (GitHub Pages, Netlify…), ouvrez-le dans le navigateur, puis choisissez **« Ajouter à l'écran d'accueil »**. L'application fonctionne ensuite hors ligne.

Au premier lancement, le bouton **« Découvrir avec des données d'exemple »** remplit l'application avec un mois de données fictives.

## Mise en ligne (GitHub Pages)
L'application est faite de fichiers statiques : elle peut être servie directement par GitHub Pages, gratuitement et en HTTPS, ce qui permet de l'installer sur un téléphone avec le mode hors ligne.

1. Sur GitHub : **Settings → Pages → Build and deployment → Source : Deploy from a branch**.
2. Choisir la branche qui contient l'application et le dossier `/ (root)`, puis **Save**.
3. Après une ou deux minutes, l'adresse s'affiche (de la forme `https://<compte>.github.io/<dépôt>/`).
4. Sur le téléphone : ouvrir l'adresse dans Chrome (Android) ou Safari (iPhone), puis **« Ajouter à l'écran d'accueil »**.

Le fichier `.nojekyll` indique à GitHub de servir les fichiers tels quels. Les données de chaque patient restent sur son propre téléphone : rien n'est envoyé au serveur.

## Langues
Français et malgache (choix sur l'écran de bienvenue ou dans Paramètres). La traduction malgache (`js/i18n-mg.js`) couvre la navigation, l'accueil, les boissons, les médicaments du jour, les formulaires de mesure, de ressenti et de séance, le contrôle du cathéter et de la fistule, la page Urgence et 12 des 17 fiches « Comprendre ». Tout texte non traduit s'affiche en français. **À faire relire par un soignant malgachophone.**

## Structure
```
index.html            coquille de l'application
styles.css            styles (clair, sombre, contraste élevé, impression)
js/data.js            aliments, analyses, fiches, listes de contrôle, pays
js/i18n-mg.js         traduction malgache
js/core.js            stockage, calculs médicaux, composants, graphiques, rappels
js/views-daily.js     accueil, boissons, repas, traitements
js/views-care.js      séances, abord, analyses, suivi, rendez-vous, urgence, rapport, paramètres
js/app.js             routeur et démarrage
sw.js                 service worker (hors ligne)
```

## Avertissement
Cette application est un outil d'aide personnelle : elle **ne remplace pas l'avis médical**. Les valeurs nutritionnelles et les cibles biologiques sont indicatives. Les limites doivent être fixées avec l'équipe de néphrologie.
