/* Windows deployment and imaging depth road (backlog: Depth programme, item "Intune and Windows deployment", part 2 of 2).
   Part 2 of this item is in progress: this file adds the first 3 Professional modules to the "imaging" course
   (classic Autopilot vs Autopilot device preparation, WinPE and offline DISM servicing, in-place upgrades and Windows 11 readiness).
   2026-12-02 added 2 Foundation modules (Configuration Manager OSD task sequences, USMT and OneDrive user state).
   2026-12-02 (second run) added a casebook (Professional) and 2 Senior modules (deployment estate design, Windows 11 migration at scale).
   2026-12-02 (third run) added the capstone lab and 10 interview questions: part 2 is complete.
   Facts checked on Microsoft Learn, 2 Dec 2026:
   - MDT: "immediate retirement notice" page (last updated 6 Jan 2026): no updates, fixes or support; ConfigMgr removed support for MDT
     integration in the first release after 10 Oct 2025; remove MDT steps first, then the integration. ConfigMgr OSD stays supported.
   - WDS boot.wim page: Windows 11 boot.wim workflows blocked; hands-free deployment off by default from the April 2026 release
     (CVE-2026-0386 hardening); WDS deprecated beginning with the OS version after Windows Server 2025.
   - Secure Boot: KEK CA 2011 expires 24 Jun 2026, UEFI CA 2011 27 Jun 2026, Windows Production PCA 2011 19 Oct 2026 (Learn table);
     ADK 10.1.26100.1 (May 2024) boot images include the BlackLotus fix; never edit boot.<package_id>.wim by hand.
   - Windows 10 ESU (Learn FAQ): 61 USD per device Year One, doubles each year, max three years, Year One starts Nov 2025, Windows 10 22H2
     required, free in Windows 365, AVD and Azure VMs; LTSB/LTSC not covered.
   - Intune readiness reports: statuses Low/Medium/High risk, Replace device, Upgraded, Unknown; diagnostic data latency up to about 52 hours.
   Progress keys use the module id, so reordering keeps everyone's progress.
   Facts checked on Microsoft Learn and in web search, 30 Nov 2026:
   - Autopilot device preparation (Windows Autopilot V2) supports Microsoft Entra join only (Microsoft Learn FAQ). Classic Autopilot
     profiles take precedence over device preparation policies (Learn comparison page).
   - Microsoft's 2026 Autopilot training says device preparation removes several ESP dependencies that cause classic timeouts;
     app failures do not block device readiness.
   - Community write-ups (not Microsoft) say: device preparation needs Windows 11; classic Autopilot covers Windows 10 and 11 and up to
     100 apps, device preparation up to 25 apps and 10 scripts during OOBE; classic is still needed for Autopilot Reset, hybrid join,
     co-management and some devices. Confirm on the Learn comparison page before an interview or exam.
   - Classic and device preparation can exist in the same tenant; a device must be removed from classic registration before it
     can use device preparation (community write-ups; check the Learn FAQ).
   - Windows 11 minimums on Microsoft Learn: 1 GHz 64-bit CPU with 2 or more cores, 4 GB RAM, 64 GB storage, UEFI with Secure Boot
     capable, TPM 2.0, DirectX 12 with WDDM 2.0, display above 9 inches with 720p. Minimums unchanged for 24H2, 25H2 and 26H2
     (reported; confirm on the Learn requirements page). Generation 1 Hyper-V VMs cannot be upgraded in place to Windows 11.
   - DISM commands used here are the documented Windows ADK and Windows 11 syntax (dism /Mount-Image, /Add-Package, /Cleanup-Image,
     /Export-Image, /Unmount-Image /Commit). Windows PE is the boot image used by setup and task sequences. */
