# TypeError : passage de relais à Codex

## Fonctionnement actuel

Le jeu est en français et le guide en français et en anglais. Le site est publié depuis ce dépôt par GitHub Pages. Vercel teste et déploie l’API depuis le dépôt privé du backend. Les compilations du jeu passent par software-releases. Les workflows GitHub Actions des dépôts privés sont désactivés.

La disponibilité des fichiers dépend des catalogues signés. Les statistiques GitHub incluent les anciennes éditions Windows et excluent Uptodown. GoatCounter mesure les vues et les clics. Les commentaires sont lisibles sans compte et publiés via GitHub. Voir le [README](README.md) pour les procédures actuelles.

## Mission initiale

Continuer le projet existant sans repartir de zéro. Le site officiel https://djochrist.github.io/typeerror-docs/ centralise les liens de téléchargement et le suivi des versions. Ne pas rendre la publication dépendante d'Uptodown ou itch.io. Budget zéro. Le jeu reste gratuit sous licence propriétaire pour ses nouvelles éditions, jouable hors ligne. Préserver le gameplay validé et les fichiers audio. Classement mondial hors périmètre.

## État vérifié avant ce passage de relais

- Documentation : Djochrist/typeerror-docs. La refonte Astro + Starlight a été déployée sur GitHub Pages avec succès (workflow 52943111698, commit 5064f290a37d5eeaa02b4aa177a529f1a8200d54). Site bilingue FR/EN. Figtree du jeu, Arial et Helvetica en secours, échelle GOV.UK, indigo, hiérarchie inspirée de GOV.UK, sans dégradés ni décor superflu. La bannière officielle public/media/TypeError-banniere.png remplace la capture de jeu dans le hero dans le commit accompagnant ce document.
- Backend : https://typeerror-backend.vercel.app/api/health et /api/releases ont répondu HTTP 200 lors du dernier contrôle. Code serveur Node.js / OpenPGP et Dockerfile transférés dans le dépôt privé Djochrist/typeerror-backend. Le site conserve uniquement la validation publique au build dans scripts/catalog et les fonctions navigateur dans src/lib. Vérification du catalogue signé et de l'empreinte de la clé publique ; snapshot statique vérifié lors du build. Cinq tests du sélecteur avaient réussi. Pas de collecte des profils du jeu, pas de base de données pour le moment.
- Distribution : Djochrist/software-releases. Au dernier contrôle, seules les anciennes versions Windows du canal typeerror figurent au catalogue. L'API renvoie encore un état pending pour la nouvelle édition officielle. Le mainteneur indique que Codex a déjà compilé les fichiers Linux : vérifier les artefacts locaux réels et leur provenance. Ne pas les présenter comme publiés avant vérification.
- Jeu privé : Djochrist/TypeError. Dernier état distant vérifié db152cc2b41be8b258b7eed4b689a0dab89967a0. Le réglage de Dactylo précédent a été restauré et validé par le mainteneur. Récupérer les éventuels travaux locaux de Codex et éviter toute perte de modifications.

## 1. Inventaire et distribution multiplateforme

Examiner les binaires Windows et Linux déjà produits : version, architecture, dépendances, empreintes SHA-256, révision source, tests et licences. Réutiliser les binaires validés plutôt que les recompiler inutilement. Confirmer les droits de redistribution et les conditions du guide privé docs/RELEASE_VALIDATION.md. Ne pas supprimer les licences des dépendances ni les droits accordés aux éditions historiques.

Le canal technique typeerror-uptodown désigne la nouvelle édition officielle même si le site devient le seul canal de distribution utilisateur. Ne pas le renommer sans migration : les clients Windows, l'indicateur latest.txt, le catalogue et les scripts l'utilisent. Le canal historique typeerror reste exclu de la distribution officielle actuelle.

Les restrictions Windows sont actuellement présentes dans release.py, ci/github_build.py, ci/sign.py, prepare.yml et le sélecteur de l'API. Les adapter de manière cohérente pour les cibles Linux réellement validées. Le script de publication refuse une version déjà publiée pour un même canal : préparer tous les fichiers validés d'une version ensemble, ou concevoir une procédure explicite d'extension de release préservant les binaires et le catalogue signé. Ne pas écraser les releases historiques. Ne pas toucher à la clé de signature, aux secrets ni aux approbations protégées. Le catalogue signé doit être la source de vérité, les binaires restant dans GitHub Releases ou le dépôt APT signé si applicable. Aucun téléchargement automatique ou exécution par le site.

## 2. Détection du système et recommandations

Créer un composant partagé de sélection des téléchargements qui remplace Windows.astro sur l'accueil et sur les pages de téléchargement FR/EN. Utiliser navigator.userAgentData si disponible, puis des signaux locaux prudents du navigateur. Aucun envoi de l'agent utilisateur brut au backend. Détecter Windows, Linux, macOS, Android, iOS et les cas inconnus. Détecter l'architecture uniquement si un signal fiable la fournit ; prévoir le choix manuel.

