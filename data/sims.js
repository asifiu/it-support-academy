/* Simulations for the learning paths (rendered by js/sim.js). Written for this app.
   Each: title, sub, actors, steps [{from, to, msg, note, bad?, state?}], check [q, opts, correct], place [[kind, where]].
   They are inserted into the modules right before "Go deeper" (part 2), so the learner sees the process first. */
window.SIMS = {
  dora: { title: "DHCP: how a laptop gets its address", sub: "Discover, Offer, Request, Acknowledge (DORA)", actors: ["Laptop", "Switch", "DHCP server"],
    place: [["module", "ccna-services/dhcp-deep"], ["module", "net/ipv4"], ["lesson", "2-3"]],
    steps: [
      { from: 0, to: 0, msg: "No address", note: "The laptop starts with no IP address. It only knows its own MAC address.", state: { 0: "IP: none" } },
      { from: 0, to: 2, msg: "DISCOVER (broadcast)", note: "It shouts to everyone in the network: 'Is there a DHCP server?' The switch forwards the broadcast to all ports in the VLAN." },
      { from: 2, to: 0, msg: "OFFER 10.10.10.123", note: "The DHCP server offers a free address from its scope, with mask, gateway, DNS and lease time.", state: { 2: "Reserved .123" } },
      { from: 0, to: 2, msg: "REQUEST .123", note: "The laptop asks for exactly that address (other DHCP servers see this and withdraw their offers)." },
      { from: 2, to: 0, msg: "ACK", note: "The server confirms. The lease starts.", state: { 2: "Leased .123, 8 days" } },
      { from: 0, to: 0, msg: "Configured", note: "Now the laptop has IP, mask, gateway and DNS. It renews the lease at half time.", state: { 0: "IP: 10.10.10.123" } }
    ], check: ["A PC shows 169.254.20.7. Which DORA message never arrived?", ["DISCOVER", "OFFER", "ACK from the client"], 1] },

  dns: { title: "DNS: from a name to an address", sub: "What happens when you open intranet.firma.de", actors: ["PC", "DNS server (DC)", "Root / TLD", "firma.de server"],
    place: [["module", "ccna-services/svc-walk"], ["module", "net/nettools"], ["lesson", "2-3"]],
    steps: [
      { from: 0, to: 0, msg: "Cache?", note: "The PC first checks its own DNS cache (ipconfig /displaydns). Nothing there." },
      { from: 0, to: 1, msg: "Who is intranet.firma.de?", note: "It asks the DNS server from its network settings, here the domain controller." },
      { from: 1, to: 2, msg: "Where is .de?", note: "If the server does not know the answer, it asks the root and then the .de servers who is responsible for firma.de." },
      { from: 2, to: 1, msg: "Ask ns1.firma.de", note: "The answer is a referral: 'ask the name server of firma.de'." },
      { from: 1, to: 3, msg: "intranet.firma.de?", note: "The DNS server asks the authoritative server of firma.de." },
      { from: 3, to: 1, msg: "A 10.10.20.5", note: "The authoritative server answers with the A record and a TTL (how long it may be cached).", state: { 1: "Cached for TTL" } },
      { from: 1, to: 0, msg: "10.10.20.5", note: "The PC gets the address, caches it and can now connect.", state: { 0: "10.10.20.5" } }
    ], check: ["Websites by name fail but ping 8.8.8.8 works. Where do you look first?", ["The network cable", "DNS (nslookup)", "The monitor"], 1] },

  tcp: { title: "Opening a website: TCP, TLS, HTTP", sub: "The conversation after DNS has found the address", actors: ["Browser", "Firewall", "Web server"],
    place: [["module", "net/tcpdeep"], ["lesson", "2-1"]],
    steps: [
      { from: 0, to: 2, msg: "SYN", note: "TCP handshake, part 1: the browser asks to open a connection to port 443." },
      { from: 2, to: 0, msg: "SYN-ACK", note: "Part 2: the server agrees." },
      { from: 0, to: 2, msg: "ACK", note: "Part 3: the connection is open.", state: { 0: "TCP open", 2: "TCP open" } },
      { from: 0, to: 2, msg: "TLS ClientHello", note: "TLS starts: the browser lists the encryption it supports and the name it wants (SNI)." },
      { from: 2, to: 0, msg: "Certificate", note: "The server sends its certificate. The browser checks the name, the date and that a trusted authority signed it." },
      { from: 0, to: 0, msg: "Keys agreed", note: "Both sides agree on keys. From now on everything is encrypted.", state: { 0: "Encrypted", 2: "Encrypted" } },
      { from: 0, to: 2, msg: "GET /", note: "Now the real HTTP request goes through the encrypted tunnel." },
      { from: 2, to: 0, msg: "200 OK + page", note: "The server sends the page. The browser draws it." }
    ], check: ["The browser warns 'certificate not valid'. In which step was the problem found?", ["SYN-ACK", "Certificate check", "GET /"], 1] },

  arp: { title: "ARP: finding the gateway's MAC address", sub: "Inside one network, switches deliver by MAC address", actors: ["PC", "Switch", "Router (gateway)"],
    place: [["module", "net/ethernet"]],
    steps: [
      { from: 0, to: 0, msg: "Not local", note: "The PC wants 8.8.8.8. It is not in its own subnet, so the packet must go to the default gateway 10.10.10.1." },
      { from: 0, to: 2, msg: "ARP: who has .1?", note: "The PC knows the gateway's IP but not its MAC. It broadcasts an ARP request." },
      { from: 2, to: 0, msg: "ARP: .1 is aa:bb:cc...", note: "The router answers with its MAC address. The PC stores it in its ARP table (arp -a).", state: { 0: "ARP: .1 = aa:bb:cc" } },
      { from: 0, to: 1, msg: "Frame to aa:bb:cc", note: "The PC sends the frame to the switch with the router's MAC as destination." },
      { from: 1, to: 1, msg: "MAC table lookup", note: "The switch looks up which port leads to aa:bb:cc and forwards the frame only there.", state: { 1: "aa:bb:cc on Gi0/24" } },
      { from: 1, to: 2, msg: "Frame delivered", note: "The router receives it and routes the IP packet onward." }
    ], check: ["Which table does a switch use to forward frames?", ["Routing table", "MAC address table", "DNS cache"], 1] },

  vlan: { title: "VLANs and a trunk", sub: "Two switches, one cable, separate networks", actors: ["PC (VLAN 10)", "Switch 1", "Switch 2", "PC (VLAN 10)"],
    place: [["module", "ccna-switch/vlan"], ["lesson", "2-4"]],
    steps: [
      { from: 0, to: 1, msg: "Untagged frame", note: "The PC does not know about VLANs. It sends a normal frame into an access port that belongs to VLAN 10." },
      { from: 1, to: 1, msg: "Port = VLAN 10", note: "Switch 1 knows the access port is in VLAN 10.", state: { 1: "Gi0/5 access VLAN 10" } },
      { from: 1, to: 2, msg: "802.1Q tag 10", note: "On the trunk to Switch 2 it adds a tag 'VLAN 10' so the other switch knows which network the frame belongs to." },
      { from: 2, to: 2, msg: "Tag read, removed", note: "Switch 2 reads the tag and removes it.", state: { 2: "VLAN 10 allowed on trunk" } },
      { from: 2, to: 3, msg: "Untagged frame", note: "It delivers the frame only to ports in VLAN 10. PCs in other VLANs never see it." },
      { from: 0, to: 2, msg: "To VLAN 20?", note: "If the trunk does not allow VLAN 20, frames for VLAN 20 stop here: a classic misconfiguration.", bad: true }
    ], check: ["Which port type carries frames of many VLANs between switches?", ["Access port", "Trunk port", "Console port"], 1] },

  route: { title: "How a router chooses the path", sub: "Longest prefix match in the routing table", actors: ["Packet to 10.20.5.9", "Router R1", "R2 (10.20.0.0/16)", "R3 (10.20.5.0/24)"],
    place: [["module", "ccna-route/table"]],
    steps: [
      { from: 0, to: 1, msg: "Arrives at R1", note: "A packet for 10.20.5.9 reaches router R1." },
      { from: 1, to: 1, msg: "Table lookup", note: "R1 finds three matching routes: 0.0.0.0/0, 10.20.0.0/16 via R2 and 10.20.5.0/24 via R3.", state: { 1: "3 matches" } },
      { from: 1, to: 1, msg: "Longest prefix wins", note: "The most specific route wins: /24 is longer than /16 and /0, no matter which protocol learned it.", state: { 1: "Best: /24 via R3" } },
      { from: 1, to: 3, msg: "Forward to R3", note: "R1 sends the packet to R3. R2 is not used for this destination." },
      { from: 1, to: 2, msg: "If /24 is gone", note: "If the /24 route disappears (link down), the /16 via R2 becomes the best match automatically." }
    ], check: ["Routes 10.0.0.0/8 and 10.1.1.0/24 both match. Which is used for 10.1.1.7?", ["10.0.0.0/8", "10.1.1.0/24", "The default route"], 1] },

  nat: { title: "NAT / PAT: many PCs, one public address", sub: "What the router writes into its translation table", actors: ["PC 10.0.0.5", "Router (NAT)", "Web server 203.0.113.80"],
    place: [["module", "ccna-services/nat"]],
    steps: [
      { from: 0, to: 1, msg: "10.0.0.5:51000 to :443", note: "The PC sends a packet from its private address and a random source port." },
      { from: 1, to: 1, msg: "Translate", note: "The router replaces the source with its public address and a port, and remembers the pair.", state: { 1: "10.0.0.5:51000 = 198.51.100.7:40001" } },
      { from: 1, to: 2, msg: "198.51.100.7:40001 to :443", note: "On the internet only the public address is visible." },
      { from: 2, to: 1, msg: "Reply to :40001", note: "The server answers the public address and port." },
      { from: 1, to: 0, msg: "Back to 10.0.0.5:51000", note: "The router looks up port 40001 in its table and sends the reply to the right PC." }
    ], check: ["What lets PAT send replies to the right inside PC?", ["The MAC address", "The port number in the translation table", "The DNS name"], 1] },

  acl: { title: "An ACL checks a packet", sub: "Top to bottom, first match wins, implicit deny at the end", actors: ["Packet from 10.10.30.4 to server:3389", "Router ACL", "Server"],
    place: [["module", "ccna-security/acl"], ["lesson", "6-5"]],
    steps: [
      { from: 0, to: 1, msg: "Arrives", note: "A packet from the user network wants RDP (TCP 3389) on the server." },
      { from: 1, to: 1, msg: "Line 10: permit admin net", note: "Line 10 allows 10.10.99.0/24. The source 10.10.30.4 does not match. Next line." },
      { from: 1, to: 1, msg: "Line 20: permit tcp any any 443", note: "Port 443 only. 3389 does not match. Next line." },
      { from: 1, to: 1, msg: "Implicit deny", note: "No line matched. Every ACL ends with an invisible 'deny any'.", state: { 1: "Denied (implicit)" } },
      { from: 1, to: 2, msg: "Dropped", note: "The packet never reaches the server. To allow it you would add a specific permit line above.", bad: true }
    ], check: ["A packet matches no line of an ACL. What happens?", ["It is permitted", "It is denied", "It is logged and permitted"], 1] },

  kerb: { title: "Domain logon with Kerberos", sub: "Tickets instead of sending the password around", actors: ["User PC", "Domain controller (KDC)", "File server"],
    place: [["module", "ad/adlogon"], ["module", "iam/authn"], ["lesson", "3-1"]],
    steps: [
      { from: 0, to: 1, msg: "AS-REQ (timestamp, encrypted)", note: "At logon the PC proves the user knows the password by encrypting a timestamp with a key from the password. The password itself is not sent." },
      { from: 1, to: 0, msg: "TGT", note: "The DC checks it and returns a Ticket Granting Ticket (valid about 10 hours).", state: { 0: "TGT cached" } },
      { from: 0, to: 1, msg: "TGS-REQ for cifs/fs01", note: "When the user opens \\\\fs01\\Sales, the PC shows the TGT and asks for a service ticket for the file server." },
      { from: 1, to: 0, msg: "Service ticket (with groups)", note: "The service ticket contains the user's group memberships at this moment.", state: { 0: "TGT + cifs/fs01" } },
      { from: 0, to: 2, msg: "Ticket + request", note: "The PC shows the service ticket to the file server." },
      { from: 2, to: 2, msg: "Check groups vs ACL", note: "The file server compares the groups in the ticket with the folder permissions and allows or denies. New group? Sign out and in for a new ticket." }
    ], check: ["A user was just added to a group but still gets 'Access denied'. Why?", ["The password is wrong", "The old ticket does not contain the new group yet", "DNS is broken"], 1] },

  sso: { title: "Single sign-on to a SaaS app", sub: "SAML / OpenID Connect with Entra ID", actors: ["Browser", "App (Salesforce, Jira...)", "Entra ID"],
    place: [["module", "iam/sso"], ["module", "entra/identity"]],
    steps: [
      { from: 0, to: 1, msg: "Open the app", note: "The user opens the app. The app has no session for this user." },
      { from: 1, to: 0, msg: "Redirect to Entra ID", note: "The app sends the browser to the company identity provider with a sign-in request." },
      { from: 0, to: 2, msg: "Sign-in request", note: "Entra ID checks the password or passkey, MFA and Conditional Access." },
      { from: 2, to: 2, msg: "Checks pass", note: "User is assigned to the app, MFA done, device compliant.", state: { 2: "Token issued" } },
      { from: 2, to: 0, msg: "Signed token", note: "Entra ID returns a signed SAML assertion or OIDC ID token through the browser." },
      { from: 0, to: 1, msg: "Token to app", note: "The app checks the signature with Entra ID's certificate and signs the user in. It never sees the password.", state: { 1: "Signed in" } }
    ], check: ["Nobody can sign in to one SAML app since this morning. Typical cause?", ["Expired signing certificate", "Full mailbox", "Wrong VLAN"], 0] },

  ca: { title: "Conditional Access decides", sub: "IF user, app, device, location THEN grant or block", actors: ["User + laptop", "Entra ID", "Intune (compliance)", "Outlook / Teams"],
    place: [["module", "entra/access"], ["module", "iam/cond"]],
    steps: [
      { from: 0, to: 1, msg: "Sign in to Outlook", note: "The user signs in. Entra ID evaluates every policy that targets this user and app." },
      { from: 1, to: 2, msg: "Is the device compliant?", note: "One policy requires a compliant device. Entra ID asks Intune for the device's compliance state." },
      { from: 2, to: 1, msg: "Not compliant: BitLocker off", note: "Intune reports the last result: encryption is missing.", state: { 2: "Non-compliant" } },
      { from: 1, to: 0, msg: "Blocked (53003)", note: "Access is blocked with error 53003. The sign-in log shows which policy decided.", bad: true },
      { from: 0, to: 2, msg: "BitLocker on, sync", note: "The user (or the policy) turns on BitLocker and syncs in Company Portal.", state: { 2: "Compliant" } },
      { from: 1, to: 3, msg: "Access granted", note: "On the next sign-in the policy is satisfied and Outlook works." }
    ], check: ["Where do you see WHICH policy blocked a sign-in?", ["Event Viewer", "Entra sign-in logs, Conditional Access tab", "The router"], 1] },

  autopilot: { title: "Windows Autopilot: a new laptop sets itself up", sub: "From the box to a ready desktop without IT touching it", actors: ["New laptop", "Autopilot service", "Entra ID", "Intune"],
    place: [["module", "intune/enrol"], ["module", "mdm/winenrol"], ["module", "imaging/deploy"]],
    steps: [
      { from: 0, to: 1, msg: "Hardware hash known?", note: "The user connects to Wi-Fi. Windows asks the Autopilot service whether this device is registered." },
      { from: 1, to: 0, msg: "Profile + branding", note: "Yes: it gets the company's deployment profile and sees the company sign-in page.", state: { 0: "Profile assigned" } },
      { from: 0, to: 2, msg: "Sign in + MFA", note: "The user signs in with the work account. The device joins Entra ID.", state: { 2: "Device joined" } },
      { from: 0, to: 3, msg: "MDM enrolment", note: "The device enrols in Intune automatically." },
      { from: 3, to: 0, msg: "Policies + apps (ESP)", note: "The Enrollment Status Page waits until required apps and security settings are installed.", state: { 0: "Installing apps" } },
      { from: 0, to: 0, msg: "Desktop ready", note: "Windows Hello setup, then the desktop. IT never touched the laptop.", state: { 0: "Ready" } }
    ], check: ["Setup fails with 0x80180018. Most likely cause?", ["Wi-Fi password", "The user has no Intune licence", "Screen resolution"], 1] },

  mail: { title: "How an email reaches the inbox", sub: "MX, SPF, DKIM, DMARC and the spam filter", actors: ["Sender's server", "Your filter (EOP / Gmail)", "Mailbox", "Outlook"],
    place: [["module", "exchange/mailflow"], ["module", "gws/gmail"], ["lesson", "4-2"]],
    steps: [
      { from: 0, to: 0, msg: "MX lookup", note: "The sender's server looks up the MX record of firma.de to find where to deliver." },
      { from: 0, to: 1, msg: "SMTP delivery", note: "It connects to your mail filter and hands over the message." },
      { from: 1, to: 1, msg: "SPF / DKIM / DMARC", note: "The filter checks: may this server send for that domain (SPF)? Is the signature valid (DKIM)? What does the domain's DMARC policy say?", state: { 1: "SPF pass, DKIM pass" } },
      { from: 1, to: 1, msg: "Spam + malware scan", note: "Content, links and attachments are scanned. Bad mail goes to quarantine." },
      { from: 1, to: 2, msg: "Delivered", note: "The clean message is stored in the mailbox.", state: { 2: "1 new message" } },
      { from: 2, to: 3, msg: "Sync", note: "Outlook syncs and shows it. If it never arrived, the message trace shows where it stopped." }
    ], check: ["A customer's mail never arrived. Which tool shows where it stopped?", ["Message trace / Email log search", "ipconfig", "gpresult"], 0] },

  gpo: { title: "How Group Policy is applied", sub: "Start-up and logon, from the domain controller", actors: ["PC", "Domain controller", "SYSVOL share"],
    place: [["module", "ad/gpo"], ["lesson", "3-4"]],
    steps: [
      { from: 0, to: 1, msg: "Which GPOs apply to me?", note: "At start-up the PC asks AD which GPOs are linked to its site, domain and OU (in that order: LSDOU)." },
      { from: 1, to: 0, msg: "List of GPOs", note: "Security filtering removes GPOs the computer or user may not apply.", state: { 0: "3 GPOs apply" } },
      { from: 0, to: 2, msg: "Read GPO files", note: "The PC downloads the settings from \\\\domain\\SYSVOL." },
      { from: 0, to: 0, msg: "Computer settings", note: "Computer settings apply at start-up; later ones win on conflict.", state: { 0: "Computer part done" } },
      { from: 0, to: 0, msg: "User settings at logon", note: "At logon the same happens for the user part: drive maps, printers, desktop.", state: { 0: "User part done" } },
      { from: 0, to: 0, msg: "Every 90 min", note: "Policies refresh in the background about every 90 minutes; gpupdate /force does it now, gpresult /r shows the result." }
    ], check: ["Which command shows the GPOs that applied and those that were filtered out?", ["gpupdate /force", "gpresult /r", "ipconfig /all"], 1] },

  ssh: { title: "SSH login with a key", sub: "No password over the network", actors: ["Your laptop", "Linux server"],
    place: [["module", "linux/net"], ["lesson", "5-4"]],
    steps: [
      { from: 0, to: 1, msg: "Connect :22", note: "ssh anna@server opens TCP port 22." },
      { from: 1, to: 0, msg: "Host key", note: "The server shows its host key. The first time you confirm it; later a change triggers a warning (possible attack).", state: { 0: "Server known" } },
      { from: 0, to: 1, msg: "I have key ed25519", note: "The client offers the public key from ~/.ssh." },
      { from: 1, to: 0, msg: "Challenge", note: "The server finds that public key in ~/.ssh/authorized_keys and sends a challenge." },
      { from: 0, to: 1, msg: "Signed with private key", note: "The laptop signs the challenge with the private key, which never leaves the laptop." },
      { from: 1, to: 1, msg: "Signature OK", note: "The server verifies the signature with the public key and opens the shell.", state: { 1: "Logged in: anna" } }
    ], check: ["Where must your PUBLIC key be on the server?", ["/etc/passwd", "~/.ssh/authorized_keys", "/var/log/auth.log"], 1] },

  ticket: { title: "A ticket's life and the SLA clock", sub: "From the call to closure", actors: ["User", "Service desk", "2nd level team"],
    place: [["module", "itsm/anatomy"], ["lesson", "7-2"]],
    steps: [
      { from: 0, to: 1, msg: "Call: VPN broken", note: "The user calls. The agent logs the ticket: category, impact, urgency, priority P2. Response SLA starts.", state: { 1: "New, P2" } },
      { from: 1, to: 0, msg: "First reply", note: "The agent answers within the response time and asks the key questions.", state: { 1: "In progress" } },
      { from: 1, to: 0, msg: "Need logs", note: "The agent needs a log file. Status Pending (customer): the SLA clock pauses.", state: { 1: "Pending, SLA paused" } },
      { from: 0, to: 1, msg: "Log sent", note: "The user replies. The clock runs again.", state: { 1: "In progress" } },
      { from: 1, to: 2, msg: "Escalate with notes", note: "The fix needs a firewall change. The agent escalates with a clear work note: symptom, scope, checks, evidence.", state: { 2: "Assigned" } },
      { from: 2, to: 0, msg: "Resolved", note: "The team fixes it, the user confirms. The ticket closes automatically after a few days.", state: { 1: "Resolved", 2: "Done" } }
    ], check: ["Which status usually pauses the SLA clock?", ["In progress", "Pending (waiting for the user)", "New"], 1] },

  ade: { title: "A company Mac enrols itself", sub: "Apple Business Manager + Jamf (or Intune)", actors: ["New Mac", "Apple (ABM)", "Jamf / MDM"],
    place: [["module", "macos/jamf"], ["module", "mdm/mobile"]],
    steps: [
      { from: 1, to: 1, msg: "Serial assigned", note: "The Mac was bought through the company. In Apple Business Manager its serial is assigned to the Jamf server.", state: { 1: "Serial to Jamf" } },
      { from: 0, to: 1, msg: "Who manages me?", note: "During setup the Mac contacts Apple and learns it belongs to the company (Automated Device Enrollment)." },
      { from: 1, to: 0, msg: "Enrol at Jamf", note: "Setup Assistant shows the company enrolment. It cannot be skipped." },
      { from: 0, to: 2, msg: "MDM enrolment", note: "The Mac enrols. PreStage settings decide which setup screens are skipped.", state: { 2: "Enrolled" } },
      { from: 2, to: 0, msg: "Profiles + apps", note: "Wi-Fi, FileVault (key escrowed), privacy permissions, Self Service and apps arrive.", state: { 0: "Managed, FileVault on" } }
    ], check: ["A new Mac did not enrol. What do you check first?", ["The wallpaper", "Is the serial assigned to the MDM in Apple Business Manager?", "The keyboard layout"], 1] },

  leaver: { title: "A leaver's last day", sub: "Identity, data, apps and devices in the right order", actors: ["HR system", "Identity (Entra / Okta)", "Apps (SCIM)", "Devices (MDM)"],
    place: [["module", "iam/lifecycle"], ["module", "workplace/journey"]],
    steps: [
      { from: 0, to: 1, msg: "Exit at 17:00", note: "HR sets the exit date. At the agreed time the identity system acts." },
      { from: 1, to: 1, msg: "Block + revoke", note: "Sign-in is blocked and all sessions and tokens are revoked, so phones stop syncing too.", state: { 1: "Disabled" } },
      { from: 1, to: 2, msg: "Deprovision", note: "SCIM removes or disables the accounts in Slack, Jira, Zoom and other connected apps.", state: { 2: "Accounts removed" } },
      { from: 1, to: 1, msg: "Mail + files", note: "Mailbox becomes shared for the manager; OneDrive files are handed over." },
      { from: 1, to: 3, msg: "Retire devices", note: "Company data is removed from phones; the laptop is collected, checked in and wiped.", state: { 3: "Collected" } },
      { from: 2, to: 2, msg: "Apps without SSO?", note: "Apps not connected by SSO need a manual step. This is where leavers often keep access.", bad: true }
    ], check: ["Which step stops a leaver's phone from syncing mail immediately?", ["Remove licence next month", "Revoke sessions", "Change the wallpaper"], 1] },

  licence: { title: "Group-based licensing in Microsoft 365", sub: "Join a group, get the apps", actors: ["Admin", "Entra group 'Lic-E3'", "Microsoft 365", "User"],
    place: [["module", "m365/users"], ["module", "m365/m365lic"]],
    steps: [
      { from: 3, to: 3, msg: "New user", note: "A new user exists but has no licence, so no mailbox and no Teams.", state: { 3: "No licence" } },
      { from: 0, to: 0, msg: "Usage location", note: "The admin sets the usage location (DE). Without it a licence cannot be assigned." },
      { from: 0, to: 1, msg: "Add to group", note: "The admin adds the user to the licensing group." },
      { from: 1, to: 2, msg: "Assign E3", note: "Entra ID assigns the group's licence to every member automatically.", state: { 1: "E3 for members" } },
      { from: 2, to: 3, msg: "Mailbox + OneDrive", note: "Within minutes the services are provisioned.", state: { 3: "Licensed" } },
      { from: 0, to: 1, msg: "Leaver removed", note: "When the user leaves the group, the licence is freed for someone else." }
    ], check: ["The licence cannot be assigned. A common reason?", ["Usage location empty", "Monitor too small", "VPN off"], 0] },

  rbac: { title: "Azure RBAC: may this person do that?", sub: "Role, scope and inheritance", actors: ["Anna", "Azure Resource Manager", "Role assignments", "VM in rg-web"],
    place: [["module", "azure/gov"]],
    steps: [
      { from: 0, to: 1, msg: "Restart vm-web01", note: "Anna clicks Restart on a VM. Every action goes through Azure Resource Manager." },
      { from: 1, to: 2, msg: "Assignments for Anna?", note: "ARM looks for role assignments for Anna at the VM, its resource group, the subscription and the management group." },
      { from: 2, to: 1, msg: "VM Contributor on rg-web", note: "She has 'Virtual Machine Contributor' on the resource group. Roles inherit downwards, so it covers the VM.", state: { 2: "Match at rg-web" } },
      { from: 1, to: 3, msg: "Allowed: restart", note: "The role contains Microsoft.Compute/virtualMachines/restart/action, so the action runs." },
      { from: 0, to: 1, msg: "Delete the resource group?", note: "The same role does not allow deleting the group: denied.", bad: true }
    ], check: ["A role assigned on a resource group applies to...", ["Only the group itself", "The group and all resources in it", "The whole tenant"], 1] },

  cloudshare: { title: "Who fixes what in the cloud?", sub: "The shared responsibility model in action", actors: ["Your team", "Cloud provider", "IaaS VM", "SaaS app"],
    place: [["module", "cloud/concepts"]],
    steps: [
      { from: 1, to: 2, msg: "Host patched", note: "On an IaaS VM the provider patches the physical hosts, network and hypervisor." },
      { from: 0, to: 2, msg: "Patch Windows in the VM", note: "Your team patches the operating system and apps inside the VM.", state: { 2: "OS: your job" } },
      { from: 1, to: 3, msg: "App patched", note: "In SaaS (Microsoft 365) the provider runs and patches the application.", state: { 3: "App: provider" } },
      { from: 0, to: 3, msg: "Accounts, MFA, sharing", note: "But identities, access and data settings stay your responsibility in every model." },
      { from: 0, to: 3, msg: "No MFA on admins", note: "A breach because admins had no MFA is the customer's failure, not the provider's.", bad: true }
    ], check: ["In SaaS, who is responsible for user access and MFA?", ["The provider", "The customer", "Nobody"], 1] },

  api: { title: "Automation: a script asks the controller", sub: "REST API with JSON", actors: ["Python script", "Network controller API", "Switches"],
    place: [["module", "ccna-auto/sdn"]],
    steps: [
      { from: 0, to: 1, msg: "POST /token", note: "The script authenticates and receives a token." },
      { from: 0, to: 1, msg: "GET /devices", note: "With the token in the header it asks for the device list (HTTP GET)." },
      { from: 1, to: 2, msg: "Collect state", note: "The controller already knows the switches (it talks to them southbound)." },
      { from: 1, to: 0, msg: "200 OK + JSON", note: "It answers with JSON: a list of objects with hostname, IP, software version.", state: { 0: "42 devices" } },
      { from: 0, to: 0, msg: "Filter old versions", note: "The script filters switches with an old version and prints a report." },
      { from: 0, to: 1, msg: "Expired token", note: "Without a valid token the API answers 401 Unauthorized.", bad: true }
    ], check: ["Which HTTP method only reads data?", ["POST", "GET", "DELETE"], 1] },

  teamsfiles: { title: "Where do Teams files live?", sub: "Teams, SharePoint and OneDrive together", actors: ["User in Teams", "Team 'Marketing'", "SharePoint site", "OneDrive"],
    place: [["module", "collab/teams"], ["lesson", "4-3"]],
    steps: [
      { from: 0, to: 1, msg: "Upload in channel", note: "A file is uploaded in the channel 'General' of the team Marketing." },
      { from: 1, to: 2, msg: "Stored in library", note: "It is stored in the team's SharePoint site, folder 'General'. Members of the team have access.", state: { 2: "Documents/General" } },
      { from: 0, to: 3, msg: "File in 1:1 chat", note: "A file shared in a private chat is stored in the sender's OneDrive, shared with the chat members.", state: { 3: "Microsoft Teams Chat Files" } },
      { from: 0, to: 0, msg: "Sender leaves", note: "If the sender leaves and the OneDrive is deleted, chat files disappear. Team files stay in SharePoint." }
    ], check: ["Where is a file from a team channel stored?", ["In the user's OneDrive", "In the team's SharePoint site", "On the PC"], 1] }
};

/* Insert each simulation into its modules and lessons, before part 2 ("Go deeper"), or at the end. */
(function () {
  Object.entries(window.SIMS).forEach(([id, S]) => (S.place || []).forEach(([kind, where]) => {
    let blocks = null;
    if (kind === "lesson") blocks = (window.LESSONS || {})[where];
    else { const [cid, mid] = where.split("/"); const c = (window.COURSES || []).find((x) => x.id === cid); const m = c && c.modules.find((x) => x.id === mid); blocks = m && m.blocks; }
    if (!Array.isArray(blocks) || blocks.some((b) => b[0] === "sim" && b[1] === id)) return;
    const at = blocks.findIndex((b) => b[0] === "part" && b[1] === "2");
    blocks.splice(at < 0 ? blocks.length : at, 0, ["h", "Simulation: " + S.title], ["sim", id]);
  }));
})();
