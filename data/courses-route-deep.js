/* Routing depth road, part 1 (backlog: Depth programme, item "CCNA routing, services, security, automation").
   2026-12-05: marks the three original "ccna-route" modules as Foundation and adds 1 Foundation module
   (how a router forwards one packet) and 3 Professional modules (static routing in depth with IP SLA tracking,
   OSPF in depth, first-hop redundancy in depth).
   Part 2 (casebook and 2 Senior modules) is further down in this file. Still open: capstone lab and 10 interview
   questions for ccna-route; then the same road for ccna-services, ccna-security and ccna-auto.
   Facts checked 5 Dec 2026 on cisco.com:
   - OSPF: "auto-cost reference-bandwidth" default 100 Mbps (IOS XE 17.x IP Routing guide). An older IOS XE
     document writes the default as 10^8 (bits per second), which is the same value. Default hello 10 s and dead
     interval 4 x hello (Catalyst 9500 IOS XE 17.12 OSPF guide), so 40 s on broadcast and point-to-point links.
   - HSRP: default priority 100 (range 1 to 255), hello 3 s, hold 10 s (IOS XE 17.x and 26.x guides). Cisco's
     HSRP troubleshooting document shows "Preemption disabled" when no preempt command is set. Version 1 virtual
     MAC 0000.0c07.acXX where XX is the group number in hex (group 110 = ac6e in the same document).
   - Static route object tracking: "ip sla" with icmp-echo, "ip sla schedule", "track <n> ip sla <n> reachability"
     (the older "track <n> rtr" form was replaced), "ip route ... track <n>", verify with "show track" and
     "show ip route track-table" (Catalyst 9000 Enhanced Object Tracking guide). Track object numbers 1 to 500.
   Progress keys use the module id, so the order can change safely. */
