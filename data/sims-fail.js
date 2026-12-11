/* Failure-case simulations: the same topic as the module's first simulation, but this time it breaks.
   Each one shows the symptom, how it is found (logs, commands, counters) and the fix.
   Compact format, unpacked by data/sims-place.js, which places them after the module's first simulation.
   Step: [from, to, msg, note, {actorIndex: "status"}?, bad?]. Ids start with "f_" so they never overwrite another file's ids. Written for this app. */
Object.assign(window.SIMS = window.SIMS || {}, {

  /* ---------- Networking ---------- */
  f_dnsdown: { t: "When it fails: 'the internet is down' but it is DNS", s: "Ping by IP works, names do not", a: ["Laptop", "DHCP server", "DNS server (wrong)", "Internet"], p: ["net/nettools", "ccna-services/svc-walk"], st: [
    [0, 1, "DHCP: give me an address", "The laptop gets 10.0.20.55/24, gateway 10.0.20.1 and DNS 10.0.20.9. Someone changed the DNS option in the DHCP scope yesterday.", { 0: "IP OK" }],
    [0, 2, "Who is www.example.com?", "10.0.20.9 is an old server that no longer runs DNS. The query times out.", { 2: "No answer" }, true],
    [0, 0, "Browser: 'This site can't be reached'", "The user calls: 'the internet is down'.", { 0: "No names" }, true],
    [0, 3, "ping 8.8.8.8: replies", "The agent tests by IP. The route to the internet is fine, so the problem is name resolution, not the connection.", { 3: "Reachable" }],
    [0, 0, "nslookup example.com: timed out", "ipconfig /all shows DNS 10.0.20.9. nslookup confirms that server does not answer."],
    [1, 0, "Scope fixed, ipconfig /renew", "The DHCP option is set back to the real DNS servers. After a renew (or the next lease) names work again.", { 0: "Names OK", 2: "Not used" }]
  ], c: ["ping 8.8.8.8 works but websites do not open. What do you check next?", ["The network cable", "The DNS server the client uses (ipconfig /all, nslookup)", "The Wi-Fi password"], 1] },

  f_apipa: { t: "When it fails: a 169.254 address", s: "No DHCP answer, so Windows picks its own address", a: ["Laptop", "Access switch", "DHCP server"], p: ["net/ipv4", "ccna-services/dhcp-deep"], st: [
    [0, 1, "DHCP Discover (broadcast)", "The laptop asks for an address. The broadcast reaches the switch port.", { 0: "Asking" }],
    [1, 2, "...", "The port was moved to a new VLAN 40, but nobody added a DHCP relay (ip helper-address) on the VLAN 40 gateway. The broadcast never leaves the VLAN.", { 2: "Hears nothing" }, true],
    [0, 0, "No Offer: use 169.254.x.x", "After the timeout Windows gives itself an APIPA address. It can only talk to other APIPA hosts.", { 0: "169.254.12.7" }, true],
    [0, 0, "ipconfig shows 169.254", "This number always means: no DHCP server answered. Not 'the internet is broken'."],
    [1, 2, "Relay added on VLAN 40", "The network team adds ip helper-address 10.0.0.5 on interface Vlan40. Discovers are now forwarded as unicast.", { 1: "Relay on" }],
    [2, 0, "Offer, Request, Ack", "ipconfig /renew: the laptop gets 10.0.40.21/24.", { 0: "10.0.40.21" }]
  ], c: ["A PC has 169.254.12.7. What does that tell you?", ["The DNS server is down", "No DHCP server answered its request", "The IP address is a public address"], 1] },

  f_vlanwrong: { t: "When it fails: the port is in the wrong VLAN", s: "Link is up, but the PC lands in the wrong network", a: ["PC (accounting)", "Access switch", "Accounting server"], p: "ccna-switch/vlan", st: [
    [0, 1, "Plugged into Gi0/12", "The PC moved desks. Gi0/12 is still an access port in VLAN 30 (guest), not VLAN 20 (accounting).", { 1: "Gi0/12 = VLAN 30" }],
    [0, 2, "Open \\\\acct-srv\\data", "The PC got a guest address 10.0.30.x. The guest VLAN is not allowed to reach internal servers.", { 0: "10.0.30.44" }, true],
    [1, 1, "show interfaces status", "The agent (or network team) checks the port: connected, VLAN 30. That explains it.", { 1: "Found: VLAN 30" }],
    [1, 1, "switchport access vlan 20", "The port is moved to VLAN 20 after the change is approved.", { 1: "Gi0/12 = VLAN 20" }],
    [0, 2, "ipconfig /renew, then open share", "New address 10.0.20.x. The share opens.", { 0: "10.0.20.31", 2: "Reachable" }]
  ], c: ["The link light is on, but the PC gets an address from the wrong network. What is the likely cause?", ["Bad cable", "The switch port is in the wrong access VLAN", "The DNS server is down"], 1] },

  f_stproot: { t: "When it fails: a new switch becomes root bridge", s: "Lower bridge ID wins, even if it is the worst switch", a: ["Core switch", "Distribution switch", "New lab switch"], p: "ccna-switch/stp", st: [
    [0, 1, "BPDU: root = core (32768)", "Nobody set the root priority. The core won only because it had the lowest MAC address.", { 0: "Root (by luck)" }],
    [2, 1, "BPDU: I am root (32768, lower MAC)", "A technician plugs a small lab switch into the distribution layer. Same default priority, but an older and lower MAC.", { 2: "Root now" }, true],
    [1, 0, "Topology change: all paths recalculated", "Every switch now builds its tree towards the lab switch. Traffic between floors goes through a 1 Gbit lab uplink. Users see slow file copies.", { 1: "Ports reconverging" }, true],
    [1, 1, "show spanning-tree root", "The root ID shows the lab switch's MAC. That is the proof."],
    [0, 0, "spanning-tree vlan 1-4094 root primary", "The core gets priority 24576 (and the distribution 28672 as secondary). Root guard goes on the ports towards access and lab switches.", { 0: "Root (planned)" }],
    [2, 1, "Superior BPDU on root-guard port", "The lab switch tries again. Root guard puts that port into root-inconsistent state instead of moving the root.", { 2: "Blocked" }]
  ], c: ["How do you stop a random switch from becoming root bridge?", ["Turn off Spanning Tree", "Set a low priority on the planned root and use root guard towards the edge", "Use only switches from one vendor"], 1] },

  f_portsec: { t: "When it fails: port security shuts a desk port", s: "A docking station brings a second MAC address", a: ["Laptop + dock", "Access switch", "Service desk"], p: "ccna-switch/ec-ps", st: [
    [0, 1, "Frames from laptop MAC", "The port allows one MAC (switchport port-security maximum 1). The laptop's MAC is learned.", { 1: "1 MAC learned" }],
    [0, 1, "Frames from dock NIC MAC", "The user starts using the dock, which has its own network card. A second MAC appears.", {}, true],
    [1, 1, "Violation: shutdown", "The default violation mode is shutdown. The port goes err-disabled.", { 1: "Gi0/8 err-disabled" }, true],
    [0, 2, "Ticket: no network at my desk", "The agent sees the port in show interfaces status as err-disabled, with a psecure-violation log."],
    [2, 1, "Raise maximum to 2, shut / no shut", "After approval: port-security maximum 2 for desk ports with docks, then the port is bounced. Optionally errdisable recovery for this cause.", { 1: "Gi0/8 up" }]
  ], c: ["A port is err-disabled after a user connected a dock. What is the likely reason?", ["Duplex mismatch", "Port security saw more MAC addresses than allowed", "The VLAN was deleted"], 1] },

  f_ospfmtu: { t: "When it fails: OSPF neighbours stuck in EXSTART", s: "An MTU mismatch stops the database exchange", a: ["R1 (MTU 1500)", "R2 (MTU 1400)"], p: ["ccna-route/ospf", "ccna-route/ospf-deep"], st: [
    [0, 1, "Hello", "Hellos match: area, timers, subnet, authentication. The routers see each other.", { 0: "2-WAY", 1: "2-WAY" }],
    [0, 1, "DBD (MTU 1500)", "Database descriptions carry the interface MTU. R2's link was set to 1400 for a VPN provider.", { 0: "EXSTART" }],
    [1, 0, "DBD rejected: MTU too big", "R2 drops DBDs that announce a bigger MTU than its own. The exchange never finishes.", { 1: "EXSTART" }, true],
    [0, 1, "Retransmit... retransmit", "show ip ospf neighbor stays at EXSTART/EXCHANGE. No routes are learned. Users at site 2 cannot reach site 1.", { 0: "EXSTART" }, true],
    [0, 0, "debug ip ospf adj: 'Nbr has larger interface MTU'", "The log names the cause. Compare with show interface on both sides."],
    [1, 1, "Set both sides to the same MTU", "R1 is set to ip mtu 1400 too (ip ospf mtu-ignore only hides the problem). The neighbours reach FULL.", { 0: "FULL", 1: "FULL" }]
  ], c: ["Two OSPF routers stay in EXSTART. What is the classic cause?", ["Different router IDs", "An MTU mismatch on the link", "Too many routes"], 1] },

  f_hsrpsplit: { t: "When it fails: both HSRP routers are active", s: "The routers stop hearing each other's hellos", a: ["PCs", "R1 (HSRP)", "Access switch", "R2 (HSRP)"], p: "ccna-route/fhrp", st: [
    [1, 3, "Hello to 224.0.0.2: I am active for 10.0.10.1", "Normal: R1 is active, R2 standby. They hear each other on VLAN 10.", { 1: "Active", 3: "Standby" }],
    [3, 3, "New inbound ACL on R2's VLAN 10 interface", "A change adds an ACL that permits only user subnets. HSRP hellos (UDP 1985 to 224.0.0.2) now hit the implicit deny.", { 3: "Hellos dropped" }, true],
    [3, 3, "No hellos for 10 s: I am active", "R2 thinks R1 is dead and also becomes active. Now there are two active gateways with the same virtual MAC.", { 3: "Active too" }, true],
    [2, 2, "MAC flapping: 0000.0c07.ac0a on Gi0/1 and Gi0/2", "The switch sees the virtual MAC move between the two router ports. Users get packet loss.", { 2: "MAC flapping" }, true],
    [1, 1, "show standby brief on both routers", "Both say Active. That proves the hellos are not getting through. show access-lists shows the deny hits."],
    [3, 3, "Permit HSRP in the ACL", "permit udp any host 224.0.0.2 eq 1985 (or 224.0.0.102 for HSRP version 2) is added above the other lines."],
    [1, 3, "Hello: priority 110, preempt", "R2 hears R1 again and goes back to standby. The flapping stops.", { 1: "Active", 2: "Stable", 3: "Standby" }]
  ], c: ["Both HSRP routers say 'active'. What is the most likely cause?", ["The virtual IP is wrong", "They cannot hear each other's hellos (ACL, VLAN or link problem)", "Preempt is enabled"], 1] },

  f_natacl: { t: "When it fails: a new VLAN has no internet", s: "The NAT ACL does not include the new subnet", a: ["PC in VLAN 50", "Edge router (NAT)", "Internet"], p: ["ccna-services/nat", "ccna-services/nat-deep"], st: [
    [0, 1, "Packet from 10.0.50.20 to 1.1.1.1", "The new VLAN 50 routes fine inside the company.", { 0: "Internal OK" }],
    [1, 1, "Match NAT ACL?", "The NAT rule uses access-list 10, which only permits 10.0.10.0/24 to 10.0.40.0/24. 10.0.50.20 does not match.", {}, true],
    [1, 2, "Sent with private source 10.0.50.20", "The packet leaves untranslated. The provider drops private sources, nothing comes back.", { 2: "Dropped" }, true],
    [1, 1, "show ip nat translations", "Translations exist for other VLANs, none for 10.0.50.x. That points to the ACL."],
    [1, 1, "access-list 10 permit 10.0.50.0 0.0.0.255", "The subnet is added (one line in the change).", { 1: "ACL updated" }],
    [1, 2, "From 203.0.113.5:40211", "Now the source is translated to the public address and the reply comes back.", { 0: "Internet OK", 2: "Reply" }]
  ], c: ["Internal routing works, but a new VLAN has no internet. What do you check on the edge router?", ["The DNS server", "Whether the NAT ACL includes the new subnet", "The VLAN name"], 1] },

  f_rogdhcp: { t: "When it fails: a rogue DHCP server", s: "Someone plugs in a home router", a: ["Laptops", "Home router (rogue)", "Real DHCP server", "Access switch"], p: ["ccna-security/l2sec", "ccna-services/svccases"], st: [
    [0, 3, "DHCP Discover", "Monday morning laptops ask for addresses.", {}],
    [1, 0, "Offer: 192.168.0.23, gw 192.168.0.1", "A visitor's home router, plugged into a meeting room port, answers faster than the real server.", { 1: "Answering" }, true],
    [0, 0, "No access to anything internal", "Half the floor gets 192.168.0.x addresses. Tickets pour in.", { 0: "Wrong subnet" }, true],
    [0, 0, "ipconfig /all: DHCP server 192.168.0.1", "The DHCP server field shows the rogue. Find its MAC in the switch MAC table and the port it sits on."],
    [3, 3, "ip dhcp snooping (trusted = uplink only)", "The port is shut, and DHCP snooping is enabled: offers are only accepted from trusted ports.", { 3: "Snooping on", 1: "Offers dropped" }],
    [2, 0, "Offer: 10.0.20.x", "After ipconfig /renew everybody is back on the right network.", { 0: "Correct IP" }]
  ], c: ["Which switch feature stops a rogue DHCP server?", ["Port mirroring", "DHCP snooping with trusted uplink ports", "PortFast"], 1] },

  f_acldeny: { t: "When it fails: one new ACL line blocks everything", s: "The implicit deny at the end of every ACL", a: ["Users VLAN", "Router (ACL in)", "Server VLAN"], p: "ccna-security/acl", st: [
    [1, 1, "New ACL: deny host 10.0.20.66 to server", "The goal: block one test PC. The admin creates an ACL with just that one deny line and applies it inbound on the users VLAN.", { 1: "ACL applied" }],
    [0, 2, "Any user to file server", "Every ACL ends with an invisible 'deny any'. Only one line exists, so everything is denied.", { 2: "Unreachable" }, true],
    [0, 1, "DHCP renewals fail too", "Even DHCP relay and DNS traffic is now blocked. The whole VLAN goes dark.", { 0: "No access" }, true],
    [1, 1, "show access-lists: deny any hits", "The counters on the implicit deny climb fast. The ACL is the cause."],
    [1, 1, "Add 'permit ip any any' after the deny", "Fix: deny the one host, then permit the rest. Best practice: test in a maintenance window and keep a rollback ready.", { 1: "ACL fixed" }],
    [0, 2, "Traffic flows, test PC still blocked", "Only the one host is denied now.", { 0: "Access OK", 2: "Reachable" }]
  ], c: ["An ACL has only one deny line. What happens to all other traffic?", ["It is permitted", "It is denied by the implicit deny at the end", "It is logged but allowed"], 1] },

  f_tcpzero: { t: "When it fails: a firewall drops large packets", s: "Small pages load, big downloads hang", a: ["Client", "VPN / firewall", "Web server"], p: "net/tcpdeep", st: [
    [0, 2, "SYN, SYN-ACK, ACK", "The handshake works. Small packets pass.", { 0: "Connected" }],
    [2, 1, "1500-byte data packet, DF set", "The VPN tunnel only carries 1400 bytes. The packet is too big and must not be fragmented.", { 1: "Too big" }],
    [1, 1, "ICMP 'fragmentation needed' blocked", "A firewall rule drops all ICMP, so the server never learns to send smaller packets.", {}, true],
    [0, 0, "Page loads half, then hangs", "Login pages work, file downloads and big pages hang. Classic MTU black hole.", { 0: "Hanging" }, true],
    [0, 2, "ping -f -l 1372 works, 1472 fails", "The agent finds the real path MTU with don't-fragment pings."],
    [1, 1, "Allow ICMP type 3/4, clamp MSS 1360", "The firewall allows the needed ICMP and adjusts TCP MSS on the tunnel. Downloads finish.", { 0: "Works", 1: "MSS clamped" }]
  ], c: ["Small pages load but large transfers hang over a VPN. What is a likely cause?", ["DNS timeout", "Path MTU problem with blocked ICMP", "Wrong default gateway"], 1] },

  /* ---------- Active Directory ---------- */
  f_kerbskew: { t: "When it fails: Kerberos and a clock 7 minutes off", s: "Time skew breaks sign-in", a: ["Laptop (clock wrong)", "Domain controller (KDC)", "File server"], p: ["ad/adlogon", "iam/authn"], st: [
    [0, 0, "Clock: 09:07", "The laptop was offline for weeks and the CMOS battery is weak. The DC says 09:00.", { 0: "+7 min" }],
    [0, 1, "AS-REQ (timestamp encrypted)", "Kerberos puts a timestamp into the request to stop replays. The default tolerance is 5 minutes.", {}],
    [1, 0, "KRB_AP_ERR_SKEW", "The KDC rejects it: the clock difference is too big.", { 1: "Rejected" }, true],
    [0, 2, "Cannot open shares, 'trust relationship' style errors", "The user sees odd errors. Event logs show Kerberos event 4 or the SKEW error.", { 0: "No access" }, true],
    [0, 1, "w32tm /resync", "On a domain PC: w32tm /query /source shows where time comes from, w32tm /resync fixes it. The domain time chain is PDC emulator, then DCs, then clients.", { 0: "Time OK" }],
    [0, 2, "TGS, then access", "Tickets are issued again and the share opens.", { 2: "Access" }]
  ], c: ["What is the default allowed clock difference for Kerberos in AD?", ["30 seconds", "5 minutes", "1 hour"], 1] },

  f_dupspn: { t: "When it fails: a duplicate SPN", s: "Two accounts claim the same service", a: ["Client", "KDC", "SQL service account A", "Old account B"], p: "ad/kerb", st: [
    [0, 1, "TGS for MSSQLSvc/sql01.corp.lab:1433", "The client asks for a ticket for the SQL service.", {}],
    [1, 1, "SPN found on two accounts", "After a migration, both the new and the old service account have the same SPN.", { 1: "Duplicate" }, true],
    [1, 0, "KRB_ERR / ticket for the wrong key", "The KDC cannot choose correctly. The service cannot decrypt the ticket, or Kerberos fails and the app falls back to NTLM or errors.", { 0: "Auth fails" }, true],
    [1, 1, "setspn -X", "setspn -X lists duplicate SPNs in the forest. It shows account A and account B."],
    [3, 3, "setspn -D MSSQLSvc/... corp\\svc-old", "The SPN is removed from the old account. Better still: use a gMSA so SPNs are managed for you.", { 3: "SPN removed" }],
    [1, 0, "Ticket encrypted for account A", "The service decrypts it and Kerberos works.", { 0: "Kerberos OK", 2: "OK" }]
  ], c: ["Which command finds duplicate SPNs?", ["klist purge", "setspn -X", "gpupdate /force"], 1] },

  f_dcdns: { t: "When it fails: a client using public DNS cannot find the DC", s: "Domain join and logon need AD DNS", a: ["New PC", "Public DNS 8.8.8.8", "AD DNS / DC"], p: ["ad/health", "ad/sites"], st: [
    [0, 0, "DNS set to 8.8.8.8 by hand", "A technician 'fixed' slow internet with a public DNS server.", { 0: "DNS = 8.8.8.8" }],
    [0, 1, "SRV _ldap._tcp.dc._msdcs.corp.lab?", "To find a DC, Windows asks DNS for SRV records. Public DNS does not know the internal zone.", { 1: "NXDOMAIN" }, true],
    [0, 0, "'An AD DC for the domain could not be contacted'", "Domain join fails. On joined PCs: slow logon, no GPOs, no shares.", { 0: "No DC" }, true],
    [0, 0, "nltest /dsgetdc:corp.lab fails", "nltest and nslookup -type=srv confirm: name resolution, not the network."],
    [0, 2, "DNS = DCs only (via DHCP)", "Domain members must use AD DNS only. The DC forwards internet names to public DNS itself.", { 0: "DNS = DC" }],
    [2, 0, "SRV answer: dc01.corp.lab", "The PC finds the DC and the join works.", { 0: "Joined", 2: "Answering" }]
  ], c: ["Which DNS servers should a domain member use?", ["A public DNS for speed", "Only the AD DNS servers (they forward the rest)", "One AD DNS and one public DNS"], 1] },

  f_gpolink: { t: "When it fails: the GPO is linked but nothing happens", s: "Computer settings linked to a users OU", a: ["Admin", "GPO 'Desktop lock'", "OU Users", "PC in OU Computers"], p: "ad/gpo", st: [
    [0, 1, "Set: lock screen after 10 min (Computer Configuration)", "The setting lives under Computer Configuration.", {}],
    [0, 2, "Link GPO to OU 'Users'", "The OU contains only user objects.", { 2: "GPO linked" }],
    [3, 3, "gpupdate /force: nothing", "Computer settings only apply to computer objects in the scope. No computers are in OU Users.", { 3: "Not applied" }, true],
    [3, 3, "gpresult /r /scope computer", "The GPO is not listed under applied computer policies. gpresult /h report.html shows why in detail."],
    [0, 3, "Link GPO to OU 'Computers'", "Linked where the computer objects are (or use loopback processing for the special case of user settings on kiosks).", { 3: "Applied" }],
    [3, 3, "Lock after 10 min works", "After the next refresh or reboot the setting is active."]
  ], c: ["A computer setting GPO is linked to an OU with only users. What happens?", ["It applies to the users' PCs", "It does not apply, because no computer objects are in scope", "It applies after 24 hours"], 1] },

  f_lockout: { t: "When it fails: the account locks every 30 minutes", s: "An old password saved on a phone", a: ["User", "Phone mail app (old password)", "Domain controllers", "Service desk"], p: ["ad/addesk", "iam/iamcases"], st: [
    [0, 3, "I changed my password and now I am locked out again", "The agent unlocks the account. Twenty minutes later it is locked again.", { 0: "Locked" }],
    [1, 2, "Sign-in with old password (every few minutes)", "The phone still has the old password and keeps trying in the background.", { 2: "Bad password count up" }, true],
    [2, 2, "Threshold reached: lock account", "After 5 bad attempts the account locks again.", { 0: "Locked again" }, true],
    [3, 2, "Event 4740 on the PDC emulator", "The lockout event names the caller computer (here an Exchange/ADFS or mobile gateway). Microsoft's LockoutStatus tool shows bad counts per DC."],
    [3, 0, "Update the password on the phone (and mapped drives, saved credentials)", "The user updates the mail app. Credential Manager is checked for old entries too.", { 1: "New password" }],
    [2, 0, "No more lockouts", "The account stays unlocked.", { 0: "OK" }]
  ], c: ["Which event ID on the PDC emulator tells you where a lockout came from?", ["4624", "4740", "1074"], 1] },

  /* ---------- Entra ID and Microsoft 365 ---------- */
  f_cablock: { t: "When it fails: Conditional Access blocks a user", s: "Compliant device required, device is not compliant", a: ["User laptop", "Entra ID", "Intune", "Service desk"], p: ["entra/access", "iam/cond"], st: [
    [0, 1, "Sign-in to Outlook", "Policy 'Require compliant device' applies to all users and Office apps.", {}],
    [1, 2, "Is this device compliant?", "Intune says no: Windows is behind the minimum OS version in the compliance policy.", { 2: "Not compliant" }],
    [1, 0, "Blocked: error 53000", "'You can't get there from here.' The user calls the desk.", { 0: "Blocked" }, true],
    [3, 1, "Sign-in logs: failure 53000, policy 'Require compliant'", "The log shows which CA policy failed and why. The What If tool confirms it."],
    [3, 2, "Device: install updates, then Sync", "The user installs pending updates; in Company Portal: Check status / Sync.", { 2: "Compliant" }],
    [0, 1, "Sign-in", "The device is compliant now; the token is issued.", { 0: "Access", 1: "Granted" }]
  ], c: ["Where do you see which Conditional Access policy blocked a sign-in?", ["Windows Event Viewer", "Entra sign-in logs (Conditional Access tab)", "The Exchange admin centre"], 1] },

  f_syncdup: { t: "When it fails: a new user does not sync to the cloud", s: "Duplicate attribute in Entra Connect", a: ["HR / admin", "Active Directory", "Entra Connect", "Entra ID"], p: ["entra/identity", "iam/hybrid"], st: [
    [0, 1, "New user anna.schmidt created", "Her proxyAddresses get smtp:anna.schmidt@firma.de.", { 1: "Created" }],
    [2, 3, "Export: create user", "Sync runs every 30 minutes.", {}],
    [3, 2, "Error: AttributeValueMustBeUnique", "An old cloud-only test user still owns anna.schmidt@firma.de. The new user is not created.", { 3: "Not created" }, true],
    [0, 0, "No mailbox, no Teams on day one", "The new starter cannot work.", {}, true],
    [0, 3, "Entra Connect Health / sync errors report", "The error names the conflicting attribute and the other object."],
    [0, 3, "Fix the old object, Start-ADSyncSyncCycle -PolicyType Delta", "The old test user's address is removed (or the user deleted). A delta sync runs.", { 3: "Synced" }],
    [3, 0, "Licence and mailbox created", "Anna can sign in.", { 0: "Working" }]
  ], c: ["A new AD user does not appear in Entra ID. Where do you look first?", ["Windows Update", "Entra Connect sync errors (duplicate attributes)", "The user's laptop"], 1] },

  f_nousage: { t: "When it fails: licence cannot be assigned", s: "Usage location is missing", a: ["Admin", "Entra ID user", "Licence service"], p: ["m365/users", "m365/m365lic"], st: [
    [0, 1, "Add user to group 'M365-E3'", "Group-based licensing should give the licence automatically.", {}],
    [2, 1, "Error: usage location not set", "Licences are bound to countries. Without usage location the assignment fails.", { 1: "Licence error" }, true],
    [1, 1, "No mailbox, Teams says 'no licence'", "The user is created but cannot use anything.", {}, true],
    [0, 1, "Entra > Licenses: 'Users with errors'", "The group shows the user in error state with the reason."],
    [0, 1, "Set usage location = DE", "Set it on the user (or through sync). Group licensing retries automatically.", { 1: "DE" }],
    [2, 1, "Licence assigned", "Mailbox and Teams follow within minutes.", { 1: "Licensed" }]
  ], c: ["Group licensing fails for a new user. A common cause is...", ["The user has no phone number", "The usage location is not set", "The user has no manager"], 1] },

  f_spfperm: { t: "When it fails: SPF has too many lookups", s: "SPF permerror, DMARC fails, mail is rejected", a: ["Your mail (M365)", "Receiving server", "Your DNS (SPF record)"], p: ["exchange/exoauth", "exchange/mailflow"], st: [
    [0, 1, "Mail from rechnung@firma.de", "Marketing added a newsletter tool and a CRM to SPF last week.", {}],
    [1, 2, "Check SPF: include, include, include...", "The SPF record now needs 12 DNS lookups. The limit is 10.", { 2: "12 lookups" }],
    [1, 1, "SPF permerror", "The receiver treats SPF as broken. DKIM was never enabled for the CRM, so DMARC also fails.", { 1: "DMARC fail" }, true],
    [1, 0, "550 5.7.509 rejected by DMARC policy", "With p=reject, customers' servers refuse invoices.", { 0: "Bounced" }, true],
    [0, 2, "Check headers / SPF checker", "Authentication-Results shows spf=permerror. An SPF checker counts the lookups."],
    [0, 2, "Remove unused includes, sign with DKIM", "Old includes go; the tools sign with DKIM on the company domain. SPF falls to 7 lookups.", { 2: "7 lookups" }],
    [0, 1, "Mail from rechnung@firma.de", "SPF pass, DKIM pass, DMARC pass.", { 1: "Delivered" }]
  ], c: ["What is the DNS lookup limit for one SPF check?", ["5", "10", "25"], 1] },

  f_outlookprompt: { t: "When it fails: Outlook keeps asking for the password", s: "Stale credentials and a broken token", a: ["User", "Outlook", "Windows Credential Manager", "Entra ID"], p: "exchange/outlook", st: [
    [0, 1, "Password changed this morning", "Outlook still has the old token cached.", {}],
    [1, 3, "Token refresh with old credentials", "The refresh fails. Outlook shows the credential prompt again and again.", { 1: "Prompting" }, true],
    [0, 1, "Types the new password: prompt returns", "An old saved entry in Credential Manager keeps winning.", {}, true],
    [1, 1, "Check Account settings, Work or school accounts", "The agent checks: is the account still connected in Settings > Accounts? Are there old MicrosoftOffice entries in Credential Manager?"],
    [0, 2, "Remove old Office credentials, sign out/in", "Old entries are deleted; Outlook is restarted and the user signs in once with MFA.", { 2: "Cleaned" }],
    [1, 3, "Fresh token", "Modern authentication works; no more prompts.", { 1: "Connected" }]
  ], c: ["Outlook prompts again and again after a password change. What is a good first step?", ["Rebuild the mailbox", "Clear old Office credentials and sign in again", "Disable MFA for the user"], 1] },

  f_odsync: { t: "When it fails: OneDrive stops syncing", s: "Invalid names and paths too long", a: ["User PC", "OneDrive client", "OneDrive / SharePoint"], p: "collab/onedrive", st: [
    [0, 1, "Copy old project folder into OneDrive", "The folder has files like 'Angebot: final?.docx' and very deep folders.", {}],
    [1, 2, "Upload...", "Characters like : ? * are not allowed, and the full path exceeds the 400-character limit.", { 1: "Sync issues" }, true],
    [0, 0, "Red X icons, colleagues do not see the files", "The user thinks everything is in the cloud. It is not.", {}, true],
    [1, 1, "OneDrive icon > View sync problems", "The client lists every file it cannot upload and the reason."],
    [0, 1, "Rename files, shorten folder paths", "The user renames the files; deep folders are flattened.", { 1: "Up to date" }],
    [1, 2, "Upload complete", "Green ticks; the files are online.", { 2: "Stored" }]
  ], c: ["Where does a user see why files do not sync?", ["Task Manager", "OneDrive icon > View sync problems", "Outlook"], 1] },

  /* ---------- Intune, MDM, imaging ---------- */
  f_apnoprof: { t: "When it fails: Autopilot shows the normal home setup", s: "No profile assigned yet", a: ["New laptop", "Autopilot service", "Intune", "Admin"], p: ["intune/enrol", "mdm/winenrol", "imaging/imgauto"], st: [
    [3, 2, "Import hardware hash (CSV)", "The vendor uploaded the hashes. An admin added them yesterday afternoon.", { 2: "Device imported" }],
    [0, 1, "OOBE: who am I?", "The laptop asks the Autopilot service for a profile.", {}],
    [1, 0, "No profile", "The dynamic group (ZTDId rule) has not processed yet, so no profile is assigned.", { 0: "Consumer setup" }, true],
    [0, 0, "Screen asks for personal Microsoft account", "The user cannot continue with the company account and calls the desk.", {}, true],
    [3, 2, "Device in Intune: Profile status 'Not assigned'", "Devices > Windows > Enrollment > Devices shows the profile status. Wait for 'Assigned'."],
    [0, 0, "Shift+F10, shutdown /r /t 0", "After the profile shows 'Assigned', the laptop is restarted at OOBE (or reset).", { 0: "Restarting" }],
    [1, 0, "Profile: company branding, sign-in", "Now the company sign-in screen appears and enrolment continues.", { 0: "Autopilot OK" }]
  ], c: ["A new Autopilot device shows the consumer setup. What do you check?", ["BIOS version", "Whether the Autopilot profile status is 'Assigned'", "The Wi-Fi password"], 1] },

  f_win32det: { t: "When it fails: the app installs but Intune says 'Failed'", s: "A wrong detection rule", a: ["Intune", "Device (IME)", "App installer"], p: ["intune/inwin32", "intune/apps"], st: [
    [0, 1, "Install 7-Zip 24.08 (required)", "The detection rule checks for C:\\Program Files\\7-Zip\\7z.exe version 24.09.", {}],
    [1, 2, "Run install command", "The MSI installs version 24.08 correctly.", { 2: "Installed" }],
    [1, 1, "Detection: file version 24.09? No", "The rule does not match what was installed.", { 1: "Not detected" }, true],
    [1, 0, "Report: 0x87D1041C failed", "Intune reports failure and will try to install again and again.", { 0: "Failed" }, true],
    [1, 1, "IntuneManagementExtension.log", "The log shows: install exit 0, then 'detection rule not matched'."],
    [0, 0, "Fix detection: version >= 24.08", "The admin corrects the rule (or uses the MSI product code).", {}],
    [1, 0, "Detected, report: Installed", "The app status turns to Installed.", { 0: "Installed" }]
  ], c: ["Install exit code 0, but Intune says 'not detected'. What is wrong?", ["The device is offline", "The detection rule does not match the installed app", "The user is not licensed"], 1] },

  f_bitpend: { t: "When it fails: device stays non-compliant after BitLocker", s: "Encryption is pending a restart", a: ["Laptop", "Intune compliance", "User"], p: ["intune/policies", "mdm/config", "mdm/endsec"], st: [
    [1, 0, "Policy: BitLocker required", "The device must report BitLocker on to be compliant.", {}],
    [0, 0, "Encryption waiting", "BitLocker is enabled by policy but waits for a restart (or TPM not ready).", { 0: "Pending" }],
    [0, 1, "Health report: BitLocker off", "The next check-in reports not compliant.", { 1: "Not compliant" }, true],
    [2, 2, "Teams and Outlook blocked by CA", "After the grace period, Conditional Access blocks the user.", { 2: "Blocked" }, true],
    [2, 0, "manage-bde -status", "The desk asks the user to run it: 'Encryption in progress' or 'Fully decrypted', with the reason."],
    [2, 0, "Restart and wait", "After a restart encryption completes; the recovery key is escrowed to Entra ID.", { 0: "Encrypted" }],
    [0, 1, "Sync: BitLocker on", "Compliance turns green, access is back.", { 1: "Compliant", 2: "Access" }]
  ], c: ["Which command shows the BitLocker state on Windows?", ["bcdedit", "manage-bde -status", "ipconfig /all"], 1] },

  f_apns: { t: "When it fails: the Apple push certificate expired", s: "All iPhones stop listening to MDM", a: ["MDM (Intune/Jamf)", "Apple push (APNs)", "iPhones"], p: ["mdm/mobile", "macos/jamf"], st: [
    [0, 1, "Push: check in", "MDM can only wake Apple devices through APNs, signed with a yearly certificate.", {}],
    [1, 0, "Rejected: certificate expired", "Nobody renewed it. The reminder mails went to a former colleague.", { 1: "Expired" }, true],
    [2, 2, "No new apps, no wipe, no policies", "Devices keep working but ignore the MDM. A lost phone cannot be wiped.", { 2: "Unmanaged" }, true],
    [0, 0, "Portal: 'APNs certificate expired'", "The MDM console shows a red warning."],
    [0, 1, "Renew with the SAME Apple ID", "Renew (not create new) at the Apple push portal with the same Managed Apple ID. A new certificate would force every device to re-enrol.", { 1: "Renewed" }],
    [1, 2, "Push: check in", "Devices answer again.", { 2: "Managed" }],
    [0, 0, "Shared mailbox + calendar reminder", "The account is now a shared team mailbox with a reminder 30 days before expiry."]
  ], c: ["What happens if you renew the APNs certificate with a different Apple ID?", ["Nothing", "All Apple devices must enrol again", "Only Macs stop working"], 1] },

  f_wsus: { t: "When it fails: devices never get the feature update", s: "Two policies fight over Windows Update", a: ["Intune", "Old GPO (WSUS)", "Laptop", "Windows Update"], p: ["intune/inupdate", "intune/indesign"], st: [
    [0, 2, "Update ring + feature update: 24H2", "Intune tells the device to use Windows Update for Business.", {}],
    [1, 2, "GPO: use WSUS server wsus01", "An old GPO still points the device to an internal WSUS that no longer approves updates.", { 1: "Still linked" }, true],
    [2, 1, "Ask WSUS for updates", "The device listens to the GPO setting and asks WSUS. Nothing new is approved.", { 2: "Stuck on 23H2" }, true],
    [0, 0, "Report: feature update 'pending' for weeks", "Intune shows devices never reach 24H2."],
    [2, 2, "Registry: HKLM\\...\\WindowsUpdate\\WUServer", "The agent finds the WSUS keys and gpresult shows the old GPO."],
    [1, 1, "Unlink GPO (or block in Co-management)", "The WSUS GPO is removed from those OUs.", { 1: "Removed" }],
    [2, 3, "Scan Windows Update", "The device now gets 24H2 from Windows Update.", { 2: "24H2" }]
  ], c: ["Intune updates do not arrive. What old setting often blocks them?", ["A GPO pointing to WSUS", "A wrong time zone", "Disabled Bluetooth"], 0] },

  f_dismsrc: { t: "When it fails: DISM cannot repair the image", s: "Source files missing", a: ["Admin", "Broken Windows", "Windows Update", "Mounted ISO (same build)"], p: ["imaging/images", "imaging/imgwinpe"], st: [
    [0, 1, "sfc /scannow: cannot fix some files", "System files are corrupt and SFC's store is damaged too.", { 1: "Corrupt" }],
    [0, 1, "DISM /Online /Cleanup-Image /RestoreHealth", "DISM wants clean files from Windows Update.", {}],
    [1, 2, "Download source", "The PC is behind a proxy that blocks Windows Update.", {}, true],
    [1, 0, "Error 0x800f081f: source files not found", "DISM fails.", { 1: "Still corrupt" }, true],
    [0, 3, "/Source:WIM:D:\\sources\\install.wim:1 /LimitAccess", "A matching ISO (same build and edition) is mounted and used as source.", { 3: "Used" }],
    [0, 1, "sfc /scannow again", "Now SFC finishes clean.", { 1: "Repaired" }]
  ], c: ["DISM shows 0x800f081f. What do you give it?", ["More RAM", "A source: install.wim of the same Windows build", "A new product key"], 1] },

  /* ---------- Linux and Azure ---------- */
  f_nginxfail: { t: "When it fails: a service will not start", s: "One typo in a config file", a: ["Admin", "systemd", "nginx", "journal"], p: ["linux/services", "linux/scripting"], st: [
    [0, 2, "Edit /etc/nginx/sites-enabled/app", "A semicolon is missing after a new line.", {}],
    [0, 1, "systemctl restart nginx", "systemd starts nginx.", {}],
    [2, 1, "Exit code 1", "nginx reads the config, finds the error and stops. The website is down.", { 2: "failed" }, true],
    [0, 1, "systemctl status nginx", "Shows 'failed' and the last log lines.", {}],
    [0, 3, "journalctl -u nginx -e", "The log names the file and line: unexpected '}'."],
    [0, 2, "nginx -t, fix, reload", "nginx -t tests the config before applying. Fix the line, test, then systemctl reload nginx.", { 2: "active (running)" }]
  ], c: ["Which command shows the logs of one systemd service?", ["dmesg", "journalctl -u <service>", "cat /etc/passwd"], 1] },

  f_diskfull: { t: "When it fails: the disk is full", s: "Logs fill the root filesystem", a: ["App", "/ filesystem", "Admin"], p: "linux/storage", st: [
    [0, 1, "Write log, write log, write log", "Debug logging was left on after a test.", { 1: "Filling" }],
    [1, 0, "No space left on device", "The app cannot write and crashes. SSH logins get slow too.", { 1: "100 %" }, true],
    [2, 1, "df -h", "Shows / at 100 %. df -i checks inodes too."],
    [2, 1, "du -xh / --max-depth=2 | sort -h", "Finds /var/log/app at 38 GB."],
    [2, 1, "Truncate log, turn debug off, logrotate", "truncate -s 0 the big log (do not delete files a process still holds open), fix the log level, add logrotate.", { 1: "41 %" }],
    [0, 1, "App restarted", "The app writes normally.", { 0: "Running" }]
  ], c: ["Which command shows free space per filesystem?", ["du -sh", "df -h", "free -m"], 1] },

  f_sshlock: { t: "When it fails: locked out by the firewall", s: "ufw enabled before allowing SSH", a: ["Admin (SSH)", "Linux server", "Cloud console"], p: ["linux/net", "linux/hardening"], st: [
    [0, 1, "ufw default deny incoming", "Hardening the server.", {}],
    [0, 1, "ufw enable", "SSH (port 22) was never allowed.", { 1: "Firewall on" }, true],
    [0, 1, "Connection timed out", "The SSH session freezes. No new session works.", { 0: "Locked out" }, true],
    [0, 2, "Open serial / VM console", "The cloud provider's console works without network."],
    [2, 1, "ufw allow OpenSSH, then reload", "SSH is allowed. Next time: allow SSH first, and use a timed rollback.", { 1: "SSH allowed" }],
    [0, 1, "ssh admin@server", "Access is back.", { 0: "Connected" }]
  ], c: ["What must you allow before ufw enable on a remote server?", ["HTTP", "SSH", "ICMP"], 1] },

  f_peering: { t: "When it fails: VNet peering is not transitive", s: "Spoke A cannot reach spoke B", a: ["VM in spoke A", "Hub VNet", "VM in spoke B"], p: ["azure/vnet", "cloud/azure"], st: [
    [0, 1, "Peered A to hub", "A and hub are peered.", {}],
    [1, 2, "Peered hub to B", "Hub and B are peered.", {}],
    [0, 2, "Ping 10.2.0.4", "Azure peering is not transitive. A does not know a route to B through the hub.", { 2: "No reply" }, true],
    [0, 0, "Effective routes: no 10.2.0.0/16", "The NIC's effective routes show no path to spoke B."],
    [1, 1, "Firewall/NVA in hub + UDRs", "Fix: route through a firewall in the hub with user-defined routes, allow gateway transit, or peer A and B directly.", { 1: "Routing" }],
    [0, 2, "Ping 10.2.0.4", "Traffic goes A, hub firewall, B.", { 2: "Reply" }]
  ], c: ["A peers with Hub, Hub peers with B. Can A reach B by default?", ["Yes", "No, peering is not transitive", "Only on weekends"], 1] },

  f_nsgrdp: { t: "When it fails: RDP to an Azure VM times out", s: "An NSG rule with a higher priority denies it", a: ["Admin PC", "NSG", "VM"], p: ["azure/compute", "azure/monitor"], st: [
    [0, 1, "TCP 3389", "Rule 200 allows RDP from the office IP. Rule 100 'Deny-All-In' was added by a colleague.", {}],
    [1, 1, "Priority 100 matches first: deny", "Lower number wins.", { 1: "Denied" }, true],
    [0, 0, "Connection timeout", "No error message, just a timeout.", {}, true],
    [0, 1, "Network Watcher: IP flow verify", "The tool says 'Access denied by rule Deny-All-In'."],
    [0, 1, "Fix priorities (or use Bastion)", "The deny rule moves to 4000. Better: no public RDP, use Azure Bastion.", { 1: "Allowed" }],
    [0, 2, "RDP works", "", { 2: "Connected" }]
  ], c: ["In an NSG, which rule wins?", ["The highest priority number", "The lowest priority number", "The newest rule"], 1] },

  /* ---------- Mac, IAM, ITSM ---------- */
  f_fvnokey: { t: "When it fails: FileVault and no recovery key", s: "The key was never escrowed", a: ["User", "Mac", "MDM", "Service desk"], p: ["macos/filevault", "macos/users"], st: [
    [1, 1, "FileVault turned on by user", "The user enabled it by hand before the Mac was in MDM. The key was shown once and not saved.", { 1: "Encrypted" }],
    [0, 3, "Forgot password after holiday", "The user cannot log in.", {}],
    [3, 2, "Get personal recovery key", "MDM has no key for this Mac.", { 2: "No key" }, true],
    [3, 1, "No admin with Secure Token, no iCloud recovery", "There is no other way in. The data is encrypted for good.", { 1: "Locked" }, true],
    [3, 1, "Erase and reinstall", "The Mac is wiped. Data in OneDrive/Drive is safe, local files are gone.", { 1: "Wiped" }],
    [2, 1, "Policy: enable FileVault via MDM, escrow key", "Lesson: FileVault is turned on by MDM with key escrow, so the desk can always find the key.", { 2: "Key escrowed" }]
  ], c: ["How do you make sure a FileVault key can be recovered?", ["Write it on a sticky note", "Enable FileVault via MDM with key escrow", "Turn FileVault off"], 1] },

  f_leaverlive: { t: "When it fails: a leaver still has access", s: "Account disabled, sessions still alive", a: ["HR", "Admin", "Entra ID / AD", "Former employee's phone"], p: ["iam/lifecycle", "workplace/journey"], st: [
    [0, 1, "Last day: Friday 16:00", "The ticket arrives.", {}],
    [1, 2, "Disable account in AD", "Sync to Entra runs within 30 min.", { 2: "Disabled" }],
    [3, 2, "Mail app still syncing at 18:00", "Refresh tokens on the phone are still valid. The person reads mail over the weekend.", { 3: "Still in" }, true],
    [1, 1, "Audit: sign-ins after disable", "Sign-in logs show successful token refreshes."],
    [1, 2, "Revoke sessions + wipe company data", "Revoke-MgUserSignInSession (or 'Revoke sessions' in the portal), reset the password, selective wipe of the work profile.", { 3: "Cut off" }],
    [1, 1, "Leaver checklist updated", "Disable, revoke sessions, remove from groups and MFA, convert mailbox, collect device.", {}]
  ], c: ["The account is disabled but the phone still gets mail. What was missing?", ["A new licence", "Revoking the sessions / refresh tokens", "A DNS change"], 1] },

  f_slabreach: { t: "When it fails: an SLA breach in the wrong queue", s: "A P2 waits where nobody looks", a: ["User", "Service desk", "Wrong queue", "Network team"], p: ["itsm/anatomy", "itsm/writing"], st: [
    [0, 1, "Branch office: no network, 12 people", "Ticket logged.", {}],
    [1, 2, "Assigned to 'Hardware'", "Wrong team chosen in a hurry. Priority left at default P3.", { 2: "Waiting" }, true],
    [2, 2, "4 hours untouched", "The P2 response target was 30 minutes.", { 2: "SLA breached" }, true],
    [0, 1, "Escalation call", "The angry manager calls."],
    [1, 3, "Re-prioritise P2, assign Network", "Impact 'many users' and urgency 'cannot work' means P2. Correct team.", { 3: "Working" }],
    [3, 0, "Fixed: router power supply", "Resolved; a review adds a rule: 'site down' goes to Network automatically.", { 0: "Online" }]
  ], c: ["What causes most SLA breaches at the service desk?", ["Too many tickets on Mondays", "Wrong priority or wrong assignment group", "Long passwords"], 1] },

  f_failchange: { t: "When it fails: a change without a rollback plan", s: "Firmware update breaks the firewall cluster", a: ["Change owner", "CAB", "Firewall cluster", "Users"], p: "itsm/processes", st: [
    [0, 1, "Change: firmware update Saturday", "The rollback section says 'not needed'.", {}],
    [1, 0, "Approved", "Nobody asks how to go back.", {}, true],
    [0, 2, "Update node 1 and 2 at once", "Both nodes reboot into a version with a VPN bug.", { 2: "VPN down" }, true],
    [3, 3, "Monday: no VPN for 200 people", "A major incident is opened.", { 3: "No VPN" }, true],
    [0, 2, "Boot previous partition", "The old image was still on the device. After 3 hours the cluster is back.", { 2: "Old version" }],
    [1, 1, "Post-implementation review", "New rule: no approval without a tested rollback and one node at a time."]
  ], c: ["What must every normal change include before approval?", ["A press release", "A tested rollback plan", "The CEO's signature"], 1] },

  /* ---------- Workplace tools (market gaps: Okta, meeting rooms, asset management) ---------- */
  f_oktacert: { t: "When it fails: SSO breaks after a certificate change", s: "Okta signs with a new certificate the app does not trust yet", a: ["User", "Okta", "SaaS app (SP)", "Admin"], p: "workplace/okta", st: [
    [3, 1, "Generate New Certificate, Activate", "Okta reminded the admin that the app's SAML signing certificate expires soon. The admin creates a new one on the app's Sign On tab and activates it at 10:00, but does not upload it to the app first.", { 1: "Signs with new cert" }, true],
    [0, 1, "Click the app tile", "Okta checks the assignment as usual and builds a SAML response.", { 0: "Signed in to Okta" }],
    [1, 2, "SAML response (new signature)", "The browser posts the signed response to the app. The app still holds only the old certificate, so the signature check fails.", { 2: "Signature invalid" }, true],
    [2, 0, "Error: SSO failed", "Every user of this app gets an error page. Okta itself works, so tickets say 'only the HR tool is broken'.", { 0: "Locked out of app" }, true],
    [3, 3, "Compare: what changed at 10:00?", "Okta's System Log shows the SSO events as normal, so the break is on the app side. The admin's own change log points at the new certificate."],
    [3, 2, "Upload new certificate to the app", "The admin downloads the new certificate (or metadata) from the Sign On tab and uploads it in the app's SSO settings. Next time: update the app first, then activate, in a maintenance window if the app holds only one certificate.", { 2: "Trusts new cert" }],
    [0, 2, "Click the app tile again", "The signature now matches. Users sign in.", { 0: "Working", 2: "SSO OK" }]
  ], c: ["You activated a new SAML signing certificate in Okta and nobody can sign in to the app. What was missed?", ["The users need new passwords", "The app (service provider) was not given the new certificate before activation", "Okta Verify must be reinstalled"], 1] },

  f_roompwd: { t: "When it fails: the meeting room signs itself out", s: "The room's resource account password expired", a: ["Room console", "Entra ID", "Teams admin", "Meeting organiser"], p: "workplace/rooms", st: [
    [0, 1, "Sign in as room-3og@...", "The Teams Rooms device signs in with its resource account. The tenant's password policy lets passwords expire, and nobody excluded room accounts.", { 1: "Password expired" }, true],
    [1, 0, "Sign-in interrupted: password expired", "The device cannot change a password by itself. The console shows a sign-in error and the room calendar disappears.", { 0: "Signed out" }, true],
    [3, 0, "Meeting in 5 minutes: no join button", "The organiser calls the service desk: 'the room is broken'.", { 3: "Waiting" }, true],
    [2, 1, "Check sign-in logs for the room account", "Entra ID sign-in logs show the interrupted sign-ins with the expired password. On the device, Event Viewer (Microsoft Entra ID, Operational) shows event 1098 with AADSTS50055."],
    [2, 1, "Reset password, then never-expire", "The admin resets the password and runs Update-MgUser -UserId room-3og@... -PasswordPolicies DisablePasswordExpiration. Microsoft requires 'password never expires' for shared Teams devices; if policy forbids it, make an exception for these accounts.", { 1: "No expiry" }],
    [2, 0, "Enter new password in Settings", "Someone signs in to the device's admin Settings on site and enters the new password. The room signs in again.", { 0: "Signed in" }],
    [3, 0, "Join", "The meeting starts. The fix is added to the room runbook, so the next room account is created correctly.", { 3: "In meeting" }]
  ], c: ["A Teams Room shows a sign-in error and the logs say the password expired. What stops it from happening again?", ["Restart the room every Monday", "Reset the password and set the resource account so its password never expires", "Give the room account MFA with an authenticator app"], 1] },

  f_assetghost: { t: "When it fails: the laptop that was never checked in", s: "Returned at reception, still 'deployed' to a leaver", a: ["Leaver", "Reception", "Snipe-IT", "IT"], p: "workplace/assets", st: [
    [0, 1, "Hands back laptop LT-0412 on the last day", "Reception puts it in a cupboard. Nobody opens a ticket and nobody checks it in.", { 1: "Laptop in cupboard" }, true],
    [2, 2, "LT-0412: Deployed to leaver", "Snipe-IT still shows the laptop checked out to a person who no longer works here. The record says one thing, the real world another.", { 2: "Wrong record" }, true],
    [3, 2, "New hire Monday: any laptop Ready to Deploy?", "IT searches for a free laptop, finds none in the system and orders a new one. Money and a week are lost.", { 3: "Order placed" }, true],
    [3, 2, "Quarterly audit: scan every tag", "During the audit IT scans the cupboard. LT-0412 turns up, still listed as deployed. The audit is what shows the gap."],
    [3, 2, "Check in LT-0412, status Pending", "IT checks it in (status Pending until it is wiped and tested), wipes it with the MDM, tests it, then sets it to Ready to Deploy.", { 2: "Record correct" }],
    [3, 3, "Offboarding ticket gets a return task", "New rule: the offboarding ticket has a task 'device returned and checked in in Snipe-IT', and devices go back only to IT, not to reception.", { 3: "Process fixed" }]
  ], c: ["Snipe-IT says a laptop belongs to someone who left months ago, but it is in a cupboard. What fixes the process, not only the record?", ["Buy more laptops", "Make device return and check-in a task in the offboarding ticket and audit regularly", "Delete the asset record"], 1] },

  /* ---------- Added 2026-12-11: documentation, mail proof, Intune scripts ---------- */
  f_kbstale: { t: "When it fails: the knowledge article that sends users the wrong way", s: "An outdated VPN article creates tickets instead of stopping them", a: ["Users", "Self-service portal", "Service desk", "Article owner"], p: "itsm/knowledge", st: [
    [3, 1, "VPN client replaced last month", "The network team moved everyone to a new VPN client. Nobody linked the change to the knowledge article 'Connect to VPN from home', so it still shows the old client and old server name.", { 1: "Article outdated" }, true],
    [0, 1, "Search: 'VPN from home'", "Users find the article, follow it step by step and install the old client again. It cannot connect.", { 0: "Still offline" }, true],
    [0, 2, "Tickets: 'VPN broken'", "Twelve VPN tickets arrive in two days. Each agent fixes it by phone, but nobody touches the article, so the next user follows it again.", { 2: "Ticket wave" }, true],
    [2, 2, "Report: tickets linked to the article", "The team lead checks which article the closed tickets were linked to. All twelve point to the same one. The data shows the article causes the tickets."],
    [2, 1, "Flag article: 'Outdated, steps 2 to 4 wrong'", "Following KCS, the agent who finds the error flags it at once with the exact problem, instead of only telling a colleague.", { 1: "Flagged" }],
    [3, 1, "Update, review, republish", "The owner rewrites the steps for the new client, adds a screenshot of the new sign-in, sets a review date and republishes. The old version is kept in the history.", { 1: "Current", 3: "Review in 6 months" }],
    [3, 3, "Change template: 'Which articles does this affect?'", "Every change record now asks which knowledge articles must be updated before it closes. That stops the next stale article at the source.", { 3: "Process fixed" }],
    [0, 1, "Search again", "Users follow the new steps and connect without calling.", { 0: "Connected", 2: "Tickets drop" }]
  ], c: ["Many tickets are linked to one knowledge article and the article has old steps. What fixes it for good?", ["Hide the article from the portal forever", "Flag and update the article, and make changes name the articles they affect", "Tell users to always call the desk"], 1] },

  f_tracedeliv: { t: "When it fails: 'the customer never got my mail'", s: "Message trace says Delivered, so the search moves to the other side", a: ["Sender", "Exchange Online", "Customer mail server", "Admin"], p: "exchange/exotrace", st: [
    [0, 1, "Send offer to einkauf@kunde.example", "A sales colleague sends an offer with a PDF. Two days later the customer says it never arrived.", { 0: "Sent" }],
    [0, 3, "Ticket: 'Exchange loses my mails'", "The first guess is that Microsoft lost the mail. Guessing wastes time; the trace gives proof.", { 3: "Ticket open" }, true],
    [3, 1, "Get-MessageTraceV2 -SenderAddress ... -RecipientAddress ...", "The admin runs a trace for the sender, recipient and the last few days. One query can cover up to 10 days, and the data goes back 90 days.", { 3: "1 result" }],
    [1, 3, "Status: Delivered", "For a mail to an outside address, Delivered means Exchange Online handed it to the customer's mail server. After that, Microsoft no longer controls it.", { 1: "Handed over" }],
    [3, 1, "| Get-MessageTraceDetailV2", "Piping the result into the detail cmdlet shows each event with time stamps, including the send to the outside server. This is the proof for the customer.", { 3: "Proof ready" }],
    [2, 2, "Customer IT checks its own filter", "With the time stamp and Message ID from the trace, the customer's IT finds the mail in their quarantine: their filter blocked the PDF.", { 2: "Found in quarantine" }, true],
    [2, 0, "Released, sender allowed", "The customer releases the mail and adds an allow rule. The ticket is closed with the trace result attached.", { 0: "Offer received", 2: "Released" }]
  ], c: ["Message trace shows an outgoing mail as Delivered, but the customer cannot find it. What is the next step?", ["Send it again ten times", "Give the customer the time stamp and Message ID so their IT can check junk, quarantine and filters", "Open a ticket with Microsoft"], 1] },

  f_rem32: { t: "When it fails: the remediation that looks in the wrong registry", s: "A script runs in 32-bit PowerShell and never sees the 64-bit key", a: ["Admin", "Intune", "Laptop (IME)", "Registry"], p: "intune/introuble", st: [
    [0, 1, "New remediation: check HKLM:\\SOFTWARE\\Contoso\\Agent", "The detection script reads a 64-bit registry key and exits with 1 when the value is wrong. 'Run script in 64-bit PowerShell' is left at No.", { 1: "Assigned" }],
    [1, 2, "Run detection", "The Intune Management Extension starts the script in the 32-bit PowerShell host, because that is what No means.", { 2: "32-bit host" }, true],
    [2, 3, "Read HKLM:\\SOFTWARE\\Contoso\\Agent", "On 64-bit Windows a 32-bit process is redirected to HKLM\\SOFTWARE\\WOW6432Node. The key is not there, so the script sees nothing.", { 3: "Redirected" }, true],
    [2, 1, "Detection result wrong on every device", "The report looks strange: the script finds the 'problem' everywhere, remediation runs and changes nothing, and the next detection finds it again.", { 1: "Recurred, all devices" }, true],
    [0, 2, "Read HealthScripts.log", "On one laptop the admin opens C:\\ProgramData\\Microsoft\\IntuneManagementExtension\\Logs\\HealthScripts.log and sees the script run and its output. Running the same script by hand in 64-bit PowerShell gives a different answer."],
    [0, 1, "Set 'Run script in 64-bit PowerShell' to Yes", "The admin changes the setting (or opens the key inside the script with the .NET option RegistryView.Registry64) and tests on one device first.", { 1: "64-bit host" }],
    [2, 3, "Run detection again", "Now the script reads the real 64-bit key. Only the devices that really have the wrong value are fixed.", { 2: "Correct result", 3: "Real key read" }]
  ], c: ["A remediation reads HKLM:\\SOFTWARE\\... but finds nothing on 64-bit Windows. What is the likely cause?", ["The device is not licensed for Intune", "The script runs in the 32-bit PowerShell host and is redirected to WOW6432Node", "The detection script must exit with 0"], 1] }
});
