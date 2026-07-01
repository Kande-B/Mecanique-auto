/* ═══════════════════════════════════════════════════
   MECAEXPERT — APP.JS
   Gamification · Quiz · Animation 4T · Simulateur · Glossaire
═══════════════════════════════════════════════════ */

'use strict';

// ── DONNÉES DES MODULES ──────────────────────────────
const MODULES = [
  {
    id: 1,
    icon: '🚗',
    title: 'Introduction au Moteur',
    level: 'debutant',
    levelLabel: 'Débutant',
    time: '30 min',
    xp: 100,
    description: 'Comprenez ce qu\'est un moteur, son rôle et ses grandes familles.',
    prereq: null,
    objectives: [
      'Définir le rôle d\'un moteur à combustion interne',
      'Distinguer moteur essence, diesel et hybride',
      'Identifier les grandes familles de moteurs',
      'Comprendre la notion de cylindrée',
    ],
    content: `<p>Un moteur de voiture est une machine qui <strong>transforme l'énergie chimique du carburant en énergie mécanique</strong> pour faire avancer le véhicule.</p>
    <p>Pensez-y comme à vos muscles : vous mangez (carburant), et vos muscles fournissent de l'effort (énergie mécanique). Le moteur fait exactement la même chose !</p>
    <div class="info-box tip">💡 <strong>Astuce pédagogique :</strong> Imaginez que le moteur est comme une usine miniature. Du carburant entre d'un côté, de l'énergie sort de l'autre, et de petits gaz partent par le pot d'échappement.</div>
    <p><strong>Les grandes familles de moteurs :</strong></p>
    <ul style="list-style:disc;padding-left:1.5rem;color:var(--text-muted);font-size:.9rem;line-height:2">
      <li><strong>Moteur Essence</strong> : allumage par étincelle (bougie), carburant SP95/SP98. Le plus répandu.</li>
      <li><strong>Moteur Diesel</strong> : allumage par compression, carburant gazole. Plus économique sur autoroute.</li>
      <li><strong>Moteur Hybride</strong> : association moteur thermique + moteur électrique.</li>
      <li><strong>Moteur Électrique</strong> : aucune combustion, 100% électricité.</li>
    </ul>
    <div class="info-box info">📐 <strong>La cylindrée</strong> c'est le volume total balayé par les pistons, exprimé en cm³ ou en litres. Un moteur 2.0L = 2000 cm³. Plus la cylindrée est grande, plus le moteur peut produire de puissance.</div>`,
    parts: [
      { emoji: '🔧', name: 'Bloc-moteur', simple: 'La "carcasse" du moteur, contient tout.', symptoms: 'Fissure → Perte de liquide, surchauffe grave.' },
      { emoji: '⛽', name: 'Carburateur / Injecteurs', simple: 'Dosent le carburant admis.', symptoms: 'Encrassé → Mauvaise combustion, surconsommation.' },
      { emoji: '🌀', name: 'Turbocompresseur', simple: 'Comprime l\'air pour plus de puissance.', symptoms: 'En panne → Perte de puissance notable.' },
    ],
    quiz: [
      {
        q: 'Quel est le rôle principal d\'un moteur à combustion interne ?',
        options: ['Transformer l\'électricité en chaleur', 'Transformer l\'énergie chimique du carburant en énergie mécanique', 'Filtrer l\'air ambiant', 'Refroidir le véhicule'],
        correct: 1,
        explanation: 'Un moteur à combustion interne brûle du carburant pour créer une explosion qui pousse les pistons et génère un mouvement mécanique (rotation).'
      },
      {
        q: 'Qu\'est-ce que la cylindrée d\'un moteur ?',
        options: ['La puissance maximale en chevaux', 'Le nombre de cylindres', 'Le volume total balayé par les pistons', 'La consommation en litres/100km'],
        correct: 2,
        explanation: 'La cylindrée est le volume total que les pistons balayent dans les cylindres, exprimé en cm³ ou litres. Elle influence directement la puissance potentielle.'
      },
      {
        q: 'Comment s\'allume le carburant dans un moteur diesel ?',
        options: ['Par une bougie d\'allumage', 'Par compression de l\'air', 'Par un laser', 'Par friction mécanique'],
        correct: 1,
        explanation: 'Dans un moteur diesel, l\'air est tellement comprimé qu\'il chauffe suffisamment pour enflammer spontanément le carburant injecté — sans bougie !'
      }
    ]
  },
  {
    id: 2,
    icon: '🔩',
    title: 'Anatomie du Bloc-Moteur',
    level: 'debutant',
    levelLabel: 'Débutant',
    time: '45 min',
    xp: 100,
    description: 'Explorez les pièces maîtresses : pistons, vilebrequin, bielles et cylindres.',
    prereq: 1,
    objectives: [
      'Nommer et localiser les 6 pièces fondamentales du bloc-moteur',
      'Comprendre le rôle de chaque pièce',
      'Reconnaître les symptômes de défaillance courants',
      'Comprendre le chemin du mouvement du piston au vilebrequin',
    ],
    content: `<p>Le bloc-moteur est le <strong>squelette du moteur</strong>. Tout y est logé et articulé. Comprendre ses composants, c'est comprendre comment la force d'une explosion devient le mouvement de vos roues.</p>
    <div class="info-box info">🔄 <strong>La chaîne cinématique :</strong> Explosion → Piston → Bielle → Vilebrequin → Rotation → Boîte de vitesses → Roues</div>
    <p>Cette chaîne est la <strong>magie fondamentale</strong> du moteur thermique. Chaque maillon est crucial.</p>
    <div class="info-box warning">⚠️ <strong>Point critique :</strong> Un seul composant défaillant dans cette chaîne peut immobiliser complètement le véhicule. C'est pourquoi la maintenance préventive est essentielle.</div>`,
    parts: [
      { emoji: '🔵', name: 'Piston', simple: 'Monte et descend dans le cylindre, comme un poinçon.', symptoms: 'Segments usés → Fumée bleue, huile brûlée, consommation excessive.' },
      { emoji: '🔗', name: 'Bielle', simple: 'Relie le piston au vilebrequin et transforme le mouvement.', symptoms: 'Cassée → Bruit de "cognement" fort, moteur à rendre.' },
      { emoji: '🌀', name: 'Vilebrequin', simple: 'Convertit le mouvement rectiligne en rotation.', symptoms: 'Paliers usés → Bruit grave, pression d\'huile basse.' },
      { emoji: '🛢️', name: 'Carter d\'huile', simple: 'Réservoir d\'huile sous le moteur.', symptoms: 'Percé → Perte d\'huile, manque lubrification = dommages graves.' },
      { emoji: '⬛', name: 'Chemise de cylindre', simple: 'Paroi dans laquelle le piston coulisse.', symptoms: 'Rayée → Perte de compression, performance réduite.' },
      { emoji: '🔮', name: 'Paliers de vilebrequin', simple: 'Coussinets qui permettent la rotation du vilebrequin.', symptoms: 'Usés → Cognement métallique grave (urgent !).' },
    ],
    quiz: [
      {
        q: 'Quel composant transforme le mouvement rectiligne du piston en mouvement rotatif ?',
        options: ['La bielle', 'Le vilebrequin', 'Le carter', 'La chemise'],
        correct: 1,
        explanation: 'Le vilebrequin est excentrique : grâce à sa forme en manivelle, il convertit le mouvement de haut en bas du piston en rotation continue.'
      },
      {
        q: 'Une fumée bleue sortant du pot d\'échappement est souvent signe de :',
        options: ['Excès de carburant', 'Huile brûlée dans le moteur (segments usés)', 'Surchauffe du liquide de refroidissement', 'Filtre à air encrassé'],
        correct: 1,
        explanation: 'La fumée bleue indique que de l\'huile moteur s\'infiltre dans la chambre de combustion et brûle avec le carburant, souvent à cause de segments de piston usés.'
      },
      {
        q: 'Un "cognement" sourd et grave en provenance du moteur est souvent lié à :',
        options: ['Un filtre à huile bouché', 'Des paliers de vilebrequin ou bielles usés', 'Une bougie défectueuse', 'Un alternateur en panne'],
        correct: 1,
        explanation: 'Le cognement provient des jeux excessifs entre les paliers (roulements) et l\'arbre. C\'est un symptôme grave : le moteur peut "rendre l\'âme" rapidement sans réparation.'
      }
    ]
  },
  {
    id: 3,
    icon: '🔄',
    title: 'Le Cycle à 4 Temps en Détail',
    level: 'debutant',
    levelLabel: 'Débutant',
    time: '40 min',
    xp: 100,
    description: 'Maîtrisez les 4 temps du moteur : admission, compression, combustion, échappement.',
    prereq: 2,
    objectives: [
      'Décrire précisément chacun des 4 temps',
      'Associer l\'état des soupapes à chaque temps',
      'Comprendre le rôle de la bougie et du rapport de compression',
      'Calculer le nombre d\'explosions par seconde à haut régime',
    ],
    content: `<p>Le cycle à 4 temps est le <strong>battement de cœur du moteur</strong>. Il se répète des centaines de fois par seconde à haut régime. Chaque cylindre exécute ce cycle en complète autonomie.</p>
    <div class="info-box tip">⚡ <strong>Calcul rapide :</strong> À 6000 tr/min, chaque cylindre effectue 3000 cycles par minute = 50 explosions par seconde !</div>
    <p>Le cycle se déroule sur <strong>2 tours de vilebrequin</strong> (720°) pour produire 1 phase de travail.</p>`,
    parts: [
      { emoji: '⬇️', name: '1er Temps : Admission', simple: 'Piston descend, soupape d\'admission ouverte, mélange entre.', symptoms: 'Soupape collée → Perte de puissance, moteur qui "aspire mal".' },
      { emoji: '⬆️', name: '2e Temps : Compression', simple: 'Soupapes fermées, piston monte, mélange comprimé 10-15x.', symptoms: 'Mauvaise compression → Démarrage difficile, essence non brûlée.' },
      { emoji: '💥', name: '3e Temps : Combustion', simple: 'Étincelle de la bougie, explosion repousse le piston.', symptoms: 'Bougie morte → Raté d\'allumage, vibrations, consommation augmentée.' },
      { emoji: '⬆️', name: '4e Temps : Échappement', simple: 'Soupape d\'échappement ouverte, piston remonte, gaz évacués.', symptoms: 'Soupape grippée → Contre-pression, perte de puissance.' },
    ],
    quiz: [
      {
        q: 'Pendant le temps de compression, les soupapes sont :',
        options: ['Toutes les deux ouvertes', 'Soupape d\'admission ouverte seulement', 'Toutes les deux fermées', 'Soupape d\'échappement ouverte seulement'],
        correct: 2,
        explanation: 'Pendant la compression, les deux soupapes sont fermées pour que le mélange air-carburant soit comprimé hermétiquement. L\'étanchéité est essentielle pour un bon rapport de compression.'
      },
      {
        q: 'Sur combien de tours de vilebrequin s\'étend un cycle complet à 4 temps ?',
        options: ['1 tour (360°)', '2 tours (720°)', '4 tours (1440°)', 'Un demi-tour (180°)'],
        correct: 1,
        explanation: 'Le cycle à 4 temps s\'effectue sur 2 rotations complètes du vilebrequin (720°). C\'est pourquoi on l\'appelle le cycle à 4 temps et non 4 tours.'
      },
      {
        q: 'Quel composant crée l\'étincelle qui enflamme le mélange dans un moteur essence ?',
        options: ['L\'injecteur', 'Le vilebrequin', 'La bougie d\'allumage', 'La soupape d\'admission'],
        correct: 2,
        explanation: 'La bougie d\'allumage crée une étincelle électrique au moment précis où le mélange est comprimé au maximum. Cette étincelle déclenche la combustion.'
      }
    ]
  },
  {
    id: 4,
    icon: '💧',
    title: 'Systèmes de Lubrification & Refroidissement',
    level: 'intermediaire',
    levelLabel: 'Intermédiaire',
    time: '50 min',
    xp: 100,
    description: 'Découvrez comment le moteur évite surchauffe et usure prématurée.',
    prereq: 3,
    objectives: [
      'Expliquer le circuit de lubrification complet',
      'Décrire le circuit de refroidissement eau/air',
      'Identifier les composants clés : pompe à huile, thermostat, radiateur',
      'Reconnaître les pannes liées à ces systèmes',
    ],
    content: `<p>Un moteur sans lubrification se grippe en <strong>quelques secondes</strong>. Sans refroidissement, il fond en <strong>quelques minutes</strong>. Ces deux systèmes sont les gardes du corps du moteur.</p>
    <div class="info-box warning">🌡️ <strong>Températures extrêmes :</strong> La combustion atteint jusqu'à 2500°C ! Sans refroidissement actif, le métal fondrait. Le liquide de refroidissement maintient le moteur entre 85°C et 95°C.</div>`,
    parts: [
      { emoji: '🛢️', name: 'Pompe à huile', simple: 'Cœur de la lubrification, fait circuler l\'huile partout.', symptoms: 'En panne → Voyant huile s\'allume, moteur grippé en secondes.' },
      { emoji: '🔍', name: 'Filtre à huile', simple: 'Filtre les impuretés de l\'huile.', symptoms: 'Bouché → Manque de pression d\'huile, usure accélérée.' },
      { emoji: '💧', name: 'Radiateur', simple: 'Refroidit le liquide de refroidissement chaud.', symptoms: 'Percé → Surchauffe moteur, perte de liquide visible.' },
      { emoji: '🌡️', name: 'Thermostat', simple: 'Régule la température du circuit de refroidissement.', symptoms: 'Bloqué ouvert → Moteur trop froid, chauffage faible.' },
      { emoji: '🔄', name: 'Pompe à eau', simple: 'Fait circuler le liquide de refroidissement.', symptoms: 'En panne → Surchauffe rapide, roulement qui couine.' },
      { emoji: '🌬️', name: 'Ventilateur de radiateur', simple: 'Refroidit le radiateur à l\'arrêt ou à basse vitesse.', symptoms: 'Bloqué → Surchauffe en ville/embouteillage.' },
    ],
    quiz: [
      {
        q: 'Que se passe-t-il si vous roulez avec le voyant d\'huile allumé ?',
        options: ['Rien de grave, c\'est juste un avertissement', 'Le moteur risque de gripper en quelques minutes', 'La consommation d\'essence augmente', 'Le GPS s\'éteint'],
        correct: 1,
        explanation: 'Le voyant d\'huile allumé signale une chute de pression critique. Sans huile, les pièces métalliques frottent directement et le moteur peut se gripper de façon irrémédiable en quelques secondes à minutes.'
      },
      {
        q: 'À quelle température travaille normalement un moteur refroidi par eau ?',
        options: ['Entre 20°C et 40°C', 'Entre 85°C et 95°C', 'Entre 150°C et 200°C', 'Entre 300°C et 500°C'],
        correct: 1,
        explanation: 'Le liquide de refroidissement maintient le moteur entre 85°C et 95°C. Le thermostat régule cette température : il s\'ouvre pour laisser circuler le liquide quand le moteur chauffe.'
      },
      {
        q: 'Quelle pièce régule la température du circuit de refroidissement ?',
        options: ['La pompe à eau', 'Le radiateur', 'Le thermostat', 'Le vase d\'expansion'],
        correct: 2,
        explanation: 'Le thermostat est une petite valve thermostatique qui reste fermée au démarrage (pour chauffer vite) puis s\'ouvre à la température de consigne pour faire circuler le liquide dans le radiateur.'
      }
    ]
  },
  {
    id: 5,
    icon: '⚡',
    title: 'Système d\'Allumage & Injection',
    level: 'intermediaire',
    levelLabel: 'Intermédiaire',
    time: '55 min',
    xp: 100,
    description: 'Comprenez comment le carburant est dosé et enflammé avec précision.',
    prereq: 4,
    objectives: [
      'Comprendre le fonctionnement de l\'injection électronique',
      'Décrire le circuit d\'allumage : bobine, fils, bougies',
      'Distinguer injection directe et indirecte',
      'Analyser le rôle du calculateur moteur (ECU)',
    ],
    content: `<p>L'injection moderne est pilotée par un <strong>calculateur électronique (ECU)</strong> qui analyse des dizaines de capteurs et ajuste le dosage carburant des centaines de fois par seconde.</p>
    <div class="info-box tip">🖥️ <strong>L\'ECU, le cerveau du moteur :</strong> Il traite des informations venant de capteurs de débit d\'air, de température, de pression, de sonde lambda (oxygène) et ajuste en temps réel les quantités injectées.</div>`,
    parts: [
      { emoji: '⚡', name: 'Bougie d\'allumage', simple: 'Crée l\'étincelle qui enflamme le mélange.', symptoms: 'Encrassée → Ratés d\'allumage, surconsommation, vibrations.' },
      { emoji: '🔋', name: 'Bobine d\'allumage', simple: 'Transforme 12V en 20 000-40 000V pour la bougie.', symptoms: 'Défaillante → Cylindre mort, fumées noires.' },
      { emoji: '💉', name: 'Injecteur', simple: 'Pulvérise le carburant dans le cylindre.', symptoms: 'Bouché → Combustion incomplète, cliquetis.' },
      { emoji: '🖥️', name: 'Calculateur ECU', simple: 'Cerveau électronique du moteur.', symptoms: 'Défaut → Voyant Check Engine, mode dégradé.' },
      { emoji: '📡', name: 'Sonde lambda O2', simple: 'Mesure l\'oxygène dans les gaz d\'échappement.', symptoms: 'Défaillante → Mélange trop riche ou trop pauvre.' },
      { emoji: '💨', name: 'Débitmètre d\'air', simple: 'Mesure la quantité d\'air entrant.', symptoms: 'Encrassé → Mauvais dosage, perte de puissance.' },
    ],
    quiz: [
      {
        q: 'Que signifie le voyant "Check Engine" (moteur) allumé ?',
        options: ['Vidange d\'huile nécessaire', 'Le calculateur a détecté un défaut dans le système moteur', 'Il faut faire le plein d\'essence', 'Les plaquettes de frein sont usées'],
        correct: 1,
        explanation: 'Le voyant Check Engine s\'allume quand l\'ECU (calculateur) détecte une anomalie dans l\'un des systèmes qu\'il surveille. Un diagnostic électronique (OBD) est nécessaire pour lire le code défaut exact.'
      },
      {
        q: 'Quel est le rôle de la sonde lambda (O2) ?',
        options: ['Mesurer la pression des pneus', 'Mesurer le taux d\'oxygène dans les gaz d\'échappement pour ajuster l\'injection', 'Détecter la pluie sur le pare-brise', 'Mesurer la température extérieure'],
        correct: 1,
        explanation: 'La sonde lambda analyse les gaz d\'échappement. Si trop d\'oxygène = mélange pauvre → ECU injecte plus. Si peu d\'oxygène = mélange riche → ECU réduit l\'injection. Cela optimise combustion et émissions.'
      }
    ]
  },
  {
    id: 6,
    icon: '🌀',
    title: 'Distribution & Soupapes',
    level: 'avance',
    levelLabel: 'Avancé',
    time: '60 min',
    xp: 100,
    description: 'Maîtrisez la courroie de distribution, les cames et les soupapes.',
    prereq: 5,
    objectives: [
      'Expliquer le rôle de la distribution',
      'Comprendre la différence entre chaîne et courroie de distribution',
      'Reconnaître les symptômes d\'une courroie de distribution à remplacer',
      'Comprendre le principe des arbres à cames',
    ],
    content: `<p>La distribution est la <strong>chef d'orchestre du cycle moteur</strong>. Elle synchronise l'ouverture et la fermeture des soupapes avec la position exacte des pistons — au degré près.</p>
    <div class="info-box warning">⚠️ <strong>POINT CRITIQUE :</strong> La rupture d'une courroie de distribution est l'une des pannes les plus dévastatrices : les pistons peuvent frapper les soupapes et détruire le moteur en une fraction de seconde. Respectez IMPÉRATIVEMENT les intervalles de remplacement (70 000 à 120 000 km selon les moteurs).</div>`,
    parts: [
      { emoji: '⚙️', name: 'Courroie de distribution', simple: 'Synchronise vilebrequin et arbre à cames.', symptoms: 'Claquements, démarrage difficile → Remplacement URGENT. Rupture = moteur détruit.' },
      { emoji: '🔗', name: 'Chaîne de distribution', simple: 'Version plus durable de la courroie (métal).', symptoms: 'Cliquetis au démarrage → Tendeur usé, remplacement nécessaire.' },
      { emoji: '🎯', name: 'Arbre à cames', simple: 'Cames qui poussent les soupapes à l\'ouverture.', symptoms: 'Cames usées → Perte de puissance, distribution imprécise.' },
      { emoji: '🔒', name: 'Soupapes', simple: 'Ouvrent/ferment les passages admission et échappement.', symptoms: 'Grippées → Chute de compression, raté moteur.' },
      { emoji: '🔄', name: 'Tendeur de courroie', simple: 'Maintient la tension correcte de la courroie.', symptoms: 'Usé → Claquements, risque de saut de dents.' },
    ],
    quiz: [
      {
        q: 'Pourquoi la courroie de distribution doit-elle être remplacée périodiquement ?',
        options: ['Pour améliorer la consommation', 'Car elle s\'use et sa rupture détruit le moteur en une fraction de seconde', 'Pour réduire le bruit du moteur', 'C\'est obligatoire par le contrôle technique'],
        correct: 1,
        explanation: 'La courroie de distribution est en caoutchouc et se dégrade avec le temps et les kilomètres. Sa rupture provoque le contact pistons-soupapes à grande vitesse, détruisant instantanément le moteur.'
      },
      {
        q: 'Quel est le rôle de l\'arbre à cames ?',
        options: ['Faire tourner le vilebrequin', 'Pomper l\'huile dans le moteur', 'Actionner les soupapes à des instants précis selon le cycle moteur', 'Alimenter la batterie'],
        correct: 2,
        explanation: 'L\'arbre à cames porte des "cames" (bossages ovales) qui, en tournant, poussent les soupapes à l\'ouverture au moment exact du cycle. Sa synchronisation avec le vilebrequin est critique.'
      }
    ]
  },
  {
    id: 7,
    icon: '📊',
    title: 'Performances & Puissance',
    level: 'avance',
    levelLabel: 'Avancé',
    time: '65 min',
    xp: 100,
    description: 'Comprenez chevaux, couples, courbes de puissance et optimisation moteur.',
    prereq: 6,
    objectives: [
      'Définir puissance (kW/ch), couple (Nm) et régime (tr/min)',
      'Lire une courbe de puissance/couple',
      'Comprendre le rôle du turbocompresseur et de la suralimentation',
      'Analyser le rapport puissance/cylindrée',
    ],
    content: `<p>La <strong>puissance</strong> indique la vitesse à laquelle le moteur peut fournir de l'énergie. Le <strong>couple</strong> indique la force de rotation disponible. Ces deux valeurs définissent le caractère du moteur.</p>
    <div class="info-box info">📐 <strong>Formule :</strong> Puissance (W) = Couple (N·m) × Vitesse angulaire (rad/s). En pratique : P (ch) = C (Nm) × N (tr/min) / 9550. Un moteur développant 200 Nm à 4000 tr/min produit ≈ 83 kW ≈ 113 ch.</div>
    <div class="info-box tip">🏎️ <strong>Moteur turbo vs atmosphérique :</strong> Un turbo force plus d'air dans le cylindre, permettant d'injecter plus de carburant et d'obtenir plus de puissance avec le même volume. Un 1.0 Turbo peut dépasser un 1.6 atmosphérique !</div>`,
    parts: [
      { emoji: '🌀', name: 'Turbocompresseur', simple: 'Comprime l\'air d\'admission pour plus de puissance.', symptoms: 'Sifflement, fumée bleue → Joints d\'huile turbo usés.' },
      { emoji: '🌬️', name: 'Intercooler', simple: 'Refroidit l\'air comprimé avant le moteur.', symptoms: 'Percé → Perte de puissance, température charge élevée.' },
      { emoji: '🎚️', name: 'Wastegate', simple: 'Régule la pression de suralimentation.', symptoms: 'Bloquée → Surpression turbo, cliquetis.' },
      { emoji: '📡', name: 'Capteur de pression turbo', simple: 'Informe l\'ECU de la pression d\'admission.', symptoms: 'Défaillant → Turbo limité, mode sécurité.' },
    ],
    quiz: [
      {
        q: 'Qu\'est-ce que le couple moteur ?',
        options: ['La vitesse maximale du véhicule', 'La force de rotation disponible sur le vilebrequin, exprimée en Newton-mètre', 'Le nombre de cylindres fois la cylindrée', 'La consommation instantanée'],
        correct: 1,
        explanation: 'Le couple (en Nm) représente la force de rotation. Un fort couple à bas régime donne une voiture "pleine de pêche" à basse vitesse, idéale pour les dépassements et chargements.'
      },
      {
        q: 'Quel est le rôle de l\'intercooler (refroidisseur d\'air de suralimentation) ?',
        options: ['Refroidir l\'huile moteur', 'Refroidir l\'air comprimé par le turbo avant qu\'il entre dans le moteur', 'Refroidir les freins', 'Refroidir le liquide de direction assistée'],
        correct: 1,
        explanation: 'Le turbo chauffe l\'air en le comprimant (jusqu\'à 150°C). L\'intercooler refroidit cet air dense avant l\'admission, ce qui améliore le remplissage et évite le cliquetis (autoallumage).'
      }
    ]
  },
  {
    id: 8,
    icon: '🔬',
    title: 'Diagnostic & Expertise Avancée',
    level: 'expert',
    levelLabel: 'Expert',
    time: '75 min',
    xp: 100,
    description: 'Raisonnement diagnostic, lecture de codes OBD, tendances technologiques.',
    prereq: 7,
    objectives: [
      'Suivre une démarche de diagnostic logique',
      'Interpréter les codes défauts OBD (P0XXX)',
      'Comprendre les moteurs hybrides et leur intégration thermique',
      'Analyser les tendances : downsizing, électrification, hydrogène',
    ],
    content: `<p>Le diagnostic automobile est une <strong>démarche scientifique</strong> : observation → hypothèses → tests → conclusion. Un bon mécanicien n\'est pas celui qui change le plus de pièces, mais celui qui change la bonne pièce du premier coup.</p>
    <div class="info-box info">🔌 <strong>Interface OBD-II :</strong> Depuis 1996, tous les véhicules ont un port OBD (On-Board Diagnostics). En branchant un scanner, vous lisez les codes défauts (ex: P0301 = Raté cylindre 1), les données temps réel (température, pression, régime) et les adaptations long terme.</div>
    <div class="info-box tip">🔮 <strong>Tendances futures :</strong> Le downsizing (petits moteurs très turbocompressés), l\'hybridation (48V, MHEV, HEV, PHEV), la pile à combustible hydrogène et les moteurs à combustion ammoniaque représentent l\'avenir du moteur thermique.</div>`,
    parts: [
      { emoji: '🔌', name: 'Interface OBD-II', simple: 'Port de diagnostic universel sous le tableau de bord.', symptoms: 'Codes P0XXX → Défaut moteur ; U0XXX → Communication CAN Bus.' },
      { emoji: '🖥️', name: 'Scanner diagnostic', simple: 'Lit les codes, efface les mémoires, analyse les capteurs.', symptoms: 'Indispensable pour tout diagnostic sérieux.' },
      { emoji: '⚡', name: 'Moteur électrique (hybride)', simple: 'Seconde source de propulsion dans un hybride.', symptoms: 'Voyant HV → Défaut haute tension, danger ! Technicien spécialisé.' },
      { emoji: '🔋', name: 'Batterie haute tension', simple: 'Stocke l\'énergie du freinage récupératif.', symptoms: 'Dégradation → Autonomie électrique réduite, SOH < 70%.' },
    ],
    quiz: [
      {
        q: 'Que signifie le code OBD P0301 ?',
        options: ['Pression d\'huile basse', 'Raté d\'allumage détecté sur le cylindre 1', 'Sonde lambda défaillante', 'Capteur de cliquetis hors gamme'],
        correct: 1,
        explanation: 'Les codes P03XX correspondent aux ratés d\'allumage. Le dernier chiffre indique le cylindre concerné (P0301 = cylindre 1, P0302 = cylindre 2...). P0300 = ratés aléatoires sur tous les cylindres.'
      },
      {
        q: 'Qu\'est-ce que le "downsizing" moteur ?',
        options: ['Réduire la taille physique du moteur pour l\'alléger', 'Réduire la cylindrée tout en maintenant la puissance grâce à la suralimentation', 'Supprimer des cylindres pour réduire la consommation', 'Réduire le nombre de soupapes par cylindre'],
        correct: 1,
        explanation: 'Le downsizing consiste à remplacer un gros moteur atmosphérique par un plus petit moteur turbocompressé offrant des performances équivalentes ou supérieures avec une consommation et des émissions réduites.'
      },
      {
        q: 'Dans un véhicule hybride, que se passe-t-il lors du freinage ?',
        options: ['Le moteur thermique freine seul', 'Le moteur électrique devient générateur et récupère l\'énergie de freinage dans la batterie', 'Les freins à disque convertissent toute l\'énergie en chaleur', 'Rien de particulier, c\'est identique à un véhicule classique'],
        correct: 1,
        explanation: 'Le freinage régénératif est un atout majeur des hybrides : quand on freine ou relâche l\'accélérateur, le moteur électrique devient un générateur. Il ralentit le véhicule et recharge simultanément la batterie.'
      }
    ]
  }
];

