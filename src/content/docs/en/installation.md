---
title: Install TypeError
description: Choose the right file, install the game on Windows or Linux and keep your progress.
---

Check the [downloads page](../downloads/). If you see “Direct download pending”, wait for the file link to appear before following this guide. The names below are for the planned 1.1.0 edition. The game is in French. You can play offline without an account.

## 1. Identify your computer

- **Windows**. Open Start, Settings, System, then About. Check for Windows 10 or 11. Under System type, look for a 64-bit operating system and an x64-based processor. ARM64 and 32-bit systems do not match.
- **Linux**. Open Settings and look for About or System Information. Note the distribution (such as Ubuntu), its version number and the processor type. The labels x86_64, amd64 and x64 refer to the same architecture here, including on Intel processors.
- **Mac**. Open the Apple menu and select About This Mac. “Chip” identifies Apple silicon and “Intel processor” identifies an Intel Mac. There is currently no official macOS package. Android and iOS cannot install this desktop edition.

### If Linux details are missing

Open the applications list, search for **Terminal** and launch it. This is a window where you can type instructions. For each command, use the copy button, paste with Ctrl + Shift + V and press Enter. Wait until the prompt returns. Stop if you see an error.

This displays your Linux distribution and version. Look for PRETTY_NAME.

```sh
cat /etc/os-release
```

This displays the processor architecture. Continue only if it prints x86_64. These packages do not support aarch64.

```sh
uname -m
```

## 2. Download and check one file

On the [downloads page](../downloads/), find your system under **File formats and availability** and choose the matching file. If the browser asks whether to open or save it, choose Save. Press Ctrl + J in your browser and click the folder icon beside the download to find it, usually in Downloads.

| System | Expected file |
| --- | --- |
| Windows 10 or 11 x64 | `typeerror-uptodown-v1.1.0-windows-x64-10.exe` |
| Ubuntu 22.04, 24.04, 26.04 or Debian 13 x64 | `typeerror_1.1.0-1_amd64.deb` |
| Fedora 44 x64 | `typeerror-1.1.0-1.x86_64.rpm` |
| Linux x64 with compatible libraries | `typeerror-1.1.0-linux-x86_64.tar.gz` |

The 1 after 1.1.0 is the Linux package revision. If the name differs, check the version shown on the site. The commands below use the names in this table.

**Check your file.** SHA-256 is a 64-character fingerprint. Compare the entire result with the one beside your download. Uppercase and lowercase letters are equivalent. If the values differ, a signature is invalid or a security warning appears, do not open the file. [Contact support](../support/).

On Windows, open the folder containing the download. Click the address bar, type powershell and press Enter. Paste this command into the window and press Enter. It computes the fingerprint without starting the game. Read the Hash column.

```powershell
Get-FileHash -Algorithm SHA256 .\\typeerror-uptodown-v1.1.0-windows-x64-10.exe
```

On Linux, right-click an empty area in the download folder and choose **Open in Terminal**. If this option is missing, open Terminal, type cd followed by a space, drag the folder into the window and press Enter. You are now working in that folder. Run only the command for your format. The first part of the output is the fingerprint.

For the DEB file:

```sh
sha256sum typeerror_1.1.0-1_amd64.deb
```

For the RPM file:

```sh
sha256sum typeerror-1.1.0-1.x86_64.rpm
```

For the archive:

```sh
sha256sum typeerror-1.1.0-linux-x86_64.tar.gz
```

## 3. Install the game

### Windows

1. Double-click the verified EXE. Cancel if the source looks unfamiliar or Windows displays a warning. On a shared computer, ask its administrator to handle the installation.
2. The installer is in French. Read the licence. If you agree, keep the suggested folder and choose **Suivant** (Next). Review the summary, then choose **Installer** (Install).
3. Select **Terminer** (Finish). Open Start, type TypeError and select the game.

### Ubuntu, Debian and Fedora

Double-click the verified DEB or RPM. If the software manager opens, confirm the name TypeError and choose Install. You may need internet access to fetch libraries. When it finishes, search for TypeError in the applications list.

