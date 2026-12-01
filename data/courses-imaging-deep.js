/* Windows deployment and imaging depth road (backlog: Depth programme, item "Intune and Windows deployment", part 2 of 2).
   Part 2 of this item is in progress: this file adds the first 3 Professional modules to the "imaging" course
   (classic Autopilot vs Autopilot device preparation, WinPE and offline DISM servicing, in-place upgrades and Windows 11 readiness).
   2026-12-02 added 2 Foundation modules (Configuration Manager OSD task sequences, USMT and OneDrive user state).
   Still open for this item: 2 Senior modules, a casebook, a capstone lab and 10 interview questions.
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
  c.hours = 10;
  c.short = "WIM images, DISM and WinPE servicing, Sysprep, WDS/PXE, Autopilot (classic and device preparation), Configuration Manager OSD, user-state migration and in-place upgrades to Windows 11.";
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
})();