// ── DONNÉES GLOSSAIRE ──────────────────────────────
const GLOSSARY = [
  { term: 'Alésage', phonetic: '[a.le.zaʒ]', def: 'Diamètre intérieur d\'un cylindre. Avec la course, détermine la cylindrée unitaire.', cat: 'Géométrie' },
  { term: 'Arbre à cames', phonetic: '[aʁbʁ a kam]', def: 'Axe portant des cames qui actionnent les soupapes au bon moment du cycle.', cat: 'Distribution' },
  { term: 'Bielle', phonetic: '[bjɛl]', def: 'Bras articulé reliant le piston au vilebrequin, transformant le mouvement rectiligne en rotatif.', cat: 'Mécanismes' },
  { term: 'Bloc-moteur', phonetic: '[blɔk mɔ.tœʁ]', def: 'Structure principale contenant les cylindres, formant le corps du moteur.', cat: 'Fondamentaux' },
  { term: 'Bougie d\'allumage', phonetic: '[bu.ʒi]', def: 'Plug électrique créant une étincelle haute tension pour enflammer le mélange carburé.', cat: 'Allumage' },
  { term: 'Carter d\'huile', phonetic: '[kaʁ.tɛʁ]', def: 'Réservoir inférieur contenant l\'huile moteur. Assuré par le joint de carter.', cat: 'Lubrification' },
  { term: 'Chemise', phonetic: '[ʃəmiz]', def: 'Paroi cylindrique dans laquelle le piston coulisse. Peut être humide ou sèche.', cat: 'Géométrie' },
  { term: 'Cliquetis', phonetic: '[kli.kti]', def: 'Combustion anarchique et prématurée du mélange (auto-allumage) produisant un bruit métallique.', cat: 'Anomalies' },
  { term: 'Compression', phonetic: '[kɔ̃.pʁɛ.sjɔ̃]', def: 'Rapport entre le volume maximal et minimal d\'un cylindre. Plus il est élevé, meilleure est l\'efficacité thermique.', cat: 'Performance' },
  { term: 'Couple moteur', phonetic: '[kuplə]', def: 'Force de rotation disponible sur le vilebrequin, mesurée en Newton-mètres (Nm). Représente la "puissance à bas régime".', cat: 'Performance' },
  { term: 'Courroie de distribution', phonetic: '[kuʁ.wa]', def: 'Courroie dentée synchronisant vilebrequin et arbre à cames. Doit être remplacée tous les 70 000 à 120 000 km.', cat: 'Distribution' },
  { term: 'Cylindrée', phonetic: '[si.lɛ̃.dʁe]', def: 'Volume total balayé par tous les pistons, en cm³ ou litres. Un 2.0L = 2000 cm³ unitaire × nombre de cylindres.', cat: 'Fondamentaux' },
  { term: 'Débitmètre d\'air', phonetic: '[de.bi.mɛtʁ]', def: 'Capteur mesurant la masse d\'air admise. Essentiel au dosage précis du carburant par l\'ECU.', cat: 'Injection' },
  { term: 'Downsizing', phonetic: '[dawn.saɪ.zɪŋ]', def: 'Stratégie de réduction de cylindrée compensée par la suralimentation turbo pour préserver les performances tout en réduisant les émissions.', cat: 'Tendances' },
  { term: 'ECU / Calculateur', phonetic: '[e.ky]', def: 'Engine Control Unit. Cerveau électronique gérant injection, allumage et nombreux paramètres moteur en temps réel.', cat: 'Electronique' },
  { term: 'Filtre à huile', phonetic: '[filtʁ]', def: 'Cartouche filtrante retenant les impuretés de l\'huile en circulation pour prolonger sa durée de vie.', cat: 'Lubrification' },
  { term: 'Injecteur', phonetic: '[ɛ̃.ʒɛk.tœʁ]', def: 'Électrovanne à haute pression pulvérisant le carburant dans le conduit d\'admission ou directement dans la chambre de combustion.', cat: 'Injection' },
  { term: 'Intercooler', phonetic: '[ɪntə.kuːlə]', def: 'Refroidisseur d\'air intermédiaire placé entre le turbocompresseur et l\'admission moteur. Augmente la densité de l\'air et la puissance.', cat: 'Suralimentation' },
  { term: 'Joint de culasse', phonetic: '[ʒwɛ̃ də ky.las]', def: 'Joint assurant l\'étanchéité entre le bloc-moteur et la culasse. Sa défaillance (casse) mélange eau et huile.', cat: 'Etanchéité' },
  { term: 'OBD-II', phonetic: '[o.be.de dø]', def: 'On-Board Diagnostics II. Port de diagnostic standardisé (tous véhicules depuis 1996) permettant la lecture des codes défauts.', cat: 'Electronique' },
  { term: 'Piston', phonetic: '[pis.tɔ̃]', def: 'Cylindre mobile coulissant dans la chemise. Reçoit la pression de la combustion et la transmet via la bielle au vilebrequin.', cat: 'Mécanismes' },
  { term: 'Pompe à huile', phonetic: '[pɔmp]', def: 'Cœur du circuit de lubrification. Met l\'huile sous pression et la distribue à toutes les pièces en mouvement.', cat: 'Lubrification' },
  { term: 'Puissance', phonetic: '[pɥi.sɑ̃s]', def: 'Capacité à fournir de l\'énergie dans le temps, mesurée en kilowatts (kW) ou chevaux (ch). 1 ch ≈ 0,736 kW.', cat: 'Performance' },
  { term: 'Radiateur', phonetic: '[ʁa.dja.tœʁ]', def: 'Échangeur thermique refroidissant le liquide de refroidissement en le faisant circuler dans de fines lamelles métalliques traversées par l\'air.', cat: 'Refroidissement' },
  { term: 'Segments', phonetic: '[sɛɡ.mɑ̃]', def: 'Bagues métalliques montées dans des gorges du piston. Assurent l\'étanchéité et limitent la remontée d\'huile.', cat: 'Mécanismes' },
  { term: 'Sonde lambda', phonetic: '[sɔ̃d lɑ̃.bda]', def: 'Capteur d\'oxygène dans les gaz d\'échappement. Permet à l\'ECU d\'optimiser le dosage carburant (richesse).', cat: 'Injection' },
  { term: 'Soupape', phonetic: '[su.pap]', def: 'Valve contrôlant les flux entrants (admission) et sortants (échappement) dans/hors du cylindre.', cat: 'Distribution' },
  { term: 'Thermostat', phonetic: '[tɛʁ.mɔ.sta]', def: 'Clapet thermostatique régulant la température du liquide de refroidissement en ouvrant/fermant la circulation dans le radiateur.', cat: 'Refroidissement' },
  { term: 'Turbocompresseur', phonetic: '[tyʁ.bɔ.kɔ̃.pʁɛ.sœʁ]', def: 'Turbine actionnée par les gaz d\'échappement, comprimant l\'air d\'admission pour augmenter la quantité de mélange dans le cylindre.', cat: 'Suralimentation' },
  { term: 'Vilebrequin', phonetic: '[vil.bʁə.kɛ̃]', def: 'Arbre excentrique convertissant le mouvement alternatif des pistons en rotation continue transmise à la boîte de vitesses.', cat: 'Mécanismes' },
];

