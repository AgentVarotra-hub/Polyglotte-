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

/* Formulaires : ressenti, mesure, séance */
Object.assign(window.NC_MG, {
  'Comment allez-vous ?': 'Manao ahoana ianao ?', 'Énergie': 'Hery', 'Épuisé(e)': 'Reraka tanteraka', 'En forme': 'Salama tsara',
  'Moral': 'Toe-po', 'Très bas': 'Ketraka be', 'Très bon': 'Tsara be', 'Sommeil': 'Torimaso', 'Très mauvais': 'Ratsy be',
  'Démangeaisons': 'Mangidihidy', 'Aucune': 'Tsy misy', 'Insupportables': 'Tsy zakaina', 'Symptômes': 'Soritr\'aretina',
  'Note libre': 'Fanamarihana malalaka', 'Ce que vous voulez dire à l\'équipe…': 'Izay tianao holazaina amin\'ny mpitsabo…',
  'Crampes': 'Mihenjana ny hozatra (crampes)', 'Essoufflement': 'Sempotra', 'Jambes gonflées': 'Mivonto ny tongotra', 'Jambes sans repos': 'Tsy mahatoetra ny tongotra',
  'Nausées': 'Maloiloy', 'Maux de tête': 'Marary andoha', 'Vertiges': 'Fanina', 'Palpitations': 'Mitepo mafy ny fo', 'Faiblesse musculaire': 'Malemy ny hozatra',
  'Constipation': 'Sarotra ny mangery', 'Douleurs': 'Fanaintainana', 'Insomnie': 'Tsy mahita tory', 'Soif intense': 'Hetaheta mafy',
  'Journal enregistré': 'Voatahiry ny fahatsapanao',
  'Essoufflement, palpitations ou faiblesse musculaire peuvent être des signes d\'urgence : consultez la page Urgence.': 'Ny sempotra, ny fitepon\'ny fo mafy na ny hozatra malemy dia mety ho famantarana maika : jereo ny pejy Maika.',
  'Nouvelle mesure': 'Fandrefesana vaovao', 'Date et heure': 'Daty sy ora', 'Poids (kg)': 'Lanja (kg)', 'Tension systolique': 'Tosidra ambony', 'Tension diastolique': 'Tosidra ambany',
  'Pouls (/min)': 'Fitepon\'ny fo (/min)', 'Glycémie (g/L)': 'Siramamy ao amin\'ny ra (g/L)', 'si diabète': 'raha misy diabeta', 'Mesure enregistrée': 'Voatahiry ny fandrefesana',
  'VITALS_HINT': 'Refeso amin\'ny sandry <b>tsy</b> misy fistule ny tosidra, rehefa avy niala sasatra 5 minitra. Mandanja isa-maraina, mitovy akanjo.',
  'Saisissez au moins une valeur.': 'Ampidiro sanda iray farafahakeliny.',
  'Ma séance de dialyse': 'Ny dialyse nataoko', 'Date': 'Daty', 'Heure de début': 'Ora nanombohana', 'Poids avant (kg)': 'Lanja talohan\'ny dialyse (kg)',
  'Poids après (kg)': 'Lanja taorian\'ny dialyse (kg)', 'Tension avant': 'Tosidra talohan\'ny dialyse', 'Tension après': 'Tosidra taorian\'ny dialyse',
  'Durée (min)': 'Faharetana (min)', 'Kt/V (si connu)': 'Kt/V (raha fantatra)', 'Incidents pendant ou après la séance': 'Olana nandritra na taorian\'ny dialyse',
  'Coût de la séance': 'Saran\'ny dialyse', 'Ajouter aux dépenses': 'Ampidirina ao amin\'ny fandaniana', 'Séance enregistrée': 'Voatahiry ny dialyse',
  'Hypotension / malaise': 'Nidina ny tosidra / reraka tampoka', 'Nausées / vomissements': 'Maloiloy / mandoa', 'Saignement prolongé au point de ponction': 'Ra tsy nijanona teo amin\'ny toerana nanindronana',
  'Douleur au bras': 'Marary sandry', 'Fatigue intense après la séance': 'Reraka be taorian\'ny dialyse', 'Frissons / fièvre': 'Mangovitra / tazo',
  'Cathéter : débit insuffisant': 'Katetera : tsy ampy ny fikorianan\'ny ra', 'Cathéter : frissons au branchement': 'Katetera : nangovitra rehefa nampifandraisina',
  'Séance raccourcie / annulée': 'Dialyse nohafohezina / nofoanana',
  '📚 Comprendre pour mieux vivre': '📚 Hahafantatra mba hiaina tsara kokoa',
  'LEARN_SUB': 'Torolalana tsotra hahafantarana ny aretina sy ny fitsaboana. Tsy misolo ny torohevitry ny mpitsabo anao izy ireo. Ny torolalana sasany mbola amin\'ny teny frantsay.'
});

