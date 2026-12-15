'use strict';
/* Traduction malgache des écrans principaux et des urgences.
   Clé = texte français affiché ; tout texte absent reste en français.
   À faire relire par un soignant malgachophone avant diffusion. */
window.NC_MG = {
  // Navigation et titres
  'Accueil': 'Fandraisana', 'Boissons': 'Rano', 'Repas': 'Sakafo', 'Traitements': 'Fanafody', 'Plus': 'Hafa',
  'Urgence': 'Maika', 'Paramètres': 'Fikirana', 'Mon abord': 'Ny lalan-drako', 'Analyses': 'Fitiliana', 'Mon suivi': 'Fanaraha-maso',
  'Rendez-vous': 'Fotoana voatendry', 'Dépenses': 'Fandaniana', 'Rapport': 'Tatitra', 'Dialyse': 'Dialyse', 'Comprendre': 'Hahafantatra',
  'Voyager': 'Dia', 'Démarches & soutien': 'Fikarakarana sy fanohanana', 'Bienvenue': 'Tongasoa', 'Retour': 'Hiverina',

  // Accueil
  'Jour de dialyse': 'Andro dialyse', 'Jour sans dialyse': 'Andro tsy misy dialyse', 'Séance aujourd\'hui à': 'Dialyse anio amin\'ny',
  'Dialyse péritonéale': 'Dialyse péritonéale', 'Prochaine séance :': 'Dialyse manaraka :', 'dans': 'afaka',
  'Boissons du jour': 'Rano nosotroina androany', 'Détail': 'Antsipiriany', 'encore possibles aujourd\'hui': 'mbola azo sotroina androany',
  'au-delà de votre limite': 'mihoatra ny fetra', 'Autre': 'Hafa', 'Médicaments': 'Fanafody', 'Tout voir': 'Jereo daholo',
  'prise(s) faite(s)': 'voasotro', 'Toutes les prises du jour sont faites. Bravo !': 'Voasotro daholo ny fanafody androany. Arahabaina !',
  'Alimentation': 'Sakafo', 'Ajouter': 'Hanampy', 'Sodium (sel)': 'Sira (sodium)', 'Protéines (objectif à atteindre)': 'Proteinina (tanjona)',
  'Poids': 'Lanja', 'Courbes': 'Fiovana', 'Dernier poids': 'Lanja farany', 'Poids sec': 'Lanja maina', 'Depuis la séance': 'Hatramin\'ny dialyse',
  'seuil': 'fetra', 'Me peser / prendre ma tension': 'Handanja / handrefy tosidra', 'Actions rapides': 'Asa haingana',
  'Noter ma séance': 'Hanoratra ny dialyse', 'Noter un échange': 'Hanoratra fanovana rano', 'Contrôler mon cathéter': 'Hijery ny katetera',
  'Contrôler ma fistule': 'Hijery ny fistule', 'Mon ressenti': 'Ny fahatsapako', 'Mes analyses': 'Ny fitiliana',
  'Aucun médicament prévu aujourd\'hui.': 'Tsy misy fanafody androany.', 'Ajouter mes traitements': 'Hampiditra ny fanafodiko',
  'pendant le repas': 'miaraka amin\'ny sakafo', 'pris à': 'nosotroina tamin\'ny',

  // Alertes
  'Contrôle quotidien de la fistule à faire.': 'Mbola tsy voajery androany ny fistule.',
  'Contrôle du cathéter à faire : pansement et température.': 'Mbola tsy voajery ny katetera : pansement sy hafanana.',
  'Contrôle du jour à faire : cathéter (pansement, température) et fistule.': 'Mbola tsy voajery androany : katetera (pansement, hafanana) sy fistule.',
  'Pas de frémissement signalé sur la fistule : appelez votre centre immédiatement.': 'Tsy misy hovitrovitra ny fistule : antsoy avy hatrany ny ivon-toerana dialyse.',
  'Ajoutez le numéro de votre centre de dialyse et celui des urgences.': 'Ampidiro ny laharan\'ny ivon-toerana dialyse sy ny vonjy maika.',
  'Renseignez votre poids sec (poids cible) dans les paramètres.': 'Ampidiro ao amin\'ny Fikirana ny lanja maina (poids sec).',

  // Boissons
  'Aujourd\'hui': 'Androany', 'Reste': 'Sisa', 'Dépassement de': 'Mihoatra', 'Glaçon': 'Ranomandry', 'Gorgée': 'Indray mitelina',
  'Verre': 'Vera', 'Tasse': 'Kaopy', 'Bouteille': 'Tavoahangy', 'volume libre': 'habetsahana hafa', 'Détail du jour': 'Antsipiriany androany',
  'Rien d\'enregistré pour l\'instant.': 'Mbola tsy misy voasoratra.', 'Limite :': 'Fetra :', '7 derniers jours': 'Andro 7 farany',
  'La ligne pointillée représente votre limite.': 'Ny tsipika misy teboka no fetranao.', 'Astuce contre la soif': 'Torohevitra hiadiana amin\'ny hetaheta',
  'Toutes les astuces': 'Ny torohevitra rehetra', 'Ajouter une boisson': 'Hanampy zava-pisotro', 'Volume (ml)': 'Habetsahana (ml)', 'Description': 'Fanazavana',
  'Prise de poids depuis la dernière séance :': 'Lanja nitombo hatramin\'ny dialyse farany :',
  'Sucez un glaçon (≈ 15 ml) plutôt que de boire un verre.': 'Mitsentsitsena ranomandry (≈ 15 ml) fa aza misotro vera iray.',
  'Utilisez de petits verres et buvez à petites gorgées.': 'Mampiasà vera kely ary misotroa tsikelikely.',
  'Le sel donne soif : réduire le sel est le meilleur moyen d\'avoir moins soif.': 'Ny sira no mampangetaheta : ny fampihenana ny sira no fomba tsara indrindra hampihenana ny hetaheta.',
  'Bonbons acidulés ou chewing-gum sans sucre : ils font saliver.': 'Vatomamy marikivy na sikalety tsy misy siramamy : mampisy rora.',
  'Rincez-vous la bouche sans avaler, utilisez un brumisateur.': 'Manasà vava fa aza atelina ny rano.',
  'Gardez de l\'eau pour vos médicaments : prenez-les pendant le repas avec la boisson du repas.': 'Tehirizo ho an\'ny fanafody ny rano : sotroy miaraka amin\'ny sakafo izy ireo.',
  'Congelez des quartiers de citron ou des grains de raisin pour vous rafraîchir.': 'Ataovy anaty vata fampangatsiahana ny tapa-boasarimakirana na voaloboka mba hanamaivanana.',
  'Diabète : une glycémie élevée augmente la soif.': 'Diabeta : ny siramamy be ao amin\'ny ra dia mampitombo ny hetaheta.',

  // Contrôle de l'abord
  'Contrôle : cathéter et fistule': 'Fijerena : katetera sy fistule', 'Contrôle du cathéter': 'Fijerena ny katetera', 'Contrôle de la fistule': 'Fijerena ny fistule',
  'Cathéter': 'Katetera', 'Fistule': 'Fistule', 'Température (°C)': 'Hafanana (°C)', 'État du pansement': 'Toetry ny pansement',
  'Propre, sec et bien collé': 'Madio, maina ary mipetaka tsara', 'Mouillé': 'Lena', 'Décollé': 'Miala', 'Taché (sang ou écoulement)': 'Misy pentina (ra na ranony)',
  'Signes autour du cathéter': 'Famantarana manodidina ny katetera', 'Signes sur la fistule': 'Famantarana eo amin\'ny fistule',
  'Sentez-vous le frémissement (« thrill ») en posant les doigts sur la fistule ?': 'Tsapanao ve ny hovitrovitra (« thrill ») rehefa apetrakao eo amin\'ny fistule ny rantsan-tananao ?',
  'Oui, je le sens': 'Eny, tsapako', 'Non / je ne suis pas sûr(e)': 'Tsia / tsy azoko antoka', 'Note': 'Fanamarihana', 'facultatif': 'tsy voatery',
  'Rougeur autour du cathéter': 'Mena manodidina ny katetera', 'Douleur': 'Fanaintainana', 'Écoulement / pus': 'Misy ranony / nana', 'Frissons': 'Mangovitra',
  'Cathéter qui a bougé': 'Nihetsika ny katetera', 'Saignement': 'Mandeha ra', 'Gonflement du cou, du bras ou de la jambe': 'Mivonto ny vozona, sandry na tongotra',
  'Rougeur': 'Mena', 'Chaleur': 'Mafana', 'Gonflement': 'Mivonto', 'Main froide ou engourdie': 'Mangatsiaka na mangirifiry ny tanana',
  'Indiquez si vous sentez le frémissement.': 'Lazao raha tsapanao ny hovitrovitra.', 'Indiquez l\'état du pansement.': 'Lazao ny toetry ny pansement.',
  'Contrôle enregistré : tout va bien 👍': 'Voatahiry : tsara ny zava-drehetra 👍',
  'Pansement à refaire au centre aujourd\'hui : couvrez-le d\'une compresse propre en attendant.': 'Asaivo ovaina any amin\'ny ivon-toerana anio ny pansement : saromy kompresy madio aloha.',
  'Signes notés : parlez-en à l\'équipe, ou appelez le centre si ça s\'aggrave.': 'Voasoratra ny famantarana : lazao amin\'ny mpitsabo, na antsoy ny ivon-toerana raha miharatsy.',
  '⚠️ Fièvre avec un cathéter': '⚠️ Tazo misy katetera', '⚠️ Urgence fistule': '⚠️ Maika : fistule', '⚠️ Cathéter': '⚠️ Katetera',
  'FIEVRE_KT': '<b>Tazo na mangovitra misy katetera = mety ho otrikaretina mafy ao amin\'ny ra.</b> Antsoy <b>ankehitriny</b> ny ivon-toerana dialyse na mandehana any amin\'ny vonjy maika eny amin\'ny hopitaly, na dia alina aza. Aza mihinana antibiotika samirery.',
  'SAIGNE_KT': 'Raha mandeha ra na nivoaka ny katetera : mandria, <b>tsindrio mafy</b> amin\'ny kompresy madio, ary mandehana any amin\'ny hopitaly. Raha nihetsika fotsiny izy, aza averina : antsoy ny ivon-toerana anio.',
  'THRILL_KO': '<b>Ny fistule tsy misy hovitrovitra dia mety ho voasakana.</b> Antsoy <b>avy hatrany</b> ny ivon-toerana dialyse, na dia alina na faran\'ny herinandro aza. Arakaraka ny hafainganam-pikarakarana no ahavonjena azy.',
  'Appeler': 'Antsoy',

  // Page Urgence
  'Signes qui doivent vous faire réagir': 'Famantarana tsy maintsy hihetsehana avy hatrany', 'Ma carte médicale': 'Ny karatra ara-pahasalamako',
  '⤢ Plein écran': '⤢ Efijery feno', 'Ajouter les numéros d\'urgence': 'Ampidiro ny laharana maika', 'Ambulance': 'Fiara mpitondra marary',
  'Ajouter le n° de mon centre': 'Ampidiro ny laharan\'ny ivon-toerana', 'Mon centre de dialyse': 'Ny ivon-toerana dialyse', 'Mon proche': 'Ny havako',
  'CARTE_NOTE': 'Ity karatra ity dia nosoratana amin\'ny teny frantsay mba ho azon\'ny mpitsabo rehetra. Asehoy azy ireo.',

  // Médicaments du jour
  'jour de dialyse': 'andro dialyse', 'jour sans dialyse': 'andro tsy misy dialyse', 'Mes médicaments': 'Ny fanafodiko',

  // Menu Plus
  'Mes séances': 'Ny dialyse', 'Mes échanges DP': 'Ny fanovana DP', 'Rapport médecin': 'Tatitra ho an\'ny dokotera',
  'Poids, tension, incidents': 'Lanja, tosidra, olana', 'Cathéter : pansement, température': 'Katetera : pansement, hafanana',
  'Fistule : contrôle, protection': 'Fistule : fijerena, fiarovana', 'Potassium, phosphore, Hb…': 'Potassium, phosphore, Hb…',
  'Poids, tension, ressenti': 'Lanja, tosidra, fahatsapana', 'Consultations, agenda': 'Fitsidihana dokotera', 'Séances, médicaments, transport': 'Dialyse, fanafody, fitaterana',
  'Synthèse imprimable': 'Famintinana azo atonta', 'Fiches pratiques': 'Torolalana', 'Dialyse de vacances': 'Dialyse any an-dafy',
  'Droits, associations': 'Zo, fikambanana', 'Numéros, carte médicale': 'Laharana, karatra ara-pahasalamana', 'Profil, limites, données': 'Mombamomba, fetra, angona',

  // Bienvenue
  'Votre assistant au quotidien pour vivre mieux avec la dialyse.': 'Mpanampy anao isan\'andro mba hiaina tsara kokoa miaraka amin\'ny dialyse.',
  '💧 Suivi des boissons et de la prise de poids': '💧 Fanaraha-maso ny rano sy ny fitomboan\'ny lanja',
  '🍽️ Potassium, phosphore et sel dans vos repas': '🍽️ Potassium, phosphore ary sira ao amin\'ny sakafo',
  '💊 Rappels de médicaments et suivi du stock': '💊 Fampahatsiahivana ny fanafody',
  '✋ Contrôle quotidien de la fistule': '✋ Fijerena isan\'andro ny fistule sy ny katetera',
  '🧪 Analyses, séances et rapport pour le médecin': '🧪 Fitiliana, dialyse ary tatitra ho an\'ny dokotera',
  '🚑 Urgences et carte médicale': '🚑 Maika sy karatra ara-pahasalamana',
  'Vos données restent sur votre appareil. Rien n\'est envoyé sur Internet.': 'Mijanona ao amin\'ny findainao ny angonao. Tsy misy alefa amin\'ny Internet.',
  'Commencer': 'Hanomboka', 'Découvrir avec des données d\'exemple': 'Hijery amin\'ny ohatra',
  'Cette application ne remplace pas l\'avis médical.': 'Tsy misolo ny torohevitry ny dokotera ity fampiharana ity.',

  // Commun
  'Annuler': 'Hanafoana', 'Enregistrer': 'Hitahiry', 'Fermer': 'Hidiana', 'Langue': 'Fiteny'
};

