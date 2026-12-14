# NéphroCompagnon : analyse des besoins

Application destinée aux personnes atteintes d'insuffisance rénale chronique au stade terminal, traitées par **hémodialyse** (en centre, en unité d'autodialyse ou à domicile) ou par **dialyse péritonéale**, ainsi qu'à leurs aidants.

> Principe directeur : la dialyse n'occupe que 12 heures par semaine. Le reste du temps, **c'est le patient qui gère seul** l'eau, l'alimentation, les médicaments et la surveillance de son abord vasculaire. L'application doit l'aider dans cette gestion entre les séances.

---

## 1. Contraintes propres à ce public

| Constat | Conséquence pour la conception |
|---|---|
| Fatigue chronique, en particulier après les séances | Saisie en 1 ou 2 touchers, gros boutons, actions rapides sur l'accueil |
| Âge souvent avancé, rétinopathie (diabète), neuropathie des doigts | Taille du texte réglable (jusqu'à 150 %), mode contraste élevé, zones tactiles d'au moins 48 px |
| Traitements nombreux (souvent plus de 10 comprimés par jour) | Plan de prise par horaire, jours de dialyse et jours sans dialyse distingués |
| Données de santé sensibles | Données gardées **uniquement sur l'appareil**, sans compte ni serveur ; sauvegarde par fichier |
| Pas toujours de connexion (centre de dialyse, voyage, zones rurales) | Fonctionne entièrement hors ligne (PWA) |
| Relation étroite avec l'équipe soignante | Rapport imprimable ou en PDF à apporter à la consultation |
| Anxiété, risque de dépression | Ton bienveillant, journal du moral, orientation vers un soutien |

---

## 2. Besoins fonctionnels détaillés

### 2.1 Restriction hydrique (le besoin n°1)
- Limite quotidienne personnalisée. Repère courant : **500 ml + volume des urines résiduelles sur 24 h** ; la limite reste fixée par le néphrologue.
- Saisie en un geste : gorgée, verre, tasse, bouteille, glaçon, ou volume libre.
- Prise en compte des **aliments liquides** (soupe, lait, yaourt, glace), souvent oubliés.
- Anneau de progression, puis alerte à 80 % et à 100 % de la limite.
- Conseils contre la soif : glaçons, petits verres, bonbons acidulés sans sucre, éviter le sel.
- Historique sur 7 jours.

### 2.2 Prise de poids entre deux séances
- Rappel du **poids sec** (poids cible).
- Calcul automatique de la prise de poids depuis le dernier poids de fin de séance.
- Alerte si la prise dépasse le seuil réglé (par défaut 2,5 kg ou 4 % du poids sec).

### 2.3 Alimentation : potassium, phosphore, sel, protéines
- Base d'aliments avec teneurs indicatives (dont des aliments malgaches et tropicaux : manioc, patate douce, litchi, mangue).
- Pastilles de couleur (bas, modéré, élevé) **par portion**.
- Totaux du jour comparés aux limites personnalisées.
- Astuces : **trempage et double cuisson** des pommes de terre et des légumes (jusqu'à moitié moins de potassium), additifs phosphatés (sodas, fromages fondus, charcuterie).
- Alertes de danger : **carambole** (toxique pour le système nerveux en cas d'insuffisance rénale), **sel de régime au chlorure de potassium**.
- Aliments personnalisés.
- Rappel de prendre le **chélateur du phosphore pendant le repas**.

### 2.4 Médicaments
- Catégories propres à la néphrologie : chélateurs du phosphore et du potassium, EPO, fer, vitamine D, calcimimétique, antihypertenseurs, etc.
- Horaires multiples, « pendant le repas », jours de dialyse ou jours sans dialyse (par exemple un antihypertenseur à ne pas prendre avant la séance).
- Cocher une prise, annuler, taux d'observance sur 7 jours.
- **Stock** décompté à chaque prise, alerte de rupture, date de renouvellement de l'ordonnance.
- Rappels (notifications) à l'heure de la prise.
- Mises en garde : anti-inflammatoires (AINS), automédication, phytothérapie.

### 2.5 Séances de dialyse
- Hémodialyse : planning hebdomadaire, compte à rebours avant la prochaine séance, journal de séance (poids avant et après, tension avant et après, ultrafiltration calculée, durée, incidents : crampes, hypotension, nausées, saignement prolongé…).
- Graphique des poids avant et après séance, avec le poids sec.
- Dialyse péritonéale : journal des échanges (poche, volumes infusé et drainé, ultrafiltration), **aspect du liquide**. Un liquide trouble déclenche une alerte de péritonite.

### 2.6 Abord vasculaire ou cathéter
- Fistule : **contrôle quotidien du frémissement (thrill)**. Son absence est une urgence à signaler au centre le jour même.
- Signes d'infection : rougeur, chaleur, douleur, gonflement, écoulement.
- Règles du bras de la fistule, adaptées au côté indiqué : pas de tension ni de prise de sang, pas de bijou ni de vêtement serré, ne pas dormir dessus, ne pas porter de charge lourde.
- Cathéter : pansement sec, ne pas mouiller, fièvre = urgence.
- Dialyse péritonéale : soins de l'orifice de sortie.

### 2.7 Analyses biologiques
- Potassium, phosphore, calcium, PTH, hémoglobine, ferritine, albumine, Kt/V, bicarbonates, sodium, CRP, HbA1c, urée, créatinine.
- Valeurs hors cible en couleur, courbes d'évolution, explications en langage simple.
- **Cibles modifiables**, puisque l'équipe peut en fixer d'autres.

### 2.8 Suivi à domicile et bien-être
- Poids, tension, pouls, glycémie (diabète), température.
- Journal : fatigue, moral, sommeil, démangeaisons (prurit urémique), symptômes (crampes, jambes sans repos, essoufflement, œdèmes…).
- Détection d'un moral bas répété, qui conduit à proposer un soutien.

### 2.9 Rendez-vous
- Néphrologue, bilan pré-greffe, cardiologue, dentiste, ophtalmologue, etc.
- Export vers l'agenda du téléphone (.ics), y compris les séances récurrentes.

### 2.10 Urgences
- Bouton Urgence toujours visible.
- Signes d'alerte : hyperkaliémie, œdème du poumon, absence de frémissement, saignement, fièvre, liquide de dialyse péritonéale trouble.
- Appel en un toucher : 15, 112, centre de dialyse, proche. Les numéros sont réglables selon le pays.
- **Carte médicale** plein écran à présenter aux secours : type de dialyse, bras de la fistule, groupe sanguin, allergies, traitements, contacts.

### 2.11 Voyages et vacances
- Liste de préparation : réserver la dialyse de vacances 2 à 3 mois à l'avance, sérologies récentes, dernier bilan, comptes rendus de séance, ordonnances…

### 2.12 Démarches et soutien
- Démarches courantes (repères France) : ALD à 100 %, bon de transport, MDPH, aménagement du travail, assistante sociale du centre, inscription sur liste de greffe.
- Associations de patients.

### 2.13 Rapport pour l'équipe
- Synthèse sur 30 ou 90 jours : poids, prise de poids entre séances, tension, eau, observance, analyses, symptômes, traitement en cours. Impression ou PDF.

### 2.14 Paramètres et confidentialité
- Profil complet, limites, accessibilité.
- Export et import de sauvegarde (JSON), effacement total.
- Avertissement : l'application **ne remplace pas l'avis médical**.

---

## 3. Choix techniques
- Application web progressive (HTML, CSS, JavaScript sans dépendance) : installable sur Android, iPhone et ordinateur, sans magasin d'applications.
- Hors ligne grâce à un service worker ; données dans le `localStorage` de l'appareil.
- Aucun traceur, aucune requête externe.