/* Fiches « Comprendre » : clé = titre français ; [titre, contenu HTML] */
window.NC_MG_LEARN = {
  'L\'eau et la soif': ['Ny rano sy ny hetaheta', '<p>Raha tsy miasa ny voa, mijanona ao amin\'ny vatana hatramin\'ny dialyse manaraka ny rano sotroina. Ny rano be loatra dia manavesatra ny fo, mampiakatra ny tosidra, mampivonto ny tongotra ary mety hanafotra ny havokavoka.</p><ul><li>Fetra mahazatra : <b>500 ml + ny habetsahan\'ny amany ao anatin\'ny 24 ora</b>. Ny dokotera no mametra ny anao.</li><li>Isaina ho rano avokoa ny zavatra rehetra miendrika ranoka : ron-kena, ronono, yaourt, glace, vary sosoa, ranon\'ampango, tambavy.</li><li>Ny <b>sira</b> no tena mampangetaheta : vitsy sira, vitsy hetaheta.</li><li>Hiadiana amin\'ny hetaheta : ranomandry (iray ≈ 15 ml), vera kely, vatomamy marikivy tsy misy siramamy, manasa vava fa tsy mitelina.</li><li>Zarazarao mandritra ny andro ny fisotroana ary tehirizo ny ho an\'ny fanafody.</li></ul>'],
  'Le potassium': ['Ny potassium', '<p>Miangona ao amin\'ny ra eo anelanelan\'ny dialyse roa ny potassium. Raha be loatra izy dia mety <b>hampijanona ny fo</b>, matetika tsy misy famantarana mialoha.</p><ul><li>Tena be potassium : voanjo, voanjobory, akondro, zavoka, sôkôla, tsaramaso, ravitoto, anamamy, saonjo, ampalibe, madiro, ranom-boanio, voankazo maina.</li><li><b>Ny fomba fandrahoana</b> : hoditiro, tetehina madinika, alona anaty rano, ampangotrahina amin\'ny rano be dia ario ny rano. Mihena antsasany eo ho eo ny potassium.</li><li>Ny fotoana tsy misy dialyse lava indrindra (andro 3) no tena mampidi-doza.</li><li>Ny <b>sira « allégé »</b> na sira ho an\'ny marary dia misy potassium : <b>voarara</b>.</li></ul>'],
  'Le phosphore': ['Ny phosphore', '<p>Ny phosphore be loatra dia mampalemy ny taolana, mampangidihidy ny hoditra ary manamafy ny lalan-dra.</p><ul><li>Be phosphore : fromazy, ronono, voanjo, sôkôla, hena voahodina (saosisy), zava-pisotro gazy mainty (cola).</li><li>Ny fanafody « chélateur » dia tsy maintsy sotroina <b>mandritra ny sakafo</b>, raha tsy izany dia tsy mandaitra.</li></ul>'],
  'Le sel': ['Ny sira', '<p>Ny sira dia mampangetaheta ary mampiakatra ny tosidra. Tanjona matetika : <b>5 ka hatramin\'ny 6 g isan\'andro</b>.</p><ul><li>Aza manampy sira eo ambony latabatra ; ampiasao ny tongolo, ny sakamalaho, ny voasarimakirana, ny ravin-kazo manitra.</li><li>Tena masira : kitoza, trondro maina, lasary, sakay, achards, mofo, ron-kena « cube », sauce soja.</li></ul>'],
  'Les protéines': ['Ny proteinina', '<p>Very proteinina isaky ny dialyse : <b>ilainao bebe kokoa</b> izy (eo amin\'ny 1,1 ka hatramin\'ny 1,2 g isaky ny kilao isan\'andro).</p><ul><li>Hena, trondro na atody isaky ny sakafo lehibe.</li><li>Ny fotsin\'atody dia proteinina tsara saika tsy misy phosphore.</li><li>Lazao amin\'ny mpitsabo raha tsy mahazo homana na mihena lanja ianao.</li></ul>'],
  'Protéger sa fistule': ['Miaro ny fistule', '<ul><li>Jereo isan\'andro ny <b>hovitrovitra</b> amin\'ny fametrahana ny rantsan-tanana eo aminy.</li><li>Amin\'ny sandry misy fistule : <b>aza refesina ny tosidra, aza alaina ra, aza asiana perfusion</b>.</li><li>Aza manao famantaranandro na fehin-tanana na akanjo tery ; aza matory ambony azy ; aza mitondra entana mavesatra.</li><li>Sasao rano sy savony ny sandry alohan\'ny dialyse.</li><li>Lazao ny mena, ny mafana, ny fanaintainana na ny ranony.</li></ul>'],
  'Vivre avec un cathéter': ['Miaina miaraka amin\'ny katetera', '<p>Ny katetera dia fantsona napetraka ao amin\'ny lalan-dra lehibe (vozona, tratra na fe). Izy no mamela ny dialyse mandra-pahavitan\'ny fistule. Izy no tena mora voan\'ny otrikaretina : <b>ilaina tokoa ny fahadiovana</b>.</p><ul><li><b>Tsy maintsy maina, madio ary mipetaka tsara foana ny pansement</b>. Tsy mandro anaty rano, tsy milomano any amin\'ny renirano na ranomasina. Misasa amin\'ny lamba mando ary arovy ny pansement.</li><li>Aza kitihina na sokafana mihitsy ny saron\'ny katetera. Ho an\'ny dialyse <b>ihany</b> izy : tsy asiana perfusion na alaina ra.</li><li>Refeso isan\'andro ny hafanana, ary isaky ny mangovitra. <b>38 °C na mihoatra = antsoy avy hatrany ny ivon-toerana.</b></li><li>Aza manakaiky hety na zavatra maranitra ; manaova akanjo moramora.</li><li>Katetera amin\'ny fe : aza miforitra loatra ny valahana ary diovy tsara ny faritra.</li><li>Mitondrà kompresy madio foana : raha mandeha ra na mivoaka ny katetera, tsindrio mafy ary mandehana any amin\'ny hopitaly.</li><li>Sasao ny tanana alohan\'ny hikasihana ny faritra.</li><li>Vonjimaika fotsiny matetika ny katetera : anontanio ny dokotera hoe rahoviana no hatao ny fistule.</li></ul>'],
  'Faire mûrir sa fistule': ['Mampitombo ny fistule vaovao', '<p>Ny fistule vaovao dia azo ampiasaina aorian\'ny herinandro maromaro (matetika 6 ka hatramin\'ny 8).</p><ul><li>Jereo isan\'andro ny hovitrovitra.</li><li>Ataovy ny fanatanjahan-tena nasain\'ny dokotera natao, ohatra ny famihinana baolina malemy imbetsaka isan\'andro.</li><li>Arovy efa izao ny sandry : tsy misy fandrefesana tosidra na fakana ra.</li><li>Tsy misy hovitrovitra = antsoy avy hatrany ny ivon-toerana.</li></ul>'],
  'Tambavy, plantes et remèdes': ['Tambavy sy fanafody nentim-paharazana', '<p>Ny tambavy sy ny fanafody nentim-paharazana, na dia voajanahary aza, dia mety misy <b>potassium</b> be na zavatra misy poizina ho an\'ny voa sy ny fo.</p><ul><li>Aza misotro <b>na inona na inona</b> tambavy, zava-maniry na fanafody amidy an-dalana raha tsy miresaka amin\'ny dokotera.</li><li>Ny tambavy dia <b>rano</b> koa : isaina ao amin\'ny fetran\'ny rano.</li><li>Tsy azo soloina fanafody ny dialyse : aza mandingana dialyse mihitsy.</li></ul>'],
  'Le coût de la dialyse et les séances manquées': ['Ny saran\'ny dialyse sy ny dialyse tsy vita', '<p>Lafo ny dialyse, ary misy marary afaka mandoa dialyse 2 ihany isan-kerinandro fa tsy 3.</p><ul><li>Raha vitsy kokoa ny dialyse dia miangona bebe kokoa ny rano, ny sira ary ny potassium : <b>tsy maintsy henjanina kokoa ny fitandremana</b>.</li><li>Lazao ny olana ara-bola amin\'ny mpitsabo sy ny mpiasa sosialy ao amin\'ny hopitaly : mety misy fanampiana na fandoavana tsikelikely.</li><li>Soraty ao amin\'ny <b>Fandaniana</b> ny vola lany mba hikarakarana ny teti-bola miaraka amin\'ny fianakaviana.</li><li>Aza mampihena ny dialyse raha tsy miresaka amin\'ny dokotera.</li></ul>'],
  'Conserver ses médicaments (EPO, coupures d\'électricité)': ['Mitahiry ny fanafody (EPO, fahatapahan\'ny jiro)', '<ul><li>Ny EPO dia tehirizina <b>ao anaty vata fampangatsiahana, eo anelanelan\'ny 2 sy 8 °C</b>, fa tsy ao amin\'ny « congélateur ».</li><li>Raha misy délestage na dia : ampiasao glacière na kitapo mangatsiaka misy ranomandry voafono, tsy mikasika mivantana ny tsindrona.</li><li>Tehirizo amin\'ny toerana maina sy tsy mafana ny pilina.</li><li>Manaova tahiry kely : raha lany any amin\'ny farmasia, anontanio ny mpitsabo izay solony.</li></ul>'],
  'Médicaments et automédication': ['Fanafody sy fitsaboan-tena', '<ul><li><b>Aza misotro fanafody manala fivontosana</b> (ibuprofène, kétoprofène…) raha tsy nasain\'ny dokotera : manimba ny voa sisa miasa izy ireo.</li><li>Ny paracétamol dia matetika azo, araka ny fatra voatondro.</li><li>Mitandrema amin\'ny zava-maniry sy ny « compléments » : misy potassium na poizina ny sasany.</li><li>Lazao amin\'ny mpitsabo rehetra (mpanao nify, mpivarotra fanafody…) fa manao dialyse ianao.</li></ul>']
};