// ── DONNÉES SIMULATEUR ────────────────────────────
const FAILURES = [
  {
    id: 'bougie',
    icon: '⚡',
    name: 'Bougie morte',
    severity: 'high',
    severityLabel: 'Sévérité : Élevée',
    symptoms: [
      'Raté d\'allumage au démarrage ou en accélération',
      'Vibrations inhabituelles du moteur',
      'Surconsommation de carburant notable',
      'Voyant Check Engine clignotant (code P030X)',
      'Odeur de carburant non brûlé à l\'échappement',
    ],
    cascade: ['Bougie HS', 'Pas d\'étincelle', 'Cylindre mort', 'Vibrations', 'ECU détecte raté', 'Check Engine'],
    explanation: 'Une bougie défaillante empêche l\'allumage du mélange dans son cylindre. Ce cylindre ne produit plus de force → le moteur tourne "sur 3 pattes" (pour un 4 cylindres). L\'ECU détecte les ratés via le capteur de position vilebrequin.',
    solutions: [
      'Remplacer la (les) bougie(s) défectueuse(s) — opération simple',
      'Vérifier également les fils et bobines d\'allumage',
      'Effacer les codes défauts après réparation',
    ],
    cost: '15€ – 80€ (pièces + main d\'œuvre)'
  },
  {
    id: 'thermostat',
    icon: '🌡️',
    name: 'Thermostat bloqué ouvert',
    severity: 'medium',
    severityLabel: 'Sévérité : Moyenne',
    symptoms: [
      'Moteur qui met très longtemps à chauffer en hiver',
      'Chauffage habitacle peu efficace',
      'Consommation légèrement augmentée',
      'Jauge température toujours basse',
      'Pas de surchauffe (contrairement au thermostat bloqué fermé)',
    ],
    cascade: ['Thermostat bloqué ouvert', 'Liquide circule trop tôt', 'Moteur refroidi en excès', 'Combustion incomplète', 'Surconsommation'],
    explanation: 'Le thermostat doit rester fermé le temps que le moteur atteigne sa température de fonctionnement (85-95°C). Bloqué ouvert : le liquide froid circule en permanence, le moteur ne chauffe jamais correctement → rendement thermique réduit.',
    solutions: [
      'Remplacer le thermostat (pièce peu coûteuse)',
      'Purger le circuit de refroidissement',
      'Vérifier le niveau et l\'état du liquide de refroidissement',
    ],
    cost: '20€ – 120€ (pièces + main d\'œuvre)'
  },
  {
    id: 'courroie',
    icon: '⚙️',
    name: 'Courroie de distribution cassée',
    severity: 'critical',
    severityLabel: 'Sévérité : CRITIQUE',
    symptoms: [
      'Moteur s\'arrête brutalement en roulant',
      'Impossible de redémarrer',
      'Bruit de claquement fort avant arrêt',
      'Fumée éventuelle',
      'Pistons percutent les soupapes (moteur interférentiel)',
    ],
    cascade: ['Courroie casse', 'Vilebrequin/cames désynchronisés', 'Pistons frappent soupapes', 'Dommages irréversibles', 'Moteur à refaire'],
    explanation: 'URGENCE ABSOLUE. Sur un moteur dit "interférentiel" (la majorité), quand la courroie casse, les pistons au PMH frappent les soupapes restées ouvertes. Les soupapes se plient, les guides cassent. Le moteur est souvent irrécupérable.',
    solutions: [
      'Prévention : respecter l\'intervalle de remplacement (carnet d\'entretien)',
      'En cas de rupture : ne PAS essayer de redémarrer, remiser le véhicule',
      'Diagnostic complet avant toute réparation (dépôt de culasse obligatoire)',
    ],
    cost: '800€ – 3000€+ (réparation du moteur)'
  },
  {
    id: 'pompe_huile',
    icon: '🛢️',
    name: 'Pression d\'huile insuffisante',
    severity: 'critical',
    severityLabel: 'Sévérité : CRITIQUE',
    symptoms: [
      'Voyant pression d\'huile (lampe rouge) allumé',
      'Bruit de cliquetis métallique grave',
      'Perte de puissance',
      'Bruit de "cognement" en accélération',
    ],
    cascade: ['Manque pression huile', 'Lubrification insuffisante', 'Frottements métal/métal', 'Surchauffe pièces', 'Grippement moteur'],
    explanation: 'L\'huile est le sang du moteur. Sans pression suffisante, les paliers, bielles et arbre à cames ne sont plus lubrifiés. La chaleur et les frottements font fondre les coussinets. Le moteur peut gripper en moins d\'une minute.',
    solutions: [
      'ARRÊT IMMÉDIAT du moteur — couper le contact',
      'Vérifier le niveau d\'huile (peut être simplement vide)',
      'Vérifier l\'état de la pompe à huile et du filtre',
      'Ne pas redémarrer avant diagnostic',
    ],
    cost: '50€ – 5000€+ (selon l\'étendue des dommages)'
  },
  {
    id: 'injecteur',
    icon: '💉',
    name: 'Injecteur encrassé / défaillant',
    severity: 'medium',
    severityLabel: 'Sévérité : Moyenne',
    symptoms: [
      'Démarrage difficile à froid',
      'Consommation de carburant augmentée',
      'Hésitations à l\'accélération',
      'Odeur d\'essence à l\'échappement',
      'Fumée noire ou blanche selon le défaut',
    ],
    cascade: ['Injecteur bouché', 'Dosage incorrect', 'Combustion incomplète', 'Perte rendement', 'Surconsommation + pollution'],
    explanation: 'Un injecteur bouché ne pulvérise pas correctement le carburant. La combustion devient irrégulière. Un injecteur fuyard laisse du carburant s\'écouler en continu : le mélange est trop riche, les émissions explosent et le pot catalytique peut être endommagé.',
    solutions: [
      'Nettoyage des injecteurs (produit ajouté au carburant ou nettoyage ultrasonique)',
      'Remplacement des injecteurs si nettoyage insuffisant',
      'Contrôle du système d\'injection basse/haute pression',
    ],
    cost: '100€ – 600€ (nettoyage à remplacement)'
  },
  {
    id: 'joint_culasse',
    icon: '🔩',
    name: 'Joint de culasse percé / claqué',
    severity: 'critical',
    severityLabel: 'Sévérité : CRITIQUE',
    symptoms: [
      'Fumée blanche (eau) ou bleue (huile) à l\'échappement',
      'Niveaux d\'eau et d\'huile qui baissent sans fuite visible',
      'Huile mayonnaise (émulsion eau + huile, couleur crème)',
      'Bulles dans le vase d\'expansion',
      'Surchauffe répétée du moteur',
    ],
    cascade: ['Joint claqué', 'Communication eau/huile/chambre', 'Liquide dans cylindre', 'Hydrolock possible', 'Destruction pistons/bielles'],
    explanation: 'Le joint de culasse assure l\'étanchéité entre le bloc-moteur et la culasse. Sa défaillance crée des chemins parasites entre les circuits d\'eau, d\'huile et les chambres de combustion. Si de l\'eau entre dans un cylindre (hydrolock), le piston ne peut se comprimer — la bielle casse instantanément.',
    solutions: [
      'NE PAS rouler — risque d\'hydrolock et destruction moteur',
      'Remplacement du joint de culasse (opération lourde, dépose culasse)',
      'Vérification planéité culasse et bloc-moteur',
      'Remplacement joint + boulons (usage unique)',
    ],
    cost: '600€ – 2000€ (main d\'œuvre lourde)'
  },
];