(function () {
  const c = (window.COURSES || []).find((x) => x.id === "imaging");
  if (!c) return;
  c.hours = 14;
  c.short = "WIM images, DISM and WinPE servicing, Sysprep, WDS/PXE, Autopilot (classic and device preparation), Configuration Manager OSD, user-state migration, in-place upgrades to Windows 11, a casebook, a capstone lab and interview practice.";
  c.cert = "Part of MD-102; daily work in field and desktop support";

  const lvl = { images: "Foundation", deploy: "Foundation" };
  c.modules.forEach((m) => { if (lvl[m.id] && !m.level) m.level = lvl[m.id]; });

  const mods = [

  { id: "imgauto", title: "Autopilot: classic or device preparation?", level: "Professional", blocks: [
    ["part", "1", "Big picture"],
    ["one", "Autopilot turns a box from the shop into the company's own PC on first start. Microsoft now offers two ways to do it: classic Windows Autopilot, which has been the standard for years, and Windows Autopilot device preparation, which is simpler and faster for new Windows 11 devices joined to Entra ID."],
    ["parts", [["Classic Autopilot", "Profiles, Enrollment Status Page (ESP) and device registration. Works with Entra join and hybrid join, Windows 10 and 11, and the full feature list (Autopilot Reset, co-management, HoloLens, Teams Rooms)"],
      ["Device preparation", "Assigned to the device or user, runs during the out-of-box experience, applies settings and a short list of apps and scripts, and does not wait for every app. Entra join only"],
      ["ESP", "The waiting screen of classic Autopilot. It blocks the desktop until required apps and policies finish, and it is the usual place where enrolment times out"]]],
    ["eg", "A bank rolls out 200 Windows 11 laptops to office staff, all Entra joined. Device preparation gives the user a desktop in minutes and installs the company browser and VPN client during setup. The same bank still has 30 old hybrid joined Windows 10 PCs in a plant, and those stay on classic Autopilot."],
    ["part", "2", "Go deeper"],
    ["h", "How to choose, in order"],
    ["steps", ["Is the device Windows 11 and Entra joined only? If not, classic Autopilot",
      "Does the device need Autopilot Reset, co-management, Teams Rooms or HoloLens? If yes, classic Autopilot",
      "Does the rollout need more apps than a short list, or must every required app finish before the user works? If yes, classic Autopilot with ESP",
      "Otherwise device preparation: faster first logon, fewer timeouts, and no ESP blocking on a single failed app"]],
    ["h", "What happens when both exist"],
    ["p", "The two can live in one tenant. Classic Autopilot profiles win over device preparation policies, so a device that still has a classic registration is never moved by accident. To move one device to device preparation, first remove its classic registration (the Learn FAQ explains the steps), then assign a device preparation policy and a device security group."],
    ["h", "Checking the result on the device"],
    ["cmd", "Get-ComputerInfo | Select-Object CsDomainRole, WindowsProductName, OsBuildNumber", "Confirms Windows 11 and the build before you pick a path"],
    ["cmd", "dsregcmd /status | findstr /i \"AzureAdJoined DomainJoined\"", "Shows whether the device is Entra joined, domain joined or both (hybrid)"],
    ["cmd", "Get-ChildItem C:\\ProgramData\\Microsoft\\IntuneManagementExtension\\Logs | Select-Object -First 5", "The Intune logs; search them for the device preparation or ESP results"],
    ["warn", "Do not assume a limit from a blog. The app count, Windows version and feature list change between releases. Read the comparison page on the day you design the rollout and write the date in your notes."],
    ["tip", "Good interview answer: 'New Windows 11 laptops, Entra joined, no hybrid needs: device preparation. Anything with hybrid join, Windows 10 or a must-finish app list: classic with ESP. I check the Learn comparison page first.'"],
    ["part", "3", "Practice"],
    ["steps", ["In a trial tenant, create a classic Autopilot profile and a device preparation policy for two different test groups",
      "Write a one-page decision table for your three typical devices: Windows 11 Entra, Windows 10 hybrid, kiosk",
      "Read the Learn comparison page and list three differences your table did not have, then update the table"]],
    ["done", ["I can name the classic, device preparation and ESP roles in one sentence each", "My decision table has a row for hybrid join and for Windows 10", "I checked the comparison page date in my notes"]],
    ["sum", ["Windows 11 and Entra join only: device preparation fits", "Hybrid, Windows 10, Autopilot Reset, co-management: classic", "Classic profiles beat device preparation policies", "Always confirm limits on Learn"]]
  ], quiz: [
    ["Which Autopilot option supports Entra join only?", ["Classic Autopilot", "Device preparation", "Hybrid Autopilot", "WDS"], 1],
    ["Which setting usually causes classic Autopilot to time out?", ["The Enrollment Status Page", "The wallpaper", "The product key", "The Store app"], 0],
    ["What do you do first to move one device from classic to device preparation?", ["Remove its classic registration", "Reinstall Windows", "Delete the Entra object", "Turn off Secure Boot"], 0]
  ]},

  { id: "imgwinpe", title: "WinPE and offline servicing with DISM", level: "Professional", blocks: [
    ["part", "1", "Big picture"],
    ["one", "Every deployment starts in Windows PE, a small Windows that runs from the boot image. Before the image is copied to the disk, the image itself can be changed: a new update, a driver for a new laptop model or a language pack. That is offline servicing. It is faster and more reliable than fixing the PC after it was built."],
    ["parts", [["Boot image (boot.wim)", "Windows PE that starts the PC and runs setup or the task sequence. Usually has the storage and network drivers you need"],
      ["Install image (install.wim)", "The Windows editions you install. Servicing and drivers go here"],
      ["Mount folder", "An empty folder where a WIM is opened for changes. Mounting does not copy the image, it opens it"]]],
    ["eg", "A school has 300 PCs and the image was built in March. It is now October. Instead of 300 installs of updates, the technician mounts the image once, adds the cumulative update and the driver for the new projector-friendly laptops, commits, and rebuilds the image in one hour."],
    ["part", "2", "Go deeper"],
    ["h", "The offline servicing cycle"],
    ["steps", ["Create an empty folder, for example C:\\Mount", "Mount the edition you need (check the index first)", "Add updates, drivers or language packs", "Clean up the component store", "Unmount and commit"]],
    ["cmd", "dism /Get-WimInfo /WimFile:C:\\Images\\install.wim", "Lists index numbers and names. Index 6 is often Windows 11 Pro, but always check"],
    ["cmd", "dism /Mount-Image /ImageFile:C:\\Images\\install.wim /Index:6 /MountDir:C:\\Mount", "Opens the Pro edition for changes. Output ends with: The operation completed successfully."],
    ["cmd", "dism /Image:C:\\Mount /Add-Package /PackagePath:C:\\Updates\\cumulative.msu", "Adds a Windows update package offline. Some updates need a second run"],
    ["cmd", "dism /Image:C:\\Mount /Add-Driver /Driver:C:\\Drivers\\Laptop-2026 /Recurse /ForceUnsigned", "Adds drivers from a folder. Use /ForceUnsigned only for drivers you have checked; the default is safer"],
    ["cmd", "dism /Image:C:\\Mount /Cleanup-Image /StartComponentCleanup /ResetBase", "Shrinks the component store. ResetBase makes the old updates permanent, so use it only when you are sure"],
    ["cmd", "dism /Unmount-Image /MountDir:C:\\Mount /Commit", "Saves all changes into the WIM. Use /Discard to throw them away"],
    ["h", "Export to a smaller or clean image"],
    ["cmd", "dism /Export-Image /SourceImageFile:C:\\Images\\install.wim /SourceIndex:6 /DestinationImageFile:C:\\Images\\win11-pro.wim /Compress:max", "Copies only one edition into a new, smaller WIM"],
    ["h", "Boot image servicing"],
    ["p", "The boot image can take the same commands. Mount boot.wim index 2 (Windows Setup), add the network and storage drivers the new hardware needs, and commit. If a new laptop model has no network in Windows PE, the image will not reach the share at all: check this in the first test."],
    ["warn", "A mounted image that stays open after a crash needs cleaning. Run dism /Cleanup-Wim, then dism /Get-MountedWimInfo, and remove any stale folder only after the mount is gone. Keep at least one backup copy of each WIM."],
    ["part", "3", "Practice"],
    ["steps", ["Mount an edition from a Windows 11 ISO, list its packages with dism /Image:C:\\Mount /Get-Packages, then unmount with /Discard",
      "Add one driver folder to a copy of the image, commit, and check the new driver with dism /Image:C:\\Mount /Get-Drivers",
      "Export one edition to a new WIM and compare the file sizes"]],
    ["done", ["I can list the editions of a WIM and pick the right index", "I can add a package and commit it", "I know when to use /Discard instead of /Commit"]],
    ["sum", ["Mount, service, clean up, commit or discard", "Boot image needs the drivers for Windows PE", "Export makes a smaller, single-edition image", "Back up every WIM before you change it"]]
  ], quiz: [
    ["Which DISM command saves the changes made to a mounted image?", ["/Commit", "/Apply-Image", "/Get-WimInfo", "/Online"], 0],
    ["Which image does Windows Setup start from?", ["install.wim", "boot.wim", "unattend.xml", "gpt.wim"], 1],
    ["What does /Discard do on /Unmount-Image?", ["Deletes the source ISO", "Throws away the changes", "Deletes the Windows PE", "Exports the image"], 1]
  ]},

  { id: "imgupgrade", title: "In-place upgrades and Windows 11 readiness", level: "Professional", blocks: [
    ["part", "1", "Big picture"],
    ["one", "An in-place upgrade installs a new Windows version over the current one and keeps the user's files, apps and settings. It is the least disruptive way to move a fleet, but only when the hardware is ready. Most of the work is checking the PC before anyone clicks Install."],
    ["parts", [["Windows Update / feature update", "The managed way. Intune or Windows Update for Business controls when each PC gets the new version"],
      ["Setup from the ISO", "setup.exe from a mounted Windows 11 ISO. Good for a technician at a desk or a scripted upgrade"],
      ["Wipe and reload", "Used when the PC is too old, the disk is full or the profile is broken. More work, but a clean start"]]],
    ["eg", "A law office has 40 PCs from 2019. Twelve have TPM 2.0 and Secure Boot; 28 do not. The twelve get the Windows 11 feature update from Intune. The 28 get a hardware plan: replace in the next budget round, and keep Windows 10 Extended Security Updates in the meantime."],
    ["part", "2", "Go deeper"],
    ["h", "The Windows 11 minimums (Microsoft Learn)"],
    ["parts", [["Processor", "64-bit, 1 GHz or faster, 2 or more cores, on the supported list"],
      ["Memory and storage", "4 GB RAM and 64 GB storage (plan for much more; updates need free space)"],
      ["Firmware", "UEFI with Secure Boot capable; TPM 2.0 must be present and enabled"],
      ["Graphics and screen", "DirectX 12 with a WDDM 2.0 driver; display larger than 9 inches with 720p"]]],
    ["h", "Check the PC before the upgrade"],
    ["cmd", "Get-Tpm | Select-Object TpmPresent, TpmReady, ManagedAuthLevel", "TpmPresent and TpmReady should both be True"],
    ["cmd", "Confirm-SecureBootUEFI", "True means Secure Boot is on. An error about 'Cmdlet not supported' means the PC uses legacy BIOS"],
    ["cmd", "msinfo32", "Look at BIOS Mode: UEFI is required. Also check Secure Boot State"],
    ["h", "Run the upgrade from the ISO, quietly"],
    ["cmd", "setup.exe /auto upgrade /quiet /eula accept /compat IgnoreWarning", "Upgrades, keeps files and apps, and reboots. Only use IgnoreWarning after you have read the compatibility report"],
    ["warn", "IgnoreWarning hides real blockers such as a driver that will fail. Use the default first, read the SetupAct log in C:\\$WINDOWS.~BT\\Sources\\Panther, and only then decide. Generation 1 Hyper-V VMs cannot be upgraded in place to Windows 11, so build a Generation 2 test VM instead."],
    ["tip", "A bad upgrade is rolled back by Windows for about 10 days. Your decision still needs a backup and a tested restore: the rollback is not a backup."],
    ["part", "3", "Practice"],
    ["steps", ["Run the three readiness checks on your lab VM and on your own PC, and write the results in one line each",
      "Create a Generation 2 Hyper-V VM with TPM and Secure Boot on, install Windows 10, then upgrade it in place from a Windows 11 ISO",
      "Find the upgrade log in C:\\$WINDOWS.~BT\\Sources\\Panther and find the line that shows the result"]],
    ["done", ["I can run the three readiness checks and explain each result", "My Generation 2 VM upgraded in place", "I found the Panther log and read one result line"]],
    ["sum", ["Upgrade is cheaper than rebuild only when hardware is ready", "TPM 2.0 and Secure Boot block the upgrade", "Check, back up, upgrade, read the log", "Do not hide warnings with IgnoreWarning"]]
  ], quiz: [
    ["Which command shows if Secure Boot is on?", ["Confirm-SecureBootUEFI", "Get-Service", "ipconfig", "chkdsk"], 0],
    ["A Generation 1 Hyper-V VM and Windows 11:", ["Can be upgraded in place", "Cannot be upgraded in place", "Needs a Windows 12 ISO", "Uses MDT"], 1],
    ["Which statement about rollback is correct?", ["It replaces a backup", "It is not a backup", "It keeps data forever", "It runs only on Windows Server"], 1]
  ]}
  ];

  // Foundation modules for part 2 (2026-12-02): placed right after the "deploy" module so the course reads Foundation to Professional.
  const found = [

  { id: "osd", title: "Configuration Manager OSD: the task sequence", level: "Foundation", blocks: [
    ["part", "1", "Big picture"],
    ["one", "Configuration Manager (ConfigMgr) is Microsoft's on-premises management system. Its operating system deployment (OSD) feature installs Windows on many PCs from one recipe, called a task sequence. The recipe starts a small Windows (Windows PE), partitions the disk, applies an image, adds drivers and apps, and then hands the PC to the user."],
    ["parts", [["Boot image", "The Windows PE that starts the PC from network (PXE) or USB and runs the task sequence. It must have the network and storage drivers for the hardware"],
      ["OS image", "The Windows edition (install.wim) that is copied to the disk. It is stored as an operating system image in ConfigMgr"],
      ["Driver package", "Drivers for one hardware model, added to the task sequence so the same image works on different laptops"],
      ["Distribution point", "The server that holds the files. PXE must be enabled on it for network boot"]]],
    ["eg", "A hospital IT team rebuilds 60 ward PCs after a fault. They plug each PC into the network, press F12, choose the deployment, and the task sequence wipes the disk, applies Windows 11, installs the drivers for the model and the ward apps. The technician only checks the result at the end."],
    ["part", "2", "Go deeper"],
    ["h", "The steps of a typical task sequence"],
    ["steps", ["Partition and format the disk (the UEFI layout for Windows 11 creates EFI, MSR and Windows partitions)",
      "Apply the OS image to the Windows partition",
      "Apply the driver package that matches the model",
      "Install the required applications and run scripts",
      "Restore the user state (if a migration is part of the job)",
      "Set the computer name, the domain join or the Entra join, then finish"]],
    ["h", "Where the content must be before a deployment"],
    ["p", "Every file a task sequence uses (boot image, OS image, driver packages, applications) must be distributed to at least one distribution point before the deployment runs. In the console this is done with Update Distribution Points on the boot image. A new boot image without a distribution point is the most common reason a PC says it cannot find the task sequence."],
    ["cmd", "Import-Module \"$env:SMS_ADMIN_UI_PATH\\..\\ConfigurationManager.psd1\"; Set-Location \"CM01:\"", "Loads the ConfigMgr PowerShell module and moves to the site drive. CM01 is the site code in this example; use your own"],
    ["cmd", "Get-CMTaskSequence | Select-Object Name, PackageID", "Lists the task sequences of the site, so you can check the name before you deploy one"],
    ["h", "Two checks that save hours"],
    ["steps", ["Press F8 in Windows PE (if the boot image has the command shell enabled in a test lab) and run ipconfig: if there is no IP address, the NIC driver is missing from the boot image",
      "Read smsts.log (in X:\\Windows\\Temp\\SMSTSLog during setup) for the first error; the last line with an error code is the step that failed"]],
    ["warn", "The Microsoft Deployment Toolkit (MDT) is retired and gets no updates (see the Deployment methods module). ConfigMgr OSD is still supported, but it needs a site server, distribution points and staff who know the console. Check the current ConfigMgr version on Microsoft Learn before you plan: Microsoft moved to an annual release cadence, and third-party sites list different update dates."],
    ["part", "3", "Practice"],
    ["steps", ["Read the list of boot images and OS images in a ConfigMgr lab (or the Microsoft Learn sandbox screenshots) and write down which one would start a PXE boot",
      "Draw the task sequence above on paper and mark the step that applies the driver package",
      "Find where smsts.log is kept and write down the three lines you would read first when a deployment fails"]],
    ["done", ["I can name the boot image, OS image, driver package and distribution point in one sentence each", "I know that content must be on a distribution point before the deployment", "I can say where to look first when a task sequence fails"]],
    ["sum", ["A task sequence is a recipe: partition, image, drivers, apps, user state, join", "The boot image needs the NIC and storage drivers", "Content must be on a distribution point", "Read smsts.log to find the failing step"]]
  ], quiz: [
    ["What does the boot image do in a ConfigMgr deployment?", ["Starts the PC into Windows PE to run the task sequence", "Stores the user files", "Installs Microsoft Office", "Creates the Entra ID account"], 0],
    ["Which file tells you which task sequence step failed?", ["smsts.log", "unattend.xml", "hosts", "boot.ini"], 0],
    ["Why must the content be on a distribution point before a deployment?", ["The PC downloads the files from it", "It makes the PC faster after the install", "It removes the product key", "It encrypts the disk"], 0]
  ]},

  { id: "usmt", title: "User state migration with USMT and OneDrive", level: "Foundation", blocks: [
    ["part", "1", "Big picture"],
    ["one", "When a user gets a new PC, the desktop, documents, browser favourites and Outlook settings should be there on the first day. The User State Migration Tool (USMT) copies these from the old PC into a store, and then restores them on the new PC. Many companies now use OneDrive Known Folder Move instead, so part of the work happens in the cloud."],
    ["parts", [["ScanState", "Runs on the old PC. It collects files and settings into a store (a folder on a share or a USB drive). It does not change the old PC"],
      ["LoadState", "Runs on the new PC. It reads the store and puts the files and settings back into each user profile"],
      ["Store", "The folder that holds the migrated data. Protect it: it contains personal files and it must be deleted after the job"],
      ["OneDrive Known Folder Move", "Desktop, Documents and Pictures are kept in OneDrive, so they come back when the user signs in"]]],
    ["eg", "A lawyer moves from an old laptop to a new one. Her Documents and Desktop are already in OneDrive, so they return at sign-in. Her Outlook profile and browser favourites are migrated with USMT from the old PC, and her local CAD templates are kept in the store as one extra folder."],
    ["part", "2", "Go deeper"],
    ["h", "The two commands"],
    ["cmd", "ScanState.exe \\\\server\\share\\migration\\mystore /i:MigDocs.xml /i:MigApp.xml /o /v:13 /l:ScanState.log", "/i reads the rule files (what to migrate), /o overwrites an old store, /v:13 turns on verbose logs, /l writes the log"],
    ["cmd", "LoadState.exe \\\\server\\share\\migration\\mystore /i:MigDocs.xml /i:MigApp.xml /v:13 /l:LoadState.log", "Restores the store on the new PC. Run it as an administrator and sign out afterwards, because some settings only apply at the next sign-in"],
    ["h", "Choose which users to move"],
    ["p", "By default USMT migrates every profile on the old PC. Use the user options to limit it. These examples come from Microsoft Learn."],
    ["cmd", "ScanState.exe \\\\server\\share\\migration\\mystore /ue:*\\* /ui:contoso\\*", "Include only the domain users of the Contoso domain and exclude all other users"],
    ["cmd", "ScanState.exe \\\\server\\share\\migration\\mystore /uel:90", "Migrate only users who logged on, or whose accounts changed, within the last 90 days"],
    ["cmd", "LoadState.exe \\\\server\\share\\migration\\mystore /lac /lae", "Creates local accounts on the new PC (/lac) and enables them (/lae). Without /lac, local accounts are not restored"],
    ["h", "Encrypted files"],
    ["p", "By default ScanState stops when it finds an EFS-encrypted file. /efs:decryptcopy decrypts it when it can, and fails if it cannot. /efs:copyraw keeps the file encrypted and moves the certificate, so the file works on the new PC only after the certificate is restored."],
    ["warn", "A migration store holds personal data. Put it on a share with limited permissions, use an encrypted USB drive for offline work, and delete it after the user signs in and confirms the result. Check the migration rules for each application: a rule can keep a setting but not a licence or a database connection."],
    ["tip", "Good field answer: 'Documents and Desktop come back from OneDrive at sign-in. For the rest I run ScanState on the old PC and LoadState on the new one, then I check the log for skipped files before I delete the store.'"],
    ["part", "3", "Practice"],
    ["steps", ["Create a folder called mystore on a lab share and run ScanState with /o and /v:13 on your test VM",
      "Open ScanState.log and find one line that shows a migrated user profile",
      "Repeat with /uel:1 and compare the number of migrated users in the two logs"]],
    ["done", ["I can explain ScanState and LoadState in one sentence each", "I know what /ue and /ui do and used one of them", "I know why the store must be deleted after the job"]],
    ["sum", ["ScanState on the old PC, LoadState on the new PC", "OneDrive Known Folder Move covers the usual folders", "Limit users with /ue, /ui and /uel", "The store holds personal data: protect it and delete it"]]
  ], quiz: [
    ["Which tool runs on the old PC and collects the user data?", ["ScanState", "LoadState", "DISM", "Sysprep"], 0],
    ["Which option migrates only users who logged on in the last 90 days?", ["/uel:90", "/ue:90", "/efs:skip", "/lac"], 0],
    ["Why must local accounts use /lac on LoadState?", ["Without it, local accounts are not created on the new PC", "It deletes the old store", "It turns on BitLocker", "It joins the domain"], 0]
  ]}

  ];
  found.forEach((m, k) => {
    if (!c.modules.some((x) => x.id === m.id)) {
      const i = c.modules.findIndex((x) => x.id === "deploy");
      c.modules.splice(i + 1 + k, 0, m);
    }
  });

  mods.forEach((m) => { if (!c.modules.some((x) => x.id === m.id)) c.modules.push(m); });

  // Part 2b (2026-12-02, second run): casebook (Professional) and 2 Senior modules, appended after the Professional modules.
  const later = [

  { id: "imgcases", title: "Imaging casebook: six real deployment incidents", level: "Professional", blocks: [
    ["part", "1", "Big picture"],
    ["one", "Deployment incidents are loud: a whole floor of new PCs that will not start, a rollout that stops on a Monday. Each case below shows what people saw, what the admin checked, the real cause, the fix and what changed afterwards. Stop at 'Your move', decide, then read on."],
    ["part", "2", "Go deeper"],
    ["h", "Case 1: PXE stops working on the newest laptops"],
    ["p", "Symptom: older PCs still boot from the network, but 30 new laptops show a Secure Boot violation right after the PXE download. Your move? The new laptops came with current firmware: the Secure Boot revocations for the BlackLotus bootkit (CVE-2023-24932) are already in their DBX, and the 2011 Microsoft certificates expired between June and October 2026. The boot image on the distribution point was built from an old ADK, so its boot manager is not trusted any more. Fix: update winpe.wim from a current ADK (Microsoft says ADK 10.1.26100.1 from May 2024 and later already contains the fix), then in ConfigMgr use 'Update Distribution Points' with 'Reload this boot image with the current Windows PE version', and recreate all USB and ISO media. Lesson: boot media age like milk. Rebuild them after every ADK, cumulative update or Secure Boot change."],
    ["h", "Case 2: the task sequence dies in WinPE with no network"],
    ["p", "Symptom: a new desktop model boots WinPE, shows 'Preparing network connections' and restarts. Your move? Press F8 (command support must be enabled on the boot image), run ipconfig: no IP address. SMSTS.log in X:\\Windows\\Temp\\SMSTS has no 'Found network adapter' line. The boot image lacks the network driver for this model. Fix: import the NIC driver into the driver catalog, add it to the boot image (network and storage drivers only), update the distribution points. Lesson: every new model starts with a WinPE test, before the first user ticket."],
    ["h", "Case 3: the boot image that 'fixed itself' and then broke"],
    ["p", "Symptom: after a colleague added a cumulative update directly to boot.<package_id>.wim on the server, clients fail to download the boot image with a hash mismatch. A week later the update is gone completely. Your move? Microsoft says never edit boot.<package_id>.wim by hand: the hash no longer matches, and any later change in the console rebuilds the file and throws the manual changes away. Fix: put the cumulative update into winpe.wim from the ADK, then reload the boot image in ConfigMgr. Lesson: change the source, not the generated copy."],
    ["h", "Case 4: WDS unattended installs suddenly wait for clicks"],
    ["p", "Symptom: a small branch office still uses Windows Deployment Services. After the April 2026 updates, PXE installs that used to run hands-free now stop at setup screens. Your move? Microsoft's WDS page says hands-free deployment is no longer supported by default from the April 2026 release (hardening for CVE-2026-0386). The office had also never noticed that boot.wim from Windows 11 media cannot be used with WDS at all, so they were deploying Windows 10. Fix: short term, read Microsoft's hardening guidance; real fix, move the office to Autopilot (or ConfigMgr OSD if on-premises is a must). Lesson: WDS is deprecated beginning with the Windows Server release after 2025, so treat any WDS site as a migration project."],
    ["h", "Case 5: one Windows 11 wave, 60 failed upgrades"],
    ["p", "Symptom: the second wave of the Windows 11 rollout shows 60 devices that roll back after the first restart. Your move? The Intune 'Windows feature update compatibility risks' report lists a third-party disk encryption agent with the issue 'Disk encryption blocking upgrade'. The pilot wave had no devices from the finance team, who are the only ones with that agent. Fix: update the agent to a supported version (or suspend its encryption as the vendor documents), then retry. Lesson: a pilot must contain every app and hardware combination, not only IT staff."],
    ["h", "Case 6: Autopilot device preparation ignored on refurbished laptops"],
    ["p", "Symptom: 20 laptops returned from a leasing partner should get the new device preparation flow, but they still show the old classic ESP. Your move? The hardware hashes are still registered for classic Autopilot. Classic profiles win over device preparation policies. Fix: deregister the devices from classic Autopilot, check they are in the right device group, then reset them. Lesson: device lifecycle includes cleaning up registrations when a device changes hands."],
    ["h", "Patterns across all six"],
    ["parts", [["Trust and age", "Cases 1 and 3: boot images and media must be rebuilt from the right source after security changes"],
      ["New hardware", "Cases 2 and 5: every new model and every app combination needs a test before the rollout"],
      ["Retired tools", "Case 4: MDT is retired, WDS is deprecated; old tools fail quietly"],
      ["Lifecycle data", "Case 6: registrations and groups must follow the device"]]],
    ["part", "3", "Practice"],
    ["steps", ["Rebuild case 2 in your lab: boot a VM with a network card your boot image lacks, then add the driver", "Write a post-incident review for case 1 (timeline, cause, impact, actions, owner)",
      "Make a checklist 'new hardware model' with five tests before the first rollout", "Explain case 4 in German in three sentences"]],
    ["done", ["One case rebuilt in the lab", "Post-incident review written", "I can name the four patterns"]],
    ["sum", ["Rebuild boot media after Secure Boot and ADK changes", "Change winpe.wim, never boot.<package_id>.wim", "New model = WinPE test first", "Classic Autopilot registration beats device preparation"]]
  ], quiz: [
    ["New laptops reject the PXE boot image with a Secure Boot error. Likely cause:", ["The boot image was built from an old ADK and its boot manager is no longer trusted", "The DHCP lease time", "A missing printer driver", "The user's password expired"], 0],
    ["In WinPE, ipconfig shows no IP address. First fix:", ["Add the network driver to the boot image", "Add a video driver to the OS image", "Reinstall Office", "Change the wallpaper"], 0],
    ["Where should you add a cumulative update for a ConfigMgr boot image?", ["winpe.wim from the ADK, then reload the boot image", "Directly into boot.<package_id>.wim", "Into the USMT store", "Into the task sequence variables"], 0],
    ["Why did refurbished laptops keep the classic ESP?", ["They were still registered for classic Autopilot, which takes precedence", "Device preparation needs Windows 10", "The ESP cannot be turned off", "Their batteries were old"], 0]
  ]},

  { id: "imgestate", title: "Deployment estate design: running OSD, Autopilot and the old tools side by side", level: "Senior", blocks: [
    ["part", "1", "Big picture"],
    ["one", "A real company never has one deployment method. It has new laptops from the shop, desktops in a factory without internet, a few VMs, and an old WDS server nobody dares to switch off. The senior job is to decide which method serves which device, which tools to retire and by when, and how to keep boot media trusted while the platform changes under you."],
    ["parts", [["Autopilot (classic or device preparation)", "Cloud provisioning on top of the OEM image. Target for new and reset devices with internet"],
      ["ConfigMgr OSD", "Fully supported for on-premises estates: bare metal, refresh, offline sites, special images"],
      ["MDT", "Retired. Microsoft announced immediate retirement: no updates, fixes or support, and ConfigMgr no longer supports MDT integration from the first release after 10 October 2025"],
      ["WDS", "Partly deprecated: boot.wim from Windows 11 media is blocked, hands-free deployment is off by default since April 2026, and the whole role is deprecated beginning with the Windows Server release after Windows Server 2025"]]],
    ["part", "2", "Go deeper"],
    ["h", "Which device gets which method"],
    ["steps", ["New device, internet, Entra join only, Windows 11: Autopilot device preparation",
      "New device that needs hybrid join, pre-provisioning or Autopilot Reset: classic Autopilot",
      "Bare metal or refresh in a site with ConfigMgr, or a device that must get a custom image (labs, production lines): ConfigMgr OSD",
      "Existing Windows 10 device with good hardware: in-place upgrade by feature update policy or task sequence (keeps apps and data)",
      "Anything still built by MDT or WDS: migration project with a date"]],
    ["h", "Leaving MDT behind safely"],
    ["p", "Microsoft's guidance for ConfigMgr sites is clear: remove all MDT steps from task sequences first, then remove the MDT integration, otherwise task sequences can become corrupt or fail to save. There is no in-place upgrade from MDT to another tool. Rebuild the logic: most MDT 'Gather' and rules work can be replaced by ConfigMgr task sequence variables, collection variables and small PowerShell steps."],
    ["warn", "MDT was never supported with Windows 11 and supports only the ADK for Windows 10, version 2004. Running Windows 11 deployments through MDT today means an unsupported tool on an old ADK with old boot files. That is a security risk, not only a support risk."],
    ["h", "Boot media trust after the 2026 Secure Boot change"],
    ["p", "The Microsoft Secure Boot certificates from 2011 expired in 2026 (KEK CA 2011 and UEFI CA 2011 in June, Windows Production PCA 2011 in October). New 2023 certificates replace them, delivered through Windows updates and OEM firmware. Devices that never got the new certificates still boot, but no longer receive new boot-level security fixes. For imaging this means: every boot image, ISO, USB stick and PXE source must be rebuilt from a current ADK, and during the transition you may need two boot images, one for devices that already have the revocations and one for those that do not."],
    ["cmd", "[System.Text.Encoding]::ASCII.GetString((Get-SecureBootUEFI db).bytes) -match 'Windows UEFI CA 2023'", "Returns True when the device's Secure Boot DB already trusts the 2023 Windows CA (command from Microsoft Learn)"],
    ["cmd", "Get-ItemProperty HKLM:\\SYSTEM\\CurrentControlSet\\Control\\SecureBoot\\Servicing | Select-Object UEFICA2023Status", "Shows the certificate update state; Microsoft's guidance says it should read Updated"],
    ["cmd", "Get-WinEvent -FilterHashtable @{LogName='System'; Id=1801,1795} -MaxEvents 5", "Event IDs that Microsoft lists as signs the certificate update has not been applied yet"],
    ["warn", "Revocations are irreversible while Secure Boot stays on. Never apply them fleet-wide before every boot medium you own is rebuilt, and pilot on each hardware model with BitLocker recovery keys already escrowed."],
    ["h", "Decision record for the estate"],
    ["parts", [["Context", "1,200 PCs: 900 office laptops, 250 factory desktops on an isolated network, 50 lab PCs; one MDT server, one WDS server, ConfigMgr current branch"],
      ["Decision", "Office laptops: Autopilot device preparation from the next hardware refresh. Factory and lab: ConfigMgr OSD. MDT and WDS switched off within 6 months"],
      ["Why", "MDT retired, WDS deprecated, Autopilot removes imaging for 75 percent of devices, one on-premises tool instead of three"],
      ["Risks", "Factory boot media and Secure Boot revocations; mitigation: rebuild media first, model-by-model pilot"],
      ["Exit criteria", "No task sequence with MDT steps, WDS role removed, every boot medium built from the current ADK"]]],
    ["tip", "Interview answer: 'I would map every device type to one method, retire MDT and WDS with a date, keep ConfigMgr OSD only where we really need on-premises imaging, and treat boot media as security assets that get rebuilt after each Secure Boot or ADK change.'"],
    ["part", "3", "Practice"],
    ["steps", ["List every deployment method in your lab or last job and map each device type to one method", "On a Secure Boot VM, run the three checks above and write down the results",
      "Write a one-page retirement plan for MDT or WDS with dates, owners and exit criteria", "Present your decision record to a friend in five minutes, then answer two 'why not' questions"]],
    ["done", ["Every device type has one method", "Secure Boot checks run and noted", "Retirement plan written with exit criteria"]],
    ["sum", ["Autopilot for new devices, ConfigMgr OSD where on-premises is needed", "MDT retired, WDS deprecated: plan the exit", "Rebuild every boot medium after Secure Boot and ADK changes", "Write the decision down with risks and exit criteria"]]
  ], quiz: [
    ["What is the support status of MDT?", ["Retired: no updates, fixes or support", "Fully supported for Windows 11", "Replaced by WDS", "Part of Intune Plan 2"], 0],
    ["Before removing MDT integration from ConfigMgr, you should...", ["Remove all MDT steps from task sequences", "Delete all boot images", "Turn off Secure Boot", "Uninstall the ADK"], 0],
    ["Which statement about WDS is correct?", ["boot.wim from Windows 11 media cannot be used to deploy Windows 11 with WDS", "WDS is the recommended tool for Windows 11", "WDS replaced Autopilot in 2026", "WDS needs Intune"], 0],
    ["Why rebuild boot media after the 2026 Secure Boot certificate change?", ["Old boot managers may no longer be trusted on updated devices", "To change the desktop wallpaper", "Because USB sticks expire", "To save licence costs"], 0]
  ]},

  { id: "imgmigrate", title: "Windows 11 migration at scale: waves, data and the last five percent", level: "Senior", blocks: [
    ["part", "1", "Big picture"],
    ["one", "Upgrading 50 PCs is a task. Upgrading 5,000 is a programme: you need data on which devices can upgrade, waves that grow as confidence grows, a plan for the devices that cannot upgrade, and numbers that tell management where you stand. Windows 10 support ended on 14 October 2025, so every Windows 10 device left today is either covered by paid Extended Security Updates (ESU) or an open risk."],
    ["part", "2", "Go deeper"],
    ["h", "Step 1: get the data"],
    ["parts", [["Windows feature update device readiness report", "Intune: Reports > Windows updates > Reports tab. Per device: Low risk, Medium risk, High risk, Replace device, Upgraded or Unknown, with system requirement, app and driver issues"],
      ["Windows feature update compatibility risks report", "The same data per app or driver: which asset blocks how many devices, and what to do"],
      ["Update readiness checker (Windows Autopatch)", "Checks hardware compatibility, safeguard holds, device activity and scan source before a feature update is offered"],
      ["Prerequisite", "Devices must be Intune managed or co-managed (or ConfigMgr with tenant attach) and send Windows diagnostic data. Data can take up to about 52 hours to appear"]]],
    ["warn", "'Unknown' is not 'fine'. A device with no diagnostic data has no readiness status. Fix diagnostic data first, otherwise your biggest risk group is invisible."],
    ["h", "Step 2: plan the waves"],
    ["steps", ["Wave 0: IT staff and lab devices. Goal: the process works end to end",
      "Wave 1 (pilot, about 5 percent): one device of every model and every department, chosen from the readiness report, not from volunteers only",
      "Wave 2 (early adopters, about 20 percent): only after wave 1 has a success rate you agreed on and no open blocking ticket",
      "Wave 3 and later (broad): the rest, in groups the service desk can handle per day",
      "Last group: High risk and Replace device. These get a decision, not an upgrade attempt"]],
    ["h", "Step 3: deal with the last five percent"],
    ["parts", [["Replace device", "Hardware that does not meet Windows 11 requirements (TPM 2.0, Secure Boot capable UEFI, supported CPU). Bring the refresh forward, or move the user to a Cloud PC"],
      ["High risk", "Blocking app or driver. Update or replace the app, test, then put the device in a later wave"],
      ["Must stay on Windows 10 for now", "Commercial ESU: about 61 US dollars per device for Year One (started November 2025), price doubles each year, maximum three years, Year Two runs from November 2026, and you cannot skip a year. Needs Windows 10 22H2. Free for Windows 10 in Windows 365, Azure Virtual Desktop and Azure VMs"],
      ["LTSC devices", "Windows 10 LTSB/LTSC have their own lifecycles and are not covered by Windows 10 ESU. Check each LTSC edition's date on Microsoft Lifecycle"]]],
    ["p", "Prices come from Microsoft Learn's ESU page and are list prices in US dollars; your volume licensing price in euros can differ. Check with your licensing partner before you put a number in a budget."],
    ["h", "Step 4: measure"],
    ["parts", [["Success rate per wave", "Upgraded devices divided by targeted devices. Agree the threshold (for example 98 percent) before the wave starts"],
      ["Rollback rate", "Devices that rolled back. Each rollback gets a Panther log review"],
      ["Tickets per 100 upgrades", "Tells you if the service desk can take a bigger wave"],
      ["Windows 10 left", "Devices still on Windows 10, split into: in a wave, replace, ESU, unknown"]]],
    ["cmd", "Get-ComputerInfo | Select-Object OsName, OsVersion, OsBuildNumber", "Quick check on one device after an upgrade"],
    ["cmd", "Get-Content C:\\$WINDOWS.~BT\\Sources\\Panther\\setupact.log -Tail 40", "During or after a failed upgrade: the last lines of the setup log show why it stopped"],
    ["tip", "Talk to management in three numbers: percent on Windows 11, devices that need a decision (replace or ESU), and the date the last wave ends. Detail belongs in the appendix."],
    ["part", "3", "Practice"],
    ["steps", ["In a trial tenant, generate the device readiness report for the newest Windows 11 version and note the status of each test device",
      "Write a wave plan for 1,000 devices with five waves, sizes, entry criteria and exit criteria",
      "Calculate the ESU cost for 80 devices that stay on Windows 10 for two more years, using the Learn list price, and write down the date you checked",
      "Build a one-slide status: percent upgraded, decisions needed, end date"]],
    ["done", ["Readiness report generated and read", "Wave plan with entry and exit criteria", "ESU calculation with source and date", "One-slide status for management"]],
    ["sum", ["Data first: readiness and compatibility reports, fix 'Unknown'", "Waves grow only when the numbers say so", "Replace, fix or ESU: every last device gets a decision", "Report three numbers to management"]]
  ], quiz: [
    ["A device shows 'Unknown' in the readiness report. What do you do first?", ["Make sure it sends Windows diagnostic data and is managed correctly", "Upgrade it immediately", "Treat it as Low risk", "Delete it from Intune"], 0],
    ["Which devices belong in the pilot wave?", ["One device of every model and department, chosen from the readiness data", "Only IT staff", "Only the CEO's devices", "Random devices"], 0],
    ["Commercial Windows 10 ESU pricing according to Microsoft Learn:", ["About 61 USD per device for Year One, doubling each year, maximum three years", "Free for all devices forever", "One fixed price for five years", "Only available for Windows 7"], 0],
    ["Where do you look when an upgrade rolls back?", ["The Panther setup logs such as setupact.log", "The printer queue", "The DHCP scope", "The Teams cache"], 0]
  ]}

  ];
  later.forEach((m) => { if (!c.modules.some((x) => x.id === m.id)) c.modules.push(m); });

  // Part 2c (2026-12-02, third run): capstone lab and 10 interview questions. This completes part 2 of the backlog item.
  // Facts checked on Microsoft Learn, 2 Dec 2026:
  // - ADK download page: ADK 10.1.26100.9457 (September 2026) with its Windows PE add-on supports Windows 11 26H2, 25H2, 24H2 and
  //   earlier supported versions, plus Windows Server 2025 and 2022. ADK 10.1.28000.3481 (October 2026) is only for Windows 11 26H1.
  //   The page also asks all ADK users to apply the latest ADK servicing patch (WSIM issue CVE-2026-25166). 32-bit WinPE is gone since 22H2.
  // - MDT supports no ADK newer than the ADK for Windows 10, version 2004 (Customize Windows PE boot images page).
  // - Device preparation: Windows 11 24H2 or later, or 22H2/23H2 with KB5035942; Entra join only; no pre-provisioning, self-deploying,
  //   existing devices or Autopilot Reset. The Learn comparison page lists "up to 25 essential applications" and "up to 10 scripts" in one
  //   table but "install more than 10 applications during OOBE: no" in another, so the two tables disagree on the app limit.
  // - Device association (added 27 Aug 2026) needs a physical device with TPM 2.0; virtual machines are not supported.
  // - Autopilot device guidelines: a test VM needs at least 2 processors and 4 GB memory.
  const final = [

  { id: "imgcapstone", title: "Capstone lab: deploy the PCs of 'Fahrradwerk Lindner GmbH'", level: "Professional", blocks: [
    ["part", "1", "Big picture"],
    ["one", "A fictional bicycle factory with 120 PCs: 80 office laptops that should become cloud-managed, 30 workshop PCs that run an old ERP client and stay domain joined for now, and 10 Windows 10 PCs that nobody has touched since 2019. You build every deployment path in a Hyper-V lab, move real user data, upgrade the old machines, break things on purpose, fix them from logs and hand it all over. At the end you can explain every tool in this course with your own lab as the example."],
    ["parts", [["Path A: new office laptops", "Autopilot device preparation (Entra join, Windows 11). Fast, no image"],
      ["Path B: workshop PCs", "Wipe-and-load with a task sequence or a WinPE + DISM image, domain joined, user data moved with USMT"],
      ["Path C: old Windows 10 PCs", "In-place upgrade to Windows 11 after a compatibility scan, or a 'replace' decision if the hardware fails"],
      ["Path D: the ones that do not fit", "Classic Autopilot for the shared kiosk PC at the gate (self-deploying needs classic, and a physical TPM)"]]],
    ["tip", "Lab only: a trial Intune tenant, Hyper-V VMs and made-up names. Never use a real company's name, devices, hashes or user data."],
    ["part", "2", "Go deeper"],
    ["h", "Stage 1: the toolbox (day 1)"],
    ["steps", ["Install the Windows ADK and the separate Windows PE add-on. On 2 Dec 2026 Microsoft Learn lists ADK 10.1.26100.9457 (September 2026) for Windows 11 26H2, 25H2 and 24H2; the newer 10.1.28000 kit is only for 26H1. Then apply the latest ADK servicing patch the page links to",
      "Build WinPE media and boot one empty Generation 2 VM from it",
      "Create the VMs: one host for ConfigMgr (optional, heavy), DC01 for the domain, and three client VMs: Generation 2, 2 or more processors, at least 4 GB RAM, Secure Boot on, virtual TPM on",
      "Write down every version you installed in a 'build sheet'. Interviewers love a build sheet"]],
    ["cmd", "copype amd64 C:\\WinPE_amd64\nMakeWinPEMedia /ISO C:\\WinPE_amd64 C:\\Lab\\WinPE_amd64.iso", "Run in an elevated 'Deployment and Imaging Tools Environment' prompt. copype copies the WinPE files; MakeWinPEMedia makes a bootable ISO"],
    ["cmd", "New-VM -Name LAB-W11-01 -Generation 2 -MemoryStartupBytes 4GB -NewVHDPath C:\\Lab\\LAB-W11-01.vhdx -NewVHDSizeBytes 80GB -SwitchName LabSwitch\nSet-VMProcessor -VMName LAB-W11-01 -Count 2\nSet-VMKeyProtector -VMName LAB-W11-01 -NewLocalKeyProtector\nEnable-VMTPM -VMName LAB-W11-01", "Hyper-V on the host: a Windows 11 capable VM with a virtual TPM. Without the key protector Enable-VMTPM fails"],
    ["h", "Stage 2: Path B, the image (day 2)"],
    ["steps", ["Copy install.wim from the Windows 11 ISO, list its indexes and pick Enterprise or Pro",
      "Mount it, add the latest cumulative update, enable one optional feature, commit and export a clean copy",
      "Apply it to a VM from WinPE with DISM, create boot files, start it and check the build number",
      "If you run ConfigMgr: import the same image and build a task sequence (format disk, apply OS, drivers, join domain, install the ERP client package). If not, write the same steps as a numbered DISM script"]],
    ["cmd", "dism /Get-WimInfo /WimFile:C:\\Img\\install.wim\ndism /Mount-Image /ImageFile:C:\\Img\\install.wim /Index:3 /MountDir:C:\\Mount\ndism /Image:C:\\Mount /Add-Package /PackagePath:C:\\Updates\\lcu.msu\ndism /Unmount-Image /MountDir:C:\\Mount /Commit\ndism /Export-Image /SourceImageFile:C:\\Img\\install.wim /SourceIndex:3 /DestinationImageFile:C:\\Img\\lindner.wim", "Index 3 is an example; use the index /Get-WimInfo shows for your edition. Export removes unused space and gives you a single-index file"],
    ["cmd", "dism /Apply-Image /ImageFile:E:\\lindner.wim /Index:1 /ApplyDir:W:\\\nbcdboot W:\\Windows /s S: /f UEFI", "Inside WinPE, after diskpart created the EFI partition (S:) and the Windows partition (W:)"],
    ["h", "Stage 3: Path B, the user data (day 3)"],
    ["steps", ["On an 'old' VM, sign in as a test user, create files on the desktop and in Documents, set a wallpaper and a mapped drive",
      "Run ScanState to a store on a file share, only for that user, with a log",
      "Re-image the VM with your image from stage 2, join the domain, then run LoadState",
      "Check: files, wallpaper and the mapped drive are back. If not, read the log and the /v:5 output, fix, repeat"]],
    ["cmd", "scanstate \\\\DC01\\USMT$\\PC07 /i:migdocs.xml /i:migapp.xml /ue:*\\* /ui:LINDNER\\anna /o /c /v:5 /l:C:\\Temp\\scan.log\nloadstate \\\\DC01\\USMT$\\PC07 /i:migdocs.xml /i:migapp.xml /ue:*\\* /ui:LINDNER\\anna /c /v:5 /l:C:\\Temp\\load.log", "/ue:*\\* excludes everyone, /ui: includes one user back. Use the same XML files for scan and load"],
    ["h", "Stage 4: Path C, the upgrade (day 4)"],
    ["steps", ["Install Windows 10 22H2 on one Generation 2 VM with a virtual TPM and one Generation 1 VM (no TPM, no UEFI)",
      "Run a compatibility scan only on both, read the exit code and the Panther logs",
      "Upgrade the Generation 2 VM in place; the Generation 1 VM gets the decision 'replace' (Generation 1 VMs cannot be upgraded to Windows 11 in place)",
      "Write the decision for each device in a table: upgrade, replace or ESU, with the reason"]],
    ["cmd", "D:\\setup.exe /auto upgrade /quiet /compat scanonly /noreboot\n$LASTEXITCODE", "A scan without changing anything. 0xC1900210 means no compatibility issues; 0xC1900208 means an app blocks the upgrade (the Panther logs name it)"],
    ["h", "Stage 5: Paths A and D, Autopilot (day 5)"],
    ["steps", ["Path A: a device preparation policy with a device security group, the company browser and the VPN client, Entra join. Test with a Windows 11 24H2 or later VM",
      "Path D: classic Autopilot with a hardware hash upload and a user-driven profile in the lab (self-deploying needs a physical TPM 2.0, so write it as a design note instead of testing it)",
      "Read the device preparation deployment report and the classic Autopilot report and note the difference in delay",
      "Remember: classic profiles win if a device has a classic registration. Deregister before you test device preparation on the same VM"]],
    ["warn", "Do not try device association on a VM: Microsoft Learn says it needs a physical device with a working TPM 2.0. Read about it, put it in your design notes, and test it only if you have a spare physical PC."],
    ["h", "Stage 6: break it, fix it (days 6 and 7)"],
    ["parts", [["Missing driver", "Remove the network driver from your boot image, PXE or ISO boot a VM, see it fail, add the driver with DISM /Add-Driver, test again"],
      ["Wrong index", "Apply index 1 (Home) instead of Enterprise. Notice it, explain how you would catch it in a task sequence"],
      ["USMT misses data", "Put files in C:\\Data (not a user folder). They do not migrate. Fix it with a custom XML rule or a OneDrive Known Folder Move decision"],
      ["Upgrade blocked", "Install an old app that blocks the upgrade, read the code and the log, remove or update the app"],
      ["Autopilot clash", "Leave a classic registration on a VM and assign device preparation. Watch the classic profile win, then fix it"]]],
    ["h", "Deliverables"],
    ["parts", [["Build sheet", "Every version: ADK, WinPE add-on, servicing patch, Windows build, cumulative update"],
      ["Decision record", "Which path for which device group, and why (one page)"],
      ["Runbooks", "Re-image a workshop PC, move a user, upgrade a Windows 10 PC, Autopilot a new laptop, what to do when it fails"],
      ["Repo", "Scripts and XML files on GitHub, without hashes, serial numbers, tenant IDs or product keys"],
      ["Lessons learned", "Three things that broke and what you changed"]]],
    ["part", "3", "Practice"],
    ["steps", ["Do the six stages over about seven lab days", "Record a 3-minute screen video: one workshop PC from WinPE to the desktop with the user's files back",
      "Ask the KI tutor to review your decision record like a senior endpoint engineer", "Put it on your CV as 'Windows deployment lab: WinPE and DISM imaging, USMT, in-place upgrade, Autopilot'"]],
    ["done", ["All four paths built and documented", "User data moved and checked", "Five failures caused and fixed from logs", "Repo pushed without secrets or hashes"]],
    ["sum", ["One estate, four paths: device preparation, image, upgrade, classic Autopilot", "Build sheet with every version", "Break it on purpose, fix it from logs", "Every device group has a written decision"]]
  ], quiz: [
    ["Which ADK does Microsoft Learn list for deploying Windows 11 25H2 (checked Dec 2026)?", ["ADK 10.1.26100.9457 with its WinPE add-on", "ADK for Windows 10 2004 only", "MDT 8456", "ADK 10.1.28000.3481, which is for 26H1 only"], 0],
    ["Why can you not test device association on your Hyper-V VMs?", ["It needs a physical device with TPM 2.0; VMs are not supported", "Hyper-V has no network", "It only works on Windows 10", "It needs MDT"], 0],
    ["setup.exe /compat scanonly returns 0xC1900210. What does it mean?", ["No compatibility issues found", "An app blocks the upgrade", "The disk is full", "The upgrade finished"], 0],
    ["Files in C:\\Data did not migrate with migdocs.xml. Best fix?", ["Add a custom XML rule (or move the data to a known folder) and test again", "Re-run ScanState with no changes", "Disable USMT logging", "Use Autopilot reset"], 0]
  ]},

  { id: "imginterview", title: "Windows deployment interview: 10 questions with model answers", level: "Professional", blocks: [
    ["part", "1", "Big picture"],
    ["one", "Deployment interviews check if you know which tool fits which situation, if you can read a failure from logs, and if you plan before you push to 1,000 devices. Shape every answer like this: what the tool does, when you choose it, how you check it worked, and what you do when it fails. Use your capstone lab as the example in every answer."],
    ["part", "2", "Go deeper"],
    ["h", "1. Explain the difference between imaging and Autopilot."],
    ["p", "Imaging (wipe-and-load) replaces what is on the disk with our own Windows image, usually from WinPE with a task sequence or DISM. Autopilot keeps the OEM's Windows and turns it into a company device on first start through Entra ID and Intune. Imaging gives full control and works offline or on-premises; Autopilot needs no image maintenance and can ship straight from the vendor to the user."],
    ["h", "2. Classic Autopilot or device preparation: how do you decide?"],
    ["p", "Device preparation fits new Windows 11 devices that are Entra joined only and need a short app list; it is simpler and its report is near real-time. Classic Autopilot is needed for hybrid join, Windows 10, pre-provisioning, self-deploying, Autopilot Reset, co-management, Teams Rooms or a long app list with ESP. They can live in one tenant, and a classic registration wins over a device preparation policy. Microsoft's own comparison tables differ on the exact app limit, so I check the current page before I promise a number."],
    ["h", "3. What is WinPE and why does it matter?"],
    ["p", "Windows PE is a small Windows that runs from RAM and is used by setup, task sequences and recovery tools. It needs the right storage and network drivers for the hardware, and it must match the ADK version. Because it boots before the full OS, it is also a Secure Boot topic: boot media must be built from a current ADK and patched."],
    ["h", "4. Walk me through servicing an image offline."],
    ["p", "Check the indexes with /Get-WimInfo, mount the right one, add the servicing stack and cumulative update, add drivers or features, check with /Get-Packages, unmount with /Commit, then export to a clean file. Then test the image on a VM before it goes to the distribution points. I keep a build sheet with each image version."],
    ["h", "5. A task sequence fails on a new laptop model. What do you do?"],
    ["p", "First smsts.log: in WinPE it is under X:\\Windows\\Temp\\SMSTSLog, later on the disk. If there is no IP address in WinPE, the boot image lacks a network driver. If the disk is not found, a storage driver is missing. I fix the boot image or driver package, update distribution points, test on one device, then release."],
    ["h", "6. How do you keep users' data during a re-image?"],
    ["p", "Two options: USMT with ScanState before and LoadState after, with migdocs.xml, migapp.xml and custom rules, or OneDrive Known Folder Move so the important folders are already in the cloud. Many companies use KFM for files and USMT only for special data or settings. Either way I test on a pilot user and read the logs, because data outside known folders is the usual miss."],
    ["h", "7. How do you plan the move from Windows 10 to Windows 11?"],
    ["p", "Data first: readiness and compatibility reports, fix 'Unknown' devices. Then waves: a pilot with every model and department, then growing waves with entry and exit criteria. Devices that fail hardware rules get a replace decision; the ones that must wait get Extended Security Updates. I report percent upgraded, decisions needed and the end date."],
    ["h", "8. An in-place upgrade rolls back. Where do you look?"],
    ["p", "The setup result code, then the Panther logs (setupact.log and setuperr.log under $WINDOWS.~BT). A compatibility scan with /compat scanonly tells me before the real run if an app or driver blocks it. Typical causes are an old security agent, a disk encryption tool, a driver or too little disk space."],
    ["h", "9. Is MDT still an option?"],
    ["p", "No. Microsoft has retired MDT: no updates, fixes or support, and it does not support any ADK newer than the one for Windows 10 version 2004. Configuration Manager removed MDT integration support, so I would remove MDT steps from task sequences first, then the integration. For new work I use ConfigMgr OSD, Autopilot or a scripted WinPE and DISM process."],
    ["h", "10. What changed with Secure Boot and boot media?"],
    ["p", "Microsoft's 2011 Secure Boot certificates expire during 2026 and the 2023 certificates replace them. Boot media and WinPE images must come from a current ADK and be patched, otherwise new or updated devices may not boot them. I never edit boot images by hand inside ConfigMgr; I rebuild them from the ADK and test on old and new hardware."],
    ["h", "German phrases for the interview"],
    ["parts", [["Wir haben das Image offline mit DISM aktualisiert.", "We updated the image offline with DISM."],
      ["Zuerst schaue ich ins Protokoll der Tasksequenz.", "First I look at the task sequence log."],
      ["Die Benutzerdaten haben wir mit USMT übernommen.", "We moved the user data with USMT."],
      ["Für alte Geräte haben wir entschieden: ersetzen oder ESU.", "For old devices we decided: replace or ESU."]]],
    ["part", "3", "Practice"],
    ["steps", ["Answer each question out loud in under 2 minutes; record yourself", "Add one example from the Fahrradwerk Lindner lab to every answer", "Ask the KI tutor to interview you with these questions and to ask one follow-up each time", "Answer questions 5 and 6 in German"]],
    ["done", ["I can answer all 10 without reading", "Every answer has a lab example", "I practised two answers in German"]],
    ["sum", ["What it does, when to choose it, how to check, what if it fails", "Logs first: smsts.log, Panther, USMT logs", "Pilot before every wave", "MDT retired; current ADK and patched boot media"]]
  ], quiz: [
    ["Where is smsts.log while the task sequence still runs in WinPE?", ["X:\\Windows\\Temp\\SMSTSLog", "C:\\Users\\Public", "The Intune portal", "The DHCP server"], 0],
    ["A task sequence in WinPE has no IP address. Most likely cause?", ["The boot image lacks the network driver", "The user has no licence", "OneDrive is full", "The printer is offline"], 0],
    ["Which statement about MDT is correct (Dec 2026)?", ["It is retired and supports no ADK newer than the one for Windows 10 2004", "It is the recommended tool for Windows 11 26H2", "It replaced Autopilot", "It is part of Intune"], 0],
    ["'Protokoll' in 'Protokoll der Tasksequenz' means...", ["Log", "Licence", "Image", "Driver"], 0]
  ]}

  ];
  final.forEach((m) => { if (!c.modules.some((x) => x.id === m.id)) c.modules.push(m); });
})();
