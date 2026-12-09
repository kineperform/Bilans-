// Modèles de bilan KinéPerform : cheville, genou, hanche (fiches « première intention » du cabinet).
// Chaque modèle = une liste de sections ; chaque champ a une clé stable (k) utilisée pour l'enregistrement.
(function(){
const sp=s=>s.split('|');
const T=(k,l,x)=>({kind:'t',k,l,...x});
const N=(k,l,x)=>({kind:'n',k,l,...x});
const D=(k,l,x)=>({kind:'d',k,l,...x});
const S=(k,l,o,x)=>({kind:'s',k,l,o:sp(o),...x});
const A=(k,l)=>({kind:'ta',k,l});
const CB=(k,l)=>({kind:'cb',k,l});
const K=l=>({kind:'kick',l});
const NOTE=l=>({kind:'note',l});
const C=(k,l,fn)=>({kind:'c',k,l,fn});
const V=(k,fn)=>({kind:'verdict',k,fn});
const P=(k,l,u,mode,x)=>({kind:'pair',k,l,u,mode,...x});
const Q=(n,nom,geste,chip,crits)=>({kind:'test',n,nom,geste,chip,crits:crits.map(([l,o])=>[l,sp(o)])});

const num=x=>{if(x===undefined||x===null||x==='')return null;const n=parseFloat(String(x).replace(',','.'));return isNaN(n)?null:n};
const fr=(n,d=1)=>n.toLocaleString('fr-FR',{minimumFractionDigits:d,maximumFractionDigits:d});
const ON='Non|Oui';

// ---- calculs communs ----
const delai=k=>(v,b)=>{
  if(!v[k])return['—'];const ref=b.date?new Date(b.date):new Date();const j=Math.round((ref-new Date(v[k]))/864e5);
  if(isNaN(j)||j<0)return['—'];
  return['J+'+j+(j>=4&&j<=6?' · fenêtre optimale des tests':j<4?' · tests ligamentaires peu sensibles':''),j>=4&&j<=6?'good':j<4?'mid':''];
};
const flags=(keys,pos,neg)=>v=>{const n=keys.filter(k=>v[k]).length;return n?['⚠ '+n+' critère'+(n>1?'s':'')+' présent'+(n>1?'s':'')+' : '+pos,'alert']:[neg,'']};

// ---- CHEVILLE ----
const DOUL=['Douleur','Absente|Douleur connue reproduite|Douleur autre'];
const ARR=['Arrêt','Ferme|Retardé|Mou'];
const MOB=['Mobilité','Normale|Restriction modérée|Restriction majeure'];

const cheville={id:'cheville',nom:'Bilan cheville',sous:'Première intention · Quick Skan® · ROAST 2019',etat:sp('Saine|Douleur|Laxité'),sections:[
 {id:'00',h:'Patient & contexte sportif',f:[
  S('cote','Côté lésé','Droit|Gauche|Bilatéral'),T('sport','Sport principal'),T('poste','Poste / spécialité'),
  S('niveau','Niveau','Loisir|Départemental|Régional|National|Professionnel'),N('volume','Volume h/sem'),
  S('dom','Membre dominant','Droit|Gauche'),S('surface','Surface de jeu','Gazon naturel|Synthétique|Parquet / salle|Résine|Terre battue|Route / trail|Autre'),
  T('echeance','Échéance sportive'),N('tegner','Tegner avant blessure')]},
 {id:'T-1',h:'Interrogatoire',sub:'5 évaluations préalables · consensus ROAST 2019',f:[
  K('1 · Mécanisme lésionnel'),
  S('meca','Mécanisme','Inversion + rotation interne en charge (entorse latérale)|Rotation externe (suspicion syndesmose)|Dorsiflexion forcée (suspicion syndesmose)|Éversion + rotation externe (suspicion deltoïde)|Flexion plantaire forcée (carrefour postérieur)|Réception de saut / contact adverse|Non traumatique / progressif',{full:1}),
  D('dtrauma','Date du traumatisme'),C('delai','Délai',delai('dtrauma')),
  S('crac','Craquement perçu',ON),S('oedeme','Œdème < 2 h',ON),S('ecchy','Ecchymose','Absente|Localisée|Hématome en cupule|Diffuse / étendue'),
  K("2 · Antécédents d'entorse latérale (facteur de récidive ×3,5)"),
  S('atcd','Entorses antérieures','Aucune|1 épisode|2 épisodes|3 épisodes ou plus'),T('dernier','Dernier épisode'),
  S('derob','Dérobements','Non|Occasionnel|Fréquent'),T('ttt','Traitement antérieur'),
  K('3 · Mise en charge / douleur'),
  S('pas_l','4 pas à la lésion','Possible|Impossible'),S('pas_e',"4 pas à l'examen",'Possible|Impossible'),
  S('aide','Aide technique','Aucune|1 canne|2 cannes|Botte / attelle'),
  N('nrs_r','NRS repos /10'),N('nrs_a','NRS activité /10'),N('nrs_n','NRS nuit /10'),
  S('loc','Localisation dominante de la douleur','Antéro-latérale (LTFA)|Sous-malléolaire latérale (LCF)|Rétro-malléolaire latérale|Médiale (deltoïde)|Antéro-supérieure (syndesmose)|Postérieure (carrefour)|Médio-pied (Chopart)|Diffuse',{full:1})]},
 {id:'T-2',h:"Examen osseux · Règles d'Ottawa",sub:'Se > 96 % · probabilité post-test < 1 %',f:[
  NOTE('Radiographie indiquée si douleur de la zone malléolaire OU du médio-pied, associée à au moins un critère ci-dessous.'),
  CB('oa','A · Sensibilité osseuse au bord postérieur ou à la pointe de la malléole latérale (6 cm)'),
  CB('ob','B · Sensibilité osseuse au bord postérieur ou à la pointe de la malléole médiale (6 cm)'),
  CB('oc','C · Sensibilité osseuse à la base du 5e métatarsien'),
  CB('od','D · Sensibilité osseuse du naviculaire'),
  CB('oe',"E · Incapacité de faire 4 pas immédiatement ET à l'examen"),
  V('ottawa',flags(['oa','ob','oc','od','oe'],'radiographie indiquée, avis médical.',"Aucun critère coché : imagerie non indiquée par les règles d'Ottawa.")),
  S('autres','Autres drapeaux rouges','Aucun|Déformation majeure / instabilité franche|Déficit neuro-vasculaire distal|Suspicion de syndrome des loges|Fièvre / signes infectieux|Suspicion de fracture de fatigue|Luxation des fibulaires'),
  S('imagerie','Imagerie réalisée','Aucune|Radiographie normale|Radiographie anormale|Échographie|IRM|Scanner')]},
 {id:'MAP',h:'Carte lésionnelle',sub:"État de chaque structure testée",map:[
  ['A','LTFA · talo-fibulaire antérieur'],['B','LCF · calcanéo-fibulaire'],['C','LTFP · talo-fibulaire postérieur'],['D','Syndesmose tibio-fibulaire antérieure'],
  ['E','Ligament bifurqué (Chopart)'],['F','Tendons fibulaires'],['G','Carrefour postérieur / os trigone'],['H','Deltoïde · tibio-talien antérieur'],
  ['I','Deltoïde · tibio-naviculaire'],['J','Deltoïde · tibio-calcanéen'],['K','Deltoïde · tibio-talien postérieur profond'],['L','Spring (calcanéo-naviculaire)'],
  ['M','Tendon tibial postérieur'],['N','Tibio-fibulaire antéro-inférieur'],['O','Tibio-fibulaire postéro-inférieur'],['P','Membrane interosseuse']]},
 {id:'T-3',h:'Quick Skan® cheville',sub:'18 tests · 6 régions',f:[
  K('Approche globale'),
  Q(1,'Test tissulaire / liberté articulaire','Décoaptation + retour','',[MOB]),
  Q(2,'Flexion plantaire / dorsale','Exploration du ROM complet','',[DOUL,MOB]),
  K('Tibio-tarsienne'),
  Q(3,'Reverse antero-lateral drawer test','Poussée dans le tibia distal','LTFA',[DOUL,ARR]),
  Q(4,'Talar tilt test','Varus / valgus','LCF · deltoïde',[DOUL,ARR]),
  Q(5,'Cisaillement','Critère de gravité','',[DOUL,ARR]),
  K('Syndesmose'),
  Q(6,'Kleiger','Flexion dorsale + rotation externe','',[DOUL]),
  Q(7,'Fibular translation test','Mobilisation sagittale de la malléole externe','',[DOUL,ARR]),
  Q(8,'Tiroir talien transversal',"Poussée du calcanéum vers le haut et l'externe",'',[['Diastasis','Absent|Douteux|Présent']]),
  Q(9,'Squeeze test','Compression tibia / fibula','Sp 0,96',[DOUL]),
  K('Conflits'),
  Q(10,'Grinding','Flexion plantaire : calcanéum vs tibia','',[DOUL]),
  Q(11,'Impaction','Flexion plantaire et dorsale','',[DOUL]),
  Q(12,'Excentrique LFPI','Contraction résistée en décubitus dorsal','',[DOUL]),
  Q(13,'Molloy test','Compression + flexion dorsale','',[DOUL]),
  K('Sous-talienne'),
  Q(14,'Varus / valgus en flexion dorsale','Talus immobilisé dans la mortaise','',[DOUL,ARR]),
  Q(15,'Cisaillement en flexion dorsale','Talus immobilisé dans la mortaise','',[DOUL,ARR]),
  K('Chopart'),
  Q(16,'Médiotarse','En abduction-pronation et adduction-supination','',[DOUL,ARR]),
  Q(17,'Neutral heel lateral push test','Rotation externe en stabilisant le calcanéum','',[DOUL,ARR]),
  K('Palpation'),
  Q(18,'Palpation',"De l'ensemble des structures",'',[['Signes locaux','Aucun signe|Douleur|Œdème|Douleur + œdème|Rougeur / chaleur|Crépitements']]),
  A('qs_com','Structures suspectées / commentaire')]},
 {id:'T-4',h:'Tests complémentaires',sub:'Références ROAST · valeur optimale à J+4 / J+6',f:[
  Q('a','Anterior drawer test','Genou 90°, cheville 10–15° de flexion plantaire','Se 0,96 / Sp 0,84',[DOUL,ARR]),
  Q('b','Palpation LTFA / LCF','Reproduction de la douleur connue sur le trajet','',[DOUL]),
  Q('c','Palpation de la syndesmose','Interligne tibio-fibulaire distal, en remontant','Se 0,92',[DOUL]),
  Q('d','Test de Thompson','Compression du triceps, procubitus, genou fléchi','Achille',[['Résultat','Négatif|Positif']])]},
 {id:'F-1',h:'Douleur, œdème & mobilité',sub:'Mesures de référence pour la réévaluation',f:[
  P('f8','Figure of 8','cm','diff',{s1:.5,s2:1.5}),
  NOTE('Malléole latérale → sous le pied par le tubercule du naviculaire → arrière de la base du 5e MT → malléole médiale → tendon d\'Achille → retour.'),
  P('lunge','Lunge test','cm','diff',{s1:1,s2:1.5}),
  T('fpfd','FP / FD passives (°)'),
  S('appui','Appui monopodal','Non testé|Stable|Instable|Impossible'),
  S('marche','Marche',"Marche normale|Boiterie d'esquive|Déroulé du pas incomplet|Appui partiel|Appui impossible"),
  S('contention','Contention posée','Aucune|Strapping|Bande cohésive|Chevillère|Attelle / botte|Cannes')]},
 {id:'C',h:'Conclusion de première intention',f:[
  A('structures','Structures lésées retenues'),A('diag','Diagnostic kinésithérapique'),
  S('grade','Grade présumé','I · élongation|II · rupture partielle|III · rupture complète|Syndesmose|Indéterminé à ce stade'),
  S('orient','Orientation','Aucune|Avis médical · imagerie selon Ottawa|Avis chirurgical|Avis podologique|Poursuite de la rééducation'),
  D('reeval','Réévaluation des tests à J+4 / J+6'),
  A('conduite','Conduite à tenir immédiate (POLICE, charge, contention)'),
  N('seances','Séances prescrites'),D('rdv','Prochain rendez-vous'),T('praticien','Praticien')]}
]};

// ---- GENOU ----
const RES=o=>[['Résultat',o]];
const genou={id:'genou',nom:'Bilan genou',sous:'Première intention · Quick Skan® Kinesport · Ottawa',etat:sp('Saine|Douleur|Laxité'),sections:[
 {id:'00',h:'Patient & contexte sportif',f:[
  S('cote','Genou lésé','Droit|Gauche|Bilatéral'),T('sport','Sport principal'),T('poste','Poste / spécialité'),
  S('niveau','Niveau','Loisir|Régional|National|Élite / pro'),N('volume','Volume h/sem'),
  S('dom','Membre dominant','Droit|Gauche'),S('surface','Surface','Route|Piste|Trail / chemins|Gazon|Synthétique|Parquet|Autre'),
  T('echeance','Échéance sportive'),N('tegner','Tegner avant blessure')]},
 {id:'T-1',h:'Interrogatoire',sub:'Temps 1 de la démarche clinique Kinesport',f:[
  K('1 · Mécanisme lésionnel'),
  S('mode',"Mode d'apparition",'Traumatique, sans contact|Traumatique, avec contact|Progressif (surutilisation)|Inconnu'),
  S('meca','Mécanisme','Flexion + valgus + rotation interne (pivot)|Hyperextension|Valgus forcé (choc externe)|Varus forcé (choc interne)|Choc direct tibia antérieur|Réception de saut|Accroupissement / torsion en charge|Répétition (course, vélo, sauts)|Autre'),
  D('dtrauma','Date'),C('delai','Délai',delai('dtrauma')),
  S('crac','Craquement perçu',ON),S('gonfl','Gonflement','Aucun|Rapide (< 2 h)|Retardé (> 6 h)'),
  S('reprise',"Reprise de l'activité",'Oui, immédiate|Non, arrêt'),S('derob','Dérobement',ON),S('blocage','Blocage','Non|Pseudo-blocage|Blocage vrai'),
  K('2 · Antécédents du genou'),
  S('atcd','Antécédents','Aucun|Entorse / LCA|Ménisque|Luxation de rotule|Tendinopathie|Autre'),
  S('chir','Chirurgie','Aucune|Ligamentoplastie LCA|Méniscectomie|Suture méniscale|Autre'),T('atcd_d','Détail / année'),
  K('3 · Mise en charge / douleur'),
  S('appui','Appui possible','Complet|Partiel|Impossible'),S('aide','Aide technique','Aucune|1 canne|2 cannes|Attelle'),
  N('nrs_r','NRS repos /10'),N('nrs_a','NRS activité /10'),N('nrs_n','NRS nuit /10'),
  S('loc','Localisation dominante','Antérieure (rotule / tendon)|Médiale|Latérale|Postérieure|Diffuse'),
  S('gestes','Gestes douloureux','Escaliers (descente)|Accroupissement|Position assise prolongée|Course|Pivots / changements de direction|Sauts|Marche|Aucun'),
  T('gestes_a','Autre')]},
 {id:'T-2',h:"Red flags · Règles d'Ottawa genou",sub:'Stiell 1995 · Se proche de 100 %',f:[
  NOTE('Radiographie indiquée après traumatisme du genou si au moins un critère ci-dessous est présent.'),
  CB('oa','A · Âge de 55 ans ou plus'),
  CB('ob','B · Sensibilité isolée de la rotule (aucune autre sensibilité osseuse du genou)'),
  CB('oc','C · Sensibilité de la tête de la fibula'),
  CB('od','D · Incapacité de fléchir le genou à 90°'),
  CB('oe',"E · Incapacité de faire 4 pas immédiatement ET à l'examen (2 transferts d'appui par jambe)"),
  V('ottawa',flags(['oa','ob','oc','od','oe'],'radiographie indiquée, avis médical.',"Aucun critère coché : imagerie non indiquée par les règles d'Ottawa.")),
  S('autres','Autres drapeaux rouges','Aucun|Genou chaud, rouge, fièvre|Blocage vrai irréductible|Trouble neurologique / vasculaire|Mollet douloureux / suspicion de phlébite|Douleur nocturne inexpliquée|Autre'),
  S('imagerie','Imagerie réalisée','Aucune|Radiographie|Échographie|IRM|Scanner|Plusieurs')]},
 {id:'MAP',h:'Carte lésionnelle',sub:'État de chaque structure testée',map:[
  ['A','LCA · croisé antérieur'],['B','LCP · croisé postérieur'],['C','MPFL · patello-fémoral médial'],['D','MPTL · patello-tibial médial'],
  ['E','MPML · patello-méniscal médial'],['F','MQTFL · quadricipito-fémoral médial'],['G','LCM superficiel (sMCL)'],['H','LCM profond (dMCL)'],
  ['I','PAPI · ligament postérieur oblique'],['J','PAPI · ligament poplité oblique'],['K','LCL · collatéral fibulaire'],['L','ALL · antérolatéral'],
  ['M','PAPE · tendon du poplité'],['N','PAPE · poplitéo-fibulaire'],['O','Ménisque médial · corne antérieure'],['P','Ménisque médial · corne postérieure'],
  ['Q','Ménisque latéral · corne antérieure'],['R','Ménisque latéral · corne postérieure'],['S','Tendon patellaire'],['T','Tendon quadricipital'],
  ['U','Cartilage fémoro-patellaire'],['V','Tractus ilio-tibial'],['W','Plica médiale']]},
 {id:'T-3',h:'Quick Skan® genou',sub:'15 tests · 7 régions',f:[
  K('Approche globale'),
  Q(1,'Signe du glaçon',"Recherche d'un choc patellaire",'',RES("Négatif|Positif : la rotule s'enfonce (épanchement)")),
  Q(2,'Mobilités en flexion / extension','Passif + rotations associées','',[['Flexion','Normale|Limitée, algique|Limitée, mécanique|Douleur postérieure'],['Extension','Normale|Flexum|Récurvatum bilatéral|Récurvatum unilatéral|Douleur antérieure']]),
  K('Ligaments latéraux'),
  Q(3,'Laxité frontale','Valgus / varus à 20-30° puis genou verrouillé','LCM · LCL · PAPI · PAPE',[['Valgus 30°','Stable|Douleur|Laxité'],['Varus 30°','Stable|Douleur|Laxité'],['Valgus 0°','Stable|Douleur|Laxité'],['Varus 0°','Stable|Douleur|Laxité']]),
  K('LCA / LCP'),
  Q(4,'Test de Lachman','Tiroir antérieur à 20-30° de flexion','Se 81-89 % · Sp 85-94 %',[['Arrêt','Dur|Dur retardé|Mou']]),
  Q(5,'Tiroir antérieur & postérieur','Genou à 90°, hanche à 45°','Ant. Sp 85-96 % · Post. Sp 98 %',[['Tiroir ant.','Dur|Dur retardé|Mou'],['Tiroir post.','Dur|Dur retardé|Mou']]),
  Q(6,'Test de Lelli','Lever sign : poing sous le 1/3 proximal du mollet','Se 77-83 % · Sp 90-91 %',[['Talon','Se décolle (négatif)|Reste sur la table (positif)']]),
  K('Ménisques'),
  Q(7,'Test de Oudard',"Palpation de l'interligne + extension active lente",'Se 63-83 % · Sp 77-83 %',[['Médial','Indolore|Douleur corne antérieure|Douleur corne postérieure'],['Latéral','Indolore|Douleur corne antérieure|Douleur corne postérieure']]),
  Q(8,"Compression d'Appley",'Décubitus ventral, genou à 90°','Se 61 % · Sp 70 %',RES('Négatif|Douleur en rotation latérale (ménisque médial)|Douleur en rotation médiale (ménisque latéral)')),
  Q(9,'Test de Judet-Genety','Poussée verticale sur le talon, décubitus ventral','',RES('Négatif|Résistance élastique|Douleur|Résistance + douleur')),
  Q(10,'Test de Thessaly','Debout, unipodal, 20° de flexion, 3 rotations','Se 75 % · Sp 87 %',RES('Négatif|Douleur|Craquement|Douleur + craquement')),
  K('Syndrome patellaire'),
  Q(11,'Engagement rotulien','Flexion légère en freinant la descente de la rotule','',RES('Négatif|Accrochage (clapet chondral)|Douleur|Claquement (subluxation)')),
  Q(12,'Test de Smillie','Poussée latérale de la rotule pendant la flexion','Se 7-37 % · Sp 70-92 %',RES('Négatif|Appréhension vers 30°')),
  Q(13,'Accroupissement','Bipodal, talons décollés','',RES('Indolore|Douleur descente et remontée (rotule)|Douleur en flexion max (tendon)')),
  K('Tractus ilio-tibial (STIT)'),
  Q(14,'Test de Renne','Unipodal, flexion-extension autour de 30° + appui sur le condyle latéral','',RES('Négatif|Douleur latérale (STIT)')),
  K('Plica'),
  Q(15,"Hughston's plica test",'Rotule en translation médiale, flexion-extension en rotation interne','',RES('Négatif|Douleur|Ressaut / claquement')),
  A('qs_com','Structures suspectées / commentaire')]},
 {id:'T-4',h:'Tests complémentaires',sub:'Selon le Quick Skan® et le contexte',f:[
  Q('a','Pivot shift (ressaut rotatoire)',"Valgus + rotation interne, de l'extension vers la flexion",'Sp 94-98 %',[['Ressaut','Absent|Glissement|Ressaut net|Ressaut bloquant']]),
  Q('b','Test de McMurray','Flexion max, rotations puis extension','Se 55-70 % · Sp 71-84 %',RES('Négatif|Douleur|Claquement|Douleur + claquement')),
  Q('c','Test de Godfrey',"Hanches et genoux à 90°, avalement de la TTA",'Sp 95-100 %',RES('Négatif|Avalement de la TTA (LCP)')),
  Q('d','Test du quadriceps actif','Genou à 90°, contraction du quadriceps','Sp 96-100 %',RES('Négatif|Réduction du tiroir postérieur (LCP)')),
  Q('e','Palpation ciblée',"Tendons, insertions, interlignes, patte d'oie",'',[['Zone',"Tendon patellaire|Tendon quadricipital|Patte d'oie|Tractus ilio-tibial (Gerdy)|Interligne médial|Interligne latéral|Autre"],['Douleur','Non|Oui, reproduit la douleur connue']])]},
 {id:'F-1',h:'Épanchement, mobilité & fonction',sub:'Mesures de référence pour la réévaluation',f:[
  S('stroke','Épanchement (stroke test)','0|Trace|1+|2+|3+'),
  P('p_rot','Périmètre mi-rotule','cm','diff'),
  P('p_cuisse','Périmètre 10 cm au-dessus de la rotule','cm','diff'),
  S('amyo','Amyotrophie',ON),
  P('flex','Flexion','°','diff'),P('ext','Extension','°','diff'),
  S('lag',"Déficit d'extension active",'Non|Oui (quadriceps lag)'),
  S('appui1','Appui monopodal','Possible, stable|Possible, instable|Impossible'),
  S('marche','Marche','Normale|Boiterie|Avec aide technique|Impossible'),
  S('squat','Squat unipodal','Contrôlé|Valgus dynamique|Douloureux|Non testé'),
  S('contention','Contention posée','Aucune|Attelle|Genouillère|Strapping'),
  N('koos','KOOS (/100)'),N('ikdc','IKDC subjectif (/100)'),T('prom','Autre questionnaire')]},
 {id:'C',h:'Conclusion de première intention',f:[
  A('structures','Structures lésées retenues'),A('diag','Diagnostic kinésithérapique'),
  S('grade','Grade présumé','Grade I|Grade II|Grade III|Non applicable'),
  S('orient','Orientation','Rééducation|Avis médical|Imagerie à demander|Avis chirurgical|Urgences'),
  D('reeval','Réévaluation des tests à'),
  A('conduite','Conduite à tenir immédiate (POLICE, charge, contention)'),
  N('seances','Séances prescrites'),D('rdv','Prochain rendez-vous'),T('praticien','Praticien')]}
]};

// ---- HANCHE ----
const hanche={id:'hanche',nom:'Bilan hanche',sous:'Première intention · Quick Skan® Kinesport · iHOT-12',etat:sp('Saine|Douleur|Raideur'),sections:[
 {id:'00',h:'Patient & contexte sportif',f:[
  S('cote','Hanche lésée','Droite|Gauche|Bilatérale'),T('sport','Sport principal'),T('poste','Poste / spécialité'),
  S('niveau','Niveau','Loisir|Régional|National|Élite / pro'),N('volume','Volume h/sem'),
  S('contrainte','Contrainte du sport (Nawabi)','Changements de direction|Impacts|Souplesse|Asymétrique / aérien|Contact|Endurance'),
  S('dom','Membre dominant','Droit|Gauche'),T('echeance','Échéance sportive')]},
 {id:'T-1',h:'Interrogatoire',sub:'Temps 1 de la démarche clinique Kinesport',f:[
  K('1 · Histoire de la douleur'),
  S('debut','Début','Insidieux|Traumatique|Après un effort inhabituel'),T('depuis','Depuis (date ou durée)'),
  S('evol','Évolution',"S'aggrave|Stable|S'améliore"),S('type_d','Type de douleur','Liée au mouvement|Liée à la position|Les deux'),
  S('moment','Moment',"Dérouillage matinal|Pendant l'effort|Après l'effort|La nuit|Constante"),
  S('claq','Claquement',ON),S('blocage','Blocage / grippage',ON),S('derob','Dérobement',ON),S('raideur','Raideur',ON),
  K('2 · Localisation (triangle du grand trochanter)'),
  S('loc','Zone dominante','Aine / antérieure (intra-articulaire)|Latérale, grand trochanter (péri-trochantérienne)|Postérieure / fessière|Aine + latérale|Diffuse'),
  S('irrad','Irradiation','Aucune|Face antérieure de la cuisse|Face latérale de la cuisse|Genou|Lombaire / fesse'),T('loc_d','Précision'),
  K('3 · Gestes douloureux, antécédents, douleur'),
  S('gestes','Geste le plus douloureux','Position assise prolongée|Entrée / sortie de voiture|Flexion profonde, accroupissement|Pivot, changement de direction|Course|Couché sur le côté douloureux|Escaliers|Marche'),
  S('atcd','Antécédents','Aucun|Conflit fémoro-acétabulaire connu|Luxation / subluxation|Dysplasie|Arthroscopie de hanche|Lombalgie|Hyperlaxité|Autre'),T('atcd_d','Détail'),
  S('aide','Aide technique','Aucune|1 canne|2 cannes'),
  N('nrs_r','NRS repos /10'),N('nrs_a','NRS activité /10'),N('nrs_n','NRS nuit /10')]},
 {id:'T-2',h:'Red flags · à exclure avant le Quick Skan®',sub:'Orientation médicale si un critère est présent',f:[
  CB('ra','A · Chute ou traumatisme à haute énergie, appui impossible (fracture)'),
  CB('rb',"B · Douleur d'effort qui augmente chez un coureur (fracture de fatigue du col fémoral)"),
  CB('rc','C · Adolescent qui boite ou a mal au genou (épiphysiolyse)'),
  CB('rd',"D · Fièvre, hanche chaude, altération de l'état général (arthrite septique)"),
  CB('re','E · Antécédent de cancer, perte de poids inexpliquée, douleur nocturne non mécanique'),
  CB('rf','F · Corticothérapie au long cours ou alcool (ostéonécrose de la tête fémorale)'),
  CB('rg','G · Signes neurologiques ou troubles sphinctériens (origine rachidienne)'),
  V('redflags',flags(['ra','rb','rc','rd','re','rf','rg'],'orientation médicale avant le Quick Skan®.','Aucun drapeau rouge coché : le Quick Skan® peut être réalisé.')),
  S('imagerie','Imagerie réalisée','Aucune|Radiographie|Échographie|Scanner|IRM / arthro-IRM|Plusieurs'),
  T('imagerie_r',"Résultat de l'imagerie")]},
 {id:'MAP',h:'Carte lésionnelle',sub:'État de chaque structure testée',map:[
  ['A','Labrum antéro-supérieur'],['B','Jonction tête-col (effet came)'],['C','Ligament rond'],['D','Capsule antérieure'],
  ['E','Ligament ilio-fémoral (Bigelow)'],['F','Ligament pubo-fémoral'],['G','Ligament ischio-fémoral'],['H','Ilio-psoas'],
  ['I','Droit fémoral (EIAI)'],['J','Sartorius (EIAS)'],['K','Adducteur long'],['L','Col fémoral (os)'],
  ['M','Moyen fessier (tendon)'],['N','Petit fessier (tendon)'],['O','Bourse trochantérienne'],['P','TFL / tractus ilio-tibial'],
  ['Q','Grand fessier'],['R','Piriforme / pelvi-trochantériens'],['S','Ischio-jambiers (ischion)'],['T','Articulation sacro-iliaque'],
  ['U','Nerf cutané latéral de la cuisse'],['V','Nerf sciatique'],['W','Symphyse pubienne']]},
 {id:'T-3',h:'Quick Skan® hanche',sub:'13 tests · 6 étapes · Se / Sp du cours Kinesport',f:[
  K("Exclusion d'une fracture"),
  Q(1,'Patellar pubic percussion test','Stéthoscope sur le pubis, percussion de la rotule','Se 95 % · Sp 86 %',RES('Bruit symétrique (négatif)|Bruit diminué ou absent (suspicion de fracture)')),
  Q(2,'Fulcrum test','Assis, bras sous la cuisse, appui sur le fémur distal','Se 95 % · Sp 86 %',RES('Négatif|Douleur / appréhension (fracture de fatigue)')),
  NOTE('Poursuivre le Quick Skan® seulement si les tests 1 et 2 sont négatifs.'),
  K('Approche globale'),
  Q(3,'Log-roll test','Décubitus dorsal, rotations externe puis interne','',[['Amplitude','Normale|Limitée (plutôt conflit)|Augmentée (plutôt instabilité)'],['Douleur',"Aucune|Arc douloureux (arthrose)|En fin d'amplitude (raideur)"]]),
  K('Coxo-fémorale · arthrose, conflit, labrum'),
  Q(4,'FADDIR','Flexion, adduction, rotation interne','Se 99 % · Sp 7 %',RES('Négatif|Douleur inguinale|Douleur autre|Limitation')),
  Q(5,'FADDIR + lordose','Mains du patient sous les lombaires','',[['Par rapport au FADDIR','Douleur identique (coxo-fémorale)|Douleur diminuée (participation lombaire)|Négatif']]),
  Q(6,'FADDIR + compression / distraction',"Contrainte dans l'axe du fémur",'',[['Compression','Indolore|Douleur augmentée (intra-articulaire)|Douleur diminuée (péri-articulaire)'],['Distraction','Indolore|Douleur augmentée (péri-articulaire)|Douleur diminuée (intra-articulaire)']]),
  Q(7,'Third test',"Compression puis distraction, avec moins d'adduction",'Se 96 % · Sp 17 %',[['Compression','Indolore|Douleur inguinale'],['Distraction','Douleur inchangée|Douleur diminuée (labrum)']]),
  K('Différenciation'),
  Q(8,'FABER','Flexion, abduction, rotation externe + appui sur le bassin','Se 83 % · Sp 90 %',[['Douleur','Aucune|Antérieure (arthrose, conflit, labrum)|Latérale (grand trochanter)|Postérieure (sacro-iliaque)'],['Amplitude','Symétrique|Limitée']]),
  K('Instabilité, labrum, capsule'),
  Q(9,'AB-HEER','Abduction 30° + rotation externe, poussée antérieure sur le grand trochanter','Se 81 % · Sp 89 %',RES('Négatif|Appréhension (instabilité)|Douleur (labrum)|Appréhension + douleur')),
  Q(10,'Test de Thomas','Bassin en bord de table, hanche opposée fléchie, extension passive','Se 89 % · Sp 92 %',[['Extension','Complète|Déficit'],['Cause du déficit','Raideur des fléchisseurs|Protection (douleur / appréhension)']]),
  Q(11,'Appréhension antérieure (HEER)','Extension + rotation externe passives','Se 71 % · Sp 85 %',RES('Négatif|Appréhension|Douleur|Non réalisé (instabilité déjà avérée)')),
  K('Péri-trochantérienne'),
  Q(12,"Test d'Ober",'Décubitus latéral, abduction-extension puis descente en adduction','Se 20 % · Sp 86,7 %',[['Amplitude','Normale|Limitée (raideur)'],['Douleur','Aucune|Latérale (grand trochanter)']]),
  Q(13,'FADER-R','Hanche à 90°, adduction + rotation externe, rotation interne contrariée','Se 88 % · Sp 97 %',RES('Négatif|Douleur latérale (GTPS)')),
  A('qs_com','Structures suspectées / commentaire')]},
 {id:'T-4',h:'Tests complémentaires',sub:'Selon le Quick Skan® et le contexte',f:[
  Q('a','Appui unipodal 30 secondes','Debout sur la jambe douloureuse','',RES('Indolore|Douleur latérale dans les 30 s|Chute du bassin')),
  Q('b','Palpation ciblée','Grand trochanter, adducteurs, psoas, ischion, EIAS / EIAI','',[['Zone','Grand trochanter|Insertion des adducteurs|Ilio-psoas|Ischion|EIAS / EIAI|Symphyse pubienne|Autre'],['Douleur','Non|Oui, reproduit la douleur connue']]),
  Q('c','Dépistage lombaire et sacro-iliaque','Mouvements lombaires, examen neurologique rapide','',RES('Non fait|Négatif|Reproduit la douleur (orienter)'))]},
 {id:'F-1',h:'Mobilités, force & fonction',sub:'Temps 3 · mesures de référence pour la réévaluation',f:[
  P('flex','Flexion','°','diff'),P('ext','Extension','°','diff'),P('abd','Abduction','°','diff'),
  P('ri','Rotation interne à 90°','°','diff'),P('re','Rotation externe à 90°','°','diff'),
  P('force_abd','Force des abducteurs','','lsi'),
  S('marche','Marche',"Normale|Boiterie d'esquive|Trendelenburg / Duchenne|Avec aide technique"),
  S('stepdown','Frontal step down','Contrôlé|Valgus du genou|Chute du bassin|Compensation du tronc|Douloureux'),
  S('squat','Single leg squat','Contrôlé|Valgus du genou|Chute du bassin|Amplitude limitée|Douloureux'),
  T('morpho','Analyse morpho-statique'),N('ihot','iHOT-12 (/100)'),T('prom','Autre questionnaire')]},
 {id:'C',h:'Conclusion de première intention',f:[
  A('structures','Structures lésées retenues'),A('diag','Diagnostic kinésithérapique'),
  S('hypo','Hypothèse principale','Conflit fémoro-acétabulaire (came)|Conflit fémoro-acétabulaire (pince / mixte)|Lésion du labrum|Micro-instabilité|Syndrome douloureux du grand trochanter|Arthrose|Origine lombaire / sacro-iliaque|Tendinopathie (psoas, adducteurs, ischios)|Autre'),
  S('orient','Orientation','Rééducation|Avis médical|Imagerie à demander|Avis chirurgical|Urgences'),
  D('reeval','Réévaluation à'),
  A('conduite','Conduite à tenir immédiate (charge, activité, conseils)'),
  N('seances','Séances prescrites'),D('rdv','Prochain rendez-vous'),T('praticien','Praticien')]}
]};

// calcul d'une paire lésé / sain
function pairCalc(f,v){
  const a=num(v[f.k+'_l']),b=num(v[f.k+'_s']);
  if(a===null||b===null)return['—'];
  if(f.mode==='lsi'){if(!b)return['—'];const r=a/b*100;return['LSI '+fr(r,0)+' %',r>=90?'good':r>=80?'mid':'poor']}
  const d=a-b,t=(d>0?'+':d<0?'−':'')+fr(Math.abs(d),1)+(f.u?' '+f.u:'');
  if(f.s1===undefined)return[t,''];
  const x=Math.abs(d);return[t,x<f.s1?'good':x<=f.s2?'mid':'poor'];
}

window.MODELES={cheville,genou,hanche};
window.MODELE_UTILS={num,fr,pairCalc};
})();