(function () {
  const c = (window.COURSES || []).find((x) => x.id === "ccna-route");
  if (!c) return;
  c.hours = 16;
  c.short = "How a router forwards a packet, the routing table, static routes with tracking, OSPFv2 in depth (states, DR/BDR, cost, LSAs) and first-hop redundancy (HSRP and VRRP) in depth.";

  const lvl = { table: "Foundation", ospf: "Foundation", fhrp: "Foundation" };
  c.modules.forEach((m) => { if (lvl[m.id] && !m.level) m.level = lvl[m.id]; });

  const add = [

  { id: "fwd", title: "How a router forwards one packet", level: "Foundation", blocks: [
    ["part", "1", "Big picture"],
    ["one", "A router does the same small job millions of times a second: take a packet in, find the best route for its destination IP, find the MAC address of the next hop, write a new Ethernet frame and send it out. The IP addresses stay the same from start to end. The MAC addresses change at every hop."],
    ["h", "One packet from a PC to a server in another network"],
    ["steps", ["PC 192.168.10.25/24 wants to reach 10.20.0.5. It compares: 10.20.0.5 is not in its own subnet, so it must use the default gateway 192.168.10.1",
      "The PC asks with ARP for the MAC of 192.168.10.1 (if it is not in the ARP cache) and sends the frame to the router's MAC, with the server's IP inside",
      "R1 receives the frame, checks the FCS, removes the Ethernet header and looks at the destination IP",
      "R1 finds the longest matching route in its routing table: 10.20.0.0/16 via 10.0.12.2 out Gi0/1",
      "R1 lowers the TTL by 1 (and drops the packet if it reaches 0), recalculates the IP header checksum",
      "R1 looks up the MAC of 10.0.12.2 in its ARP table, builds a new frame (source: its own Gi0/1 MAC, destination: R2's MAC) and sends it",
      "R2 repeats the same steps until a router has the destination network as Connected and delivers the packet to the server itself"]],
    ["eg", "Think of a parcel with a fixed address label (the IP header). Every courier depot puts the parcel into a new van with a new depot-to-depot label (the Ethernet frame). The address on the parcel never changes."],
    ["tip", "This is the most common interview question for network jobs. Practise telling these steps in 60 seconds, and mention the two lookups: routing table first, ARP table second."],
    ["part", "2", "Go deeper"],
    ["h", "Reading a real routing table"],
    ["cmd", "R1# show ip route\nCodes: L - local, C - connected, S - static, O - OSPF, * - candidate default\n\nGateway of last resort is 203.0.113.1 to network 0.0.0.0\n\nS*    0.0.0.0/0 [1/0] via 203.0.113.1\n      10.0.0.0/8 is variably subnetted, 4 subnets, 3 masks\nC        10.0.12.0/30 is directly connected, GigabitEthernet0/1\nL        10.0.12.1/32 is directly connected, GigabitEthernet0/1\nO        10.20.0.0/16 [110/2] via 10.0.12.2, 00:41:07, GigabitEthernet0/1\nO        10.20.5.0/24 [110/3] via 10.0.12.2, 00:41:07, GigabitEthernet0/1\n      192.168.10.0/24 is variably subnetted, 2 subnets, 2 masks\nC        192.168.10.0/24 is directly connected, GigabitEthernet0/0\nL        192.168.10.1/32 is directly connected, GigabitEthernet0/0", "Read [110/2] as [administrative distance / metric]. For 10.20.5.9 both O routes match, the /24 wins because it is longer"],
    ["parts", [["Gateway of last resort", "The default route. If no other route matches, packets go here. If it says \"not set\", unknown destinations are dropped"],
      ["[110/2]", "Administrative distance 110 (OSPF) and metric 2 (OSPF cost)"],
      ["via 10.0.12.2", "The next hop: the next router's IP. The router still needs ARP to find its MAC"],
      ["00:41:07", "How long the route has been in the table. A very small value on a stable network means something flaps"],
      ["L /32", "The router's own interface address. Packets to this address are for the router itself"]]],
    ["h", "Two lookups that can each fail"],
    ["p", "Most \"the router does not forward\" problems fit in one of two places. Either there is no route (the routing table lookup fails and the router drops the packet, maybe sending ICMP \"destination unreachable\" back) or there is a route but no ARP entry for the next hop (the next router is down or in the wrong subnet). show ip route and show ip arp tell you which one it is."],
    ["cmd", "R1# show ip arp 10.0.12.2\nProtocol  Address          Age (min)  Hardware Addr   Type   Interface\nInternet  10.0.12.2              12   5254.0012.3402  ARPA   GigabitEthernet0/1", "The next hop is known. \"Incomplete\" in the hardware column would mean R2 does not answer ARP"],
    ["h", "TTL and traceroute"],
    ["p", "Each router lowers the TTL by 1. When it reaches 0 the router drops the packet and sends ICMP \"time exceeded\" to the sender. Traceroute uses exactly this: it sends packets with TTL 1, 2, 3 and lists who answered. In a routing loop, the TTL is what stops a packet from circling forever, and traceroute shows the same two hops repeating."],
    ["cmd", "C:\\> tracert -d 10.20.0.5\n\n  1    <1 ms    <1 ms    <1 ms  192.168.10.1\n  2     1 ms     1 ms     1 ms  10.0.12.2\n  3     2 ms     1 ms     1 ms  10.0.12.1\n  4     2 ms     1 ms     2 ms  10.0.12.2\n  5     2 ms     2 ms     1 ms  10.0.12.1", "A loop: R1 and R2 each think the other one has the route. Look at R2's table for 10.20.0.0"],
    ["h", "Return traffic is a separate journey"],
    ["warn", "A ping needs two working paths: there and back. The server's router must also have a route back to 192.168.10.0/24. \"Ping goes out, nothing comes back\" is very often a missing return route, not a problem on the way there."],
    ["h", "Fast forwarding: CEF in one paragraph"],
    ["p", "Real routers do not search the routing table for every packet. Cisco Express Forwarding (CEF) builds two tables from it: the FIB (a copy of the best routes, ready to search fast) and the adjacency table (the ready-made Layer 2 header for each next hop, built from ARP). On switches this lives in hardware. You rarely touch it, but show ip cef 10.20.0.5 tells you exactly which way the device will send a packet."],
    ["part", "3", "Practice"],
    ["steps", ["Packet Tracer: PC, two routers, server. Use simulation mode and watch the MAC addresses change at each hop while the IPs stay the same",
      "On R1 run show ip route, show ip arp and show ip cef for the server IP, and explain each line",
      "Remove the return route on R2 and ping again. Find the problem with ping from R2 and show ip route",
      "Build a loop on purpose with two static routes pointing at each other, and see it with tracert",
      "Tell the seven forwarding steps out loud in 60 seconds, once in English and once in German"]],
    ["done", ["I can explain why IPs stay the same and MACs change", "I can read every part of a show ip route line", "I check the return path every time"]],
    ["sum", ["Two lookups: routing table, then ARP", "Longest prefix wins", "TTL minus 1 at every router", "Always check the way back"]]
  ], quiz: [
    ["A packet crosses three routers. Which address stays the same the whole way?", ["The destination IP address", "The destination MAC address", "The source MAC address", "None of them"], 0],
    ["In \"O 10.20.0.0/16 [110/2]\", what is 110?", ["Administrative distance", "OSPF cost", "Hop count", "Process ID"], 0],
    ["Ping from a PC leaves the network, but no reply comes back. A very common cause is...", ["A missing return route on the far side", "A wrong DNS server", "The TTL is too high", "CEF is enabled"], 0],
    ["Traceroute shows the same two router IPs repeating. This means...", ["A routing loop between those two routers", "The destination is down", "The firewall drops ICMP", "ARP failed"], 0]
  ]},

  { id: "static-deep", title: "Static routing in depth: next hops, floating routes and tracking", level: "Professional", blocks: [
    ["part", "1", "Big picture"],
    ["one", "A static route is a promise you type by hand: \"to reach this network, go that way\". The router keeps that promise even when the way is broken, unless you give it a way to check. That is the whole story of static routing: simple to write, easy to forget, and blind unless you add tracking."],
    ["h", "Where static routes are still the right tool"],
    ["parts", [["Default route to the internet", "One route at the edge, often learned by nothing else"], ["Small branch with one uplink", "Routing protocol adds nothing when there is only one way out"], ["Backup paths", "Floating static routes behind a dynamic protocol"], ["Discard routes", "Null0 routes for summaries and to stop loops"], ["Stub networks behind a firewall", "Many firewalls are easier to run with statics"]]],
    ["part", "2", "Go deeper"],
    ["h", "Three ways to write the same route"],
    ["cmd", "ip route 10.30.0.0 255.255.0.0 10.0.13.2\nip route 10.30.0.0 255.255.0.0 GigabitEthernet0/2\nip route 10.30.0.0 255.255.0.0 GigabitEthernet0/2 10.0.13.2", "Next hop only, exit interface only, fully specified"],
    ["parts", [["Next hop only", "The router does a second (recursive) lookup to find how to reach 10.0.13.2. Normal and fine"],
      ["Exit interface only", "On Ethernet this is a trap: the route appears as Connected-like, the router ARPs for EVERY destination IP and relies on the next router answering with proxy ARP. Huge ARP tables, and it breaks when proxy ARP is off. Use it only on point-to-point links"],
      ["Fully specified", "Exit interface and next hop. Best on Ethernet: no recursion, and the route is removed at once when the interface goes down"]]],
    ["h", "Recursive lookups and the silent failure"],
    ["p", "A route with only a next hop stays in the table as long as the router can reach the next hop by any route. If the direct link to 10.0.13.2 fails but a default route exists, the router may still think 10.0.13.2 is reachable through the default route. The static route stays, and traffic goes the wrong way. This is why on Ethernet the fully specified form or tracking is safer."],
    ["h", "Floating static routes"],
    ["p", "Give a static route a higher administrative distance than the normal route. It stays out of the table while the better route exists and appears only when that route disappears."],
    ["cmd", "router ospf 1\n network 10.0.12.0 0.0.0.3 area 0\n!\nip route 10.20.0.0 255.255.0.0 10.99.0.2 130", "OSPF (AD 110) is preferred. If OSPF loses the route, the static with AD 130 floats into the table via the backup link"],
    ["warn", "A floating static only helps if the main route really disappears. If the main route is also a static route with a next hop, it never disappears when something further away breaks (for example the provider's router behind a working cable). That is what tracking fixes."],
    ["h", "IP SLA and object tracking: a static route that checks itself"],
    ["steps", ["Define a probe: ping a target that proves the path works (the provider gateway, or better a public address behind it)", "Schedule the probe to run forever", "Create a track object that follows the probe result", "Attach the track to the main static route. When the probe fails, the route is removed and the backup route floats in"]],
    ["cmd", "ip sla 1\n icmp-echo 198.51.100.1 source-interface GigabitEthernet0/0\n frequency 10\n threshold 1000\n timeout 1000\nip sla schedule 1 life forever start-time now\n!\ntrack 10 ip sla 1 reachability\n delay down 15 up 30\n!\nip route 0.0.0.0 0.0.0.0 203.0.113.1 track 10\nip route 0.0.0.0 0.0.0.0 192.0.2.1 250", "Main default route via ISP 1 while the probe works; backup via ISP 2 with AD 250. The delay stops flapping on short packet loss"],
    ["cmd", "R1# show track 10\nTrack 10\n  IP SLA 1 reachability\n  Reachability is Down\n    3 changes, last change 00:00:42\n  Delay up 30 secs, down 15 secs\n  Latest operation return code: Timeout\n  Tracked by:\n    Static IP Routing 0", "The probe times out, so the route via 203.0.113.1 is gone. show ip route now shows the default via 192.0.2.1"],
    ["tip", "Older guides write \"track 10 rtr 1 reachability\". Cisco replaced that with \"track 10 ip sla 1 reachability\". Check the guide for your IOS version, and use show ip route track-table to see which routes depend on which track."],
    ["warn", "Make the probe use the primary path only. If the target 198.51.100.1 can also be reached through the backup ISP, the probe recovers via the backup, the main route comes back, traffic goes to the broken ISP, the probe fails again: endless flapping. Use source-interface and, if needed, a /32 static route for the probe target via ISP 1."],
    ["h", "Null0: routes that drop on purpose"],
    ["p", "When you summarise 10.20.0.0/16 toward the rest of the network but only use some /24s inside it, packets for unused /24s would follow the default route back out, and can loop between two routers until the TTL runs out. A route to Null0 for the summary catches them and drops them quietly."],
    ["cmd", "ip route 10.20.0.0 255.255.0.0 Null0", "Discard route: more specific /24 routes still win, everything else in 10.20.0.0/16 is dropped"],
    ["h", "Summarising: the maths"],
    ["steps", ["Write the networks in binary and find how many leading bits they share", "Example: 172.16.4.0/24, .5.0, .6.0, .7.0. Third octet 4 to 7 = 000001 00 to 000001 11, so the first 6 bits of the third octet are the same", "16 + 6 = 22 bits: the summary is 172.16.4.0/22", "Check the size: a /22 is 4 times /24, exactly 4 to 7. If your networks were 5 to 8, one /22 cannot cover them without also covering 4 or 9 to 11"]],
    ["h", "IPv6 static routes"],
    ["cmd", "ipv6 unicast-routing\nipv6 route 2001:db8:30::/48 2001:db8:13::2\nipv6 route ::/0 GigabitEthernet0/0 FE80::1", "A next hop in IPv6 is often the link-local address. A link-local next hop always needs the exit interface too"],
    ["h", "Troubleshooting static routes"],
    ["parts", [["Route not in the table", "Next hop not reachable, interface down, or a better route (lower AD) exists. Check show ip route <next hop>"], ["Route in the table, no traffic", "Return route missing on the far side, or an ACL"], ["Works one way only", "Asymmetric path through a stateful firewall: the firewall drops replies it never saw leave"], ["Flapping default route", "Probe target reachable via the backup, or delay values too low"]]],
    ["part", "3", "Practice"],
    ["steps", ["Packet Tracer or CML: R1 with two ISP routers. Configure a main default route with IP SLA tracking and a floating backup with AD 250",
      "Shut the link behind ISP 1 (not the cable to R1) and watch show track and show ip route",
      "Remove the tracking and repeat: the main route stays and traffic is lost. Write down why",
      "Summarise four /24 networks into one /22 and add the Null0 route; check with show ip route that the /24s still win",
      "Add an IPv6 default route with a link-local next hop and test it"]],
    ["done", ["I write static routes fully specified on Ethernet", "I can build IP SLA tracking from memory", "I can calculate a summary and explain the Null0 route"]],
    ["sum", ["Static routes are blind without tracking", "Floating route = higher AD", "Probe only through the main path", "Summary plus Null0 stops loops"]]
  ], quiz: [
    ["You want a backup static route that is used only when OSPF loses its route. Which AD do you give it?", ["Higher than 110, for example 130", "Lower than 110, for example 5", "Exactly 110", "0"], 0],
    ["Why is \"ip route 10.30.0.0 255.255.0.0 GigabitEthernet0/2\" risky on Ethernet?", ["The router ARPs for every destination and depends on proxy ARP", "It is not allowed on Ethernet", "It uses AD 120", "It cannot be removed"], 0],
    ["What is the summary of 172.16.4.0/24 to 172.16.7.0/24?", ["172.16.4.0/22", "172.16.0.0/21", "172.16.4.0/23", "172.16.4.0/24"], 0],
    ["The tracked default route keeps flapping. The probe target is reachable through both ISPs. Fix?", ["Force the probe through ISP 1 with a source interface and a /32 route for the target", "Lower the AD of the backup route", "Remove the delay command", "Use a bigger ping size"], 0]
  ]},

  { id: "ospf-deep", title: "OSPF in depth: states, DR/BDR, cost and LSAs", level: "Professional", blocks: [
    ["part", "1", "Big picture"],
    ["one", "OSPF routers first become neighbours, then copy each other's map (the link-state database), then each one calculates its own best paths with SPF. When OSPF is broken, it is almost always broken in one of those three stages, and each stage has its own show command."],
    ["parts", [["1. Neighbours", "show ip ospf neighbor: do they see each other and reach FULL?"], ["2. Database", "show ip ospf database: do they have the same LSAs?"], ["3. Routes", "show ip route ospf: is the route there with the expected cost?"]]],
    ["part", "2", "Go deeper"],
    ["h", "The neighbour states, and where they get stuck"],
    ["parts", [["Down", "No hello received yet"], ["Init", "I got your hello, but my router ID is not in it yet. Stuck here: hellos only work one way (ACL, one-way link)"], ["2-Way", "We see each other. Normal end state between two DROTHERs on Ethernet"], ["ExStart", "We agree who leads the database exchange. Stuck here: very often an MTU mismatch"], ["Exchange", "We send database summaries (DBDs). Stuck here: also MTU"], ["Loading", "I request the LSAs I am missing"], ["Full", "Databases are the same. This is the goal with the DR and BDR, and on point-to-point links"]]],
    ["cmd", "R1# show ip ospf neighbor\n\nNeighbor ID     Pri   State           Dead Time   Address         Interface\n2.2.2.2           1   FULL/DR         00:00:35    10.0.0.2        GigabitEthernet0/0\n3.3.3.3           1   FULL/BDR        00:00:32    10.0.0.3        GigabitEthernet0/0\n4.4.4.4           1   2WAY/DROTHER    00:00:38    10.0.0.4        GigabitEthernet0/0\n5.5.5.5           1   EXSTART/DROTHER 00:00:31    10.0.12.2       GigabitEthernet0/1", "2WAY with 4.4.4.4 is normal (both are DROTHERs). EXSTART with 5.5.5.5 is a problem: check MTU on both ends"],
    ["h", "What must match to become neighbours"],
    ["parts", [["Area ID", "Both interfaces in the same area"], ["Subnet and mask", "Same subnet on the link"], ["Hello and dead timers", "Default 10 and 40 seconds on Ethernet"], ["Authentication", "Same type and key"], ["Stub flags", "Both agree if the area is a stub"], ["MTU", "Not checked for the hello, but the exchange fails at ExStart if it differs"], ["Unique router ID", "Duplicate IDs cause strange flapping and log messages"]]],
    ["h", "Router ID"],
    ["steps", ["Configured with router-id: always wins", "Otherwise: the highest IP on an up loopback", "Otherwise: the highest IP on an up physical interface", "It is chosen when the OSPF process starts. A change needs clear ip ospf process"]],
    ["h", "DR and BDR on Ethernet"],
    ["p", "On a shared segment, every router would otherwise form a full adjacency with every other router. With 10 routers that is 45 adjacencies. Instead, all routers form FULL only with the Designated Router and its backup, and send updates to them (multicast 224.0.0.6); the DR passes them on to all (224.0.0.5)."],
    ["steps", ["Highest interface priority wins (default 1; 0 means never DR)", "On a tie, the highest router ID wins", "The election is not preemptive: a better router that joins later does NOT take over. Only when the DR fails does the BDR become DR"]],
    ["tip", "On a link between exactly two routers, a DR is useless and slows convergence. Use \"ip ospf network point-to-point\" on both ends: no election, no DR, faster adjacency. This is standard on router-to-router and switch-to-switch links."],
    ["h", "Cost and the reference bandwidth problem"],
    ["p", "Cost = reference bandwidth / interface bandwidth. The default reference is 100 Mbps. So FastEthernet costs 1, but GigabitEthernet also costs 1, and 10 Gigabit costs 1 too. OSPF cannot see the difference between a 100 Mbps and a 10 Gbps link."],
    ["cmd", "router ospf 1\n auto-cost reference-bandwidth 100000", "Reference 100 Gbps: 1G = 100, 10G = 10, 100G = 1. Set the SAME value on every router, or the costs do not compare"],
    ["cmd", "R1# show ip ospf interface brief\nInterface    PID   Area   IP Address/Mask    Cost  State Nbrs F/C\nGi0/1        1     0      10.0.12.1/30       100   P2P   1/1\nGi0/0        1     0      10.0.0.1/24        100   DROTH 3/2", "Cost per interface. Nbrs F/C = full neighbours / all neighbours"],
    ["h", "LSA types you need for CCNA and the job"],
    ["parts", [["Type 1, Router LSA", "Every router describes its own links. Stays in its area"], ["Type 2, Network LSA", "The DR describes a shared segment and who is on it"], ["Type 3, Summary LSA", "An ABR (area border router) tells one area about networks in another area"], ["Type 5, External LSA", "Routes redistributed from outside OSPF, for example a default route with default-information originate"]]],
    ["h", "Sending a default route into OSPF"],
    ["cmd", "router ospf 1\n default-information originate\n!\nip route 0.0.0.0 0.0.0.0 203.0.113.1", "The edge router advertises its default route to all others. They see O*E2 0.0.0.0/0. Without a default in its own table it advertises nothing (add \"always\" to force it)"],
    ["h", "Multi-area in one paragraph"],
    ["p", "Large networks split OSPF into areas. Area 0 is the backbone; every other area must connect to it. An ABR has interfaces in area 0 and another area and sends summaries between them. Benefits: smaller databases, and a flapping link in area 10 does not make every router in area 20 run SPF. CCNA focuses on single-area, but you must know what an ABR is."],
    ["h", "Troubleshooting table"],
    ["parts", [["No neighbour at all", "Interface passive? Network statement or ip ospf area missing? ACL blocking 224.0.0.5? Different subnet?"], ["Stuck in Init", "One-way traffic: ACL or a broken link direction"], ["Stuck ExStart/Exchange", "MTU mismatch (ip mtu), or duplicate router ID"], ["2WAY only", "Normal between DROTHERs. Problem only if one of them should be DR"], ["FULL but route missing", "Network not advertised, filtered, or a better route from another source (lower AD)"], ["Wrong path chosen", "Reference bandwidth differs between routers, or a manual ip ospf cost"]]],
    ["cmd", "debug ip ospf adj\n%OSPF-5-ADJCHG: Process 1, Nbr 5.5.5.5 on GigabitEthernet0/1 from EXSTART to DOWN, Neighbor Down: Too many retransmissions", "Typical MTU problem in the log. Use debug only briefly, and undebug all afterwards"],
    ["part", "3", "Practice"],
    ["steps", ["Lab: four routers on one switch segment plus one point-to-point link. Predict the DR and BDR, then check",
      "Raise the priority of a DROTHER to 255. Does it become DR? Why not? Make it DR without reloading",
      "Set ip mtu 1400 on one side of the point-to-point link and watch it stick in EXSTART",
      "Compare costs with the default reference, then set auto-cost reference-bandwidth 100000 on all routers",
      "Originate a default route from the edge router and find it as O*E2 on the others",
      "Explain the three stages (neighbours, database, routes) to a colleague using your lab output"]],
    ["done", ["I can name every neighbour state and what sticks there", "I can predict a DR/BDR election", "I set the reference bandwidth on every router"]],
    ["sum", ["Neighbours, database, routes: three stages, three show commands", "2WAY between DROTHERs is normal", "ExStart stuck = MTU", "Reference bandwidth the same everywhere"]]
  ], quiz: [
    ["Two OSPF routers are stuck in EXSTART. Most likely cause?", ["MTU mismatch", "Different hostnames", "Different OSPF process IDs", "Passive interface"], 0],
    ["On an Ethernet segment, two DROTHER routers show 2WAY with each other. This is...", ["Normal", "An area mismatch", "A timer mismatch", "An authentication failure"], 0],
    ["A router with priority 200 joins a segment that already has a DR with priority 1. What happens?", ["Nothing; the election is not preemptive", "It becomes DR at once", "It becomes BDR at once", "All adjacencies reset"], 0],
    ["With the default reference bandwidth, what cost do GigabitEthernet and 10 Gigabit links get?", ["1 and 1", "10 and 1", "100 and 10", "1 and 0.1"], 0]
  ]},

  { id: "fhrp-deep", title: "First-hop redundancy in depth: HSRP, VRRP and tracking", level: "Professional", blocks: [
    ["part", "1", "Big picture"],
    ["one", "Users only know one gateway IP. HSRP and VRRP make two routers (or Layer 3 switches) share that IP and a virtual MAC. One answers, the other listens. If the active one stops sending hellos, the standby takes the IP and MAC, and the PCs never notice because their ARP entry is still correct."],
    ["parts", [["Virtual IP", "The default gateway you give to DHCP clients, e.g. 192.168.10.1"], ["Real IPs", "Each router has its own address too, e.g. .2 and .3"], ["Virtual MAC", "HSRPv1: 0000.0c07.acXX, XX = group number in hex. Group 10 = 0000.0c07.ac0a"], ["Hellos", "HSRP default: every 3 seconds, hold time 10 seconds"]]],
    ["part", "2", "Go deeper"],
    ["h", "HSRP defaults you must know"],
    ["parts", [["Priority", "100 by default (range 1 to 255). Higher wins; on a tie, higher real IP wins"], ["Preemption", "Off by default. A better router does NOT take back the active role when it comes back, until you configure preempt"], ["Version", "Version 1 by default (groups 0 to 255). Version 2 allows groups 0 to 4095, supports IPv6 and uses MAC 0000.0c9f.fXXX"], ["Timers", "Hello 3 s, hold 10 s. Lower them (or use BFD) for faster failover"]]],
    ["h", "HSRP states"],
    ["steps", ["Initial: HSRP is starting or the interface just came up", "Learn: waiting to hear the virtual IP from the active router", "Listen: knows the virtual IP, neither active nor standby (third router in the group)", "Speak: sends hellos and joins the election", "Standby: ready to take over", "Active: forwards traffic for the virtual IP and MAC"]],
    ["h", "A production configuration"],
    ["cmd", "interface Vlan10\n ip address 192.168.10.2 255.255.255.0\n standby version 2\n standby 10 ip 192.168.10.1\n standby 10 priority 110\n standby 10 preempt delay minimum 60\n standby 10 track 1 decrement 20\n standby 10 authentication md5 key-string <secret>\n!\ntrack 1 interface GigabitEthernet1/0/49 line-protocol", "Core switch 1. Preempt waits 60 s after boot so routing can converge first. If the uplink Gi1/0/49 goes down, priority drops to 90 and switch 2 (priority 100) takes over"],
    ["warn", "Tracking without preempt on the OTHER router does nothing. The standby only takes over a working active router if it is allowed to preempt. Configure preempt on both routers in the group."],
    ["cmd", "CORE1# show standby brief\n                     P indicates configured to preempt.\n                     |\nInterface   Grp  Pri P State   Active          Standby         Virtual IP\nVl10        10   110 P Active  local           192.168.10.3    192.168.10.1\nVl20        20   90  P Standby 192.168.20.3    local           192.168.20.1", "VLAN 10 is active here, VLAN 20 is active on the other switch: simple load sharing by VLAN"],
    ["h", "Align HSRP with Spanning Tree"],
    ["p", "The HSRP active router for a VLAN should also be the STP root for that VLAN. If core 1 is HSRP active but core 2 is STP root, traffic from access switches goes up to core 2, crosses the link between the cores and only then reaches the gateway. It works, but every packet takes an extra hop and the inter-core link fills up."],
    ["cmd", "spanning-tree vlan 10 root primary\nspanning-tree vlan 20 root secondary", "On core 1, matching the HSRP priorities above. Mirror it on core 2"],
    ["h", "Split brain: both routers are active"],
    ["p", "If the two routers stop hearing each other's hellos but both still serve users, both become active for the same virtual IP. Symptoms: duplicate address messages in the log, MAC flapping on access switches, intermittent loss for some users. Cause: almost always the VLAN is missing on the trunk between the two cores, or an ACL drops the hellos (HSRPv1 uses 224.0.0.2, HSRPv2 uses 224.0.0.102, UDP port 1985)."],
    ["cmd", "%HSRP-4-DUPADDR: Duplicate address 192.168.10.1 on Vlan10, sourced by 0000.0c9f.f00a", "Check show interfaces trunk between the cores for VLAN 10 first"],
    ["h", "VRRP: the open standard"],
    ["parts", [["Roles", "Master and backup (HSRP: active and standby)"], ["Preemption", "On by default in VRRP, unlike HSRP"], ["Virtual IP", "Can be the real IP of the master (the \"owner\", priority 255)"], ["Virtual MAC", "0000.5e00.01XX for IPv4"], ["Use it when", "Routers from different vendors must share a gateway, or the firewall or router only speaks VRRP"]]],
    ["cmd", "fhrp version vrrp v3\ninterface Vlan10\n vrrp 10 address-family ipv4\n  address 192.168.10.1 primary\n  priority 110\n  track 1 decrement 20", "VRRPv3 on IOS XE: configured per address family. Older IOS uses \"vrrp 10 ip 192.168.10.1\""],
    ["h", "GLBP in one line"],
    ["p", "Cisco's GLBP gives each PC a different virtual MAC from the same virtual IP, so several routers forward at the same time. It is on the CCNA list, but in real campus networks you will mostly see HSRP or VRRP with load sharing per VLAN."],
    ["h", "Testing a failover properly"],
    ["steps", ["Start a continuous ping from a PC to an address beyond the gateway (ping -t)", "Shut the uplink of the active router (tracking test), count lost replies, check show standby", "Bring it back: with preempt delay, see the active role return only after the delay", "Reload the active router (full failure test) and count lost replies again", "Write the results into the change record: \"failover HSRP VLAN 10: 3 pings lost\""]],
    ["part", "3", "Practice"],
    ["steps", ["Lab: two Layer 3 switches with SVIs for VLAN 10 and 20, an access switch and two PCs",
      "Configure HSRPv2 with core 1 active for VLAN 10 and core 2 active for VLAN 20, both with preempt",
      "Make the STP roots match the HSRP active routers and check with show spanning-tree vlan 10",
      "Add uplink tracking, shut the uplink and watch the priority drop in show standby",
      "Remove VLAN 10 from the trunk between the cores and find the split brain in the logs",
      "Replace HSRP with VRRPv3 for VLAN 20 and compare the show output"]],
    ["done", ["I know the HSRP defaults by heart", "I always pair tracking with preempt", "I align HSRP active and STP root per VLAN"]],
    ["sum", ["Clients keep one gateway; routers share it", "HSRP: priority 100, no preempt by default", "VRRP: preempt on by default", "Both active = hellos do not pass"]]
  ], quiz: [
    ["Core 1 has HSRP priority 110 and failed. When it comes back, core 2 stays active. Why?", ["Preempt is not configured on core 1", "Core 2 has a higher MAC address", "HSRP version 2 never preempts", "The hold time is too short"], 0],
    ["HSRPv1 group 10 uses which virtual MAC?", ["0000.0c07.ac0a", "0000.0c07.ac10", "0000.5e00.010a", "0000.0c9f.f010"], 0],
    ["Both cores show Active for the same group. First thing to check?", ["Whether the VLAN is allowed on the trunk between the cores", "The DHCP scope", "The DNS server", "The OSPF reference bandwidth"], 0],
    ["Which statement about VRRP is true?", ["Preemption is enabled by default", "It is Cisco only", "It uses MAC 0000.0c07.acXX", "It cannot track interfaces"], 0]
  ]}

  ];
  add.forEach((m) => { if (c.modules.some((x) => x.id === m.id)) return; if (m.id === "fwd") c.modules.unshift(m); else c.modules.push(m); });

  c.res = (c.res || []).concat([
    ["Cisco: IP Routing Configuration Guide, IOS XE 17.x (OSPF)", "https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_iro-cfg-0.html"],
    ["Cisco: Static Route Object Tracking (Catalyst 9000)", "https://www.cisco.com/c/en/us/td/docs/switches/lan/c9000/lyr3-fwd/enhanced-object-tracking/enhanced-object-tracking-configuration-guide/static-route-object-tracking.html"],
    ["Cisco: Troubleshoot HSRP common issues", "https://www.cisco.com/c/en/us/support/docs/ip/hot-standby-router-protocol-hsrp/10583-62.html"]
  ]);
})();

