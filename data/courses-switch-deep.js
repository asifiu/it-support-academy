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
