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
    ,
      {
        "q": "Quelle structure corticale constitue l'aire somesthésique primaire (SI) ?",
        "options": [
          "Le gyrus précentral (aire 4 de Brodmann)",
          "Le gyrus postcentral du lobe pariétal (aires 3a, 3b, 1 et 2)",
          "Le cortex insulaire postérieur",
          "Le gyrus cingulaire antérieur"
        ],
        "answer": 1,
        "explanation": "L'aire somesthésique primaire (SI) occupe le gyrus postcentral du lobe pariétal (aires 3a, 3b, 1 et 2 de Brodmann)."
      },
      {
        "q": "Quelle sous-aire de SI reçoit principalement les afférences proprioceptives issues des fuseaux neuromusculaires ?",
        "options": [
          "L'aire 3a",
          "L'aire 3b",
          "L'aire 1",
          "L'aire 2"
        ],
        "answer": 0,
        "explanation": "L'aire 3a traite majoritairement les informations proprioceptives musculaires, tandis que 3b et 1 traitent les signaux cutanés."
      },
      {
        "q": "À quel niveau décussent les axones de la voie lemniscale (colonnes dorsales) ?",
        "options": [
          "Dans la commissure blanche antérieure de la moelle spinale",
          "Dans le bulbe rachidien (lemnisque médian)",
          "Dans le mésencéphale",
          "Dans la capsule interne"
        ],
        "answer": 1,
        "explanation": "Les deutoneurones des noyaux gracile et cunéiforme décussent dans le bulbe rachidien pour former le lemnisque médian."
      },
      {
        "q": "Où décussent les fibres du faisceau spinothalamique (voie extra-lemniscale) ?",
        "options": [
          "Dans le bulbe rachidien",
          "Dans la moelle spinale, à 1 ou 2 segments au-dessus de leur entrée",
          "Dans le pont",
          "Elles ne décussent pas"
        ],
        "answer": 1,
        "explanation": "Les deutoneurones nociceptifs et thermoceptifs croisent la ligne médiane dès la moelle spinale via la commissure blanche antérieure."
      },
      {
        "q": "Quelle atteinte neurologique observe-t-on lors d'une hémisection droite de la moelle thoracique (syndrome de Brown-Séquard) ?",
        "options": [
          "Perte de la sensibilité thermo-algique à droite et tactile fine à gauche",
          "Perte homolatérale (droite) du tact épicritique/proprioception et perte controlatérale (gauche) thermo-algique",
          "Perte bilatérale uniquement de la proprioception",
          "Abolition complète de toute sensibilité uniquement à gauche"
        ],
        "answer": 1,
        "explanation": "La voie lemniscale ne décusse qu'au bulbe (déficit homolatéral) alors que la voie spinothalamique décusse dans la moelle (déficit controlatéral)."
      },
      {
        "q": "Quel mécanorécepteur cutané possède un grand champ récepteur et une adaptation lente (SA-II), sensible à l'étirement de la peau ?",
        "options": [
          "Le corpuscule de Meissner",
          "Le disque de Merkel",
          "Le corpuscule de Ruffini",
          "Le corpuscule de Pacini"
        ],
        "answer": 2,
        "explanation": "Les corpuscules de Ruffini sont situés dans le derme profond, ont un grand champ récepteur et une adaptation lente."
      },
      {
        "q": "Quel mécanorécepteur présente la plus haute résolution spatiale pour la lecture du braille grâce à son petit champ récepteur et son adaptation lente (SA-I) ?",
        "options": [
          "Le corpuscule de Pacini",
          "Le disque de Merkel",
          "Le corpuscule de Ruffini",
          "Le récepteur du follicule pileux"
        ],
        "answer": 1,
        "explanation": "Les disques de Merkel possèdent un très petit champ récepteur et une adaptation lente, essentiels pour discriminer les formes et textures fines."
      },
      {
        "q": "Quelle est la fréquence de vibration optimale détectée par les corpuscules de Pacini (adaptation très rapide RA-II) ?",
        "options": [
          "1 à 5 Hz",
          "20 à 40 Hz",
          "200 à 300 Hz",
          "1 000 à 2 000 Hz"
        ],
        "answer": 2,
        "explanation": "Les corpuscules de Pacini sont spécialisés dans les vibrations haute fréquence autour de 200–300 Hz (contre 30–50 Hz pour Meissner)."
      },
      {
        "q": "Quel canal ionique est principalement responsable de la transduction mécanique dans les mécanorécepteurs cutanés ?",
        "options": [
          "TRPV1",
          "Piezo2",
          "Nav1.7",
          "ASIC3"
        ],
        "answer": 1,
        "explanation": "Les canaux mécanosensibles Piezo2 s'ouvrent lors de la déformation membranaire des mécanorécepteurs tactiles et proprioceptifs."
      },
      {
        "q": "Par quel mécanisme la théorie du portillon (Gate Control de Melzack et Wall) explique-t-elle l'antalgie par frottement de la peau ?",
        "options": [
          "Les fibres C activent directement le thalamus",
          "Les fibres Aβ stimulent un interneurone inhibiteur (enképhalinergique) de la substance gélatineuse qui freine la transmission nociceptive",
          "Les fibres Aδ bloquent les canaux sodiques périphériques",
          "Les fibres Ia inhibent le cortex moteur"
        ],
        "answer": 1,
        "explanation": "La stimulation tactile (fibres Aβ) recrute des interneurones inhibiteurs de la couche II (substance gélatineuse de Rolando) qui réduisent l'activité des neurones nociceptifs."
      },
      {
        "q": "Quel récepteur thermique est activé par la capsaïcine et des températures nocives supérieures à 43 °C ?",
        "options": [
          "TRPM8",
          "TRPV1",
          "TRPA1",
          "Piezo1"
        ],
        "answer": 1,
        "explanation": "TRPV1 est un canal cationique non sélectif activé par la chaleur nociceptive (> 43 °C), l'acidité (H+) et la capsaïcine."
      },
      {
        "q": "Quel récepteur est activé par le menthol et le froid modéré (< 25 °C) ?",
        "options": [
          "TRPV1",
          "TRPM8",
          "TRPV4",
          "KCNK2"
        ],
        "answer": 1,
        "explanation": "TRPM8 détecte le refroidissement modéré et est chimiquement activé par le menthol."
      },
      {
        "q": "Quelle structure du tronc cérébral joue un rôle central dans le contrôle descendant inhibiteur de la douleur en projetant vers le raphé magnus ?",
        "options": [
          "La substance grise périaqueducale (SGPA)",
          "Le noyau rouge",
          "L'olive bulbaire inférieure",
          "Le colliculus supérieur"
        ],
        "answer": 0,
        "explanation": "La substance grise périaqueducale (SGPA) active les neurones sérotoninergiques du noyau raphé magnus qui inhibent la corne dorsale de la moelle."
      },
      {
        "q": "Quelles fibres afférentes innervent spécifiquement l'organe tendineux de Golgi ?",
        "options": [
          "Les fibres Ia",
          "Les fibres Ib",
          "Les fibres II",
          "Les fibres C"
        ],
        "answer": 1,
        "explanation": "L'organe tendineux de Golgi, placé en série avec les fibres musculaires, détecte la tension et est innervé par les fibres myélinisées Ib."
      },
      {
        "q": "Quel noyau thalamique relaie les informations somesthésiques issues de la face (nerf trijumeau V) ?",
        "options": [
          "Le noyau ventral postéro-latéral (VPL)",
          "Le noyau ventral postéro-médian (VPM)",
          "Le corps genouillé latéral",
          "Le noyau ventral antérieur"
        ],
        "answer": 1,
        "explanation": "Le VPM reçoit les afférences trigéminales (face), tandis que le VPL reçoit les afférences du tronc et des membres."
      },
      {
        "q": "Quelle caractéristique distingue les fibres nociceptives C des fibres Aδ ?",
        "options": [
          "Les fibres C sont fortement myélinisées et rapides",
          "Les fibres C sont amyéliniques, lentes (0,5–2 m/s) et responsables d'une douleur sourde, diffuse et tardive",
          "Les fibres C transmettent uniquement le tact léger",
          "Les fibres C décussent dans le thalamus"
        ],
        "answer": 1,
        "explanation": "Les fibres Aδ (myélinisées) véhiculent la douleur aiguë rapide, tandis que les fibres C (amyéliniques) transmettent la douleur lente et brûlante."
      },
      {
        "q": "Qu'est-ce que l'inhibition latérale dans le système somesthésique ?",
        "options": [
          "L'augmentation de la fréquence de décharge des récepteurs voisins",
          "Le renforcement du contraste spatial grâce à l'inhibition des voies adjacentes au point stimulé par des interneurones",
          "La suppression de toute perception pendant le mouvement",
          "L'adaptation complète du récepteur au bout de 10 secondes"
        ],
        "answer": 1,
        "explanation": "L'inhibition latérale accentue la différence d'activité entre le centre stimulé et la périphérie, améliorant la discrimination de deux points."
      },
      {
        "q": "Quel faisceau véhicule les informations proprioceptives inconscientes des membres inférieurs vers le cervelet ?",
        "options": [
          "Le faisceau spinocérébelleux dorsal (de Flechsig)",
          "Le faisceau corticospinal latéral",
          "Le faisceau spinothalamique antérieur",
          "Le faisceau vestibulospinal"
        ],
        "answer": 0,
        "explanation": "Le faisceau spinocérébelleux dorsal transmet la proprioception inconsciente des membres inférieurs au cervelet homolatéral."
      },
      {
        "q": "Comment appelle-t-on une douleur déclenchée par un stimulus normalement indolore (comme un effleurement) ?",
        "options": [
          "L'hyperalgésie primaire",
          "L'allodynie",
          "L'analgésie",
          "La paresthésie"
        ],
        "answer": 1,
        "explanation": "L'allodynie correspond à une sensation douloureuse provoquée par un stimulus non nociceptif (ex. : frottement d'un vêtement)."
      },
      {
        "q": "Quel neuromédiateur excitateur principal est libéré par les afférences nociceptives primaires dans la corne dorsale, accompagné de substance P ?",
        "options": [
          "Le GABA",
          "La glycine",
          "Le glutamate",
          "La dopamine"
        ],
        "answer": 2,
        "explanation": "Les fibres nociceptives libèrent du glutamate (action rapide sur récepteurs AMPA/NMDA) et des neuropeptides comme la substance P et le CGRP."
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
    ,
      {
        "q": "Quelle phase du potentiel d'action d'un cardiomyocyte ventriculaire correspond au plateau (phase 2) ?",
        "options": [
          "Entrée rapide de Na+ par les canaux Nav1.5",
          "Équilibre entre l'entrée lente de Ca2+ (canaux de type L) et la sortie de K+",
          "Sortie massive de Cl-",
          "Activation exclusive de la pompe Na+/K+-ATPase"
        ],
        "answer": 1,
        "explanation": "Le plateau (phase 2) résulte d'un équilibre entre le courant entrant calcique lent (ICa,L) et les courants sortants potassiques."
      },
      {
        "q": "Quel courant ionique est responsable de la dépolarisation diastolique lente (automatisme) des cellules du nœud sinusal ?",
        "options": [
          "Le courant funny (If) activé par l'hyperpolarisation",
          "Le courant sodique rapide INa",
          "Le courant potassique IK1",
          "Le courant chlore ICl"
        ],
        "answer": 0,
        "explanation": "Le courant funny (If, canaux HCN) fait entrer des ions Na+ dès la fin de la repolarisation, déclenchant la pente de dépolarisation spontanée."
      },
      {
        "q": "Quel est l'effet d'une stimulation du nerf vague (parasympathique, acétylcholine sur récepteurs M2) sur le nœud sinusal ?",
        "options": [
          "Augmentation de l'AMPc et accélération de la fréquence cardiaque",
          "Ouverture des canaux potassiques GIRK (IK,ACh), hyperpolarisation et ralentissement de la fréquence cardiaque",
          "Augmentation massive de l'inotropisme ventriculaire",
          "Ouverture des canaux calciques de type L"
        ],
        "answer": 1,
        "explanation": "L'acétylcholine active les récepteurs muscariniques M2, ouvrant les canaux K+ (IK,ACh) et diminuant If et ICa,L (effet chronotrope négatif)."
      },
      {
        "q": "À quoi correspond l'intervalle PR sur un électrocardiogramme (ECG) normal ?",
        "options": [
          "La repolarisation ventriculaire complète",
          "Le temps de conduction de l'influx des oreillettes jusqu'aux ventricules (incluant le délai nodal AV)",
          "La durée de la systole ventriculaire",
          "La dépolarisation des fibres de Purkinje uniquement"
        ],
        "answer": 1,
        "explanation": "L'intervalle PR (0,12 à 0,20 s) mesure le temps entre le début de la dépolarisation auriculaire (onde P) et le début de la dépolarisation ventriculaire (QRS)."
      },
      {
        "q": "Durant quelle phase du cycle cardiaque les valves auriculo-ventriculaires et sigmoïdes sont-elles toutes fermées alors que la pression ventriculaire chute ?",
        "options": [
          "La contraction isovolumétrique",
          "L'éjection ventriculaire rapide",
          "La relaxation isovolumétrique",
          "Le remplissage ventriculaire rapide"
        ],
        "answer": 2,
        "explanation": "En début de diastole, après la fermeture des valves sigmoïdes et avant l'ouverture des valves AV, le ventricule se relâche à volume constant."
      },
      {
        "q": "Comment se calcule la fraction d'éjection ventriculaire gauche (FEVG) normale ?",
        "options": [
          "VES / VTD (environ 55 à 70 %)",
          "VTS / VTD (environ 20 %)",
          "FC × VTD",
          "(PAS - PAD) / 3"
        ],
        "answer": 0,
        "explanation": "FEVG = Volume d'Éjection Systolique (VTD - VTS) / Volume Télédiastolique (VTD), normalement supérieure à 55 %."
      },
      {
        "q": "Selon la loi de Frank-Starling, qu'entraîne une augmentation du retour veineux (précharge) ?",
        "options": [
          "Une diminution du volume d'éjection systolique",
          "Un étirement optimal des sarcomères augmentant la sensibilité au Ca2+ et la force de contraction",
          "Une baisse réflexe de la contractilité",
          "Une fermeture prématurée de la valve aortique"
        ],
        "answer": 1,
        "explanation": "Plus le ventricule est rempli en télédiastole (précharge), plus les fibres myocardiques s'étirent et développent une force contractile élevée."
      },
      {
        "q": "Comment varie la résistance vasculaire (R) selon la loi de Poiseuille si le rayon (r) d'une artériole est divisé par 2 ?",
        "options": [
          "Elle est multipliée par 2",
          "Elle est multipliée par 4",
          "Elle est multipliée par 8",
          "Elle est multipliée par 16"
        ],
        "answer": 3,
        "explanation": "R est inversement proportionnelle à r⁴ (R = 8ηL / πr⁴). Diviser r par 2 multiplie la résistance par 2⁴ = 16."
      },
      {
        "q": "Quelle formule permet d'estimer la pression artérielle moyenne (PAM) au repos ?",
        "options": [
          "PAM = (PAS + PAD) / 2",
          "PAM = PAD + 1/3 × (PAS - PAD)",
          "PAM = PAS - PAD",
          "PAM = PAS + 2 × PAD"
        ],
        "answer": 1,
        "explanation": "La diastole durant environ les deux tiers du cycle cardiaque au repos, PAM = PAD + (PAS - PAD)/3 (soit (PAS + 2×PAD)/3)."
      },
      {
        "q": "Quel est l'effet immédiat d'une chute de pression artérielle sur les barorécepteurs sinocarotidiens et aortiques ?",
        "options": [
          "Augmentation de leur fréquence de décharge vers le noyau du tractus solitaires",
          "Diminution de leur fréquence de décharge, levant l'inhibition sur le centre vasomoteur sympathique",
          "Activation directe du système parasympathique cardiaque",
          "Vasodilatation artériolaire généralisée"
        ],
        "answer": 1,
        "explanation": "Moins étirés, les barorécepteurs déchargent moins : le tonus sympathique augmente (tachycardie, vasoconstriction) et le tonus vagal diminue."
      },
      {
        "q": "Quel médiateur endothélial puissant provoque une relaxation des cellules musculaires lisses vasculaires via la guanylate cyclase soluble (GMPc) ?",
        "options": [
          "L'endothéline-1",
          "Le monoxyde d'azote (NO)",
          "L'angiotensine II",
          "Le thromboxane A2"
        ],
        "answer": 1,
        "explanation": "Le NO synthétisé par la eNOS diffuse vers le muscle lisse, active la guanylate cyclase (GMPc) et entraîne une vasodilatation."
      },
      {
        "q": "Quel facteur favorise la filtration nette de liquide hors du capillaire vers l'interstitium selon l'équation de Starling ?",
        "options": [
          "Une augmentation de la pression oncotique plasmatique (πc)",
          "Une augmentation de la pression hydrostatique capillaire (Pc)",
          "Une baisse de la perméabilité capillaire",
          "Une augmentation de la pression hydrostatique interstitielle (Pi)"
        ],
        "answer": 1,
        "explanation": "La pression hydrostatique capillaire (Pc) pousse l'eau hors du capillaire, alors que la pression oncotique plasmatique (πc) la retient."
      },
      {
        "q": "Pourquoi le débit sanguin coronaire ventriculaire gauche est-il maximal pendant la diastole ?",
        "options": [
          "Parce que la pression aortique est maximale en diastole",
          "Parce que la contraction systolique comprime mécaniquement les vaisseaux intramyocardiques du ventricule gauche",
          "Parce que le nerf vague dilate les coronaires uniquement en diastole",
          "Parce que le ventricule gauche ne consomme de l'O2 qu'en diastole"
        ],
        "answer": 1,
        "explanation": "En systole, la forte pression intramurale du ventricule gauche écrase les artères coronaires sous-endocardiques ; la perfusion s'effectue donc surtout en diastole."
      },
      {
        "q": "Quel peptide sécrété par les oreillettes en réponse à une distension volémique favorise la natriurèse et la vasodilatation ?",
        "options": [
          "La rénine",
          "Le facteur natriurétique auriculaire (ANP)",
          "L'aldostérone",
          "La vasopressine (ADH)"
        ],
        "answer": 1,
        "explanation": "L'ANP augmente le débit de filtration glomérulaire, inhibe la réabsorption de Na+ et freine le système rénine-angiotensine-aldostérone."
      },
      {
        "q": "Quel compartiment vasculaire contient environ 60 à 65 % du volume sanguin total et joue le rôle de réservoir capacitif ?",
        "options": [
          "L'aorte et les grosses artères",
          "Les artérioles",
          "Les capillaires",
          "Les veines et veinules systémiques"
        ],
        "answer": 3,
        "explanation": "Les veines ont une compliance très élevée et contiennent près des deux tiers de la volémie totale."
      },
      {
        "q": "Qu'entraîne une augmentation isolée de la postcharge sur la boucle pression-volume du ventricule gauche ?",
        "options": [
          "Une diminution du volume télésystolique (VTS) et une hausse du VES",
          "Une augmentation de la pression d'ouverture aortique, une hausse du VTS et une baisse du VES",
          "Une diminution de la pression intraventriculaire maximale",
          "Une disparition de la contraction isovolumétrique"
        ],
        "answer": 1,
        "explanation": "Face à une postcharge plus élevée, le ventricule doit générer plus de pression avant d'éjecter et se vide moins complètement (VTS augmenté)."
      },
      {
        "q": "Quelle structure assure le retard physiologique d'environ 0,1 seconde permettant aux oreillettes de terminer leur contraction avant les ventricules ?",
        "options": [
          "Le nœud sino-atrial",
          "Le nœud atrio-ventriculaire (d'Aschoff-Tawara)",
          "Le faisceau de His",
          "Le réseau de Purkinje"
        ],
        "answer": 1,
        "explanation": "La conduction lente dans le nœud atrio-ventriculaire assure le délai nécessaire au remplissage ventriculaire optimal."
      },
      {
        "q": "Quel ion déclenche directement le couplage excitation-contraction en se fixant sur la troponine C dans le cardiomyocyte ?",
        "options": [
          "Le sodium (Na+)",
          "Le potassium (K+)",
          "Le calcium (Ca2+)",
          "Le magnésium (Mg2+)"
        ],
        "answer": 2,
        "explanation": "L'entrée de Ca2+ déclenche une libération massive de Ca2+ par le réticulum sarcoplasmique (CICR via RyR2), qui se fixe à la troponine C."
      },
      {
        "q": "Quel est l'effet des récepteurs adrénergiques β1 cardiaques lors d'une activation sympathique ?",
        "options": [
          "Effets chronotrope, inotrope, dromotrope et lusitrope positifs",
          "Effet chronotrope négatif et bronchoconstriction",
          "Vasoconstriction coronaire directe",
          "Diminution de l'AMPc intracellulaire"
        ],
        "answer": 0,
        "explanation": "Les récepteurs β1 couplés à Gs augmentent l'AMPc et la PKA, accélérant fréquence (chronotrope +), force (inotrope +), conduction (dromotrope +) et relaxation (lusitrope +)."
      },
      {
        "q": "Que traduit l'onde T sur un tracé ECG normal ?",
        "options": [
          "La dépolarisation des oreillettes",
          "La repolarisation des oreillettes",
          "La repolarisation des ventricules",
          "La contraction isovolumétrique"
        ],
        "answer": 2,
        "explanation": "L'onde T correspond à la repolarisation ventriculaire (qui s'effectue de l'épicarde vers l'endocarde)."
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
    ,
      {
        "q": "Quelle est la valeur physiologique normale du débit de filtration glomérulaire (DFG) chez un adulte jeune ?",
        "options": [
          "20 à 30 mL/min",
          "60 à 70 mL/min",
          "110 à 125 mL/min (environ 180 L/jour)",
          "600 mL/min"
        ],
        "answer": 2,
        "explanation": "Le DFG normal est d'environ 120 mL/min (pour un débit plasmatique rénal de ~600 mL/min, soit une fraction de filtration de 20 %)."
      },
      {
        "q": "Quelle substance endogène ou exogène sert d'étalon-or pour mesurer exactement le DFG car elle est librement filtrée et ni réabsorbée ni sécrétée ?",
        "options": [
          "Le glucose",
          "L'inuline",
          "L'acide para-aminohippurique (PAH)",
          "L'urée"
        ],
        "answer": 1,
        "explanation": "La clairance de l'inuline est strictement égale au DFG. Le PAH, lui, est presque totalement éliminé en un passage et mesure le débit plasmatique rénal."
      },
      {
        "q": "Quelle proportion du sodium et de l'eau filtrés est réabsorbée au niveau du tube contourné proximal (TCP) ?",
        "options": [
          "Environ 10 %",
          "Environ 25 %",
          "Environ 65 à 70 %",
          "Environ 99 %"
        ],
        "answer": 2,
        "explanation": "Le TCP assure la réabsorption iso-osmotique massive d'environ 65–70 % du Na+ et de l'eau filtrés, ainsi que de 100 % du glucose et des acides aminés."
      },
      {
        "q": "Quel cotransporteur apical de la branche ascendante large de l'anse de Henlé est la cible des diurétiques de l'anse (furosémide) ?",
        "options": [
          "NCC (cotransporteur Na+/Cl-)",
          "NKCC2 (cotransporteur Na+/K+/2Cl-)",
          "ENaC (canal sodique épithélial)",
          "SGLT2 (cotransporteur Na+/glucose)"
        ],
        "answer": 1,
        "explanation": "NKCC2 réabsorbe Na+, K+ et 2 Cl- dans la branche ascendante large (imperméable à l'eau), créant le gradient cortico-papillaire."
      },
      {
        "q": "Pourquoi la branche ascendante de l'anse de Henlé est-elle qualifiée de « segment de dilution » ?",
        "options": [
          "Parce qu'elle sécrète activement de l'eau dans la lumière",
          "Parce qu'elle réabsorbe activement des solutés (NaCl) tout en étant totalement imperméable à l'eau",
          "Parce qu'elle réabsorbe uniquement de l'urée",
          "Parce que l'ADH y insère des aquaporines-2"
        ],
        "answer": 1,
        "explanation": "La sortie de NaCl sans sortie d'eau rend l'urine tubulaire hypotonique (diluée) à l'entrée du tube contourné distal."
      },
      {
        "q": "Quel est l'effet d'une constriction sélective de l'artériole efférente glomérulaire (par l'angiotensine II à faible dose) sur le DFG ?",
        "options": [
          "Une chute immédiate du DFG",
          "Une augmentation de la pression hydrostatique glomérulaire qui maintient ou augmente le DFG",
          "Une diminution de la fraction de filtration",
          "Un arrêt de la filtration"
        ],
        "answer": 1,
        "explanation": "En freinant la sortie du sang du glomérule, la constriction de l'artériole efférente augmente la pression hydrostatique glomérulaire (Pcg) et préserve le DFG."
      },
      {
        "q": "Quel transporteur de la membrane apicale du tube proximal assure la quasi-totalité de la réabsorption du glucose filtré (90 %) ?",
        "options": [
          "SGLT1",
          "SGLT2",
          "GLUT4",
          "ENaC"
        ],
        "answer": 1,
        "explanation": "SGLT2 (faible affinité, haute capacité) réabsorbe 90 % du glucose dans le segment S1 du TCP ; SGLT1 réabsorbe les 10 % restants."
      },
      {
        "q": "Comment agit l'hormone antidiurétique (ADH / vasopressine) sur les cellules principales du tube collecteur ?",
        "options": [
          "Elle inhibe la pompe Na+/K+-ATPase",
          "Elle se fixe sur les récepteurs V2 (Gs/AMPc) et déclenche l'insertion d'aquaporines-2 (AQP2) dans la membrane apicale",
          "Elle bloque les canaux ENaC",
          "Elle stimule l'excrétion de bicarbonate"
        ],
        "answer": 1,
        "explanation": "L'ADH via V2 et l'AMPc provoque la translocation des vésicules d'AQP2 à la membrane luminale, permettant la réabsorption d'eau selon le gradient médullaire."
      },
      {
        "q": "Quel est l'effet principal de l'aldostérone sur les cellules principales du tube collecteur cortical ?",
        "options": [
          "Stimulation de la synthèse et de l'activité des canaux ENaC et de la Na+/K+-ATPase, favorisant la réabsorption de Na+ et la sécrétion de K+",
          "Inhibition de la réabsorption de Na+ et rétention de K+",
          "Insertion d'aquaporines-2",
          "Blocage de l'anhydrase carbonique"
        ],
        "answer": 0,
        "explanation": "L'aldostérone (récepteur minéralocorticoïde) augmente la réabsorption de Na+ via ENaC et crée une négativité luminale qui favorise la sécrétion de K+ (canaux ROMK) et de H+."
      },
      {
        "q": "Quels sont les trois stimuli majeurs déclenchant la sécrétion de rénine par les cellules juxtaglomérulaires ?",
        "options": [
          "Hypervolémie, hypernatrémie et stimulation vagale",
          "Baisse de pression de perfusion rénale, diminution de la charge en NaCl à la macula densa et stimulation sympathique β1",
          "Hypertension artérielle, ANP élevé et hypokaliémie",
          "Alcalose métabolique, hypercalcémie et ADH basse"
        ],
        "answer": 1,
        "explanation": "La rénine est libérée en réponse à une baisse de perfusion rénale, une baisse de NaCl détectée par la macula densa, et l'activation des récepteurs β1-adrénergiques."
      },
      {
        "q": "Comment le rein compense-t-il une acidose respiratoire chronique ?",
        "options": [
          "En excrétant massivement des ions HCO3- dans les urines",
          "En augmentant la sécrétion tubulaire de H+, l'ammoniogenèse (NH4+) et la réabsorption/génération de HCO3-",
          "En inhibant l'anhydrase carbonique proximale",
          "En diminuant l'acidité titrable"
        ],
        "answer": 1,
        "explanation": "Face à une hypercapnie, le rein réabsorbe tout le HCO3- filtré et génère de nouveaux HCO3- en excrétant H+ sous forme de NH4+ et d'acidité titrable."
      },
      {
        "q": "Qu'est-ce que le rétrocontrôle tubulo-glomérulaire ?",
        "options": [
          "Une augmentation du DFG lorsque le débit de NaCl dans la macula densa augmente",
          "Une vasoconstriction de l'artériole afférente déclenchée par la macula densa lorsque l'apport distal de NaCl est trop élevé",
          "Une vasodilatation de l'artériole efférente par l'aldostérone",
          "Un mécanisme purement nerveux dépendant du nerf vague"
        ],
        "answer": 1,
        "explanation": "Si le DFG augmente trop, la macula densa détecte l'excès de NaCl et libère de l'adénosine/ATP qui contracte l'artériole afférente pour normaliser le DFG."
      },
      {
        "q": "Quelle structure de la barrière de filtration glomérulaire empêche le passage de l'albumine principalement grâce à ses charges négatives ?",
        "options": [
          "Les cellules mésangiales extraglomérulaires",
          "La membrane basale glomérulaire (héparane sulfate) et le glycocalyx des podocytes",
          "La macula densa",
          "L'épithélium du tube distal"
        ],
        "answer": 1,
        "explanation": "Les glycoprotéines polyanioniques (chargées négativement) de la membrane basale et des pédicelles repoussent l'albumine, elle-même chargée négativement."
      },
      {
        "q": "Quelle est la clairance rénale d'une substance dont la concentration urinaire est nulle (ex. : glucose chez un sujet sain normoglycémique) ?",
        "options": [
          "120 mL/min",
          "600 mL/min",
          "0 mL/min",
          "1 mL/min"
        ],
        "answer": 2,
        "explanation": "Clairance = (U × V) / P. Si la concentration urinaire U = 0 (réabsorption complète), la clairance est nulle."
      },
      {
        "q": "Quel transporteur apical du tube contourné distal (TCD) est inhibé par les diurétiques thiazidiques (hydrochlorothiazide) ?",
        "options": [
          "NKCC2",
          "NCC (cotransporteur Na+/Cl-)",
          "ENaC",
          "NHE3"
        ],
        "answer": 1,
        "explanation": "Les thiazidiques bloquent le cotransporteur électroneutre Na+/Cl- (NCC) dans le segment initial du tube contourné distal."
      },
      {
        "q": "Quelle enzyme du tube contourné proximal est indispensable à la réabsorption des bicarbonates (HCO3-) ?",
        "options": [
          "La rénine",
          "L'anhydrase carbonique (membranaire et intracellulaire)",
          "L'enzyme de conversion de l'angiotensine",
          "La 1α-hydroxylase"
        ],
        "answer": 1,
        "explanation": "L'anhydrase carbonique catalyse la déshydratation de H2CO3 en CO2 + H2O dans la lumière et sa réhydratation dans la cellule pour régénérer HCO3-."
      },
      {
        "q": "Quelle hormone active est synthétisée par le rein grâce à la 1α-hydroxylase proximale sous l'action de la PTH ?",
        "options": [
          "L'érythropoïétine (EPO)",
          "Le calcitriol (1,25-dihydroxycholécalciférol)",
          "La calcitonine",
          "Le cortisol"
        ],
        "answer": 1,
        "explanation": "La PTH stimule la 1α-hydroxylase rénale qui convertit la 25(OH)D en calcitriol actif, augmentant l'absorption intestinale de Ca2+."
      },
      {
        "q": "Quel est l'effet de l'urée dans la médullaire interne du rein ?",
        "options": [
          "Elle est totalement imperméable au tube collecteur médullaire même sous ADH",
          "Elle contribue à près de 50 % de l'hyperosmolarité interstitielle papillaire grâce au recyclage médié par UT-A1/UT-A3 sous ADH",
          "Elle diminue l'osmolarité médullaire",
          "Elle bloque la sécrétion de K+"
        ],
        "answer": 1,
        "explanation": "Sous l'effet de l'ADH, les transporteurs UT-A1/A3 permettent la diffusion d'urée dans l'interstitium papillaire, renforçant le pouvoir de concentration des urines."
      },
      {
        "q": "Entre quelles valeurs de pression artérielle moyenne (PAM) le rein maintient-il un DFG quasi constant par autorégulation ?",
        "options": [
          "40 à 70 mmHg",
          "80 à 180 mmHg",
          "180 à 250 mmHg",
          "20 à 50 mmHg"
        ],
        "answer": 1,
        "explanation": "Grâce au réflexe myogénique et au rétrocontrôle tubulo-glomérulaire, le débit sanguin rénal et le DFG sont autorégulés entre ~80 et 180 mmHg de PAM."
      },
      {
        "q": "Où sont situées les cellules intercalaires de type A responsables de la sécrétion active de protons H+ (via H+-ATPase et H+/K+-ATPase) ?",
        "options": [
          "Dans la branche descendante fine de Henlé",
          "Dans le tube collecteur",
          "Dans le glomérule",
          "Dans le segment S1 du tube proximal"
        ],
        "answer": 1,
        "explanation": "Les cellules intercalaires α (type A) du tube collecteur sécrètent activement H+ dans l'urine et réabsorbent HCO3- via l'échangeur basolatéral AE1."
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
    ,
      {
        "q": "Quelle est la relation entre pKa, pKb et le produit ionique de l'eau pKe à 25 °C pour un couple acide/base conjugué ?",
        "options": [
          "pKa - pKb = 14",
          "pKa + pKb = pKe = 14",
          "pKa × pKb = 14",
          "pKa = pKb = 7"
        ],
        "answer": 1,
        "explanation": "Puisque Ka × Kb = Ke = 10⁻¹⁴ à 25 °C, on a toujours pKa + pKb = pKe = 14."
      },
      {
        "q": "Quelle formule donne le pH d'une solution aqueuse d'acide faible HA de concentration C (avec C ≥ 10⁻⁶ M et pKa > 2) ?",
        "options": [
          "pH = -log(C)",
          "pH = 1/2 (pKa - log C)",
          "pH = 7 + 1/2 (pKa + log C)",
          "pH = pKa + log(C)"
        ],
        "answer": 1,
        "explanation": "Pour un acide faible peu dissocié, [H3O+] = √(Ka × C), d'où pH = 1/2 (pKa - log C)."
      },
      {
        "q": "Quelle formule donne le pH d'une solution de base faible B de concentration C ?",
        "options": [
          "pH = 14 + log(C)",
          "pH = 1/2 (pKa - log C)",
          "pH = 7 + 1/2 (pKa + log C)",
          "pH = pKa - log(C)"
        ],
        "answer": 2,
        "explanation": "Pour une base faible conjuguée d'un acide de pKa, [OH-] = √(Kb × C), soit pH = 7 + 1/2 (pKa + log C)."
      },
      {
        "q": "Comment calcule-t-on le pH d'une solution d'ampholyte (comme HCO3- ou un acide aminé monoaminé-monocarboxylique pur) ?",
        "options": [
          "pH = 1/2 (pKa1 + pKa2)",
          "pH = pKa2 - pKa1",
          "pH = 7 + 1/2 log(C)",
          "pH = 1/2 (pKa1 - log C)"
        ],
        "answer": 0,
        "explanation": "Le pH d'un ampholyte pur est indépendant de sa concentration (hors dilutions extrêmes) et vaut la demi-somme des deux pKa encadrants : pH = (pKa1 + pKa2)/2."
      },
      {
        "q": "Dans une solution tampon constituée d'un mélange acide faible HA / base conjuguée A-, comment s'exprime l'équation d'Henderson-Hasselbalch ?",
        "options": [
          "pH = pKa + log([HA] / [A-])",
          "pH = pKa + log([A-] / [HA])",
          "pH = pKa - log([A-] / [HA])",
          "pH = 14 - pKa + log([A-] / [HA])"
        ],
        "answer": 1,
        "explanation": "pH = pKa + log([Base] / [Acide]) = pKa + log([A-] / [HA])."
      },
      {
        "q": "À quelle condition le pouvoir tampon β d'un couple acide/base est-il maximal ?",
        "options": [
          "Lorsque pH = 7,0",
          "Lorsque [HA] = 10 × [A-]",
          "Lorsque pH = pKa (soit [HA] = [A-])",
          "Lorsque la solution est infiniment diluée"
        ],
        "answer": 2,
        "explanation": "Le pouvoir tampon est maximal lorsque pH = pKa (concentrations égales d'acide et de base) et croît avec la concentration totale du tampon."
      },
      {
        "q": "Quel est l'effet d'une dilution modérée (par exemple par 2 ou par 5) d'une solution tampon concentrée sur son pH ?",
        "options": [
          "Le pH augmente de 1 unité",
          "Le pH diminue de 1 unité",
          "Le pH reste pratiquement inchangé car le rapport [A-]/[HA] ne varie pas",
          "Le pH devient égal à 7"
        ],
        "answer": 2,
        "explanation": "La dilution divise [A-] et [HA] par le même facteur ; le rapport [A-]/[HA] reste constant, donc le pH ne varie quasi pas (mais le pouvoir tampon diminue)."
      },
      {
        "q": "Quelle est la valeur physiologique normale du pH du sang artériel humain ?",
        "options": [
          "7,00 ± 0,05",
          "7,20 ± 0,02",
          "7,40 ± 0,02 (7,38 à 7,42)",
          "7,60 ± 0,05"
        ],
        "answer": 2,
        "explanation": "Le pH artériel normal est étroitement régulé entre 7,38 et 7,42 (moyenne 7,40)."
      },
      {
        "q": "Dans le système tampon ouvert bicarbonate / CO2 dissous du plasma (pKa = 6,1 à 37 °C), quel est le rapport normal [HCO3-] / [CO2 dissous] à pH 7,40 ?",
        "options": [
          "1 / 1",
          "10 / 1",
          "20 / 1 (24 mmol/L contre 1,2 mmol/L)",
          "1 / 20"
        ],
        "answer": 2,
        "explanation": "pH = 6,1 + log(24 / 1,2) = 6,1 + log(20) = 6,1 + 1,3 = 7,40. Ce système est très efficace car il est ouvert (ventilation pulmonaire)."
      },
      {
        "q": "Quel trouble acido-basique présente un pH artériel à 7,26, une PaCO2 à 62 mmHg (N : 35–45) et des HCO3- à 27 mmol/L (N : 22–26) ?",
        "options": [
          "Une acidose métabolique non compensée",
          "Une acidose respiratoire aiguë (ou partiellement compensée)",
          "Une alcalose respiratoire",
          "Une alcalose métabolique"
        ],
        "answer": 1,
        "explanation": "Le pH < 7,38 indique une acidémie, et la PaCO2 élevée (> 45 mmHg) montre que l'origine primaire est respiratoire (hypoventilation)."
      },
      {
        "q": "Quel trouble acido-basique correspond à un pH artériel à 7,28, des HCO3- à 14 mmol/L et une PaCO2 à 29 mmHg ?",
        "options": [
          "Acidose respiratoire",
          "Acidose métabolique avec compensation respiratoire (hyperventilation)",
          "Alcalose métabolique",
          "Alcalose respiratoire"
        ],
        "answer": 1,
        "explanation": "La baisse primitive des bicarbonates (14 mmol/L) entraîne une acidémie, partiellement compensée par une baisse de la PaCO2 (hyperventilation)."
      },
      {
        "q": "Pour un polyacide triprotique H3PO4 (pKa1 = 2,1 ; pKa2 = 7,2 ; pKa3 = 12,4), quelle espèce prédomine largement à pH = 7,2 ?",
        "options": [
          "H3PO4",
          "Un mélange équimolaire de H2PO4- et HPO4²-",
          "PO4³- pur",
          "Uniquement H3O+"
        ],
        "answer": 1,
        "explanation": "À pH = pKa2 = 7,2, les deux espèces du couple H2PO4- / HPO4²- sont à concentrations égales (tampon phosphate intracellulaire et urinaire)."
      },
      {
        "q": "Quelle formule permet de calculer le point isoélectrique (pHi) d'un acide aminé diacide comme l'acide glutamique (pKa1 = 2,2 ; pKaR = 4,3 ; pKa2 = 9,7) ?",
        "options": [
          "pHi = (pKa1 + pKa2) / 2 = 5,95",
          "pHi = (pKa1 + pKaR) / 2 = 3,25",
          "pHi = (pKaR + pKa2) / 2 = 7,00",
          "pHi = pKaR = 4,3"
        ],
        "answer": 1,
        "explanation": "Le pHi est la moyenne des deux pKa qui encadrent la forme zwitterionique neutre (ici entre +1/0 à 2,2 et 0/-1 à 4,3, soit 3,25)."
      },
      {
        "q": "Quelle charge globale porte un peptide dont le pHi est de 5,2 lorsqu'il est placé dans un tampon à pH = 8,0 ?",
        "options": [
          "Charge globale positive (cation)",
          "Charge globale nulle",
          "Charge globale négative (anion)",
          "Cela dépend uniquement de la température"
        ],
        "answer": 2,
        "explanation": "Lorsque pH > pHi, le milieu est plus basique que le point isoélectrique : les groupements ionisables perdent des H+ et la molécule devient chargée négativement."
      },
      {
        "q": "Lors du titrage d'un acide faible HA par une base forte NaOH, quelle est la relation au point de demi-équivalence ?",
        "options": [
          "pH = 7,0",
          "pH = pKa",
          "pH = 14 - pKa",
          "pH = 1/2 (pKa - log C)"
        ],
        "answer": 1,
        "explanation": "À la demi-équivalence, la moitié de HA a été convertie en A-, donc [A-] = [HA] et pH = pKa."
      },
      {
        "q": "Pourquoi le pH au point d'équivalence du titrage d'un acide faible HA par une base forte NaOH est-il supérieur à 7 ?",
        "options": [
          "Parce qu'il reste un excès de NaOH",
          "Parce que l'espèce présente à l'équivalence est la base faible conjuguée A-, qui hydrolyse l'eau en libérant OH-",
          "Parce que le pKa de l'acide est toujours supérieur à 7",
          "Parce que l'eau n'est pas ionisée"
        ],
        "answer": 1,
        "explanation": "À l'équivalence, tout HA est transformé en sa base conjuguée faible A- ; la solution a donc un caractère basique (pH > 7)."
      },
      {
        "q": "Quel est le pH d'une solution aqueuse de HCl (acide fort) à 10⁻⁸ mol/L à 25 °C ?",
        "options": [
          "pH = 8,00",
          "pH = 6,00",
          "pH ≈ 6,98 (légèrement inférieur à 7, jamais basique)",
          "pH = 7,50"
        ],
        "answer": 2,
        "explanation": "À très faible concentration, l'autoprotolyse de l'eau (10⁻⁷ M de H3O+) ne peut plus être négligée : un acide ne donne jamais un pH > 7."
      },
      {
        "q": "Quelle est la définition d'un acide et d'une base selon Brønsted-Lowry ?",
        "options": [
          "Un acide libère OH- et une base libère H+",
          "Un acide est un donneur de proton H+ et une base est un accepteur de proton H+",
          "Un acide accepte un doublet d'électrons et une base le donne",
          "Un acide a toujours un pKa < 0"
        ],
        "answer": 1,
        "explanation": "Selon Brønsted-Lowry, un couple acide/base échange un proton H+ : Acide ⇌ Base + H+."
      },
      {
        "q": "Quelle formule donne le coefficient de dissociation α d'un acide faible selon la loi de dilution d'Ostwald (lorsque α << 1) ?",
        "options": [
          "α = √(Ka / C)",
          "α = Ka × C",
          "α = C / Ka",
          "α = 1 - Ka"
        ],
        "answer": 0,
        "explanation": "Ka = Cα² / (1 - α) ≈ Cα², d'où α = √(Ka / C) : plus on dilue un acide faible (C diminue), plus son taux de dissociation α augmente."
      },
      {
        "q": "Quelle espèce ampholyte possède à la fois un caractère acide et un caractère basique en solution aqueuse ?",
        "options": [
          "L'ion chlorure Cl-",
          "L'ion hydrogénocarbonate HCO3-",
          "L'ion sodium Na+",
          "L'ion nitrate NO3-"
        ],
        "answer": 1,
        "explanation": "HCO3- peut capter un proton (donnant H2CO3) ou céder un proton (donnant CO3²-) : c'est un ampholyte."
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

  // Création & Fiches
  const [newTitle, setNewTitle] = useState('');
  const [newSubject, setNewSubject] = useState('Physiologie');
  const [courseText, setCourseText] = useState('');
  const [pdfName, setPdfName] = useState('');
  const [questionLength, setQuestionLength] = useState('auto'); // 'auto' | '20' | '40' | '70'
  const [generating, setGenerating] = useState(false);
  const [genError, setGenError] = useState('');
  const [studySheet, setStudySheet] = useState(null);
  const [generatingSheet, setGeneratingSheet] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speechRate, setSpeechRate] = useState(1.1);

  const stopSpeech = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  };

  useEffect(() => {
    return () => stopSpeech();
  }, [view]);

  const togglePodcastRead = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      alert("La synthèse vocale n'est pas supportée par ce navigateur.");
      return;
    }
    if (isSpeaking) {
      stopSpeech();
      return;
    }
    if (!studySheet) return;

    window.speechSynthesis.cancel();

    const sections = [
      `Fiche de révision : ${studySheet.title}.`,
      `Résumé essentiel : ${studySheet.summary}`,
      Array.isArray(studySheet.keyPoints) && studySheet.keyPoints.length > 0
        ? `Notions clés à retenir : ${studySheet.keyPoints.join('. ')}.`
        : '',
      Array.isArray(studySheet.formulasAndDefinitions) && studySheet.formulasAndDefinitions.length > 0
        ? `Formules et définitions : ${studySheet.formulasAndDefinitions.join('. ')}.`
        : '',
      Array.isArray(studySheet.examTraps) && studySheet.examTraps.length > 0
        ? `Attention aux pièges d'examen : ${studySheet.examTraps.join('. ')}.`
        : ''
    ].filter(Boolean);

    const fullText = sections.join(' ... ').replace(/[*#]/g, '');
    const utterance = new SpeechSynthesisUtterance(fullText);
    utterance.lang = 'fr-FR';
    utterance.rate = speechRate;

    const voices = window.speechSynthesis.getVoices();
    const frVoice = voices.find((v) => v.lang.startsWith('fr') && /thomas|audrey|amelie|google|natural/i.test(v.name))
      || voices.find((v) => v.lang.startsWith('fr'));
    if (frVoice) utterance.voice = frVoice;

    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  // Modes révision, examen, erreurs & progression
  const [quizMode, setQuizMode] = useState('training'); // 'training' | 'exam'
  const [examGrading, setExamGrading] = useState('standard'); // 'standard' | 'negative'
  const [timeLeft, setTimeLeft] = useState(0);
  const [userAnswers, setUserAnswers] = useState({});
  const [wrongQuestions, setWrongQuestions] = useState([]);
  const [isRetryErrors, setIsRetryErrors] = useState(false);

  // Aide IA approfondie ("Pourquoi j'ai faux ?")
  const [deepExplain, setDeepExplain] = useState('');
  const [loadingExplain, setLoadingExplain] = useState(false);

  // Organisation, recherche, enrichissement & stats locales
  const [searchQuery, setSearchQuery] = useState('');
  const [subjectFilter, setSubjectFilter] = useState('Toutes');
  const [enrichingId, setEnrichingId] = useState(null);
  const [copiedId, setCopiedId] = useState(null);
  const [savedSession, setSavedSession] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('quizipharma_saved_session') || 'null');
    } catch {
      return null;
    }
  });
  const [masteryStats, setMasteryStats] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('quizipharma_mastery') || '{}');
    } catch {
      return {};
    }
  });

  const SUBJECTS = ['Toutes', 'Physiologie', 'Chimie Organique', 'Pharmacologie', 'Biophysique', 'Général'];

  const inferSubject = (c) => {
    if (c.subject) return c.subject;
    const t = `${c.title} ${c.tag || ''}`.toLowerCase();
    if (t.includes('chimie') || t.includes('acide') || t.includes('base') || t.includes('ampholyte')) return 'Chimie Organique';
    if (t.includes('physio') || t.includes('rénale') || t.includes('cardio') || t.includes('somesth')) return 'Physiologie';
    if (t.includes('pharma') || t.includes('médicament') || t.includes('cinétique')) return 'Pharmacologie';
    if (t.includes('biophys') || t.includes('optique') || t.includes('radio')) return 'Biophysique';
    return 'Général';
  };

  const allCourses = [...DEFAULT_COURSES, ...customCourses].map((c) => ({
    ...c,
    subject: inferSubject(c)
  }));

  const filteredCourses = allCourses.filter((c) => {
    const matchSubject = subjectFilter === 'Toutes' || c.subject === subjectFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchSearch = !q || c.title.toLowerCase().includes(q) || (c.desc || '').toLowerCase().includes(q) || (c.tag || '').toLowerCase().includes(q);
    return matchSubject && matchSearch;
  });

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

  const loadCustomCourses = async () => {
    const { data } = await supabase
      .from('custom_courses')
      .select('*')
      .order('created_at', { ascending: false });

    if (data) {
      const formatted = data.map((item) => {
        const rawAuthor = item.author || 'Étudiant';
        const parts = rawAuthor.split(' • ');
        const authorName = parts[0];
        const parsedSubject = parts[1] || null;
        return {
          id: `custom_${item.id}`,
          dbId: item.id,
          title: item.title,
          subject: parsedSubject,
          tag: `Ajouté par ${authorName}${parsedSubject ? ' • ' + parsedSubject : ''}`,
          desc: 'Quiz généré automatiquement à partir du cours importé.',
          color: '#8b5cf6',
          bgLight: '#f5f3ff',
          icon: '📄',
          isCustom: true,
          questions: item.questions
        };
      });
      setCustomCourses(formatted);

      const params = new URLSearchParams(window.location.search);
      const sharedId = params.get('quiz');
      if (sharedId) {
        const found = [...DEFAULT_COURSES, ...formatted].find((c) => c.id === sharedId);
        if (found) {
          setCourse(found);
          setQIndex(0);
          setPicked(null);
          setScore(0);
          setUserAnswers({});
          setWrongQuestions([]);
          setView('quiz');
        }
      }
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

  useEffect(() => {
    if (view === 'quiz' && course && !isRetryErrors) {
      const payload = {
        course,
        qIndex,
        score,
        userAnswers,
        wrongQuestions,
        quizMode,
        examGrading,
        timeLeft,
        savedAt: Date.now()
      };
      localStorage.setItem('quizipharma_saved_session', JSON.stringify(payload));
      setSavedSession(payload);
    }
  }, [view, course, qIndex, score, userAnswers, wrongQuestions, quizMode, examGrading, timeLeft, isRetryErrors]);

  useEffect(() => {
    if (view !== 'quiz' || quizMode !== 'exam' || !course) return;
    if (timeLeft <= 0) {
      finishExam();
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft((t) => (t > 0 ? t - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [view, quizMode, timeLeft, course]);

  const formatTimer = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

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

  const handleCopyShareLink = (e, c) => {
    e.stopPropagation();
    const url = `${window.location.origin}${window.location.pathname}?quiz=${encodeURIComponent(c.id)}`;
    navigator.clipboard.writeText(url);
    setCopiedId(c.id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const handleEnrichCourse = async (e, c) => {
    e.stopPropagation();
    if (!GEMINI_API_KEY) {
      alert("Clé API Gemini manquante.");
      return;
    }
    setEnrichingId(c.id);
    try {
      const existingTitles = c.questions.slice(0, 35).map((q) => q.q).join('\n- ');
      const prompt = `Tu es un professeur de faculté de pharmacie/médecine. Génère 20 NOUVELLES questions de QCM difficiles et précises sur le thème "${c.title}" (${c.subject || 'Sciences pharmaceutiques'}).
IMPORTANT : Ne répète AUCUNE des questions déjà existantes ci-dessous :
- ${existingTitles}

Réponds UNIQUEMENT avec un tableau JSON valide respectant strictement cette structure :
[
  {
    "q": "Intitulé clair de la question ?",
    "options": ["Choix A", "Choix B", "Choix C", "Choix D"],
    "answer": 0,
    "explanation": "Explication concise de la bonne réponse."
  }
]`;

      const data = await callGeminiWithFallback({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          responseMimeType: "application/json",
          maxOutputTokens: 12000,
          temperature: 0.5
        },
        safetySettings: [
          { category: "HARM_CATEGORY_DANGEROUS_CONTENT", threshold: "BLOCK_NONE" },
          { category: "HARM_CATEGORY_HARASSMENT", threshold: "BLOCK_NONE" },
          { category: "HARM_CATEGORY_HATE_SPEECH", threshold: "BLOCK_NONE" },
          { category: "HARM_CATEGORY_SEXUALLY_EXPLICIT", threshold: "BLOCK_NONE" }
        ]
      });

      const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      const parsed = JSON.parse(rawText);
      if (!Array.isArray(parsed) || parsed.length === 0) throw new Error("Réponse vide");

      const shuffledNew = parsed.slice(0, 20).map((item) => {
        if (!Array.isArray(item.options) || typeof item.answer !== "number") return item;
        const correctText = item.options[item.answer];
        const shuffled = [...item.options];
        for (let i = shuffled.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return { ...item, options: shuffled, answer: shuffled.indexOf(correctText) };
      });

      const updatedQuestions = [...c.questions, ...shuffledNew];

      if (c.isCustom && c.dbId) {
        const { error } = await supabase
          .from('custom_courses')
          .update({ questions: updatedQuestions })
          .eq('id', c.dbId);
        if (error) throw error;
        setCustomCourses((prev) =>
          prev.map((item) => (item.id === c.id ? { ...item, questions: updatedQuestions } : item))
        );
      } else {
        setCustomCourses((prev) => {
          const exists = prev.find((x) => x.id === c.id);
          if (exists) {
            return prev.map((x) => (x.id === c.id ? { ...x, questions: updatedQuestions } : x));
          }
          return prev;
        });
        const idx = DEFAULT_COURSES.findIndex((x) => x.id === c.id);
        if (idx !== -1) DEFAULT_COURSES[idx].questions = updatedQuestions;
      }
      alert(`+${shuffledNew.length} nouvelles questions ajoutées à "${c.title}" !`);
    } catch (err) {
      alert("Erreur lors de l'ajout de questions : " + err.message);
    } finally {
      setEnrichingId(null);
    }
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

  const handleGenerateStudySheet = async () => {
    if (!newTitle.trim() || courseText.trim().length < 150) {
      setGenError("Ajoute un titre et un contenu de cours suffisant pour générer la fiche de synthèse.");
      return;
    }
    if (!GEMINI_API_KEY) {
      setGenError("Clé API Gemini manquante.");
      return;
    }
    setGeneratingSheet(true);
    setGenError('');
    try {
      const prompt = `Tu es un professeur de faculté de pharmacie/médecine. À partir du cours ci-dessous intitulé "${newTitle.trim()}", rédige une FICHE DE SYNTHÈSE ULTRA-CLAIRE pour réviser les partiels.
Structure la réponse en JSON valide strictement sous cette forme :
{
  "title": "Titre de la fiche",
  "summary": "Résumé essentiel en 3-4 phrases",
  "keyPoints": ["Notion clé 1 détaillée", "Notion clé 2 détaillée", "..."],
  "formulasAndDefinitions": ["Formule ou définition 1", "..."],
  "examTraps": ["Piège fréquent au concours 1", "Piège fréquent 2", "..."],
  "flashcards": [
    { "front": "Question rapide / Terme", "back": "Réponse précise" }
  ]
}
Génère au moins 8 notions clés, 5 pièges d'examen et 10 flashcards.

COURS :
${courseText.slice(0, 35000)}`;

      const data = await callGeminiWithFallback({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          responseMimeType: "application/json",
          maxOutputTokens: 12000,
          temperature: 0.3
        }
      });

      const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      const parsed = JSON.parse(rawText);
      setStudySheet(parsed);
      setView('sheet');
    } catch (err) {
      setGenError("Erreur lors de la génération de la fiche : " + err.message);
    } finally {
      setGeneratingSheet(false);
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
      const targetQuestionCount =
        questionLength !== 'auto'
          ? parseInt(questionLength, 10)
          : courseLen > 12000
          ? 70
          : courseLen > 6000
          ? 55
          : 40;

      const prompt = `Tu es un professeur de faculté de pharmacie/médecine. À partir du cours ci-dessous, génère exactement ${targetQuestionCount} questions de QCM difficiles et précises pour réviser un examen.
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
${courseText.slice(0, 35000)}`;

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

      const authorWithSubject = `${pseudo.trim()} • ${newSubject}`;

      const { data: inserted, error: dbError } = await supabase
        .from('custom_courses')
        .insert([{
          title: newTitle.trim(),
          author: authorWithSubject,
          questions: shuffledQuestions
        }])
        .select()
        .single();

      if (dbError) throw dbError;

      const createdCourse = {
        id: `custom_${inserted.id}`,
        dbId: inserted.id,
        title: inserted.title,
        subject: newSubject,
        tag: `Ajouté par ${pseudo.trim()} • ${newSubject}`,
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

  const recordMastery = (courseId, finalScore, total) => {
    const pct = Math.round((finalScore / total) * 100);
    setMasteryStats((prev) => {
      const existing = prev[courseId] || { bestPct: 0, attempts: 0 };
      const updated = {
        ...prev,
        [courseId]: {
          bestPct: Math.max(existing.bestPct, pct),
          attempts: existing.attempts + 1,
          lastScore: `${finalScore}/${total}`
        }
      };
      localStorage.setItem('quizipharma_mastery', JSON.stringify(updated));
      return updated;
    });
  };

  const startQuiz = (c, options = {}) => {
    if (!pseudo.trim()) {
      setPseudoError(true);
      return;
    }
    setPseudoError(false);
    localStorage.setItem('quiz_pseudo', pseudo.trim());

    const mode = options.mode || quizMode;
    const retryMode = Boolean(options.isRetry);

    setCourse(c);
    setQIndex(0);
    setPicked(null);
    setScore(0);
    setUserAnswers({});
    setWrongQuestions([]);
    setDeepExplain('');
    setIsRetryErrors(retryMode);
    if (mode === 'exam') {
      setTimeLeft(c.questions.length * 60);
    }
    setView('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resumeSavedQuiz = () => {
    if (!savedSession || !savedSession.course) return;
    setCourse(savedSession.course);
    setQIndex(savedSession.qIndex || 0);
    setScore(savedSession.score || 0);
    setUserAnswers(savedSession.userAnswers || {});
    setWrongQuestions(savedSession.wrongQuestions || []);
    setQuizMode(savedSession.quizMode || 'training');
    setExamGrading(savedSession.examGrading || 'standard');
    setTimeLeft(savedSession.timeLeft || 600);
    setPicked(null);
    setDeepExplain('');
    setIsRetryErrors(false);
    setView('quiz');
  };

  const answerQuestion = (idx) => {
    if (quizMode === 'exam') {
      setUserAnswers((prev) => ({ ...prev, [qIndex]: idx }));
      setPicked(idx);
      return;
    }
    if (picked !== null) return;
    setPicked(idx);
    setDeepExplain('');
    const currentQ = course.questions[qIndex];
    setUserAnswers((prev) => ({ ...prev, [qIndex]: idx }));
    if (idx === currentQ.answer) {
      setScore((s) => s + 1);
    } else {
      setWrongQuestions((prev) => [...prev, currentQ]);
    }
  };

  const askDeepExplanation = async () => {
    if (!course || picked === null || !GEMINI_API_KEY) return;
    setLoadingExplain(true);
    try {
      const qObj = course.questions[qIndex];
      const prompt = `Tu es un tuteur de pharmacie/médecine bienveillant. L'étudiant a répondu "${qObj.options[picked]}" à la question :
"${qObj.q}"
Alors que la bonne réponse est : "${qObj.options[qObj.answer]}".
Explication de base : ${qObj.explanation}

Explique en 4-5 lignes maximum :
1) Pourquoi la réponse choisie est un piège classique,
2) Un moyen mnémotechnique simple pour ne plus jamais se tromper.`;

      const data = await callGeminiWithFallback({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { maxOutputTokens: 600, temperature: 0.5 }
      });
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || "Impossible de générer l'astuce.";
      setDeepExplain(text);
    } catch (err) {
      setDeepExplain("Erreur : " + err.message);
    } finally {
      setLoadingExplain(false);
    }
  };

  const finishExam = async () => {
    if (!course) return;
    let rawCorrect = 0;
    let rawWrong = 0;
    const missed = [];

    course.questions.forEach((q, idx) => {
      const ans = userAnswers[idx];
      if (ans === q.answer) {
        rawCorrect += 1;
      } else {
        missed.push(q);
        if (ans !== undefined) rawWrong += 1;
      }
    });

    const computedScore =
      examGrading === 'negative'
        ? Math.max(0, Math.round((rawCorrect - rawWrong * 0.5) * 10) / 10)
        : rawCorrect;

    setScore(computedScore);
    setWrongQuestions(missed);
    localStorage.removeItem('quizipharma_saved_session');
    setSavedSession(null);
    recordMastery(course.id, Math.round(computedScore), course.questions.length);
    setView('result');

    await supabase.from('scores').insert([{
      pseudo: pseudo.trim(),
      course_id: course.id,
      course_title: `${course.title} (Examen)`,
      score: Math.round(computedScore),
      total: course.questions.length
    }]);
    loadBoard();
  };

  const nextQuestion = async () => {
    if (quizMode === 'exam') {
      if (qIndex + 1 < course.questions.length) {
        const nextIdx = qIndex + 1;
        setQIndex(nextIdx);
        setPicked(userAnswers[nextIdx] !== undefined ? userAnswers[nextIdx] : null);
      } else {
        await finishExam();
      }
      return;
    }

    if (qIndex + 1 < course.questions.length) {
      setQIndex((i) => i + 1);
      setPicked(null);
      setDeepExplain('');
    } else {
      localStorage.removeItem('quizipharma_saved_session');
      setSavedSession(null);
      if (!isRetryErrors) {
        recordMastery(course.id, score, course.questions.length);
      }
      setView('result');
      if (!isRetryErrors) {
        await supabase.from('scores').insert([{
          pseudo: pseudo.trim(),
          course_id: course.id,
          course_title: course.title,
          score,
          total: course.questions.length
        }]);
        loadBoard();
      }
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
            {savedSession && savedSession.course && (
              <div
                style={{
                  background: '#fefce8',
                  border: '1px solid #fde047',
                  borderRadius: 14,
                  padding: '14px 18px',
                  marginBottom: 18,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: 12
                }}
              >
                <div>
                  <strong>⏸️ Quiz en pause : {savedSession.course.title}</strong>
                  <div style={{ fontSize: 13, color: '#713f12' }}>
                    Question {savedSession.qIndex + 1} sur {savedSession.course.questions.length} • Score actuel : {savedSession.score}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button
                    className="btn-ghost"
                    onClick={() => {
                      localStorage.removeItem('quizipharma_saved_session');
                      setSavedSession(null);
                    }}
                  >
                    Ignorer
                  </button>
                  <button
                    className="btn-start"
                    style={{ background: '#ca8a04' }}
                    onClick={resumeSavedQuiz}
                  >
                    Reprendre à la Q{savedSession.qIndex + 1} →
                  </button>
                </div>
              </div>
            )}

            <div className={`pseudo-card ${pseudoError ? 'error-border' : ''}`}>
              <div className="pseudo-header">
                <span className="step-badge">Étape 1</span>
                <label htmlFor="pseudo-input">Entre ton pseudo & choisis ton mode</label>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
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

                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    onClick={() => setQuizMode('training')}
                    style={{
                      padding: '10px 14px',
                      borderRadius: 10,
                      border: quizMode === 'training' ? '2px solid #6366f1' : '1px solid #e2e8f0',
                      background: quizMode === 'training' ? '#eef2ff' : '#fff',
                      color: quizMode === 'training' ? '#4338ca' : '#475569',
                      fontWeight: 600,
                      cursor: 'pointer'
                    }}
                  >
                    🎯 Entraînement (corrigé direct)
                  </button>
                  <button
                    type="button"
                    onClick={() => setQuizMode('exam')}
                    style={{
                      padding: '10px 14px',
                      borderRadius: 10,
                      border: quizMode === 'exam' ? '2px solid #dc2626' : '1px solid #e2e8f0',
                      background: quizMode === 'exam' ? '#fef2f2' : '#fff',
                      color: quizMode === 'exam' ? '#b91c1c' : '#475569',
                      fontWeight: 600,
                      cursor: 'pointer'
                    }}
                  >
                    ⏱️ Mode Examen (chrono + note /20)
                  </button>
                </div>
              </div>

              {quizMode === 'exam' && (
                <div style={{ marginTop: 12, fontSize: 13, display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
                  <span style={{ fontWeight: 600, color: '#991b1b' }}>Barème concours :</span>
                  <label style={{ cursor: 'pointer' }}>
                    <input
                      type="radio"
                      checked={examGrading === 'standard'}
                      onChange={() => setExamGrading('standard')}
                    />{' '}
                    Classique (+1 / 0)
                  </label>
                  <label style={{ cursor: 'pointer' }}>
                    <input
                      type="radio"
                      checked={examGrading === 'negative'}
                      onChange={() => setExamGrading('negative')}
                    />{' '}
                    Points négatifs (+1 / -0,5 par erreur)
                  </label>
                </div>
              )}

              {pseudoError && (
                <p className="error-msg">⚠️ Indique un pseudo ci-dessus avant de continuer.</p>
              )}
            </div>

            <div className="section-header-row">
              <div className="section-title" style={{ marginBottom: 0 }}>
                <span className="step-badge">Étape 2</span>
                <h2>Choisis un quiz ({filteredCourses.length} disponibles)</h2>
              </div>
              <button className="btn-outline-purple" onClick={() => {
                if (!pseudo.trim()) return setPseudoError(true);
                setView('create');
              }}>
                ✨ Générer QCM ou Fiche depuis mon PDF
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 18 }}>
              <input
                type="text"
                placeholder="🔍 Rechercher un chapitre, un thème (ex : Rénale, Acides, Cardio...)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px 14px',
                  borderRadius: 10,
                  border: '1px solid #cbd5e1',
                  fontSize: 14
                }}
              />
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {SUBJECTS.map((subj) => (
                  <button
                    key={subj}
                    onClick={() => setSubjectFilter(subj)}
                    style={{
                      padding: '6px 12px',
                      borderRadius: 999,
                      border: 'none',
                      fontSize: 13,
                      fontWeight: 600,
                      cursor: 'pointer',
                      background: subjectFilter === subj ? '#4f46e5' : '#e2e8f0',
                      color: subjectFilter === subj ? '#fff' : '#334155'
                    }}
                  >
                    {subj}
                  </button>
                ))}
              </div>
            </div>

            <div className="courses-grid">
              {filteredCourses.map((c) => {
                const stat = masteryStats[c.id];
                return (
                  <div key={c.id} className="course-card">
                    <div className="course-top">
                      <span className="course-icon" style={{ background: c.bgLight, color: c.color }}>
                        {c.icon}
                      </span>
                      <div className="course-top-right">
                        <span className="course-tag" style={{ color: c.color, background: c.bgLight }}>
                          {c.tag}
                        </span>
                        <button
                          className="btn-delete"
                          title="Copier le lien de partage"
                          onClick={(e) => handleCopyShareLink(e, c)}
                        >
                          {copiedId === c.id ? '✅' : '🔗'}
                        </button>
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

                    {stat && (
                      <div style={{ marginBottom: 12 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#475569', marginBottom: 4 }}>
                          <span>Meilleur score : <strong>{stat.bestPct}%</strong> ({stat.lastScore})</span>
                          <span>{stat.attempts} essai{stat.attempts > 1 ? 's' : ''}</span>
                        </div>
                        <div style={{ height: 6, background: '#e2e8f0', borderRadius: 999, overflow: 'hidden' }}>
                          <div
                            style={{
                              width: `${stat.bestPct}%`,
                              height: '100%',
                              background: stat.bestPct >= 80 ? '#10b981' : stat.bestPct >= 50 ? '#3b82f6' : '#f59e0b'
                            }}
                          />
                        </div>
                      </div>
                    )}

                    <div className="course-footer" style={{ flexWrap: 'wrap', gap: 8 }}>
                      <span className="q-count">{c.questions.length} questions • QCM</span>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button
                          type="button"
                          onClick={(e) => handleEnrichCourse(e, c)}
                          disabled={enrichingId === c.id}
                          style={{
                            padding: '8px 10px',
                            borderRadius: 10,
                            border: '1px solid #cbd5e1',
                            background: '#f8fafc',
                            fontSize: 12,
                            fontWeight: 600,
                            cursor: 'pointer',
                            color: '#334155'
                          }}
                          title="Ajouter 20 nouvelles questions IA à ce module"
                        >
                          {enrichingId === c.id ? '⏳...' : '+20 QCM'}
                        </button>
                        <button
                          className="btn-start"
                          style={{ background: quizMode === 'exam' ? '#dc2626' : c.color }}
                          onClick={() => startQuiz(c)}
                        >
                          {quizMode === 'exam' ? 'Examen ⏱️' : 'Démarrer →'}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {view === 'create' && (
          <div className="quiz-card">
            <div className="quiz-meta">
              <span className="pill" style={{ background: '#f5f3ff', color: '#7c3aed' }}>
                ✨ Générateur IA • QCM & Fiches de synthèse
              </span>
              <button className="btn-ghost" onClick={() => setView('home')}>✕ Annuler</button>
            </div>

            <h2 className="question-text" style={{ marginBottom: 8 }}>
              Transforme un cours en QCM ou Fiche de révision
            </h2>
            <p className="course-desc" style={{ marginBottom: 22 }}>
              Importe un fichier PDF ou colle le texte de ton cours. L'IA génère un quiz complet ou une fiche structurée avec pièges et flashcards.
            </p>

            <form onSubmit={handleGenerateQuiz} className="create-form">
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
                <div className="form-group">
                  <label>Titre du cours / chapitre *</label>
                  <input
                    type="text"
                    placeholder="Ex : Physiologie respiratoire..."
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    style={{ maxWidth: '100%' }}
                  />
                </div>

                <div className="form-group">
                  <label>Matière (UE)</label>
                  <select
                    value={newSubject}
                    onChange={(e) => setNewSubject(e.target.value)}
                    style={{ width: '100%', padding: '11px 14px', borderRadius: 10, border: '1px solid #cbd5e1' }}
                  >
                    {SUBJECTS.filter((s) => s !== 'Toutes').map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Longueur du quiz</label>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {[
                    { id: 'auto', label: '⚡ Auto (40 à 70 QCM)' },
                    { id: '20', label: '🚇 Rapide (20 QCM)' },
                    { id: '40', label: '📚 Standard (40 QCM)' },
                    { id: '70', label: '🔥 Intensif (70 QCM)' }
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setQuestionLength(opt.id)}
                      style={{
                        padding: '8px 12px',
                        borderRadius: 10,
                        border: questionLength === opt.id ? '2px solid #7c3aed' : '1px solid #cbd5e1',
                        background: questionLength === opt.id ? '#f5f3ff' : '#fff',
                        color: questionLength === opt.id ? '#6d28d9' : '#334155',
                        fontWeight: 600,
                        fontSize: 13,
                        cursor: 'pointer'
                      }}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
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

              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <button type="submit" className="btn-next" style={{ background: '#7c3aed', flex: 1 }} disabled={generating || generatingSheet}>
                  {generating ? '⏳ Génération des QCM en cours (~15 sec)...' : '🚀 Générer le quiz et lancer'}
                </button>
                <button
                  type="button"
                  className="btn-secondary"
                  style={{ flex: 1 }}
                  disabled={generating || generatingSheet}
                  onClick={handleGenerateStudySheet}
                >
                  {generatingSheet ? '⏳ Création de la fiche...' : '📑 Générer une fiche de synthèse'}
                </button>
              </div>
            </form>
          </div>
        )}

        {view === 'sheet' && studySheet && (
          <div className="quiz-card">
            <div className="quiz-meta">
              <span className="pill" style={{ background: '#ecfdf5', color: '#059669' }}>
                📑 Fiche de synthèse IA
              </span>
              <button className="btn-ghost" onClick={() => setView('home')}>← Retour accueil</button>
            </div>

            <div
              style={{
                background: 'linear-gradient(135deg, #eef2ff 0%, #f5f3ff 100%)',
                border: '1px solid #c7d2fe',
                borderRadius: 12,
                padding: '12px 16px',
                marginBottom: 16,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: 10
              }}
            >
              <div>
                <div style={{ fontWeight: 700, color: '#3730a3', fontSize: 14 }}>
                  🎧 Mode Podcast (Écoute dans les transports)
                </div>
                <div style={{ fontSize: 12, color: '#4f46e5' }}>
                  Lit à voix haute le résumé, les notions clés et les pièges d'examen
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <select
                  value={speechRate}
                  onChange={(e) => {
                    const newRate = parseFloat(e.target.value);
                    setSpeechRate(newRate);
                    if (isSpeaking) stopSpeech();
                  }}
                  title="Vitesse de lecture"
                  style={{
                    padding: '7px 10px',
                    borderRadius: 8,
                    border: '1px solid #a5b4fc',
                    background: '#fff',
                    fontSize: 13,
                    fontWeight: 600,
                    color: '#3730a3'
                  }}
                >
                  <option value="0.9">0.9x</option>
                  <option value="1">1.0x</option>
                  <option value="1.1">1.1x</option>
                  <option value="1.25">1.25x</option>
                  <option value="1.5">1.5x</option>
                </select>

                <button
                  type="button"
                  onClick={togglePodcastRead}
                  style={{
                    padding: '9px 14px',
                    borderRadius: 10,
                    border: 'none',
                    background: isSpeaking ? '#dc2626' : '#4f46e5',
                    color: '#fff',
                    fontWeight: 700,
                    fontSize: 13,
                    cursor: 'pointer'
                  }}
                >
                  {isSpeaking ? '⏹️ Arrêter la lecture' : '🔊 Écouter la fiche de synthèse'}
                </button>
              </div>
            </div>

            <h2 className="question-text" style={{ marginBottom: 10 }}>{studySheet.title}</h2>
            <p style={{ background: '#f8fafc', padding: 14, borderRadius: 10, marginBottom: 18, lineHeight: 1.6 }}>
              {studySheet.summary}
            </p>

            {Array.isArray(studySheet.keyPoints) && studySheet.keyPoints.length > 0 && (
              <div style={{ marginBottom: 20 }}>
                <h3 style={{ marginBottom: 8 }}>📌 Notions essentielles</h3>
                <ul style={{ paddingLeft: 20, lineHeight: 1.7 }}>
                  {studySheet.keyPoints.map((pt, i) => <li key={i}>{pt}</li>)}
                </ul>
              </div>
            )}

            {Array.isArray(studySheet.formulasAndDefinitions) && studySheet.formulasAndDefinitions.length > 0 && (
              <div style={{ marginBottom: 20 }}>
                <h3 style={{ marginBottom: 8 }}>📐 Formules & Définitions</h3>
                <ul style={{ paddingLeft: 20, lineHeight: 1.7 }}>
                  {studySheet.formulasAndDefinitions.map((f, i) => <li key={i}>{f}</li>)}
                </ul>
              </div>
            )}

            {Array.isArray(studySheet.examTraps) && studySheet.examTraps.length > 0 && (
              <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 12, padding: 14, marginBottom: 20 }}>
                <h3 style={{ color: '#b91c1c', marginBottom: 8 }}>⚠️ Pièges classiques d'examen</h3>
                <ul style={{ paddingLeft: 20, color: '#7f1d1d', lineHeight: 1.7 }}>
                  {studySheet.examTraps.map((trap, i) => <li key={i}>{trap}</li>)}
                </ul>
              </div>
            )}

            {Array.isArray(studySheet.flashcards) && studySheet.flashcards.length > 0 && (
              <div style={{ marginBottom: 20 }}>
                <h3 style={{ marginBottom: 10 }}>🗂️ Flashcards rapides</h3>
                <div style={{ display: 'grid', gap: 10 }}>
                  {studySheet.flashcards.map((fc, i) => (
                    <details key={i} style={{ background: '#f5f3ff', padding: '10px 14px', borderRadius: 10, cursor: 'pointer' }}>
                      <summary style={{ fontWeight: 600, color: '#5b21b6' }}>{fc.front}</summary>
                      <p style={{ marginTop: 8, color: '#1e293b' }}>{fc.back}</p>
                    </details>
                  ))}
                </div>
              </div>
            )}

            <div style={{ display: 'flex', gap: 10 }}>
              <button className="btn-secondary" onClick={() => setView('create')}>
                ← Retour au cours
              </button>
              <button className="btn-primary" onClick={() => setView('home')}>
                Terminer
              </button>
            </div>
          </div>
        )}

        {view === 'quiz' && course && (
          <div className="quiz-card">
            <div className="quiz-meta">
              <span className="pill" style={{ background: course.bgLight, color: course.color }}>
                {course.icon} {course.title} {isRetryErrors ? '• Rattrapage erreurs' : ''}
              </span>
              {quizMode === 'exam' ? (
                <span
                  className="live-score"
                  style={{
                    background: timeLeft < 60 ? '#fee2e2' : '#fef3c7',
                    color: timeLeft < 60 ? '#b91c1c' : '#92400e',
                    padding: '4px 10px',
                    borderRadius: 8
                  }}
                >
                  ⏱️ Chrono : <strong>{formatTimer(timeLeft)}</strong>
                </span>
              ) : (
                <span className="live-score">Score : <strong>{score}</strong></span>
              )}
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
                    background: quizMode === 'exam' ? '#dc2626' : course.color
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

                if (quizMode === 'exam') {
                  if (isSelected) stateClass = 'is-correct';
                } else if (picked !== null) {
                  if (isCorrect) stateClass = 'is-correct';
                  else if (isSelected) stateClass = 'is-wrong';
                  else stateClass = 'is-dimmed';
                }

                return (
                  <button
                    key={idx}
                    className={`option-item ${stateClass}`}
                    onClick={() => answerQuestion(idx)}
                    disabled={quizMode === 'training' && picked !== null}
                  >
                    <span className="option-letter">{LETTERS[idx]}</span>
                    <span className="option-label">{opt}</span>
                    {quizMode === 'training' && picked !== null && isCorrect && <span className="status-icon">✓</span>}
                    {quizMode === 'training' && picked !== null && isSelected && !isCorrect && <span className="status-icon">✕</span>}
                  </button>
                );
              })}
            </div>

            {quizMode === 'exam' && (
              <div style={{ marginTop: 18, display: 'flex', justifyContent: 'space-between', gap: 10 }}>
                <button
                  className="btn-secondary"
                  disabled={qIndex === 0}
                  onClick={() => {
                    const prevIdx = qIndex - 1;
                    setQIndex(prevIdx);
                    setPicked(userAnswers[prevIdx] !== undefined ? userAnswers[prevIdx] : null);
                  }}
                >
                  ← Précédente
                </button>
                <button
                  className="btn-next"
                  style={{ background: '#dc2626' }}
                  onClick={nextQuestion}
                >
                  {qIndex + 1 === course.questions.length ? 'Terminer et noter mon examen 🎓' : 'Valider et passer →'}
                </button>
              </div>
            )}

            {quizMode === 'training' && picked !== null && (
              <div className="feedback-box">
                <div className="feedback-title">
                  {picked === course.questions[qIndex].answer ? '✅ Bonne réponse !' : '💡 Explication'}
                </div>
                <p>{course.questions[qIndex].explanation}</p>

                {picked !== course.questions[qIndex].answer && (
                  <div style={{ marginTop: 10, marginBottom: 12 }}>
                    {!deepExplain ? (
                      <button
                        type="button"
                        onClick={askDeepExplanation}
                        disabled={loadingExplain}
                        style={{
                          padding: '7px 12px',
                          borderRadius: 8,
                          border: '1px solid #8b5cf6',
                          background: '#f5f3ff',
                          color: '#6d28d9',
                          fontSize: 13,
                          fontWeight: 600,
                          cursor: 'pointer'
                        }}
                      >
                        {loadingExplain ? '⏳ Analyse du piège...' : "🧠 Pourquoi j'ai faux ? (Astuce & moyen mnémotechnique)"}
                      </button>
                    ) : (
                      <div style={{ background: '#f5f3ff', borderLeft: '3px solid #7c3aed', padding: 10, borderRadius: 8, fontSize: 13, whiteSpace: 'pre-line' }}>
                        {deepExplain}
                      </div>
                    )}
                  </div>
                )}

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
          const grade20 = Math.max(0, Math.round((score / course.questions.length) * 200) / 10);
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

              <p style={{ fontSize: 18, fontWeight: 700, color: '#1e293b', marginBottom: 6 }}>
                Note type concours : {grade20} / 20
              </p>

              <p className="saved-note">✓ Score enregistré dans le classement de la promo</p>

              <div className="result-actions" style={{ flexWrap: 'wrap' }}>
                {wrongQuestions.length > 0 && (
                  <button
                    className="btn-next"
                    style={{ background: '#e11d48' }}
                    onClick={() =>
                      startQuiz(
                        { ...course, questions: wrongQuestions },
                        { mode: 'training', isRetry: true }
                      )
                    }
                  >
                    🎯 Rejouer uniquement mes erreurs ({wrongQuestions.length})
                  </button>
                )}
                <button className="btn-secondary" onClick={() => startQuiz(course)}>
                  ↻ Refaire tout le quiz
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
