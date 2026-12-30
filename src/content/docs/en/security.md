---
title: "Security and signatures"
---

Download only files listed in the official catalogue. The GPG signature covers the JSON catalogue containing installer SHA-256 hashes, not a Windows Authenticode signature.

## Verification files

- [JSON catalogue](https://djochrist.github.io/software-releases/catalog.json)
- [Detached signature](https://djochrist.github.io/software-releases/catalog.json.sig)
- [Public GPG key](https://djochrist.github.io/software-releases/release.gpg)

Expected fingerprint: `25F1DBB6245B6D4CE61A8D1408A5DFE2569A8060`.

Using GnuPG in the download directory:

```sh
gpg --show-keys --fingerprint release.gpg
gpg --import release.gpg
gpg --verify catalog.json.sig catalog.json
```

Check that the fingerprint matches and the signature is valid. Then compare the installer SHA-256 to the signed catalogue.

```powershell
Get-FileHash .\typeerror-v1.0.4-windows-x64-10.exe -Algorithm SHA256
```

If the signature or hash differs, do not run the file.
