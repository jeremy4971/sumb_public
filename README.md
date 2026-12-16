<img width="1672" alt="sumb-banner-v2 1" src="https://github.com/user-attachments/assets/5554c616-4605-4e37-9c3f-d8c42afe6404" />

## SUMB · Software Update Menu Bar
[![GitHub Downloads (all assets, all releases)](https://img.shields.io/github/downloads/jeremy4971/sumb_public/total?color=978A89)](https://github.com/jeremy4971/sumb_public/releases) [![Github](https://img.shields.io/badge/mdm-compatible-A79C9B)](https://github.com/jeremy4971/sumb_public/wiki) [![Github](https://img.shields.io/badge/languages-%20localizable-758498)](https://github.com/jeremy4971/sumb_public/wiki) [![Github](https://img.shields.io/badge/security-signed_--_notarized-8796A8)](https://github.com/jeremy4971/sumb_public?tab=security-ov-file#security-practices) [![Github](https://img.shields.io/badge/codeql_--_fable-passing-5E707F)](https://github.com/jeremy4971/sumb_public?tab=security-ov-file#security-practices)


Designed for Declarative Device Management (DDM), SUMB gives IT admins complete control over macOS update reminders. Mix any combination of menu bar countdowns, native notifications, dock icon badges, and scheduled popups to suit your organization. By keeping users informed without getting in the way, SUMB lets employees plan reboots on their own terms.

[<img src="https://github.com/jeremy4971/sumb_public/blob/main/screenshots/github-download-button-white.png" width="250" height="81">](https://github.com/jeremy4971/sumb_public/releases) [<img src="https://github.com/jeremy4971/sumb_public/blob/main/screenshots/github-macadmins-button-white.png" width="250" height="81">](https://macadmins.slack.com/archives/C05JSCXQQ5T) 


## Screenshots

<p align="left">
  <img src="https://github.com/jeremy4971/sumb_public/blob/main/screenshots/popover_v2.1.0.png" width="45%">
  <img src="https://github.com/jeremy4971/sumb_public/blob/main/screenshots/notif-v2.png" width="45%">
  <br>
  <img src="https://github.com/jeremy4971/sumb_public/blob/main/screenshots/dock-v2.0.2.png" width="45%">
  <img src="https://github.com/jeremy4971/sumb_public/blob/main/screenshots/popup-v2.png" width="45%">
</p>


## Quick start

### Install script
    curl -fsSL https://raw.githubusercontent.com/jeremy4971/sumb_public/HEAD/install.sh | bash


### Manual installation
[Download](https://github.com/jeremy4971/sumb_public/releases) and install the .pkg, no configuration needed. Once a scheduled DDM update is deployed from your MDM, the menu bar icon will display the time remaining.

### Installomator
SUMB can also be installed and auto-updated via [Installomator](https://github.com/jeremy4971/sumb_public/wiki#installomator--auto-update
) using the label `sumb`.

## Documentation
To learn more about SUMB features, make sure to take a look at the [wiki](https://github.com/jeremy4971/sumb_public/wiki).

* [Managed Configuration](https://github.com/jeremy4971/sumb_public/wiki#managed-settings-with-a-configuration-profile)
* [Jamf Assets](https://github.com/jeremy4971/sumb_public/wiki#jamf-assets)
* [Frequently Asked Questions](https://github.com/jeremy4971/sumb_public/wiki/Frequently-Asked-Questions)


## Similar projects
If you are looking for similar tools, here are several other projects worth checking out :

* [Nudge](https://github.com/macadmins/nudge) : The original gangster.
* [SupportApp](https://github.com/root3nl/supportapp) : macOS menu bar app for organizations.
* [DDM OS Reminder](https://github.com/dan-snelson/DDM-OS-Reminder) : Pop-up reminders via swiftDialog.
* [DDM Update Companion](https://github.com/ecubrooks/DDM-Update-Companion) : Upper-right corner reminder.

## Maintenance
Going forward, my work on SUMB will mainly focus on keeping the app running smoothly, improving stability, and refining current features. I still add new things from my own wishlist from time to time, and I’m open to user suggestions, though I have to be quite selective. I can only take on new feature requests if they are a great fit for the app, useful to most users, technically doable without cluttering the UI, and fit within my spare time.