/* Routing depth road, part 2 (2026-12-05, second run): routing casebook (Professional) and 2 Senior modules
   (routing and internet edge design; running the routed network). The older "casebook" (general network) and
   "design" (campus design, from courses-senior.js) modules stay untouched.
   Facts checked 5 Dec 2026 on cisco.com:
   - Redistribution into OSPF: default metric 20, or 1 for routes from BGP; default metric type E2
     (IOS XE 17.13 Catalyst 9200 IP routing command reference). The "subnets" keyword: the 17.13 reference says
     subnet routes are redistributed whether or not the keyword is set, older IOS documents say only classful
     networks are redistributed without it. The content says that it depends on the release.
   - BGP: keepalive 60 s, hold time 180 s (IOS BGP command reference); distance eBGP 20, iBGP 200, local 200 on
     IOS XE (NX-OS documents list 220 for local, not used in the content).
   - "log-adjacency-changes" is on by default for OSPF and shows only up/down events unless "detail" is added
     (IOS OSPF command reference, Catalyst 9300/9600 OSPF guides). */
(function () {
  const c = (window.COURSES || []).find((x) => x.id === "ccna-route");
  if (!c) return;

  const add = [

  { id: "rtcases", title: "Routing casebook: six real routing incidents", level: "Professional", blocks: [
    ["part", "1", "Big picture"],
    ["one", "Routing incidents look different from switching incidents. Usually only some destinations fail, often only in one direction, and the routers look healthy at first sight. Each case shows what people saw, what you check, the real cause, the fix and the lesson. Stop at 'Your move', decide what you would check, then read on."],
    ["p", "Three commands solve most of these cases: show ip route <address> (which route really wins), show ip ospf neighbor (are the neighbours FULL) and traceroute (where does the path end or turn around). Keep them in mind while you read."],
    ["part", "2", "Go deeper"],
    ["h", "Case 1: the new link is up, but OSPF never becomes FULL"],
    ["p", "Symptom: a new fibre link to the second building is up/up, ping between the two routers works, but the branch networks do not appear in the routing table. Your move? show ip ospf neighbor on both ends. The neighbour hangs in EXSTART or EXCHANGE and starts again every few minutes. Cause: an MTU mismatch. One side was configured with jumbo frames (MTU 9000), the other side has 1500. Hellos are small and pass, but the database description packets carry the interface MTU, and the side with the smaller MTU refuses them. Fix: set the same IP MTU on both ends. ip ospf mtu-ignore also makes the neighbour come up, but it hides the problem: large packets will still be dropped later. Lesson: EXSTART/EXCHANGE that never ends is almost always MTU."],
    ["cmd", "R2# show ip ospf neighbor\nNeighbor ID     Pri   State           Dead Time   Address         Interface\n10.255.0.1        1   EXSTART/DR      00:00:36    10.0.12.1       GigabitEthernet0/1", "Stuck in EXSTART: compare show interfaces Gi0/1 | include MTU on both routers"],
    ["h", "Case 2: a new standard template, and one site disappears"],
    ["p", "Symptom: after the team rolled out a new 'secure router template' to a branch router, the branch can no longer reach headquarters. The WAN link is up. Your move? show ip ospf interface brief shows the WAN interface, but with zero neighbours, and show ip protocols lists it under 'Passive Interface(s)'. Cause: the template contains passive-interface default, which is good practice (no hellos towards user VLANs), but nobody added no passive-interface for the WAN uplink. A passive interface still advertises its network, but sends no hellos, so no neighbour forms. Fix: no passive-interface GigabitEthernet0/1 under router ospf. Lesson: every template change needs a check of neighbours before and after, written into the change plan."],
    ["cmd", "router ospf 1\n passive-interface default\n no passive-interface GigabitEthernet0/1", "Passive everywhere, except the links where a neighbour must form"],
    ["h", "Case 3: ping works, but the web application hangs"],
    ["p", "Symptom: after a second firewall was added for a new internet line, users in VLAN 30 can ping the ERP server in the data centre, but web sessions break after a few seconds or never load. Your move? Trace the path in both directions: traceroute from the client to the server, then from the server back to the client. The way there goes through firewall A, the way back through firewall B. Cause: asymmetric routing. A stateful firewall only allows return traffic for sessions it has seen start. Firewall B sees the server's replies without the first packet of the session and drops them. Ping can work because of how each firewall treats ICMP. Fix: make the routing symmetric (one firewall pair per path, or route VLAN 30 and the data centre through the same firewall). Lesson: with stateful devices in the path, always check the return path, not only the way there."],
    ["warn", "Do not 'fix' this by turning off state checking on the firewall. That removes protection for everyone and the next audit will find it."],
    ["h", "Case 4: the backup line exists, but the failover never happens"],
    ["p", "Symptom: the primary internet provider has an outage for two hours. The office has an LTE backup with a floating static route and IP SLA tracking, but nobody can reach the internet. Your move? show track and show ip sla statistics. The track object is Up the whole time. Cause: the IP SLA probe pinged the provider's own gateway, the first router after the office. That router was fine; the provider's network behind it was broken. So the probe succeeded and the primary default route stayed. Fix: probe one or two targets far away in the internet (for example two public DNS resolvers from different operators), combine them in a track list, and add a /32 static route for each probe target via the primary line, so the probe can never use the backup. Lesson: test what you really need (the internet), not the nearest box."],
    ["cmd", "ip sla 1\n icmp-echo 9.9.9.9 source-interface GigabitEthernet0/0\n frequency 10\nip sla schedule 1 life forever start-time now\nip sla 2\n icmp-echo 1.1.1.1 source-interface GigabitEthernet0/0\n frequency 10\nip sla schedule 2 life forever start-time now\ntrack 11 ip sla 1 reachability\ntrack 12 ip sla 2 reachability\ntrack 10 list boolean or\n object 11\n object 12\nip route 9.9.9.9 255.255.255.255 203.0.113.1\nip route 1.1.1.1 255.255.255.255 203.0.113.1\nip route 0.0.0.0 0.0.0.0 203.0.113.1 track 10\nip route 0.0.0.0 0.0.0.0 192.0.2.1 250", "Primary default stays while at least one far target answers through the primary line"],
    ["h", "Case 5: routes flap in the whole area after a new router arrives"],
    ["p", "Symptom: after a new branch router was installed, routes in several sites appear and disappear every few seconds, and CPU on some routers rises. Your move? Read the logs on the new router's neighbour. There is a duplicate router ID message. Cause: the engineer copied the configuration of an existing branch router as a starting point, including router-id 10.255.0.21. Two routers now flood LSAs with the same router ID, each one sees 'its own' LSA with wrong content and sends a newer copy, and the area never becomes stable. When the two routers are not direct neighbours, the log shows flood war messages instead. Fix: give the new router its own router ID and run clear ip ospf process on it. Lesson: a template has placeholders for every unique value (hostname, router ID, loopback, IP addresses), and a pre-check searches for duplicates."],
    ["cmd", "%OSPF-4-DUP_RTRID_NBR: OSPF detected duplicate router-id 10.255.0.21 from 10.0.40.2 on interface GigabitEthernet0/1", "Exact text varies by release; the words duplicate router-id are what you search for"],
    ["h", "Case 6: one branch still reaches the old server"],
    ["p", "Symptom: the file server 10.20.5.10 moved to the new data centre on the weekend. All sites reach it, except the Hamburg branch, whose users still land on the old, switched-off system or get time-outs. Your move? On the Hamburg router: show ip route 10.20.5.10. The answer is a static route 10.20.5.0/24 to the old data centre, left from a migration two years ago. OSPF only knows 10.20.0.0/16 to the new data centre. Cause: longest prefix match. The /24 is more specific than the /16, so it wins, no matter what the administrative distance is. Administrative distance only decides between routes to exactly the same prefix. Fix: remove the old static route, document it in the change. Lesson: show ip route <address> answers 'which route wins' for one destination, and regular clean-up of old static routes is part of operations."],
    ["cmd", "Hamburg# show ip route 10.20.5.10\nRouting entry for 10.20.5.0/24\n  Known via \"static\", distance 1, metric 0\n  Routing Descriptor Blocks:\n  * 10.99.0.1\n      Route metric is 0, traffic share count is 1", "The single most useful routing command in an incident"],
    ["h", "Patterns across all six"],
    ["parts", [["Neighbour problems", "Cases 1, 2 and 5: no FULL neighbour means no routes. MTU, passive interfaces and duplicate router IDs are the top causes after wrong area or wrong subnet"],
      ["Path problems", "Cases 3 and 6: the route exists, but it is not the one you think. Check the winning route and the return path"],
      ["Failover problems", "Case 4: a backup that was never tested is a hope, not a backup"],
      ["Change discipline", "Cases 2, 5 and 6: templates with placeholders, before/after checks, and removal of old routes"]]],
    ["part", "3", "Practice"],
    ["steps", ["In Packet Tracer or CML, build two routers with OSPF, change the IP MTU on one side and watch the neighbour state (case 1)",
      "Add passive-interface default and find the missing neighbour with show ip protocols (case 2)",
      "Build case 6: a /16 learned by OSPF and an old static /24, then prove with show ip route <address> which one wins",
      "Write a short post-incident review for case 4 (timeline, cause, impact, actions, owner)",
      "Explain case 3 in German in three sentences: asymmetrisches Routing, Rückweg, zustandsbehaftete Firewall"]],
    ["done", ["Case 1 rebuilt and fixed", "Case 6 proven with show ip route <address>", "Post-incident review written", "I can name the four patterns"]],
    ["sum", ["EXSTART/EXCHANGE forever = MTU", "Passive interface = no hellos = no neighbour", "Stateful firewall + asymmetric path = broken sessions", "Probe far targets, pin the probe to the primary path", "Duplicate router ID = flapping area", "Longest prefix first, then administrative distance"]]
  ], quiz: [
    ["An OSPF neighbour hangs in EXSTART and restarts. Most likely cause?", ["MTU mismatch between the two interfaces", "Wrong DNS server", "Expired licence", "The neighbour has a higher priority"], 0],
    ["passive-interface is set on the WAN link. What happens?", ["The network is still advertised, but no hellos are sent, so no neighbour forms", "The interface goes down", "OSPF advertises nothing at all", "Only the DR can form neighbours"], 0],
    ["Ping works, but TCP sessions through two different firewalls break. Why?", ["Asymmetric routing: the return firewall never saw the session start", "The ARP cache is full", "The TTL is too high", "OSPF cost is too low"], 0],
    ["Why should an IP SLA probe target have a /32 static route via the primary line?", ["So the probe never uses the backup path and gives a false 'up'", "Because IP SLA needs OSPF", "To make the probe faster", "Because tracking only works with /32 routes"], 0],
    ["A static 10.20.5.0/24 (AD 1) and an OSPF 10.20.0.0/16 (AD 110) exist. Traffic to 10.20.5.10 uses:", ["The static /24, because the longest prefix wins first", "The OSPF /16, because it is newer", "Both equally", "The default route"], 0],
    ["Two routers flood LSAs with the same router ID. What do you see?", ["Routes flapping and duplicate router-id or flood war messages", "A clean, stable area", "Only a higher OSPF cost", "DHCP failures"], 0]
  ]},

  { id: "rtdesign", title: "Routing and internet edge design: areas, summaries, redistribution and two providers", level: "Senior", blocks: [
    ["part", "1", "Big picture"],
    ["one", "A senior engineer decides how routing information flows through the company: which routers know which details, where routes are summarised, where one protocol meets another, and how the company stays online when a provider fails. Good routing design is boring: few special cases, clear boundaries, and every decision written down."],
    ["parts", [["Scope", "How big the routing domain is and where the boundaries (areas, sites, internet edge) are"], ["Addressing", "A plan that makes summarisation possible: one contiguous block per site"], ["Boundaries", "Few, well-known points where routes are summarised, filtered or redistributed"], ["Edge", "How traffic leaves and comes back from the internet, and what happens when a line fails"]]],
    ["part", "2", "Go deeper"],
    ["h", "One OSPF area or several?"],
    ["p", "A single area 0 is fine for most small and medium companies. Modern routers handle a large single area without trouble. Multiple areas start to pay off when the network has many sites, unstable WAN links (every flap triggers SPF in the whole area) or small branch routers. The real value of areas is not speed, it is containment: changes inside one area are hidden from the others behind a summary."],
    ["parts", [["Area 0 (backbone)", "Every other area must connect to it. Keep it stable: core and data centre"], ["ABR", "Area border router: the place where you summarise OSPF internal routes between areas (area range)"], ["Stub area", "No external (type 5) routes, the ABR sends a default instead. Good for branches with one exit"], ["Totally stubby", "Cisco extension: also no inter-area routes, only a default. Branch routers carry a tiny table"]]],
    ["cmd", "router ospf 1\n area 10 range 10.10.0.0 255.255.0.0\n area 10 stub no-summary", "On the ABR: summarise branch area 10 into one /16 and make it totally stubby. Every router in area 10 also needs area 10 stub"],
    ["h", "Summarisation needs an addressing plan"],
    ["p", "You can only summarise what is contiguous. If Hamburg uses 10.10.0.0/16 and Berlin 10.20.0.0/16, each site is one route for the rest of the company. If the Hamburg VLANs are spread over 10.10.x, 10.33.x and 172.16.x because they were added 'wherever space was free', summarisation is impossible and every VLAN is a route everywhere. Fixing the address plan later means renumbering, which is expensive. So the address plan is the first design document, before any router is configured."],
    ["warn", "A summary hides failures too. If one /24 inside the summary fails, other sites still see the /16 and send traffic, which is then dropped at the summarising router (by the automatic Null0 route of the summary). That is the price for stability; make sure monitoring catches the failed subnet."],
    ["h", "Redistribution: where protocols meet"],
    ["p", "Redistribution copies routes from one source (static, connected, another protocol, BGP) into OSPF. Each copied route becomes an external route. It is necessary at the internet edge, at a firewall that only speaks static routes, or during a migration. It is also the source of the worst routing loops, when routes go from protocol A into B at one router and back from B into A at another."],
    ["parts", [["Default metric", "Redistributed routes get metric 20 in OSPF, or 1 when they come from BGP, unless you set one"], ["Default type", "E2: the metric stays the same everywhere in the domain. E1 adds the internal cost, so routers prefer the nearest exit"], ["subnets keyword", "Older IOS redistributes only classful networks without it. The IOS XE 17.13 reference says subnets are included either way. Sources differ by release, so write it anyway: it is harmless and clear"], ["Rule 1", "Redistribute at one point if you can. Two points need tags and filters"], ["Rule 2", "Tag routes when they enter, and deny that tag when routes go the other way"]]],
    ["cmd", "route-map STATIC-TO-OSPF permit 10\n match ip address prefix-list FIREWALL-NETS\n set tag 100\n set metric-type type-1\n!\nrouter ospf 1\n redistribute static subnets route-map STATIC-TO-OSPF", "Only the listed networks, tagged, as E1. Never redistribute 'everything'"],
    ["h", "The internet edge: one, two or more providers"],
    ["parts", [["One line", "Cheapest. Any outage means the office is offline. Fine for very small sites with cloud-only work and mobile hotspots as plan B"],
      ["Two lines, default routes with tracking", "Primary line plus backup (often LTE or 5G). Outgoing traffic fails over automatically. Incoming services on the primary public IP are down during the outage. No BGP, no own address space needed. A common choice for small and medium offices"],
      ["Two providers with BGP", "Own public address block and own AS number, announced to both providers. Incoming and outgoing traffic survive an outage. Needs address space, an AS number, BGP skills and contracts with both providers"],
      ["SD-WAN", "Several lines per site under central policy; chooses the path per application. Usually bought as a managed service or with a vendor platform. Still depends on good addressing and routing behind it"]]],
    ["h", "BGP at the enterprise edge: the minimum you must know"],
    ["parts", [["eBGP / iBGP", "eBGP between different AS numbers (you and the provider), distance 20. iBGP inside one AS, distance 200"], ["Timers", "Keepalive 60 s, hold time 180 s by default on Cisco IOS. A dead provider path without interface down can take 3 minutes to detect, so many teams lower the timers or add BFD where the provider supports it"], ["What you receive", "Usually only a default route from each provider. A full internet table is rarely needed in an enterprise"], ["What you send", "Only your own prefix, enforced with an outbound prefix list. Without it, a mistake can announce routes from provider A to provider B, which is a route leak"]]],
    ["cmd", "ip prefix-list OWN-NETS seq 10 permit 198.51.100.0/24\n!\nrouter bgp 64512\n neighbor 203.0.113.1 remote-as 65001\n address-family ipv4\n  network 198.51.100.0 mask 255.255.255.0\n  neighbor 203.0.113.1 activate\n  neighbor 203.0.113.1 prefix-list OWN-NETS out", "Lab example with private AS numbers and documentation addresses. The network command needs an exact matching route in the table, often a static to Null0"],
    ["h", "Writing the decision down"],
    ["steps", ["Context: number of sites, critical applications, outage cost per hour, team skills",
      "Options: for example single area vs multi-area, tracking vs BGP at the edge",
      "Decision and reason in two or three sentences",
      "Consequences: what we accept (for example incoming services down during a line outage), what we must monitor, what must be tested yearly",
      "Owner and review date"]],
    ["tip", "In interviews for senior roles, answer design questions with 'it depends on' plus two concrete factors and a recommendation. 'For 12 branches with one exit each, I would use a totally stubby area per region, because...' shows judgement."],
    ["part", "3", "Practice"],
    ["steps", ["Draw an address plan for a company with headquarters, a data centre and four branches, one /16 per site, VLANs as /24 inside",
      "In the lab, put two branches in area 10, summarise with area range on the ABR and compare show ip route on a core router before and after",
      "Make area 10 totally stubby and count the routes on a branch router",
      "Redistribute a static route to a firewall network with a route map and a tag, check it as O E1 on another router",
      "Write a one-page decision record: two lines with tracking or two providers with BGP, for a 60-person engineering office"]],
    ["done", ["My address plan allows one summary per site", "I can explain stub vs totally stubby", "I redistribute only with a route map", "Decision record written"]],
    ["sum", ["Areas contain changes; area 0 stays stable", "Summaries need contiguous addresses", "Redistribute at one point, tag and filter", "Tracking for most offices, BGP when incoming services must survive", "Send only your own prefix to providers"]]
  ], quiz: [
    ["Where are OSPF internal routes summarised between areas?", ["On the area border router", "On any internal router", "Only on the DR", "On the access switch"], 0],
    ["What does a totally stubby area receive from its ABR?", ["Only a default route (plus its own area's routes)", "All external routes", "All inter-area routes but no default", "Nothing at all"], 0],
    ["Routes redistributed from static into OSPF without a metric get which metric by default?", ["20", "1", "110", "0"], 0],
    ["Why use an outbound prefix list towards each BGP provider?", ["To announce only your own prefix and avoid a route leak", "To speed up the keepalives", "To change the administrative distance", "Because BGP needs it to start"], 0],
    ["A 60-person office with cloud apps and no public servers. Usual edge design?", ["Primary line and LTE/5G backup with default routes and tracking", "Full internet table with BGP from three providers", "No default route", "OSPF with the provider"], 0]
  ]},

  { id: "rtops", title: "Running the routed network: monitoring, safe changes and migrations", level: "Senior", blocks: [
    ["part", "1", "Big picture"],
    ["one", "Designing a good routed network takes weeks; running it takes years. Operations means: you see problems before users call, every change can be undone, migrations happen without big-bang weekends, and the routers themselves are protected. This module is the day-to-day craft of a senior network engineer."],
    ["parts", [["See", "Logs, metrics and path probes, compared with a known baseline"], ["Change", "Small, planned, verified changes with a way back"], ["Migrate", "Move routes step by step, using administrative distance to control the order"], ["Protect", "Authenticated neighbours and a protected control plane"]]],
    ["part", "2", "Go deeper"],
    ["h", "Monitoring that catches routing problems"],
    ["parts", [["Adjacency logs", "OSPF logs neighbour up/down by default. log-adjacency-changes detail also logs every state step, which helps with cases like EXSTART loops"], ["Central syslog", "Send logs with timestamps (NTP!) to a central server and alert on neighbour down, duplicate router ID and track state changes"], ["Baseline numbers", "Number of OSPF neighbours, number of routes, CPU and memory per router. A sudden change in the route count is an early warning"], ["Path probes", "IP SLA probes or a monitoring system that measure loss and delay between sites, so you see a bad WAN line before users do"]]],
    ["cmd", "router ospf 1\n log-adjacency-changes detail\n!\nservice timestamps log datetime msec localtime show-timezone\nlogging host 10.1.50.20\nlogging trap informational", "Detailed neighbour logs, readable timestamps, sent to the central log server"],
    ["cmd", "R1# show ip route summary\nIP routing table name is default (0x0)\nRoute Source    Networks    Subnets     Replicates  Overhead    Memory (bytes)\nconnected       0           6           0           576         1824\nstatic          1           2           0           288         912\nospf 1          0           41          0           3936        12464\nTotal           1           49          0           4800        15200", "Shortened example. Keep the normal numbers in the documentation; 41 OSPF subnets today, 12 tomorrow is an incident"],
    ["h", "Safe changes on routers"],
    ["steps", ["Pre-check: save the outputs you will compare (show ip ospf neighbor, show ip route summary, show track)",
      "Safety net for remote work: reload in 15 before the change, so the router reboots to the saved configuration if you lock yourself out. Cancel with reload cancel when everything works",
      "Apply the exact commands from the change plan, not improvised ones",
      "Post-check: the same outputs again, plus a test from a user's point of view (traceroute from a client)",
      "Save the configuration only after the post-check, then update the documentation"]],
    ["cmd", "R1# reload in 15\nR1# configure terminal\n... change ...\nR1# show ip ospf neighbor\nR1# reload cancel\nR1# copy running-config startup-config", "If the session dies during the change, the router restarts with the old saved configuration after 15 minutes"],
    ["tip", "IOS XE also has configure replace with the archive feature, which rolls the running configuration back to a saved file without a reboot. Learn it in the lab before you rely on it in production."],
    ["h", "Migrations with administrative distance"],
    ["p", "Administrative distance lets you prepare a new routing source while the old one still carries traffic. Example: a company with 30 static routes moves to OSPF. Static routes have distance 1, OSPF 110. You can enable OSPF everywhere, check that all neighbours are FULL and all networks are in the OSPF database, and nothing changes for users, because the statics still win. Then you remove the static routes one site at a time. Each removal makes the OSPF route active for that site; if something is wrong, you put that one static route back."],
    ["steps", ["Enable OSPF on all routers; the statics still win (distance 1 vs 110)", "Verify: show ip ospf database contains every site network, show ip route <network> longer-prefixes shows the static as active", "Remove the statics for one site, test from users, wait a day", "Repeat site by site", "Last step: remove the old default static routes and let the default come from OSPF"]],
    ["warn", "This only works if the static and the OSPF route have exactly the same prefix. A static /16 and OSPF /24s are different prefixes: the /24s win at once, because the longest prefix is checked before the distance."],
    ["h", "Protecting the routing itself"],
    ["parts", [["Neighbour authentication", "OSPF can authenticate neighbours. MD5 is the classic option; newer IOS XE releases also support HMAC-SHA with key chains. Check your release, and use the strongest option all routers on the link support"], ["Passive by default", "No hellos on user VLANs, so nobody can form a neighbour with a laptop and inject routes"], ["Control plane policing", "Limits how much traffic of each kind reaches the router's CPU. Catalyst 9000 switches have a built-in default policy; on routers you often build one"], ["Management plane", "SSH only, management ACLs, AAA, no telnet. A router that anyone can configure is not a routing problem but a security incident"]]],
    ["h", "Working with the provider"],
    ["p", "When the internet or the WAN line fails, you need the facts ready before you call: circuit ID (Leitungs-ID or Vertragsnummer), the time the outage started, what you tested (interface status, ping to the provider gateway, IP SLA state), and the contact from the contract. The faster you give clean facts, the faster the provider's second level takes over."],
    ["h", "German team words"],
    ["parts", [["die Nachbarschaft", "OSPF adjacency: \"Die OSPF-Nachbarschaft zu Standort Hamburg ist down.\""], ["die Routing-Tabelle", "\"In der Routing-Tabelle fehlt das Netz 10.20.0.0/16.\""], ["der Leitungsausfall", "\"Wir haben einen Leitungsausfall beim Provider, das Backup über LTE ist aktiv.\""], ["das Wartungsfenster", "\"Die Änderung läuft im Wartungsfenster am Donnerstag ab 20 Uhr.\""], ["der Rückfallplan", "\"Der Rückfallplan: die alte statische Route wieder eintragen.\""], ["die Störungsmeldung", "\"Ich habe eine Störungsmeldung beim Provider aufgemacht, die Ticketnummer schicke ich gleich.\""]]],
    ["part", "3", "Practice"],
    ["steps", ["In the lab, enable log-adjacency-changes detail, break an MTU and read the state steps in the log",
      "Write down show ip route summary for your lab as a baseline, then remove one network and compare",
      "Do a change with reload in 5, lock yourself out on purpose (shut the interface you use), and watch the router come back",
      "Migrate a three-router lab from static routes to OSPF with the distance method, one router at a time",
      "Configure OSPF authentication on one link with the strongest method your image supports and verify the neighbour comes back",
      "Say in German: what failed, what you tested, what the provider must do (four sentences)"]],
    ["done", ["My lab has a written routing baseline", "I have used reload in and reload cancel", "I migrated statics to OSPF without an outage", "I can report a line outage to a provider in German"]],
    ["sum", ["Log neighbour changes centrally with good timestamps", "Know your normal route and neighbour counts", "reload in before risky remote changes", "Migrate by distance, same prefixes only", "Authenticate neighbours, passive by default, protect the CPU"]]
  ], quiz: [
    ["What does log-adjacency-changes detail add to the default logging?", ["Every neighbour state step, not only up and down", "Logging of all packets", "BGP route changes", "Nothing, it is the same"], 0],
    ["Why use reload in 15 before a remote change?", ["The router restarts with the saved configuration if you lose access", "It makes the change faster", "It saves the configuration automatically", "It disables OSPF for 15 minutes"], 0],
    ["During a static to OSPF migration, why do users notice nothing at first?", ["Static routes (distance 1) still beat OSPF routes (110) for the same prefix", "OSPF needs a reboot to start", "OSPF routes are always ignored at first", "Static routes are deleted automatically"], 0],
    ["The route count on a core router drops from 41 to 12 overnight. What is this?", ["An incident to investigate: neighbours or areas are missing", "Normal OSPF ageing", "A sign of better summarisation, no action needed", "A licence problem"], 0],
    ["Which setting stops a laptop on a user VLAN from forming an OSPF neighbour?", ["Passive interface on the user VLAN", "A higher OSPF cost", "HSRP preempt", "A longer dead interval"], 0]
  ]}

  ];
  add.forEach((m) => { if (!c.modules.some((x) => x.id === m.id)) c.modules.push(m); });
  c.hours = 20;
  const rank = { Foundation: 0, Professional: 1, Senior: 2 };
  c.modules = c.modules.map((m, i) => [m, i]).sort((a, b) => ((rank[a[0].level] ?? 0) - (rank[b[0].level] ?? 0)) || a[1] - b[1]).map((x) => x[0]);

  c.res = (c.res || []).concat([
    ["Cisco: IP Routing Commands, IOS XE 17.13 (redistribute, default metric)", "https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9200/software/release/17-13/command_reference/b_1713_9200_cr/ip_routing_commands.html"],
    ["Cisco: Redistribute connected networks into OSPF with the subnets keyword", "https://www.cisco.com/c/en/us/support/docs/ip/open-shortest-path-first-ospf/113339-ospf-connected-net.html"]
  ]);
})();

