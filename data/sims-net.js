/* Simulations for the networking courses (compact format, unpacked by data/sims-place.js). Written for this app.
   Step: [from, to, msg, note, {actorIndex: "status"}?, bad?] */
Object.assign(window.SIMS = window.SIMS || {}, {
  netticket: { t: "A network ticket from call to fix", s: "'The internet is slow on the 2nd floor'", a: ["User", "Service desk", "Floor switch", "Network team"], p: "net/netjob", st: [
    [0, 1, "Call: slow internet", "A user reports slow internet. The agent asks: only you or everyone on the floor? Since when?", { 1: "Scope: whole floor" }],
    [1, 1, "Check monitoring", "Monitoring shows the floor switch uplink at 100 % since 09:00."],
    [1, 2, "Look at the uplink", "The agent reads the interface counters: high utilisation, no errors.", { 2: "Uplink 100 %" }],
    [1, 3, "Escalate with evidence", "Ticket to the network team: scope, time, utilisation graph, no errors seen."],
    [3, 2, "Find the source", "A backup job copies to a share over this uplink every morning. It is moved to the night.", { 2: "Uplink 30 %" }],
    [1, 0, "Resolved + note", "The agent informs the users and writes the cause into the ticket."]
  ], c: ["What is the first question for 'the internet is slow'?", ["Which browser do you use?", "Only you, or others too, and since when?", "Did you restart the router at home?"], 1] },

  encap: { t: "Encapsulation down the layers", s: "Each layer adds its own header", a: ["Application", "Transport (TCP)", "Network (IP)", "Data link (Ethernet)"], p: "net/models", st: [
    [0, 0, "HTTP data", "The browser creates the request: GET /index.html."],
    [0, 1, "Add ports", "TCP adds source port 51000 and destination port 443: now it is a segment.", { 1: "Segment" }],
    [1, 2, "Add IP addresses", "IP adds source 10.10.10.23 and destination 203.0.113.80: a packet.", { 2: "Packet" }],
    [2, 3, "Add MAC addresses", "Ethernet adds the MAC of the PC and of the gateway, plus a checksum: a frame.", { 3: "Frame" }],
    [3, 3, "Bits on the wire", "The network card sends the frame as electrical or radio signals (layer 1). At the other end each layer removes its own header again."]
  ], c: ["Which header holds the port numbers?", ["IP", "TCP/UDP", "Ethernet"], 1] },

  slaac: { t: "IPv6: a laptop gives itself an address", s: "Link-local, router advertisement, SLAAC", a: ["Laptop", "Router"], p: "net/ipv6", st: [
    [0, 0, "fe80:: address", "The laptop first creates a link-local address (fe80::/64). It works only on this link.", { 0: "fe80::1a2b..." }],
    [0, 0, "Duplicate check", "With Duplicate Address Detection it checks that no one else uses that address."],
    [0, 1, "Router Solicitation", "It asks all routers on the link: 'Who is the router here?'"],
    [1, 0, "Router Advertisement", "The router answers with the network prefix 2001:db8:10::/64 and that it is the default gateway."],
    [0, 0, "Build global address", "The laptop combines the prefix with its own interface ID (SLAAC).", { 0: "2001:db8:10::1a2b..." }],
    [0, 1, "Traffic via router", "It can now reach the internet. DNS comes from the RA options or from DHCPv6."]
  ], c: ["Which address does every IPv6 interface have automatically?", ["A link-local fe80:: address", "A 169.254 address", "A public IPv4 address"], 0] },

  iosmodes: { t: "Cisco IOS: from login to saved config", s: "The modes every admin moves through", a: ["User EXEC >", "Privileged EXEC #", "Global config", "Interface config"], p: "net/cli", st: [
    [0, 1, "enable", "From user mode you enter privileged mode (password if set). Now show commands give everything."],
    [1, 2, "configure terminal", "Global configuration: settings for the whole device, like the hostname."],
    [2, 3, "interface g0/1", "Interface mode: settings for one port."],
    [3, 3, "no shutdown", "The interface is enabled; description and IP address are set here too.", { 3: "g0/1 up" }],
    [3, 1, "end", "Back to privileged mode. The change is in the running-config (RAM) only."],
    [1, 1, "copy run start", "Saved to the startup-config (NVRAM). Without this the change is lost after a reload.", { 1: "Saved" }]
  ], c: ["Where does a change live until you run copy run start?", ["In NVRAM", "Only in the running-config in RAM", "On the TFTP server"], 1] },

  stproot: { t: "Spanning Tree elects a root bridge", s: "Lowest bridge ID wins, loops are blocked", a: ["SW1 (32768, MAC ...aa)", "SW2 (4096)", "SW3 (32768, MAC ...cc)"], p: "ccna-switch/stp", st: [
    [0, 0, "I am root?", "At start every switch claims to be root and sends BPDUs with its bridge ID (priority + MAC)."],
    [1, 0, "BPDU: root 4096", "SW2 has the lowest priority (4096), so its BPDU is better.", { 1: "Root bridge" }],
    [0, 2, "Forward SW2's BPDU", "SW1 and SW3 accept SW2 as root and forward its BPDUs."],
    [2, 2, "Choose root port", "Each switch picks the port with the lowest cost to the root as its root port.", { 0: "Root port to SW2", 2: "Root port to SW2" }],
    [0, 2, "Block one link", "On the SW1 to SW3 link one port becomes blocking, so there is no loop.", { 2: "Port to SW1 blocking" }, true]
  ], c: ["Which switch becomes root bridge?", ["The one with the highest MAC", "The one with the lowest bridge ID (priority, then MAC)", "The oldest switch"], 1] },

  native: { t: "Native VLAN mismatch on a trunk", s: "Why untagged frames land in the wrong VLAN", a: ["PC VLAN 1 side", "SW1 (native 1)", "SW2 (native 99)", "VLAN 99 users"], p: "ccna-switch/vlan-deep", st: [
    [0, 1, "Frame in VLAN 1", "A frame in VLAN 1 reaches SW1."],
    [1, 2, "Sent UNTAGGED", "VLAN 1 is SW1's native VLAN, so the frame goes over the trunk without a tag."],
    [2, 2, "No tag = native 99", "SW2 thinks untagged frames belong to its native VLAN 99.", { 2: "Wrong VLAN" }, true],
    [2, 3, "Leaks into VLAN 99", "The frame ends up in another VLAN. CDP logs 'native VLAN mismatch'."],
    [1, 2, "Fix: same native VLAN", "Set the same unused native VLAN on both ends, and allow only needed VLANs on the trunk.", { 1: "native 999", 2: "native 999" }]
  ], c: ["How are native VLAN frames sent on an 802.1Q trunk?", ["Tagged", "Untagged", "Encrypted"], 1] },

  bpduguard: { t: "BPDU Guard stops a rogue switch", s: "PortFast for PCs, protection against loops", a: ["Access switch Gi0/7", "User's desk", "Small switch from home"], p: "ccna-switch/stp-deep", st: [
    [0, 0, "PortFast + BPDU Guard", "Access ports for PCs use PortFast (no 30 s wait) and BPDU Guard.", { 0: "Forwarding" }],
    [1, 0, "PC traffic", "A normal PC never sends BPDUs. Everything works."],
    [2, 0, "BPDU received!", "Someone plugs in a small switch from home, which sends BPDUs.", null, true],
    [0, 0, "err-disabled", "BPDU Guard shuts the port immediately, before a loop can happen.", { 0: "err-disabled" }],
    [0, 0, "Recover", "After removing the device the admin re-enables the port (shutdown / no shutdown) or uses errdisable recovery.", { 0: "Forwarding" }]
  ], c: ["What does BPDU Guard do when a BPDU arrives on the port?", ["Makes it root", "Puts the port into err-disabled", "Ignores it"], 1] },

  lacp: { t: "LACP builds an EtherChannel", s: "Two links, one logical link", a: ["SW1 (active)", "SW2 (passive)"], p: "ccna-switch/ec-ps", st: [
    [0, 1, "LACPDU", "SW1 (mode active) starts sending LACP packets on both links."],
    [1, 0, "LACPDU", "SW2 (mode passive) answers. Both compare speed, duplex and VLAN settings."],
    [0, 0, "Settings match", "All member ports have the same settings, so they can bundle.", { 0: "Po1 forming" }],
    [0, 1, "Po1 up", "Both links act as one Port-channel. STP sees one link, so nothing is blocked.", { 0: "Po1 up (2 links)", 1: "Po1 up (2 links)" }],
    [0, 1, "Link 2 fails", "One cable breaks: traffic moves to the remaining link without an STP change.", { 0: "Po1 up (1 link)" }]
  ], c: ["Which LACP mode pair forms a channel?", ["passive / passive", "active / passive", "on / active"], 1] },

  wifi8021x: { t: "Wi-Fi login with 802.1X", s: "WPA2/WPA3-Enterprise with a RADIUS server", a: ["Laptop", "Access point", "RADIUS (NPS)", "DHCP"], p: "ccna-switch/wlan", st: [
    [0, 1, "Associate to Corp-WLAN", "The laptop finds the SSID and associates with the access point."],
    [1, 0, "EAP: who are you?", "Before any network access, the AP starts 802.1X and asks for identity."],
    [0, 2, "Certificate / credentials", "The laptop proves itself (certificate or user login) inside an encrypted EAP tunnel; the AP just relays to RADIUS."],
    [2, 1, "Access-Accept + key", "RADIUS checks the account and group and sends Access-Accept with key material (and maybe a VLAN).", { 2: "Accepted" }],
    [1, 0, "4-way handshake", "Laptop and AP derive the encryption keys.", { 0: "Encrypted" }],
    [0, 3, "DHCP", "Only now the laptop gets an IP address and can work."]
  ], c: ["Who decides if a user may join an 802.1X network?", ["The access point alone", "The RADIUS server", "The DHCP server"], 1] },

  loopcase: { t: "Incident: a loop takes down a floor", s: "Broadcast storm and how it is stopped", a: ["Meeting room", "Access switch", "Core switch", "Admin"], p: "ccna-switch/swcases", st: [
    [0, 1, "Cable patched twice", "Someone connects both ends of a cable into two wall ports in the same room."],
    [1, 2, "Broadcast storm", "Broadcasts circle endlessly; CPU and links go to 100 %. The whole floor stops.", { 1: "100 % CPU" }, true],
    [3, 1, "Find the port", "The admin sees huge broadcast counters and MAC flapping on two ports."],
    [3, 1, "Shut one port", "Shutting one port stops the storm immediately.", { 1: "Stable" }],
    [3, 1, "Prevent", "Turn on BPDU Guard and storm control on all access ports, and write the post-incident note."]
  ], c: ["Which feature would have stopped this loop at once?", ["DHCP snooping", "BPDU Guard / STP on access ports", "NTP"], 1] },

  campus: { t: "A packet through a campus network", s: "Access, distribution, core", a: ["PC (VLAN 10)", "Access switch", "Distribution (L3)", "Core", "Server"], p: "ccna-switch/swdesign", st: [
    [0, 1, "Frame to gateway", "The PC sends to its default gateway, an SVI on the distribution switch."],
    [1, 2, "Trunk uplink", "The access switch only switches: VLAN tag on the uplink trunk."],
    [2, 2, "Route at L3 boundary", "The distribution layer routes between VLANs; this is the Layer 3 boundary.", { 2: "SVI VLAN 10 to routed" }],
    [2, 3, "Fast transport", "The core only forwards fast and redundant, no policies here."],
    [3, 4, "Data centre", "The packet arrives at the server block."]
  ], c: ["Where is the Layer 3 boundary in this design?", ["Access", "Distribution", "Server"], 1] },

  netchange: { t: "A safe network change", s: "Plan, approve, backup, change, verify", a: ["Engineer", "Change board", "Switch", "Monitoring"], p: "ccna-switch/swops", st: [
    [0, 1, "Change request", "Plan: what, why, risk, test, rollback, time window (Saturday 22:00)."],
    [1, 0, "Approved", "The change board approves the normal change."],
    [0, 2, "Backup config", "Before touching anything: save the running config to the backup server.", { 2: "Backup saved" }],
    [0, 2, "Apply change", "Apply exactly the planned commands."],
    [3, 0, "All green?", "Check monitoring and test from a client. If not OK within 15 minutes: rollback.", { 3: "All links up" }],
    [0, 1, "Close change", "Document the result in the change and the network documentation."]
  ], c: ["What must exist BEFORE a network change starts?", ["A rollback plan and a config backup", "A new switch", "A user ticket"], 0] },

  netbuild: { t: "Capstone: bring up a small office network", s: "From empty switch to working clients", a: ["Engineer", "Switch", "Router", "Client PC"], p: "ccna-switch/netcapstone", st: [
    [0, 1, "VLANs + access ports", "Create VLAN 10 (staff) and 20 (guests), assign the access ports.", { 1: "VLAN 10, 20" }],
    [0, 1, "Trunk to router", "The uplink to the router becomes a trunk for VLAN 10 and 20."],
    [0, 2, "Subinterfaces + DHCP", "Router-on-a-stick: one subinterface per VLAN as gateway, DHCP pools for both.", { 2: "Gateways .1" }],
    [3, 2, "DHCP + ping gateway", "A staff PC gets 10.10.10.x and pings its gateway.", { 3: "10.10.10.101" }],
    [3, 3, "Guest isolation test", "From the guest VLAN the staff network must NOT be reachable (ACL).", null, true],
    [0, 0, "Document", "Write the IP plan, port list and config backup into the project repo."]
  ], c: ["How do two VLANs talk to each other in this design?", ["Through the switch alone", "Through the router subinterfaces", "They cannot"], 1] },

  netintv: { t: "An interview question, answered well", s: "'A user cannot reach the internet. What do you do?'", a: ["Interviewer", "You"], p: "ccna-switch/netinterview", st: [
    [0, 1, "The question", "The interviewer asks a classic troubleshooting question."],
    [1, 0, "Clarify", "You ask: one user or many? Wired or Wi-Fi? Since when? This shows method."],
    [1, 0, "Bottom-up steps", "Link, IP (169.254?), gateway ping, 8.8.8.8, DNS (nslookup), proxy or VPN."],
    [1, 0, "Escalate with evidence", "If many users: check monitoring, then escalate with the results."],
    [0, 1, "Follow-up: ping works, names fail?", "You answer: DNS. Check the DNS server in ipconfig /all, test with nslookup."],
    [0, 0, "Good impression", "Structured, honest, evidence-based answers beat long lists of tools.", { 0: "Strong answer" }]
  ], c: ["What makes an interview troubleshooting answer strong?", ["Naming many tools", "Clarifying, then a clear order of checks, then escalation", "Saying 'restart the PC'"], 1] },

  fwd1: { t: "A router forwards one packet", s: "What changes and what stays the same", a: ["Frame from PC", "Router", "Next hop router"], p: "ccna-route/fwd", st: [
    [0, 1, "Frame arrives", "The frame's destination MAC is the router's interface, so the router takes it."],
    [1, 1, "Remove frame, read IP", "The Ethernet header is removed. The router reads the destination IP."],
    [1, 1, "Lookup + TTL - 1", "Routing table lookup finds the next hop. TTL is reduced by 1 (0 = dropped).", { 1: "TTL 63" }],
    [1, 1, "New frame", "A new Ethernet frame is built with the next hop's MAC (from ARP). IP addresses stay the same."],
    [1, 2, "Forward", "The packet leaves on the exit interface."]
  ], c: ["What changes at every router hop?", ["Source and destination IP", "MAC addresses and TTL", "The TCP port"], 1] },

  ospfstates: { t: "OSPF neighbours become Full", s: "Down, Init, 2-Way, ExStart, Exchange, Loading, Full", a: ["R1", "R2"], p: "ccna-route/ospf", st: [
    [0, 1, "Hello", "R1 sends Hellos (multicast 224.0.0.5) with area, timers and its router ID.", { 1: "Init" }],
    [1, 0, "Hello (sees R1)", "R2 lists R1 in its Hello: both see each other.", { 0: "2-Way", 1: "2-Way" }],
    [0, 1, "DBD (ExStart/Exchange)", "They agree who leads and exchange database summaries (DBD).", { 0: "Exchange", 1: "Exchange" }],
    [1, 0, "LSR / LSU", "Each asks for the LSAs it misses and receives them.", { 0: "Loading", 1: "Loading" }],
    [0, 1, "LSAck", "Databases are equal.", { 0: "Full", 1: "Full" }],
    [0, 0, "SPF", "Each router runs SPF and installs the best routes."]
  ], c: ["Which Hello settings must match to form a neighbourship?", ["Hostname", "Area, timers, subnet (and authentication)", "Router ID"], 1] },

  hsrp: { t: "HSRP: the gateway fails over", s: "One virtual gateway, two routers", a: ["PCs (gw 10.1.1.1)", "R1 Active", "R2 Standby"], p: "ccna-route/fhrp", st: [
    [0, 1, "To virtual gateway", "PCs use the virtual IP 10.1.1.1 and its virtual MAC. R1 is active and answers.", { 1: "Active", 2: "Standby" }],
    [1, 2, "Hellos", "R1 and R2 exchange hellos every 3 seconds."],
    [1, 1, "R1 fails", "R1 loses power.", { 1: "Down" }, true],
    [2, 2, "Hold time expires", "After 10 seconds without hellos R2 becomes active.", { 2: "Active" }],
    [2, 0, "Gratuitous ARP", "R2 announces the same virtual MAC so the switches update their tables. PCs change nothing."]
  ], c: ["Do PCs need a new gateway setting after HSRP failover?", ["Yes", "No, the virtual IP and MAC move", "Only after reboot"], 1] },

  noreturn: { t: "Incident: no route back", s: "Ping works one way only", a: ["User 10.20.1.5", "Branch router", "HQ router", "Server 10.10.5.9"], p: "ccna-route/casebook", st: [
    [0, 3, "Request arrives", "A new branch network 10.20.1.0/24 can send to the server.", { 3: "Got request" }],
    [3, 2, "Reply to 10.20.1.5", "The server replies via its gateway, the HQ router."],
    [2, 2, "No route!", "HQ has no route for 10.20.1.0/24, so it sends the reply to its default route (internet).", { 2: "No route" }, true],
    [2, 1, "Add route / OSPF", "Fix: add the branch network to OSPF (or a static route at HQ).", { 2: "10.20.1.0/24 via branch" }],
    [3, 0, "Reply arrives", "Traffic works both ways. Lesson: always check the return path."]
  ], c: ["Ping goes out but no reply comes back. Check first:", ["The return route", "The monitor", "The DNS name"], 0] },

  floating: { t: "Floating static route: backup via LTE", s: "A worse route that waits for the good one to fail", a: ["Branch router", "Fibre (AD 1)", "LTE backup (AD 200)", "HQ"], p: "ccna-route/static-deep", st: [
    [0, 1, "Primary route", "Two static routes to HQ: via fibre (administrative distance 1) and via LTE (AD 200). Only the best is installed.", { 0: "Uses fibre" }],
    [0, 3, "Traffic via fibre", "Normal traffic takes the fibre."],
    [1, 1, "Fibre down", "The fibre interface goes down; its route is removed.", { 1: "Down" }, true],
    [0, 2, "Backup installed", "The floating route with AD 200 is now the best and appears in the table.", { 0: "Uses LTE" }],
    [1, 0, "Fibre back", "When fibre returns, its AD 1 route wins again automatically.", { 0: "Uses fibre" }]
  ], c: ["What makes a static route 'floating'?", ["A higher administrative distance", "A lower metric", "A longer prefix"], 0] },

  drbdr: { t: "OSPF DR and BDR election", s: "On a shared segment, not everyone talks to everyone", a: ["R1 (prio 1, RID 1.1.1.1)", "R2 (prio 100)", "R3 (prio 1, RID 3.3.3.3)"], p: "ccna-route/ospf-deep", st: [
    [1, 1, "Highest priority", "R2 has the highest interface priority (100): it becomes the DR.", { 1: "DR" }],
    [2, 2, "Tie: highest RID", "R1 and R3 both have priority 1, so the higher router ID wins: R3 becomes BDR.", { 2: "BDR" }],
    [0, 1, "Full with DR", "R1 (DROTHER) forms Full adjacency only with DR and BDR.", { 0: "DROTHER" }],
    [0, 2, "2-Way with each other", "DROTHERs stay in 2-Way with each other: fewer LSAs on the segment."],
    [1, 1, "No preemption", "If a router with higher priority joins later, it does not take over until the DR fails."]
  ], c: ["Two routers have the same priority. Who becomes DR?", ["Lowest router ID", "Highest router ID", "The first one booted always"], 1] },

  vrrptrack: { t: "VRRP with uplink tracking", s: "Failover when the internet link, not the router, dies", a: ["PCs", "R1 (prio 110)", "R2 (prio 100)", "ISP"], p: "ccna-route/fhrp-deep", st: [
    [0, 1, "Gateway R1", "R1 is master with priority 110 and tracks its uplink to the ISP.", { 1: "Master" }],
    [1, 3, "Uplink fails", "R1's ISP link goes down, but R1 itself is still up.", null, true],
    [1, 1, "Priority - 20", "Tracking lowers R1's priority to 90.", { 1: "prio 90" }],
    [2, 2, "Preempt", "R2 (100) is now higher and takes over as master (preemption on).", { 2: "Master" }],
    [0, 2, "Traffic via R2", "Users keep internet access via R2's uplink."]
  ], c: ["Why track the uplink?", ["To fail over when the router is up but its internet link is down", "To save power", "To speed up DHCP"], 0] },

  mtucase: { t: "Incident: OSPF stuck in Exchange", s: "An MTU mismatch", a: ["R1 (MTU 1500)", "R2 (MTU 1400)"], p: "ccna-route/rtcases", st: [
    [0, 1, "Hellos OK", "The routers see each other (2-Way)."],
    [0, 1, "DBD with MTU 1500", "In ExStart/Exchange the database description carries the interface MTU."],
    [1, 1, "MTU mismatch", "R2 rejects it: its MTU is 1400. The neighbour hangs in ExStart/Exchange.", { 1: "Stuck: ExStart" }, true],
    [1, 1, "Fix MTU", "Set the same IP MTU on both interfaces.", { 1: "MTU 1500" }],
    [0, 1, "Full", "Now the exchange completes and routes appear.", { 0: "Full", 1: "Full" }]
  ], c: ["An OSPF neighbour stays in ExStart/Exchange. Typical cause?", ["MTU mismatch", "Wrong hostname", "No DNS"], 0] },

  summary: { t: "Route summarisation at the area border", s: "Small tables, local problems stay local", a: ["Area 1 routers", "ABR", "Area 0 backbone"], p: "ccna-route/design", st: [
    [0, 1, "40 /24 routes", "Area 1 has 40 networks 10.1.0.0/24 to 10.1.39.0/24."],
    [1, 1, "Summarise", "The ABR advertises one summary 10.1.0.0/16 into area 0.", { 1: "1 summary" }],
    [1, 2, "One route", "Backbone routers have one entry instead of 40."],
    [0, 0, "A /24 flaps", "A link in area 1 goes up and down.", null, true],
    [1, 2, "Nothing changes", "The summary stays the same, so the backbone does not recalculate. The problem stays local."]
  ], c: ["What is a benefit of summarisation?", ["More routes", "Smaller tables and fewer recalculations", "No need for areas"], 1] },

  dualisp: { t: "Internet edge with two ISPs", s: "Default route with tracking (IP SLA)", a: ["Office", "Edge router", "ISP A", "ISP B"], p: "ccna-route/rtdesign", st: [
    [1, 2, "Probe 8.8.8.8 via A", "An IP SLA probe pings a reliable address through ISP A every few seconds.", { 1: "Track A: up" }],
    [0, 2, "Default via A", "The default route via ISP A is tied to the track."],
    [2, 2, "ISP A loses upstream", "ISP A's link is up but nothing behind it answers.", null, true],
    [1, 1, "Track down", "The probe fails, the tracked default route is removed.", { 1: "Track A: down" }],
    [0, 3, "Default via B", "The floating default via ISP B takes over."]
  ], c: ["Why use IP SLA tracking instead of just interface state?", ["The link can be up while the ISP path is broken", "It is required by law", "It encrypts traffic"], 0] },

  nocalert: { t: "From alarm to fix in the NOC", s: "SNMP traps, syslog and a ticket", a: ["Router", "Monitoring (SNMP/syslog)", "NOC engineer", "Ticket"], p: "ccna-route/rtops", st: [
    [0, 1, "Trap: Gi0/1 down", "The router sends an SNMP trap and a syslog message (severity 3)."],
    [1, 2, "Alert", "Monitoring raises an alert for the branch uplink.", { 1: "Critical" }],
    [2, 3, "Incident ticket", "The engineer opens a P2 incident and informs the branch."],
    [2, 0, "Check", "show interfaces: carrier lost. The ISP is called with circuit ID."],
    [0, 1, "Link up", "The ISP fixes the line; monitoring turns normal.", { 1: "OK" }],
    [2, 3, "Close + note", "Cause and timeline in the ticket."]
  ], c: ["What sends unsolicited alerts from a router to monitoring?", ["SNMP traps / syslog", "DHCP", "ARP"], 0] },

  twosites: { t: "Capstone: route two sites", s: "OSPF over the WAN and a shared default route", a: ["Site A router", "WAN link", "Site B router", "Internet"], p: "ccna-route/rtcapstone", st: [
    [0, 2, "OSPF Hello over WAN", "Both routers run OSPF area 0 on the WAN interface."],
    [2, 0, "Full adjacency", "They exchange LSAs.", { 0: "Neighbour Full", 2: "Neighbour Full" }],
    [0, 3, "Default originate", "Site A has the internet link and advertises a default route into OSPF."],
    [2, 2, "Routes learned", "Site B learns Site A's LANs and the default route.", { 2: "O, O*E2 routes" }],
    [2, 0, "Test ping + traceroute", "From a PC in B: ping a server in A and trace to the internet."]
  ], c: ["Which command makes a router advertise a default route into OSPF?", ["default-information originate", "ip default-gateway", "redistribute connected"], 0] },

  rtintv: { t: "Interview: 'Explain how OSPF works'", s: "A structured model answer", a: ["Interviewer", "You"], p: "ccna-route/rtinterview", st: [
    [0, 1, "The question", "A typical junior network question."],
    [1, 0, "One sentence first", "'OSPF is a link-state protocol: routers share a map of the network and each computes the best paths with SPF.'"],
    [1, 0, "Then the parts", "Hellos and neighbours, LSAs and the database, areas with area 0, cost based on bandwidth."],
    [1, 0, "Real example", "Mention how you checked it: show ip ospf neighbor, show ip route ospf."],
    [0, 1, "Follow-up: stuck in ExStart?", "Answer: MTU mismatch first, then check settings."],
    [0, 0, "Result", "Short, correct, with commands and an example: convincing.", { 0: "Good answer" }]
  ], c: ["What should come first in a technical answer?", ["A one-sentence summary", "A long history", "Brand names"], 0] },

  syslog: { t: "Syslog: where device messages go", s: "Severity levels and a central log server", a: ["Switch", "Router", "Syslog server", "Admin"], p: "ccna-services/mgmt", st: [
    [0, 2, "%LINK-3-UPDOWN", "The switch sends a message with severity 3 (error) to the syslog server."],
    [1, 2, "%SYS-5-CONFIG_I", "The router logs a config change at severity 5 (notice)."],
    [2, 2, "Store + timestamp", "The server stores all messages centrally with time stamps.", { 2: "Logs stored" }],
    [3, 2, "Search", "The admin searches: which device changed config at 02:13?"],
    [2, 3, "Answer", "The router, user netadmin, from 10.10.99.5."]
  ], c: ["Which syslog severity is more urgent?", ["7 (debug)", "3 (error)", "6 (informational)"], 1] },

  natorder: { t: "NAT order of operations on a Cisco router", s: "Inside to outside vs outside to inside", a: ["Inside host", "Router", "Outside server"], p: "ccna-services/nat-deep", st: [
    [0, 1, "Packet in (inside)", "The packet enters the inside interface with source 10.0.0.5."],
    [1, 1, "Routing first", "Inside to outside: the router first routes (decides the exit), then translates."],
    [1, 2, "Translated out", "Source becomes the public address on the way out.", { 1: "NAT entry created" }],
    [2, 1, "Reply in (outside)", "The reply arrives at the outside interface for the public address."],
    [1, 1, "Translate first", "Outside to inside: the router first translates back to 10.0.0.5, then routes."],
    [1, 0, "Delivered", "The host receives the reply. Inbound ACLs on the outside see the PUBLIC address."]
  ], c: ["Outside to inside: what happens first on a Cisco router?", ["Routing", "NAT translation", "DHCP"], 1] },

  ntp: { t: "NTP: everyone gets the same time", s: "Stratum levels and why logs need it", a: ["Public time source (stratum 1)", "Internal NTP server (stratum 2)", "Switches and routers (stratum 3)"], p: "ccna-services/mgmt-deep", st: [
    [1, 0, "Request time", "The internal server asks reliable public sources."],
    [0, 1, "Exact time", "It syncs and becomes stratum 2.", { 1: "Synced, stratum 2" }],
    [2, 1, "Request time", "All network devices use the internal server."],
    [1, 2, "Time", "They sync and become stratum 3.", { 2: "Synced" }],
    [2, 2, "Logs line up", "Now syslog timestamps from all devices match, and Kerberos and certificates work."]
  ], c: ["Why is NTP important for troubleshooting?", ["Faster internet", "Log times from all devices can be compared", "Bigger routing table"], 1] },

  qos: { t: "QoS on a busy WAN link", s: "Voice first, data waits", a: ["Phone (voice)", "PC (backup)", "Router queues", "WAN link"], p: "ccna-services/qos-deep", st: [
    [0, 2, "Voice marked EF", "The phone marks its packets DSCP EF (46)."],
    [1, 2, "Backup traffic", "A backup sends a lot of data marked default (0)."],
    [2, 2, "Classify + queue", "Voice goes into the priority queue (LLQ); data into a normal queue.", { 2: "LLQ: voice" }],
    [2, 3, "Voice sent first", "Voice leaves first with low delay and jitter."],
    [2, 3, "Data shaped", "Data uses the rest of the bandwidth; excess is queued or dropped.", { 2: "Data queued" }, true]
  ], c: ["Which marking is typical for voice?", ["DSCP EF", "DSCP 0", "No marking"], 0] },

  relay: { t: "Incident: new VLAN gets no DHCP", s: "The missing DHCP relay", a: ["PC (VLAN 30)", "Router SVI VLAN 30", "DHCP server (VLAN 99)"], p: "ccna-services/svccases", st: [
    [0, 1, "DISCOVER (broadcast)", "PCs in the new VLAN 30 broadcast DHCP DISCOVER."],
    [1, 1, "Broadcast stops here", "Routers do not forward broadcasts. The server never sees it.", { 0: "169.254.x.x" }, true],
    [1, 1, "ip helper-address", "Fix: on the VLAN 30 interface set ip helper-address 10.10.99.10.", { 1: "Relay on" }],
    [1, 2, "Unicast relay", "The router forwards the request as unicast, with its own VLAN 30 address as the relay agent."],
    [2, 0, "OFFER for VLAN 30", "The server picks the scope that matches the relay address and the PC gets an address.", { 0: "10.30.0.23" }]
  ], c: ["Which command forwards DHCP from a VLAN to a server elsewhere?", ["ip helper-address", "ip default-gateway", "no shutdown"], 0] },

  snooping: { t: "DHCP snooping blocks a rogue server", s: "Only trusted ports may offer addresses", a: ["PC", "Switch (snooping on)", "Rogue home router", "Real DHCP server (trusted port)"], p: "ccna-security/l2sec", st: [
    [0, 1, "DISCOVER", "A PC asks for an address."],
    [2, 1, "Rogue OFFER", "Someone plugged in a home router that also answers DHCP.", null, true],
    [1, 1, "Dropped: untrusted", "The rogue port is untrusted, so the switch drops its OFFER.", { 1: "Dropped rogue" }],
    [3, 1, "Real OFFER", "The real server is on a trusted port; its OFFER passes."],
    [1, 0, "Correct address", "The PC gets the right address; the switch records it in the binding table.", { 0: "10.10.10.55" }]
  ], c: ["Which ports should be trusted for DHCP snooping?", ["All access ports", "Ports towards the real DHCP server / uplinks", "None"], 1] }
});
