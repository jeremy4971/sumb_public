## Security practices

* Hardened Runtime is enabled.
* No root privileges required: SUMB runs entirely under the context of the active user.
* There are zero third-party dependencies.
* The .pkg and the .app are notarized by Apple and signed with the following developer ID : `73MS2PM6D7`
* The source code is scanned with CodeQL and Claude to detect vulnerabilities and bad security patterns.

If you discover a security vulnerability in this project, please report it privately [here](https://github.com/jeremy4971/sumb_public/security/advisories/new). You should receive an acknowledgment within 72 hours. Please note that only the most recent release is supported by the author.


## Security disclaimer

SUMB requires read-only access to these locations :
* `/private/var/db/softwareupdate/SoftwareUpdateDDMStatePersistence.plist`
* `/Library/Preferences/com.apple.SoftwareUpdate.plist`
* `/System/Library/AssetsV2/downloadDir/`
* `/System/Library/AssetsV2/com_apple_MobileAsset_MacSoftwareUpdate/`
* `/System/Volumes/Update/Update.plist`
* `/System/Library/Sounds/`


SUMB installer requires admin privileges to : 
* Install the app in `/Applications/`
* Install the LaunchAgent in `/Library/LaunchAgents/` needed to keep the app alive, even if the end-user tries to close it.

In addition, SUMB : 
* Does not ask for an online account.
* Does not display ads.
* Does not collect or send any data.
* Does not phone home.
* Does not have a built-in auto-updater.
* Does not require any macOS Security and Privacy permissions.
* Does not display a donation button.
* Does not display a link to a personal website.
* Contains AI-generated code.