If double-clicking opens an archive viewer, close it. From a terminal in the download folder, choose **one** of the following commands. The sudo prefix requests administrator privileges. If authorised, enter your password and press Enter. No characters may appear while you type. Review the proposed changes before confirming.

On Ubuntu or Debian, APT installs the local file identified by ./ and its dependencies. Wait for typeerror to finish setting up.

```sh
sudo apt install ./typeerror_1.1.0-1_amd64.deb
```

On Fedora, DNF installs the RPM and its dependencies. Wait for the transaction to complete.

```sh
sudo dnf install ./typeerror-1.1.0-1.x86_64.rpm
```

If the shortcut does not appear, this command opens the game installed from a DEB or RPM. The game window should appear.

```sh
/usr/lib/typeerror/TypeError
```

### Linux archive

Use this only if your distribution provides SDL2, SDL2_image, SDL2_mixer, SDL2_ttf, libcurl and system certificates. Compatibility with every distribution is not guaranteed. Create an empty folder inside your home folder, move the archive there and choose Extract Here. Open the TypeError folder and launch the TypeError file. Keep assets and data beside the program.

In a terminal opened in the folder containing the archive, this command extracts the files and creates the TypeError directory. It needs no administrator privileges.

```sh
tar -xzf typeerror-1.1.0-linux-x86_64.tar.gz
```

From that same location, this opens the game.

```sh
./TypeError/TypeError
```

## 4. Play for the first time

Choose **Dactylo** (Typing), the first level and **Jouer** (Play). After the countdown, type a falling word. It is accepted automatically without Enter. To practise vocabulary, return to the menu and choose **Anglais informatique** (Technical English). [Read the rules](../gameplay/).

## 5. Back up and update

Close the game. On Windows press Windows + R, paste `%APPDATA%\\TypeError` and press Enter. On Linux open Files, press Ctrl + L, enter `~/.local/share/TypeError/` and press Enter. Copy the entire folder, including `profil.json` and `profil.json.bak` if present, to a separate dated location. To restore, close the game, first make another copy of the current folder, then put the saved files back in the same location.

Before opening a profile in 1.1.0, keep a separate copy. For profiles using a format earlier than 4, the game keeps the old INIT MODE record and adjusts progress to the current scoring system. Earlier game versions may overwrite newer profiles. [Learn how profiles are saved](../progress/).

Under **Aide** (Help), choose **Vérifier les mises à jour** (Check for updates). If a newer version is reported, select **Voir la mise à jour** (View update). Optional automatic checking is off by default. When enabled, it can check at startup once a day. The game never installs files on its own.

Close the game and repeat the installation with the new file in the same format. Keep the existing folder on Windows. On Linux installing a local file does not add a repository. If an official signed repository has already been configured, use your system update manager. For an archive, extract the new version into another folder. Check your progress before removing the old copy.

## 6. Uninstall or erase your progress

On Windows open Settings, Apps, then Installed apps or Apps & features. Select TypeError and Uninstall. On Linux look for TypeError in installed software and select Remove. For the archive, delete only the extracted directory and the archive.

If the package is missing from the list, this command removes the game installed by APT on Ubuntu or Debian. Review the changes before confirming.

```sh
sudo apt remove typeerror
```

On Fedora, this removes the RPM package. Once complete, the game shortcut disappears.

```sh
sudo dnf remove typeerror
```

Uninstalling normally keeps your profile. To erase results in the game, open **Réglages** (Settings), choose **Effacer ma progression** (Erase my progress) and type **EFFACER**. This is irreversible. To remove settings as well after uninstalling, delete only the TypeError profile folder identified above and any backup copies you no longer need.

## Troubleshooting

- **File not found**. Go back to Ctrl + J and check the folder, name and version. A second download may have added (1).
- **Incompatible architecture**. Repeat step 1. Do not force installation.
- **Missing dependency**. Check your connection and system updates. Prefer your distribution’s package. Avoid downloading individual libraries from unfamiliar websites.
- **Update check unavailable**. Continue playing offline and try again later.
- **Empty profile**. Check that you are signed in to the same computer account and restore your backup before resetting anything.

[Get support](../support/). Include the system, version and error message without attaching your profile.