// ── DONNÉES CYCLE 4 TEMPS ─────────────────────────
const CYCLE_DATA = [
  {
    badge: '⬇️ Temps 1 : Admission',
    title: 'Admission — Le moteur "inspire"',
    desc: 'Imaginez votre moteur comme un être vivant qui respire. Pendant ce temps, il <strong>inspire</strong> son mélange air-carburant.',
    status: ['🔓 OUVERTE', '🔒 FERMÉE', '⬇️ DESCEND', '💤 INACTIVE'],
    fact: 'La quantité de mélange admise détermine directement la puissance développée ! C\'est le principe du papillon des gaz.',
    pistonPos: 140, intakeOpen: true, exhaustOpen: false, sparkActive: false, gasMix: true, flame: false, exhaust: false
  },
  {
    badge: '⬆️ Temps 2 : Compression',
    title: 'Compression — Le moteur "serre les dents"',
    desc: 'Le mélange est piégé et <strong>comprimé</strong> jusqu\'à 1/10ème de son volume initial. La pression monte à 10-15 bars.',
    status: ['🔒 FERMÉE', '🔒 FERMÉE', '⬆️ MONTE', '💤 INACTIVE'],
    fact: 'Plus le rapport de compression est élevé, meilleure est l\'efficacité thermique. Les moteurs diesel compressent jusqu\'à 22:1 !',
    pistonPos: 10, intakeOpen: false, exhaustOpen: false, sparkActive: false, gasMix: true, flame: false, exhaust: false
  },
  {
    badge: '💥 Temps 3 : Combustion',
    title: 'Combustion — Le moteur "frappe" !',
    desc: 'La bougie crée une <strong>étincelle</strong> au moment précis. La combustion génère une pression de 50-70 bars qui repousse violemment le piston.',
    status: ['🔒 FERMÉE', '🔒 FERMÉE', '⬇️ REPOUSSE', '⚡ ÉTINCELLE !'],
    fact: 'C\'est le seul temps "moteur" — les 3 autres temps sont passifs. Toute la puissance vient de cette fraction de seconde !',
    pistonPos: 140, intakeOpen: false, exhaustOpen: false, sparkActive: true, gasMix: false, flame: true, exhaust: false
  },
  {
    badge: '⬆️ Temps 4 : Échappement',
    title: 'Échappement — Le moteur "expire"',
    desc: 'La soupape d\'échappement s\'ouvre, le piston remonte et <strong>chasse</strong> les gaz brûlés vers le pot d\'échappement.',
    status: ['🔒 FERMÉE', '🔓 OUVERTE', '⬆️ MONTE', '💤 INACTIVE'],
    fact: 'Un catalyseur dans le pot d\'échappement neutralise jusqu\'à 99% des polluants avant qu\'ils atteignent l\'atmosphère !',
    pistonPos: 10, intakeOpen: false, exhaustOpen: true, sparkActive: false, gasMix: false, flame: false, exhaust: true
  }
];

