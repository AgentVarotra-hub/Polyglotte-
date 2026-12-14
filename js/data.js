'use strict';
/* Données de référence : valeurs nutritionnelles INDICATIVES pour 100 g (ou 100 ml),
   inspirées des tables de composition usuelles (Ciqual / USDA). k, p, na en mg ; pr (protéines) en g ;
   w = teneur en eau (%) ; por = portion habituelle en g ; liquid = compté comme boisson. */
window.NC_DATA = (function () {
  const F = (id, n, c, k, p, na, pr, w, por, extra) => Object.assign({ id, n, c, k, p, na, pr, w, por }, extra || {});
  const foods = [
    // Fruits
    F('banane', 'Banane', 'Fruits', 360, 22, 1, 1.1, 75, 120, { tip: 'Très riche en potassium : à éviter ou à réserver à une petite portion occasionnelle.' }),
    F('pomme', 'Pomme', 'Fruits', 107, 11, 1, 0.3, 86, 150, { tip: 'Bon choix : pauvre en potassium.' }),
    F('poire', 'Poire', 'Fruits', 116, 12, 1, 0.4, 84, 150),
    F('orange', 'Orange', 'Fruits', 181, 14, 0, 0.9, 87, 150),
    F('clementine', 'Clémentine', 'Fruits', 150, 17, 1, 0.8, 87, 80),
    F('kiwi', 'Kiwi', 'Fruits', 312, 34, 3, 1.1, 83, 80, { tip: 'Riche en potassium.' }),
    F('fraises', 'Fraises', 'Fruits', 153, 24, 1, 0.7, 91, 125),
    F('raisin', 'Raisin', 'Fruits', 191, 20, 2, 0.7, 81, 100),
    F('melon', 'Melon', 'Fruits', 267, 15, 16, 0.8, 90, 150, { tip: 'Riche en potassium et en eau.' }),
    F('pasteque', 'Pastèque', 'Fruits', 112, 11, 1, 0.6, 92, 200, { tip: 'Composée à 92 % d\'eau : à compter avec la restriction hydrique.' }),
    F('ananas', 'Ananas', 'Fruits', 109, 8, 1, 0.5, 86, 100),
    F('mangue', 'Mangue', 'Fruits', 168, 14, 1, 0.8, 83, 100),
    F('litchi', 'Litchi', 'Fruits', 171, 31, 1, 0.8, 82, 80),
    F('papaye', 'Papaye', 'Fruits', 182, 10, 8, 0.5, 88, 100),
    F('abricot', 'Abricot frais', 'Fruits', 259, 23, 1, 1.4, 86, 100),
    F('abricot_sec', 'Abricots secs', 'Fruits', 1160, 71, 10, 3.4, 31, 30, { tip: 'Les fruits secs sont extrêmement riches en potassium : à éviter.' }),
    F('avocat', 'Avocat', 'Fruits', 485, 52, 7, 2, 73, 70, { tip: 'Très riche en potassium.' }),
    F('myrtilles', 'Myrtilles', 'Fruits', 77, 12, 1, 0.7, 84, 100, { tip: 'Bon choix : pauvre en potassium.' }),
    F('compote', 'Compote de pommes', 'Fruits', 90, 8, 2, 0.2, 85, 100, { tip: 'Fruit cuit au sirop : pauvre en potassium.' }),
    F('coco', 'Noix de coco (chair)', 'Fruits', 356, 113, 20, 3.3, 47, 30),
    F('carambole', 'Carambole', 'Fruits', 133, 12, 2, 1, 91, 100, { danger: true, tip: 'DANGER : la carambole est toxique pour le système nerveux en cas d\'insuffisance rénale (hoquet, confusion, convulsions). À ne jamais consommer.' }),
    // Légumes
    F('pdt', 'Pomme de terre cuite à l\'eau', 'Légumes & féculents', 328, 40, 5, 1.9, 79, 200, { tip: 'Épluchez, coupez en petits dés, faites tremper plusieurs heures puis cuisez dans un grand volume d\'eau que vous jetez : jusqu\'à la moitié du potassium en moins.' }),
    F('pdt_dc', 'Pomme de terre (trempage + double cuisson)', 'Légumes & féculents', 160, 35, 5, 1.8, 80, 200, { tip: 'La bonne méthode pour profiter des pommes de terre.' }),
    F('frites', 'Frites', 'Légumes & féculents', 580, 110, 180, 3.4, 40, 150, { tip: 'Cuisson sans eau : tout le potassium reste. À limiter.' }),
    F('chips', 'Chips', 'Divers', 1200, 150, 500, 6, 2, 30, { tip: 'Très riches en potassium et en sel.' }),
    F('patate_douce', 'Patate douce cuite', 'Légumes & féculents', 230, 32, 27, 1.4, 80, 150),
    F('manioc', 'Manioc cuit', 'Légumes & féculents', 270, 27, 14, 1.4, 60, 150, { tip: 'Bouillir le manioc et jeter l\'eau de cuisson réduit le potassium.' }),
    F('carottes', 'Carottes cuites', 'Légumes & féculents', 235, 30, 58, 0.8, 90, 150),
    F('haricots_verts', 'Haricots verts cuits', 'Légumes & féculents', 146, 29, 1, 1.9, 89, 150, { tip: 'Bon choix.' }),
    F('courgette', 'Courgette cuite', 'Légumes & féculents', 190, 38, 3, 1.1, 94, 150),
    F('tomate', 'Tomate crue', 'Légumes & féculents', 237, 24, 5, 0.9, 94, 100),
    F('concentre_tomate', 'Concentré de tomate', 'Légumes & féculents', 1000, 80, 60, 4.3, 74, 15, { tip: 'Très concentré en potassium.' }),
    F('epinards', 'Épinards cuits', 'Légumes & féculents', 466, 56, 70, 3, 91, 150, { tip: 'Très riches en potassium.' }),
    F('brocoli', 'Brocoli cuit', 'Légumes & féculents', 293, 67, 41, 2.4, 89, 150),
    F('chou_fleur', 'Chou-fleur cuit', 'Légumes & féculents', 142, 32, 15, 1.8, 93, 150, { tip: 'Bon choix.' }),
    F('salade', 'Salade verte', 'Légumes & féculents', 190, 30, 10, 1.3, 95, 50),
    F('concombre', 'Concombre', 'Légumes & féculents', 147, 24, 2, 0.7, 95, 100),
    F('champignons', 'Champignons cuits', 'Légumes & féculents', 300, 90, 5, 2.2, 90, 100),
    F('poivron', 'Poivron', 'Légumes & féculents', 175, 20, 4, 0.9, 93, 100),
    F('petits_pois', 'Petits pois cuits', 'Légumes & féculents', 270, 115, 3, 5, 78, 150),
    F('mais', 'Maïs doux en conserve', 'Légumes & féculents', 218, 77, 200, 3, 77, 100),
    F('riz', 'Riz blanc cuit', 'Légumes & féculents', 35, 43, 1, 2.7, 68, 180, { tip: 'Excellent choix : pauvre en potassium et en phosphore.' }),
    F('riz_complet', 'Riz complet cuit', 'Légumes & féculents', 79, 140, 4, 2.6, 70, 180, { tip: 'Les céréales complètes sont plus riches en phosphore.' }),
    F('pates', 'Pâtes cuites', 'Légumes & féculents', 44, 58, 1, 5, 62, 200, { tip: 'Bon choix.' }),
    F('semoule', 'Semoule cuite', 'Légumes & féculents', 60, 50, 5, 3.8, 72, 180),
    F('pain', 'Pain blanc (baguette)', 'Légumes & féculents', 130, 110, 600, 8, 35, 50, { tip: 'Le pain est une source de sel importante : préférez le pain sans sel.' }),
    F('pain_ss', 'Pain sans sel', 'Légumes & féculents', 130, 110, 10, 8, 35, 50, { tip: 'Bon choix pour limiter le sel.' }),
    F('pain_complet', 'Pain complet', 'Légumes & féculents', 250, 210, 500, 9, 38, 50),
    F('biscottes', 'Biscottes', 'Légumes & féculents', 160, 120, 450, 11, 5, 20),
    F('cereales', 'Céréales du petit-déjeuner', 'Légumes & féculents', 100, 60, 700, 7, 4, 30),
    F('lentilles', 'Lentilles cuites', 'Légumes & féculents', 369, 180, 2, 9, 70, 150, { tip: 'Les légumineuses sont riches en potassium et en phosphore : petites portions, après trempage.' }),
    F('haricots_rouges', 'Haricots rouges cuits', 'Légumes & féculents', 405, 140, 2, 8.7, 67, 150),
    F('pois_chiches', 'Pois chiches cuits', 'Légumes & féculents', 291, 168, 24, 8.9, 60, 150),
    // Protéines
    F('poulet', 'Poulet cuit', 'Viandes, poissons, œufs', 330, 230, 70, 29, 65, 120, { tip: 'Les protéines sont nécessaires en dialyse : une portion à chaque repas principal.' }),
    F('boeuf', 'Bœuf cuit', 'Viandes, poissons, œufs', 340, 210, 60, 27, 60, 120),
    F('porc', 'Porc cuit', 'Viandes, poissons, œufs', 360, 230, 60, 27, 60, 120),
    F('jambon', 'Jambon blanc', 'Viandes, poissons, œufs', 290, 230, 800, 20, 72, 50, { tip: 'Les charcuteries sont salées et contiennent souvent des phosphates ajoutés.' }),
    F('saucisson', 'Saucisson sec', 'Viandes, poissons, œufs', 400, 200, 1800, 26, 30, 30, { tip: 'Très salé.' }),
    F('poisson', 'Poisson blanc cuit', 'Viandes, poissons, œufs', 380, 210, 90, 22, 75, 120),
    F('saumon', 'Saumon cuit', 'Viandes, poissons, œufs', 360, 250, 60, 22, 65, 120),
    F('thon', 'Thon en conserve', 'Viandes, poissons, œufs', 230, 200, 350, 25, 65, 80),
    F('crevettes', 'Crevettes', 'Viandes, poissons, œufs', 170, 200, 400, 24, 75, 80),
    F('oeuf', 'Œuf', 'Viandes, poissons, œufs', 130, 190, 140, 12.5, 76, 55, { tip: 'Le blanc d\'œuf apporte des protéines avec très peu de phosphore.' }),
    // Laitiers
    F('lait', 'Lait demi-écrémé', 'Produits laitiers', 160, 90, 45, 3.3, 89, 200, { liquid: true }),
    F('yaourt', 'Yaourt nature', 'Produits laitiers', 170, 110, 50, 4, 87, 125, { liquid: true, tip: 'Un seul laitage par jour est souvent conseillé (phosphore).' }),
    F('fromage_blanc', 'Fromage blanc', 'Produits laitiers', 140, 120, 40, 7, 82, 100),
    F('emmental', 'Emmental / comté', 'Produits laitiers', 100, 600, 200, 28, 36, 30, { tip: 'Les fromages à pâte dure sont très riches en phosphore.' }),
    F('camembert', 'Camembert', 'Produits laitiers', 120, 350, 800, 20, 51, 30, { tip: 'Les fromages à pâte molle contiennent moins de phosphore mais plus de sel.' }),
    F('fromage_fondu', 'Fromage fondu', 'Produits laitiers', 200, 800, 1000, 10, 55, 20, { tip: 'Contient des sels de phosphate ajoutés (absorbés presque en totalité) : à éviter.' }),
    F('glace', 'Crème glacée', 'Produits laitiers', 200, 100, 80, 3.5, 62, 100, { liquid: true, tip: 'Fond en liquide : à compter dans vos boissons.' }),
    F('beurre', 'Beurre', 'Produits laitiers', 24, 24, 11, 0.7, 16, 10),
    // Boissons
    F('eau', 'Eau', 'Boissons', 0, 0, 1, 0, 100, 150, { liquid: true }),
    F('cafe', 'Café', 'Boissons', 92, 7, 2, 0.1, 99, 150, { liquid: true }),
    F('the', 'Thé', 'Boissons', 20, 1, 3, 0, 100, 200, { liquid: true }),
    F('jus_orange', 'Jus d\'orange', 'Boissons', 190, 17, 1, 0.7, 88, 200, { liquid: true, tip: 'Les jus de fruits concentrent le potassium : à éviter.' }),
    F('cola', 'Soda au cola', 'Boissons', 2, 17, 5, 0, 89, 330, { liquid: true, tip: 'Contient de l\'acide phosphorique (additif E338) : à limiter.' }),
    F('biere', 'Bière', 'Boissons', 35, 15, 4, 0.4, 92, 250, { liquid: true }),
    F('vin', 'Vin rouge', 'Boissons', 120, 23, 4, 0.1, 86, 125, { liquid: true }),
    F('eau_salee', 'Eau gazeuse riche en sodium', 'Boissons', 13, 0, 170, 0, 100, 200, { liquid: true, tip: 'Certaines eaux gazeuses contiennent beaucoup de sel : lisez l\'étiquette.' }),
    F('soupe', 'Soupe de légumes', 'Boissons', 150, 20, 300, 1, 92, 250, { liquid: true, tip: 'Une soupe compte comme une boisson et apporte du potassium.' }),
    F('bouillon', 'Bouillon (cube)', 'Boissons', 50, 10, 400, 0.5, 97, 250, { liquid: true, tip: 'Très salé.' }),
    // Divers
    F('chocolat_noir', 'Chocolat noir', 'Divers', 700, 300, 10, 8, 1, 20, { tip: 'Riche en potassium et en phosphore.' }),
    F('chocolat_lait', 'Chocolat au lait', 'Divers', 400, 230, 80, 7, 1, 20),
    F('amandes', 'Amandes / noix', 'Divers', 730, 480, 1, 21, 4, 20, { tip: 'Les oléagineux sont très riches en potassium et en phosphore.' }),
    F('cacahuetes', 'Cacahuètes salées', 'Divers', 680, 380, 400, 25, 2, 20),
    F('pizza', 'Pizza', 'Divers', 220, 200, 550, 11, 47, 200),
    F('confiture', 'Confiture', 'Divers', 80, 10, 10, 0.4, 35, 20),
    F('miel', 'Miel', 'Divers', 52, 4, 4, 0.3, 17, 15),
    F('sucre', 'Sucre', 'Divers', 2, 0, 1, 0, 0, 5),
    F('huile', 'Huile d\'olive', 'Divers', 1, 0, 2, 0, 0, 10),
    F('moutarde', 'Moutarde', 'Divers', 150, 110, 1250, 7, 75, 10),
    F('sauce_soja', 'Sauce soja', 'Divers', 200, 130, 5500, 8, 70, 10, { tip: 'Extrêmement salée.' }),
    // Cuisine malgache
    F('vary', 'Vary (riz blanc cuit)', 'Cuisine malgache', 35, 43, 1, 2.7, 68, 250, { tip: 'Excellent choix : base du repas, pauvre en potassium et en phosphore.' }),
    F('vary_sosoa', 'Vary sosoa (riz bouilli liquide)', 'Cuisine malgache', 15, 20, 1, 1.2, 85, 250, { liquid: true, tip: 'Le riz sosoa contient beaucoup d\'eau : comptez-le dans vos boissons.' }),
    F('ranonampango', 'Ranon\'ampango', 'Cuisine malgache', 10, 2, 1, 0, 100, 200, { liquid: true, tip: 'Compte entièrement comme boisson : utilisez un petit verre.' }),
    F('romazava', 'Romazava (bouillon zébu et brèdes)', 'Cuisine malgache', 220, 60, 300, 6, 85, 250, { liquid: true, tip: 'Le bouillon apporte de l\'eau et du potassium : mangez la viande et les brèdes, laissez une partie du bouillon.' }),
    F('ravitoto', 'Ravitoto (feuilles de manioc)', 'Cuisine malgache', 400, 70, 30, 4, 75, 150, { tip: 'Très riche en potassium : petite portion, et pas tous les jours.' }),
    F('anamamy', 'Brèdes cuites (anamamy, mafana…)', 'Cuisine malgache', 350, 50, 30, 3, 88, 150, { tip: 'Les brèdes sont riches en potassium : faites-les blanchir dans beaucoup d\'eau, jetez l\'eau, puis cuisinez-les.' }),
    F('henomby', 'Hen\'omby (zébu cuit)', 'Cuisine malgache', 340, 210, 60, 27, 60, 120),
    F('henakisoa', 'Henakisoa (porc cuit)', 'Cuisine malgache', 360, 230, 60, 27, 60, 120),
    F('akoho', 'Akoho (poulet cuit)', 'Cuisine malgache', 330, 230, 70, 29, 65, 120),
    F('kitoza', 'Kitoza (viande séchée fumée)', 'Cuisine malgache', 400, 250, 1200, 35, 40, 50, { tip: 'Très salée : à éviter ou à dessaler longuement.' }),
    F('fiasy_maina', 'Poisson séché salé', 'Cuisine malgache', 500, 400, 2000, 50, 20, 40, { tip: 'Extrêmement salé : donne très soif. À éviter.' }),
    F('fiazaza', 'Tilapia / poisson frais cuit', 'Cuisine malgache', 380, 200, 60, 26, 70, 120),
    F('atody', 'Atody (œuf)', 'Cuisine malgache', 130, 190, 140, 12.5, 76, 55),
    F('tsaramaso', 'Tsaramaso (haricots secs cuits)', 'Cuisine malgache', 405, 140, 2, 8.7, 67, 150, { tip: 'Riches en potassium et en phosphore : trempage, puis cuisson dans beaucoup d\'eau.' }),
    F('voanjobory', 'Voanjobory (pois de terre cuits)', 'Cuisine malgache', 400, 180, 5, 9, 65, 150, { tip: 'Riches en potassium et en phosphore : petite portion.' }),
    F('voanjo', 'Voanjo (arachides grillées)', 'Cuisine malgache', 680, 380, 5, 25, 2, 20, { tip: 'Très riches en potassium et en phosphore.' }),
    F('mangahazo', 'Mangahazo (manioc bouilli)', 'Cuisine malgache', 270, 27, 14, 1.4, 60, 150, { tip: 'Épluchez, coupez en morceaux, faites bouillir et jetez l\'eau de cuisson.' }),
    F('vomanga', 'Vomanga (patate douce bouillie)', 'Cuisine malgache', 230, 32, 27, 1.4, 80, 150),
    F('saonjo', 'Saonjo (taro cuit)', 'Cuisine malgache', 484, 76, 11, 0.5, 64, 150, { tip: 'Très riche en potassium.' }),
    F('katsaka', 'Katsaka (maïs bouilli)', 'Cuisine malgache', 270, 90, 1, 3.4, 70, 150),
    F('mofo_gasy', 'Mofo gasy', 'Cuisine malgache', 50, 60, 50, 3, 45, 60, { tip: 'Bon choix au petit-déjeuner (sans sel ajouté).' }),
    F('mofo_menakely', 'Mofo menakely / beignets', 'Cuisine malgache', 80, 70, 150, 4, 30, 60),
    F('koba', 'Koba ravina', 'Cuisine malgache', 300, 120, 20, 5, 40, 80, { tip: 'Contient banane et arachides : riche en potassium et en phosphore.' }),
    F('lasary', 'Lasary / achards', 'Cuisine malgache', 200, 30, 900, 1, 80, 30, { tip: 'Très salés : une petite cuillère seulement.' }),
    F('sakay', 'Sakay (pâte de piment salée)', 'Cuisine malgache', 300, 40, 1500, 2, 70, 5),
    F('voanio', 'Ranom-boanio (eau de coco)', 'Cuisine malgache', 250, 20, 105, 0.7, 95, 250, { liquid: true, tip: 'DANGER : l\'eau de coco est très riche en potassium (environ 600 mg par verre). À éviter.' }),
    F('fanazava', 'Fruit de la passion (grenadelle)', 'Fruits', 348, 68, 28, 2.2, 73, 50, { tip: 'Riche en potassium.' }),
    F('ampalibe', 'Ampalibe (fruit du jacquier)', 'Fruits', 448, 21, 2, 1.7, 73, 100, { tip: 'Très riche en potassium.' }),
    F('goavy', 'Goavy (goyave)', 'Fruits', 417, 40, 2, 2.6, 81, 100, { tip: 'Riche en potassium.' }),
    F('madiro', 'Madiro (tamarin)', 'Fruits', 628, 113, 28, 2.8, 31, 30, { tip: 'Très riche en potassium.' }),
    F('fary', 'Fary (canne à sucre)', 'Fruits', 150, 10, 10, 0.3, 75, 100, { liquid: true, tip: 'Le jus de canne compte comme boisson.' }),
    F('akondro_masaka', 'Akondro (banane plantain cuite)', 'Fruits', 465, 28, 4, 0.8, 67, 120, { tip: 'Très riche en potassium.' }),
    F('corossol', 'Corossol', 'Fruits', 278, 27, 14, 1, 81, 100)
  ];

  const labs = [
    { key: 'k', name: 'Potassium (kaliémie)', unit: 'mmol/L', min: 3.5, max: 5.5, info: 'Un potassium trop élevé peut provoquer des troubles graves du rythme cardiaque. Il dépend surtout de l\'alimentation et de la régularité des séances.' },
    { key: 'p', name: 'Phosphore', unit: 'mmol/L', min: 1.13, max: 1.78, info: 'Un excès de phosphore fragilise les os et calcifie les vaisseaux. Il se contrôle par l\'alimentation et les chélateurs pris pendant les repas.' },
    { key: 'ca', name: 'Calcium', unit: 'mmol/L', min: 2.1, max: 2.5, info: 'Équilibré avec le phosphore et la PTH pour protéger les os et les vaisseaux.' },
    { key: 'pth', name: 'Parathormone (PTH)', unit: 'pg/mL', min: 130, max: 585, info: 'Cible habituelle : 2 à 9 fois la normale du laboratoire. Une PTH trop haute retire du calcium aux os.' },
    { key: 'hb', name: 'Hémoglobine', unit: 'g/dL', min: 10, max: 12, info: 'Reflète l\'anémie, fréquente en dialyse. Elle est corrigée par l\'EPO et le fer.' },
    { key: 'ferritine', name: 'Ferritine', unit: 'µg/L', min: 200, max: 500, info: 'Les réserves en fer, nécessaires pour que l\'EPO soit efficace.' },
    { key: 'alb', name: 'Albumine', unit: 'g/L', min: 35, max: 50, info: 'Le reflet de l\'état nutritionnel. Une albumine basse signale souvent un manque de protéines.' },
    { key: 'ktv', name: 'Kt/V (efficacité de la dialyse)', unit: '', min: 1.2, max: null, info: 'Mesure l\'épuration obtenue pendant une séance. Plus il est haut, meilleure est la dialyse.' },
    { key: 'bic', name: 'Bicarbonates', unit: 'mmol/L', min: 22, max: 26, info: 'Mesure l\'acidité du sang. Trop bas, il fatigue les muscles et les os.' },
    { key: 'na', name: 'Sodium (natrémie)', unit: 'mmol/L', min: 135, max: 145, info: 'Équilibre entre l\'eau et le sel dans le sang.' },
    { key: 'crp', name: 'CRP (inflammation)', unit: 'mg/L', min: null, max: 5, info: 'Augmente en cas d\'infection ou d\'inflammation.' },
    { key: 'hba1c', name: 'HbA1c (si diabète)', unit: '%', min: null, max: 8, info: 'Moyenne de la glycémie sur 3 mois. La cible est fixée avec votre médecin.' },
    { key: 'uree', name: 'Urée (avant séance)', unit: 'mmol/L', min: null, max: null, info: 'Un déchet éliminé par la dialyse. À interpréter par l\'équipe.' },
    { key: 'creat', name: 'Créatinine', unit: 'µmol/L', min: null, max: null, info: 'Un déchet musculaire. En dialyse, sa valeur seule n\'a pas de cible.' }
  ];

  const medCategories = [
    'Chélateur du phosphore', 'Chélateur du potassium', 'Antihypertenseur', 'EPO (anémie)', 'Fer',
    'Vitamine D', 'Calcimimétique', 'Diurétique', 'Diabète', 'Anticoagulant / antiagrégant', 'Vitamines', 'Autre'
  ];

  const symptoms = ['Crampes', 'Essoufflement', 'Jambes gonflées', 'Démangeaisons', 'Jambes sans repos', 'Nausées',
    'Maux de tête', 'Vertiges', 'Palpitations', 'Faiblesse musculaire', 'Constipation', 'Douleurs', 'Insomnie', 'Soif intense'];

  const sessionIncidents = ['Crampes', 'Hypotension / malaise', 'Nausées / vomissements', 'Maux de tête',
    'Démangeaisons', 'Saignement prolongé au point de ponction', 'Douleur au bras', 'Fatigue intense après la séance', 'Frissons / fièvre',
    'Cathéter : débit insuffisant', 'Cathéter : frissons au branchement', 'Séance raccourcie / annulée'];

  const emergencySigns = [
    { lvl: 'danger', t: 'Essoufflement important, impossible de rester allongé, toux mousseuse', a: 'Surcharge en eau (œdème du poumon) : appelez les urgences ou faites-vous conduire à l\'hôpital immédiatement.' },
    { lvl: 'danger', t: 'Faiblesse des muscles, fourmillements, palpitations, pouls irrégulier ou lent', a: 'Possible excès de potassium : appelez les urgences ou faites-vous conduire à l\'hôpital immédiatement.' },
    { lvl: 'danger', t: 'Douleur dans la poitrine, malaise, confusion, perte de connaissance', a: 'Appelez les urgences ou faites-vous conduire à l\'hôpital immédiatement.' },
    { lvl: 'danger', t: 'Saignement de la fistule qui ne s\'arrête pas', a: 'Comprimez fermement avec une compresse pendant 10 à 15 minutes sans relâcher. Si le saignement continue : allez aux urgences.' },
    { lvl: 'warn', t: 'Plus de frémissement (« thrill ») dans la fistule', a: 'Appelez votre centre de dialyse immédiatement, même la nuit : une fistule bouchée peut souvent être sauvée si elle est prise en charge dans les heures qui suivent.' },
    { lvl: 'danger', t: 'Cathéter : fièvre (38 °C ou plus) ou frissons', a: 'Risque d\'infection grave du sang : appelez votre centre immédiatement ou allez aux urgences de l\'hôpital, même la nuit. Ne prenez pas d\'antibiotique de vous-même.' },
    { lvl: 'danger', t: 'Cathéter arraché, sorti ou qui saigne', a: 'Allongez-vous, appuyez fermement avec une compresse propre sur l\'endroit qui saigne, sans relâcher, et faites-vous conduire à l\'hôpital.' },
    { lvl: 'warn', t: 'Cathéter : pansement mouillé, décollé ou sale', a: 'Ne le refaites pas vous-même : couvrez-le d\'une compresse propre et faites-le refaire au centre dès que possible, le jour même.' },
    { lvl: 'warn', t: 'Gonflement du bras, du cou ou du visage du côté du cathéter', a: 'Possible caillot dans la veine : contactez votre centre dans la journée.' },
    { lvl: 'warn', t: 'Dialyse péritonéale : liquide trouble ou douleur du ventre', a: 'Possible péritonite : gardez la poche et appelez votre centre sans attendre.' },
    { lvl: 'warn', t: 'Fistule rouge, chaude, douloureuse, gonflée ou qui suinte', a: 'Contactez votre centre dans la journée.' }
  ];

  const learn = [
    { icon: '💧', t: 'L\'eau et la soif', b: '<p>Sans reins, l\'eau bue reste dans le corps jusqu\'à la séance suivante. Trop d\'eau fatigue le cœur, fait monter la tension, gonfle les jambes et peut noyer les poumons.</p><ul><li>Repère courant : <b>500 ml + vos urines sur 24 h</b>. Votre néphrologue fixe votre limite.</li><li>Tout ce qui est liquide à température ambiante compte : soupe, lait, yaourt, glace, sauces, gélatine.</li><li>La soif vient surtout du <b>sel</b> : moins de sel, moins de soif.</li><li>Contre la soif : glaçons (un glaçon ≈ 15 ml), petits verres, bonbons acidulés ou chewing-gum sans sucre, rondelle de citron congelée, brumisateur, se rincer la bouche sans avaler.</li><li>Répartissez vos boissons sur la journée et gardez-en pour vos médicaments.</li></ul>' },
    { icon: '🍌', t: 'Le potassium', b: '<p>Le potassium s\'accumule entre les séances. En excès, il peut <b>arrêter le cœur</b>, souvent sans prévenir.</p><ul><li>Très riches : fruits secs, oléagineux, banane, avocat, chocolat, légumes secs, pomme de terre non trempée, frites, chips, jus de fruits, soupes.</li><li><b>Trempage et double cuisson</b> : épluchez, coupez petit, faites tremper, cuisez dans beaucoup d\'eau, jetez l\'eau. Jusqu\'à la moitié du potassium en moins.</li><li>Le long week-end sans dialyse (3 jours) est la période la plus à risque.</li><li>Les <b>sels de régime</b> ou « sels allégés » contiennent du chlorure de potassium : <b>interdits</b>.</li></ul>' },
    { icon: '🧀', t: 'Le phosphore', b: '<p>Le phosphore en excès fragilise les os, fait gratter la peau et calcifie les artères.</p><ul><li>Riches : fromages à pâte dure, fromages fondus, laitages, abats, charcuteries, oléagineux, chocolat, céréales complètes, sodas au cola.</li><li>Les <b>phosphates ajoutés</b> (E338 à E341, E450 à E452) sont absorbés presque en totalité : lisez les étiquettes.</li><li>Le <b>chélateur</b> doit être pris <b>pendant le repas</b>, sinon il est inefficace.</li></ul>' },
    { icon: '🧂', t: 'Le sel', b: '<p>Le sel donne soif et fait monter la tension. Objectif fréquent : <b>5 à 6 g de sel par jour</b> (environ 2 000 à 2 300 mg de sodium).</p><ul><li>Pas de salière à table, cuisine aux herbes, épices, ail, oignon, citron, vinaigre.</li><li>Les plus salés : pain, charcuterie, fromage, plats préparés, bouillons, sauces (soja), chips, conserves.</li></ul>' },
    { icon: '🥩', t: 'Les protéines', b: '<p>Chaque séance fait perdre des protéines : les besoins sont <b>plus élevés</b> en dialyse (environ 1,1 à 1,2 g par kg et par jour).</p><ul><li>Une portion de viande, poisson ou œuf à chaque repas principal.</li><li>Le blanc d\'œuf est une protéine de qualité, presque sans phosphore.</li><li>Une perte d\'appétit ou de poids doit être signalée : des compléments existent.</li></ul>' },
    { icon: '💪', t: 'Protéger sa fistule', b: '<ul><li>Vérifiez le <b>frémissement</b> chaque jour, en posant les doigts dessus.</li><li>Sur le bras de la fistule : <b>pas de prise de tension, pas de prise de sang, pas de perfusion</b>.</li><li>Pas de montre, bracelet ou manche serrés ; ne dormez pas sur ce bras ; ne portez pas de charges lourdes.</li><li>Lavez le bras à l\'eau et au savon avant chaque séance.</li><li>Après la séance, retirez le pansement compressif après le temps indiqué par l\'équipe.</li><li>Une rougeur, une chaleur, une douleur ou un écoulement doivent être signalés.</li></ul>' },
    { icon: '🩹', t: 'Vivre avec un cathéter', b: '<p>Le cathéter est un tuyau placé dans une grosse veine (cou, thorax ou aine). Il permet la dialyse en attendant que la fistule soit prête, ou quand une fistule n\'est pas possible. C\'est l\'abord qui s\'infecte le plus : <b>l\'hygiène est vitale</b>.</p><ul><li><b>Le pansement doit rester sec, propre et bien collé</b>. Pas de bain, pas de rivière, pas de mer ni de piscine. Lavez-vous au gant en protégeant le pansement.</li><li>Ne touchez jamais les bouchons, ne les ouvrez jamais. Le cathéter ne sert <b>qu\'à la dialyse</b> : jamais de perfusion ni de prise de sang dessus, sauf par l\'équipe de dialyse.</li><li>Prenez votre température chaque jour, et à chaque frisson. <b>38 °C ou plus = appel immédiat du centre.</b></li><li>Pas de ciseaux, d\'objet pointu ni de vêtement qui frotte près du cathéter ; habillez-vous doucement.</li><li>Cathéter au cou : pas de collier ni de bandoulière de ce côté. Cathéter à l\'aine (fémoral) : évitez de plier fortement la hanche et de rester longtemps assis par terre ; toilette intime soigneuse, d\'avant en arrière.</li><li>Gardez toujours sur vous une compresse propre : si le cathéter saigne ou sort, appuyez fort et allez à l\'hôpital.</li><li>Lavez-vous les mains avant de toucher la zone, et demandez aux proches de faire de même.</li><li>Un cathéter est en principe <b>provisoire</b> : demandez à votre néphrologue quand une fistule pourra être créée.</li></ul>' },
    { icon: '🌱', t: 'Faire mûrir sa fistule', b: '<p>Une fistule neuve n\'est utilisable qu\'après plusieurs semaines (souvent 6 à 8, parfois plus). Pendant ce temps, la dialyse se fait souvent par cathéter.</p><ul><li>Vérifiez chaque jour le frémissement : il doit être présent dès les premiers jours.</li><li>Faites les exercices conseillés par le chirurgien, par exemple serrer une balle souple ou une petite serviette roulée plusieurs fois par jour.</li><li>Protégez déjà ce bras : ni tension, ni prise de sang, ni montre serrée.</li><li>Gardez les rendez-vous de contrôle de la fistule : ils décident quand retirer le cathéter.</li></ul>' },
    { icon: '🌿', t: 'Tambavy, plantes et remèdes', b: '<p>Les tisanes et remèdes traditionnels (tambavy), même naturels, peuvent contenir beaucoup de <b>potassium</b> ou des substances toxiques pour les reins et le cœur. Ils peuvent aussi abîmer le rein qui fonctionne encore.</p><ul><li>Ne prenez <b>aucun</b> tambavy, plante, complément ni médicament de la rue sans en parler à votre néphrologue.</li><li>Un tambavy est aussi une <b>boisson</b> : il compte dans votre limite d\'eau.</li><li>La dialyse ne peut pas être remplacée par un remède : ne sautez jamais de séance.</li></ul>' },
    { icon: '💰', t: 'Le coût de la dialyse et les séances manquées', b: '<p>La dialyse coûte cher, et certains patients ne peuvent payer que 2 séances par semaine au lieu de 3.</p><ul><li>Avec moins de séances, l\'eau, le sel et le potassium s\'accumulent davantage : <b>les restrictions doivent être encore plus strictes</b>, surtout avant la plus longue période sans dialyse.</li><li>Parlez franchement de vos difficultés financières à l\'équipe et à l\'assistante sociale de l\'hôpital : des aides, des tarifs sociaux ou un étalement des paiements existent parfois.</li><li>Notez vos dépenses dans la rubrique <b>Dépenses</b> pour prévoir le budget du mois avec votre famille.</li><li>Ne réduisez jamais vos séances sans en parler au néphrologue.</li></ul>' },
    { icon: '❄️', t: 'Conserver ses médicaments (EPO, coupures d\'électricité)', b: '<ul><li>L\'EPO (érythropoïétine) se garde <b>au réfrigérateur, entre 2 et 8 °C</b>, jamais au congélateur.</li><li>En cas de délestage ou de trajet, utilisez une glacière ou un sac isotherme avec un pain de glace enveloppé, sans contact direct avec la seringue.</li><li>Gardez les comprimés au sec, à l\'abri de la chaleur et de l\'humidité.</li><li>Prévoyez une petite réserve : en cas de rupture dans votre pharmacie, demandez à l\'équipe une alternative.</li></ul>' },
    { icon: '💊', t: 'Médicaments et automédication', b: '<ul><li><b>Pas d\'anti-inflammatoires</b> (ibuprofène, kétoprofène…) sans avis médical : ils détruisent le rein qui fonctionne encore.</li><li>Le paracétamol est en général autorisé, à dose adaptée.</li><li>Prudence avec la phytothérapie et les compléments alimentaires : certains contiennent du potassium ou sont toxiques pour les reins.</li><li>Les laxatifs au phosphate et au magnésium sont à éviter.</li><li>Prévenez chaque soignant (dentiste, pharmacien…) que vous êtes dialysé.</li></ul>' },
    { icon: '🫃', t: 'Dialyse péritonéale', b: '<ul><li>Lavage des mains et masque à chaque échange ; environnement propre, fenêtres fermées.</li><li>Vérifiez l\'aspect du liquide drainé : <b>un liquide trouble est une urgence</b> (péritonite). Gardez la poche et appelez le centre.</li><li>Soin quotidien de l\'orifice de sortie : il ne doit être ni rouge, ni douloureux, ni suintant.</li><li>Notez le poids, la tension et l\'ultrafiltration chaque jour.</li></ul>' },
    { icon: '❤️', t: 'La greffe rénale', b: '<p>La greffe est souvent le meilleur traitement quand elle est possible. Le bilan pré-greffe comprend plusieurs examens (cœur, vaisseaux, dents, infections).</p><ul><li>Parlez-en à votre néphrologue, y compris de la <b>greffe à partir d\'un donneur vivant</b> (un proche).</li><li>Une fois inscrit, restez joignable en permanence et prévenez de tout changement de santé.</li></ul>' },
    { icon: '😴', t: 'Fatigue, sommeil et moral', b: '<ul><li>La fatigue après la séance est fréquente : prévoyez du repos.</li><li>Une activité physique douce (marche, vélo d\'appartement, exercices pendant la séance si le centre le propose) améliore l\'énergie et le moral.</li><li>Les démangeaisons et les jambes sans repos peuvent être soignées : parlez-en.</li><li>La tristesse, l\'anxiété ou la perte d\'envie sont fréquentes et se soignent. Psychologues et assistantes sociales sont là pour vous.</li></ul>' },
    { icon: '💉', t: 'Vaccinations', b: '<p>En dialyse, les infections sont plus fréquentes et plus graves. Vérifiez avec l\'équipe : <b>hépatite B</b> (avec un contrôle des anticorps), grippe chaque année, pneumocoque, COVID-19.</p>' },
    { icon: '🎉', t: 'Fêtes et restaurant', b: '<ul><li>Anticipez : allégez les repas d\'avant et d\'après.</li><li>Choisissez des plats grillés, du riz ou des pâtes ; évitez les sauces, la charcuterie et le fromage.</li><li>Prenez votre chélateur avec vous.</li><li>Gardez la boisson dans un petit verre et buvez lentement.</li></ul>' }
  ];

  const travelChecklist = [
    'Choisir la destination et vérifier qu\'un centre de dialyse existe à proximité',
    'Contacter le centre de vacances 2 à 3 mois à l\'avance (la place n\'est pas garantie)',
    'Demander à mon centre le dossier de transfert (ordonnance de dialyse, protocole)',
    'Sérologies récentes (hépatites B et C, VIH), souvent de moins de 3 mois',
    'Derniers comptes rendus de séance et dernier bilan sanguin',
    'Ordonnances en cours + traitement en quantité suffisante (et un peu plus)',
    'Carte d\'assurance maladie / prise en charge (ou accord préalable pour l\'étranger)',
    'Carte médicale (dans cette application) + lettre du néphrologue',
    'Prévoir le transport aller-retour vers le centre de vacances',
    'Dialyse péritonéale : organiser la livraison du matériel sur place',
    'Pendant le voyage : attention à la chaleur, qui augmente la soif'
  ];

  const adminChecklist = [
    'Prise en charge à 100 % au titre de l\'affection de longue durée (ALD), demandée par le médecin',
    'Prescription médicale de transport pour les séances (VSL, taxi conventionné, véhicule personnel)',
    'Rencontrer l\'assistante sociale du centre de dialyse',
    'Dossier MDPH (carte mobilité inclusion, allocation selon la situation)',
    'Médecine du travail : aménagement du poste ou des horaires',
    'Bilan pré-greffe et inscription sur la liste nationale d\'attente si possible',
    'Désigner une personne de confiance',
    'Mettre à jour la carte vitale / l\'assurance complémentaire'
  ];

  const associations = [
    { n: 'France Rein', d: 'Fédération d\'associations de patients insuffisants rénaux : écoute, information, entraide.' },
    { n: 'Renaloo', d: 'Association de patients : informations sur la dialyse, la greffe et les droits.' },
    { n: 'Assistante sociale et psychologue du centre', d: 'Des professionnels disponibles dans la plupart des centres de dialyse.' }
  ];

  // Contenus propres à chaque pays
  const regions = {
    MG: {
      name: 'Madagascar', currency: 'Ar', emergencyLabel: 'Urgences / ambulance', euLabel: 'Police / secours', emergencyNumber: '', euNumber: '',
      numbersHint: 'Les numéros d\'urgence varient selon la ville à Madagascar. Notez celui des urgences de l\'hôpital le plus proche, d\'une ambulance et de votre centre de dialyse, puis vérifiez-les auprès de l\'équipe.',
      adminChecklist: [
        'Rencontrer l\'assistante sociale de l\'hôpital : aides possibles, tarifs sociaux, fonds d\'équité pour les plus démunis',
        'Salarié(e) : vérifier ce que prennent en charge l\'organisme de santé de l\'entreprise ou l\'assurance de l\'employeur',
        'Vérifier une mutuelle ou une assurance santé privée',
        'Demander un certificat médical pour l\'employeur (horaires, jours de séance)',
        'Garder tous les reçus (séances, médicaments, analyses) : rubrique Dépenses',
        'Prévoir le budget et le moyen de transport aller-retour pour chaque séance',
        'Organiser un relais familial pour accompagner les jours de séance',
        'Constituer un dossier : CIN, comptes rendus, derniers bilans, ordonnances',
        'Prévoir une réserve de médicaments en cas de rupture en pharmacie',
        'Parler de la greffe avec le néphrologue (donneur dans la famille, possibilités à l\'étranger)'
      ],
      travelChecklist: [
        'Prévenir mon néphrologue et mon centre de mon projet de déplacement',
        'Vérifier qu\'un centre de dialyse existe dans la ville de destination et réserver les séances à l\'avance',
        'Demander à mon centre une lettre de liaison (protocole de dialyse, poids sec, abord)',
        'Sérologies récentes (hépatites B et C, VIH) : souvent exigées par le centre d\'accueil',
        'Derniers bilans sanguins et comptes rendus de séance',
        'Médicaments en quantité suffisante + ordonnances',
        'Prévoir le budget des séances sur place (le tarif peut être différent)',
        'Long trajet en voiture ou en taxi-brousse : collation pauvre en potassium, petite bouteille mesurée, médicaments dans le sac à main',
        'Cathéter : compresses propres, pansement protégé de la poussière et de la sueur',
        'À l\'étranger (Maurice, La Réunion, France…) : passeport, visa, assurance, réservation des séances plusieurs mois à l\'avance',
        'Garder la carte médicale de l\'application accessible'
      ],
      associations: [
        { n: 'Assistante sociale de l\'hôpital', d: 'Pour les aides financières, les tarifs sociaux et l\'orientation.' },
        { n: 'Psychologue ou médecin du centre', d: 'Pour parler de la fatigue, de la tristesse ou de l\'inquiétude.' },
        { n: 'Association de patients dialysés', d: 'Demandez à votre centre s\'il en existe une dans votre ville : l\'entraide entre patients aide beaucoup.' },
        { n: 'Famille, fokontany, communauté religieuse', d: 'Le soutien de l\'entourage (transport, repas, budget) compte beaucoup.' }
      ]
    },
    FR: {
      name: 'France', currency: '€', emergencyLabel: 'SAMU', euLabel: 'Urgences (112)', emergencyNumber: '15', euNumber: '112', numbersHint: '',
      adminChecklist, travelChecklist, associations
    },
    XX: {
      name: 'Autre pays', currency: '', emergencyLabel: 'Urgences médicales', euLabel: 'Secours', emergencyNumber: '', euNumber: '',
      numbersHint: 'Notez les numéros d\'urgence de votre pays et celui de votre centre de dialyse.', adminChecklist: adminChecklist.slice(2, 4).concat(['Rencontrer l\'assistante sociale du centre', 'Parler de la greffe avec le néphrologue']), travelChecklist, associations: associations.slice(2)
    }
  };

  const expenseCats = ['Séance de dialyse', 'Médicaments', 'EPO / injections', 'Analyses', 'Transport', 'Consultation', 'Matériel / pansements', 'Hospitalisation', 'Autre'];

  return { regions, expenseCats, foods, labs, medCategories, symptoms, sessionIncidents, emergencySigns, learn, travelChecklist, adminChecklist, associations };
})();
