/* Networking depth road, part 2 (backlog: Depth programme, item "Networking fundamentals + CCNA switching").
   2026-12-03 (second run): marks the three original "ccna-switch" modules as Foundation and adds 3 Professional modules:
   VLAN and trunk internals, Spanning Tree in depth, EtherChannel and port security (with err-disabled recovery).
   Still open for this item: 2 Senior modules, a casebook, a capstone lab and 10 interview questions.
   Facts checked 3 Dec 2026 on cisco.com (Catalyst 9000 / IOS XE configuration guides and command references):
   - Rapid PVST+ is the default STP mode on Catalyst 9300 (since IOS 15.2(4)E on older Catalyst platforms).
   - Default STP path cost method: Cisco's own guides disagree. The 17.7 and 17.10 guides say "long",
     the 17.15 and 26.x guides say "short". The module tells the learner to check "show spanning-tree summary".
   - Port security: off by default; when enabled, maximum 1 secure MAC, violation mode shutdown, sticky learning off.
   - errdisable recovery is off by default for all causes; when enabled the default interval is 300 seconds.
   - LACP: up to 16 ports per channel group, up to 8 active and 8 hot-standby; lacp max-bundle 1 to 8.
   - EtherChannel load balancing default on Catalyst 9200/9300/9500 is src-mac (9500 High Performance: src-dst-mixed-ip-port).
   - DTP: "dynamic auto" is the default switchport mode on Catalyst 9500 (command reference).
   Progress keys use the module id, so the order can change safely. */