// ── STATE ─────────────────────────────────────────
const STATE = {
  completed: JSON.parse(localStorage.getItem('meca_completed') || '[]'),
  xp: parseInt(localStorage.getItem('meca_xp') || '0'),
  theme: localStorage.getItem('meca_theme') || 'dark',
  quizScores: JSON.parse(localStorage.getItem('meca_quiz_scores') || '{}'),
};

const BADGES = [
  { id: 'first_module', emoji: '🎯', label: 'Première leçon', condition: s => s.completed.length >= 1 },
  { id: 'debutant', emoji: '🌱', label: 'Débutant confirmé', condition: s => s.completed.filter(id => [1,2,3].includes(id)).length >= 3 },
  { id: 'halfway', emoji: '⚡', label: 'Halfway', condition: s => s.completed.length >= 4 },
  { id: 'intermediaire', emoji: '🔧', label: 'Intermédiaire', condition: s => s.completed.filter(id => [4,5].includes(id)).length >= 2 },
  { id: 'avance', emoji: '🏎️', label: 'Avancé', condition: s => s.completed.filter(id => [6,7].includes(id)).length >= 2 },
  { id: 'expert', emoji: '🔬', label: 'Expert', condition: s => s.completed.includes(8) },
  { id: 'completionist', emoji: '🏆', label: 'Complétionniste', condition: s => s.completed.length >= 8 },
  { id: 'quiz_master', emoji: '🎓', label: 'Quiz Master', condition: s => Object.values(s.quizScores).some(sc => sc === 100) },
  { id: 'xp_500', emoji: '⚡', label: '500 XP', condition: s => s.xp >= 500 },
  { id: 'curious', emoji: '🔍', label: 'Curieux', condition: s => s.completed.length >= 2 },
  { id: 'persistent', emoji: '💪', label: 'Persévérant', condition: s => s.completed.length >= 6 },
  { id: 'mechanic', emoji: '🛠️', label: 'Mécanicien', condition: s => s.completed.length >= 5 },
];