/* Routing depth road, part 3 (2026-12-06): capstone lab "Spedition Krueger GmbH" and 10 routing interview
   questions for ccna-route. This completes the routing road; ccna-services, ccna-security and ccna-auto are next.
   Facts checked 6 Dec 2026:
   - developer.cisco.com (CML 2.11 docs): CML-Free runs at most 5 network devices and, separately, 5 auxiliary
     nodes (Linux, Desktop, lab helper nodes). Unmanaged switch and external connector nodes do not count.
   - Cisco IOS XE 17.x IP SLA ICMP echo guide: frequency, threshold and timeout are optional settings; the
     search did not give a clear default, so the lab sets frequency and timeout explicitly and names no default.
   - OSPF, HSRP and tracking facts reuse the checks of part 1 and 2 above (HSRP preemption off by default,
     default priority 100, track objects with "track <n> ip sla <n> reachability"). */
(function () {
  const c = (window.COURSES || []).find((x) => x.id === "ccna-route");
  if (!c) return;
  c.hours = 24;
  c.short = "How a router forwards a packet, static routes with tracking, OSPFv2 and HSRP/VRRP in depth, a routing casebook, edge design and operations, a two-site capstone lab and interview practice.";

  const final = [

  { id: "rtcapstone", title: "Capstone lab: route the two sites of 'Spedition Krueger GmbH'", level: "Professional", blocks: [
    ["part", "1", "Big picture"],
    ["one", "A fictional freight company with a head office in Hamburg (two routers, two internet lines) and a branch in Bremen (one router, two WAN links to Hamburg). You build OSPF between the sites, give the office PCs a gateway that survives a router failure (HSRP), make the internet line fail over by itself (IP SLA and a tracked default route), then break it five times and fix it from show output. When you are done, every module of this course has a place in your own lab."],
    ["parts", [["R-HQ1", "Hamburg router 1: active HSRP gateway for VLAN 10, internet line A, main WAN link to Bremen"],
      ["R-HQ2", "Hamburg router 2: active HSRP gateway for VLAN 20, internet line B, backup WAN link to Bremen"],
      ["SW-HQ", "Hamburg switch: VLAN 10 (office) and VLAN 20 (dispatch), one trunk to each router"],
      ["R-BR", "Bremen router: branch LAN, one link to each Hamburg router"],
      ["R-ISP", "Stands for the internet provider. Its loopback 203.0.113.1 plays 'the internet' (203.0.113.0/24 is a documentation range, never used on the real internet)"]]],
    ["tip", "Tool: CML-Free fits exactly: five network devices plus up to five auxiliary nodes for the test PCs (Cisco DevNet docs for CML 2.11, checked Dec 2026). Packet Tracer also works for most of the lab, but not every version supports every command, especially IP SLA and object tracking. Type the command with ? first; if it is missing, do that stage in CML. Lab only: made-up names, no real company data."],
    ["part", "2", "Go deeper"],
    ["h", "Stage 1: the address plan"],
    ["parts", [["VLAN 10 BUERO Hamburg", "10.10.10.0/24, virtual gateway .1 (HSRP group 10), R-HQ1 .2, R-HQ2 .3"],
      ["VLAN 20 DISPO Hamburg", "10.10.20.0/24, virtual gateway .1 (HSRP group 20), R-HQ1 .2, R-HQ2 .3"],
      ["LAN Bremen", "10.20.10.0/24, gateway .1 on R-BR"],
      ["WAN HQ1 to BR", "10.255.0.0/30 (main link)"],
      ["WAN HQ2 to BR", "10.255.0.4/30 (backup link, higher OSPF cost)"],
      ["Link HQ1 to HQ2", "10.255.0.8/30 (transit link, so the two Hamburg routers are OSPF neighbours without using a user VLAN)"],
      ["Line A", "198.51.100.0/30, R-HQ1 .1, R-ISP .2"],
      ["Line B", "198.51.100.4/30, R-HQ2 .5, R-ISP .6"],
      ["Router IDs", "R-HQ1 1.1.1.1, R-HQ2 2.2.2.2, R-BR 3.3.3.3, set by hand"]]],
    ["steps", ["Check every mask by hand: usable hosts in /24 and /30, network and broadcast address of 10.255.0.4/30",
      "Draw the topology with every link, its subnet and which router is active for which VLAN",
      "Write down the planned path for three flows: office PC to Bremen, Bremen to the internet, dispatch PC to the internet"]],
    ["h", "Stage 2: interfaces and router on a stick"],
    ["cmd", "interface GigabitEthernet0/0\n no shutdown\ninterface GigabitEthernet0/0.10\n encapsulation dot1Q 10\n ip address 10.10.10.2 255.255.255.0\ninterface GigabitEthernet0/0.20\n encapsulation dot1Q 20\n ip address 10.10.20.2 255.255.255.0\n!\ninterface GigabitEthernet0/1\n description WAN zu R-BR (Hauptleitung)\n ip address 10.255.0.1 255.255.255.252\n ip ospf network point-to-point", "On R-HQ1. R-HQ2 is the same with .3 on the subinterfaces. Point-to-point on WAN links: no DR election, faster adjacency"],
    ["p", "On SW-HQ, the ports to R-HQ1 and R-HQ2 are trunks carrying VLAN 10 and 20; the PC ports are access ports. Test now: each router pings its neighbours on every directly connected subnet. Do not go on before all of them work. Routing never fixes a broken link."],
    ["h", "Stage 3: OSPF in one area"],
    ["cmd", "router ospf 1\n router-id 1.1.1.1\n passive-interface default\n no passive-interface GigabitEthernet0/1\n no passive-interface GigabitEthernet0/3\n network 10.0.0.0 0.255.255.255 area 0\n!\nR-HQ1# show ip ospf neighbor\nNeighbor ID     Pri   State           Dead Time   Address         Interface\n3.3.3.3           0   FULL/  -        00:00:36    10.255.0.2      GigabitEthernet0/1\n2.2.2.2           0   FULL/  -        00:00:33    10.255.0.10     GigabitEthernet0/3", "Passive by default, only the WAN and transit links send hellos. One network statement covers all 10.x interfaces; the Line A address 198.51.100.1 is not in it, so OSPF never talks to the provider"],
    ["cmd", "interface GigabitEthernet0/2\n ip ospf cost 100", "On R-HQ2 and on R-BR, on both ends of the backup link 10.255.0.4/30. Now Bremen to Hamburg prefers the main link; the backup carries traffic only if the main link fails"],
    ["steps", ["On R-BR: show ip route ospf. Both Hamburg VLANs must point to 10.255.0.1 (main link)",
      "Shut the main link on R-HQ1. After the dead interval (or at once, if the interface goes down) the routes move to 10.255.0.5",
      "Bring it back and check that the routes return to the main link"]],
    ["h", "Stage 4: HSRP for the Hamburg VLANs"],
    ["cmd", "interface GigabitEthernet0/0.10\n standby version 2\n standby 10 ip 10.10.10.1\n standby 10 priority 110\n standby 10 preempt\ninterface GigabitEthernet0/0.20\n standby version 2\n standby 20 ip 10.10.20.1\n standby 20 preempt\n!\nR-HQ1# show standby brief\n                     P indicates configured to preempt.\n                     |\nInterface   Grp  Pri P State   Active          Standby         Virtual IP\nGi0/0.10    10   110 P Active  local           10.10.10.3      10.10.10.1\nGi0/0.20    20   100 P Standby 10.10.20.3      local           10.10.20.1", "On R-HQ1. On R-HQ2 give group 20 priority 110 and leave group 10 at the default 100. Each router is active for one VLAN: both routers do useful work"],
    ["warn", "Preemption is off by default. Without 'standby preempt', the router with the higher priority does not take its role back after a reboot, and your planned traffic paths quietly change."],
    ["h", "Stage 5: internet with automatic failover"],
    ["cmd", "ip sla 1\n icmp-echo 203.0.113.1 source-interface GigabitEthernet0/2\n frequency 10\n timeout 2000\nip sla schedule 1 life forever start-time now\ntrack 1 ip sla 1 reachability\n!\nip route 203.0.113.1 255.255.255.255 198.51.100.2\nip route 0.0.0.0 0.0.0.0 198.51.100.2 track 1\n!\nrouter ospf 1\n default-information originate metric 10", "On R-HQ1 (Gi0/2 is Line A). The source interface and the /32 host route make the probe always test Line A, even after the default route is gone. Without them, the probe can follow the default learned from R-HQ2, succeed over Line B, and the route flaps"],
    ["cmd", "ip route 0.0.0.0 0.0.0.0 198.51.100.6\n!\nrouter ospf 1\n default-information originate metric 50", "On R-HQ2 (Line B). Without 'always', a router only originates a default while it has one in its own table. R-BR sees both, prefers metric 10 from R-HQ1, and switches to R-HQ2 when R-HQ1's tracked route disappears"],
    ["cmd", "interface GigabitEthernet0/0.10\n standby 10 track 1 decrement 20\n!\nR-HQ1# show track 1\nTrack 1\n  IP SLA 1 reachability\n  Reachability is Up\n    1 change, last change 00:12:40\n  Latest operation return code: OK\n  Latest RTT (millisecs) 1\n  Tracked by:\n    Static IP Routing 0\n    HSRP GigabitEthernet0/0.10 10", "When Line A fails, R-HQ1's priority drops from 110 to 90, R-HQ2 (100) takes over the office gateway, and office traffic goes straight to Line B instead of crossing the transit link"],
    ["p", "Lab shortcut: real companies use NAT so that the provider only sees their public addresses. NAT is part of the network services course. Here R-ISP simply gets static routes back to 10.0.0.0/8: one via 198.51.100.1 and a floating one via 198.51.100.5 with distance 10. Say this openly when you show the lab in an interview."],
    ["h", "Stage 6: test the paths"],
    ["steps", ["Office PC: tracert 203.0.113.1. First hop 10.10.10.2 (R-HQ1), then 198.51.100.2",
      "Dispatch PC: tracert 203.0.113.1. First hop 10.10.20.3 (R-HQ2), then Line B",
      "Bremen PC: tracert to an office PC and to 203.0.113.1. Both use the main link to R-HQ1",
      "Start a continuous ping from the office PC to 203.0.113.1, then shut R-ISP's interface towards Line A. Count the lost pings and explain the number (probe frequency, timeout, HSRP timers)",
      "Reload R-HQ1 during a continuous ping. Watch R-HQ2 take over and R-HQ1 take back group 10 after the reload (preempt)"]],
    ["h", "Stage 7: break it, fix it"],
    ["parts", [["MTU mismatch", "Set 'ip mtu 1400' on one end of the main WAN link. The neighbour hangs in EXSTART or EXCHANGE, traffic moves to the backup link. Find it with show ip ospf neighbor and show ip ospf interface, fix the MTU"],
      ["Forgotten no passive", "Remove 'no passive-interface GigabitEthernet0/3' on R-HQ2. The transit neighbour disappears. Which flows now take a longer path, and why does nothing fail completely?"],
      ["No preempt", "Remove 'standby 10 preempt' on R-HQ1 and reload it. R-HQ2 stays active for VLAN 10. Show it with show standby brief and explain why users notice nothing until R-HQ2 fails"],
      ["Flapping default", "Remove the /32 host route for 203.0.113.1 and the source-interface option of the probe, then fail Line A. show track 1 changes up and down every few seconds. Explain the loop: route removed, probe follows the OSPF default via R-HQ2 and Line B, probe succeeds, route back, probe fails again"],
      ["Duplicate router ID", "Set router-id 1.1.1.1 on R-BR too (a copied config) and clear ip ospf process. Read the log message about the duplicate router ID, see which neighbour fails, give R-BR its own ID back"]]],
    ["h", "Deliverables"],
    ["parts", [["Address plan and diagram", "Every subnet, every router ID, HSRP active router per VLAN, primary and backup paths"],
      ["Configs", "Final running-config of all five devices, passwords replaced with ****"],
      ["Failover protocol", "For each test in stage 6: what you did, what you expected, what happened, how many pings were lost"],
      ["Lessons learned", "The five faults: symptom, the command that showed it, the fix, how to prevent it"]]],
    ["part", "3", "Practice"],
    ["steps", ["Build the lab in about five sessions of two hours, one stage per session from stage 3 on",
      "Record a 3-minute video: Line A fails, you show show track, show ip route and show standby brief before and after",
      "Ask the KI tutor to review your address plan and your failover protocol like a senior network engineer",
      "Put it on your CV as 'Two-site routing lab: OSPFv2, HSRPv2 with object tracking, IP SLA dual-ISP failover, documented failover tests'"]],
    ["done", ["OSPF neighbours FULL on all three router links", "HSRP active router per VLAN as planned, preempt tested", "Line A failover works without a flapping default", "Five faults caused and fixed from show output", "Configs and failover protocol saved without passwords"]],
    ["sum", ["Plan addresses and paths before configuring", "OSPF: passive by default, point-to-point on WAN links, cost steers the path", "HSRP: priority plus preempt, track the uplink", "Tracked default with a host route for the probe target", "Test every failover and write down what you saw"]]
  ], quiz: [
    ["Why does the lab add a /32 host route for the probe target 203.0.113.1 via Line A?", ["So the probe always tests Line A, even after the tracked default route is removed", "Because IP SLA cannot use a default route", "To make OSPF advertise the internet", "To speed up HSRP"], 0],
    ["R-HQ2 has 'default-information originate' without 'always'. When does it advertise a default route?", ["Only while it has a default route in its own routing table", "Always, even without a default", "Only when R-HQ1 is down", "Never, it needs 'always'"], 0],
    ["After R-HQ1 reloads, R-HQ2 stays active for VLAN 10 although R-HQ1 has priority 110. Most likely cause?", ["Preemption is not configured on R-HQ1", "The virtual IP is wrong", "OSPF is passive on the VLAN", "HSRP version 2 has no priorities"], 0],
    ["How many network devices can CML-Free run at the same time (CML 2.11, Dec 2026)?", ["5, plus up to 5 auxiliary nodes in a separate pool", "20", "Unlimited", "5 in total, PCs included"], 0]
  ]},

  { id: "rtinterview", title: "Routing interview: 10 questions with model answers", level: "Professional", blocks: [
    ["part", "1", "Big picture"],
    ["one", "Routing questions in support and junior network interviews test whether you can follow one packet through the network, read a routing table, and keep the network running when a link fails. Shape every answer the same way: the idea in one sentence, how it works, how you check it, what goes wrong. Use the Spedition Krueger lab as your example."],
    ["part", "2", "Go deeper"],
    ["h", "1. How does a router choose the route for a packet?"],
    ["p", "It looks for the longest matching prefix first: a /24 beats a /16 beats the default route, whatever the source. Only when two sources offer exactly the same prefix does administrative distance decide, and inside one protocol the lowest metric wins. I check it with show ip route followed by the destination address, which shows the entry that is really used."],
    ["h", "2. What is administrative distance? Give some values."],
    ["p", "It is how much the router trusts a source of routes; lower is better. Connected 0, static 1, eBGP 20, OSPF 110, iBGP 200. It matters for floating static routes: a static route with distance 120 stays out of the table while OSPF has the same prefix and comes in when OSPF loses it."],
    ["h", "3. OSPF neighbours are stuck in EXSTART. What do you check?"],
    ["p", "EXSTART and EXCHANGE are where the routers swap database descriptions, and the classic cause is an MTU mismatch on the link. I compare show ip ospf interface on both sides and fix the MTU. For neighbours that never get past INIT or never appear, I check hello and dead timers, area, subnet and mask, authentication, and passive interfaces."],
    ["h", "4. Why does OSPF elect a DR, and why do you use point-to-point on WAN links?"],
    ["p", "On a shared segment with many routers, the DR collects and shares the database so every router does not need a full adjacency with every other one. On a link with only two routers that brings nothing, so I set the network type to point-to-point: no election, no waiting, faster adjacency. Both ends must use the same type."],
    ["h", "5. What is a floating static route and what problem does tracking solve?"],
    ["p", "A static route with a higher distance than the main route, so it is only used when the main route disappears. The weak point: a static route stays in the table as long as its exit interface is up, even if the provider behind it is broken. With IP SLA and object tracking the router pings a target behind the line and removes the route when the pings fail. Important: give the probe a host route through the line it tests, or it will follow the backup and the route flaps."],
    ["h", "6. How does HSRP work, and what happens after a reboot?"],
    ["p", "Two routers share a virtual IP and a virtual MAC that the PCs use as their gateway. The active router answers, the standby router listens to hellos and takes over when they stop. Preemption is off by default, so after a reboot the router with the higher priority stays standby unless preempt is configured. I also track the uplink so a router with a dead internet line hands the gateway role over."],
    ["h", "7. Branch users can reach the internet but not the file server in head office. How do you troubleshoot?"],
    ["p", "The internet works, so the client, the gateway and the branch router are basically fine. I traceroute from the branch to the server and look where it stops. Then I check the route in both directions: does the branch router have a route to the server subnet, and does the head office have a route back to the branch subnet? Many 'one-way' problems are a missing return route or a firewall that sees only one direction of the traffic."],
    ["h", "8. A traceroute shows the same two routers again and again. What is it?"],
    ["p", "A routing loop: router A sends the packet to B, B sends it back to A, until the TTL reaches zero. Typical causes are two static routes pointing at each other, or a static route that disagrees with the dynamic protocol. I look at show ip route for the destination on both routers and fix the one that is wrong."],
    ["h", "9. How does a branch router learn the default route in an OSPF network?"],
    ["p", "The edge router has a default route, often static to the provider, and advertises it into OSPF with default-information originate. Without 'always' it advertises the default only while it has one itself, which is what you want with a tracked route: when the line dies the advertisement stops and the other edge router's default takes over. With two edge routers I use different metrics to choose the primary."],
    ["h", "10. How would you move a network from static routes to OSPF without an outage?"],
    ["p", "Use administrative distance. Enable OSPF everywhere while the static routes stay: they have distance 1 and still win, so nothing changes for users. Check that all neighbours are FULL and all networks are in the OSPF database. Then remove the static routes site by site, test each time, and keep the removed lines as the rollback. This works only if the static and OSPF prefixes are exactly the same."],
    ["h", "German phrases for the interview"],
    ["parts", [["Die OSPF-Nachbarschaft hing im Zustand EXSTART, weil die MTU nicht gepasst hat.", "The OSPF neighbourship was stuck in EXSTART because the MTU did not match."],
      ["Die Standardroute wird über IP SLA überwacht.", "The default route is monitored with IP SLA."],
      ["Ich prüfe die Route in beiden Richtungen, also auch den Rückweg.", "I check the route in both directions, including the return path."],
      ["Im Labor habe ich zwei Standorte mit OSPF und HSRP verbunden.", "In the lab I connected two sites with OSPF and HSRP."]]],
    ["part", "3", "Practice"],
    ["steps", ["Answer each question out loud in under 2 minutes; record yourself",
      "Add one example from the Spedition Krueger lab to every answer",
      "Draw question 1 on paper: a routing table with a /16, a /24 and a default, and three destination addresses",
      "Ask the KI tutor to interview you with these questions and one follow-up each",
      "Answer questions 5 and 7 in German"]],
    ["done", ["I can answer all 10 without reading", "Every answer has a lab example", "I practised two answers in German"]],
    ["sum", ["Longest prefix first, then distance, then metric", "Stuck in EXSTART: think MTU", "Track what is behind the line, not only the interface", "HSRP needs preempt to take the role back", "Always check the return path"]]
  ], quiz: [
    ["A router has 10.0.0.0/8 via OSPF and 10.1.1.0/24 via a static route. Where does a packet to 10.1.1.20 go?", ["Via the static /24, because the longest prefix wins first", "Via OSPF, because it is dynamic", "It is load-balanced", "Via the default route"], 0],
    ["Which route source has administrative distance 110 on Cisco routers?", ["OSPF", "eBGP", "Static", "Connected"], 0],
    ["Branch users reach the internet but not a head office server. A good first idea?", ["Check the route back from head office to the branch subnet", "Replace the branch router", "Restart the user's PC", "Disable OSPF"], 0],
    ["'die Rückroute' or 'der Rückweg' in a network ticket means...", ["The return path", "The rollback plan", "The default route", "The backup line"], 0]
  ]}

  ];
  final.forEach((m) => { if (!c.modules.some((x) => x.id === m.id)) c.modules.push(m); });

  c.res = (c.res || []).concat([
    ["Cisco DevNet: Cisco Modeling Labs Free (CML 2.11)", "https://developer.cisco.com/docs/modeling-labs/cml-free/"],
    ["Cisco: Configuring IP SLAs ICMP Echo Operations, IOS XE 17.x", "https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-addressing/b-ip-addressing/m_sla_icmp_echo.html"]
  ]);
})();
