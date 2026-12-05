/* Routing depth road, part 1 (backlog: Depth programme, item "CCNA routing, services, security, automation").
   2026-12-05: marks the three original "ccna-route" modules as Foundation and adds 1 Foundation module
   (how a router forwards one packet) and 3 Professional modules (static routing in depth with IP SLA tracking,
   OSPF in depth, first-hop redundancy in depth).
   Still open for this item: routing casebook, 2 Senior modules, capstone lab and 10 interview questions for
   ccna-route; then the same road for ccna-services, ccna-security and ccna-auto.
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
