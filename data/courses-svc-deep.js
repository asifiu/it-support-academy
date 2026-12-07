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

/* IP services depth road, part 2 (2026-12-07): QoS in depth (Professional) and a services casebook
   (Professional). Still open for ccna-services: 2 Senior modules, a capstone lab and 10 interview questions;
   then ccna-security and ccna-auto.
   Facts checked 7 Dec 2026:
   - cisco.com, Catalyst 9000 QoS white paper (c11-742388): DSCP is trusted by default on incoming packets and
     markings stay unchanged unless a policy changes them. The Catalyst 9500X guide says DSCP for routed and CoS
     for bridged packets; the 16.12 Catalyst 9300 guide says trust falls back to CoS for pure Layer 2 packets.
     The content says the details depend on platform and release.
   - cisco.com, Catalyst 9300 17.9 QoS guide: eight egress queues per port, two of them can be priority queues
     (priority level 1 is served before level 2); shaping or policing a priority queue limits it to that rate.
   - cisco.com, IOS XE LLQ with priority percentage guide: a "priority" class without an explicit police is
     policed to its rate only when the interface or parent is congested (conditional policing).
   - cisco.com, Enterprise QoS SRND and Business Ready Branch guide: voice targets one-way delay 150 ms or less
     (ITU G.114), jitter 30 ms, loss 1 percent. An older Cisco IP SLA paper names 120 ms; stated in the content.
   - learn.microsoft.com, "Implement QoS in Microsoft Teams": audio 50000-50019 DSCP 46 (EF), video 50020-50039
     DSCP 34 (AF41), sharing 50040-50059 DSCP 18 (AF21), signalling 50070-50089 UDP DSCP 40 (CS5, not
     configurable); the Teams admin center setting "Insert QoS markers" is Off by default; Mac and mobile clients
     use fixed markings.
   - learn.microsoft.com: Kerberos needs clocks less than 5 minutes apart (Event 142 article). "Virtualizing domain
     controllers with Hyper-V" says to uncheck Time Synchronization; the Event 142 article quotes the Hyper-V team
     preferring to keep it on with a reliable host source. The content names both views.
   - DSCP values EF 46, AFxy = 8x + 2y, CSn = 8n are defined in IETF RFC 2474, 2597 and 3246. */