// ── SAVE STATE ────────────────────────────────────
function saveState() {
  localStorage.setItem('meca_completed', JSON.stringify(STATE.completed));
  localStorage.setItem('meca_xp', STATE.xp.toString());
  localStorage.setItem('meca_theme', STATE.theme);
  localStorage.setItem('meca_quiz_scores', JSON.stringify(STATE.quizScores));
}

// ── TOAST ─────────────────────────────────────────
function showToast(msg, type = 'info', duration = 3500) {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = msg;
  container.appendChild(toast);
  setTimeout(() => {
    toast.classList.add('hide');
    setTimeout(() => toast.remove(), 400);
  }, duration);
}

// ── LOADER ────────────────────────────────────────
function initLoader() {
  const fill = document.getElementById('loaderFill');
  const loader = document.getElementById('loader');
  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.random() * 15 + 5;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      setTimeout(() => loader.classList.add('hidden'), 300);
    }
    fill.style.width = progress + '%';
  }, 120);
}

// ── THEME ─────────────────────────────────────────
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  document.getElementById('themeIcon').textContent = theme === 'dark' ? '☀️' : '🌙';
  STATE.theme = theme;
  saveState();
}
document.getElementById('themeToggle').addEventListener('click', () => {
  applyTheme(STATE.theme === 'dark' ? 'light' : 'dark');
});

// ── HEADER SCROLL ──────────────────────────────────
window.addEventListener('scroll', () => {
  const header = document.getElementById('siteHeader');
  header.classList.toggle('scrolled', window.scrollY > 20);
});

// ── SIDEBAR ───────────────────────────────────────
const sidebar = document.getElementById('sidebar');
const overlayBg = document.getElementById('overlayBg');
document.getElementById('burgerBtn').addEventListener('click', () => {
  sidebar.classList.add('open');
  overlayBg.classList.add('show');
});
document.getElementById('sidebarClose').addEventListener('click', closeSidebar);
overlayBg.addEventListener('click', closeSidebar);
function closeSidebar() {
  sidebar.classList.remove('open');
  overlayBg.classList.remove('show');
}
sidebar.querySelectorAll('.sidebar-link').forEach(l => l.addEventListener('click', closeSidebar));

// ── PARTICLES ─────────────────────────────────────
function initParticles() {
  const container = document.getElementById('heroParticles');
  for (let i = 0; i < 40; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.left = Math.random() * 100 + '%';
    p.style.animationDuration = (Math.random() * 10 + 6) + 's';
    p.style.animationDelay = (Math.random() * 8) + 's';
    p.style.width = p.style.height = (Math.random() * 3 + 1) + 'px';
    p.style.opacity = Math.random() * 0.6;
    container.appendChild(p);
  }
}

// ── PROGRESS ──────────────────────────────────────
function updateProgress() {
  const total = MODULES.length;
  const done = STATE.completed.length;
  const pct = Math.round((done / total) * 100);
  document.getElementById('progressFill').style.width = pct + '%';
  document.getElementById('progPercent').textContent = `${done} / ${total} modules`;
  document.getElementById('globalProgressLabel').textContent = pct + '%';
  document.getElementById('xpCounter').textContent = STATE.xp;
  const ring = document.getElementById('ringProgress');
  const offset = 88 - (88 * pct / 100);
  ring.style.strokeDashoffset = offset;
  const fpf = document.getElementById('footerProgressFill');
  if (fpf) fpf.style.width = pct + '%';
  const fpt = document.getElementById('footerProgressText');
  if (fpt) fpt.textContent = pct + '% complété';
}

