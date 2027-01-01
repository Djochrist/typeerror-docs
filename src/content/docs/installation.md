---
title: Installer TypeError
description: Choisir le bon fichier, installer le jeu sous Windows ou Linux et garder sa progression.
---

Consulte les [téléchargements](../downloads/). Si tu vois « Téléchargement direct en attente », attends que le lien du fichier apparaisse avant de suivre ce guide. Les noms ci-dessous correspondent aux fichiers prévus pour l’édition 1.1.0. Le jeu est en français. Tu peux jouer hors ligne sans compte.

## 1. Identifier ton ordinateur

- **Windows**. Ouvre Démarrer, Paramètres, Système, puis Informations système ou À propos. Vérifie que l’édition est Windows 10 ou 11 et que « Type du système » indique un système 64 bits avec processeur x64. Un processeur ARM64 ou un système 32 bits ne correspond pas.
- **Linux**. Ouvre Paramètres, puis À propos ou Informations système. Note le nom de la distribution (par exemple Ubuntu), son numéro de version et le type de processeur. Les mentions x86_64, amd64 et x64 désignent ici la même architecture, y compris sur un processeur Intel.
- **Mac**. Dans le menu Pomme, ouvre À propos de ce Mac. « Puce » indique une puce Apple, « Processeur Intel » un Mac Intel. Aucun paquet officiel macOS n’est disponible pour le moment. Android et iOS ne peuvent pas installer cette édition pour ordinateur.

### Si les informations Linux manquent

Dans la liste des applications, cherche **Terminal** et ouvre-le. C’est une fenêtre où tu peux écrire une instruction. Pour chaque bloc, utilise le bouton de copie, colle avec Ctrl + Maj + V et appuie sur Entrée. Attends que l’invite réapparaisse. Si une erreur survient, arrête-toi.

Cette commande affiche le nom et la version de Linux. Cherche la ligne PRETTY_NAME.

```sh
cat /etc/os-release
```

Celle-ci indique l’architecture. Continue uniquement si le résultat est x86_64. Les paquets proposés ne conviennent pas à aarch64.

```sh
uname -m
```

## 2. Télécharger et contrôler un seul fichier

Sur la [page des téléchargements](../downloads/), repère ton système dans **Formats et disponibilité** et choisis le fichier correspondant. Si le navigateur te propose de l’ouvrir ou de l’enregistrer, choisis Enregistrer. Appuie sur Ctrl + J dans ton navigateur, puis sur l’icône de dossier à côté du fichier pour le retrouver, généralement dans Téléchargements.

| Système | Nom prévu |
| --- | --- |
| Windows 10 ou 11 x64 | `typeerror-uptodown-v1.1.0-windows-x64-10.exe` |
| Ubuntu 22.04, 24.04, 26.04 ou Debian 13 x64 | `typeerror_1.1.0-1_amd64.deb` |
| Fedora 44 x64 | `typeerror-1.1.0-1.x86_64.rpm` |
| Linux x64 compatible avec les bibliothèques du jeu | `typeerror-1.1.0-linux-x86_64.tar.gz` |

Le chiffre 1 après 1.1.0 désigne la révision du paquet Linux. Si le nom diffère, vérifie la version affichée sur le site. Les commandes de cette page concernent les noms du tableau.

**Contrôle du fichier.** Le SHA-256 est une empreinte de 64 caractères. Compare le résultat entier avec celui qui accompagne ton téléchargement, sans tenir compte des majuscules. En cas de différence, de signature invalide ou d’alerte de sécurité, n’ouvre pas le fichier. [Contacte l’assistance](../support/).

Sous Windows, ouvre le dossier du fichier. Clique dans la barre d’adresse, tape powershell et appuie sur Entrée. Copie cette commande dans la fenêtre et valide avec Entrée. Elle calcule l’empreinte sans lancer le jeu. Lis la colonne Hash.

```powershell
Get-FileHash -Algorithm SHA256 .\\typeerror-uptodown-v1.1.0-windows-x64-10.exe
```

Sous Linux, fais un clic droit dans un espace vide du dossier, puis choisis **Ouvrir dans un terminal**. Si ce choix manque, tape cd suivi d’une espace dans le terminal, fais glisser le dossier dans la fenêtre et valide. Tu travailles maintenant dans ce dossier. Exécute seulement la commande de ton format. La première partie du résultat est l’empreinte.

Pour le DEB :

```sh
sha256sum typeerror_1.1.0-1_amd64.deb
```

Pour le RPM :

```sh
sha256sum typeerror-1.1.0-1.x86_64.rpm
```

Pour l’archive :

```sh
sha256sum typeerror-1.1.0-linux-x86_64.tar.gz
```

## 3. Installer le jeu

### Windows

1. Double-clique sur le fichier EXE vérifié. Si tu ne reconnais pas la source ou si Windows affiche une alerte, annule. Sur un ordinateur partagé, demande à la personne qui l’administre de faire l’installation.
2. Lis la licence dans l’assistant. Si tu acceptes ses conditions, poursuis avec le dossier proposé. Vérifie le récapitulatif puis choisis Installer.
3. À la fin, clique sur Terminer. Ouvre Démarrer, tape TypeError puis clique sur le jeu.

### Ubuntu, Debian et Fedora

Double-clique sur le DEB ou le RPM vérifié. Si le gestionnaire de logiciels s’ouvre, vérifie le nom TypeError et choisis Installer. Une connexion peut être nécessaire pour récupérer des bibliothèques. Une fois terminé, cherche TypeError dans les applications.

