window.CONCEPTS = {
  "0-0": {
    "story": "ต้องการเครื่องฝึกที่ทำพังได้โดยไม่กระทบ Windows",
    "how": "VMware แบ่งทรัพยากรจากเครื่องจริงให้ VM สองเครื่อง; RHEL เป็น guest OS; Snapshot ช่วยย้อนสถานะ แต่ไม่ใช่ backup แยกเครื่อง",
    "nodes": [
      {
        "name": "Windows",
        "desc": "เครื่องจริง"
      },
      {
        "name": "VMware",
        "desc": "จำลองฮาร์ดแวร์"
      },
      {
        "name": "node1 + nfsserver",
        "desc": "สอง VM บน network Lab"
      },
      {
        "name": "Snapshot",
        "desc": "จุดย้อนกลับ"
      }
    ],
    "commands": "ip -br a ดู IP ของ guest; ssh ควบคุม guest จาก Windows",
    "troubleshoot": "SSH ไม่ได้: ตรวจ IP, NAT, sshd, firewall"
  },
  "1-1": {
    "story": "บริษัทต้องการ Server ให้บริการเว็บตลอดเวลา",
    "how": "Kernel จัดการ hardware ผ่าน system calls; RHEL รวม kernel กับ utilities, libraries และ package; application ทำงานใน user space",
    "nodes": [
      {
        "name": "Hardware / VM",
        "desc": "CPU RAM disk NIC"
      },
      {
        "name": "Linux kernel",
        "desc": "จัดสรรทรัพยากร"
      },
      {
        "name": "RHEL user space",
        "desc": "Bash systemd libraries"
      },
      {
        "name": "Application",
        "desc": "เว็บ ฐานข้อมูล SSH"
      }
    ],
    "commands": "uname ดู kernel; /etc/os-release ดู distribution",
    "troubleshoot": "ติดตั้ง package ไม่ได้: ตรวจ OS release และ repo"
  },
  "1-2": {
    "story": "ต้องจัดการ Server ที่ไม่มีหน้าจอให้คลิก",
    "how": "Terminal รับและแสดงข้อความ; Bash ตีความ command, option, argument; โปรแกรมขอทรัพยากรจาก kernel แล้วส่งผลกลับ",
    "nodes": [
      {
        "name": "Keyboard",
        "desc": "คำสั่งที่พิมพ์"
      },
      {
        "name": "Terminal",
        "desc": "รับแสดงข้อความ"
      },
      {
        "name": "Bash",
        "desc": "ตีความและเรียกโปรแกรม"
      },
      {
        "name": "Program + kernel",
        "desc": "ประมวลผล"
      }
    ],
    "commands": "whoami ดูผู้ใช้; pwd ดูตำแหน่ง; hostname ดูเครื่อง",
    "troubleshoot": "command not found: ตรวจการสะกด PATH และ package"
  },
  "1-3": {
    "story": "ต้องหาไฟล์ตั้งค่าและสำรองข้อมูลโดยไม่หลงตำแหน่ง",
    "how": "Directory tree เริ่มที่ /; ชื่อไฟล์ชี้ inode; hard link เป็นชื่ออีกชื่อของ inode เดียว; symlink เก็บ path ไปเป้าหมาย",
    "nodes": [
      {
        "name": "/",
        "desc": "รากของ tree"
      },
      {
        "name": "/etc /home /var",
        "desc": "config ผู้ใช้ log"
      },
      {
        "name": "Directory entry",
        "desc": "ชื่อไฟล์"
      },
      {
        "name": "Inode + data",
        "desc": "metadata และข้อมูล"
      }
    ],
    "commands": "pwd ls cd นำทาง; ln สร้าง hard link; ln -s สร้าง symlink",
    "troubleshoot": "No such file: ตรวจ path ตัวพิมพ์ และ link target"
  },
  "1-4": {
    "story": "ต้องใช้คำสั่งที่จำ option ไม่ได้ในห้องสอบออฟไลน์",
    "how": "คู่มืออยู่ในเครื่อง; man แบ่งตาม section; --help สรุป syntax; /usr/share/doc เก็บเอกสาร package",
    "nodes": [
      {
        "name": "Question",
        "desc": "สิ่งที่ต้องการรู้"
      },
      {
        "name": "man -k",
        "desc": "ค้น keyword"
      },
      {
        "name": "man 1 / man 5",
        "desc": "คำสั่งหรือรูปแบบไฟล์"
      },
      {
        "name": "VM",
        "desc": "ทดลองและตรวจผล"
      }
    ],
    "commands": "man 1 passwd อธิบายคำสั่ง; man 5 passwd อธิบายไฟล์",
    "troubleshoot": "หาคู่มือไม่เจอ: ตรวจ package คู่มือและ man index"
  },
  "1-5": {
    "story": "ต้องกรอง error จาก log นับพันบรรทัด",
    "how": "stdin คือ input, stdout คือผลปกติ, stderr คือ error; pipe เชื่อม stdout ไปคำสั่งถัดไป; redirection เปลี่ยนปลายทาง; editor แก้เนื้อหาไฟล์",
    "nodes": [
      {
        "name": "Input",
        "desc": "ไฟล์หรือคีย์บอร์ด"
      },
      {
        "name": "Command",
        "desc": "ประมวลผล"
      },
      {
        "name": "stdout / stderr",
        "desc": "ผลและ error"
      },
      {
        "name": "Pipe / redirect",
        "desc": "ส่งต่อหรือบันทึก"
      }
    ],
    "commands": "grep กรอง; > เขียนทับ; >> ต่อท้าย; vim/nano แก้ไฟล์",
    "troubleshoot": "เนื้อหาหาย: ตรวจว่าพลาดใช้ > แทน >> หรือไม่"
  },
  "1-6": {
    "story": "พนักงานใหม่ต้องเข้าระบบโดยไม่ให้สิทธิ์ admin ทั้งหมด",
    "how": "User มี UID, group มี GID; process ทำงานด้วย identity; group กำหนดสิทธิ์ร่วม; sudo อนุญาตตาม policy",
    "nodes": [
      {
        "name": "User",
        "desc": "ตัวตน alice"
      },
      {
        "name": "Group",
        "desc": "ทีม devops"
      },
      {
        "name": "Process identity",
        "desc": "UID/GID"
      },
      {
        "name": "Resource / sudo",
        "desc": "นโยบายเข้าถึง"
      }
    ],
    "commands": "id ตรวจกลุ่ม; useradd สร้าง user; usermod -aG เพิ่มกลุ่ม",
    "troubleshoot": "กลุ่มยังไม่มา: เปิด session ใหม่แล้วตรวจ id"
  },
  "1-7": {
    "story": "ไฟล์เงินเดือนควรอ่านได้เฉพาะทีมที่ได้รับอนุญาต",
    "how": "Kernel เลือกสิทธิ์ owner/group/others ตาม identity; r/w/x สำหรับ directory ต่างจากไฟล์; umask จำกัด permission เริ่มต้น",
    "nodes": [
      {
        "name": "UID/GID",
        "desc": "ผู้ขอเข้าถึง"
      },
      {
        "name": "Owner Group Others",
        "desc": "เลือกชุดสิทธิ์"
      },
      {
        "name": "r w x",
        "desc": "ตรวจการกระทำ"
      },
      {
        "name": "Allow / deny",
        "desc": "ACL และ SELinux ยังมีผล"
      }
    ],
    "commands": "ls -l/stat ดู mode; chmod แก้สิทธิ์; chown แก้เจ้าของ",
    "troubleshoot": "Permission denied: ตรวจ parent directory, identity, ACL, SELinux"
  },
  "1-8": {
    "story": "Application ใช้ CPU สูงจน Server ช้า",
    "how": "โปรแกรมเป็นไฟล์; เมื่อรันจะเกิด process ที่มี PID และ memory; scheduler จัดสรร CPU; signal ขอเปลี่ยนสถานะ",
    "nodes": [
      {
        "name": "Executable",
        "desc": "โปรแกรมบน disk"
      },
      {
        "name": "Process / PID",
        "desc": "อินสแตนซ์ที่รัน"
      },
      {
        "name": "CPU / RAM",
        "desc": "ทรัพยากร"
      },
      {
        "name": "Signal",
        "desc": "ขอหยุดหรือควบคุม"
      }
    ],
    "commands": "ps/top ดู process; kill -TERM ขอหยุด PID ที่ตรวจแล้ว",
    "troubleshoot": "ก่อน kill ตรวจ PID owner command และผลกระทบ"
  },
  "1-9": {
    "story": "เมื่อคืน Server reboot แล้วเว็บไซต์ไม่กลับมาทำงาน",
    "how": "systemd จัดการ unit; start เปลี่ยนสถานะปัจจุบัน; enable กำหนดความสัมพันธ์ตอน boot; สองสถานะแยกกันสำหรับ service ทั่วไป",
    "nodes": [
      {
        "name": "Boot / request",
        "desc": "เหตุการณ์เริ่มต้น"
      },
      {
        "name": "systemd",
        "desc": "service manager"
      },
      {
        "name": "httpd.service",
        "desc": "นิยามวิธีเริ่ม Apache"
      },
      {
        "name": "Process / socket",
        "desc": "บริการที่ทำงาน"
      }
    ],
    "commands": "systemctl start เริ่มตอนนี้; enable ตั้งตอน boot; status ตรวจสถานะ",
    "troubleshoot": "Service failed: systemctl status และ journalctl -u ตรวจสาเหตุ"
  },
  "1-10": {
    "story": "ต้องดูแล Server จากเครื่องอื่นอย่างปลอดภัย",
    "how": "SSH ตรวจ host identity และยืนยัน user; private key อยู่ client; public key ที่อนุญาตอยู่ server; ข้อมูลส่งผ่านช่องทางเข้ารหัส",
    "nodes": [
      {
        "name": "SSH client",
        "desc": "เริ่มเชื่อมต่อ"
      },
      {
        "name": "Network / firewall",
        "desc": "อนุญาต TCP"
      },
      {
        "name": "sshd",
        "desc": "ตรวจ authentication"
      },
      {
        "name": "Shell",
        "desc": "session ของ user"
      }
    ],
    "commands": "ssh เชื่อมต่อ; ssh-keygen สร้างคู่กุญแจ; ตรวจ sshd status",
    "troubleshoot": "Timeout ตรวจ network; Permission denied ตรวจ authentication"
  },
  "1-11": {
    "story": "ping IP ได้ แต่เข้าเว็บไซต์ด้วยชื่อไม่ได้",
    "how": "DNS แปลงชื่อเป็น IP; IP/prefix ระบุเครือข่าย; routing table เลือก next hop; NetworkManager บันทึก profile ถาวร",
    "nodes": [
      {
        "name": "Hostname",
        "desc": "ชื่อปลายทาง"
      },
      {
        "name": "DNS / hosts",
        "desc": "แปลงเป็น IP"
      },
      {
        "name": "Route",
        "desc": "เลือก interface/gateway"
      },
      {
        "name": "NIC",
        "desc": "ส่ง packet"
      }
    ],
    "commands": "ip a ดู address; ip route ดูเส้นทาง; getent hosts ตรวจชื่อ; nmcli ดู profile",
    "troubleshoot": "แก้ network ผ่าน console; แยกปัญหา DNS gateway firewall"
  },
  "1-12": {
    "story": "ติดตั้งเว็บเซิร์ฟเวอร์ที่ต้องพึ่ง library หลายตัว",
    "how": "RPM เก็บไฟล์และ metadata; DNF หา dependency จาก repo และทำ transaction; RPM database เก็บข้อมูล package ที่ติดตั้ง",
    "nodes": [
      {
        "name": "Repository",
        "desc": "แหล่ง package"
      },
      {
        "name": "DNF",
        "desc": "resolve dependency"
      },
      {
        "name": "RPM transaction",
        "desc": "ติดตั้งและบันทึก"
      },
      {
        "name": "Application",
        "desc": "โปรแกรมพร้อมใช้"
      }
    ],
    "commands": "dnf repolist ดูแหล่ง; dnf info ดู package; rpm -q ตรวจการติดตั้ง",
    "troubleshoot": "Repo error: ตรวจ subscription, DNS และ repo"
  },
  "1-13": {
    "story": "Disk เต็มและต้องรู้ว่าไฟล์ไหนกินพื้นที่",
    "how": "Filesystem จัดเก็บไฟล์บน block device; mount เชื่อมกับ tree; df วัดพื้นที่ filesystem; du วัด directory; find ค้นตามเงื่อนไข",
    "nodes": [
      {
        "name": "Block device",
        "desc": "พื้นที่ดิบ"
      },
      {
        "name": "Filesystem",
        "desc": "จัดเก็บ data/metadata"
      },
      {
        "name": "Mount point",
        "desc": "ทางเข้าถึง"
      },
      {
        "name": "File search",
        "desc": "ค้นไฟล์"
      }
    ],
    "commands": "lsblk ดูชั้นอุปกรณ์; df ดูพื้นที่; findmnt ดู mount; find ค้นไฟล์",
    "troubleshoot": "df กับ du อาจต่างจาก deleted-open files หรือ mount ซ้อน"
  },
  "1-14": {
    "story": "Server มีปัญหาและต้องส่งข้อมูลให้ทีม support",
    "how": "Cockpit เป็น web console ที่ใช้จัดการเครื่อง; sos report รวบรวม config/log เพื่อวิเคราะห์ ไม่ใช่เครื่องมือซ่อมอัตโนมัติ",
    "nodes": [
      {
        "name": "Admin",
        "desc": "ผู้ตรวจสอบ"
      },
      {
        "name": "Cockpit / sos",
        "desc": "เครื่องมือ"
      },
      {
        "name": "OS + logs",
        "desc": "ข้อมูลระบบ"
      },
      {
        "name": "Support",
        "desc": "วิเคราะห์และแก้ไข"
      }
    ],
    "commands": "ตรวจ cockpit.socket; sos report --help ดูวิธีรวบรวม",
    "troubleshoot": "ตรวจข้อมูลละเอียดอ่อนก่อนส่ง report; จำกัดการเข้าถึง Cockpit"
  },
  "2-1": {
    "story": "ต้องตรวจหลายไฟล์ซ้ำทุกวันโดยไม่พิมพ์เอง",
    "how": "Script มีตัวแปร เงื่อนไข loop และ exit status; quoting รักษาขอบเขต argument; Bash เรียกโปรแกรมตามลำดับ",
    "nodes": [
      {
        "name": "Input",
        "desc": "argument/file"
      },
      {
        "name": "Variables + if",
        "desc": "เก็บและตัดสินใจ"
      },
      {
        "name": "Loop / command",
        "desc": "ทำงาน"
      },
      {
        "name": "Exit status",
        "desc": "รายงานผล"
      }
    ],
    "commands": "bash -n ตรวจ syntax; bash script รัน; $? ดู exit status ล่าสุด",
    "troubleshoot": "ตรวจ quoting, path, exit status; ระวัง secret ใน bash -x"
  },
  "2-2": {
    "story": "ต้อง backup ทุกคืนแม้ไม่มีคน login",
    "how": "cron ทำงานซ้ำตามตาราง; at ทำงานครั้งเดียว; environment ของ scheduler อาจต่างจาก terminal; tmpfiles จัดการไฟล์ตาม policy",
    "nodes": [
      {
        "name": "Schedule",
        "desc": "เวลา"
      },
      {
        "name": "crond / atd",
        "desc": "รอ trigger"
      },
      {
        "name": "Command + user",
        "desc": "รันงาน"
      },
      {
        "name": "Log / output",
        "desc": "ตรวจผล"
      }
    ],
    "commands": "crontab -l ดูงาน; man 5 crontab ดูรูปแบบ; systemctl ตรวจ daemon",
    "troubleshoot": "งานไม่รัน: ตรวจ timezone PATH user และ journal"
  },
  "2-3": {
    "story": "Service ล่มกลางคืน ต้องหาสาเหตุและเทียบเวลา",
    "how": "journald เก็บ event; rsyslog ส่งหรือเขียน log ตาม config; chronyd เทียบเวลา NTP เพื่อให้ timeline ข้ามเครื่องสอดคล้อง",
    "nodes": [
      {
        "name": "App / kernel",
        "desc": "สร้าง event"
      },
      {
        "name": "journald",
        "desc": "เก็บ event"
      },
      {
        "name": "rsyslog / storage",
        "desc": "ส่งหรือเก็บ"
      },
      {
        "name": "Admin + chrony",
        "desc": "วิเคราะห์ timeline"
      }
    ],
    "commands": "journalctl -b อ่าน boot ปัจจุบัน; chronyc tracking ตรวจเวลา",
    "troubleshoot": "log หายหลัง reboot: ตรวจ journal storage และ retention"
  },
  "2-4": {
    "story": "ต้องสำรองและย้าย config ก่อนอัปเกรด",
    "how": "tar รวมไฟล์และ metadata; gzip บีบอัด; scp โอนผ่าน SSH; rsync เปรียบเทียบข้อมูลเพื่อส่งส่วนที่เปลี่ยน",
    "nodes": [
      {
        "name": "Source files",
        "desc": "ข้อมูลต้นทาง"
      },
      {
        "name": "tar archive",
        "desc": "รวมไฟล์"
      },
      {
        "name": "Compression",
        "desc": "ลดขนาด"
      },
      {
        "name": "Transfer / restore",
        "desc": "ส่งและทดสอบกู้คืน"
      }
    ],
    "commands": "tar -tzf ตรวจรายการก่อน extract; rsync -n ทดลองก่อนส่ง",
    "troubleshoot": "ตรวจปลายทาง สิทธิ์ พื้นที่ และความสมบูรณ์ของ backup"
  },
  "2-5": {
    "story": "งาน batch แย่ง CPU กับบริการสำคัญ",
    "how": "nice มีผลต่อ priority ของ process ปกติ ไม่ใช่กำหนดเปอร์เซ็นต์ CPU; tuned ใช้ profile ปรับค่าระบบตาม workload",
    "nodes": [
      {
        "name": "Workload",
        "desc": "งาน batch/interactive"
      },
      {
        "name": "tuned profile",
        "desc": "กลุ่มค่า OS"
      },
      {
        "name": "Scheduler + nice",
        "desc": "จัดเวลา CPU"
      },
      {
        "name": "Metrics",
        "desc": "วัดผล"
      }
    ],
    "commands": "ps -o ni ดู nice; tuned-adm active ดู profile",
    "troubleshoot": "วัด CPU memory I/O และ latency ก่อนปรับ"
  },
  "2-6": {
    "story": "Apache อ่านไฟล์ไม่ได้ทั้งที่ chmod ดูถูกต้อง",
    "how": "SELinux เพิ่ม Mandatory Access Control นอกเหนือจาก Unix permission; policy ตรวจ domain ของ process, type ของ resource และ action",
    "nodes": [
      {
        "name": "Process domain",
        "desc": "httpd_t"
      },
      {
        "name": "Target type",
        "desc": "httpd_sys_content_t"
      },
      {
        "name": "Policy",
        "desc": "ตรวจ domain/type/action"
      },
      {
        "name": "Allow / AVC",
        "desc": "บังคับตาม mode"
      }
    ],
    "commands": "getenforce ดู mode; ls -Z ดู context; restorecon คืน label",
    "troubleshoot": "ตรวจ AVC; แก้ label/policy ไม่ปิด SELinux"
  },
  "2-7": {
    "story": "เพิ่ม disk ให้ VM แล้วทำไมยังเก็บไฟล์ไม่ได้",
    "how": "Partition แบ่งพื้นที่; filesystem จัดโครงสร้างข้อมูล; mount เชื่อม directory; fstab กำหนด mount ตอน boot; swap ใช้รองรับ memory",
    "nodes": [
      {
        "name": "Disk",
        "desc": "พื้นที่ดิบ"
      },
      {
        "name": "GPT partition",
        "desc": "แบ่งพื้นที่"
      },
      {
        "name": "Filesystem / swap",
        "desc": "เตรียมใช้งาน"
      },
      {
        "name": "Mount / swapon",
        "desc": "เปิดใช้งาน"
      }
    ],
    "commands": "lsblk ดู disk; blkid ดู UUID; findmnt ดู mount; swapon ดู swap",
    "troubleshoot": "ตรวจ disk ก่อน mkfs; ตรวจ fstab และ mount -a ก่อน reboot"
  },
  "2-8": {
    "story": "พื้นที่ application เต็ม ต้องเพิ่ม disk โดยไม่ย้ายข้อมูลทั้งหมด",
    "how": "LVM อยู่ระหว่าง block device และ filesystem; PV เตรียมอุปกรณ์; VG รวมพื้นที่; LV แบ่งพื้นที่; filesystem และ mount ทำให้ใช้งานได้",
    "nodes": [
      {
        "name": "Disk / partition",
        "desc": "พื้นที่ดิบ"
      },
      {
        "name": "PV → VG",
        "desc": "รวมเป็น pool"
      },
      {
        "name": "LV",
        "desc": "พื้นที่เสมือน"
      },
      {
        "name": "Filesystem → mount",
        "desc": "XFS/ext4 และ path"
      }
    ],
    "commands": "pvs/vgs/lvs ตรวจแต่ละชั้น; lvextend ขยาย LV; ขยาย filesystem ตาม",
    "troubleshoot": "df ไม่เพิ่ม: ตรวจ LV size, filesystem และ mount; XFS ย่อไม่ได้"
  },
  "2-9": {
    "story": "หลาย Server ต้องเข้าถึง home directory เดียวกัน",
    "how": "NFS server export filesystem ผ่าน network; client mount; autofs mount เมื่อเข้าถึง path; identity และสิทธิ์ยังมีผล",
    "nodes": [
      {
        "name": "NFS storage",
        "desc": "ไฟล์จริง"
      },
      {
        "name": "Export / network",
        "desc": "แชร์เฉพาะ client"
      },
      {
        "name": "Client / autofs",
        "desc": "mount ตามคำขอ"
      },
      {
        "name": "Local path",
        "desc": "เข้าถึงเหมือน directory"
      }
    ],
    "commands": "exportfs ดู export; findmnt ตรวจ mount; showmount ตรวจ export ที่รองรับ",
    "troubleshoot": "ตรวจ DNS, network, export, UID/GID และ autofs log"
  },
  "2-10": {
    "story": "ต้องให้เครื่องบูตเป็น Server แทน Desktop",
    "how": "systemd target รวม units ตามเป้าหมาย; default target ใช้ตอน boot; isolate เปลี่ยน target และอาจหยุด service",
    "nodes": [
      {
        "name": "Bootloader + kernel",
        "desc": "เริ่ม OS"
      },
      {
        "name": "systemd PID 1",
        "desc": "อ่าน units"
      },
      {
        "name": "Default target",
        "desc": "multi-user/graphical"
      },
      {
        "name": "Dependent units",
        "desc": "บริการที่เริ่ม"
      }
    ],
    "commands": "systemctl get-default ตรวจค่า; set-default เปลี่ยน boot ถัดไป",
    "troubleshoot": "อย่า isolate ผ่าน SSH โดยไม่มี console"
  },
  "2-11": {
    "story": "Apache ฟังพอร์ต 8282 แต่ client เข้าไม่ได้",
    "how": "Firewall กรอง traffic; SELinux กำกับการ bind port และ file access ของ process; service ต้อง listen จริง เป็นเงื่อนไขคนละระดับ",
    "nodes": [
      {
        "name": "Client request",
        "desc": "TCP 8282"
      },
      {
        "name": "Firewall",
        "desc": "อนุญาต traffic"
      },
      {
        "name": "Listening socket",
        "desc": "service bind สำเร็จ"
      },
      {
        "name": "SELinux policy",
        "desc": "กำกับ process"
      }
    ],
    "commands": "ss -lnt ดู socket; firewall-cmd ดู zone; semanage port ดู port type",
    "troubleshoot": "ตรวจ service และ AVC ก่อนแก้ firewall; ไม่ปิด security เพื่อเดา"
  },
  "2-12": {
    "story": "ติดตั้ง Server จำนวนมากให้มีค่าเริ่มต้นเหมือนกัน",
    "how": "Kickstart เป็นไฟล์คำตอบให้ installer เช่น storage, package, user ไม่ใช่ shell script รันบน production โดยตรง",
    "nodes": [
      {
        "name": "Installation media",
        "desc": "บูต installer"
      },
      {
        "name": "Kickstart",
        "desc": "คำตอบ"
      },
      {
        "name": "Anaconda",
        "desc": "ติดตั้งตามคำตอบ"
      },
      {
        "name": "Installed server",
        "desc": "ผลที่ตรวจได้"
      }
    ],
    "commands": "อ่าน anaconda-ks.cfg เป็นตัวอย่าง; ตรวจ syntax ก่อนใช้",
    "troubleshoot": "storage directives อาจลบข้อมูล ให้ทดสอบ VM ใหม่"
  },
  "2-13": {
    "story": "ต้องการ environment application ที่ทำซ้ำได้",
    "how": "Container ใช้ kernel ของ host; image เป็นแม่แบบ; volume เก็บข้อมูล; Quadlet เชื่อม lifecycle กับ systemd",
    "nodes": [
      {
        "name": "Registry / image",
        "desc": "แม่แบบ"
      },
      {
        "name": "Podman container",
        "desc": "process แยก environment"
      },
      {
        "name": "Host kernel + volume",
        "desc": "ทรัพยากรและข้อมูล"
      },
      {
        "name": "systemd / Quadlet",
        "desc": "จัด lifecycle"
      }
    ],
    "commands": "podman images ดูแม่แบบ; ps ดู container; systemctl ดู unit",
    "troubleshoot": "ตรวจ log, port, volume permission และ SELinux label"
  },
  "3-1": {
    "story": "ติดตั้ง desktop app แยกจาก package ระบบ",
    "how": "Flatpak ใช้ remote เป็นแหล่ง app/runtime; sandbox จำกัด resource; user/system scope แยกกัน",
    "nodes": [
      {
        "name": "Remote",
        "desc": "แหล่ง app"
      },
      {
        "name": "Runtime",
        "desc": "dependency ร่วม"
      },
      {
        "name": "Application sandbox",
        "desc": "ขอบเขต app"
      },
      {
        "name": "Scope",
        "desc": "user หรือ system"
      }
    ],
    "commands": "flatpak remotes ดูแหล่ง; flatpak list ดูที่ติดตั้ง",
    "troubleshoot": "ตรวจ remote, scope, runtime และ permission"
  },
  "3-2": {
    "story": "ต้อง backup รายวันและดู log ผ่าน systemd",
    "how": "Timer กำหนดเวลาและ target service; service ระบุ ExecStart; Persistent ชดเชยรอบที่พลาดของ calendar timer",
    "nodes": [
      {
        "name": "Clock",
        "desc": "เวลา"
      },
      {
        "name": "backup.timer",
        "desc": "กำหนด trigger"
      },
      {
        "name": "backup.service",
        "desc": "งานที่จะรัน"
      },
      {
        "name": "journal",
        "desc": "ผลการทำงาน"
      }
    ],
    "commands": "list-timers ดู next/last; systemctl cat ดู unit; journalctl -u ดู log",
    "troubleshoot": "ตรวจชื่อ unit, daemon-reload และ timer status"
  },
  "3-3": {
    "story": "ลืมรหัส root ของ VM ฝึกและ SSH เข้าไม่ได้",
    "how": "Bootloader ส่ง argument ให้ kernel; recovery ต้องผ่าน console; filesystem และ SELinux relabel ต้องทำตามวิธีที่รองรับรุ่นจริง",
    "nodes": [
      {
        "name": "VM console",
        "desc": "หน้าบูต"
      },
      {
        "name": "GRUB",
        "desc": "kernel arguments"
      },
      {
        "name": "Recovery shell",
        "desc": "กู้ระบบ"
      },
      {
        "name": "Normal boot",
        "desc": "ตรวจ login/SELinux"
      }
    ],
    "commands": "cat /proc/cmdline ดู arguments; grubby --info=ALL ดู entries",
    "troubleshoot": "เฉพาะ VM ตนเองที่มี snapshot; ไม่ทำผ่าน SSH"
  },
  "3-4": {
    "story": "ต้องใช้ IPv6 และตรวจเหตุการณ์ก่อน reboot",
    "how": "IPv6 address/prefix และ route ใช้ติดต่อเครือข่าย; persistent journal เก็บ event ลง disk ข้าม reboot เป็นสองระบบอิสระ",
    "nodes": [
      {
        "name": "IPv6 interface",
        "desc": "address/prefix"
      },
      {
        "name": "IPv6 route",
        "desc": "next hop"
      },
      {
        "name": "System event",
        "desc": "เหตุการณ์"
      },
      {
        "name": "Persistent journal",
        "desc": "เก็บข้าม boot"
      }
    ],
    "commands": "ip -6 addr/route ตรวจ network; journalctl --list-boots ดูประวัติ",
    "troubleshoot": "ตรวจ route สำหรับ IPv6; ตรวจ storage/retention สำหรับ journal"
  },
  "3-5": {
    "story": "ต้องเลือก filesystem และลบ storage ที่เลิกใช้อย่างปลอดภัย",
    "how": "XFS ขยายแต่ย่อไม่ได้; ext4 ย่อ offline ได้; VFAT ไม่มี Unix permissions แบบ native; UUID ระบุ filesystem; cleanup ย้อน dependency",
    "nodes": [
      {
        "name": "Disk / PV",
        "desc": "อุปกรณ์"
      },
      {
        "name": "VG / LV",
        "desc": "พื้นที่จัดสรร"
      },
      {
        "name": "Filesystem",
        "desc": "ชนิดและ UUID"
      },
      {
        "name": "Mount / cleanup",
        "desc": "ถอน dependency"
      }
    ],
    "commands": "lsblk -f/blkid ดูชนิดและ UUID; findmnt ตรวจใช้งาน",
    "troubleshoot": "ถอด mount/fstab ก่อนลบ volume; backup ก่อนลบ"
  },
  "3-6": {
    "story": "เขียน script เดียวรับหลายชื่อไฟล์โดยไม่แก้ code",
    "how": "$0 ชื่อ script; $1 argument แรก; $# จำนวน; \"$@\" รักษาขอบเขต argument แม้มีช่องว่าง",
    "nodes": [
      {
        "name": "Caller",
        "desc": "เรียกพร้อม argument"
      },
      {
        "name": "$1 $# \"$@\"",
        "desc": "อ่าน input"
      },
      {
        "name": "Validation / loop",
        "desc": "ตรวจและทำซ้ำ"
      },
      {
        "name": "Output / exit",
        "desc": "ผลกลับ caller"
      }
    ],
    "commands": "bash args.sh \"two words\" hello ทดลองรักษาช่องว่าง",
    "troubleshoot": "ใช้ quote และตรวจ $# ก่อนอ่าน argument"
  },
  "3-7": {
    "story": "ข้อสอบปฏิบัติต้องส่งมอบสถานะระบบ ไม่ใช่จำคำสั่ง",
    "how": "อ่าน requirement; จัดลำดับ dependency; ตรวจผลจริงและ reboot; snapshot ช่วยเริ่มฝึกซ้ำ",
    "nodes": [
      {
        "name": "Requirement",
        "desc": "desired state"
      },
      {
        "name": "Plan / configure",
        "desc": "ลงมือตาม dependency"
      },
      {
        "name": "Verify",
        "desc": "ตรวจผลจริง"
      },
      {
        "name": "Reboot + verify",
        "desc": "ตรวจความถาวร"
      }
    ],
    "commands": "เลือก lsblk/findmnt/systemctl/getenforce ตามโจทย์",
    "troubleshoot": "บันทึกจุดผิด ฝึกซ้ำโดยปิดเฉลย; script ตรวจได้เฉพาะเงื่อนไขที่เขียนไว้"
  }
};