// ── BADGES ────────────────────────────────────────
function checkBadges(silent = false) {
  const earned = BADGES.filter(b => b.condition(STATE));
  const badgesGrid = document.getElementById('badgesGrid');
  if (badgesGrid) {
    badgesGrid.innerHTML = '';
    BADGES.forEach(b => {
      const isEarned = b.condition(STATE);
      const el = document.createElement('div');
      el.className = 'badge-item ' + (isEarned ? 'earned' : 'locked');
      el.title = b.label + (isEarned ? ' ✅' : ' (non débloqué)');
      el.textContent = b.emoji;
      badgesGrid.appendChild(el);
    });
  }
  if (!silent) {
    const savedBadges = JSON.parse(localStorage.getItem('meca_badges') || '[]');
    earned.forEach(b => {
      if (!savedBadges.includes(b.id)) {
        showToast(`🏆 Nouveau badge : <strong>${b.label}</strong> ${b.emoji}`, 'badge', 5000);
      }
    });
    localStorage.setItem('meca_badges', JSON.stringify(earned.map(b => b.id)));
  }
}

// ── MODULES GRID ──────────────────────────────────
function renderModules() {
  const grid = document.getElementById('modulesGrid');
  grid.innerHTML = '';
  MODULES.forEach((mod, idx) => {
    const isCompleted = STATE.completed.includes(mod.id);
    const isLocked = mod.prereq && !STATE.completed.includes(mod.prereq);
    const card = document.createElement('div');
    card.className = 'module-card' + (isCompleted ? ' completed' : '') + (isLocked ? ' locked' : '');
    const quizScore = STATE.quizScores[mod.id];
    card.innerHTML = `
      <div class="module-level-badge level-${mod.level}">${mod.levelLabel}</div>
      ${isCompleted ? '<div class="module-completed-badge">✅</div>' : ''}
      ${isLocked ? '<div class="module-lock-icon">🔒</div>' : ''}
      <span class="module-icon">${mod.icon}</span>
      <div class="module-title">Module ${mod.id} — ${mod.title}</div>
      <div class="module-desc">${mod.description}</div>
      <div class="module-meta">
        <span>⏱️ ${mod.time}</span>
        <span>⚡ ${mod.xp} XP</span>
        ${quizScore !== undefined ? `<span>🎯 ${quizScore}%</span>` : ''}
      </div>
      <div class="module-progress-mini"><div class="module-progress-mini-fill" style="width:${isCompleted ? 100 : 0}%"></div></div>
    `;
    if (!isLocked) {
      card.addEventListener('click', () => openModuleModal(mod));
    } else {
      card.addEventListener('click', () => {
        showToast(`🔒 Complétez d'abord le Module ${mod.prereq} pour débloquer celui-ci !`, 'info');
      });
    }
    grid.appendChild(card);
  });
}

// ── MODULE MODAL ──────────────────────────────────
let currentModule = null;
let quizAnswered = {};
let quizScore = 0;

function openModuleModal(mod) {
  currentModule = mod;
  quizAnswered = {};
  quizScore = 0;
  const overlay = document.getElementById('moduleModalOverlay');
  const content = document.getElementById('modalContent');
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
  const isCompleted = STATE.completed.includes(mod.id);
  content.innerHTML = `
    <div class="modal-header">
      <div class="modal-module-num">Module ${mod.id} / ${MODULES.length}</div>
      <h2 class="modal-title">${mod.icon} ${mod.title}</h2>
      <div class="modal-meta-row">
        <span class="modal-meta-item">⏱️ ${mod.time}</span>
        <span class="modal-meta-item">⚡ ${mod.xp} XP</span>
        <span class="modal-meta-item"><span class="module-level-badge level-${mod.level}" style="display:inline-block;margin:0">${mod.levelLabel}</span></span>
      </div>
    </div>
    <div class="objectives-box">
      <h4>🎯 Objectifs d'apprentissage</h4>
      <ul>${mod.objectives.map(o => `<li>${o}</li>`).join('')}</ul>
    </div>
    <div class="content-section">
      <h3>📖 Introduction</h3>
      ${mod.content}
    </div>
    <div class="content-section">
      <h3>🔩 Composants clés</h3>
      <div class="parts-grid">
        ${mod.parts.map(p => `
          <div class="part-card">
            <span class="part-emoji">${p.emoji}</span>
            <div class="part-name">${p.name}</div>
            <div class="part-simple">${p.simple}</div>
            <div class="part-symptoms"><strong>⚠️ Pannes :</strong> ${p.symptoms}</div>
          </div>
        `).join('')}
      </div>
    </div>
    <div class="quiz-section" id="quizSection">
      <h3>🧪 Quiz de validation</h3>
      ${mod.quiz.map((q, qi) => `
        <div class="quiz-question" id="question_${qi}">
          <div class="quiz-question-text">${qi + 1}. ${q.q}</div>
          <div class="quiz-options">
            ${q.options.map((opt, oi) => `
              <button class="quiz-option" onclick="answerQuiz(${qi}, ${oi}, ${q.correct})" data-qi="${qi}" data-oi="${oi}">
                <span>${['A','B','C','D'][oi]}</span> ${opt}
              </button>
            `).join('')}
          </div>
          <div class="quiz-feedback" id="feedback_${qi}"></div>
        </div>
      `).join('')}
      <div class="quiz-score" id="quizScoreBox">
        <div class="quiz-score-num" id="quizScoreNum">0%</div>
        <p id="quizScoreMsg"></p>
      </div>
    </div>
    <button class="btn btn-success complete-module-btn" id="completeBtn" onclick="completeModule(${mod.id})" ${isCompleted ? '' : 'disabled style="opacity:.5"'}>
      ${isCompleted ? '✅ Module déjà complété !' : '✅ Marquer comme terminé'}
    </button>
  `;
}

function answerQuiz(qi, chosen, correct) {
  if (quizAnswered[qi] !== undefined) return;
  quizAnswered[qi] = chosen;
  const mod = currentModule;
  const q = mod.quiz[qi];
  const buttons = document.querySelectorAll(`[data-qi="${qi}"]`);
  buttons.forEach((btn, i) => {
    btn.classList.add('disabled');
    if (i === correct) btn.classList.add('correct');
    else if (i === chosen && chosen !== correct) btn.classList.add('wrong');
  });
  const feedback = document.getElementById(`feedback_${qi}`);
  const isRight = chosen === correct;
  if (isRight) quizScore++;
  feedback.className = 'quiz-feedback show ' + (isRight ? 'correct' : 'wrong');
  feedback.innerHTML = isRight
    ? `✅ <strong>Bravo !</strong> ${q.explanation}`
    : `❌ <strong>Pas tout à fait.</strong> ${q.explanation}`;
  if (Object.keys(quizAnswered).length === mod.quiz.length) {
    const pct = Math.round((quizScore / mod.quiz.length) * 100);
    STATE.quizScores[mod.id] = pct;
    saveState();
    const scoreBox = document.getElementById('quizScoreBox');
    const scoreNum = document.getElementById('quizScoreNum');
    const scoreMsg = document.getElementById('quizScoreMsg');
    scoreBox.classList.add('show');
    scoreNum.textContent = pct + '%';
    scoreNum.style.color = pct >= 80 ? 'var(--green)' : pct >= 50 ? 'var(--gold)' : 'var(--accent)';
    const msgs = pct === 100
      ? '🌟 Score parfait ! Vous maîtrisez ce module !'
      : pct >= 80
        ? '🎉 Excellent ! Module validé avec succès !'
        : pct >= 50
          ? '👍 Bien ! Relisez les points ratés et retentez !'
          : '📚 Revoyez le cours, vous pouvez faire mieux !';
    scoreMsg.textContent = msgs;
    if (pct >= 70) {
      document.getElementById('completeBtn').disabled = false;
      document.getElementById('completeBtn').style.opacity = '1';
    }
    checkBadges();
  }
}

function completeModule(id) {
  if (!STATE.completed.includes(id)) {
    STATE.completed.push(id);
    const mod = MODULES.find(m => m.id === id);
    STATE.xp += mod.xp;
    saveState();
    renderModules();
    updateProgress();
    checkBadges();
    showToast(`🎉 Module "${mod.title}" terminé ! +${mod.xp} XP`, 'success', 4000);
    if (STATE.completed.length === MODULES.length) {
      setTimeout(() => showToast('🏆 Félicitations ! Vous avez complété TOUS les modules ! Récupérez votre certificat !', 'badge', 6000), 1500);
    }
  }
  document.getElementById('completeBtn').textContent = '✅ Module complété !';
  document.getElementById('completeBtn').disabled = true;
}

document.getElementById('modalClose').addEventListener('click', () => {
  document.getElementById('moduleModalOverlay').classList.remove('open');
  document.body.style.overflow = '';
  currentModule = null;
  renderModules();
});
document.getElementById('moduleModalOverlay').addEventListener('click', e => {
  if (e.target === e.currentTarget) {
    document.getElementById('moduleModalOverlay').classList.remove('open');
    document.body.style.overflow = '';
    currentModule = null;
    renderModules();
  }
});

// ── CYCLE 4 TEMPS ─────────────────────────────────
let currentStep = 0;
let cycleInterval = null;
let isPlaying = false;
let cycleSpeed = 1;