Si le double-clic ouvre une archive, ferme la fenêtre. Depuis le terminal du dossier de téléchargement, choisis **une seule** des commandes suivantes. Le préfixe sudo demande les droits d’administration. Si tu y es autorisé, saisis ton mot de passe puis valide. Il est normal que rien ne s’affiche pendant la saisie. Vérifie la liste des changements avant de confirmer.

Sur Ubuntu ou Debian, APT installe le fichier local indiqué par ./ et ses dépendances. Attends la fin de la configuration de typeerror.

```sh
sudo apt install ./typeerror_1.1.0-1_amd64.deb
```

Sur Fedora, DNF effectue la même opération pour le RPM. Attends le message de fin de transaction.

```sh
sudo dnf install ./typeerror-1.1.0-1.x86_64.rpm
```

Si le raccourci n’apparaît pas, cette commande lance le jeu installé par DEB ou RPM. La fenêtre doit s’ouvrir.

```sh
/usr/lib/typeerror/TypeError
```

### Archive Linux

Utilise-la seulement si ta distribution fournit SDL2, SDL2_image, SDL2_mixer, SDL2_ttf, libcurl et les certificats système. Sa compatibilité avec toutes les distributions n’est pas garantie. Crée un dossier vide dans ton dossier personnel, déplace l’archive dedans et choisis Extraire ici. Ouvre le dossier TypeError puis lance le fichier TypeError. Garde assets et data à côté du programme.

Dans un terminal ouvert dans le dossier contenant l’archive, cette commande extrait les fichiers et crée le dossier TypeError. Elle ne demande pas de droits d’administration.

```sh
tar -xzf typeerror-1.1.0-linux-x86_64.tar.gz
```

Depuis le même emplacement, cette commande ouvre le jeu.

```sh
./TypeError/TypeError
```

## 4. Jouer pour la première fois

Choisis **Dactylo**, le premier niveau puis **Jouer**. Après le compte à rebours, tape un mot qui descend. Il se valide sans appuyer sur Entrée. Pour travailler le vocabulaire, retourne au menu et choisis **Anglais informatique**. [Lire les règles](../gameplay/).

## 5. Sauvegarder et mettre à jour

Ferme le jeu. Sous Windows, appuie sur Windows + R, colle `%APPDATA%\\TypeError` et valide. Sous Linux, ouvre Fichiers, appuie sur Ctrl + L, saisis `~/.local/share/TypeError/` et valide. Copie le dossier entier, notamment `profil.json` et `profil.json.bak` s’il existe, dans un autre emplacement daté. Pour restaurer une sauvegarde, ferme le jeu, conserve d’abord une copie du dossier actuel puis replace les fichiers sauvegardés au même endroit.

Avant d’ouvrir ton profil dans la version 1.1.0, garde une copie à part. Si le format du profil est antérieur à 4, le jeu conserve l’ancien record INIT MODE et adapte la progression au barème actuel. Une ancienne version du jeu peut écraser un profil plus récent. [Comprendre la sauvegarde du profil](../progress/).

Dans **Aide**, choisis **Vérifier les mises à jour**. Si une version plus récente est signalée, clique sur **Voir la mise à jour**. La recherche automatique facultative est désactivée au départ. Elle peut vérifier la version au démarrage une fois par jour. Le jeu n’installe rien tout seul.

Ferme le jeu et répète l’installation avec le nouveau fichier du même format. Sous Windows, garde le même dossier. Sous Linux, installer un fichier local n’ajoute aucun dépôt. Si un dépôt officiel signé a déjà été configuré, utilise le gestionnaire de mises à jour du système. Pour une archive, extrais la nouvelle version dans un autre dossier. Vérifie ton profil avant de retirer l’ancienne copie.

## 6. Désinstaller ou effacer sa progression

Sous Windows, ouvre Paramètres, Applications, Applications installées ou Applications et fonctionnalités. Sélectionne TypeError puis Désinstaller. Sous Linux, cherche TypeError dans les logiciels installés puis sélectionne Supprimer. Pour l’archive, supprime seulement le dossier extrait et l’archive.

Si le paquet n’apparaît pas dans la liste, la commande suivante retire le jeu installé par APT sous Ubuntu ou Debian. Vérifie la liste avant de confirmer.

```sh
sudo apt remove typeerror
```

Sous Fedora, cette commande retire le paquet RPM. À la fin, le raccourci du jeu disparaît.

```sh
sudo dnf remove typeerror
```

La désinstallation conserve normalement ton profil. Pour effacer les résultats dans le jeu, ouvre **Réglages**, choisis **Effacer ma progression** et saisis **EFFACER**. Cette action est irréversible. Pour retirer aussi les réglages après désinstallation, supprime uniquement le dossier de profil TypeError indiqué plus haut et les copies dont tu n’as plus besoin.

## Si quelque chose bloque

- **Fichier introuvable**. Reviens à Ctrl + J et vérifie le dossier, le nom et la version. Un deuxième téléchargement peut avoir ajouté (1).
- **Architecture incompatible**. Reprends l’étape 1. Ne force pas l’installation.
- **Dépendance absente**. Vérifie la connexion et les mises à jour du système. Préfère le paquet de ta distribution. Ne télécharge pas une bibliothèque isolée sur un site inconnu.
- **Vérification indisponible**. Tu peux continuer à jouer hors ligne et réessayer plus tard.
- **Profil vide**. Vérifie que tu utilises la même session et restaure ta copie avant toute réinitialisation.

[Demander de l’aide](../support/). Indique le système, la version et le message d’erreur sans joindre ton profil.