- Windows 10/11 x64 : recommander l'EXE correspondant, uniquement si publié et validé.
- Linux : proposer les paquets compatibles réellement disponibles. Ne pas supposer qu'un navigateur Linux implique Ubuntu ou Debian, ni qu'il permet de connaître la version de la distribution. Si la distribution ou l'architecture sont inconnues, afficher les choix et les exigences.
- macOS : ne recommander un paquet que s'il existe et a été validé.
- Android/iOS et plateformes inconnues : expliquer que le jeu est un logiciel de bureau et proposer les plateformes effectivement disponibles.
- Toujours afficher un lien ou un sélecteur pour voir toutes les versions, permettre une correction manuelle et éviter les redirections automatiques.

Le bouton principal du hero doit adapter son libellé au système détecté. Le premier rendu statique doit rester utile sans JavaScript ni API. Aucun faux lien, aucune promesse de compatibilité non testée.

## 3. Adapter le backend et le mécanisme de mise à jour

Maintenir le sélecteur lib/releases.mjs du dépôt privé Djochrist/typeerror-backend : catalogue signé, versions stables triées numériquement, dernière version disponible par cible, liste des fichiers autorisés par plateforme. Conserver la vérification OpenPGP et l'empreinte épinglée, les URL de releases officielles, SHA-256, limites de taille, délais, cache, CORS et comportement fermé en cas d'échec. Ne pas accepter de chemin ou URL arbitraire depuis le client.

Préserver la compatibilité de l'API existante pendant le changement de schéma : par exemple conserver release pour Windows et ajouter releases pour les autres cibles, ou introduire une API versionnée. Adapter le snapshot statique, les types de données et le composant frontend ensemble. Vérifier que latest.txt et la vérification native Windows ne recommandent pas une version Linux seule. Ne pas introduire de télémétrie du jeu ni de classement.

## 4. Favicon et finition graphique

Le favicon servi est public/favicon.webp, déclaré par src/favicon.ts car Starlight refuse WebP dans son option favicon. public/favicon-typeerror.png reste disponible. Conserver le PNG et le graphisme d’origine. Comparer au besoin avec les sources du jeu TypeError-identite-visuelle/logos/png/favicon-64.png et assets/icone-app-sombre.png. Utiliser le même graphisme pour l'onglet navigateur et l'identité du site, sans créer une nouvelle icône. Corriger le chemin de base GitHub Pages /typeerror-docs et contrôler le MIME, l'affichage et les références dans les pages FR/EN.

Conserver la bannière officielle du hero sans recadrage. Vérifier toutes les pages sur ordinateur et mobile, navigation, langue, thème clair/sombre, accessibilité, alignements, contrastes et état de chargement. Aucun emoji/sticker décoratif, aucun tiret long éditorial, aucun dégradé. Conserver les vraies captures et la vidéo, sans inventer de visuels.

## 5. Tests, livraison et limites

Tester la détection Windows x64/ARM64, Linux avec architecture inconnue, Ubuntu/Debian si explicitement identifiable, macOS Intel/Apple Silicon, Android, iOS, inconnus et absence de JavaScript. Tester catalogue invalide, signature invalide, cibles multiples, versions numériques, indisponibilité API, snapshot, absence de paquet compatible et choix manuel. Vérifier les liens directs, le favicon et les pages FR/EN sur Chromium en dimensions desktop/mobile. Exécuter les tests du dépôt backend privé, les tests scripts/catalog, le build Astro et les tests pertinents du pipeline de publication. Ne pas annoncer un test non exécuté.

Aucune publication de binaires sans validation des droits et approbations existantes. Aucun service payant, domaine acheté, base de données inutile ou contournement des protections. Ne pas modifier le code du jeu sauf nécessité démontrée liée à la compatibilité du mécanisme de mise à jour. Ne pas supprimer les sauvegardes ou les sons.

Le mainteneur préfère des commits directs sur main via son compte Djochrist, sans pull request, après validation des changements. Ne pas forcer main. Relever les SHA de départ et préserver les changements concurrents. Rendre compte des fichiers changés, résultats de tests, état du déploiement GitHub Pages/Vercel, paquets réellement disponibles et éventuelles étapes nécessitant encore l'accord du mainteneur.

## Résultat attendu

Un site professionnel unique, bilingue, qui recommande la bonne version officielle de TypeError selon le système et permet de choisir manuellement les autres téléchargements. Les paquets Linux compilés par Codex sont intégrés uniquement après leur validation. L'icône officielle reste le favicon. Le backend est portable et le site ne dépend pas de sa disponibilité pour afficher les informations essentielles.
