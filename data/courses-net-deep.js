/* Networking depth road (backlog: Depth programme, item "Networking fundamentals + CCNA switching").
   Part 1 (2026-12-03): marks the four original "net" modules as Foundation and adds 3 Foundation modules
   (the ten weekly network tickets, Ethernet/MAC/ARP: one frame's journey, the client troubleshooting toolkit)
   and 1 Professional module (TCP and UDP in depth: handshake, windows, retransmissions, MTU and MSS).
   Still open for this item: more Professional modules (switching internals in ccna-switch), 2 Senior modules,
   a casebook, a capstone lab and 10 interview questions.
   Facts checked 3 Dec 2026:
   - Cisco support document 117398 (cisco.com): IOS ARP cache timeout is 4 hours (240 minutes) by default, set per interface
     with "arp timeout <seconds>". MAC address table aging default 300 seconds (Cisco IOS reference, global command).
   - Microsoft Learn, Get-NetNeighbor: the neighbor cache is the ARP cache for IPv4; states Unreachable, Incomplete, Probe,
     Delay, Stale, Reachable, Permanent.
   - Reachable time of about 30 seconds, randomised between 15 and 45 seconds, comes from the neighbor model in RFC 4861;
     Windows shows ReachableTime and BaseReachableTime in Get-NetIPInterface.
   Progress keys use the module id, so the order can change safely. */