(function () {
  const c = (window.COURSES || []).find((x) => x.id === "ccna-switch");
  if (!c) return;
  c.hours = 16;
  c.short = "VLANs, trunks and 802.1Q internals, inter-VLAN routing, Spanning Tree in depth, EtherChannel, port security, CDP/LLDP and wireless LAN architecture.";

  const lvl = { vlan: "Foundation", stp: "Foundation", wlan: "Foundation" };
  c.modules.forEach((m) => { if (lvl[m.id] && !m.level) m.level = lvl[m.id]; });

  const pro = [

  { id: "vlan-deep", title: "VLAN and trunk internals: what really happens to a frame", level: "Professional", blocks: [
    ["part", "1", "Big picture"],
    ["one", "A VLAN is just a number that the switch keeps next to every frame. On an access port the number comes from the port. On a trunk it travels inside the frame as a 4-byte 802.1Q tag. Almost every VLAN problem is a disagreement about that number between two devices."],
    ["svg", "vlan", "Access ports belong to one VLAN; the trunk carries them all with a tag"],
    ["h", "The life of one frame across two switches"],
    ["steps", ["PC1 in VLAN 10 sends a normal Ethernet frame. PCs do not know about VLANs (phones and servers can, more below)",
      "Switch A receives it on an access port in VLAN 10 and learns the source MAC in the MAC table for VLAN 10 only",
      "The destination MAC is in the table behind the trunk port, so the frame goes out the trunk with a tag: VLAN ID 10",
      "Switch B reads the tag, learns the source MAC in its own VLAN 10 table and looks up the destination in VLAN 10",
      "Switch B removes the tag and sends the plain frame out the access port of PC2"]],
    ["p", "Each VLAN has its own MAC table and its own broadcast domain. A broadcast in VLAN 10 is flooded only to VLAN 10 ports and to trunks that allow VLAN 10. That is why one VLAN can be flooded by a broken device while the others keep working."],
    ["part", "2", "Go deeper"],
    ["h", "Inside the 802.1Q tag"],
    ["parts", [["TPID 0x8100", "16 bits that say \"this frame has a VLAN tag\""],
      ["PCP (3 bits)", "Priority 0 to 7 for QoS, also called CoS. Voice usually uses 5"],
      ["DEI (1 bit)", "Marks frames that may be dropped first in congestion"],
      ["VID (12 bits)", "The VLAN ID. 4096 values, 0 and 4095 are reserved, so 1 to 4094 are usable"]]],
    ["p", "The tag adds 4 bytes, so a full frame grows from 1518 to 1522 bytes. Switches accept that by design. Old or cheap devices in the path (media converters, some firewalls) sometimes drop these \"baby giant\" frames, which looks like large packets failing on one link only."],
    ["h", "Normal and extended range"],
    ["parts", [["1", "Default VLAN. All ports start here. Do not use it for users"], ["2 to 1001", "Normal range"], ["1002 to 1005", "Reserved for old Token Ring and FDDI, cannot be deleted"], ["1006 to 4094", "Extended range, supported on modern switches"]]],
    ["h", "The native VLAN, and why it is dangerous"],
    ["p", "On a trunk, one VLAN is sent without a tag: the native VLAN (default VLAN 1). If the two ends of a trunk disagree, untagged frames from VLAN 1 on one side arrive in VLAN 99 on the other side. CDP notices and logs a mismatch, but traffic still leaks between VLANs."],
    ["cmd", "%CDP-4-NATIVE_VLAN_MISMATCH: Native VLAN mismatch discovered on GigabitEthernet1/0/48 (99), with SW2 GigabitEthernet1/0/48 (1).", "The log line you will see. Fix: the same native VLAN on both ends"],
    ["p", "Double tagging is the attack built on this: an attacker in the native VLAN sends a frame with two tags. The first switch removes the outer tag (native, untagged on the trunk) and forwards the frame, and the next switch reads the inner tag and puts it in the victim VLAN. It only works one way, but it is enough to send packets. Defence: an unused native VLAN that no access port uses, or tag the native VLAN too."],
    ["cmd", "vlan 999\n name NATIVE-UNUSED\ninterface Gi1/0/48\n switchport trunk native vlan 999\n!\nvlan dot1q tag native", "Unused native VLAN on the trunk, and (global) tag the native VLAN as well"],
    ["h", "DTP: trunks that build themselves"],
    ["p", "Dynamic Trunking Protocol lets two Cisco switches agree to form a trunk. On many Catalyst models the default port mode is dynamic auto: it becomes a trunk if the other side asks. That means an attacker who sends DTP frames can turn a user port into a trunk and see every VLAN (switch spoofing)."],
    ["parts", [["access + access", "Access"], ["dynamic auto + dynamic auto", "Access (nobody asks)"], ["dynamic auto + dynamic desirable", "Trunk"], ["dynamic desirable + trunk", "Trunk"], ["access + trunk", "Broken: mismatch, errors in the log"]]],
    ["cmd", "interface range Gi1/0/1 - 46\n switchport mode access\n switchport nonegotiate\ninterface Gi1/0/48\n switchport mode trunk\n switchport nonegotiate", "Best practice: no negotiation anywhere. Access ports are access, trunks are trunks"],
    ["h", "Allowed VLAN list: the most common outage you cause yourself"],
    ["warn", "\"switchport trunk allowed vlan 30\" REPLACES the whole list. If the trunk carried 10,20 before, it now carries only 30, and two departments go offline. Always use \"switchport trunk allowed vlan add 30\". Check with show interfaces trunk before and after."],
    ["cmd", "SW1# show interfaces trunk\n\nPort        Mode         Encapsulation  Status        Native vlan\nGi1/0/48    on           802.1q         trunking      999\n\nPort        Vlans allowed on trunk\nGi1/0/48    10,20,30,999\n\nPort        Vlans allowed and active in management domain\nGi1/0/48    10,20,30,999\n\nPort        Vlans in spanning tree forwarding state and not pruned\nGi1/0/48    10,20,999", "Read the last table: VLAN 30 is allowed but not forwarding. Either VLAN 30 does not exist on the other switch, or STP blocks it on this link"],
    ["h", "Voice VLAN: two VLANs on one access port"],
    ["p", "An IP phone often sits between the wall socket and the PC. The port carries the PC in the data VLAN (untagged) and the phone in the voice VLAN (tagged). The switch tells the phone its voice VLAN with CDP or LLDP-MED."],
    ["cmd", "interface Gi1/0/10\n switchport mode access\n switchport access vlan 10\n switchport voice vlan 110\n spanning-tree portfast", "PC in VLAN 10, phone in VLAN 110 on the same port"],
    ["h", "Troubleshooting order for \"the new port does not work\""],
    ["steps", ["show interfaces Gi1/0/10 status: connected? speed and duplex? err-disabled?", "show vlan brief: is the port in the right VLAN, and does that VLAN exist? (A port in a VLAN that does not exist is inactive)", "show interfaces trunk on every switch in the path: is the VLAN allowed and forwarding?", "show mac address-table interface Gi1/0/10: did the switch learn the PC's MAC?", "Is there a gateway for that VLAN (SVI or router subinterface) and is it up? show ip interface brief on the Layer 3 device"]],
    ["eg", "A new VLAN 30 for the lab works on the core switch but PCs on floor 2 get 169.254 addresses. show interfaces trunk on the floor switch uplink lists \"10,20\". The VLAN exists, but the trunk does not allow it, so DHCP never reaches the server. One \"allowed vlan add 30\" on both ends fixes the floor."],
    ["part", "3", "Practice"],
    ["steps", ["Packet Tracer or the CLI trainer: two switches, VLANs 10, 20 and 999, trunk with native 999 and nonegotiate", "Break it: set native VLAN 1 on one side and read the CDP log message", "Run \"switchport trunk allowed vlan 30\" (without add) and watch VLAN 10 stop working. Fix it with add", "Add a voice VLAN to an access port and check with show interfaces Gi0/1 switchport"]],
    ["done", ["I can explain the four fields of the 802.1Q tag", "I can say why DTP must be off on user ports", "I never use allowed vlan without add on a live trunk"]],
    ["sum", ["Each VLAN has its own MAC table and broadcast domain", "The tag is 4 bytes, VID 12 bits, usable 1 to 4094", "Native VLAN is untagged: same, unused value on both ends", "switchport nonegotiate on every port", "allowed vlan REPLACES, allowed vlan add ADDS"]]
  ], quiz: [
    ["How many bits does the VLAN ID field in an 802.1Q tag have?", ["8", "10", "12", "16"], 2],
    ["A trunk carried VLANs 10 and 20. You type \"switchport trunk allowed vlan 30\". What happens?", ["VLAN 30 is added", "Only VLAN 30 is allowed now; 10 and 20 stop", "Nothing until reload", "All VLANs are allowed"], 1],
    ["Both ends of a link are in dynamic auto mode. The link becomes...", ["A trunk", "An access link", "Err-disabled", "An EtherChannel"], 1],
    ["What protects against VLAN hopping by double tagging?", ["PortFast", "An unused native VLAN or tagging the native VLAN", "A bigger MTU", "CDP"], 1],
    ["In show interfaces trunk, a VLAN is allowed but missing from \"forwarding and not pruned\". A likely cause is...", ["The VLAN does not exist on that switch or STP blocks it on this link", "The cable is broken", "DNS fails", "The port is in access mode"], 0],
    ["On an access port with a voice VLAN, the phone's frames are...", ["Untagged in the data VLAN", "Tagged with the voice VLAN", "Sent over DTP", "Dropped"], 1]
  ]},

  { id: "stp-deep", title: "Spanning Tree in depth: roles, timers, guards and real outages", level: "Professional", blocks: [
    ["part", "1", "Big picture"],
    ["one", "Ethernet frames have no TTL. If two switches are connected twice and nothing blocks one path, one broadcast circles forever, copies itself at every switch and fills every link within seconds. Spanning Tree exists to stop this, and most \"the whole building is down\" calls in switched networks are a loop that STP did not stop."],
    ["h", "What a broadcast storm looks like from the service desk"],
    ["parts", [["Users", "Everything stops at the same moment on one floor or the whole site, including phones"], ["Switches", "All port lights blink fast and together, CPU near 100 %, console very slow"], ["Logs", "%SW_MATM-4-MACFLAP_NOTIF: Host 0011.2233.4455 in vlan 10 is flapping between port Gi1/0/5 and port Gi1/0/48"], ["Classic cause", "Someone connected a small desk switch or a phone with both ports to two wall sockets"]]],
    ["part", "2", "Go deeper"],
    ["h", "How the tree is built, step by step"],
    ["steps", ["Every switch sends BPDUs and says \"I am the root\". The lowest bridge ID wins: priority (default 32768 plus the VLAN number, the extended system ID), then the lowest MAC",
      "Every other switch chooses ONE root port: the port with the lowest total cost to the root. Tie breakers: lowest neighbour bridge ID, then lowest neighbour port ID",
      "On every link one side becomes the designated port: the side with the lower cost to the root",
      "Every port that is neither root nor designated becomes alternate (or backup) and discards frames"]],
    ["warn", "If you never set priorities, the oldest switch with the lowest MAC often becomes root, maybe a small switch in a cupboard. All traffic then flows through it. Always choose the root yourself: the core switch, per VLAN."],
    ["cmd", "spanning-tree vlan 1-4094 priority 4096\n! on the second core switch:\nspanning-tree vlan 1-4094 priority 8192", "Fixed root and backup root. Priorities go in steps of 4096"],
    ["h", "Port cost"],
    ["p", "Cost depends on speed. With the short method (16-bit) 1 Gbit/s costs 4 and 10 Gbit/s costs 2. With the long method (32-bit) 1 Gbit/s costs 20000 and 10 Gbit/s costs 2000. Cisco's own Catalyst 9300 guides disagree about which one is the default (the 17.7 and 17.10 guides say long, the 17.15 and 26.x guides say short), so read it on your switch and use the same method on every switch."],
    ["cmd", "SW1# show spanning-tree summary\nSwitch is in rapid-pvst mode\nRoot bridge for: VLAN0010, VLAN0020\nPortfast Default             is disabled\nPortfast Bpdu Guard Default  is disabled\nLoopguard Default            is disabled\nPathcost method used         is short", "Mode, root role and path cost method in one view"],
    ["h", "Reading show spanning-tree"],
    ["cmd", "SW3# show spanning-tree vlan 10\n\nVLAN0010\n  Spanning tree enabled protocol rstp\n  Root ID    Priority    4106\n             Address     00aa.bb01.0001\n             Cost        4\n             Port        48 (GigabitEthernet1/0/48)\n  Bridge ID  Priority    32778  (priority 32768 sys-id-ext 10)\n             Address     00aa.bb03.0003\n\nInterface           Role Sts Cost      Prio.Nbr Type\n------------------- ---- --- --------- -------- ----\nGi1/0/5             Desg FWD 4         128.5    P2p Edge\nGi1/0/47            Altn BLK 4         128.47   P2p\nGi1/0/48            Root FWD 4         128.48   P2p", "Root is 4096 + VLAN 10 = 4106 on another switch. This switch reaches it via Gi1/0/48; Gi1/0/47 is the blocked backup path; Gi1/0/5 is a PC (Edge)"],
    ["h", "Classic STP and Rapid STP"],
    ["parts", [["802.1D port states", "Blocking, listening (15 s), learning (15 s), forwarding. Up to 50 s after a failure (20 s max age + 2 x 15 s)"],
      ["RSTP port states", "Discarding, learning, forwarding"],
      ["RSTP roles", "Root, designated, alternate (backup path to the root), backup (second port on the same segment, rare)"],
      ["RSTP speed", "A neighbour is lost after 3 missed hellos (6 s). On point-to-point links switches agree with a proposal and agreement handshake in under a second"],
      ["Rapid PVST+", "Cisco: one RSTP instance per VLAN. Default STP mode on Catalyst 9000 switches"],
      ["MST (802.1s)", "Groups many VLANs into a few instances. Used in large or multi-vendor networks"]]],
    ["tip", "RSTP is only fast on point-to-point full-duplex links and on edge ports. A port that is not marked as edge and has a PC behind it still waits through learning, which is why users without PortFast see 30 seconds without network after boot, and DHCP sometimes times out."],
    ["h", "Topology changes and why one PC can slow a VLAN"],
    ["p", "When a non-edge port goes up or down, the switch sends a topology change notification. Every switch then flushes its MAC table for that VLAN and floods traffic until it learns again. A PC port without PortFast that flaps every few minutes causes this again and again. Find the source with show spanning-tree detail: it shows the last change and the port it came from."],
    ["cmd", "SW1# show spanning-tree vlan 10 detail | include occurr|from\n  Number of topology changes 1843 last change occurred 00:00:41 ago\n          from GigabitEthernet1/0/22", "1843 changes is far too many. Follow \"from\" switch by switch to the flapping port"],
    ["h", "The guards: one line each, big effect"],
    ["parts", [["PortFast (edge)", "Port goes straight to forwarding and sends no topology changes. Only on ports to end devices"],
      ["BPDU Guard", "Err-disables an edge port that receives a BPDU. Stops the desk-switch loop"],
      ["BPDU Filter", "Stops sending and receiving BPDUs. Dangerous: it can hide a loop. Avoid unless you know why"],
      ["Root Guard", "On ports where the root must never appear (to access switches). A better BPDU puts the port in root-inconsistent state"],
      ["Loop Guard", "On root and alternate ports: if BPDUs stop (one-way fibre), the port goes loop-inconsistent instead of forwarding"],
      ["UDLD", "Detects one-way links on fibre, works together with Loop Guard"]]],
    ["cmd", "spanning-tree portfast default\nspanning-tree portfast bpduguard default\nspanning-tree loopguard default\ninterface range Gi1/0/1 - 46\n spanning-tree portfast\ninterface Gi1/0/48\n spanning-tree guard root", "Global defaults for access ports and loop guard, Root Guard on a downlink"],
    ["h", "Loop on the floor: the senior way to handle it"],
    ["steps", ["Confirm it: same moment for many users, MAC flapping logs, ports blinking together", "Stop the bleeding first: shut the access port or the uplink to the affected switch. Users are down anyway", "Follow the MAC flap messages and the topology change \"from\" port to the edge", "Find the device: a desk switch, a dock, a phone with both ports patched, a VM bridge", "Fix the cause, then add BPDU Guard so it cannot happen again, and write a short problem record"]],
    ["eg", "Monday 09:10, floor 3 is down. Logs show MAC flapping between Gi1/0/17 and the uplink. Room 3.14 got a new meeting table with a small switch, and both its uplinks were patched to wall sockets. Gi1/0/17 had no PortFast and no BPDU Guard. After the fix, the whole access layer gets portfast and bpduguard by default."],
    ["part", "3", "Practice"],
    ["steps", ["Packet Tracer: three switches in a triangle. Predict root, root ports and the blocked port on paper before you look", "Set priority 4096 on another switch and watch the blocked port move", "Connect a fourth switch to a PortFast port with BPDU Guard and see it go err-disabled", "Count topology changes before and after you flap a port without PortFast"]],
    ["done", ["I can predict the root and the blocked port from bridge IDs and costs", "I can find the source of topology changes", "I know which guard goes on which port"]],
    ["sum", ["Lowest bridge ID is root: set it yourself", "Root port = lowest cost to root; one designated port per link", "RSTP: discarding, learning, forwarding; fast only on p2p and edge", "PortFast + BPDU Guard on every user port", "Root Guard on downlinks, Loop Guard on uplinks"]]
  ], quiz: [
    ["Two switches have priority 32768. Switch A has MAC 00aa.0000.0002, switch B 00aa.0000.0001. Which is root?", ["A", "B", "Both", "The one with more ports"], 1],
    ["In show spanning-tree, a port with role Altn and state BLK is...", ["A broken port", "A backup path to the root that discards frames", "A port to a PC", "The root port"], 1],
    ["A PortFast port with BPDU Guard receives a BPDU. Result?", ["Nothing", "The port becomes root", "The port goes err-disabled", "STP is disabled"], 2],
    ["Thousands of topology changes in one VLAN usually mean...", ["A port without PortFast is flapping", "The DHCP scope is full", "The trunk is too fast", "DNS is down"], 0],
    ["Which feature stops a one-way fibre link from becoming a loop?", ["BPDU Filter", "Loop Guard (with UDLD)", "PortFast", "DTP"], 1],
    ["Which guard belongs on a downlink where the root must never appear?", ["Root Guard", "BPDU Filter", "Loop Guard", "Voice VLAN"], 0]
  ]},

  { id: "ec-ps", title: "EtherChannel and port security: bundles, hashing and err-disabled ports", level: "Professional", blocks: [
    ["part", "1", "Big picture"],
    ["one", "EtherChannel bundles several physical links into one logical link, so STP does not block them and one cable can fail without an outage. Port security limits which devices may use an access port. Both meet in one word you will see on the service desk: err-disabled."],
    ["part", "2", "Go deeper"],
    ["h", "LACP negotiation"],
    ["parts", [["active + active", "Bundle forms"], ["active + passive", "Bundle forms"], ["passive + passive", "No bundle: nobody starts"], ["on + on", "Bundle without negotiation. Works, but a wrong cable is not detected"], ["on + active", "No bundle; ports may stay as single links or be suspended"]]],
    ["p", "LACP (IEEE 802.3ad, now 802.1AX) is the open standard and works with servers, firewalls, storage and other vendors. PAgP (desirable / auto) is Cisco only. On Catalyst 9000 a LACP channel group can hold up to 16 ports: up to 8 active and up to 8 in hot-standby."],
    ["h", "All members must match"],
    ["parts", [["Speed and duplex", "Same on every member"], ["Mode", "All access in the same VLAN, or all trunk"], ["Trunk settings", "Same allowed VLANs and native VLAN"], ["Configure on the Port-channel", "After the bundle exists, change settings on interface Port-channel1, not on single members"]]],
    ["cmd", "interface range Gi1/0/47 - 48\n channel-group 1 mode active\ninterface Port-channel1\n switchport mode trunk\n switchport trunk allowed vlan 10,20,999\n switchport trunk native vlan 999\n switchport nonegotiate", "LACP bundle with trunk settings on the logical interface"],
    ["cmd", "SW1# show etherchannel summary\nFlags:  D - down        P - bundled in port-channel\n        I - stand-alone s - suspended\n        S - Layer2      U - in use\n\nGroup  Port-channel  Protocol    Ports\n------+-------------+-----------+------------------------\n1      Po1(SU)         LACP      Gi1/0/47(P)  Gi1/0/48(s)", "Po1 is up (SU), but Gi1/0/48 is suspended: its settings differ from the bundle, or the other end does not agree"],
    ["h", "Why a 2 x 1 Gbit/s bundle is not a 2 Gbit/s pipe"],
    ["p", "The switch never splits one frame or one conversation across links, because that would reorder packets. It calculates a hash from addresses and picks one member link per flow. One big file copy between two hosts uses one link only. Many users spread over all links."],
    ["parts", [["src-mac", "Default on Catalyst 9200, 9300 and 9500. All traffic from the router MAC lands on one link"], ["src-dst-ip", "Better for traffic between many hosts"], ["src-dst-mixed-ip-port", "Best spread, also uses TCP/UDP ports (default on Catalyst 9500 High Performance)"]]],
    ["cmd", "port-channel load-balance src-dst-ip\nshow etherchannel load-balance\nshow interfaces Port-channel1 counters", "Change the global hash and check how evenly the members are used"],
    ["eg", "A backup job between the file server and the backup server is slow, although the server uplink is a 4 x 1 Gbit/s bundle. Counters show one member at 100 % and three nearly idle. One flow, one link: that is normal behaviour. Real fixes are a 10 Gbit/s link or several parallel streams, not a bigger bundle."],
    ["h", "Port security"],
    ["p", "Port security counts the source MACs on an access port. When it is enabled the defaults are: maximum 1 secure MAC, violation mode shutdown, sticky learning off. Sticky writes the learned MACs into the running config, so they survive if you save."],
    ["parts", [["protect", "Drops frames from extra MACs, no log, no counter"], ["restrict", "Drops, logs and counts violations"], ["shutdown", "Err-disables the whole port (default)"]]],
    ["cmd", "interface Gi1/0/10\n switchport mode access\n switchport access vlan 10\n switchport voice vlan 110\n switchport port-security\n switchport port-security maximum 3\n switchport port-security mac-address sticky\n switchport port-security violation restrict", "Maximum 3 MACs on a port with PC, phone and spare: the phone can appear in both VLANs"],
    ["warn", "With a voice VLAN and maximum 1, the phone and the PC together are already a violation and the port shuts down. Docking stations with their own network chip add another MAC. Set the maximum with the real desk in mind."],
    ["h", "err-disabled: the ticket you will get"],
    ["cmd", "%PM-4-ERR_DISABLE: psecure-violation error detected on Gi1/0/10, putting Gi1/0/10 in err-disable state\n\nSW1# show interfaces status err-disabled\nPort      Name         Status       Reason\nGi1/0/10  Raum-2.07    err-disabled psecure-violation", "What the switch logs, and how to list all err-disabled ports with the reason"],
    ["parts", [["psecure-violation", "Too many or unknown MACs (port security)"], ["bpduguard", "A switch was connected to a PortFast port"], ["link-flap", "The link went up and down too often: bad cable or NIC"], ["udld", "One-way link detected"], ["channel-misconfig", "EtherChannel settings do not match the other side"]]],
    ["steps", ["Read the reason first. Never just bounce the port", "Remove the cause: unplug the desk switch, change the cable, clear the sticky MACs if a PC was replaced (clear port-security sticky interface Gi1/0/10)", "Bring it back: shutdown, then no shutdown on the interface", "Write in the ticket which reason and which cause, so the next person can see a pattern"]],
    ["cmd", "errdisable recovery cause psecure-violation\nerrdisable recovery cause bpduguard\nerrdisable recovery interval 300\nshow errdisable recovery", "Optional automatic recovery. Off by default for every cause; when on, the default interval is 300 seconds"],
    ["tip", "Automatic recovery is a trade-off. It saves desk visits, but a loop or a foreign device comes back every 5 minutes. Many companies enable it for psecure-violation only and keep bpduguard manual."],
    ["h", "Where the market is going"],
    ["p", "Port security only checks MAC addresses, which can be copied. Larger companies use 802.1X with a RADIUS server (Cisco ISE, Aruba ClearPass, Microsoft NPS) so each device proves who it is, plus DHCP snooping and Dynamic ARP Inspection against fake DHCP servers and ARP spoofing. Port security still appears in the CCNA exam and in many small and mid-size networks."],
    ["part", "3", "Practice"],
    ["steps", ["Build an LACP bundle between two switches; set one side to passive and both to passive and compare show etherchannel summary", "Change the allowed VLANs on one member only and find the suspended port", "Configure port security with maximum 1 and connect a second PC through a hub or switch. Read the log and recover the port", "Turn on errdisable recovery for psecure-violation and time the recovery"]],
    ["done", ["I can read show etherchannel summary flags", "I can explain why one flow uses one link", "I can recover an err-disabled port and name its reason"]],
    ["sum", ["LACP: active starts, passive answers; passive + passive = nothing", "Configure the Port-channel, not single members", "Hash per flow: one flow uses one link", "Port security default: 1 MAC, shutdown", "err-disabled: read the reason, fix the cause, then shut / no shut"]]
  ], quiz: [
    ["Both ends of an EtherChannel are set to LACP passive. Result?", ["The bundle forms", "No bundle forms", "PAgP takes over", "The ports go err-disabled at once"], 1],
    ["In show etherchannel summary, a member port shows (s). Meaning?", ["Stand-alone and forwarding", "Suspended: settings differ or the partner does not agree", "Super fast", "Sticky"], 1],
    ["One large file copy over a 4 x 1 Gbit/s EtherChannel reaches about 1 Gbit/s. Why?", ["The bundle is broken", "Each flow is hashed to one member link", "LACP limits speed", "STP blocks three links"], 1],
    ["Port security default violation mode is...", ["protect", "restrict", "shutdown", "log"], 2],
    ["Which command lists err-disabled ports with the reason?", ["show vlan brief", "show interfaces status err-disabled", "show ip route", "show cdp neighbors"], 1],
    ["errdisable recovery on a Cisco switch is by default...", ["On for all causes, 30 s", "Off for all causes; when enabled the interval is 300 s", "On only for bpduguard", "Not supported"], 1]
  ]}
  ];

  // Insert the Professional modules after the Spanning Tree basics, before wireless.
  const at = (id) => c.modules.findIndex((x) => x.id === id);
  let pos = at("stp");
  pro.forEach((m) => {
    if (c.modules.some((x) => x.id === m.id)) return;
    if (pos < 0) { c.modules.push(m); return; }
    c.modules.splice(++pos, 0, m);
  });

  c.res = (c.res || []).concat([
    ["Cisco: Catalyst 9300 Layer 2 configuration guide, Spanning Tree (IOS XE 17.17)", "https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-17/configuration_guide/lyr2/b_1717_lyr2_9300_cg/configuring_spanning_tree_protocol.html"],
    ["Cisco: EtherChannel configuration guide (IOS XE 17, Catalyst 9000)", "https://www.cisco.com/c/en/us/td/docs/switches/lan/c9000/lyr2-fwd/etherchannel/etherchannel-configuration-guide/etherchannels.html"],
    ["Cisco: Port security (Catalyst 9500, IOS XE 17.13)", "https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-13/configuration_guide/sec/b_1713_sec_9500_cg/port_security.html"],
    ["Cisco: Recover errdisable port state on Cisco IOS platforms", "https://www.cisco.com/c/en/us/support/docs/lan-switching/spanning-tree-protocol/69980-errdisable-recovery.html"]
  ]);
})();