function renderCycleStep(step) {
  const data = CYCLE_DATA[step];
  document.querySelectorAll('.cycle-step').forEach((el, i) => {
    el.classList.toggle('active', i === step);
  });
  const intake = document.getElementById('intakeValve');
  const exhaust = document.getElementById('exhaustValve');
  const spark = document.getElementById('sparkFlash');
  const piston = document.getElementById('pistonVis');
  const gasMix = document.getElementById('gasMix');
  const flame = document.getElementById('flameEffect');
  const exhaustSmoke = document.getElementById('exhaustSmoke');
  const crank = document.getElementById('crankCircle');
  intake.classList.toggle('open', data.intakeOpen);
  exhaust.classList.toggle('open', data.exhaustOpen);
  spark.classList.toggle('active', data.sparkActive);
  piston.style.bottom = data.pistonPos + 'px';
  gasMix.classList.toggle('visible', data.gasMix);
  flame.classList.toggle('active', data.flame);
  exhaustSmoke.classList.toggle('visible', data.exhaust);
  if (isPlaying) crank.classList.add('spinning');
  else crank.classList.remove('spinning');
  const badge = document.getElementById('cycleBadge');
  const detail = document.getElementById('cycleDetail');
  if (badge) badge.textContent = data.badge;
  if (detail) {
    detail.innerHTML = `
      <h3>${data.title}</h3>
      <p>${data.desc}</p>
      <ul>
        <li>🟢 Soupape admission : <strong>${data.status[0]}</strong></li>
        <li>🔴 Soupape échappement : <strong>${data.status[1]}</strong></li>
        <li>🔵 Piston : <strong>${data.status[2]}</strong></li>
        <li>⚡ Bougie : <strong>${data.status[3]}</strong></li>
      </ul>
      <div class="fun-fact">💡 <strong>Le saviez-vous ?</strong> ${data.fact}</div>
    `;
  }
}

function nextStep() {
  currentStep = (currentStep + 1) % 4;
  renderCycleStep(currentStep);
}
function prevStep() {
  currentStep = (currentStep - 1 + 4) % 4;
  renderCycleStep(currentStep);
}

document.getElementById('cycleNextBtn').addEventListener('click', () => { nextStep(); });
document.getElementById('cyclePrevBtn').addEventListener('click', () => { prevStep(); });
document.getElementById('cyclePlayBtn').addEventListener('click', () => {
  isPlaying = !isPlaying;
  const btn = document.getElementById('cyclePlayBtn');
  btn.textContent = isPlaying ? '⏸ Pause' : '▶ Animer';
  if (isPlaying) {
    document.getElementById('crankCircle').classList.add('spinning');
    cycleInterval = setInterval(() => nextStep(), Math.round(2000 / cycleSpeed));
  } else {
    clearInterval(cycleInterval);
    document.getElementById('crankCircle').classList.remove('spinning');
  }
});
document.getElementById('speedRange').addEventListener('input', e => {
  cycleSpeed = parseFloat(e.target.value);
  document.getElementById('speedLabel').textContent = cycleSpeed + 'x';
  if (isPlaying) {
    clearInterval(cycleInterval);
    cycleInterval = setInterval(() => nextStep(), Math.round(2000 / cycleSpeed));
  }
});
document.querySelectorAll('.cycle-step').forEach(el => {
  el.addEventListener('click', () => {
    currentStep = parseInt(el.dataset.step);
    renderCycleStep(currentStep);
  });
});

// ── SIMULATEUR ────────────────────────────────────
function renderFailures() {
  const list = document.getElementById('failureList');
  list.innerHTML = '';
  FAILURES.forEach(f => {
    const btn = document.createElement('button');
    btn.className = 'failure-btn';
    btn.innerHTML = `<span class="fail-icon">${f.icon}</span><span>${f.name}</span>`;
    btn.addEventListener('click', () => showFailure(f, btn));
    list.appendChild(btn);
  });
}

function showFailure(f, btn) {
  document.querySelectorAll('.failure-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const result = document.getElementById('simulatorResult');
  result.innerHTML = `
    <div class="sim-result-card">
      <div class="sim-result-header">
        <div class="sim-result-icon">${f.icon}</div>
        <div>
          <div class="sim-result-title">${f.name}</div>
          <span class="sim-severity severity-${f.severity}">${f.severityLabel}</span>
        </div>
      </div>
      <div class="sim-section">
        <div class="sim-section-title">⚠️ Symptômes observables</div>
        <ul class="sim-symptoms">${f.symptoms.map(s => `<li>${s}</li>`).join('')}</ul>
      </div>
      <div class="sim-section">
        <div class="sim-section-title">🔗 Réaction en cascade</div>
        <div class="sim-cascade">
          ${f.cascade.map((c, i) => `
            <span class="cascade-item">${c}</span>
            ${i < f.cascade.length - 1 ? '<span class="cascade-arrow">→</span>' : ''}
          `).join('')}
        </div>
      </div>
      <div class="sim-section">
        <div class="sim-section-title">📖 Explication technique</div>
        <p style="font-size:.875rem;color:var(--text-muted);line-height:1.7">${f.explanation}</p>
      </div>
      <div class="sim-section">
        <div class="sim-section-title">✅ Solutions recommandées</div>
        <ul class="sim-solutions">${f.solutions.map(s => `<li>${s}</li>`).join('')}</ul>
      </div>
      <div class="sim-section">
        <div class="sim-section-title">💰 Coût de réparation estimé</div>
        <div class="sim-cost">${f.cost}</div>
      </div>
    </div>
  `;
}

// ── GLOSSAIRE ─────────────────────────────────────
function renderGlossary(filter = '') {
  const grid = document.getElementById('glossaryGrid');
  grid.innerHTML = '';
  const sorted = [...GLOSSARY].sort((a, b) => a.term.localeCompare(b.term));
  sorted.forEach(item => {
    const matches = !filter ||
      item.term.toLowerCase().includes(filter.toLowerCase()) ||
      item.def.toLowerCase().includes(filter.toLowerCase()) ||
      item.cat.toLowerCase().includes(filter.toLowerCase());
    const card = document.createElement('div');
    card.className = 'glossary-card' + (matches ? '' : ' glossary-hidden');
    card.innerHTML = `
      <div class="glossary-term">${item.term} <span class="glossary-phonetic">${item.phonetic}</span></div>
      <div class="glossary-def">${item.def}</div>
      <span class="glossary-category">${item.cat}</span>
    `;
    grid.appendChild(card);
  });
}

document.getElementById('glossarySearch').addEventListener('input', e => {
  renderGlossary(e.target.value);
});

// ── CERTIFICAT ────────────────────────────────────
function openCertificate() {
  document.getElementById('certOverlay').classList.add('open');
  const dateEl = document.getElementById('certDate');
  const now = new Date();
  dateEl.textContent = now.toLocaleDateString('fr-FR', { day: '2-digit', month: 'long', year: 'numeric' });
  const moduleList = document.getElementById('certModuleList');
  moduleList.innerHTML = STATE.completed
    .map(id => MODULES.find(m => m.id === id))
    .filter(Boolean)
    .map(m => `<span class="cert-module-pill">${m.icon} ${m.title}</span>`)
    .join('');
}

function generateCertificate() {
  const nameInput = document.getElementById('certNameInput');
  const name = nameInput.value.trim() || 'Étudiant(e)';
  document.getElementById('certName').textContent = name;
  const totalScore = STATE.completed.length > 0
    ? Math.round(Object.values(STATE.quizScores).reduce((a, b) => a + b, 0) / Object.values(STATE.quizScores).length) + '%'
    : 'N/A';
  document.getElementById('certScore').textContent = totalScore;
  showToast('🎓 Certificat généré ! Vous pouvez l\'imprimer.', 'success');
}

function printCertificate() {
  window.print();
}

document.getElementById('certClose').addEventListener('click', () => {
  document.getElementById('certOverlay').classList.remove('open');
});

// ── RESSOURCES ────────────────────────────────────
function downloadResource(type) {
  const messages = {
    'guide-moteur': '📄 Guide complet en cours de génération… (démo)',
    'schema-moteur': '🗺️ Schéma haute résolution en préparation… (démo)',
    'flashcards': '🃏 Flashcards en cours de création… (démo)',
    'diagnostic': '📊 Tableau de diagnostic en cours… (démo)',
  };
  showToast(messages[type] || '📥 Téléchargement en cours…', 'info', 3000);
}

// ── NAV ACTIVE LINK ───────────────────────────────
function updateActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 100) current = s.id;
  });
  navLinks.forEach(l => {
    l.classList.toggle('active', l.getAttribute('href') === '#' + current);
  });
}
window.addEventListener('scroll', updateActiveNav);

// ── INIT ──────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  applyTheme(STATE.theme);
  initParticles();
  renderModules();
  updateProgress();
  checkBadges(true);
  renderCycleStep(0);
  renderFailures();
  renderGlossary();
});
