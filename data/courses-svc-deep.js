/* IP services depth road, part 1 (backlog: Depth programme, item "CCNA routing, services, security, automation").
   2026-12-06 (second run): marks the two original "ccna-services" modules as Foundation and adds 1 Foundation
   module (one laptop gets online: DHCP, DNS and NAT in one walk) and 3 Professional modules (NAT and PAT in depth,
   DHCP in depth, NTP, syslog and SNMP in depth).
   Still open for ccna-services: QoS in depth, a services casebook, 2 Senior modules, a capstone lab and 10
   interview questions; then ccna-security and ccna-auto.
   Facts checked 6 Dec 2026 on cisco.com:
   - NAT timeouts: "ip nat translation timeout" default 86400 s, udp-timeout 300 s, dns-timeout 60 s (Catalyst 9400
     IOS XE 17.18 command reference, IOS XE SD-WAN NAT command reference). The IOS XE 16.12 NAT guide prints 7440 s
     for dns-timeout, which looks like a copy of the TCP line; the content names 60 s and says releases can differ.
   - NAT terms inside local / inside global / outside local / outside global (Cisco tech note 4606, IOS XE 16 NAT
     guide). NAT order of operation: inside to outside, routing happens before translation; outside to inside,
     translation happens before routing (Cisco tech note 6209).
   - DHCP server on IOS XE: default lease 1 day, ping check with 2 packets before an address is offered
     ("ip dhcp ping packets 0" turns it off), conflict logging on by default (IOS XE DHCP configuration guides
     3S, 16.11, 17.1 ASR 920). The ping timeout value was not clear across releases, so the content names none.
   - Syslog: "logging trap" sends levels 0 to 6 (informational) by default once "logging host" is set; buffered
     logging size and level differ by platform (IOS XE logging command reference, Catalyst 9500 17.1 guide).
   - NTP: "ntp master" is off by default; when enabled without a number it claims stratum 8, range 1 to 15
     (Cisco IOS Basic System Management command reference, N through T).
   - SNMPv3: "snmp-server group <name> v3 priv", "snmp-server user ... v3 auth sha ... priv aes 128 ...";
     the IOS XE 17 SNMP guide also lists SHA-2 auth (with AES only); a Cisco Community post says SHA-2 arrives in
     17.10. Users are not shown in "show running-config"; use "show snmp user".
   Progress keys use the module id, so the order can change safely. */