/* Signes d'urgence : clé = titre français */
window.NC_MG_SIGNS = {
  'Essoufflement important, impossible de rester allongé, toux mousseuse': ['Sempotra mafy, tsy afaka mandry, kohaka misy vovony', 'Rano be loatra ao amin\'ny vatana sy ny havokavoka : antsoy ny vonjy maika na mandehana any amin\'ny hopitaly avy hatrany.'],
  'Faiblesse des muscles, fourmillements, palpitations, pouls irrégulier ou lent': ['Malemy ny hozatra, mangirifiry, mitepo mafy na tsy mirindra ny fo', 'Mety ho potassium be loatra : antsoy ny vonjy maika na mandehana any amin\'ny hopitaly avy hatrany.'],
  'Douleur dans la poitrine, malaise, confusion, perte de connaissance': ['Marary tratra, reraka tampoka, very hevitra, tsy mahatsiaro tena', 'Antsoy ny vonjy maika na mandehana any amin\'ny hopitaly avy hatrany.'],
  'Saignement de la fistule qui ne s\'arrête pas': ['Mandeha ra tsy mijanona ny fistule', 'Tsindrio mafy amin\'ny kompresy mandritra ny 10 ka hatramin\'ny 15 minitra, aza esorina. Raha mbola mandeha ra : mandehana any amin\'ny vonjy maika.'],
  'Plus de frémissement (« thrill ») dans la fistule': ['Tsy misy hovitrovitra intsony ao amin\'ny fistule', 'Antsoy avy hatrany ny ivon-toerana dialyse, na dia alina aza : matetika azo vonjena ny fistule voasakana raha karakaraina ao anatin\'ny ora vitsivitsy.'],
  'Cathéter : fièvre (38 °C ou plus) ou frissons': ['Katetera : tazo (38 °C na mihoatra) na mangovitra', 'Mety ho otrikaretina mafy ao amin\'ny ra : antsoy avy hatrany ny ivon-toerana na mandehana any amin\'ny vonjy maika, na dia alina aza. Aza mihinana antibiotika samirery.'],
  'Cathéter arraché, sorti ou qui saigne': ['Katetera nisintona, nivoaka na mandeha ra', 'Mandria, tsindrio mafy amin\'ny kompresy madio ny toerana mandeha ra, aza esorina, ary mandehana any amin\'ny hopitaly.'],
  'Cathéter : pansement mouillé, décollé ou sale': ['Katetera : lena, miala na maloto ny pansement', 'Aza ovainao samirery : saromy kompresy madio ary asaivo ovaina any amin\'ny ivon-toerana anio ihany.'],
  'Gonflement du bras, du cou ou du visage du côté du cathéter': ['Mivonto ny sandry, ny vozona na ny tarehy amin\'ny lafiny misy katetera', 'Mety ho ra nivaingana ao amin\'ny lalan-dra : antsoy ny ivon-toerana anio ihany.'],
  'Dialyse péritonéale : liquide trouble ou douleur du ventre': ['Dialyse péritonéale : manjavozavo ny rano na marary kibo', 'Mety ho péritonite : tehirizo ny paosy ary antsoy avy hatrany ny ivon-toerana.'],
  'Fistule rouge, chaude, douloureuse, gonflée ou qui suinte': ['Mena, mafana, marary, mivonto na misy ranony ny fistule', 'Antsoy ny ivon-toerana anio ihany.']
};