(function () {
  const c = (window.COURSES || []).find((x) => x.id === "net");
  if (!c) return;
  c.hours = 16;
  c.short = "OSI and TCP/IP, Ethernet, MAC tables and ARP, IPv4 and subnetting, IPv6, TCP and UDP in depth, the ten weekly network tickets, the client troubleshooting toolkit and the Cisco CLI.";

  const lvl = { models: "Foundation", ipv4: "Foundation", ipv6: "Foundation", cli: "Foundation" };
  c.modules.forEach((m) => { if (lvl[m.id] && !m.level) m.level = lvl[m.id]; });

  // Foundation modules, placed in learning order inside the course.
  const before = [

  { id: "netjob", title: "The network at work: ten tickets you will see every week", level: "Foundation", blocks: [
    ["part", "1", "Big picture"],
    ["one", "Users never say \"the network is down\" for the right reason. They say \"the internet is broken\" when DNS fails, when Wi-Fi drops, when the VPN expired or when one website is slow. Your job is to turn a vague complaint into one layer and one cause, fast."],
    ["h", "What the network does in a normal office"],
    ["parts", [["Access", "Cables, wall sockets, switch ports and Wi-Fi access points bring every device onto the LAN"],
      ["Addressing", "DHCP gives each device an IP address, mask, gateway and DNS server"],
      ["Names", "DNS turns names like fileserver.firma.local or outlook.office.com into IP addresses"],
      ["Path out", "The default gateway (router or firewall) sends traffic to other networks and the internet"],
      ["Remote", "VPN brings home workers into the company network"],
      ["Separation", "VLANs keep staff, guests, printers, phones and servers in their own networks"]]],
    ["part", "2", "Go deeper"],
    ["h", "The ten weekly tickets and the first question to ask"],
    ["parts", [["1. \"No internet\" on one PC", "Does it have an IP? ipconfig. 169.254.x.x means DHCP did not answer"],
      ["2. \"No internet\" for the whole floor", "Same switch or same VLAN? Look for an outage first, do not fix one PC at a time"],
      ["3. \"Website does not open\"", "Can you reach it by IP? If yes, it is DNS, not the network"],
      ["4. Wi-Fi keeps dropping", "Which access point, which band, how far away? Roaming and weak signal cause most of these"],
      ["5. VPN connects but nothing works", "Wrong DNS over VPN, split tunnel rules or an address clash with the home router (both 192.168.1.0/24)"],
      ["6. Printer offline", "Ping the printer. Did it get a new DHCP address? Printers should have reservations"],
      ["7. Network drive missing", "Can you reach the server name? Is the user signed in to the domain? Often DNS or an expired password"],
      ["8. Everything is slow", "Slow for one app or for everything? Test speed by cable, check duplex and errors on the switch port"],
      ["9. New desk, no network", "Is the wall socket patched to a switch port, and is that port in the right VLAN?"],
      ["10. Teams calls break up", "Wi-Fi or cable? Packet loss and jitter matter more than speed for voice"]]],
    ["h", "Work from the bottom up"],
    ["steps", ["Physical: link light, cable, Wi-Fi connected?", "IP: correct address, mask and gateway (ipconfig /all)", "Gateway: ping the default gateway", "Outside by IP: ping 1.1.1.1 or another known address your firewall allows", "Name: nslookup the name; if this fails but the IP works, it is DNS", "Application: Test-NetConnection to the port the app uses"]],
    ["eg", "A user writes: \"SAP does not work, internet is broken\". You find: ping to the gateway works, ping to 1.1.1.1 works, nslookup sap.firma.local fails. That is a DNS ticket for the server team, not a network outage. Your ticket note says exactly that, so nobody restarts a switch for nothing."],
    ["warn", "Do not reset the network stack (netsh int ip reset) as a first step. It hides the cause and sometimes removes settings the company set on purpose."],
    ["tip", "Always ask: only you, or colleagues too? One user means the device. Many users in one place means a switch, VLAN, access point or DHCP scope."],
    ["part", "3", "Practice"],
    ["steps", ["Write the six bottom-up steps on a card and use them on your own PC", "For each of the ten tickets, write one German sentence you would say to the user (for example: \"Ist nur Ihr PC betroffen oder auch Ihre Kollegen?\")", "Break your lab client on purpose (wrong DNS server, wrong gateway) and find the cause with the six steps"]],
    ["done", ["I can name the layer for each of the ten tickets", "I can tell DNS problems from connection problems in one minute"]],
    ["sum", ["One user = device, many users = shared part", "IP works but name does not = DNS", "169.254.x.x = no DHCP answer", "Bottom up: link, IP, gateway, outside, name, app"]]
  ], quiz: [
    ["Ping to 8.8.8.8 works, but no website opens by name. Most likely?", ["Broken cable", "DNS problem", "Wrong VLAN", "Switch loop"], 1],
    ["Twelve users on one floor lose the network at the same time. First step?", ["Reset each PC's network stack", "Look for a shared cause: switch, uplink or VLAN", "Reinstall the drivers", "Ask each user to restart"], 1],
    ["VPN connects, but no internal server is reachable, and the home network is 192.168.1.0/24 like the office. Likely cause?", ["Address overlap between home and office networks", "Expired Windows licence", "Wrong printer driver", "Full mailbox"], 0],
    ["For Teams call quality, which values matter most?", ["Download speed only", "Packet loss and jitter", "Disk space", "CPU temperature"], 1]
  ]},

  { id: "ethernet", title: "Ethernet, MAC tables and ARP: one frame's journey", level: "Foundation", blocks: [
    ["part", "1", "Big picture"],
    ["one", "Inside one network, devices do not talk by IP address. They talk by MAC address in Ethernet frames. A switch learns where each MAC address lives, and ARP is how a PC finds the MAC address that belongs to an IP address."],
    ["parts", [["MAC address", "48 bits, written as 6 hex pairs (00-1A-2B-3C-4D-5E). The first half names the vendor (OUI)"],
      ["Ethernet frame", "Destination MAC, source MAC, type, the data (an IP packet), and a check value (FCS) at the end"],
      ["MAC address table", "The switch's list: this MAC lives behind that port, in this VLAN"],
      ["ARP", "\"Who has 192.168.10.1? Tell 192.168.10.50.\" A broadcast question, a unicast answer"]]],
    ["part", "2", "Go deeper"],
    ["h", "How a switch learns and forwards"],
    ["steps", ["A frame arrives on port 5. The switch writes the source MAC and port 5 into its table (learning)",
      "It looks up the destination MAC. Known: send it out of that one port only (forwarding)",
      "Unknown destination, broadcast or most multicast: send it out of every other port in the same VLAN (flooding)",
      "Destination is on the same port it came from: drop it (filtering)",
      "Entries that are not used age out, by default after 300 seconds on Cisco switches"]],
    ["cmd", "SW1# show mac address-table dynamic\n          Mac Address Table\n-------------------------------------------\nVlan    Mac Address       Type        Ports\n----    -----------       --------    -----\n  10    001a.2b3c.4d5e    DYNAMIC     Gi1/0/5\n  10    0050.56aa.0101    DYNAMIC     Gi1/0/24", "Each line: VLAN, MAC, how it was learned, port. Many MACs on one port (Gi1/0/24) usually means another switch or a phone with a PC behind it"],
    ["cmd", "SW1# show mac address-table address 001a.2b3c.4d5e", "Find the port of one device. This is how you find which wall socket a PC uses"],
    ["h", "ARP step by step"],
    ["steps", ["PC 192.168.10.50 wants to send to 192.168.10.1 (its gateway). It checks its ARP cache first",
      "No entry: it sends an ARP request to the broadcast MAC ffff.ffff.ffff. Every device in the VLAN sees it",
      "Only 192.168.10.1 answers, with a unicast ARP reply that contains its MAC",
      "The PC stores the pair in its cache and sends the real frame",
      "Target in another network? The PC never ARPs for the remote server. It ARPs for its default gateway and sends the frame there"]],
    ["cmd", "arp -a\n\nInterface: 192.168.10.50 --- 0x7\n  Internet Address      Physical Address      Type\n  192.168.10.1          00-50-56-aa-01-01     dynamic\n  192.168.10.255        ff-ff-ff-ff-ff-ff     static", "The Windows ARP cache. The gateway line must be there after any traffic leaves the PC"],
    ["cmd", "Get-NetNeighbor -AddressFamily IPv4 -State Reachable,Stale", "The same cache in PowerShell. Microsoft calls it the neighbor cache; states include Reachable, Stale, Incomplete and Unreachable"],
    ["h", "How long entries live"],
    ["parts", [["Windows", "An entry stays Reachable for about 15 to 45 seconds (base 30, randomised), then turns Stale and is checked again when used"],
      ["Cisco IOS router", "ARP entries time out after 4 hours by default (arp timeout, per interface)"],
      ["Cisco switch MAC table", "300 seconds by default (mac address-table aging-time, global)"]]],
    ["p", "The two timers on Cisco are very different. If a router still has the old ARP entry but the switch has forgotten the MAC, the switch floods the frames until the host talks again. This is normal but can surprise you in a capture."],
    ["warn", "Two devices with the same IP address make ARP answers fight. Users see a connection that works, drops, and works again. Windows logs an address conflict; on the switch you see the same IP pointing to two MACs over time."],
    ["tip", "Incomplete in Get-NetNeighbor means the PC asked and nobody answered: wrong VLAN, the target is off, or a firewall on the target drops it."],
    ["part", "3", "Practice"],
    ["steps", ["Run arp -a, then arp -d * as admin, then ping your gateway and run arp -a again: watch the entry come back", "Capture in Wireshark with the filter arp and find one request and its reply", "In Packet Tracer, connect 3 PCs to a switch, ping between them and watch show mac address-table fill"]],
    ["done", ["I can explain learning, flooding, forwarding and filtering", "I can find a device's switch port from its MAC", "I know why a PC ARPs for the gateway, not for the remote server"]],
    ["sum", ["Inside a VLAN: MAC addresses; between networks: IP addresses", "Unknown destination = flood in the VLAN", "Remote target = ARP for the gateway", "Cisco: MAC aging 300 s, ARP 4 h"]]
  ], quiz: [
    ["A switch receives a frame for a MAC address it does not know. It...", ["Drops it", "Floods it to all other ports in the VLAN", "Sends it to the router", "Sends an ARP request"], 1],
    ["A PC wants to reach a server in another subnet. Which MAC does it ARP for?", ["The server's MAC", "Its default gateway's MAC", "The DNS server's MAC", "The broadcast MAC"], 1],
    ["What does the switch use to fill its MAC address table?", ["Destination MAC of frames", "Source MAC of frames", "IP addresses", "DHCP leases"], 1],
    ["Default MAC address table aging time on a Cisco switch:", ["30 seconds", "300 seconds", "4 hours", "Never"], 1],
    ["Get-NetNeighbor shows Incomplete for an IP. Meaning?", ["The ARP request got no answer", "The entry is static", "DNS failed", "The cable is unplugged on the PC"], 0]
  ]},

  { id: "nettools", title: "The client troubleshooting toolkit, with real output", level: "Foundation", blocks: [
    ["part", "1", "Big picture"],
    ["one", "Six tools solve most network tickets on Windows: ipconfig, ping, tracert, nslookup, Test-NetConnection and netstat. The skill is not typing them. The skill is reading the output and knowing what each line rules out."],
    ["parts", [["ipconfig /all", "Do I have the right address, mask, gateway and DNS?"], ["ping", "Can I reach this IP, and how stable is it?"], ["tracert", "Where on the path does it stop?"],
      ["nslookup", "Does the name resolve, and from which DNS server?"], ["Test-NetConnection", "Is a TCP port open from here?"], ["netstat / Get-NetTCPConnection", "Which connections does this PC have right now?"]]],
    ["part", "2", "Go deeper"],
    ["h", "ipconfig /all: read these lines"],
    ["cmd", "ipconfig /all\n\nEthernet adapter Ethernet:\n   DHCP Enabled. . . . . . . . . . . : Yes\n   IPv4 Address. . . . . . . . . . . : 192.168.10.50(Preferred)\n   Subnet Mask . . . . . . . . . . . : 255.255.255.0\n   Lease Obtained. . . . . . . . . . : Thursday, 3 December 2026 08:02:11\n   Default Gateway . . . . . . . . . : 192.168.10.1\n   DHCP Server . . . . . . . . . . . : 192.168.20.10\n   DNS Servers . . . . . . . . . . . : 192.168.20.10", "Good: address in the right range, gateway in the same subnet, company DNS. A public DNS like 8.8.8.8 on a domain PC is a red flag: internal names will fail"],
    ["p", "If you see Autoconfiguration IPv4 Address 169.254.x.x, the PC asked for DHCP and nobody answered. Check the link, the VLAN of the switch port and the DHCP scope (full?). ipconfig /release and /renew asks again."],
    ["h", "ping: more than up or down"],
    ["cmd", "ping -n 20 192.168.10.1\n\nReply from 192.168.10.1: bytes=32 time<1ms TTL=255\n...\nPackets: Sent = 20, Received = 20, Lost = 0 (0% loss)", "On a LAN the time should be under 1 to 2 ms. Some loss or jumping times on cable points to a bad cable or port"],
    ["parts", [["Request timed out", "No answer. The target may be off, or a firewall drops ICMP (Windows firewall does this by default for many profiles)"],
      ["Destination host unreachable", "Usually from your own PC or the gateway: no ARP answer or no route"],
      ["TTL in the reply", "Starts at 128 on Windows, 64 on Linux, 255 on many network devices; each router hop lowers it by 1"]]],
    ["warn", "A failed ping does not prove a server is down. Many servers block ICMP. Test the real service port with Test-NetConnection before you escalate."],
    ["h", "tracert: where does it stop?"],
    ["cmd", "tracert -d 10.20.30.40\n\n  1    <1 ms    <1 ms    <1 ms  192.168.10.1\n  2     2 ms     1 ms     1 ms  10.0.0.1\n  3     *        *        *     Request timed out.\n  4     5 ms     4 ms     5 ms  10.20.30.40", "-d skips name lookups and is much faster. Stars on one hop in the middle are normal when that router does not answer; only stars until the end mean the path breaks"],
    ["h", "nslookup: which server answered?"],
    ["cmd", "nslookup fileserver.firma.local\n\nServer:  dc01.firma.local\nAddress:  192.168.20.10\n\nName:    fileserver.firma.local\nAddress:  192.168.20.25", "The first two lines show which DNS server answered. Wrong server = wrong DNS setting. Non-existent domain = the record is missing or you asked the wrong server"],
    ["cmd", "Resolve-DnsName fileserver.firma.local -Server 192.168.20.10", "PowerShell version; -Server lets you ask one DNS server directly to compare answers"],
    ["cmd", "ipconfig /flushdns", "Clears the PC's DNS cache after a record was changed"],
    ["h", "Test-NetConnection: is the port open?"],
    ["cmd", "Test-NetConnection fileserver.firma.local -Port 445\n\nComputerName     : fileserver.firma.local\nRemoteAddress    : 192.168.20.25\nRemotePort       : 445\nInterfaceAlias   : Ethernet\nSourceAddress    : 192.168.10.50\nTcpTestSucceeded : True", "True means the TCP handshake worked: network, routing and firewall are fine for this port. Problem is higher up (permissions, the app). False means something on the path blocks or the service does not listen"],
    ["parts", [["445", "SMB, file shares"], ["3389", "Remote Desktop"], ["443", "HTTPS, Microsoft 365, most web apps"], ["88 / 389", "Kerberos / LDAP to a domain controller"], ["53", "DNS"]]],
    ["h", "netstat: what is this PC talking to?"],
    ["cmd", "netstat -ano | findstr :443", "Connections to port 443 with the process ID (last column). Find the program with: tasklist /fi \"pid eq 1234\""],
    ["cmd", "Get-NetTCPConnection -State Listen | Sort-Object LocalPort", "Which ports this PC listens on; useful when a local service \"does not answer\""],
    ["tip", "Paste the important output lines into the ticket. \"Ping OK, nslookup fails on dc01\" saves the 2nd level team ten minutes."],
    ["part", "3", "Practice"],
    ["steps", ["Run each tool once on your PC and write in your own words what every line means", "In the lab, block TCP 445 on a server with the Windows firewall, then show the difference between ping and Test-NetConnection", "Point your lab client at a public DNS server and watch internal names fail; fix it and flush the cache"]],
    ["done", ["I can say what each tool rules out", "I always test the real port before I say \"server down\""]],
    ["sum", ["ipconfig /all first", "Ping fails does not mean down", "tracert -d is faster", "nslookup shows which DNS server answered", "Test-NetConnection -Port proves the path to a service"]]
  ], quiz: [
    ["Test-NetConnection to port 445 shows TcpTestSucceeded : True, but the user cannot open the share. Where do you look next?", ["The cable", "Permissions or the share itself", "The switch", "The DHCP scope"], 1],
    ["A domain PC has DNS server 8.8.8.8. What breaks first?", ["Internet websites", "Internal names like the domain and file server", "Wi-Fi", "Printing by IP"], 1],
    ["tracert shows * * * on hop 3, but hop 4 is the target and answers. Meaning?", ["The path is broken at hop 3", "Hop 3 does not answer traceroute probes; the path works", "DNS failed", "The target is down"], 1],
    ["Which tool shows which DNS server answered your query?", ["ping", "nslookup", "netstat", "arp"], 1]
  ]}
  ];

  // Professional module: placed at the end of the course.
  const later = [

  { id: "tcpdeep", title: "TCP and UDP in depth: handshakes, windows, MTU and retransmissions", level: "Professional", blocks: [
    ["part", "1", "Big picture"],
    ["one", "Most \"the network is slow\" tickets are really TCP stories: a lost packet that must be sent again, a window that is too small for a long line, or a packet that is too big for a tunnel. If you can read TCP, you can prove whether the network or the application is slow."],
    ["parts", [["TCP", "Connection, order, reliability, flow control. Web, mail, SMB, RDP, SSH"],
      ["UDP", "No connection and no resend. The application handles loss itself. DNS, DHCP, NTP, voice and video, QUIC (HTTP/3)"],
      ["MTU", "Largest IP packet a link carries. Ethernet: 1500 bytes"],
      ["MSS", "Largest TCP payload in one segment. With 1500 MTU: 1500 - 20 (IP) - 20 (TCP) = 1460"]]],
    ["part", "2", "Go deeper"],
    ["h", "The handshake and what each flag means"],
    ["steps", ["Client sends SYN with its starting sequence number and its MSS", "Server answers SYN-ACK: its own sequence number, and acknowledges the client's", "Client sends ACK. The connection is open; data flows",
      "Closing: each side sends FIN and gets an ACK. RST ends a connection at once (port closed, or a firewall or app refuses it)"]],
    ["parts", [["SYN, no answer", "Something on the path drops it (firewall), or the host is not there. Client retries, then times out"],
      ["SYN, then RST", "Host is there, but nothing listens on the port, or a firewall actively rejects"],
      ["Handshake fine, then stalls", "Look at MTU, window size or the application, not at basic reachability"]]],
    ["h", "Sequence numbers, ACKs and retransmissions"],
    ["p", "TCP numbers every byte. The receiver acknowledges the next byte it expects. When a segment is lost, the receiver keeps sending the same ACK (duplicate ACKs). After three duplicate ACKs the sender resends at once (fast retransmit). If no ACK comes at all, the sender waits for its retransmission timer, which is much slower and doubles on each try."],
    ["eg", "A user in a branch office says copying a 2 GB file takes forever. In Wireshark you see many \"TCP Dup ACK\" and \"TCP Retransmission\" lines. The cause is not the file server: there is packet loss on the branch link. On the switch, show interfaces shows a growing CRC error counter on the uplink. A new cable fixes it."],
    ["h", "Window size and long lines"],
    ["p", "The receive window says how many bytes may be in flight without an ACK. On a link with high delay, a small window means the sender waits for ACKs most of the time. The maximum speed of one TCP connection is about window size divided by round-trip time. Example: 64 KB window and 40 ms RTT gives about 65,536 / 0.04 = 1.6 MB/s (about 13 Mbit/s), even on a 1 Gbit/s line. Modern systems use window scaling to grow the window far beyond 64 KB; a device in the path that strips the scaling option causes exactly this slow transfer."],
    ["h", "MTU, MSS and the \"some websites hang\" problem"],
    ["p", "VPN and other tunnels add their own headers, so the real MTU inside is smaller than 1500. Small packets pass, big ones are too large. If the sender set Don't Fragment (normal for TCP) and the ICMP message \"fragmentation needed\" is blocked by a firewall, the big packets vanish silently. The page starts to load, then hangs. This is called a PMTUD black hole."],
    ["cmd", "ping -f -l 1472 192.168.20.25", "-f sets Don't Fragment, -l the payload size. 1472 + 8 (ICMP) + 20 (IP) = 1500. If this fails with \"Packet needs to be fragmented but DF set.\" lower the size until it works to find the real path MTU"],
    ["cmd", "netsh interface ipv4 show subinterfaces", "Shows the MTU each Windows interface uses, for example 1500 on Ethernet and a smaller value on many VPN adapters"],
    ["tip", "The usual fix is on the network side: allow the ICMP \"fragmentation needed\" messages, or let the VPN or firewall clamp the TCP MSS. Do not lower the MTU on single PCs as a permanent fix."],
    ["h", "UDP problems look different"],
    ["parts", [["No handshake", "You cannot \"test the port\" the same way; Test-NetConnection only tests TCP"], ["Loss is not repaired", "In voice, loss above about 1% is heard as gaps; the app does not resend"],
      ["Firewalls and state", "Firewalls keep UDP \"sessions\" with short timers; long silent periods can break one-way audio"], ["Big DNS answers", "DNS falls back to TCP 53 for large answers; blocking TCP 53 breaks some lookups"]]],
    ["h", "Reading it in Wireshark"],
    ["parts", [["tcp.flags.syn==1 && tcp.flags.ack==0", "All connection attempts"], ["tcp.analysis.retransmission", "Resent segments: loss somewhere"], ["tcp.analysis.duplicate_ack", "Receiver is missing data"],
      ["tcp.flags.reset==1", "Refused or killed connections"], ["tcp.analysis.zero_window", "Receiver is full: the application or disk is too slow, not the network"], ["icmp.type==3", "Destination unreachable messages, including fragmentation needed (code 4)"]]],
    ["p", "Use Statistics > Conversations to find the biggest flows, and the time column to see the RTT between a request and its ACK. Zero window and slow application answers with fast ACKs mean the server is slow. Retransmissions and duplicate ACKs mean the network loses packets."],
    ["warn", "Only capture on devices and networks you are allowed to. Captures contain user data; delete them when the ticket is closed and never attach them to tickets that many people can read."],
    ["part", "3", "Practice"],
    ["steps", ["Capture opening one website and find the three handshake packets and the MSS value in the SYN", "Run Test-NetConnection to a closed port and find the RST in the capture", "Find the path MTU to a server in your lab with ping -f -l", "Calculate the maximum single-connection speed for a 256 KB window and 25 ms RTT"]],
    ["done", ["I can tell network loss from a slow server in a capture", "I can explain a PMTUD black hole in three sentences", "I can find the path MTU with ping"]],
    ["sum", ["SYN no answer = dropped; SYN then RST = refused", "Dup ACKs and retransmissions = loss", "Zero window = slow receiver", "Speed of one connection is about window / RTT", "Tunnels shrink the MTU; blocked ICMP makes big packets vanish"]]
  ], quiz: [
    ["You see SYN from the client and RST from the server. Meaning?", ["A firewall drops the packets silently", "The host is reachable but nothing listens on that port (or it is actively refused)", "DNS failed", "The cable is broken"], 1],
    ["Many duplicate ACKs and retransmissions in a capture point to...", ["A slow application", "Packet loss on the path", "A wrong DNS server", "An expired certificate"], 1],
    ["With an Ethernet MTU of 1500, the usual TCP MSS is...", ["1500", "1480", "1460", "1400"], 2],
    ["Over VPN, small pages load but large downloads hang. A likely cause is...", ["MTU too large for the tunnel and blocked ICMP fragmentation-needed messages", "A full mailbox", "A wrong subnet mask on the printer", "An expired user password"], 0],
    ["Roughly how fast is one TCP connection with a 64 KB window and 40 ms RTT?", ["About 1.6 MB/s", "About 160 MB/s", "Full line speed", "About 16 KB/s"], 0],
    ["The receiver advertises a zero window. Where is the problem?", ["The network loses packets", "The receiving application or host cannot keep up", "The switch has a loop", "ARP failed"], 1]
  ]}
  ];

  // Insert Foundation modules: netjob first, ethernet after models, nettools after ipv6.
  const at = (id) => c.modules.findIndex((x) => x.id === id);
  const put = (m, afterId) => { if (c.modules.some((x) => x.id === m.id)) return; const i = afterId ? at(afterId) : -1; c.modules.splice(i + 1, 0, m); };
  put(before[0], null);
  put(before[1], "models");
  put(before[2], "ipv6");
  later.forEach((m) => { if (!c.modules.some((x) => x.id === m.id)) c.modules.push(m); });

  c.res = (c.res || []).concat([
    ["Cisco: ARP timeout and MAC aging explained (support document 117398)", "https://www.cisco.com/c/en/us/support/docs/ip/address-resolution-protocol-arp/117398-qanda-arp-timeout-00.html"],
    ["Microsoft Learn: Get-NetNeighbor (Windows ARP / neighbor cache)", "https://learn.microsoft.com/powershell/module/nettcpip/get-netneighbor"],
    ["Microsoft Learn: Test-NetConnection", "https://learn.microsoft.com/powershell/module/nettcpip/test-netconnection"],
    ["Wireshark User's Guide", "https://www.wireshark.org/docs/wsug_html_chunked/"]
  ]);
})();
