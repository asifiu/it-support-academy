/* Scenario reels (rendered by js/reel.js). Written for this app.
   kind "fault": items {t, sym, diag, fix, nodes, bad (index of the failing link), badText, goodText}
   kind "cmd":   items {t (tile), title, cmd, out, nodes, flow, tip}
   "place" puts the reel into an existing lesson, right before its practice part. */
window.REELS = {
  net12: { kind: "fault", tag: "Networking · Support", title: "12 network problems every help desk sees", sub: "Symptom, the check that proves it, and the fix.", unit: "Scenario", foot: "Network troubleshooting series",
    place: [["lesson", "2-5"], ["module", "net/models"]],
    items: [
      { t: "No IP (169.254)", sym: "The PC shows 169.254.x.x and cannot reach anything.", diag: "ipconfig /all", fix: "Check cable or Wi-Fi, the port's VLAN and the DHCP server; then ipconfig /renew.", nodes: ["PC", "Switch", "DHCP server"], bad: 1, badText: "DHCP offer never arrives", goodText: "Address 10.10.10.123 leased" },
      { t: "DNS not resolving", sym: "Websites by name fail, ping 8.8.8.8 works.", diag: "nslookup intranet.firma.de", fix: "Point the client to the right DNS server; fix or restart the DNS service.", nodes: ["PC", "DNS server", "Website"], bad: 0, badText: "Name lookup times out", goodText: "Name resolved, page loads" },
      { t: "Wrong gateway", sym: "Local printers work, the internet does not.", diag: "ipconfig, then ping the gateway", fix: "Set the correct default gateway (DHCP option 3 or static setting).", nodes: ["PC", "Gateway", "Internet"], bad: 0, badText: "Packets go to a wrong address", goodText: "Traffic leaves via 10.10.10.1" },
      { t: "Duplicate IP", sym: "Connection drops on and off; Windows warns about an IP conflict.", diag: "arp -a (two MACs for one IP)", fix: "Remove the static IP on one device or create a DHCP reservation.", nodes: ["PC A", "Switch", "PC B"], bad: 1, badText: "Two devices claim .50", goodText: "Each device has its own address" },
      { t: "Wrong VLAN", sym: "After a desk move the user has no network.", diag: "show interfaces status (on the switch)", fix: "Put the access port into the user VLAN.", nodes: ["PC", "Port Gi0/12", "VLAN 10"], bad: 1, badText: "Port is in VLAN 30 (printers)", goodText: "Port in VLAN 10, address received" },
      { t: "Link down", sym: "Network icon shows a red cross; the port light is off.", diag: "Check the cable and port lights; Get-NetAdapter", fix: "Replace the patch cable or move to a working port; check the switch port is enabled.", nodes: ["PC", "Cable", "Switch"], bad: 0, badText: "No link on the adapter", goodText: "Link up at 1 Gbit/s" },
      { t: "Weak Wi-Fi", sym: "Video calls freeze in one room only.", diag: "netsh wlan show interfaces (signal %)", fix: "Use 5 GHz near an access point or a cable; report the coverage gap.", nodes: ["Laptop", "Access point", "Network"], bad: 0, badText: "Signal 28 %, packets lost", goodText: "Signal 84 % on 5 GHz" },
      { t: "Firewall blocks port", sym: "The app server answers ping, but the app cannot connect.", diag: "Test-NetConnection app01 -Port 8443", fix: "Request a firewall rule for exactly this port and source; test again.", nodes: ["Client", "Firewall", "App server"], bad: 1, badText: "TCP 8443 denied", goodText: "Port 8443 open for this subnet" },
      { t: "VPN will not connect", sym: "Home office users get an error when connecting.", diag: "Check scope, error code and the change calendar", fix: "Escalate to the network team with evidence; offer a browser workaround.", nodes: ["Home PC", "Internet", "VPN gateway"], bad: 1, badText: "IPsec ports blocked since last change", goodText: "Rule restored, tunnel up" },
      { t: "MTU too large", sym: "Over VPN, small pages load but big downloads stall.", diag: "ping -f -l 1400 server", fix: "Lower the MTU / set MSS clamping on the VPN.", nodes: ["Client", "VPN tunnel", "Server"], bad: 1, badText: "Large packets dropped", goodText: "MTU 1400, downloads complete" },
      { t: "Proxy settings", sym: "Only the browser fails; other apps work.", diag: "netsh winhttp show proxy; browser proxy settings", fix: "Fix or remove the wrong proxy (often set by an old policy or tool).", nodes: ["Browser", "Proxy", "Internet"], bad: 1, badText: "Proxy unreachable", goodText: "Direct or correct proxy works" },
      { t: "Congestion", sym: "Everything is slow every day at 9:00.", diag: "Interface utilisation in monitoring", fix: "Find the big consumer (backup, update), reschedule it or add QoS / bandwidth.", nodes: ["Office", "Uplink", "Internet"], bad: 1, badText: "Uplink at 100 %", goodText: "Backup moved to night, uplink at 35 %" }
    ] },

  win12: { kind: "cmd", tag: "Windows · Support", title: "12 commands for Windows support", sub: "What to type, what you see, what it tells you.", unit: "Command", foot: "Windows command series",
    place: [["lesson", "1-3"]],
    items: [
      { t: "ipconfig /all", title: "See the full network setup", cmd: "ipconfig /all", out: "IPv4 Address . . : 10.10.10.123\nDefault Gateway  : 10.10.10.1\nDNS Servers . . . : 10.10.10.10\nDHCP Enabled . . : Yes", nodes: ["Adapter", "10.10.10.123"], flow: "Address, gateway and DNS in one view", tip: "169.254.x.x means no DHCP answer." },
      { t: "ping", title: "Is the other side reachable?", cmd: "ping 10.10.10.1", out: "Reply from 10.10.10.1: bytes=32 time=1ms TTL=64\nPackets: Sent = 4, Received = 4, Lost = 0", nodes: ["PC", "Gateway"], flow: "4 sent, 4 received", tip: "No reply is not always 'down': ICMP may be blocked." },
      { t: "tracert", title: "Where does the path stop?", cmd: "tracert 8.8.8.8", out: " 1  1 ms  10.10.10.1\n 2  9 ms  192.0.2.1\n 3  *  *  *  Request timed out.", nodes: ["PC", "Hop 2"], flow: "Path stops after hop 2", tip: "Some routers never answer; look at where it really ends." },
      { t: "nslookup", title: "Does the name resolve?", cmd: "nslookup intranet.firma.de", out: "Server:  dc01.firma.local\nName:    intranet.firma.de\nAddress: 10.10.20.5", nodes: ["Name", "10.10.20.5"], flow: "Name to address", tip: "It shows WHICH DNS server answered." },
      { t: "Test-NetConnection", title: "Is the port open?", cmd: "Test-NetConnection fs01 -Port 445", out: "ComputerName     : fs01\nRemoteAddress    : 10.10.10.30\nTcpTestSucceeded : True", nodes: ["PC", "fs01:445"], flow: "File-share port reachable", tip: "Ping can work while the port is blocked." },
      { t: "gpupdate /force", title: "Apply Group Policy now", cmd: "gpupdate /force", out: "Computer Policy update has completed successfully.\nUser Policy update has completed successfully.", nodes: ["PC", "DC01"], flow: "New policies applied", tip: "Some settings need a sign-out or restart." },
      { t: "gpresult /r", title: "Which policies applied?", cmd: "gpresult /r", out: "Applied Group Policy Objects\n    U - Drive maps Sales\nThe following GPOs were not applied:\n    U - Drive maps HR  (Filtering: Denied)", nodes: ["User", "GPOs"], flow: "Applied and filtered GPOs", tip: "'Denied' usually means a missing group membership." },
      { t: "whoami /groups", title: "Which groups are in my logon token?", cmd: "whoami /groups", out: "FIRMA\\GG-Sales        Group\nFIRMA\\DL-Share-Sales  Alias", nodes: ["Token", "Groups"], flow: "Groups the server will see", tip: "New group missing? Sign out and in." },
      { t: "netstat -ano", title: "What is connected or listening?", cmd: "netstat -ano | findstr :3389", out: "TCP  0.0.0.0:3389  0.0.0.0:0  LISTENING  1180", nodes: ["Port 3389", "PID 1180"], flow: "Port to process", tip: "Match the PID in Task Manager > Details." },
      { t: "sfc /scannow", title: "Repair Windows system files", cmd: "sfc /scannow", out: "Verification 100% complete.\nWindows Resource Protection found corrupt files and successfully repaired them.", nodes: ["System files", "Repaired"], flow: "Corrupt files replaced", tip: "If it cannot repair, run DISM first, then sfc again." },
      { t: "DISM restorehealth", title: "Repair the Windows image", cmd: "DISM /Online /Cleanup-Image /RestoreHealth", out: "[==========================100.0%==========================]\nThe restore operation completed successfully.", nodes: ["Image", "Healthy"], flow: "Component store repaired", tip: "Needs internet or a source image." },
      { t: "Get-Service", title: "Which service is stopped?", cmd: "Get-Service Spooler", out: "Status   Name     DisplayName\nStopped  Spooler  Print Spooler", nodes: ["Spooler", "Stopped"], flow: "Service state at a glance", tip: "Restart-Service Spooler fixes many stuck print queues." }
    ] },

  m365tix: { kind: "fault", tag: "Microsoft 365 · Tickets", title: "10 Microsoft 365 tickets", sub: "Where it breaks between the user, Entra ID and the app.", unit: "Ticket", foot: "Cloud support series",
    place: [["lesson", "4-1"], ["module", "m365/users"]],
    items: [
      { t: "Account locked", sym: "Sign-in fails: account locked.", diag: "Entra sign-in logs: error 50053", fix: "Verify identity, wait for Smart Lockout or unlock; find the device with the old password.", nodes: ["User", "Entra ID", "Microsoft 365"], bad: 0, badText: "Too many wrong passwords", goodText: "Signed in after the old device was fixed" },
      { t: "New phone, no MFA", sym: "Authenticator is gone after a phone change.", diag: "User > Authentication methods", fix: "Verify identity, issue a Temporary Access Pass, register the new phone.", nodes: ["User", "Entra ID", "Microsoft 365"], bad: 0, badText: "No MFA method on the new phone", goodText: "New phone registered" },
      { t: "Blocked by policy", sym: "'You cannot access this right now.'", diag: "Sign-in log: 53003, Conditional Access tab", fix: "Find the policy; make the device compliant or adjust the policy with approval.", nodes: ["Device", "Entra ID", "Outlook"], bad: 1, badText: "Policy requires a compliant device", goodText: "Device compliant, access granted" },
      { t: "No licence", sym: "New user has no Outlook or Teams.", diag: "Admin center > user > Licences; usage location", fix: "Set usage location, assign the licence (by group); wait a few minutes.", nodes: ["User", "Licence", "Mailbox"], bad: 0, badText: "No licence, no mailbox", goodText: "Mailbox created" },
      { t: "Mailbox full", sym: "Cannot send mail any more.", diag: "Mailbox size in Outlook or the admin center", fix: "Clean large items, archive, share files as links.", nodes: ["Outlook", "Mailbox", "Recipient"], bad: 1, badText: "49.8 of 50 GB used", goodText: "Space freed, mail sent" },
      { t: "External mail missing", sym: "A customer's mail never arrived.", diag: "Exchange admin center > Message trace", fix: "Read the status: quarantined (release), rejected (sender's SPF/DKIM), or never sent.", nodes: ["Sender", "Protection", "Mailbox"], bad: 1, badText: "Quarantined as spam", goodText: "Released and allowed" },
      { t: "Shared mailbox", sym: "User cannot open info@ mailbox.", diag: "Mailbox permissions", fix: "Grant Full Access and Send As; Outlook adds it after a restart.", nodes: ["User", "Permission", "info@"], bad: 1, badText: "No Full Access", goodText: "Mailbox appears in Outlook" },
      { t: "OneDrive not syncing", sym: "Files show a red cross.", diag: "OneDrive icon > status; file names and paths", fix: "Rename invalid files, free disk space, sign in again or reset OneDrive.", nodes: ["PC", "OneDrive", "Cloud"], bad: 0, badText: "Sync paused: invalid file name", goodText: "Up to date" },
      { t: "Teams camera black", sym: "Camera works in other apps, not in Teams.", diag: "Windows privacy settings > Camera", fix: "Allow camera access for apps, restart Teams completely.", nodes: ["Camera", "Windows", "Teams"], bad: 1, badText: "Camera access off for apps", goodText: "Camera visible in Teams" },
      { t: "Outlook password loop", sym: "Outlook asks for the password again and again.", diag: "dsregcmd /status (AzureAdPrt); Credential Manager", fix: "Fix the device sign-in (PRT), remove old saved credentials, new profile if needed.", nodes: ["Outlook", "Device token", "Exchange"], bad: 1, badText: "No valid device token", goodText: "Silent sign-in works" }
    ] }
};

/* Put each reel into its lessons and modules, before the practice part (or at the end). */
(function () {
  const insert = (blocks) => {
    if (!Array.isArray(blocks)) return null;
    return (id) => {
      if (blocks.some((b) => b[0] === "reel" && b[1] === id)) return;
      const at = blocks.findIndex((b) => b[0] === "part" && b[1] === "3");
      blocks.splice(at < 0 ? blocks.length : at, 0, ["h", "Watch it: " + window.REELS[id].title], ["reel", id]);
    };
  };
  Object.entries(window.REELS).forEach(([id, R]) => (R.place || []).forEach(([kind, where]) => {
    let blocks = null;
    if (kind === "lesson") blocks = (window.LESSONS || {})[where];
    else { const [cid, mid] = where.split("/"); const c = (window.COURSES || []).find((x) => x.id === cid); const m = c && c.modules.find((x) => x.id === mid); blocks = m && m.blocks; }
    const put = insert(blocks); if (put) put(id);
  }));
})();
