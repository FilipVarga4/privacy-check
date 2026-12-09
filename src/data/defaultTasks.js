export const CATEGORIES = ['Accounts', 'Network', 'Devices', 'Backups']

export const IMPACT_WEIGHTS = {
  High: 3,
  Medium: 2,
  Low: 1,
}

export const defaultTasks = [
  // Accounts
  {
    id: 'acc-password-manager',
    title: 'Use a dedicated password manager',
    category: 'Accounts',
    impact: 'High',
    summary: 'Generate and store unique, high-entropy passwords for every online account.',
    risk: 'Reusing passwords or relying on predictable variations allows credential stuffing attacks, where a breach at one service compromises email, banking, and cloud accounts.',
    steps: [
      'Choose a reputable, open-source password manager with zero-knowledge encryption.',
      'Protect the vault with a long, unique master passphrase (at least 4 random words) that is never used anywhere else.',
      'Replace reused or weak passwords across critical accounts first, starting with email, banking, and cloud storage.',
      'Enable browser autofill cautiously so credentials are only populated on exact matching domains.',
    ],
    tools: [
      {
        name: 'Bitwarden',
        description: 'Open-source cross-platform password manager with self-hosting option.',
        url: 'https://bitwarden.com',
      },
      {
        name: 'KeePassXC',
        description: 'Offline local password database stored in an encrypted KDBX file.',
        url: 'https://keepassxc.org',
      },
      {
        name: 'Proton Pass',
        description: 'End-to-end encrypted password and alias manager.',
        url: 'https://proton.me/pass',
      },
    ],
    isCustom: false,
    completed: false,
  },
  {
    id: 'acc-2fa-totp',
    title: 'Enable app-based or hardware 2FA on critical accounts',
    category: 'Accounts',
    impact: 'High',
    summary: 'Replace SMS codes with TOTP authenticator apps or FIDO2 hardware security keys.',
    risk: 'SMS two-factor authentication is vulnerable to SIM-swapping and carrier social engineering. An attacker with your password and phone number interception can take over accounts.',
    steps: [
      'Audit primary email, password manager, financial, and cloud provider security settings.',
      'Disable SMS-based 2FA wherever app-based TOTP or hardware passkeys/FIDO2 are supported.',
      'Enroll an encrypted TOTP authenticator app or register at least two hardware security keys (primary and backup).',
      'Store single-use recovery codes offline in a secure backup location.',
    ],
    tools: [
      {
        name: 'Ente Auth',
        description: 'Open-source, end-to-end encrypted cross-platform 2FA authenticator.',
        url: 'https://ente.io/auth',
      },
      {
        name: 'Aegis Authenticator',
        description: 'Free, open-source Android TOTP app with encrypted local backups.',
        url: 'https://getaegis.app',
      },
      {
        name: 'YubiKey',
        description: 'Hardware FIDO2/WebAuthn security key resistant to phishing.',
        url: 'https://www.yubico.com',
      },
    ],
    isCustom: false,
    completed: false,
  },
  {
    id: 'acc-email-aliases',
    title: 'Use unique email aliases for online sign-ups',
    category: 'Accounts',
    impact: 'Medium',
    summary: 'Mask your primary email address using per-service aliases to limit tracking and spam.',
    risk: 'Exposing your primary email address across dozens of services links your identity across data brokers and increases targeted phishing exposure after third-party breaches.',
    steps: [
      'Set up an email aliasing service connected to your primary inbox.',
      'Generate a dedicated alias whenever creating accounts on shopping, forum, or newsletter sites.',
      'Disable or delete an alias immediately if a service starts leaking spam or is compromised.',
    ],
    tools: [
      {
        name: 'SimpleLogin',
        description: 'Open-source email alias solution for creating disposable and custom aliases.',
        url: 'https://simplelogin.io',
      },
      {
        name: 'Addy.io',
        description: 'Anonymous email forwarding and alias management service.',
        url: 'https://addy.io',
      },
    ],
    isCustom: false,
    completed: false,
  },
  {
    id: 'acc-breach-audit',
    title: 'Audit accounts for past data breaches and delete unused profiles',
    category: 'Accounts',
    impact: 'Medium',
    summary: 'Identify exposed credentials in historical breaches and close dormant accounts.',
    risk: 'Forgotten accounts retain personal data, old passwords, and linked payment details while receiving no security monitoring from you.',
    steps: [
      'Check your primary email addresses against known breach databases.',
      'Rotate passwords and revoke active sessions on any service listed in a breach.',
      'Review password manager entries or old inbox sign-up emails to locate dormant accounts.',
      'Request permanent account deletion for services you no longer use.',
    ],
    tools: [
      {
        name: 'Have I Been Pwned',
        description: 'Verify whether email addresses or passwords have appeared in known data breaches.',
        url: 'https://haveibeenpwned.com',
      },
      {
        name: 'JustDeleteMe',
        description: 'Directory of direct links and instructions to delete accounts from major services.',
        url: 'https://justdeleteme.xyz',
      },
    ],
    isCustom: false,
    completed: false,
  },

  // Network
  {
    id: 'net-privacy-browser',
    title: 'Harden browser settings and block third-party trackers',
    category: 'Network',
    impact: 'High',
    summary: 'Reduce cross-site tracking, malicious scripts, and browser fingerprinting.',
    risk: 'Default browser configurations permit extensive third-party telemetry, ad-tech scripts, and malvertising payloads that profile browsing habits and expose vulnerabilities.',
    steps: [
      'Use a privacy-respecting browser with built-in tracking and fingerprinting protections.',
      'Install a reputable content blocker and enable strict HTTPS-Only mode.',
      'Disable third-party cookies and clear site data on exit for untrusted sites.',
      'Audit installed browser extensions periodically and remove any that are unused or overly permissive.',
    ],
    tools: [
      {
        name: 'Firefox',
        description: 'Open-source browser with Enhanced Tracking Protection and container isolation.',
        url: 'https://www.mozilla.org/firefox',
      },
      {
        name: 'Brave',
        description: 'Chromium-based browser with built-in tracker and fingerprint blocking.',
        url: 'https://brave.com',
      },
      {
        name: 'uBlock Origin',
        description: 'Efficient, open-source wide-spectrum content and script blocker.',
        url: 'https://ublockorigin.com',
      },
    ],
    isCustom: false,
    completed: false,
  },
  {
    id: 'net-router-hardening',
    title: 'Secure home Wi-Fi with WPA3 and unique router credentials',
    category: 'Network',
    impact: 'High',
    summary: 'Change default router admin passwords, disable WPS/UPnP, and update firmware.',
    risk: 'Default router credentials, outdated firmware, and legacy protocols like WPS or UPnP allow local attackers or malware to hijack DNS settings and intercept LAN traffic.',
    steps: [
      'Log into your router administration interface and replace the default admin password with a strong unique password.',
      'Configure Wi-Fi encryption to WPA3-Personal (or WPA2/WPA3 mixed mode if older devices require it).',
      'Disable WPS (Wi-Fi Protected Setup), remote WAN administration, and UPnP unless strictly needed.',
      'Check for and install the latest router firmware updates, and place IoT devices on a separate guest network.',
    ],
    tools: [
      {
        name: 'OpenWrt',
        description: 'Open-source Linux operating system for supported wireless routers.',
        url: 'https://openwrt.org',
      },
    ],
    isCustom: false,
    completed: false,
  },
  {
    id: 'net-encrypted-dns',
    title: 'Configure encrypted DNS (DNS-over-HTTPS / DNS-over-TLS)',
    category: 'Network',
    impact: 'Medium',
    summary: 'Encrypt domain name lookups to prevent plaintext ISP logging and local spoofing.',
    risk: 'Standard unencrypted DNS broadcasts every domain you visit in plaintext to your ISP and any passive observer on the local network.',
    steps: [
      'Select a trustworthy privacy-focused DNS resolver that supports DoH or DoT and malware filtering.',
      'Configure Private DNS (DoT) on mobile devices and encrypted DNS in your desktop browser or OS network settings.',
      'Optionally configure encrypted DNS at the router level so all home devices benefit automatically.',
    ],
    tools: [
      {
        name: 'Quad9',
        description: 'Non-profit recursive DNS resolver with automated malicious domain blocking.',
        url: 'https://quad9.net',
      },
      {
        name: 'Mullvad DNS',
        description: 'No-logging encrypted public DNS with optional ad and tracker blocking.',
        url: 'https://mullvad.net/en/help/dns-over-https-and-dns-over-tls',
      },
      {
        name: 'NextDNS',
        description: 'Customizable encrypted DNS firewall with per-device filtering rules.',
        url: 'https://nextdns.io',
      },
    ],
    isCustom: false,
    completed: false,
  },
  {
    id: 'net-vpn-untrusted',
    title: 'Use a verified no-logs VPN on untrusted or public networks',
    category: 'Network',
    impact: 'Low',
    summary: 'Tunnel traffic on public Wi-Fi through an audited VPN provider or your own WireGuard endpoint.',
    risk: 'Public Wi-Fi hotspots at cafes, hotels, and airports can expose unencrypted metadata, local ARP spoofing risks, and captive portal tracking.',
    steps: [
      'Choose a VPN provider with independent security audits, open-source clients, and a verified no-logs policy.',
      'Configure the client to use WireGuard and enable the built-in kill switch on untrusted networks.',
      'Avoid free ad-supported VPNs that monetize user browsing metadata.',
    ],
    tools: [
      {
        name: 'Mullvad VPN',
        description: 'Audited, privacy-first VPN supporting anonymous account numbers and WireGuard.',
        url: 'https://mullvad.net',
      },
      {
        name: 'Proton VPN',
        description: 'Open-source, independently audited VPN with Swiss privacy protections.',
        url: 'https://protonvpn.com',
      },
      {
        name: 'WireGuard',
        description: 'Fast, modern, minimal-codebase VPN protocol for self-hosted or commercial tunnels.',
        url: 'https://www.wireguard.com',
      },
    ],
    isCustom: false,
    completed: false,
  },

  // Devices
  {
    id: 'dev-disk-encryption',
    title: 'Enable full-disk encryption on laptops and mobile devices',
    category: 'Devices',
    impact: 'High',
    summary: 'Protect local files at rest so lost or stolen hardware cannot be read directly.',
    risk: 'Without full-disk encryption, anyone with physical access to a powered-off laptop or drive can extract documents, browser sessions, and SSH keys by mounting the storage.',
    steps: [
      'Verify full-disk encryption is active on every desktop, laptop, and mobile device you own.',
      'Enable LUKS on Linux, FileVault on macOS, or BitLocker on Windows.',
      'Record the recovery key in your password manager or offline emergency sheet, never on the same drive.',
    ],
    tools: [
      {
        name: 'LUKS (cryptsetup)',
        description: 'Standard Linux disk encryption specification built into major distributions.',
        url: 'https://gitlab.com/cryptsetup/cryptsetup',
      },
      {
        name: 'VeraCrypt',
        description: 'Open-source cross-platform disk and container encryption tool.',
        url: 'https://www.veracrypt.fr',
      },
    ],
    isCustom: false,
    completed: false,
  },
  {
    id: 'dev-auto-updates',
    title: 'Enable automatic OS and application security updates',
    category: 'Devices',
    impact: 'High',
    summary: 'Ensure operating system, browser, and firmware patches are applied promptly.',
    risk: 'Unpatched vulnerabilities in browsers, PDF viewers, and operating system kernels are actively exploited by commodity malware and drive-by attacks.',
    steps: [
      'Enable automatic security updates in your OS update settings.',
      'Verify that web browsers, password managers, and office suites update automatically.',
      'Reboot devices promptly when kernel or firmware security updates require a restart.',
    ],
    tools: [
      {
        name: 'Unattended-Upgrades',
        description: 'Automated security package installation utility for Debian and Ubuntu systems.',
        url: 'https://wiki.debian.org/UnattendedUpgrades',
      },
    ],
    isCustom: false,
    completed: false,
  },
  {
    id: 'dev-screen-lock',
    title: 'Set a strong alphanumeric lock screen and short auto-lock timeout',
    category: 'Devices',
    impact: 'Medium',
    summary: 'Require a strong passcode and short idle lock delay across phones and computers.',
    risk: 'Short 4-digit PINs or long idle timeouts give opportunistic attackers or shoulder-surfers easy access to an unlocked session and notification previews.',
    steps: [
      'Replace 4-digit PINs with a 6+ digit PIN or an alphanumeric passphrase on mobile and desktop devices.',
      'Set screen auto-lock timeouts to 1-2 minutes on mobile and 5 minutes or less on laptops.',
      'Hide sensitive notification content on the lock screen.',
    ],
    tools: [],
    isCustom: false,
    completed: false,
  },
  {
    id: 'dev-app-permissions',
    title: 'Audit application permissions for camera, microphone, and location',
    category: 'Devices',
    impact: 'Low',
    summary: 'Revoke unnecessary background access to sensors, contacts, and files.',
    risk: 'Over-privileged mobile and desktop apps routinely harvest precise location history, contact lists, and local identifiers for ad networks.',
    steps: [
      'Open your OS Privacy Dashboard or App Permissions manager.',
      'Switch location access from "Always" to "While Using" or disable it entirely for apps that do not need GPS.',
      'Revoke microphone, camera, contacts, and background data permissions from non-essential apps and uninstall unused software.',
    ],
    tools: [
      {
        name: 'GrapheneOS',
        description: 'Privacy and security hardened mobile OS with granular sensor and storage scopes.',
        url: 'https://grapheneos.org',
      },
    ],
    isCustom: false,
    completed: false,
  },

  // Backups
  {
    id: 'bak-321-strategy',
    title: 'Implement an encrypted 3-2-1 backup strategy',
    category: 'Backups',
    impact: 'High',
    summary: 'Keep 3 copies of important data on 2 different media types with 1 encrypted offsite copy.',
    risk: 'Hardware failure, ransomware, theft, or accidental deletion can permanently destroy personal documents, photos, and project files when no isolated backup exists.',
    steps: [
      'Identify critical directories (documents, keys, photos, personal repositories) that must be backed up.',
      'Set up an automated, client-side encrypted backup to a local external drive.',
      'Replicate an encrypted copy to an offsite server or cloud storage bucket with versioning enabled.',
    ],
    tools: [
      {
        name: 'BorgBackup',
        description: 'Deduplicating, authenticated, and encrypted archiver for Linux and macOS.',
        url: 'https://www.borgbackup.org',
      },
      {
        name: 'Restic',
        description: 'Fast, secure, cross-platform encrypted backup program supporting local and cloud targets.',
        url: 'https://restic.net',
      },
      {
        name: 'Kopia',
        description: 'Cross-platform encrypted backup tool with both CLI and desktop GUI.',
        url: 'https://kopia.io',
      },
    ],
    isCustom: false,
    completed: false,
  },
  {
    id: 'bak-recovery-codes',
    title: 'Store 2FA recovery codes and vault emergency sheet offline',
    category: 'Backups',
    impact: 'High',
    summary: 'Prevent permanent account lockout by keeping an offline emergency recovery kit.',
    risk: 'Losing your phone or hardware key without offline recovery codes and your password manager master passphrase can lock you out of email, banking, and encrypted backups permanently.',
    steps: [
      'Export or write down your password manager master passphrase, TOTP backup seed/recovery codes, and disk encryption recovery keys.',
      'Store them on a printed emergency sheet kept in a locked physical location or an encrypted offline USB drive.',
      'Do not store unencrypted recovery sheets inside the same cloud account they protect.',
    ],
    tools: [
      {
        name: 'Bitwarden Emergency Sheet',
        description: 'Printable template for documenting vault recovery information offline.',
        url: 'https://bitwarden.com/resources/bitwarden-emergency-access-sheet',
      },
    ],
    isCustom: false,
    completed: false,
  },
  {
    id: 'bak-encrypted-cloud',
    title: 'Encrypt sensitive documents before syncing to cloud storage',
    category: 'Backups',
    impact: 'Medium',
    summary: 'Apply client-side encryption to sensitive files before uploading to third-party cloud drives.',
    risk: 'Standard cloud storage providers hold the encryption keys to your files, exposing them to account compromise, automated scanning, or third-party data requests.',
    steps: [
      'Create an encrypted vault folder for tax records, identity scans, contracts, and private keys.',
      'Configure client-side encryption so only ciphertext leaves your device.',
      'Use peer-to-peer synchronization for files you prefer not to host on third-party servers.',
    ],
    tools: [
      {
        name: 'Cryptomator',
        description: 'Open-source client-side encryption for any cloud storage provider.',
        url: 'https://cryptomator.org',
      },
      {
        name: 'Proton Drive',
        description: 'End-to-end encrypted cloud storage with zero-access file encryption.',
        url: 'https://proton.me/drive',
      },
      {
        name: 'Syncthing',
        description: 'Open-source continuous peer-to-peer file synchronization across your own devices.',
        url: 'https://syncthing.net',
      },
    ],
    isCustom: false,
    completed: false,
  },
  {
    id: 'bak-restore-test',
    title: 'Perform a periodic backup restoration test',
    category: 'Backups',
    impact: 'Low',
    summary: 'Verify that encrypted backups can actually be decrypted and restored without errors.',
    risk: 'Silent corruption, missing encryption passphrases, or misconfigured exclusion rules often go unnoticed until an actual data loss emergency occurs.',
    steps: [
      'Schedule a quarterly reminder to test your backup snapshots.',
      'Run repository integrity checks and restore a sample folder to a temporary directory.',
      'Confirm that decrypted files open cleanly and that you can locate your backup passphrase from offline storage.',
    ],
    tools: [
      {
        name: 'Restic',
        description: 'Includes built-in repository verification (`restic check`) and snapshot restore commands.',
        url: 'https://restic.net',
      },
      {
        name: 'BorgBackup',
        description: 'Provides `borg check` and `borg extract` to validate archive integrity.',
        url: 'https://www.borgbackup.org',
      },
    ],
    isCustom: false,
    completed: false,
  },
]
