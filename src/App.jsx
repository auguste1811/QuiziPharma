import { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorker from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import './App.css';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker;

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

const DEFAULT_COURSES = [
  {
    id: 'somesth',
    title: 'Système Somesthésique',
    tag: 'Module 1 • Neurophysiologie',
    desc: 'Récepteurs tactiles, codage neuronal, proprioception & voies ascendantes.',
    color: '#6366f1',
    bgLight: '#eef2ff',
    icon: '🧠',
    isCustom: false,
    questions: [
      {
        q: "Où sont localisés les corps cellulaires des neurones sensitifs de 1er ordre (protoneurones) ?",
        options: [
          "Dans la corne dorsale de la moelle spinale",
          "Dans les ganglions des racines dorsales de la moelle spinale",
          "Dans le noyau ventral postérieur du thalamus",
          "Dans la corne ventrale de la moelle spinale"
        ],
        answer: 1,
        explanation: "Les protoneurones sensitifs ont leur corps cellulaire dans les ganglions spinaux (ganglions des racines dorsales)."
      },
      {
        q: "Quel type de fibres innerve les corpuscules de Pacini, Meissner, Ruffini et les disques de Merkel ?",
        options: [
          "Fibres Ia (72–120 m/s)",
          "Fibres Aβ (35–75 m/s)",
          "Fibres Aδ (5–30 m/s)",
          "Fibres C non myélinisées (0,5–2 m/s)"
        ],
        answer: 1,
        explanation: "Tous les mécanorécepteurs tactiles cutanés sont innervés par des fibres myélinisées Aβ à conduction rapide (35–75 m/s)."
      },
      {
        q: "Quelle est la caractéristique d'un potentiel récepteur lors de la transduction ?",
        options: [
          "Il obéit à la loi du tout ou rien",
          "C'est un potentiel gradué dont l'amplitude dépend de l'intensité du stimulus",
          "Il se propage sans atténuation jusqu'au thalamus",
          "Il nécessite toujours un neurotransmetteur"
        ],
        answer: 1,
        explanation: "Le potentiel récepteur est un potentiel gradué local qui déclenche des PA au niveau de la zone gâchette s'il dépasse le seuil."
      },
      {
        q: "Comment se traduit la sommation temporelle dans le codage de l'intensité ?",
        options: [
          "Recrutement d'un plus grand nombre de récepteurs voisins",
          "Augmentation de la fréquence des potentiels d'action sur un même neurone",
          "Augmentation de l'amplitude de chaque potentiel d'action",
          "Passage d'une fibre C à une fibre Aβ"
        ],
        answer: 1,
        explanation: "L'intensité est codée par la fréquence des PA sur une fibre (sommation temporelle) et le nombre de récepteurs recrutés (sommation spatiale)."
      },
      {
        q: "Quelle proposition caractérise les récepteurs phasiques ?",
        options: [
          "Ils s'adaptent lentement et déchargent tant que le stimulus est maintenu",
          "Ils codent uniquement la douleur chronique",
          "Ils s'adaptent rapidement et répondent aux variations d'intensité (réponses ON et OFF)",
          "Ils sont dépourvus de zone gâchette"
        ],
        answer: 2,
        explanation: "Les récepteurs phasiques (ex. Pacini, Meissner) s'inactivent si le stimulus est constant et signalent uniquement le début (ON) et la fin (OFF)."
      },
      {
        q: "Quel mécanisme nerveux améliore la précision spatiale en limitant la dispersion latérale ?",
        options: [
          "La divergence synaptique",
          "L'inhibition latérale",
          "La coactivation α-γ",
          "L'adaptation lente"
        ],
        answer: 1,
        explanation: "L'inhibition latérale accentue le contraste entre le centre stimulé et la périphérie, affinant la discrimination spatiale."
      },
      {
        q: "Quel mécanorécepteur cutané possède un champ récepteur étroit et une adaptation lente ?",
        options: [
          "Corpuscule de Pacini",
          "Corpuscule de Meissner",
          "Disque de Merkel",
          "Corpuscule de Ruffini"
        ],
        answer: 2,
        explanation: "Merkel = champ étroit + adaptation lente. Meissner = champ étroit + rapide. Ruffini = champ large + lente. Pacini = champ large + rapide."
      },
      {
        q: "Combien de racines dorsales adjacentes doivent être lésées pour abolir totalement la sensibilité d'un dermatome ?",
        options: [
          "1 seule racine dorsale",
          "2 racines dorsales adjacentes",
          "3 racines dorsales adjacentes",
          "Toutes les racines d'un plexus"
        ],
        answer: 2,
        explanation: "À cause du fort chevauchement des dermatomes, il faut la lésion de 3 racines dorsales consécutives pour perdre toute sensation."
      },
      {
        q: "Concernant les fuseaux neuromusculaires, quelle affirmation est exacte ?",
        options: [
          "Les afférences primaires Ia forment des terminaisons en bouquet aux extrémités",
          "La région centrale des fibres intrafusales est riche en myofilaments",
          "Les motoneurones γ innervent les extrémités contractiles des fibres intrafusales",
          "Les muscles extra-oculaires en sont particulièrement riches"
        ],
        answer: 2,
        explanation: "Les motoneurones γ innervent les extrémités contractiles des fibres intrafusales pour maintenir leur tension lors de la contraction (coactivation α-γ)."
      },
      {
        q: "Quel est le rôle du réflexe myotatique inverse (organes tendineux de Golgi) ?",
        options: [
          "Contracter le muscle étiré via les fibres Ia",
          "Inhiber le motoneurone α lors d'une tension excessive via les fibres Ib",
          "Maintenir la sensibilité du fuseau lors d'une contraction",
          "Détecter les vibrations dans les tendons"
        ],
        answer: 1,
        explanation: "Une forte tension active les fibres Ib, stimulant un interneurone inhibiteur qui freine le motoneurone α pour protéger le muscle."
      },
      {
        q: "Où décussent les axones de la voie lemniscale (cordon postérieur) ?",
        options: [
          "Dès leur entrée dans la moelle spinale",
          "Au niveau du bulbe rachidien (deutoneurones formant le lemniscus médian)",
          "Au niveau du thalamus",
          "Ils ne décussent jamais"
        ],
        answer: 1,
        explanation: "Le 1er neurone monte jusqu'au bulbe rachidien où le 2nd neurone décusse pour former le lemniscus médian."
      },
      {
        q: "Quelles modalités sont véhiculées par la voie spino-thalamique (extra-lemniscale) ?",
        options: [
          "Proprioception consciente et vibrations fines",
          "Douleur, température et pression/toucher grossier",
          "Uniquement la proprioception inconsciente",
          "Sensibilité de la face et des dents"
        ],
        answer: 1,
        explanation: "La voie spino-thalamique véhicule la douleur, la température et le toucher/pression grossier (décussation dès la moelle spinale)."
      },
      {
        q: "Quelle est la particularité des voies spino-cérébelleuses (proprioception inconsciente) ?",
        options: [
          "Elles comportent 3 neurones avec relais thalamique",
          "Elles ne comportent que 2 neurones et se terminent dans le cervelet",
          "Elles empruntent le nerf trijumeau (V)",
          "Elles sont constituées de fibres C"
        ],
        answer: 1,
        explanation: "Les voies spino-cérébelleuses ne comportent que 2 neurones et projettent directement vers le cortex cérébelleux."
      },
      {
        q: "Quelle voie assure le relais de la sensibilité somatique de la face, des dents et des cavités orale et nasale ?",
        options: [
          "Le cordon postérieur",
          "La voie trigémino-thalamique (nerf trijumeau V)",
          "Le tractus spino-thalamique antérieur",
          "Le faisceau spino-cérébelleux postérieur"
        ],
        answer: 1,
        explanation: "La sensibilité de la face passe par le nerf trijumeau (V), fait relais dans le pont/bulbe et rejoint le thalamus via le tractus trigémino-thalamique."
      },
      {
        q: "Quel récepteur cutané possède une capsule en « lamelles d'oignon » sensible aux vibrations haute fréquence ?",
        options: [
          "Corpuscule de Ruffini",
          "Corpuscule de Meissner",
          "Corpuscule de Pacini",
          "Disque de Merkel"
        ],
        answer: 2,
        explanation: "Le corpuscule de Pacini, situé dans la profondeur du derme, possède une capsule lamellaire concentrique sensible aux vibrations rapides."
      }
    ]
  },
  {
    id: 'cardio',
    title: 'Physiologie Cardiovasculaire',
    tag: 'Module 2 • Hémodynamique',
    desc: 'Cycle cardiaque, loi de Frank-Starling, capillaires & baroréflexe.',
    color: '#e11d48',
    bgLight: '#fff1f2',
    icon: '❤️',
    isCustom: false,
    questions: [
      {
        q: "Comment sont disposés les organes périphériques dans la circulation systémique ?",
        options: [
          "En série, permettant un débit identique dans chaque organe",
          "En parallèle, permettant à tous les tissus de recevoir du sang hématosé",
          "En série avec la circulation pulmonaire dans le cœur gauche",
          "En parallèle avec les poumons"
        ],
        answer: 1,
        explanation: "La disposition en parallèle permet à chaque organe de recevoir du sang hématosé et de réguler indépendamment son débit local."
      },
      {
        q: "Quel rôle jouent les cellules myoendocrines du myocarde ?",
        options: [
          "Elles génèrent l'automatisme du nœud sinusal",
          "Elles sécrètent les peptides natriurétiques (ANP/BNP) régulant la volémie",
          "Elles forment la charpente fibreuse des valves",
          "Elles tapissent l'endocarde"
        ],
        answer: 1,
        explanation: "Les cellules myoendocrines produisent l'ANP et le BNP qui augmentent la diurèse et la natriurèse en cas d'hypervolémie."
      },
      {
        q: "À quoi correspond le premier bruit du cœur (B1, « toum ») ?",
        options: [
          "Fermeture des valves sigmoïdes",
          "Ouverture des valves atrio-ventriculaires",
          "Fermeture des valves atrio-ventriculaires (mitrale et tricuspide)",
          "Contraction des atriums"
        ],
        answer: 2,
        explanation: "B1 correspond à la fermeture des valves mitrale et tricuspide au début de la systole ventriculaire."
      },
      {
        q: "Sur un cycle cardiaque de 0,8 s au repos, quelle est la durée de la diastole cardiaque complète ?",
        options: ["0,1 s", "0,3 s", "0,4 s", "0,7 s"],
        answer: 2,
        explanation: "Cycle de 0,8 s = 0,1 s (systole atriale) + 0,3 s (systole ventriculaire) + 0,4 s (diastole générale)."
      },
      {
        q: "Quel est le rôle des cordages tendineux et des muscles papillaires ?",
        options: [
          "Ouvrir activement les valves sigmoïdes",
          "Empêcher le prolapsus des valves AV dans les atriums pendant la systole ventriculaire",
          "Assurer la conduction de l'influx",
          "Fermer les artères coronaires pendant la systole"
        ],
        answer: 1,
        explanation: "Ils retiennent les cuspides des valves AV pour éviter qu'elles ne se retournent dans l'atrium sous la pression ventriculaire."
      },
      {
        q: "Si le VTD = 135 mL, VTS = 65 mL et Fc = 70 bpm, que vaut le débit cardiaque (Qc) ?",
        options: ["4 550 mL/min", "4 900 mL/min", "7 000 mL/min", "9 450 mL/min"],
        answer: 1,
        explanation: "VES = 135 - 65 = 70 mL. Qc = 70 × 70 = 4 900 mL/min."
      },
      {
        q: "Qu'énonce la loi du cœur de Frank-Starling ?",
        options: [
          "Plus la postcharge augmente, plus le VES augmente",
          "Plus le VTD étire les fibres myocardiques, plus la contraction systolique est forte",
          "Le débit cardiaque est inversement proportionnel au retour veineux",
          "La fréquence cardiaque diminue avec l'étirement atrial"
        ],
        answer: 1,
        explanation: "L'augmentation du VTD (précharge) étire les cardiomyocytes et augmente la force de contraction, augmentant ainsi le VES."
      },
      {
        q: "Quelle proportion des résistances périphériques systémiques est due aux artérioles ?",
        options: ["Environ 10 %", "Environ 1/3", "Environ 2/3", "100 %"],
        answer: 2,
        explanation: "Les artérioles représentent les 2/3 des résistances périphériques grâce à leur capacité de vasoconstriction/vasodilatation."
      },
      {
        q: "Dans les échanges capillaires, quelle force attire l'eau vers l'intérieur du capillaire ?",
        options: [
          "La pression hydrostatique capillaire (35 mmHg)",
          "La pression oncotique capillaire (26 mmHg)",
          "La pression oncotique interstitielle (1 mmHg)",
          "La pression hydrostatique interstitielle"
        ],
        answer: 1,
        explanation: "La pression oncotique due aux protéines plasmatiques retient et attire l'eau dans le capillaire."
      },
      {
        q: "Quel est le bilan quotidien des échanges liquidiens capillaires ?",
        options: [
          "20 L filtrés et 20 L réabsorbés",
          "20 L filtrés, 17 L réabsorbés et 3 L drainés par le système lymphatique",
          "17 L filtrés et 20 L réabsorbés",
          "3 L filtrés et 17 L drainés par la lymphe"
        ],
        answer: 1,
        explanation: "20 L/j sortent côté artériel, 17 L/j rentrent côté veineux et les 3 L/j restants sont récupérés par la lymphe."
      },
      {
        q: "Comment fonctionne l'autorégulation myogénique lors d'une hausse de PA ?",
        options: [
          "L'étirement des artérioles contracte le muscle lisse, augmentant la résistance pour garder un débit constant",
          "L'étirement provoque une vasodilatation réflexe",
          "Elle dépend de la libération d'adrénaline",
          "Elle diminue la résistance locale"
        ],
        answer: 0,
        explanation: "↑ PA → étirement artériolaire → contraction myogénique → ↑ résistance → maintien d'un débit sanguin local constant."
      },
      {
        q: "Quel facteur métabolique local provoque une vasodilatation artériolaire à l'effort ?",
        options: [
          "Hausse de la PO2 et alcalose locale",
          "Baisse de la PO2, hausse de [H+], de lactate et de PCO2",
          "Libération d'endothéline",
          "Baisse du monoxyde d'azote (NO)"
        ],
        answer: 1,
        explanation: "La baisse de PO2 et l'accumulation de métabolites (H+, lactate, CO2) stimulent la vasodilatation (via le NO)."
      },
      {
        q: "Par quels nerfs les afférences des barorécepteurs rejoignent-ils le bulbe rachidien ?",
        options: [
          "Nerf trijumeau (V) et nerf facial (VII)",
          "Nerf glossopharyngien (IX, Hering) et nerf vague (X, Cyon)",
          "Nerf hypoglosse (XII) et nerf accessoire (XI)",
          "Uniquement le nerf vague (X)"
        ],
        answer: 1,
        explanation: "Sinus carotidien → nerf de Hering (IX). Crosse aortique → nerf de Cyon (X)."
      },
      {
        q: "Quelle est la réponse du baroréflexe face à une chute de la pression artérielle ?",
        options: [
          "↑ parasympathique, ↓ Fc et vasodilatation",
          "↓ parasympathique, ↑ sympathique, ↑ Fc, ↑ contractilité et vasoconstriction",
          "Inhibition du centre cardio-accélérateur",
          "Sécrétion massive d'ANP"
        ],
        answer: 1,
        explanation: "La baisse d'activité des barorécepteurs stimule le sympathique (↑ Fc, ↑ inotropisme, vasoconstriction) et inhibe le sympathique/parasympathique."
      },
      {
        q: "Quel est le vasoconstricteur endogène le plus puissant produit par l'endothélium ?",
        options: ["Le NO", "La prostacycline (PGI2)", "L'endothéline", "L'adénosine"],
        answer: 2,
        explanation: "L'endothéline est le plus puissant vasoconstricteur endogène connu."
      }
    ]
  },
  {
    id: 'renal',
    title: 'Physiologie Rénale',
    tag: 'Module 3 • Système Urinaire',
    desc: 'Néphron, filtration glomérulaire, DFG, tubules, SRAA & EPO.',
    color: '#0d9488',
    bgLight: '#f0fdfa',
    icon: '🫘',
    isCustom: false,
    questions: [
      {
        q: "Quelle est la localisation anatomique exacte des reins ?",
        options: [
          "Intrapéritonéale, entre T8 et T11",
          "Rétropéritonéale, entre D12 et L3, le rein gauche étant un peu plus haut que le droit",
          "Rétropéritonéale, entre L2 et S1, le rein droit étant plus haut",
          "Dans la cavité pelvienne"
        ],
        answer: 1,
        explanation: "Les reins sont rétropéritonéaux (D12–L3) et le rein droit est légèrement abaissé par le foie."
      },
      {
        q: "Comment appelle-t-on les prolongements du cortex situés entre les pyramides de Malpighi ?",
        options: [
          "Les papilles rénales",
          "Les colonnes rénales (de Bertin)",
          "Les calices mineurs",
          "Les corpuscules de Malpighi"
        ],
        answer: 1,
        explanation: "Les colonnes rénales (de Bertin) sont les travées de cortex s'insérant entre les pyramides médullaires."
      },
      {
        q: "Quel vaisseau succède directement au réseau capillaire du glomérule ?",
        options: [
          "La veine interlobulaire",
          "L'artériole glomérulaire efférente",
          "L'artère arquée",
          "La veine rénale"
        ],
        answer: 1,
        explanation: "Le glomérule est un réseau capillaire artériel situé entre l'artériole afférente et l'artériole efférente."
      },
      {
        q: "Quelles sont les trois couches de la membrane de filtration glomérulaire ?",
        options: [
          "Endothélium fenestré, membrane basale glomérulaire et fentes de filtration des podocytes",
          "Endothélium continu, média et adventice",
          "Feuillet pariétal, chambre glomérulaire et bordure en brosse",
          "Cellules mésangiales, cellules du lacis et macula densa"
        ],
        answer: 0,
        explanation: "Endothélium fenestré (70-80 nm) + membrane basale chargée négativement + pédicelles des podocytes."
      },
      {
        q: "Pourquoi l'albumine (~69 kDa) n'est-elle pas filtrée par le glomérule sain ?",
        options: [
          "Elle est réabsorbée dans le glomérule",
          "Sa taille approche le seuil (70 kDa) et sa charge négative est repoussée par la membrane basale",
          "Elle est dégradée par les podocytes",
          "Elle est liée aux hématies"
        ],
        answer: 1,
        explanation: "La membrane basale chargée négativement repousse électrostatiquement l'albumine (anionique) en plus de la barrière de taille."
      },
      {
        q: "Quelle est la particularité des néphrons juxtamédullaires (~15 %) ?",
        options: [
          "Ils sont dépourvus de glomérule",
          "Ils possèdent une anse de Henlé très longue plongeant profondément dans la médulla",
          "Ils sont situés dans les colonnes de Bertin",
          "Ils ne produisent pas de filtrat"
        ],
        answer: 1,
        explanation: "Leur longue anse de Henlé permet d'établir le gradient osmotique cortico-médullaire pour concentrer l'urine."
      },
      {
        q: "Quel segment tubulaire possède une bordure en brosse (microvillosités) et de nombreuses mitochondries ?",
        options: [
          "La branche descendante grêle",
          "Le tubule contourné proximal (TCP)",
          "Le tube collecteur de Bellini",
          "La capsule de Bowman"
        ],
        answer: 1,
        explanation: "Le TCP assure la majorité de la réabsorption grâce à sa bordure en brosse et ses nombreuses mitochondries."
      },
      {
        q: "Quels éléments composent l'appareil juxta-glomérulaire (AJG) ?",
        options: [
          "Podocytes, cellules mésangiales et capsule de Bowman",
          "Cellules granuleuses, macula densa et cellules du lacis",
          "TCP, branche ascendante large et tube collecteur",
          "Artère arquée, veine arquée et vasa recta"
        ],
        answer: 1,
        explanation: "Cellules granuleuses (rénine) + macula densa du TCD (capteur de NaCl) + cellules du lacis."
      },
      {
        q: "Si PCG = 60 mmHg, PU = 18 mmHg, ΠCG = 32 mmHg et ΠU = 0 mmHg, que vaut la pression d'ultrafiltration (PuF) ?",
        options: ["10 mmHg", "28 mmHg", "42 mmHg", "74 mmHg"],
        answer: 0,
        explanation: "PuF = (60 - 18) - (32 - 0) = 42 - 32 = 10 mmHg."
      },
      {
        q: "Avec un DPR de 660 mL/min et une fraction filtrée de 20 %, que vaut le DFG ?",
        options: [
          "66 mL/min",
          "125 à 132 mL/min (~180 L/jour)",
          "330 mL/min",
          "1 200 mL/min"
        ],
        answer: 1,
        explanation: "DFG = 0,20 × 660 ≈ 125–132 mL/min, soit environ 180 L de filtrat glomérulaire par jour."
      },
      {
        q: "Quel est le devenir du glucose filtré chez un sujet sain ?",
        options: [
          "50 % réabsorbé, 50 % excrété",
          "100 % réabsorbé dans le tubule (0 g/L dans l'urine)",
          "Non filtré par le glomérule",
          "Sécrété dans le tubule distal"
        ],
        answer: 1,
        explanation: "Le glucose est intégralement réabsorbé dans le TCP chez un sujet sain."
      },
      {
        q: "Lequel de ces déchets azotés n'est PAS réabsorbé par les tubules rénaux ?",
        options: [
          "L'urée (réabsorbée à 50 %)",
          "L'acide urique (réabsorbé à 99 %)",
          "La créatinine",
          "Les ions bicarbonates"
        ],
        answer: 2,
        explanation: "La créatinine n'est pas réabsorbée (et est légèrement sécrétée), ce qui permet d'évaluer le DFG."
      },
      {
        q: "Comment le rein régule-t-il l'équilibre acido-basique ?",
        options: [
          "Sécrétion de HCO3- et réabsorption de H+",
          "Réabsorption des ions bicarbonates (HCO3-) et sécrétion de protons (H+)",
          "Élimination du CO2 par diffusion",
          "Blocage de la filtration des acides"
        ],
        answer: 1,
        explanation: "Le rein réabsorbe les bicarbonates filtrés et sécrète des ions H+ (tamponnés notamment sous forme de NH4+)."
      },
      {
        q: "Sur quelle artériole l'angiotensine II agit-elle préférentiellement pour maintenir le DFG ?",
        options: [
          "L'artériole glomérulaire afférente",
          "L'artériole glomérulaire efférente",
          "L'artère arquée",
          "Les vasa recta"
        ],
        answer: 1,
        explanation: "La vasoconstriction de l'artériole efférente augmente la pression hydrostatique glomérulaire et maintient le DFG."
      },
      {
        q: "Quelles deux autres hormones sont produites/activées par le rein ?",
        options: [
          "Aldostérone et ADH",
          "Érythropoïétine (EPO) et calcitriol (vitamine D active)",
          "Angiotensinogène et cholécalciférol",
          "ANP et BNP"
        ],
        answer: 1,
        explanation: "Le rein synthétise l'EPO (érythropoïèse) et active la vitamine D en calcitriol (↑ calcémie)."
      }
    ]
  },
  {
    id: 'acides_bases',
    title: 'Acides, Bases, Polyacides & Ampholytes',
    tag: 'Module 4 • Chimie des Solutions',
    desc: 'pKa, effets inductifs, acides/bases forts & faibles, tampons et ampholytes.',
    color: '#d97706',
    bgLight: '#fffbeb',
    icon: '🧪',
    isCustom: false,
    questions: [
      {
        q: "Parmi les acides carboxyliques suivants, lequel est le plus fort (pKa le plus faible) ?",
        options: [
          "CH3-CH2-COOH (Acide propanoïque)",
          "CH2Cl-CH2-COOH (Acide 3-chloropropanoïque)",
          "CH3-CHCl-COOH (Acide 2-chloropropanoïque)",
          "CH3-COOH (Acide éthanoïque)"
        ],
        answer: 2,
        explanation: "Le chlore exerce un effet inductif attracteur (-I) qui stabilise la base conjuguée R-COO-. Cet effet décroît avec la distance et est maximal en position α (carbone 2)."
      },
      {
        q: "Concernant les définitions de Brönsted-Lowry et de Lewis, quelle affirmation est exacte ?",
        options: [
          "Un acide de Brönsted est un accepteur de doublet électronique",
          "Une base de Lewis possède obligatoirement un atome d'hydrogène mobile",
          "Al3+ ou BF3 sont des acides de Lewis car ils possèdent une lacune électronique",
          "Un acide de Lewis est toujours un acide au sens de Brönsted-Lowry"
        ],
        answer: 2,
        explanation: "Un acide de Lewis est un accepteur de doublet électronique possédant une orbitale vacante (ex. BF3, AlCl3), sans nécessairement posséder de proton H+."
      },
      {
        q: "À 60 °C, le produit ionique de l'eau vaut Ke = 10^-13. Quel est alors le pH de la neutralité chimique ?",
        options: [
          "pH = 7,0 (l'eau devient basique)",
          "pH = 6,5 (l'eau reste neutre)",
          "pH = 7,5 (l'eau devient acide)",
          "pH = 13,0"
        ],
        answer: 1,
        explanation: "La neutralité chimique est définie par [H3O+] = [OH-], soit pH = ½ pKe = 13 / 2 = 6,5. Le milieu reste parfaitement neutre."
      },
      {
        q: "Quelle est l'équation d'électroneutralité correcte pour une solution aqueuse de sulfate d'aluminium Al2(SO4)3 ?",
        options: [
          "[Al3+] + [H3O+] = [SO4^2-] + [OH-]",
          "3[Al3+] + [H3O+] = 2[SO4^2-] + [OH-]",
          "2[Al3+] + [H3O+] = 3[SO4^2-] + [OH-]",
          "3[Al3+] = 2[SO4^2-]"
        ],
        answer: 1,
        explanation: "Chaque ion Al3+ apporte 3 charges positives et chaque ion SO4^2- apporte 2 charges négatives, sans oublier les ions propres de l'eau (H3O+ et OH-)."
      },
      {
        q: "On dissout de l'acide phosphorique H3PO4 à une formalité F0 = 0,1 mol/L. Quelle relation exprime la conservation de la matière ?",
        options: [
          "F0 = [H3PO4] + [H2PO4-] + [HPO4^2-] + [PO4^3-]",
          "F0 = [H3PO4] + 2[H2PO4-] + 3[HPO4^2-]",
          "F0 = [H3O+] + [PO4^3-]",
          "F0 = [H3PO4] - [PO4^3-]"
        ],
        answer: 0,
        explanation: "La formalité F0 est la somme des concentrations à l'équilibre de toutes les formes acido-basiques issues de l'espèce introduite initialement."
      },
      {
        q: "Pour utiliser la formule simplifiée pH = -log(F0) d'un acide fort à 25 °C (à 0,05 unité près), quelle condition doit vérifier F0 ?",
        options: [
          "F0 > 10^-2 mol/L",
          "F0 > 2·10^-6 mol/L",
          "F0 < 10^-7 mol/L",
          "F0 > 10^-4 mol/L"
        ],
        answer: 1,
        explanation: "Lorsque F0 > 2·10^-6 mol/L, les ions OH- issus de l'autoprotolyse de l'eau sont négligeables devant les ions H3O+ apportés par l'acide fort."
      },
      {
        q: "On prépare une solution d'acide nitrique HNO3 (acide fort) de concentration F0 = 1,0·10^-8 mol/L à 25 °C. Quel est son pH ?",
        options: [
          "pH = 8,00",
          "pH = 7,00",
          "pH = 6,98",
          "pH = 6,00"
        ],
        answer: 2,
        explanation: "Un acide ne donne jamais un pH > 7. À très grande dilution, [H3O+]² - F0[H3O+] - Ke = 0 donne [H3O+] ≈ 1,05·10^-7 M, soit pH = 6,98."
      },
      {
        q: "Quel est le pH à 25 °C d'une solution aqueuse d'hydroxyde de baryum Ba(OH)2 (base forte totalement dissociée) à F0 = 5,0·10^-3 mol/L ?",
        options: [
          "pH = 2,30",
          "pH = 11,70",
          "pH = 12,00",
          "pH = 11,40"
        ],
        answer: 2,
        explanation: "La dissociation de Ba(OH)2 libère 2 moles d'ions OH- par mole dissoute : [OH-] = 2 × F0 = 1,0·10^-2 mol/L, d'où pH = 14 + log(10^-2) = 12,00."
      },
      {
        q: "On mélange 100 mL de HCl à 0,02 mol/L avec 100 mL de HBr à 0,04 mol/L. Quel est le pH du mélange ?",
        options: [
          "pH = 1,22",
          "pH = 1,52",
          "pH = 1,70",
          "pH = 2,00"
        ],
        answer: 1,
        explanation: "n(H3O+) = (0,1 × 0,02) + (0,1 × 0,04) = 0,006 mol dans V = 0,2 L, soit [H3O+] = 0,03 mol/L et pH = -log(0,03) = 1,52."
      },
      {
        q: "Pourquoi l'acide perchlorique (pKa ≈ -10) et l'acide chlorhydrique (pKa ≈ -7) ont-ils le même pH dans l'eau à concentration égale ?",
        options: [
          "Parce qu'ils ont la même masse molaire",
          "Parce que l'eau exerce un effet nivelant : tout acide plus fort que H3O+ réagit totalement avec l'eau",
          "Parce que leurs bases conjuguées sont des bases fortes",
          "Parce que le produit ionique de l'eau limite leur solubilité"
        ],
        answer: 1,
        explanation: "Dans l'eau, tous les acides de pKa < 0 sont totalement dissociés et ramenés à la force de l'acide H3O+ : c'est l'effet nivelant de l'eau."
      },
      {
        q: "Quelle est la formule simplifiée du pH d'une solution d'acide faible AH (pKa, formalité F0) faiblement dissocié ?",
        options: [
          "pH = pKa - log(F0)",
          "pH = ½(pKa - log F0)",
          "pH = ½(pKa + log F0)",
          "pH = 7 + ½(pKa + log F0)"
        ],
        answer: 1,
        explanation: "Si α ≤ 0,115, on approxime [AH] ≈ F0 et [A-] ≈ [H3O+], ce qui conduit à [H3O+] = √(Ka·F0), soit pH = ½(pKa - log F0)."
      },
      {
        q: "Comment évolue le coefficient de dissociation α d'un acide faible lorsqu'on dilue la solution (diminution de F0) ?",
        options: [
          "α diminue (l'acide est moins dissocié)",
          "α reste constant car il ne dépend que du pKa",
          "α augmente (loi de dilution d'Ostwald) et tend vers 1 à dilution infinie",
          "α augmente uniquement si pKa > 7"
        ],
        answer: 2,
        explanation: "D'après la loi de dilution d'Ostwald (Ka = F0·α²/(1-α)), lorsque F0 diminue, α augmente : plus un acide faible est dilué, plus il se dissocie."
      },
      {
        q: "Dans le cours, la formule simplifiée du pH d'un acide faible est valide (à 0,05 unité près) tant que le coefficient de dissociation α vérifie :",
        options: [
          "α ≤ 0,01",
          "α ≤ 0,115 (soit Ka / F0 ≤ 1,5·10^-2)",
          "α ≥ 0,50",
          "α ≤ 0,25"
        ],
        answer: 1,
        explanation: "Une erreur relative de 11,5 % sur [H3O+] correspond exactement à un écart ΔpH = -log(1 - 0,115) ≈ 0,05 unité de pH."
      },
      {
        q: "On prépare une solution d'ammoniac NH3 (pKa = 9,2) de concentration F0 = 1,0·10^-2 mol/L. Quel est le pH de cette solution ?",
        options: [
          "pH = 5,6",
          "pH = 10,6",
          "pH = 11,2",
          "pH = 8,4"
        ],
        answer: 1,
        explanation: "Pour une base faible : pH = 7 + ½(pKa + log F0) = 7 + ½(9,2 - 2) = 7 + 3,6 = 10,6."
      },
      {
        q: "Une solution tampon composée d'un couple AH/A- présente un pouvoir tampon maximal lorsque :",
        options: [
          "[AH] = 10 × [A-]",
          "pH = pKa (soit [AH] = [A-])",
          "pH = 7,0 quel que soit le couple choisi",
          "La solution est très diluée (F0 < 10^-5 M)"
        ],
        answer: 1,
        explanation: "D'après Henderson-Hasselbalch (pH = pKa + log([A-]/[AH])), le pouvoir tampon est maximal lorsque [AH] = [A-], donc à pH = pKa."
      },
      {
        q: "L'ion HCO3- appartient aux couples H2CO3/HCO3- (pKa1 = 6,4) et HCO3-/CO3^2- (pKa2 = 10,3). Quel est le pH d'une solution de NaHCO3 à 0,1 mol/L ?",
        options: [
          "pH = 6,40",
          "pH = 8,35",
          "pH = 10,30",
          "pH = 7,00"
        ],
        answer: 1,
        explanation: "HCO3- est un ampholyte : son pH vaut la demi-somme des deux pKa : pH = ½(pKa1 + pKa2) = (6,4 + 10,3) / 2 = 8,35."
      },
      {
        q: "La leucine possède pKa1 = 2,36 (-COOH) et pKa2 = 9,60 (-NH3+). À pH = 6,0, sous quelle forme majoritaire se trouve-t-elle ?",
        options: [
          "Cationique (H3N+-CHR-COOH)",
          "Zwitterion / amphion (H3N+-CHR-COO-), globalement neutre",
          "Anionique (H2N-CHR-COO-)",
          "Neutre non ionisée (H2N-CHR-COOH)"
        ],
        answer: 1,
        explanation: "Entre pKa1 = 2,36 et pKa2 = 9,60, -COOH est déprotoné (-COO-) et -NH2 reste protoné (-NH3+) : la forme majoritaire est le zwitterion (pHi = 5,98)."
      },
      {
        q: "L'acide tartrique est un diacide faible à pKa proches (pKa1 = 3,04 ; pKa2 = 4,37). Pourquoi ne peut-on pas négliger la 2e acidité ?",
        options: [
          "Parce que pKa2 - pKa1 < 2, les deux dissociations se recouvrent partiellement",
          "Parce que la deuxième acidité d'un diacide est toujours plus forte que la première",
          "Parce que l'acide tartrique est un diacide fort",
          "Parce que l'ion HA- précipite en milieu acide"
        ],
        answer: 0,
        explanation: "Lorsque l'écart ΔpKa = pKa2 - pKa1 est faible (1,33 ici), la formation de A^2- n'est plus négligeable lors de la première dissociation."
      },
      {
        q: "Pour un diacide H2A, on définit les coefficients de répartition α0, α1 et α2. Quelle relation est toujours vérifiée ?",
        options: [
          "α0 + α1 + α2 = 1",
          "α0 = α1 = α2 = 0,33",
          "α0 × α1 × α2 = Ka1·Ka2",
          "α1 est maximal lorsque pH = pKa1"
        ],
        answer: 0,
        explanation: "Par conservation de la matière (F0 = [H2A] + [HA-] + [A^2-]), la somme des coefficients de répartition vaut toujours 1 (100 %)."
      },
      {
        q: "Pour un diacide H2A (constantes Ka1 et Ka2), quelle est l'expression exacte du coefficient α0 = [H2A] / F0 ?",
        options: [
          "α0 = [H3O+]² / ([H3O+]² + Ka1[H3O+] + Ka1·Ka2)",
          "α0 = (Ka1·Ka2) / ([H3O+]² + Ka1[H3O+] + Ka1·Ka2)",
          "α0 = (Ka1[H3O+]) / ([H3O+]² + Ka1[H3O+] + Ka1·Ka2)",
          "α0 = [H3O+] / ([H3O+] + Ka1)"
        ],
        answer: 0,
        explanation: "En remplaçant [HA-] et [A^2-] en fonction de [H2A] et [H3O+] dans F0, on obtient au dénominateur le polynôme [H3O+]² + Ka1[H3O+] + Ka1·Ka2."
      }
    ]
  }
];

const LETTERS = ['A', 'B', 'C', 'D'];

export default function App() {
  const [pseudo, setPseudo] = useState(() => localStorage.getItem('quiz_pseudo') || '');
  const [pseudoError, setPseudoError] = useState(false);
  const [view, setView] = useState('home');
  const [customCourses, setCustomCourses] = useState([]);
  const [course, setCourse] = useState(null);
  const [qIndex, setQIndex] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);
  const [board, setBoard] = useState([]);
  const [filter, setFilter] = useState('all');

  const [newTitle, setNewTitle] = useState('');
  const [courseText, setCourseText] = useState('');
  const [pdfName, setPdfName] = useState('');
  const [generating, setGenerating] = useState(false);
  const [genError, setGenError] = useState('');

  const allCourses = [...DEFAULT_COURSES, ...customCourses];

  const loadCustomCourses = async () => {
    const { data } = await supabase
      .from('custom_courses')
      .select('*')
      .order('created_at', { ascending: false });

    if (data) {
      const formatted = data.map((item) => ({
        id: `custom_${item.id}`,
        dbId: item.id,
        title: item.title,
        tag: `Ajouté par ${item.author}`,
        desc: 'Quiz généré automatiquement à partir du cours importé.',
        color: '#8b5cf6',
        bgLight: '#f5f3ff',
        icon: '📄',
        isCustom: true,
        questions: item.questions
      }));
      setCustomCourses(formatted);
    }
  };

  const loadBoard = async () => {
    let q = supabase.from('scores').select('*').order('score', { ascending: false }).limit(40);
    if (filter !== 'all') q = q.eq('course_id', filter);
    const { data } = await q;
    if (data) setBoard(data);
  };

  useEffect(() => {
    loadCustomCourses();
  }, []);

  useEffect(() => {
    loadBoard();
  }, [filter]);

  const handleDeleteCourse = async (e, c) => {
    e.stopPropagation();
    if (!window.confirm(`Supprimer le quiz "${c.title}" ainsi que ses scores ?`)) return;

    const { error } = await supabase
      .from('custom_courses')
      .delete()
      .eq('id', c.dbId);

    if (error) {
      alert("Erreur lors de la suppression : " + error.message);
      return;
    }

    await supabase.from('scores').delete().eq('course_id', c.id);
    setCustomCourses((prev) => prev.filter((item) => item.id !== c.id));
    if (filter === c.id) setFilter('all');
    loadBoard();
  };

  const handlePdfUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setPdfName(file.name);
    if (!newTitle) {
      setNewTitle(file.name.replace(/\.pdf$/i, '').replace(/[_-]/g, ' '));
    }
    setGenError('');

    try {
      const buffer = await file.arrayBuffer();
      const pdf = await pdfjsLib.getDocument({ data: buffer }).promise;
      let extracted = '';
      const maxPages = Math.min(pdf.numPages, 60);

      for (let i = 1; i <= maxPages; i++) {
        const page = await pdf.getPage(i);
        const content = await page.getTextContent();
        extracted += content.items.map((item) => item.str).join(' ') + '\n';
      }

      if (extracted.trim().length < 80) {
        setGenError("Ce PDF semble être une image scannée sans texte. Colle le texte du cours directement ci-dessous.");
      } else {
        setCourseText(extracted);
      }
    } catch (err) {
      setGenError("Impossible de lire ce fichier PDF. Essaie de copier-coller le texte du cours.");
    }
  };

  const handleGenerateQuiz = async (e) => {
    e.preventDefault();
    if (!pseudo.trim()) {
      setPseudoError(true);
      setView('home');
      return;
    }
    if (!newTitle.trim() || courseText.trim().length < 150) {
      setGenError("Ajoute un titre et un contenu de cours suffisant (au moins quelques paragraphes).");
      return;
    }
    if (!GEMINI_API_KEY) {
      setGenError("Clé API Gemini manquante (VITE_GEMINI_API_KEY dans le fichier .env).");
      return;
    }

    setGenerating(true);
    setGenError('');

    try {
      
      const courseLen = (courseText || "").trim().length;
      const targetQuestionCount = courseLen > 12000 ? 70 : courseLen > 6000 ? 55 : 40;

      const prompt = `Tu es un professeur de faculté de pharmacie/médecine. À partir du cours ci-dessous, génère exactement ${targetQuestionCount} questions (minimum 40) de QCM difficiles et précises pour réviser un examen.
Réponds UNIQUEMENT avec un tableau JSON valide (sans markdown, sans texte autour) respectant strictement cette structure :
[
  {
    "q": "Intitulé clair de la question ?",
    "options": ["Choix A", "Choix B", "Choix C", "Choix D"],
    "answer": 0,
    "explanation": "Explication concise de la bonne réponse."
  }
]
Note : "answer" est l'index (0, 1, 2 ou 3) de la bonne réponse dans "options". Répartis équitablement et aléatoirement les bonnes réponses entre les index 0, 1, 2 et 3.

COURS :
${courseText.slice(0, targetQuestionCount)}`;

      
      const callGeminiWithFallback = async (payload) => {
        const models = ["gemini-3.5-flash-lite", "gemini-2.5-flash-lite", "gemini-3-flash-preview"];
        let lastError = null;
        for (const model of models) {
          for (let attempt = 0; attempt < 2; attempt++) {
            const res = await fetch(
              `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${GEMINI_API_KEY}`,
              {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
              }
            );
            const json = await res.json();
            if (res.ok && !json.error) return json;
            lastError = json.error?.message || `Erreur HTTP ${res.status}`;
            if (res.status === 503 || res.status === 429 || /high demand|overloaded|quota/i.test(lastError)) {
              await new Promise((r) => setTimeout(r, 1500));
              continue;
            }
            break;
          }
        }
        throw new Error(lastError || "Serveurs Gemini temporairement saturés, réessaie dans quelques secondes.");
      };

      const data = await callGeminiWithFallback({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
              responseMimeType: "application/json",
              maxOutputTokens: 16384,
              temperature: 0.4
            },
            safetySettings: [
              { category: "HARM_CATEGORY_DANGEROUS_CONTENT", threshold: "BLOCK_NONE" },
              { category: "HARM_CATEGORY_HARASSMENT", threshold: "BLOCK_NONE" },
              { category: "HARM_CATEGORY_HATE_SPEECH", threshold: "BLOCK_NONE" },
              { category: "HARM_CATEGORY_SEXUALLY_EXPLICIT", threshold: "BLOCK_NONE" }
            ]
          });
      if (!res.ok || data.error) {
        throw new Error(data.error?.message || `Erreur API (${res.status})`);
      }
      const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!rawText) {
        const reason = data?.candidates?.[0]?.finishReason || data?.promptFeedback?.blockReason || "INCONNUE";
        throw new Error(`Réponse vide de l'IA (Raison : ${reason})`);
      }

      const parsedQuestions = JSON.parse(rawText);
      if (!Array.isArray(parsedQuestions) || parsedQuestions.length < 5) {
        throw new Error("Format de questions invalide");
      }

      const shuffledQuestions = parsedQuestions.slice(0, targetQuestionCount).map((item) => {
        if (!Array.isArray(item.options) || typeof item.answer !== "number") return item;
        const correctText = item.options[item.answer];
        const shuffled = [...item.options];
        for (let i = shuffled.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return {
          ...item,
          options: shuffled,
          answer: shuffled.indexOf(correctText)
        };
      });

      const { data: inserted, error: dbError } = await supabase
        .from('custom_courses')
        .insert([{
          title: newTitle.trim(),
          author: pseudo.trim(),
          questions: shuffledQuestions
        }])
        .select()
        .single();

      if (dbError) throw dbError;

      const createdCourse = {
        id: `custom_${inserted.id}`,
        dbId: inserted.id,
        title: inserted.title,
        tag: `Ajouté par ${inserted.author}`,
        desc: 'Quiz généré automatiquement à partir du cours importé.',
        color: '#8b5cf6',
        bgLight: '#f5f3ff',
        icon: '📄',
        isCustom: true,
        questions: inserted.questions
      };

      setCustomCourses((prev) => [createdCourse, ...prev]);
      setNewTitle('');
      setCourseText('');
      setPdfName('');
      startQuiz(createdCourse);
    } catch (err) {
      setGenError("Erreur lors de la génération du quiz : " + err.message);
    } finally {
      setGenerating(false);
    }
  };

  const startQuiz = (c) => {
    if (!pseudo.trim()) {
      setPseudoError(true);
      return;
    }
    setPseudoError(false);
    localStorage.setItem('quiz_pseudo', pseudo.trim());
    setCourse(c);
    setQIndex(0);
    setPicked(null);
    setScore(0);
    setView('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const answerQuestion = (idx) => {
    if (picked !== null) return;
    setPicked(idx);
    if (idx === course.questions[qIndex].answer) {
      setScore((s) => s + 1);
    }
  };

  const nextQuestion = async () => {
    if (qIndex + 1 < course.questions.length) {
      setQIndex((i) => i + 1);
      setPicked(null);
    } else {
      setView('result');
      await supabase.from('scores').insert([{
        pseudo: pseudo.trim(),
        course_id: course.id,
        course_title: course.title,
        score,
        total: course.questions.length
      }]);
      loadBoard();
    }
  };

  const getScoreFeedback = (s, total) => {
    const ratio = s / total;
    if (ratio >= 0.85) return { label: 'Excellent ! Tu maîtrises le cours 🔥', color: '#059669', bg: '#d1fae5' };
    if (ratio >= 0.6) return { label: 'Bon résultat, continue comme ça 👍', color: '#0284c7', bg: '#e0f2fe' };
    return { label: 'Encore un petit tour sur le cours et ce sera bon 💪', color: '#d97706', bg: '#fef3c7' };
  };

  return (
    <div className="app-wrapper">
      <header className="topbar">
        <div className="topbar-inner">
          <div className="brand" onClick={() => setView('home')}>
            <span className="brand-logo">💊</span>
            <div>
              <h1>QuiziPharma</h1>
              <span className="brand-sub">Révisions collaboratives</span>
            </div>
          </div>

          <div className="nav-actions">
            <button
              className="btn-create"
              onClick={() => {
                if (!pseudo.trim()) {
                  setPseudoError(true);
                  setView('home');
                  return;
                }
                setView('create');
              }}
            >
              + Ajouter un cours
            </button>
            <button className="btn-leaderboard" onClick={() => { loadBoard(); setView('board'); }}>
              🏆 Classement
            </button>
          </div>
        </div>
      </header>

      <main className="container">
        {view === 'home' && (
          <div className="home-layout">
            <div className={`pseudo-card ${pseudoError ? 'error-border' : ''}`}>
              <div className="pseudo-header">
                <span className="step-badge">Étape 1</span>
                <label htmlFor="pseudo-input">Entre ton pseudo pour jouer ou ajouter un cours</label>
              </div>
              <input
                id="pseudo-input"
                type="text"
                placeholder="Ex : Marie_P2, Pharma87..."
                value={pseudo}
                onChange={(e) => {
                  setPseudo(e.target.value);
                  if (e.target.value.trim()) setPseudoError(false);
                }}
                maxLength={22}
              />
              {pseudoError && (
                <p className="error-msg">⚠️ Indique un pseudo ci-dessus avant de continuer.</p>
              )}
            </div>

            <div className="section-header-row">
              <div className="section-title" style={{ marginBottom: 0 }}>
                <span className="step-badge">Étape 2</span>
                <h2>Choisis un quiz ({allCourses.length} disponibles)</h2>
              </div>
              <button className="btn-outline-purple" onClick={() => {
                if (!pseudo.trim()) return setPseudoError(true);
                setView('create');
              }}>
                ✨ Générer un quiz depuis mon PDF
              </button>
            </div>

            <div className="courses-grid">
              {allCourses.map((c) => (
                <div key={c.id} className="course-card">
                  <div className="course-top">
                    <span className="course-icon" style={{ background: c.bgLight, color: c.color }}>
                      {c.icon}
                    </span>
                    <div className="course-top-right">
                      <span className="course-tag" style={{ color: c.color, background: c.bgLight }}>
                        {c.tag}
                      </span>
                      {c.isCustom && (
                        <button
                          className="btn-delete"
                          title="Supprimer ce quiz"
                          onClick={(e) => handleDeleteCourse(e, c)}
                        >
                          🗑️
                        </button>
                      )}
                    </div>
                  </div>

                  <h3>{c.title}</h3>
                  <p className="course-desc">{c.desc}</p>

                  <div className="course-footer">
                    <span className="q-count">{c.questions.length} questions • QCM</span>
                    <button
                      className="btn-start"
                      style={{ background: c.color }}
                      onClick={() => startQuiz(c)}
                    >
                      Démarrer →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {view === 'create' && (
          <div className="quiz-card">
            <div className="quiz-meta">
              <span className="pill" style={{ background: '#f5f3ff', color: '#7c3aed' }}>
                ✨ Générateur IA • ${targetQuestionCount} questions (minimum 40)
              </span>
              <button className="btn-ghost" onClick={() => setView('home')}>✕ Annuler</button>
            </div>

            <h2 className="question-text" style={{ marginBottom: 8 }}>
              Transforme un cours en QCM pour toute la promo
            </h2>
            <p className="course-desc" style={{ marginBottom: 22 }}>
              Importe un fichier PDF ou colle le texte de ton cours. L'IA génère ${targetQuestionCount} questions (minimum 40) corrigées et l'ajoute à l'accueil.
            </p>

            <form onSubmit={handleGenerateQuiz} className="create-form">
              <div className="form-group">
                <label>Titre du cours / chapitre *</label>
                <input
                  type="text"
                  placeholder="Ex : Physiologie respiratoire, Pharmacocinétique..."
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  style={{ maxWidth: '100%' }}
                />
              </div>

              <div className="form-group">
                <label>Importer un PDF (optionnel)</label>
                <label className="file-dropzone">
                  <input type="file" accept="application/pdf" onChange={handlePdfUpload} hidden />
                  <span>{pdfName ? `📄 ${pdfName} chargé !` : '📁 Clique ici pour sélectionner un fichier PDF'}</span>
                </label>
              </div>

              <div className="form-group">
                <label>Contenu du cours (extrait automatiquement du PDF ou collé) *</label>
                <textarea
                  rows={7}
                  placeholder="Le texte de ton PDF apparaîtra ici, ou colle directement tes notes de cours..."
                  value={courseText}
                  onChange={(e) => setCourseText(e.target.value)}
                />
              </div>

              {genError && <p className="error-msg" style={{ marginBottom: 14 }}>⚠️ {genError}</p>}

              <button type="submit" className="btn-next" style={{ background: '#7c3aed' }} disabled={generating}>
                {generating ? '⏳ Génération des 15 QCM en cours (~10 sec)...' : '🚀 Générer le quiz (40+ questions selon le cours) et lancer le quiz'}
              </button>
            </form>
          </div>
        )}

        {view === 'quiz' && course && (
          <div className="quiz-card">
            <div className="quiz-meta">
              <span className="pill" style={{ background: course.bgLight, color: course.color }}>
                {course.icon} {course.title}
              </span>
              <span className="live-score">Score : <strong>{score}</strong></span>
            </div>

            <div className="progress-wrap">
              <div className="progress-text">
                <span>Question <strong>{qIndex + 1}</strong> sur {course.questions.length}</span>
                <span>{Math.round(((qIndex + 1) / course.questions.length) * 100)}%</span>
              </div>
              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{
                    width: `${((qIndex + 1) / course.questions.length) * 100}%`,
                    background: course.color
                  }}
                />
              </div>
            </div>

            <h2 className="question-text">{course.questions[qIndex].q}</h2>

            <div className="options-list">
              {course.questions[qIndex].options.map((opt, idx) => {
                const isCorrect = idx === course.questions[qIndex].answer;
                const isSelected = idx === picked;
                let stateClass = '';

                if (picked !== null) {
                  if (isCorrect) stateClass = 'is-correct';
                  else if (isSelected) stateClass = 'is-wrong';
                  else stateClass = 'is-dimmed';
                }

                return (
                  <button
                    key={idx}
                    className={`option-item ${stateClass}`}
                    onClick={() => answerQuestion(idx)}
                    disabled={picked !== null}
                  >
                    <span className="option-letter">{LETTERS[idx]}</span>
                    <span className="option-label">{opt}</span>
                    {picked !== null && isCorrect && <span className="status-icon">✓</span>}
                    {picked !== null && isSelected && !isCorrect && <span className="status-icon">✕</span>}
                  </button>
                );
              })}
            </div>

            {picked !== null && (
              <div className="feedback-box">
                <div className="feedback-title">
                  {picked === course.questions[qIndex].answer ? '✅ Bonne réponse !' : '💡 Explication'}
                </div>
                <p>{course.questions[qIndex].explanation}</p>
                <button
                  className="btn-next"
                  style={{ background: course.color }}
                  onClick={nextQuestion}
                >
                  {qIndex + 1 === course.questions.length ? 'Voir mon résultat final 🏆' : 'Question suivante →'}
                </button>
              </div>
            )}
          </div>
        )}

        {view === 'result' && course && (() => {
          const fb = getScoreFeedback(score, course.questions.length);
          return (
            <div className="result-card">
              <div className="result-badge" style={{ background: fb.bg, color: fb.color }}>
                {fb.label}
              </div>
              <h2>Bravo {pseudo} !</h2>
              <p className="result-course">{course.icon} {course.title}</p>

              <div className="score-circle" style={{ borderColor: course.color }}>
                <span className="score-num" style={{ color: course.color }}>{score}</span>
                <span className="score-den">/ {course.questions.length}</span>
              </div>

              <p className="saved-note">✓ Score enregistré dans le classement de la promo</p>

              <div className="result-actions">
                <button className="btn-secondary" onClick={() => startQuiz(course)}>
                  ↻ Refaire ce quiz
                </button>
                <button
                  className="btn-leaderboard"
                  onClick={() => { setFilter(course.id); setView('board'); }}
                >
                  🏆 Voir le classement
                </button>
                <button className="btn-primary" onClick={() => setView('home')}>
                  Choisir un autre cours
                </button>
              </div>
            </div>
          );
        })()}

        {view === 'board' && (
          <div className="board-card">
            <div className="board-header">
              <div>
                <h2>🏆 Classement de la promo</h2>
                <p>Compare ton score avec les autres étudiants</p>
              </div>
              <select value={filter} onChange={(e) => setFilter(e.target.value)}>
                <option value="all">Tous les chapitres</option>
                {allCourses.map((c) => (
                  <option key={c.id} value={c.id}>{c.title}</option>
                ))}
              </select>
            </div>

            {board.length === 0 ? (
              <div className="empty-board">
                Aucun score enregistré pour le moment. Lance un quiz pour prendre la 1ère place !
              </div>
            ) : (
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Rang</th>
                      <th>Étudiant</th>
                      <th>Chapitre</th>
                      <th className="text-right">Score</th>
                    </tr>
                  </thead>
                  <tbody>
                    {board.map((row, i) => {
                      const isMe = pseudo.trim() && row.pseudo.toLowerCase() === pseudo.trim().toLowerCase();
                      return (
                        <tr key={row.id} className={isMe ? 'my-row' : ''}>
                          <td className="rank-cell">
                            {i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `#${i + 1}`}
                          </td>
                          <td>
                            <strong>{row.pseudo}</strong>
                            {isMe && <span className="me-tag">Toi</span>}
                          </td>
                          <td className="course-cell">{row.course_title}</td>
                          <td className="text-right">
                            <span className="score-pill">{row.score} / {row.total}</span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}

            <div className="board-footer">
              <button className="btn-secondary" onClick={() => setView('home')}>
                ← Retour aux chapitres
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
