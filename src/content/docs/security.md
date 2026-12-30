---
title: "Sécurité et signatures"
---

Télécharge uniquement les fichiers référencés dans le catalogue officiel. La signature GPG porte sur le catalogue JSON, qui contient les empreintes SHA-256 des installateurs, et non sur une signature Authenticode Windows.

## Fichiers de vérification

- [Catalogue JSON](https://djochrist.github.io/software-releases/catalog.json)
- [Signature détachée](https://djochrist.github.io/software-releases/catalog.json.sig)
- [Clé publique GPG](https://djochrist.github.io/software-releases/release.gpg)

Empreinte attendue : `25F1DBB6245B6D4CE61A8D1408A5DFE2569A8060`.

Avec GnuPG, depuis le dossier des fichiers :

```sh
gpg --show-keys --fingerprint release.gpg
gpg --import release.gpg
gpg --verify catalog.json.sig catalog.json
```

Vérifie que l’empreinte correspond à celle attendue et que la signature est valide. Compare ensuite le SHA-256 de ton installateur avec celui du catalogue signé.

```powershell
Get-FileHash .\typeerror-v1.0.4-windows-x64-10.exe -Algorithm SHA256
```

Si la signature ou l’empreinte diffère, n’exécute pas le fichier.