/* Networking depth road, part 3 (2026-12-04): switching casebook (Professional) and 2 Senior modules
   (campus LAN design; running the switched network). Still open for the backlog item: a capstone lab and 10 interview questions.
   Facts checked 4 Dec 2026 on cisco.com:
   - VTP: server is the default mode and version 1 the default version (Catalyst 9300 VLAN configuration guides, IOS XE 17.15 to 17.18).
   - IOS XE install mode: "install add file ... activate commit" in one command, or add / activate / commit as separate steps;
     an activated but uncommitted image is rolled back after the next reload or when the rollback timer expires (Catalyst 9300 guides).
   - DHCP snooping: the switch inserts option 82 by default and leaves giaddr at 0.0.0.0; Cisco IOS relays and servers drop such
     packets unless told to trust them. Exact behaviour differs by platform and version (Cisco docs plus Cisco Community threads). */
(function () {
  const c = (window.COURSES || []).find((x) => x.id === "ccna-switch");
  if (!c) return;
  c.short = "VLANs, trunks and 802.1Q internals, inter-VLAN routing, Spanning Tree in depth, EtherChannel, port security, CDP/LLDP, wireless LAN architecture, a switching casebook and senior design and operations.";

  const more = [

  { id: "swcases", title: "Switching casebook: six real LAN incidents", level: "Professional", blocks: [
    ["part", "1", "Big picture"],
    ["one", "Switching incidents have a typical shape: many users at once, a vague symptom (\"the network is slow\", \"no internet\"), and a cause that is one line of configuration. Each case shows what people saw, what you check, the real cause, the fix and the lesson. Stop at 'Your move', decide what you would check, then read on."],
    ["svg", "vlan", "Keep this picture in mind: most cases below break one part of it"],
    ["part", "2", "Go deeper"],
    ["h", "Case 1: Monday morning, the whole floor is frozen"],
    ["p", "Symptom: at 9:05 every PC on the second floor loses network, phones reboot, the switch console is very slow. Your move? Look at the logs and the interface counters. The log is full of lines like the one below: the same MAC address appears on two ports again and again. Broadcast counters on all ports climb by thousands per second. Cause: a trainee connected two wall sockets of the meeting room with one cable to 'test' them. Both ports were access ports with portfast, but without BPDU guard, so Spanning Tree did not stop the loop in time. Fix: pull the cable (find it with the two ports in the MAC flap message), then add BPDU guard to all access ports and storm control as a second safety net."],
    ["cmd", "%SW_MATM-4-MACFLAP_NOTIF: Host 0050.56a1.2b3c in vlan 20 is flapping between port Gi1/0/14 and port Gi1/0/15", "A MAC address jumping between two ports: classic sign of a loop"],
    ["cmd", "spanning-tree portfast bpduguard default", "Global command: every portfast port goes err-disabled when it receives a BPDU"],
    ["cmd", "interface range gi1/0/1-46\n storm-control broadcast level 1.00\n storm-control action trap", "Drops broadcast above 1 percent of bandwidth and sends an SNMP trap"],
    ["h", "Case 2: one small trunk change, three departments offline"],
    ["p", "Symptom: after a change 'add VLAN 30 to the uplink of the accounting switch', VLANs 10 and 20 on that switch stop working. Only VLAN 30 works. Your move? Compare show interfaces trunk with the change record. The engineer typed switchport trunk allowed vlan 30. Without the word add, this command replaces the whole allowed list. Fix: switchport trunk allowed vlan 10,20,30, or better switchport trunk allowed vlan add 30. Lesson: copy the current allowed list into the change plan before touching a trunk, and check the 'Vlans allowed and active' column afterwards."],
    ["cmd", "show interfaces trunk", "Columns: mode, encapsulation, native VLAN, allowed VLANs, and allowed and active VLANs per trunk"],
    ["h", "Case 3: a lab switch deletes the company's VLANs"],
    ["p", "Symptom: a used switch from the lab is connected to the core as a temporary extra access switch. Ten minutes later most VLANs disappear from every switch and users lose their networks. Your move? show vtp status on the core: the configuration revision number is suddenly much higher and the VLAN list is short. Cause: the company used VTP in server and client mode. The lab switch had the same VTP domain name from an old test, a higher revision number and a smaller VLAN list. VTP accepted its database as newer and sent it everywhere. Fix: restore the VLANs from the last config backup on the VTP server. Long term: VTP transparent or off on all switches, or VTP version 3 with one primary server. Lesson: on Cisco Catalyst switches VTP server mode is the default, so every switch you connect must be reset (erase the config and delete vlan.dat) before it touches production."],
    ["cmd", "show vtp status", "Shows VTP version, domain name, mode and configuration revision. A high revision on a new switch is a warning sign"],
    ["h", "Case 4: after enabling DHCP snooping, nobody gets an IP"],
    ["p", "Symptom: the security team enabled DHCP snooping on the access switches on Friday evening. On Monday, laptops show 169.254.x.x addresses. Your move? Check the snooping statistics and the uplink. Two causes are common, often together. First, the uplink to the distribution switch was not configured as trusted, so the switch drops every DHCP offer coming from the server. Second, the switch adds option 82 to DHCP requests but leaves the relay address (giaddr) at 0.0.0.0; a Cisco IOS relay or DHCP server further up drops those packets by default. Fix: ip dhcp snooping trust on the uplink; then either trust option 82 on the relay (ip dhcp relay information trust-all) or turn off insertion on the access switch (no ip dhcp snooping information option). Lesson: test a security feature on one switch with one VLAN first, and know which device trusts what."],
    ["cmd", "show ip dhcp snooping\nshow ip dhcp snooping statistics", "Which VLANs are protected, which ports are trusted, and how many packets were dropped"],
    ["warn", "Turning off option 82 removes one layer of information that some DHCP designs use. The exact drop behaviour differs between platforms and software versions, so check the debug output on the device that drops the packets before you choose the fix."],
    ["h", "Case 5: everything works, but slowly, since the new switch arrived"],
    ["p", "Symptom: after a new access switch was added in the warehouse, file copies between two buildings are slow and the 10 Gbit/s core link shows almost no traffic. Your move? show spanning-tree root on several switches. The root bridge is now the new warehouse switch. Cause: nobody had set a bridge priority. All switches had the default 32768, so the tie was broken by the lowest MAC address, and the new switch won. Traffic now flows through the warehouse over a 1 Gbit/s link and the core link is blocked. Fix: make the core switch root on purpose (priority 4096 or spanning-tree vlan 1-4094 root primary) and the second core switch secondary, and add root guard on ports facing access switches. Lesson: never leave the root election to chance."],
    ["cmd", "show spanning-tree root", "Root ID, cost and root port per VLAN. All switches should point to the same, planned root"],
    ["h", "Case 6: the uplink is 'up', but half the traffic disappears"],
    ["p", "Symptom: a fibre uplink between two switches shows up/up, but users on one side lose the connection for some minutes, then it comes back, and there are short loops. Your move? Check optical levels with show interfaces transceiver detail and look at the counters on both ends. One fibre strand is damaged: switch A can send but no longer receives. Switch A stops receiving BPDUs, thinks the path is free and moves its blocked port to forwarding, which creates a loop. Fix: replace the patch cable or optic. Prevention: UDLD aggressive mode on fibre links and loop guard on blocking ports, so a one-way link is shut down instead of creating a loop. Lesson: 'up/up' only means the light reaches one side; it does not prove the link works in both directions."],
    ["h", "Patterns across all six"],
    ["parts", [["Edge protection", "Cases 1 and 5: BPDU guard, storm control and root guard turn a mistake into one err-disabled port instead of an outage"],
      ["One-line changes", "Cases 2 and 4: the change plan must show the current state, the exact commands and the check afterwards"],
      ["Hidden defaults", "Cases 3 and 5: VTP server mode and the default bridge priority are traps until you set them on purpose"],
      ["Physical layer", "Case 6: optics and cables fail in one direction; UDLD and loop guard exist for that"]]],
    ["part", "3", "Practice"],
    ["steps", ["In Packet Tracer, build case 1: two switches, connect two access ports with one cable, watch the loop, then add BPDU guard and repeat",
      "Rebuild case 2 on a trunk and fix it with switchport trunk allowed vlan add",
      "Write a post-incident review for case 3 (timeline, cause, impact, actions, owner)",
      "Explain case 5 in German in three sentences: Wurzel-Bridge, Priorität, blockierter Port"]],
    ["done", ["Case 1 rebuilt and fixed with BPDU guard", "Case 2 rebuilt and fixed", "Post-incident review written", "I can name the four patterns"]],
    ["sum", ["MAC flapping in the log = look for a loop", "allowed vlan without add replaces the list", "Reset every used switch before it joins production (VTP)", "DHCP snooping: trust the uplink, know option 82", "Set the root bridge on purpose", "UDLD and loop guard on fibre"]]
  ], quiz: [
    ["The log shows one MAC address flapping between two ports and broadcasts are very high. Most likely cause?", ["A Layer 2 loop", "A wrong DNS server", "An expired certificate", "A full DHCP scope"], 0],
    ["A trunk allows VLANs 10,20. You type switchport trunk allowed vlan 30. Result?", ["Only VLAN 30 is allowed now", "VLANs 10, 20 and 30 are allowed", "The command is rejected", "All VLANs are allowed"], 0],
    ["What is the default VTP mode on a Cisco Catalyst switch?", ["Client", "Server", "Transparent", "Off"], 1],
    ["After enabling DHCP snooping, clients get no offers. What do you check first?", ["That the uplink towards the DHCP server is trusted", "The users' passwords", "The NTP server", "The printer queue"], 0],
    ["A new access switch became root bridge. Why?", ["All priorities were default and it had the lowest MAC address", "It had the newest software", "It was switched on last", "It has more ports"], 0],
    ["Which features protect against a one-way fibre link creating a loop?", ["UDLD and loop guard", "PortFast and DTP", "CDP and LLDP", "VTP pruning"], 0]
  ]},

  { id: "swdesign", title: "Campus LAN design: layers, the Layer 3 boundary and failure domains", level: "Senior", blocks: [
    ["part", "1", "Big picture"],
    ["one", "A senior network engineer does not only configure switches; they decide where Layer 2 ends, where routing starts, how big a failure may become, and how the network grows from 200 to 2,000 users without a redesign. The classic answer is a hierarchy: access, distribution, core. The real skill is knowing when to merge layers and where to put the Layer 3 boundary."],
    ["parts", [["Access", "Where users, phones, printers and access points connect. Port security, PoE, voice VLAN, 802.1X"],
      ["Distribution", "Aggregates access switches per building or floor. Usually the Layer 3 boundary: SVIs, first hop redundancy, policies"],
      ["Core", "Fast, simple transport between distribution blocks, data centre and internet edge. No user ports, few features"],
      ["Collapsed core", "Distribution and core in one pair of switches. Normal for one building and a few hundred users"]]],
    ["part", "2", "Go deeper"],
    ["h", "Where should Layer 2 end?"],
    ["p", "Every VLAN that spans many switches is one big failure domain: a loop or a broadcast storm in it reaches every switch that carries it. Modern designs keep VLANs small and local, and route as early as possible."],
    ["parts", [["Layer 2 access, Layer 3 at distribution", "Most common. VLANs stay inside one access switch or stack. Trunks up to a distribution pair, which routes. Needs STP and a first hop redundancy protocol (HSRP or VRRP)"],
      ["Routed access", "The access switch routes itself (OSPF to distribution). No STP between layers, fast convergence, but a VLAN cannot stretch across access switches and the access switches need Layer 3 licences and features"],
      ["Stretched VLANs everywhere", "One VLAN across the whole campus. Easy at first, painful later: big failure domains and hard troubleshooting. Avoid unless a legacy application forces it"]]],
    ["h", "Redundancy without loops"],
    ["p", "Two distribution switches give redundancy, but with classic STP one uplink of every access switch is blocked. Two ways to use both links: make the two distribution switches look like one logical switch (for example StackWise Virtual on Catalyst 9500 or 9400, or a vPC-style feature on other vendors) and connect each access switch with one EtherChannel to both; or route between layers so that ECMP uses both paths."],
    ["tip", "If you stay with STP and HSRP, align them: the HSRP active gateway for a VLAN must be on the switch that is also the STP root for that VLAN. Otherwise traffic goes up the forwarding link to the wrong switch and crosses the inter-switch link to reach its gateway."],
    ["cmd", "spanning-tree vlan 10,30 root primary\nspanning-tree vlan 20,40 root secondary\ninterface vlan 10\n standby 10 ip 10.10.10.1\n standby 10 priority 110\n standby 10 preempt", "On DIST1: root and HSRP active for VLANs 10 and 30; DIST2 does the opposite for 20 and 40, so both switches carry traffic"],
    ["h", "Sizing: what the numbers say"],
    ["steps", ["Count ports per floor plus 20 to 30 percent growth; access points and cameras need PoE, check the PoE budget per switch",
      "Oversubscription access to distribution: 20:1 is a common rule of thumb for office users; for many Wi-Fi 6/7 access points use 10 Gbit/s or faster uplinks",
      "One VLAN per function and floor (users, voice, printers, AP management, cameras), each a /24 or smaller",
      "Plan management separately: an out-of-band or dedicated management VLAN that users cannot reach",
      "Write the IP plan before the first switch is configured, with room for one more building"]],
    ["h", "Decision record for a German Mittelstand company"],
    ["parts", [["Context", "Machine builder near Hamburg, 600 users, one office building, one production hall, 40 access points, 12 IP cameras, growth to 900 users planned"],
      ["Decision", "Collapsed core: two Catalyst switches as one logical pair. Access stacks per floor and in the hall, each with one EtherChannel to both core switches. Layer 3 at the core, VLANs local to one access stack"],
      ["Why", "One building does not need a separate core layer. A logical core pair removes blocked uplinks and makes the gateway redundant without HSRP tuning"],
      ["Risks", "The pair is a single logical control plane: a software bug can hit both. Mitigation: upgrade with a tested procedure in a maintenance window, keep the previous image ready"],
      ["Exit criteria", "No VLAN spans more than one access stack (except management), every access stack has two physical uplinks in one EtherChannel, root and gateway are documented"]]],
    ["tip", "Interview answer: 'I keep Layer 2 small and local, route at distribution or core, use EtherChannel to a logical switch pair so no uplink is blocked, and size uplinks and PoE from real port counts plus growth.'"],
    ["part", "3", "Practice"],
    ["steps", ["Draw the network of your last workplace or of a company you know: mark access, distribution, core and where routing starts",
      "In Packet Tracer, build two distribution switches with HSRP and STP aligned for two VLANs; check with show standby brief and show spanning-tree root",
      "Write a decision record (context, decision, why, risks, exit criteria) for a school with 300 users in two buildings",
      "Explain in German in four sentences why a stretched VLAN is risky"]],
    ["done", ["Network drawn with the Layer 3 boundary marked", "HSRP and STP root aligned in the lab", "Decision record written"]],
    ["sum", ["Access, distribution, core; collapse when one building is enough", "Small VLANs = small failure domains", "Align STP root and HSRP active, or use a logical switch pair with EtherChannel", "Size from ports, PoE and uplinks plus growth"]]
  ], quiz: [
    ["Where is the Layer 3 boundary in the most common campus design?", ["At the distribution layer", "On every PC", "At the internet provider", "Inside the access points"], 0],
    ["Why are VLANs stretched across the whole campus risky?", ["A loop or broadcast storm reaches every switch that carries the VLAN", "They are slower to type", "They need more IP addresses", "They do not support DHCP"], 0],
    ["With STP and HSRP on two distribution switches, the HSRP active gateway for a VLAN should be...", ["On the switch that is also the STP root for that VLAN", "On the access switch", "On the switch with the highest MAC", "It does not matter"], 0],
    ["What is a collapsed core?", ["Distribution and core combined in one switch pair", "A broken core switch", "A core without power", "A VLAN without a gateway"], 0],
    ["What is a main risk of a logical switch pair such as StackWise Virtual?", ["One control plane: a software problem can affect both switches", "It blocks one uplink", "It needs VTP", "It cannot route"], 0]
  ]},

  { id: "swops", title: "Running the switched network: standards, changes, upgrades and monitoring", level: "Senior", blocks: [
    ["part", "1", "Big picture"],
    ["one", "Building a network takes weeks; running it takes years. A good network team has a standard configuration for every switch type, writes every change down before typing it, upgrades software on a plan instead of in a panic, and sees problems in monitoring before users call. This module is the 'boring' part that decides if the network is stable."],
    ["parts", [["Standard", "One golden template per role (access, distribution, core), with the same management, logging and security settings everywhere"],
      ["Change", "Every change has a plan, a rollback, a test and a time window"],
      ["Lifecycle", "Software versions and hardware end-of-life dates are tracked and planned"],
      ["Visibility", "Syslog, SNMPv3 or telemetry, config backup and documentation in one place"]]],
    ["part", "2", "Go deeper"],
    ["h", "The golden access switch template"],
    ["parts", [["Management", "Hostname by site and role, management VLAN only, SSH version 2, no Telnet, AAA with a central server and a local emergency account"],
      ["Logging and time", "NTP to two servers, timestamps with milliseconds, syslog to a central server"],
      ["Layer 2 safety", "Unused ports shut down and in a parking VLAN, BPDU guard on access ports, storm control, nonegotiate on trunks, native VLAN not used by users"],
      ["Spanning Tree", "Same mode everywhere (Rapid PVST+), root and secondary set on the core, never on access"],
      ["VTP", "Transparent or off, so a switch never overwrites another switch's VLANs"]]],
    ["cmd", "show archive config differences nvram:startup-config system:running-config", "Shows what changed since the last save, line by line. Useful before and after every change"],
    ["h", "A change that cannot go wrong (much)"],
    ["steps", ["Write the current state: copy the relevant show output into the change record",
      "Write the exact commands, not 'add VLAN 30'",
      "Write the rollback commands and how long rollback takes",
      "Use a safety net when working remotely: reload in 10 before risky changes, reload cancel when everything works",
      "Test with show commands and with one real user device; then copy running-config startup-config",
      "Close the change with the result and the new state"]],
    ["warn", "reload in only helps if you have NOT saved the configuration. If you save first and lock yourself out, the reload brings the broken config back. Save only after you have checked that you still have access."],
    ["h", "Software upgrades on Catalyst 9000 (install mode)"],
    ["p", "Modern Catalyst switches run Cisco IOS XE and should boot in install mode (boot from flash:packages.conf). The upgrade has three steps: add (copy and unpack), activate (reload into the new image) and commit (make it permanent). If you activate but do not commit, the switch goes back to the old image after the next reload or when the rollback timer runs out. This is your safety net."],
    ["cmd", "install add file flash:cat9k_iosxe.17.xx.yy.SPA.bin activate commit", "One command for all three steps; the switch reloads. Replace the file name with the release your team approved"],
    ["cmd", "show install summary", "Shows which image is active, committed or inactive. Run it before and after"],
    ["cmd", "install remove inactive", "Deletes old package files to free flash space before the next upgrade"],
    ["tip", "Pick a release on Cisco's recommended or long-lived train, read its release notes and open caveats, upgrade one lab or low-risk switch first, then roll out in waves. Commands and prompts can differ slightly between IOS XE versions: always check the guide for your exact release."],
    ["h", "Monitoring and documentation"],
    ["parts", [["Syslog", "Central server with search; alerts for err-disabled, MAC flapping, STP topology changes, power supply and fan failures"],
      ["SNMPv3 or telemetry", "Interface errors, utilisation, CPU and memory, PoE usage over time. SNMPv1 and v2c send the community in clear text"],
      ["Config backup", "Every night, automatically, with history and differences (for example Oxidized or RANCID, or the vendor's management platform)"],
      ["Source of truth", "One place for IP plan, VLANs, racks, cables and devices (for example NetBox). The config should match it, not the other way round"],
      ["Lifecycle", "A list of every switch with software version and Cisco end-of-sale and end-of-support dates; budget replacements a year ahead"]]],
    ["h", "German words you will hear in the team"],
    ["parts", [["Wartungsfenster", "maintenance window"], ["Änderungsantrag", "change request"], ["Rückfallplan", "rollback plan"], ["Netzplan", "network diagram and IP plan"], ["Abkündigung", "end-of-sale / end-of-life announcement"]]],
    ["part", "3", "Practice"],
    ["steps", ["Write your own golden template for an access switch (20 to 40 lines) and apply it in Packet Tracer",
      "Practise reload in 5 and reload cancel on a lab switch; then lock yourself out on purpose and let the reload save you",
      "Write a change record for 'add VLAN 50 to three access switches' with current state, commands, rollback and test",
      "Make a lifecycle table for five Cisco switch models you find in job ads: current software train and end-of-support date from cisco.com"]],
    ["done", ["Golden template written and applied", "reload in safety net tested", "Change record written", "Lifecycle table with sources"]],
    ["sum", ["One template per role, applied everywhere", "Current state, commands, rollback, test: every change", "Install mode: add, activate, commit; uncommitted = automatic rollback", "Syslog, SNMPv3, nightly backups and one source of truth"]]
  ], quiz: [
    ["Why should VTP be transparent or off in the golden template?", ["So a switch can never overwrite other switches' VLANs", "To make the switch faster", "Because VTP needs a licence", "To enable PoE"], 0],
    ["You use reload in 10 before a risky remote change. When must you NOT save the config?", ["Before you have checked that you still have access", "After the test succeeded", "Never save", "Always save first"], 0],
    ["On IOS XE in install mode, what happens if you activate a new image but do not commit it?", ["The switch returns to the old image after the next reload or when the rollback timer expires", "The new image stays forever", "The switch deletes all images", "Nothing can be activated without commit"], 0],
    ["Which SNMP version should you use, and why?", ["SNMPv3, because v1 and v2c send the community in clear text", "SNMPv1, because it is the fastest", "SNMPv2c, because it encrypts everything", "None, SNMP is not used any more"], 0],
    ["What is a 'source of truth' like NetBox for?", ["One place for IP plan, VLANs, devices and cables that the configs should match", "Storing user passwords", "Running Spanning Tree", "Replacing the switches"], 0]
  ]}

  ];
  more.forEach((m) => { if (!c.modules.some((x) => x.id === m.id)) c.modules.push(m); });

  c.res = (c.res || []).concat([
    ["Cisco: Configuring VTP (Catalyst 9300, IOS XE 17.17)", "https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-17/configuration_guide/vlan/b_1717_vlan_9300_cg/configuring_vtp.html"],
    ["Cisco: Performing device setup configuration, install mode (Catalyst 9300, IOS XE 17.14)", "https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-14/configuration_guide/sys_mgmt/b_1714_sys_mgmt_9300_cg/performing_device_setup_configuration.html"],
    ["Cisco: Operate and troubleshoot DHCP snooping on Catalyst 9000 switches", "https://www.cisco.com/c/en/us/support/docs/ip/dynamic-host-configuration-protocol-dhcp-dhcpv6/217055-operate-and-troubleshoot-dhcp-snooping.html"]
  ]);
})();