(function () {
  const c = (window.COURSES || []).find((x) => x.id === "ccna-services");
  if (!c) return;
  c.hours = 12;
  c.short = "How a client really gets online, NAT and PAT in depth, DHCP with relays, options and conflicts, and the management trio NTP, syslog and SNMPv3, with real output and troubleshooting.";

  const lvl = { nat: "Foundation", mgmt: "Foundation" };
  c.modules.forEach((m) => { if (lvl[m.id] && !m.level) m.level = lvl[m.id]; });

  const add = [

  { id: "svc-walk", title: "One laptop gets online: DHCP, DNS and NAT in one walk", level: "Foundation", blocks: [
    ["part", "1", "Big picture"],
    ["one", "When a colleague opens the laptop in the morning and a web page appears, at least three network services have worked together: DHCP gave the laptop an address, DNS turned a name into an IP, and NAT on the edge router let a private address talk to the internet. When \"the internet is broken\", one of these three is usually the reason. Knowing the order lets you find which one in two minutes."],
    ["h", "The morning in eight steps"],
    ["steps", ["The laptop connects to the access port or Wi-Fi. It has no IP address yet, so it sends a DHCP Discover as a broadcast",
      "The DHCP server (or the router acting as relay) answers with an Offer; the laptop sends a Request; the server confirms with an Ack. Now the laptop has IP, mask, default gateway, DNS server and a lease time",
      "The user types intranet.firma.local and later www.example.com. The laptop asks its DNS server (UDP 53) for the IP addresses",
      "For the internal name, the internal DNS server answers itself. For the public name, it asks other DNS servers on the internet (or a forwarder) and returns the answer",
      "The laptop sees that the web server is not in its own subnet and sends the packet to the default gateway (ARP for the gateway MAC first)",
      "The edge router routes the packet towards the internet and, on the way out, PAT replaces the private source 192.168.10.23:52011 with its public address and a free port",
      "The web server answers to the public address and port. The router finds the entry in its translation table and sends the reply back to 192.168.10.23:52011",
      "The page loads. In the background, NTP keeps all clocks correct, syslog collects messages and SNMP lets the monitoring system graph the links"]],
    ["eg", "Think of a hotel. DHCP is the reception desk that gives you a room number for your stay. DNS is the phone book at reception. NAT is the hotel switchboard: all guests call out through one hotel number, and the switchboard remembers which room asked so the call back reaches the right room."],
    ["part", "2", "Go deeper"],
    ["h", "Which service broke? Read the symptom"],
    ["parts", [["IP 169.254.x.x on Windows", "DHCP failed. The client gave itself an APIPA address. Look at the switch port, VLAN, relay and the DHCP pool"],
      ["Ping 8.8.8.8 works, names do not", "DNS. Check which DNS server the client got (ipconfig /all) and test it with nslookup"],
      ["Internal sites work, internet does not", "Often NAT or the edge: the default route, the ACL in the NAT rule or the ISP line"],
      ["Everything works except one site with a certificate error", "Check the clock. Wrong time breaks TLS. NTP is a quiet dependency"],
      ["Works for some users, not for new ones", "DHCP pool is full, or the PAT pool ran out of ports"]]],
    ["h", "The client-side commands for each step"],
    ["cmd", "C:\\> ipconfig /all\n   DHCP Enabled. . . . . . . . . . . : Yes\n   IPv4 Address. . . . . . . . . . . : 192.168.10.23(Preferred)\n   Subnet Mask . . . . . . . . . . . : 255.255.255.0\n   Lease Obtained. . . . . . . . . . : 06.12.2026 08:02:11\n   Lease Expires . . . . . . . . . . : 07.12.2026 08:02:11\n   Default Gateway . . . . . . . . . : 192.168.10.1\n   DHCP Server . . . . . . . . . . . : 10.0.0.5\n   DNS Servers . . . . . . . . . . . : 10.0.0.10", "Shortened. DHCP server 10.0.0.5 is in another subnet, so a relay (ip helper-address) is in the path. Lease of one day"],
    ["cmd", "C:\\> nslookup www.example.com\nServer:  dc01.firma.local\nAddress:  10.0.0.10\n\nNon-authoritative answer:\nName:    www.example.com\nAddresses:  2606:2800:21f:cb07:6820:80da:af6b:8b2c\n          93.184.215.14", "\"Non-authoritative\" only means the answer came from a cache or forwarder, not from the zone owner. It is normal. The exact addresses you see can differ"],
    ["cmd", "PS> Test-NetConnection www.example.com -Port 443\nComputerName     : www.example.com\nRemoteAddress    : 93.184.215.14\nRemotePort       : 443\nInterfaceAlias   : Ethernet\nSourceAddress    : 192.168.10.23\nTcpTestSucceeded : True", "DNS, routing, NAT and the firewall all worked for port 443. One command tests the whole chain"],
    ["tip", "Work in this order: address (DHCP), gateway (ping it), outside by IP (ping 9.9.9.9 or similar), names (nslookup), the application port (Test-NetConnection). Stop at the first step that fails. This is faster than guessing."],
    ["h", "Where these services live in a real company"],
    ["parts", [["Small office", "One router or firewall does DHCP, DNS forwarding and NAT for everything"], ["Company with Active Directory", "Windows DHCP and AD DNS on servers; switches and routers only relay DHCP; the firewall does NAT"], ["Larger network", "DHCP and DNS on a central IPAM or appliance pair, NAT on redundant firewalls, NTP from internal servers that follow public or GPS sources"]]],
    ["warn", "In an Active Directory network, clients must use the internal DNS servers only. Adding a public DNS server as \"backup\" on clients causes random sign-in and Group Policy problems, because the public server does not know firma.local."],
    ["part", "3", "Practice"],
    ["steps", ["Packet Tracer: router with a DHCP pool, a DNS server and PAT to a fake internet server. Watch DHCP, DNS and the translation in simulation mode",
      "On a Windows PC run ipconfig /release and ipconfig /renew and read the new lease times",
      "Set a wrong DNS server by hand and see which tests from the tip still work",
      "Explain the eight steps out loud in two minutes, then once in German (\"Der Laptop bekommt per DHCP eine Adresse ...\")"]],
    ["done", ["I can tell which of DHCP, DNS or NAT broke from the symptom", "I test in a fixed order", "I know why clients in AD use only internal DNS"]],
    ["sum", ["DHCP gives the address, DNS the name, NAT the way out", "169.254 means DHCP failed", "Ping by IP works but names do not: DNS", "Test in order and stop at the first failure"]]
  ], quiz: [
    ["A Windows PC shows 169.254.33.7. Which service failed?", ["DHCP", "DNS", "NAT", "NTP"], 0],
    ["Ping to a public IP works, but no web page opens by name. First suspect?", ["DNS", "DHCP", "The default gateway", "The switch port"], 0],
    ["In ipconfig /all the DHCP server is in another subnet. What does that tell you?", ["A DHCP relay forwards the requests", "The client uses APIPA", "DNS is broken", "NAT is active on the client"], 0],
    ["Why should AD clients not get a public DNS server as second entry?", ["The public server cannot resolve internal AD names, so sign-in and policies fail at random", "It is slower", "It breaks DHCP", "It changes the NAT table"], 0]
  ]},

  { id: "nat-deep", title: "NAT and PAT in depth: tables, order of operation and port forwarding", level: "Professional", blocks: [
    ["part", "1", "Big picture"],
    ["one", "NAT rewrites IP addresses (and with PAT, also ports) as packets cross the router, and remembers each rewrite in a translation table so the replies can be rewritten back. Almost every NAT problem is one of four things: the wrong interfaces are marked inside and outside, the ACL in the NAT rule does not match the traffic, the table is full or stale, or something else (routing, an ACL, the far side) breaks the return path."],
    ["h", "The four address names"],
    ["parts", [["Inside local", "The real address of the inside host, usually private: 192.168.10.23"], ["Inside global", "How that inside host looks from outside: the public address 203.0.113.10"], ["Outside local", "How an outside host looks from inside. Usually the same as outside global"], ["Outside global", "The real address of the outside host: 198.51.100.80"]]],
    ["eg", "\"Local\" means as seen from the inside, \"global\" means as seen from the outside. The words \"inside\" and \"outside\" tell you whose address it is."],
    ["part", "2", "Go deeper"],
    ["h", "Reading the translation table"],
    ["cmd", "R1# show ip nat translations\nPro  Inside global        Inside local          Outside local        Outside global\ntcp  203.0.113.10:1024   192.168.10.23:52011   198.51.100.80:443    198.51.100.80:443\nudp  203.0.113.10:1025   192.168.10.31:61822   198.51.100.53:53     198.51.100.53:53\ntcp  203.0.113.10:443    192.168.20.5:443      ---                  ---\n---  203.0.113.20        192.168.20.6          ---                  ---", "Line 1 and 2: PAT entries, many hosts share 203.0.113.10 by port. Line 3: static port forward for a web server. Line 4: a static one-to-one NAT"],
    ["cmd", "R1# show ip nat statistics\nTotal active translations: 4 (2 static, 2 dynamic; 3 extended)\nOutside interfaces:\n  GigabitEthernet0/1\nInside interfaces:\n  GigabitEthernet0/0, GigabitEthernet0/2\nHits: 158233  Misses: 4127\nExpired translations: 3980", "Shortened. Check the interface lists first: a missing ip nat inside on a new VLAN interface is a very common mistake"],
    ["h", "The configuration that every office router has"],
    ["cmd", "ip access-list standard NAT-INSIDE\n permit 192.168.10.0 0.0.0.255\n permit 192.168.20.0 0.0.0.255\n!\ninterface GigabitEthernet0/0\n ip nat inside\ninterface GigabitEthernet0/2\n ip nat inside\ninterface GigabitEthernet0/1\n ip address 203.0.113.10 255.255.255.248\n ip nat outside\n!\nip nat inside source list NAT-INSIDE interface GigabitEthernet0/1 overload\n!\n! web server reachable from the internet on 443\nip nat inside source static tcp 192.168.20.5 443 interface GigabitEthernet0/1 443", "PAT for two inside networks and one port forward. If you add a third VLAN, it needs both ip nat inside and a line in the ACL"],
    ["h", "Order of operation: why your ACL sees different addresses"],
    ["p", "Cisco documents a fixed order. From inside to outside, the router routes the packet first and translates it after. From outside to inside, the router translates first and routes after. This explains two classic surprises. An inbound ACL on the outside interface is checked before translation, so it must match the public (inside global) address, not the private one. And for traffic from inside, the router must already have a route out (normally the default route) before NAT happens; no route means no translation at all."],
    ["h", "Timeouts and the full table"],
    ["parts", [["Dynamic translations in general", "86400 s (24 hours) by default"], ["UDP", "300 s (5 minutes)"], ["DNS", "60 s"], ["TCP", "Entries end when the session closes, or after the TCP timeout"]]],
    ["p", "These defaults are from current IOS XE command references. One older IOS XE 16.12 guide prints a different DNS value, so check the reference for your exact release if it matters. In practice: a PAT address has about 64,000 ports per protocol in theory and fewer in real life. Hundreds of users with chatty apps, or one infected PC opening thousands of connections, can use them up. Symptoms: new connections fail at random while old ones keep working."],
    ["cmd", "R1# show ip nat translations | count tcp\nNumber of lines which match regexp = 31877\nR1# show ip nat translations | include 192.168.10.77\ntcp  203.0.113.10:5812   192.168.10.77:40112   198.51.100.9:445     198.51.100.9:445\ntcp  203.0.113.10:5813   192.168.10.77:40113   198.51.100.9:445     198.51.100.9:445", "One client with thousands of entries to port 445 on the internet: a sign of malware scanning, not normal use. Isolate the PC, then look at the table again"],
    ["h", "Changing NAT safely"],
    ["warn", "Changing or removing NAT rules while translations exist can be refused or can cut active sessions. Plan the change in a maintenance window, then clear only what you need: clear ip nat translation * clears all dynamic entries and every user reconnects. Static entries stay."],
    ["h", "The hairpin problem"],
    ["p", "Users inside open the public name of the company web server, DNS gives them the public address 203.0.113.10, and it fails, while it works from home. The router would have to send the packet out and back in on the same side (NAT hairpinning). On many routers this does not work without extra configuration. The clean fix is split DNS: the internal DNS server answers the internal address for that name."],
    ["h", "Debugging, carefully"],
    ["cmd", "R1# debug ip nat 10\nNAT: s=192.168.10.23->203.0.113.10, d=198.51.100.80 [4412]\nNAT*: s=198.51.100.80, d=203.0.113.10->192.168.10.23 [0]", "Limit the debug with an ACL (here ACL 10 for one host). Unlimited NAT debug on a busy router can make it hang. Stop with undebug all"],
    ["part", "3", "Practice"],
    ["steps", ["Lab: two inside VLANs, PAT out one interface, one static port forward. Read show ip nat translations while two PCs browse",
      "Add a third VLAN but forget ip nat inside. Find the fault from show ip nat statistics",
      "Put an inbound ACL on the outside interface that permits only 443 to the private address of the server. See it fail, then fix it with the public address",
      "Generate many connections from one host (a small script) and find it in the table with include",
      "Write the four address names on paper for one translation line, with an explanation in German"]],
    ["done", ["I can name all four addresses in a translation line", "I know routing comes before NAT for inside-to-outside traffic", "I limit NAT debugs to one host"]],
    ["sum", ["Inside and outside marks plus a matching ACL", "Outside ACLs see public addresses", "UDP 300 s, DNS 60 s, general 24 h", "Hairpin: fix with split DNS"]]
  ], quiz: [
    ["In a PAT line, 192.168.10.23:52011 is the...", ["Inside local address and port", "Inside global address", "Outside local address", "Outside global address"], 0],
    ["A new VLAN 30 cannot reach the internet; other VLANs can. show ip nat statistics does not list its interface. Fix?", ["Add ip nat inside on the VLAN 30 interface and add the subnet to the NAT ACL", "Add ip nat outside on VLAN 30", "Clear the NAT table", "Increase the UDP timeout"], 0],
    ["An inbound ACL on the outside interface must match which address for a port-forwarded server?", ["The public inside global address", "The private inside local address", "The outside local address", "Any address works"], 0],
    ["Default timeout for UDP translations on current IOS XE?", ["300 seconds", "60 seconds", "86400 seconds", "3600 seconds"], 0]
  ]},

  { id: "dhcp-deep", title: "DHCP in depth: DORA, relays, options and conflicts", level: "Professional", blocks: [
    ["part", "1", "Big picture"],
    ["one", "DHCP looks simple: a client asks, a server answers. In a real network the question usually crosses a relay, the server has to pick the right pool from dozens, the answer carries options that phones and access points depend on, and leases, conflicts and full pools decide who gets online on Monday morning."],
    ["h", "DORA and what each message carries"],
    ["parts", [["Discover", "Client broadcast from 0.0.0.0 to 255.255.255.255, UDP 68 to 67. Contains the client MAC"], ["Offer", "Server proposes an address and options"], ["Request", "Client broadcasts which offer it takes (so other servers can withdraw theirs)"], ["Ack", "Server confirms. The lease starts. A Nak means \"no, start again\""]]],
    ["p", "Later the client renews: at 50 percent of the lease time (T1) it asks the same server directly; if that fails, at 87.5 percent (T2) it asks any server by broadcast. If the lease runs out, the client must stop using the address. So a DHCP server that is down for one hour is often not noticed at all; one that is down for a whole lease period is."],
    ["part", "2", "Go deeper"],
    ["h", "How a relay works"],
    ["p", "Broadcasts do not cross routers. The interface in the client VLAN has ip helper-address. It receives the Discover, writes its own interface address into the giaddr field and sends the packet as unicast to the server. The server uses giaddr to choose the pool: the pool whose network contains giaddr. The answer goes back to the relay, which passes it to the client."],
    ["cmd", "interface Vlan20\n ip address 192.168.20.1 255.255.255.0\n ip helper-address 10.0.0.5\n ip helper-address 10.0.0.6", "Two helpers for two DHCP servers (for example Windows DHCP failover). The relay sends to both"],
    ["warn", "ip helper-address forwards more than DHCP by default: several UDP services such as TFTP, DNS and NetBIOS are included. Usually harmless, but know it when you read a firewall log."],
    ["h", "A router as DHCP server"],
    ["cmd", "ip dhcp excluded-address 192.168.20.1 192.168.20.20\n!\nip dhcp pool VLAN20\n network 192.168.20.0 255.255.255.0\n default-router 192.168.20.1\n dns-server 10.0.0.10 10.0.0.11\n domain-name firma.local\n lease 0 8\n option 150 ip 10.0.0.30", "Lease of 0 days and 8 hours. Without a lease line the default is one day. Option 150 gives Cisco IP phones their TFTP server"],
    ["h", "Options you will meet"],
    ["parts", [["3 Router", "Default gateway"], ["6 DNS servers", "Wrong here means \"internet broken\" tickets"], ["15 Domain name", "DNS suffix"], ["43 Vendor specific", "Access points find their controller, often as hex"], ["66 / 67", "Boot server and boot file for PXE"], ["150", "TFTP server for Cisco IP phones"], ["82 Relay agent information", "Added by switches with DHCP snooping; see the switching casebook"]]],
    ["h", "Reading the server state"],
    ["cmd", "R1# show ip dhcp pool VLAN20\nPool VLAN20 :\n Utilization mark (high/low)    : 100 / 0\n Subnet size (first/next)       : 0 / 0\n Total addresses                : 254\n Leased addresses               : 234\n Excluded addresses             : 20\n Pending event                  : none", "Shortened. 254 total, 20 excluded, 234 leased: the pool is full. New devices get nothing and fall back to 169.254"],
    ["cmd", "R1# show ip dhcp binding\nIP address       Client-ID/Hardware address    Lease expiration          Type\n192.168.20.21    0100.5056.a1b2.c3             Dec 06 2026 04:11 PM      Automatic\n192.168.20.22    0100.1c42.9e10.77             Dec 06 2026 04:15 PM      Automatic", "Shortened. The client ID starts with 01 (Ethernet) followed by the MAC"],
    ["h", "Conflicts"],
    ["p", "Before an IOS XE DHCP server offers an address, it pings it (two packets by default). If something answers, the address is in use by a device with a static IP. The server marks it as a conflict, logs it and does not offer it again until you clear it. Conflict logging is on by default."],
    ["cmd", "R1# show ip dhcp conflict\nIP address        Detection method   Detection time\n192.168.20.35     Ping               Dec 06 2026 08:14 AM\nR1# clear ip dhcp conflict 192.168.20.35", "Find the device with the static address first (ARP table, switch MAC table), fix it, then clear the conflict"],
    ["h", "Typical DHCP problems and the first check"],
    ["parts", [["All clients in one VLAN get 169.254", "Helper missing on the new SVI, or the server has no scope for that subnet"], ["Some clients get wrong addresses", "A rogue DHCP server (home router plugged in). DHCP snooping stops this"], ["Phones boot but do not register", "Option 150 or the voice VLAN is wrong"], ["Monday morning, new laptops fail", "Pool is full. Shorter leases for guest and Wi-Fi networks, bigger subnet, or clean up"], ["Clients after a server move fail at renew", "Old server address still in a helper or firewall rule"]]],
    ["tip", "German tickets: \"bekommt keine IP\" (gets no IP), \"APIPA-Adresse\", \"der Bereich ist voll\" (the scope is full). In Windows DHCP the pool is called a Bereich (scope) and a lease is a Lease or Leihdauer."],
    ["part", "3", "Practice"],
    ["steps", ["Lab: two VLANs, a router-on-a-stick, DHCP on a server behind another interface, ip helper-address on both subinterfaces",
      "Capture the DHCP exchange in Packet Tracer or Wireshark and find giaddr in the relayed Discover",
      "Make the pool tiny (5 addresses), connect 6 PCs and read show ip dhcp pool",
      "Give one PC a static address inside the pool and watch the conflict appear",
      "Add a second, rogue DHCP server and see which clients get which answer"]],
    ["done", ["I can explain giaddr and pool selection", "I know the options for phones, APs and PXE", "I can find and clear a conflict properly"]],
    ["sum", ["DORA, renew at 50 and 87.5 percent", "Relay writes giaddr; server picks the pool from it", "Default lease one day; ping check before offer", "Full pool and missing helper are the top causes"]]
  ], quiz: [
    ["How does the DHCP server choose the right pool for a relayed request?", ["From the giaddr the relay wrote into the packet", "From the client MAC", "From the source port", "It always uses the first pool"], 0],
    ["At what point does a client first try to renew its lease directly with its server?", ["At 50 percent of the lease time", "At 87.5 percent", "When the lease has expired", "Every hour"], 0],
    ["show ip dhcp pool shows total 254, excluded 20, leased 234. What happens to a new laptop?", ["It gets no lease and falls back to 169.254", "It gets an excluded address", "It takes an address from another VLAN", "It uses NAT"], 0],
    ["Which DHCP option gives Cisco IP phones their TFTP server?", ["150", "3", "6", "66"], 0]
  ]},

  { id: "mgmt-deep", title: "NTP, syslog and SNMP in depth: time, logs and monitoring you can trust", level: "Professional", blocks: [
    ["part", "1", "Big picture"],
    ["one", "These three services do not move user traffic, so they are easy to forget. But without correct time, logs from different devices cannot be compared, certificates and Kerberos fail, and an incident report becomes guesswork. Without central logs, the evidence disappears when a switch reboots. Without SNMP monitoring, you hear about a full link from users, not from a graph."],
    ["parts", [["NTP", "UDP 123. Time from a hierarchy of servers; stratum = distance from the reference clock"], ["Syslog", "UDP 514 by default. Messages with a severity from 0 (emergency) to 7 (debug)"], ["SNMP", "Polling on UDP 161, traps and informs to the manager on UDP 162. Use version 3"]]],
    ["part", "2", "Go deeper"],
    ["h", "NTP: stratum and what synced really means"],
    ["p", "A GPS or atomic clock is stratum 0. A server connected to it is stratum 1, a device that syncs from that server is stratum 2, and so on. A device only accepts time from a source with a lower stratum. In a company, two or three internal servers (often the domain controllers or core switches) sync from outside sources, and everything else syncs from them."],
    ["cmd", "clock timezone CET 1 0\nclock summer-time CEST recurring last Sun Mar 2:00 last Sun Oct 3:00\nntp server 10.0.0.1 prefer\nntp server 10.0.0.2\nntp source Loopback0\nservice timestamps log datetime msec localtime show-timezone", "German time zone with summer time, two internal NTP servers, and log timestamps with milliseconds and time zone"],
    ["cmd", "SW1# show ntp associations\n  address         ref clock       st   when   poll reach  delay  offset   disp\n*~10.0.0.1        192.53.103.108   2     41     64   377  0.712   -0.214  1.012\n+~10.0.0.2        192.53.103.104   2     12     64   377  0.803    0.330  1.120\n * sys.peer, # selected, + candidate, - outlyer, x falseticker, ~ configured", "* marks the server the switch uses. reach 377 (octal) means the last 8 polls all succeeded"],
    ["cmd", "SW1# show ntp status\nClock is synchronized, stratum 3, reference is 10.0.0.1", "Shortened. \"Clock is unsynchronized\" means it has not accepted any source yet. Give it some minutes after a change"],
    ["warn", "ntp master makes a device claim to be a time source (stratum 8 if you give no number). It is useful in an isolated lab. In production it can make a device with a wrong clock serve wrong time to others. Use real upstream servers."],
    ["p", "For more trust, use NTP authentication (ntp authenticate, ntp authentication-key, ntp trusted-key) so devices accept time only from servers that know the key."],
    ["h", "Syslog: getting the right messages to the right place"],
    ["cmd", "logging buffered 64000 informational\nlogging host 10.0.0.20\nlogging trap informational\nlogging source-interface Loopback0\nno logging console", "Local buffer plus central server. logging trap informational is the default level for the server (0 to 6). Buffer size and default level differ by platform, so set them yourself"],
    ["cmd", "*Dec  6 08:14:22.531 CET: %LINK-3-UPDOWN: Interface GigabitEthernet1/0/24, changed state to down\n*Dec  6 08:14:23.532 CET: %LINEPROTO-5-UPDOWN: Line protocol on Interface GigabitEthernet1/0/24, changed state to down", "Read it as FACILITY-SEVERITY-MNEMONIC. LINK-3 is an error, LINEPROTO-5 a notification. The leading * means the clock is not synced: fix NTP first"],
    ["tip", "no logging console matters on busy devices: printing many messages to the slow console port can load the CPU. Keep the buffer and the server, and use terminal monitor in an SSH session when you want to watch live."],
    ["h", "SNMP: why version 3"],
    ["p", "SNMP v1 and v2c send a community string in clear text, and anyone who knows it can read (or with a write community, change) the device. SNMPv3 adds users with authentication and encryption. The security level noAuthNoPriv, authNoPriv or authPriv is set per group; use authPriv. A view limits which parts of the MIB a group can read."],
    ["cmd", "ip access-list standard SNMP-MGMT\n permit 10.0.0.25\nsnmp-server view MON-VIEW iso included\nsnmp-server group MON-RO v3 priv read MON-VIEW access SNMP-MGMT\nsnmp-server user zabbix MON-RO v3 auth sha <auth-password> priv aes 128 <priv-password>\nsnmp-server host 10.0.0.25 version 3 priv zabbix\nsnmp-server enable traps", "Read-only v3 group for one monitoring server, with traps. Newer IOS XE 17 releases also offer SHA-2 authentication; check what your release and your monitoring tool support"],
    ["warn", "The snmp-server user line does not appear in show running-config. Check with show snmp user. And remove old v2c communities (no snmp-server community public) after the v3 migration, or you kept the weak door open."],
    ["h", "What to monitor first"],
    ["parts", [["Interface up/down and errors", "ifOperStatus, input errors, CRC: a dying cable shows here first"], ["Bandwidth on uplinks", "ifHCInOctets and ifHCOutOctets (64-bit counters) for graphs"], ["CPU and memory", "Spikes point to loops, debugs or attacks"], ["Device reachable and uptime", "A small uptime means it rebooted; find out why"]]],
    ["part", "3", "Practice"],
    ["steps", ["Lab: one router as NTP source for the lab only (ntp master 3), two switches as clients; read show ntp associations until you see *",
      "Set the time zone and timestamps, shut a port and read the log line in the buffer with show logging",
      "Run a syslog server on a Linux or Windows VM, point a switch at it and watch the messages arrive",
      "Configure an SNMPv3 user and poll the switch with snmpwalk -v3 -l authPriv from Linux",
      "Remove a v2c community and prove with snmpwalk -v2c that it no longer answers"]],
    ["done", ["I can read show ntp associations", "I can read a syslog line and its severity", "I configure SNMP v3 with authPriv and an ACL"]],
    ["sum", ["Time first: logs and certificates depend on it", "Severity 0 to 7; trap default informational", "SNMPv3 authPriv, an ACL, no old communities", "show snmp user, not show run"]]
  ], quiz: [
    ["In show ntp associations, which mark shows the server the device is synced to?", ["*", "+", "#", "x"], 0],
    ["A log line starts with %LINK-3-UPDOWN. What is 3?", ["The severity: error", "The interface number", "The facility", "The number of events"], 0],
    ["Which SNMPv3 security level gives authentication and encryption?", ["authPriv", "noAuthNoPriv", "authNoPriv", "v2c"], 0],
    ["You configured an SNMPv3 user but do not see it in show running-config. Why?", ["SNMPv3 users are not shown there; use show snmp user", "The command failed", "It needs write memory first", "v3 users are stored in the NTP config"], 0]
  ]}

  ];
  add.forEach((m) => { if (c.modules.some((x) => x.id === m.id)) return; if (m.id === "svc-walk") c.modules.unshift(m); else c.modules.push(m); });

  c.res = (c.res || []).concat([
    ["Cisco: Use Local and Global NAT Terms", "https://www.cisco.com/c/en/us/support/docs/ip/network-address-translation-nat/4606-8.html"],
    ["Cisco: Understand the NAT Order of Operation", "https://www.cisco.com/c/en/us/support/docs/ip/network-address-translation-nat/6209-5.html"],
    ["Cisco: IP Addressing Services Commands, IOS XE 17.18 (Catalyst 9400)", "https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9400/software/release/17-18/command_reference/b_1718_9400_cr/ip_addressing__services_commands.html"],
    ["Cisco: Configuring the Cisco IOS XE DHCP Server", "https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/ipaddr_dhcp/configuration/xe-3s/dhcp-xe-3s-book/config-dhcp-server-xe.html"],
    ["Cisco: SNMP Configuration Guide, IOS XE 17", "https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/snmp/configuration/xe-17-x/snmp-xe-17-book.pdf"],
    ["Cisco: Basic System Management Command Reference (ntp master)", "https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/bsm/command/bsm-cr-book/bsm-cr-n1.html"]
  ]);
})();