(function () {
  const c = (window.COURSES || []).find((x) => x.id === "ccna-services");
  if (!c) return;
  c.hours = 16;
  c.short = "How a client really gets online, NAT and PAT in depth, DHCP with relays, options and conflicts, NTP, syslog and SNMPv3, QoS for voice and Teams, and a casebook of six real service incidents.";

  const add = [

  { id: "qos-deep", title: "QoS in depth: marking, queues, policing and shaping", level: "Professional", blocks: [
    ["part", "1", "Big picture"],
    ["one", "QoS does not make a link faster. It decides who waits and who is dropped when a link is full. If a link is never full, QoS does nothing. If it is full for even a few milliseconds, a voice packet stuck behind a large file copy arrives too late, and the caller hears a robot voice. QoS is the queue manager at a busy checkout: it opens a fast lane for the few customers who cannot wait."],
    ["h", "The four jobs of QoS"],
    ["parts", [["Classify and mark", "Recognise the traffic (by ACL, port, application or an existing marking) and write a DSCP value into the IP header, as close to the source as possible"],
      ["Queue", "On every outgoing interface, put packets into different queues; a priority queue for voice, guaranteed shares for business data, and the rest in class-default"],
      ["Police", "Measure a class against a rate and drop or re-mark what is above it. Hard, no delay, but drops"],
      ["Shape", "Hold packets back in a buffer so the output never goes above a rate. Smooth, adds delay, fewer drops. Needed when the provider sells you 100 Mbit/s on a 1 Gbit/s port"]]],
    ["eg", "Policing is the bouncer who sends people home when the club is full. Shaping is the queue outside the door: everyone gets in, just later."],
    ["h", "What voice needs"],
    ["p", "Cisco's QoS design guides use these targets for voice: one-way delay 150 ms or less (based on ITU-T G.114), jitter 30 ms or less, and loss 1 percent or less. An older Cisco IP SLA paper names 120 ms as the delay limit, so treat 150 ms as the outer edge, not a goal. Bandwidth is rarely the problem: one call needs well under 100 kbit/s. The problem is waiting time in queues."],
    ["part", "2", "Go deeper"],
    ["h", "DSCP: the number that travels with the packet"],
    ["p", "The IP header has a 6-bit DSCP field, so values 0 to 63. Switches also know CoS, 3 bits inside an 802.1Q tag, but CoS is lost at every router because the tag is removed. DSCP stays in the IP header end to end, unless a device or a provider rewrites it. The common values are standards from the IETF, not Cisco inventions."],
    ["parts", [["EF = 46", "Expedited Forwarding: voice media. Goes into the priority queue"],
      ["AF41 = 34", "Video and interactive meetings"],
      ["AF21 = 18", "Transactional data, for example screen sharing or ERP"],
      ["CS3 = 24 / CS5 = 40", "Call signalling (Cisco phones often use CS3, Microsoft Teams uses CS5 for its signalling)"],
      ["CS6 = 48", "Network control: routing protocols such as OSPF hellos"],
      ["0 = default", "Best effort: everything without a special mark"]]],
    ["tip", "AF values follow a formula: AFxy = 8x + 2y. AF41 = 32 + 2 = 34. AF21 = 16 + 2 = 18. The y is drop preference: AF43 is dropped before AF41 inside the same class."],
    ["h", "Trust boundary: who may set the mark?"],
    ["p", "If every PC could mark its own traffic EF, a user would mark a game download as voice and steal the priority queue. So you decide where marks are believed: the trust boundary. Common designs trust an IP phone (and re-mark the PC behind it), or trust only known applications and ports, and set everything else to 0 at the access port."],
    ["p", "On Catalyst 9000 switches, Cisco's QoS white paper says DSCP is trusted by default and markings pass unchanged unless a policy changes them. That is different from the old Catalyst 2960/3750 world, where QoS was off or untrusted until you configured it. Some guides add details (CoS for pure Layer 2 frames, routed vs bridged on the 9500X), so check the guide for your platform and release."],
    ["warn", "Default trust on Catalyst 9000 means a PC that marks EF gets EF treatment on every switch hop. If you want a trust boundary, you must build it with an ingress policy that re-marks."],
    ["h", "Marking Teams traffic at the source"],
    ["p", "Microsoft recommends fixed source port ranges per media type and a DSCP value for each. In the Teams admin center the setting 'Insert Quality of Service (QoS) markers for real-time media traffic' is Off by default. On Windows the DSCP mark is set by Group Policy, Intune (NetworkQoSPolicy CSP) or PowerShell; Mac and mobile clients use fixed markings that you cannot change."],
    ["cmd", "PS> New-NetQosPolicy -Name \"Teams Audio\" -AppPathNameMatchCondition \"ms-teams.exe\" `\n      -IPProtocolMatchCondition Both -IPSrcPortStartMatchCondition 50000 `\n      -IPSrcPortEndMatchCondition 50019 -DSCPAction 46 -NetworkProfile All\n\n# Microsoft's recommended ranges:\n# Audio      50000-50019  DSCP 46 (EF)\n# Video      50020-50039  DSCP 34 (AF41)\n# Sharing    50040-50059  DSCP 18 (AF21)\n# Signalling 50070-50089  DSCP 40 (CS5), UDP, not configurable", "Marks audio from the new Teams client. Prove it with Wireshark: ip.dsfield.dscp == 46"],
    ["h", "MQC: three building blocks for every policy"],
    ["p", "Cisco routers and switches use the Modular QoS CLI. A class-map says 'which packets', a policy-map says 'what to do with each class', and service-policy attaches the policy to an interface in one direction."],
    ["cmd", "class-map match-any VOICE\n match dscp ef\nclass-map match-any VIDEO\n match dscp af41\nclass-map match-any SIGNAL\n match dscp cs3 cs5\n!\npolicy-map WAN-QUEUE\n class VOICE\n  priority percent 20\n class VIDEO\n  bandwidth remaining percent 30\n class SIGNAL\n  bandwidth remaining percent 5\n class class-default\n  bandwidth remaining percent 65\n  fair-queue\n!\ninterface GigabitEthernet0/0/1\n service-policy output WAN-QUEUE", "Voice gets the low-latency priority queue; the rest share what remains"],
    ["h", "LLQ: the priority queue and its limit"],
    ["p", "Low Latency Queueing (the priority command) means: send this queue first, always. To stop voice from starving everything else, Cisco's IOS XE guides describe the priority class as policed to its configured rate only when the interface is congested (conditional policing). Without congestion it can use more. Most designs keep all priority traffic under about one third of the link, so data still flows."],
    ["p", "On Catalyst 9000 switches each port has eight egress queues and two of them can be priority queues (priority level 1 is served before level 2). Cisco's guide says that a priority queue with an explicit police or shape is limited to that rate whatever the other queues do. Many teams add an explicit police to the switch priority queue so a mis-marked PC cannot fill it."],
    ["h", "Shaping a sub-rate WAN: the hierarchical policy"],
    ["p", "Classic trap: the provider sells 100 Mbit/s, but the router port runs at 1 Gbit/s. The router never sees congestion on its own port, so its queues are always empty and LLQ never acts. The real queue builds up in the provider's box, where your marks are ignored. The fix is a parent policy that shapes to the contract rate and a child policy that does the queuing inside it."],
    ["cmd", "policy-map WAN-SHAPE-100M\n class class-default\n  shape average 95000000\n  service-policy WAN-QUEUE\n!\ninterface GigabitEthernet0/0/1\n service-policy output WAN-SHAPE-100M", "Shape slightly under the contract (here 95 percent) so the queue stays on your router, where you control it"],
    ["h", "Read the counters"],
    ["cmd", "R1# show policy-map interface GigabitEthernet0/0/1 output\n Service-policy output: WAN-SHAPE-100M\n  Class-map: class-default (match-any)\n   queue limit 416 packets\n   (queue depth/total drops/no-buffer drops) 0/1532/0\n   shape (average) cir 95000000, bc 380000, be 380000\n   Service-policy : WAN-QUEUE\n    Class-map: VOICE (match-any)\n      1843021 packets, 394406494 bytes\n      Priority: 20% (19000 kbps), burst bytes 475000, b/w exceed drops: 0\n    Class-map: class-default (match-any)\n      (total drops) 1532", "Read packets per class (is the marking arriving?) and drops per class (who suffers?). Values here are an example"],
    ["parts", [["Voice class shows 0 packets", "The marking is not arriving. Check the source policy, the trust boundary and any device in between that re-marks to 0"],
      ["Drops in VOICE", "Priority rate too small for the number of calls, or something else is marked EF"],
      ["Drops in class-default only", "Normal during busy hours. That is QoS working: bulk traffic waits, voice does not"],
      ["Counters never move", "The policy is on the wrong interface or the wrong direction, or a sub-rate link has no shaper"]]],
    ["warn", "Many internet providers set DSCP to 0 at their edge. QoS across the public internet is best effort; you control your LAN, your WAN edge queue and an MPLS or SD-WAN service that honours marks by contract."],
    ["part", "3", "Practice"],
    ["steps", ["On a Windows PC, create the Teams audio QoS policy with New-NetQosPolicy and confirm with Get-NetQosPolicy",
      "Capture a call in Wireshark and filter ip.dsfield.dscp == 46. No match? Check the Teams admin center setting and gpupdate /force",
      "In CML or on a lab router, build the WAN-QUEUE policy, attach it outbound and read show policy-map interface",
      "Add the WAN-SHAPE parent at 10 Mbit/s, then start a large iperf3 transfer and a ping marked EF; compare the ping times with and without the shaper",
      "Write one paragraph in German for a ticket: 'Sprachqualität schlecht, Ursache Warteschlange am WAN-Router, Lösung Shaping und Priorisierung'"]],
    ["done", ["I can name EF, AF41, AF21, CS5 and their numbers", "I can explain trust boundary and the Catalyst 9000 default", "I built LLQ inside a shaper and read the counters", "I proved a Teams mark in Wireshark"]],
    ["sum", ["QoS manages waiting, not speed", "Voice: 150 ms, 30 ms jitter, 1 percent loss", "Mark near the source, decide the trust boundary", "LLQ for voice, limit it, rest in class-default", "Sub-rate WAN: shape parent, queue child", "show policy-map interface tells the truth"]]
  ], quiz: [
    ["What is the DSCP value for EF (voice media)?", ["46", "34", "18", "24"], 0],
    ["Your provider sells 100 Mbit/s on a 1 Gbit/s port. Why does LLQ alone not help?", ["Your port never congests, so the queue builds in the provider's device; you need a shaper at the contract rate", "LLQ only works on switches", "LLQ needs CoS, not DSCP", "The provider removes the priority command"], 0],
    ["What is the difference between policing and shaping?", ["Policing drops or re-marks above the rate; shaping buffers and delays to stay under it", "Shaping drops, policing buffers", "Both only mark packets", "Policing works on input only, shaping on input only"], 0],
    ["By Cisco's QoS white paper, what do Catalyst 9000 switches do with incoming DSCP by default?", ["Trust it and pass it unchanged unless a policy changes it", "Set everything to 0", "Drop marked packets", "Convert all DSCP to CoS 5"], 0],
    ["AF41 equals which DSCP value, using AFxy = 8x + 2y?", ["34", "41", "36", "26"], 0],
    ["In show policy-map interface, the VOICE class shows 0 packets during a call. First thing to check?", ["Whether the DSCP mark arrives at all (source policy, Teams setting, re-marking on the way)", "The OSPF cost", "The DHCP lease time", "The NTP stratum"], 0],
    ["Which Teams setting must be on before Windows clients mark media, according to Microsoft?", ["Insert Quality of Service (QoS) markers for real-time media traffic", "Allow cloud recording", "Meeting chat", "Anonymous join"], 0]
  ]},

  { id: "svccases", title: "Services casebook: six real incidents with DHCP, DNS, NAT, NTP, syslog and QoS", level: "Professional", blocks: [
    ["part", "1", "Big picture"],
    ["one", "Service incidents are sneaky: the links are up, the routing table looks fine, and yet users cannot work. Each case shows what people saw, what you check, the real cause, the fix and the lesson. Stop at 'Your move', decide what you would check, then read on."],
    ["p", "Five commands solve most of these cases: ipconfig /all on the client, show ip dhcp binding and show ip dhcp conflict, show ip nat translations and statistics, show ntp associations, and show policy-map interface. The sixth tool is a packet capture."],
    ["part", "2", "Go deeper"],
    ["h", "Case 1: the new VLAN gets 169.254 addresses"],
    ["p", "Symptom: a new office floor with VLAN 40 goes live on Monday. Every laptop gets 169.254.x.x. The other floors are fine. Your move? On the Layer 3 switch: show run interface vlan 40, then on the DHCP server check the scope. The SVI has no ip helper-address, because the change plan copied the VLAN but forgot the relay line. Without it, the DHCP Discover broadcast never leaves VLAN 40. A second check found the next mistake: the scope on the Windows DHCP server was created, but not activated. Fix: add ip helper-address with the DHCP server address on interface vlan 40, activate the scope, and test with ipconfig /renew. Lesson: a new VLAN has a checklist (SVI, helper, scope, options 3 and 6, firewall rule for UDP 67/68 to the server) and someone tests one real client before go-live."],
    ["cmd", "interface Vlan40\n ip address 10.10.40.1 255.255.255.0\n ip helper-address 10.10.1.10", "The relay turns the broadcast into a unicast to the server and adds giaddr so the server picks the right scope"],
    ["h", "Case 2: random users get 'IP address conflict' after a weekend"],
    ["p", "Symptom: on Monday morning, a few users see a Windows warning about an IP address conflict and lose the network. Your move? show ip dhcp conflict on the router that runs DHCP for that VLAN, and the ARP table. Over the weekend a colleague set up three new network printers with static addresses from the middle of the DHCP pool. The router's ping check finds some of these and marks them as conflicts, but a printer that was off during the check is not found, the address is leased, and when the printer comes back two devices share one IP. Fix: move printers to DHCP reservations or to an excluded range, add ip dhcp excluded-address for the static part, clear the conflicts. Lesson: static devices live outside the pool, always, and the IP plan in the documentation says where."],
    ["cmd", "R1# show ip dhcp conflict\nIP address        Detection method   Detection time\n10.10.20.57       Ping               Dec 07 2026 08:12 AM\n10.10.20.61       Gratuitous ARP     Dec 07 2026 08:40 AM\nR1(config)# ip dhcp excluded-address 10.10.20.1 10.10.20.99\nR1# clear ip dhcp conflict *", "Output shape varies by release; the detection method tells you who found the conflict"],
    ["h", "Case 3: internet slow and some sites fail at peak time"],
    ["p", "Symptom: every day around 10:00 and 14:00, some websites do not load, new Teams calls fail to connect, and users say 'the internet is down', while ping to 8.8.8.8 still works. Your move? show ip nat statistics and show ip nat translations | count. The office of 400 people sits behind one public address with PAT. Each user has dozens of open sessions (browsers, Teams, OneDrive, updates), so tens of thousands of translations exist and new ones fail for some destinations. Long timeouts make it worse: idle entries stay in the table. Fix: add a small pool of public addresses with overload, shorten the idle timeouts carefully, and check whether the router platform has a translation limit. Lesson: PAT has about 64,000 ports per public address and protocol in theory, fewer in practice. Monitor the number of translations like you monitor CPU."],
    ["cmd", "ip nat pool PAT-POOL 203.0.113.10 203.0.113.13 netmask 255.255.255.248\nip nat inside source list NAT-INSIDE pool PAT-POOL overload", "Four public addresses with overload instead of one"],
    ["h", "Case 4: the domain cannot be joined, Kerberos fails, certificates show errors"],
    ["p", "Symptom: after a power cut in the server room, users report that they cannot log on with 'The time difference between the client and server is too big', and some web tools show certificate errors. Your move? On the core switch: show ntp associations. No line has a star. The core used an internal NTP server that rebooted and lost its source, and the switch clock reset to a default after the power cut because it has no battery-backed clock. Domain controllers took time from the hypervisor host, which also drifted. Kerberos allows only a small time difference (5 minutes by default in AD), so logons fail. Fix: give the core and the PDC emulator domain controller several reliable outside NTP sources, let the other domain controllers follow the domain hierarchy, and stop domain controllers from mixing two time sources. Microsoft's page on virtualising domain controllers with Hyper-V says to turn off the Time Synchronization integration service; an older Microsoft troubleshooting article quotes the Hyper-V team, who prefer to keep it on and give the host a reliable source. Both agree on the point that matters: the PDC emulator needs one accurate outside source, and a DC must not take time from two providers. Lesson: time is a dependency of authentication, logs and TLS; monitor NTP sync like a service."],
    ["cmd", "Core# show ntp associations\n  address         ref clock       st   when   poll reach  delay  offset   disp\n ~10.10.1.5       .INIT.          16      -     64     0  0.000   0.000 15937.\n * sys.peer, # selected, + candidate, - outlyer, x falseticker, ~ configured", "Stratum 16 and reach 0: the source is not usable. No star means no sync"],
    ["h", "Case 5: the security team asks for the logs of last night, and they are not there"],
    ["p", "Symptom: after a suspicious login on a switch, the security team asks for the syslog messages of the night. The syslog server has nothing from that switch for three weeks. Your move? show logging on the switch: the logging host line points to the old syslog server's IP, which was moved during a server migration. The switch also logged only to a small buffer, which had already wrapped. Fix: point all devices to the new server (better a DNS name or two servers), set the source interface to a loopback or management interface so the firewall rule matches, and add a monitoring check 'no messages from device X for 24 hours'. Lesson: logging that nobody checks is as good as no logging. Test it after every server migration with a harmless event, for example shut and no shut on an unused test port."],
    ["cmd", "logging host 10.10.5.20\nlogging host 10.20.5.20\nlogging source-interface Loopback0\nlogging trap informational\nservice timestamps log datetime msec localtime show-timezone", "Two receivers, one known source address, readable time stamps"],
    ["h", "Case 6: Teams calls sound like robots only during backups"],
    ["p", "Symptom: from 18:00, when the backup to the cloud starts, calls from the branch office crackle and drop words. During the day calls are fine. Your move? Wireshark on a branch laptop during a call: DSCP 46 is present. show policy-map interface on the WAN router: the VOICE class has packets, but no drops, and class-default has no drops either. The router queue never fills, because the 1 Gbit/s port is faster than the 200 Mbit/s contract, so the provider's device drops packets at random, voice included. Fix: put a parent shaper at about 95 percent of the contract rate around the existing queuing policy, and limit the backup to a fixed share. Lesson: a QoS policy without a shaper on a sub-rate link is decoration."],
    ["parts", [["Before", "Router counters: no drops anywhere. Users: bad calls. The real queue was in the provider's box"],
      ["After", "Router counters: drops in class-default during the backup, 0 drops in VOICE. Users: clean calls"]]],
    ["h", "Patterns across all six"],
    ["parts", [["Forgotten dependencies", "Cases 1, 4 and 5: relays, time sources and log targets are set once and forgotten until something moves"],
      ["Shared limits", "Cases 2 and 3: an address pool and a port pool are both finite; plan, exclude and monitor them"],
      ["Where the queue really is", "Case 6: QoS works only where congestion happens, so make congestion happen on your device"],
      ["Change discipline", "All six: a checklist per change, one real test after it, and monitoring that would have caught it"]]],
    ["part", "3", "Practice"],
    ["steps", ["Rebuild case 1 in Packet Tracer: two VLANs, a router as DHCP server, remove the helper on one SVI and read the client result",
      "Rebuild case 2: a static address inside the pool, read show ip dhcp conflict, then fix it with excluded-address",
      "Write a one-page new-VLAN checklist from case 1 and keep it in your notes",
      "For case 4, write the German ticket text in three sentences: Zeitabweichung, NTP-Quelle, Anmeldung mit Kerberos",
      "For case 6, draw the path from laptop to cloud and mark where the queue was before and after the fix"]],
    ["done", ["Case 1 rebuilt and fixed", "Case 2 rebuilt with excluded-address", "New-VLAN checklist written", "I can name the four patterns"]],
    ["sum", ["169.254 on a new VLAN: helper and scope", "Static devices outside the pool", "PAT ports run out: more addresses, monitor translations", "No NTP star: logons and TLS break", "Logging nobody tests does not exist", "Sub-rate WAN needs a shaper"]]
  ], quiz: [
    ["All clients in a new VLAN get 169.254.x.x, other VLANs work. Most likely cause?", ["Missing ip helper-address on the new SVI or an inactive scope", "Wrong NTP server", "PAT port exhaustion", "A QoS policy on the WAN"], 0],
    ["Why should printers with static IPs never be inside the DHCP pool?", ["The server can lease the same address to another device and cause a conflict", "Printers cannot use DHCP", "It makes NAT slower", "Syslog stops working"], 0],
    ["400 users share one public IP with PAT and some new sessions fail at peak time. Good fix?", ["Use a small pool of public addresses with overload and monitor the translation count", "Turn off NAT", "Increase the DHCP lease time", "Use a static NAT for every user"], 0],
    ["show ntp associations shows stratum 16, reach 0 and no star. What does it mean?", ["The device is not synchronised to any usable time source", "The device is the master clock", "Everything is fine", "NTP is using SNMP"], 0],
    ["Calls are bad only during backups, but the WAN router shows no drops. Port 1 Gbit/s, contract 200 Mbit/s. Fix?", ["A parent shaper just under 200 Mbit/s with the queuing policy inside it", "A larger DHCP pool", "A second syslog server", "Remove the priority queue"], 0],
    ["What does logging source-interface Loopback0 help with?", ["All syslog messages come from one known address, so firewall rules and server filters match", "It makes logs encrypted", "It turns off console logging", "It stores logs on the loopback"], 0]
  ]}

  ];
  add.forEach((m) => { if (!c.modules.some((x) => x.id === m.id)) c.modules.push(m); });

  c.res = (c.res || []).concat([
    ["Cisco: Catalyst 9000 QoS and Queuing White Paper", "https://www.cisco.com/c/en/us/products/collateral/switches/catalyst-9000/white-paper-c11-742388.html"],
    ["Cisco: Low Latency Queueing with Priority Percentage Support, IOS XE 17", "https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/qos_conmgt/configuration/xe-17/qos-conmgt-xe-17-book/qos-conmgt-llq-pps.html"],
    ["Cisco: Configuring QoS, Catalyst 9300, IOS XE 17.9", "https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-9/configuration_guide/qos/b_179_qos_9300_cg/configuring_qos.html"],
    ["Microsoft Learn: Implement Quality of Service (QoS) in Microsoft Teams", "https://learn.microsoft.com/microsoftteams/qos-in-teams"],
    ["Microsoft Learn: QoS in Teams desktop clients on Windows", "https://learn.microsoft.com/microsoftteams/qos-in-teams-clients"],
    ["Microsoft Learn: Virtualizing domain controllers with Hyper-V", "https://learn.microsoft.com/windows-server/identity/ad-ds/get-started/virtual-dc/virtualized-domain-controllers-hyper-v"]
  ]);
})();
