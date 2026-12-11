window.VISUAL_LESSONS = {
  "0-0": [
    [
      "p",
      "ก่อนจะเริ่มเรียน Linux เราต้องมีสนามฝึกที่แยกจากเครื่องทำงานจริง เธอสามารถติดตั้ง RHEL บน VMware ได้โดยไม่ต้องลบ Windows เพราะ VMware จำลองฮาร์ดแวร์ให้ระบบปฏิบัติการอีกตัวหนึ่งทำงานอยู่ข้างใน"
    ],
    [
      "v",
      "lab"
    ],
    [
      "p",
      "node1 คือเครื่องที่เราจะใช้จัดการ Linux เป็นหลัก ส่วน nfsserver เป็นเครื่องคู่ฝึกสำหรับ SSH และการแชร์ไฟล์ผ่านเครือข่าย ทั้งสองควรมี hostname, MAC และ IP ไม่ซ้ำกัน"
    ],
    [
      "note",
      "Snapshot ใช้ย้อนสถานะ VM ก่อนทดลอง ไม่ใช่ Backup แยกเครื่อง ตรวจชื่อดิสก์และเครื่องทุกครั้งก่อนทำ Lab ที่เปลี่ยนข้อมูล"
    ]
  ],
  "1-1": [
    [
      "p",
      "ลองนึกภาพว่าบริษัทเพิ่งส่ง Virtual Machine มาให้เราเครื่องหนึ่ง พร้อมคำสั่งว่า ‘ทำให้เครื่องนี้เป็น Web Server’ ก่อนจะติดตั้ง Apache เราต้องรู้ก่อนว่าเครื่องมีระบบอะไรอยู่ CPU กับ RAM มาจากไหน โปรแกรมใช้ Disk อย่างไร และเราจะตรวจได้อย่างไรว่าเครื่องพร้อมทำงาน"
    ],
    [
      "p",
      "บทนี้ไม่ต้องติดตั้งอะไรเพิ่ม เราจะใช้ node1 ที่เตรียมไว้ใน Lab เพื่อสร้างภาพในหัวว่า Linux ประกอบขึ้นจากอะไร แล้วค่อยฝึกตรวจเครื่องด้วยคำสั่งแบบอ่านอย่างเดียว"
    ],
    [
      "h",
      "Linux กับ RHEL เป็นสิ่งเดียวกันไหม?"
    ],
    [
      "p",
      "ถ้าพูดอย่างเจาะจง Linux คือ Kernel หรือแกนกลางของระบบปฏิบัติการ ส่วน RHEL (Red Hat Enterprise Linux) คือ Distribution ที่นำ Kernel มาประกอบกับเครื่องมือ เช่น Bash, systemd, libraries, RPM/DNF และซอฟต์แวร์ที่จำเป็น พร้อมระบบอัปเดตและการสนับสนุนของผู้ผลิต"
    ],
    [
      "v",
      "linux"
    ],
    [
      "p",
      "ในภาพ Application และเครื่องมือของระบบอยู่ใน User Space เหมือนกัน ไม่ใช่ว่า Application อยู่นอก User Space โดยปกติโปรแกรมไม่ได้อ่านดิสก์หรือจัดสรร CPU ด้วยการเข้าถึงฮาร์ดแวร์โดยตรง แต่ขอบริการจาก Kernel ผ่านจุดเชื่อมต่อที่เรียกว่า system call"
    ],
    [
      "p",
      "Kernel version จึงต่างจาก OS version เครื่องที่ใช้ RHEL 10 อาจมี kernel release หลายรุ่นจากการอัปเดต และ Red Hat อาจนำการแก้ไขจาก Kernel รุ่นอื่นกลับมาใส่ในรุ่นที่รองรับ ไม่ควรตัดสินว่ามีฟีเจอร์หรือช่องโหว่จากเลข upstream เพียงอย่างเดียว"
    ],
    [
      "widget",
      "identity"
    ],
    [
      "p",
      "Rocky Linux ใช้ฝึกแนวคิดพื้นฐานได้หลายเรื่อง แต่ไม่ได้เป็น RHEL ที่มี subscription และการรองรับจาก Red Hat เหมือนกัน สำหรับ Lab ที่ต้องยืนยันกับ EX200 ให้ยึด RHEL และรายละเอียดรุ่นที่ใช้สอบจริง"
    ],
    [
      "h",
      "เมื่อโปรแกรมขออ่านไฟล์ เกิดอะไรขึ้น?"
    ],
    [
      "p",
      "สมมติ Apache ต้องอ่าน index.html หรือเราใช้ cat อ่าน /etc/os-release โปรแกรมต้องขอเปิดและอ่านไฟล์ Kernel ตรวจสิทธิ์และค้นหาข้อมูลผ่าน filesystem ถ้าข้อมูลอยู่ใน page cache ก็อาจไม่ต้องอ่าน Disk ใหม่ หากไม่อยู่จึงอาจต้องเข้าถึงอุปกรณ์เก็บข้อมูล"
    ],
    [
      "widget",
      "request"
    ],
    [
      "p",
      "นี่เป็นเส้นทางแบบย่อเพื่อให้เห็นความสัมพันธ์ ไม่ได้หมายความว่าทุกโปรแกรมต้องผ่าน Bash หรือทุกครั้งต้องอ่าน Disk โดยตรง Service สามารถทำงานอยู่เบื้องหลังได้โดยไม่มี Terminal เปิดอยู่"
    ],
    [
      "p",
      "Kernel ยังจัดสรรเวลาของ CPU ให้หลาย process ทำงานร่วมกัน จัดการ virtual memory ดูแลอุปกรณ์ และบังคับใช้นโยบายการเข้าถึง ดังนั้นคำสั่งที่เราพิมพ์มักเป็นเครื่องมือใน User Space ที่ขอข้อมูลหรือขอให้ Kernel ทำงาน"
    ],
    [
      "h",
      "ทรัพยากรที่ System Administrator ต้องรู้จัก"
    ],
    [
      "t",
      [
        "ทรัพยากร",
        "หน้าที่",
        "อาการที่ควรตรวจ"
      ],
      [
        [
          "CPU",
          "ประมวลผลคำสั่ง",
          "งานช้า ใช้ CPU สูง"
        ],
        [
          "RAM",
          "เก็บข้อมูลที่กำลังใช้งานและ Cache",
          "Memory pressure, swap activity"
        ],
        [
          "Disk / storage",
          "เก็บข้อมูลถาวร",
          "Filesystem เต็มหรือ I/O ช้า"
        ],
        [
          "Network",
          "สื่อสารระหว่างเครื่อง",
          "เชื่อมต่อไม่ได้หรือ latency สูง"
        ]
      ]
    ],
    [
      "p",
      "CPU 4 cores หมายถึงทรัพยากรประมวลผล 4 logical CPUs หากคำสั่งรายงาน 4 CPUs ยังต้องดู topology เพิ่มเติม เพราะ logical CPU ไม่จำเป็นต้องเท่ากับ physical core จริง โดยเฉพาะใน VM เราเห็น vCPU ที่ hypervisor จัดให้"
    ],
    [
      "p",
      "RAM ต่างจาก Disk เพราะ RAM ใช้เป็นหน่วยความจำระหว่างการทำงาน ข้อมูลปกติใน RAM ไม่อยู่เมื่อปิดเครื่อง ส่วน Disk ใช้เก็บข้อมูลถาวร Linux พยายามใช้ RAM ที่ว่างเป็น Cache เพื่อให้การอ่านข้อมูลซ้ำเร็วขึ้น"
    ],
    [
      "widget",
      "memory"
    ],
    [
      "p",
      "ดังนั้นเวลาเห็น free เหลือน้อย เราไม่ควรสรุปทันทีว่า RAM หมด ให้ดู available ซึ่งเป็นค่าประมาณว่ามีหน่วยความจำพอเริ่มงานใหม่โดยไม่ต้อง swap มากน้อยแค่ไหน และดูแนวโน้ม/อาการร่วมด้วย Cache จริงไม่ได้เรียกคืนได้ทั้งหมด และ used ของ free รุ่นใหม่คำนวณจาก total ลบ available ไม่ใช่ตัวเลข RAM ของ Application อย่างเดียว"
    ],
    [
      "widget",
      "free-output"
    ],
    [
      "p",
      "Disk ก็มีความแตกต่างคล้ายกัน lsblk บอกว่าเครื่องเห็น block devices อะไรบ้าง ขณะที่ df -hT รายงานพื้นที่ filesystem ที่ mount อยู่ เราจึงอาจเห็นดิสก์ใหม่ใน lsblk แต่ยังไม่เห็นพื้นที่เพิ่มใน df เรื่องนี้จะกลับมาในบท Storage และ LVM"
    ],
    [
      "h",
      "เดินสำรวจเครื่อง node1 ด้วยตัวเอง"
    ],
    [
      "p",
      "เปิด Terminal ใน RHEL VM ของเธอ ไม่ใช่ PowerShell ของ Windows คำสั่งต่อไปนี้อ่านข้อมูลเท่านั้น ไม่จำเป็นต้องใช้ sudo และไม่แก้ configuration เราจะตรวจทีละอย่าง แล้วจดค่าจริงแทนการพยายามทำให้ตรงกับตัวอย่าง"
    ],
    [
      "widget",
      "inspection"
    ],
    [
      "h",
      "ถ้าผู้ใช้บอกว่า Server ช้า เราควรเริ่มตรงไหน?"
    ],
    [
      "p",
      "สิ่งสำคัญไม่ใช่เลือกคำสั่งที่จำได้ก่อน แต่ต้องตั้งคำถามว่าต้องการหลักฐานอะไร เครื่องผิดตัวหรือไม่ ระบบปฏิบัติการคืออะไร ทรัพยากรที่เห็นเป็นของ VM หรือเครื่องจริง และอาการเกิดที่ CPU, Memory, Storage หรือ Network"
    ],
    [
      "widget",
      "incident"
    ],
    [
      "p",
      "บทถัดไปเราจะเรียน Shell และ Terminal ให้ละเอียดขึ้น ตอนนี้ขอให้แยกให้ออกว่า Terminal เป็นช่องทางรับส่งข้อความ Shell เป็นตัวแปลคำสั่ง โปรแกรมเป็นสิ่งที่ทำงาน และ Kernel เป็นผู้จัดการทรัพยากร ไม่จำเป็นต้องจำ system call ทุกชื่อ"
    ],
    [
      "note",
      "บทนี้เป็นพื้นฐานสำหรับการทำงานและการเรียนบทต่อไป ไม่ได้หมายความว่าทุกหัวข้อเป็นข้อสอบ EX200 โดยตรง ตัวอย่าง Output และตัวทดลองเป็นข้อมูลจำลอง ใช้ค่าที่ได้จาก VM จริงเป็นหลัก"
    ],
    [
      "sources",
      [
        [
          "RHEL 10 Documentation",
          "https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10"
        ],
        [
          "RHEL 10 — Managing, monitoring, and updating the kernel",
          "https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/html-single/managing_monitoring_and_updating_the_kernel/index"
        ],
        [
          "RHEL 10 — Monitoring and managing system status and performance",
          "https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/html-single/monitoring_and_managing_system_status_and_performance/index"
        ],
        [
          "free(1) — Linux manual page",
          "https://man7.org/linux/man-pages/man1/free.1.html"
        ]
      ]
    ]
  ],
  "1-2": [
    [
      "p",
      "เมื่อเปิด Terminal เราเห็นหน้าต่างข้อความ แต่ Terminal ไม่ใช่ Bash: Terminal รับการพิมพ์และแสดงผล ส่วน Bash คือ Shell ที่ตีความสิ่งที่พิมพ์และเรียกโปรแกรม"
    ],
    [
      "v",
      "shell"
    ],
    [
      "p",
      "คำสั่ง ls -l /etc ประกอบด้วยชื่อโปรแกรม ls, option -l ที่ขอรายละเอียด และ argument /etc ที่ระบุเป้าหมาย Shell แปลคำสั่งก่อนเรียกโปรแกรม จากนั้นโปรแกรมขอข้อมูลจาก Kernel"
    ],
    [
      "v",
      "syntax"
    ],
    [
      "play"
    ],
    [
      "p",
      "ก่อนแก้ระบบจริงให้ตรวจ whoami, hostname และ pwd เพื่อแน่ใจว่าเราใช้บัญชี เครื่อง และตำแหน่งที่ถูกต้อง ถ้า command not found ให้ตรวจชื่อคำสั่งและ PATH ก่อน"
    ]
  ],
  "1-3": [
    [
      "p",
      "Windows มักแสดง C: และ D: แต่ Linux มองไฟล์ที่เข้าถึงได้เป็นต้นไม้เดียว เริ่มต้นที่ / ดิสก์อื่นสามารถถูก mount เข้ามาที่ directory ใด directory หนึ่งได้"
    ],
    [
      "v",
      "tree"
    ],
    [
      "p",
      "ชื่อไฟล์เป็นทางเข้าถึง inode ซึ่งเก็บ metadata และอ้างถึงข้อมูลจริง Hard link เป็นอีกชื่อของ inode เดียวกัน ส่วน symbolic link เก็บ path ไปยังเป้าหมาย ดังนั้นเมื่อเปลี่ยนชื่อหรือลบเป้าหมาย symlink อาจใช้ไม่ได้"
    ],
    [
      "play"
    ],
    [
      "t",
      [
        "ตำแหน่ง",
        "ใช้ทำอะไร"
      ],
      [
        [
          "/etc",
          "ไฟล์ตั้งค่าระบบ"
        ],
        [
          "/var/log",
          "Log (ขึ้นกับการตั้งค่า)"
        ],
        [
          "/home",
          "ข้อมูลผู้ใช้"
        ],
        [
          "/dev",
          "อุปกรณ์ที่ระบบเปิดให้เข้าถึง"
        ]
      ]
    ]
  ],
  "1-4": [
    [
      "p",
      "System Administrator ไม่จำเป็นต้องจำทุก option แต่ต้องรู้วิธีหาคำตอบแม้ Server ไม่มี Internet คู่มือ man จัดตามประเภท เช่น section 1 สำหรับคำสั่งทั่วไป และ section 5 สำหรับรูปแบบไฟล์"
    ],
    [
      "t",
      [
        "สิ่งที่ต้องการ",
        "คำสั่ง"
      ],
      [
        [
          "วิธีเปลี่ยน password",
          "man 1 passwd"
        ],
        [
          "ความหมายของแต่ละช่องในไฟล์บัญชี",
          "man 5 passwd"
        ],
        [
          "ค้นคู่มือจาก keyword",
          "man -k password"
        ],
        [
          "ออกจากคู่มือ",
          "q"
        ]
      ]
    ],
    [
      "p",
      "ลองอ่าน synopsis แล้วแยกว่าอะไรเป็น option อะไรเป็น argument วงเล็บเหลี่ยมใน synopsis มักหมายถึงส่วนที่เลือกใส่ได้ ไม่ใช่ตัวอักษรที่ต้องพิมพ์จริง"
    ]
  ],
  "1-5": [
    [
      "p",
      "สมมติ log มีหนึ่งหมื่นบรรทัด เราไม่จำเป็นต้องเปิดอ่านทีละบรรทัด โปรแกรม Unix มักรับข้อมูลผ่าน stdin และส่งผลปกติผ่าน stdout ส่วนข้อผิดพลาดส่งผ่าน stderr"
    ],
    [
      "v",
      "streams"
    ],
    [
      "p",
      "Pipe เชื่อม stdout ของคำสั่งหนึ่งเป็น stdin ของคำสั่งถัดไป ส่วน > เปลี่ยนปลายทางเป็นไฟล์และเขียนทับ >> ต่อท้ายไฟล์เดิม การ redirect stderr ใช้หมายเลข 2"
    ],
    [
      "play"
    ],
    [
      "t",
      [
        "สัญลักษณ์",
        "ผล"
      ],
      [
        [
          "|",
          "ส่ง stdout ต่อ"
        ],
        [
          ">",
          "เขียนทับไฟล์"
        ],
        [
          ">>",
          "ต่อท้ายไฟล์"
        ],
        [
          "2>",
          "ส่ง stderr ไปไฟล์"
        ]
      ]
    ],
    [
      "note",
      "อย่าทดลอง > กับไฟล์ตั้งค่าจริง เพราะอาจทำให้เนื้อหาเดิมหาย"
    ]
  ],
  "1-6": [
    [
      "p",
      "พนักงานใหม่ไม่ควรต้องรู้ password ของ root เพื่ออ่านไฟล์ทีม Linux จัด identity ของแต่ละบัญชีด้วย UID และจัดกลุ่มด้วย GID เมื่อผู้ใช้เปิดโปรแกรม process จะทำงานภายใต้ identity นั้น"
    ],
    [
      "v",
      "identity"
    ],
    [
      "p",
      "Group ช่วยให้เราให้สิทธิ์หลายคนพร้อมกันโดยไม่ต้องตั้งให้ทีละไฟล์ ส่วน sudo ไม่ได้ทำให้ทุกคนเป็น root แต่ตรวจ policy ว่าบัญชีมีสิทธิ์เรียกคำสั่งใดในฐานะใคร"
    ],
    [
      "code",
      "id student\ngetent group wheel"
    ],
    [
      "p",
      "id แสดงกลุ่มของ session/บัญชีที่ตรวจ หากเพิ่งเพิ่ม supplementary group ให้เปิด session ใหม่ก่อนทดสอบสิทธิ์จริง"
    ]
  ],
  "1-7": [
    [
      "p",
      "ไฟล์สคริปต์และไฟล์เงินเดือนอาจอยู่ในเครื่องเดียวกัน แต่คนที่ได้รับอนุญาตควรต่างกัน Linux ตรวจ owner, group และ others แล้วเลือกชุดสิทธิ์ที่ตรงกับ identity ของ process"
    ],
    [
      "v",
      "permissions"
    ],
    [
      "p",
      "r=4, w=2, x=1 จึงรวมเป็นเลข octal ได้ เช่น 640 คือ owner อ่านและเขียน, group อ่าน, others ไม่มีสิทธิ์"
    ],
    [
      "play"
    ],
    [
      "p",
      "สำหรับ directory สิทธิ์ x คือการ traverse เข้าไปตาม path ไม่ใช่รัน directory ส่วน w ร่วมกับ x มีผลต่อการสร้างและลบ directory entry จึงต้องตรวจสิทธิ์ของ parent directory ด้วย"
    ],
    [
      "note",
      "chmod 777 ไม่ใช่วิธีแก้ Permission denied ที่ดี ตรวจ identity, ACL และ SELinux ก่อน"
    ]
  ],
  "1-8": [
    [
      "p",
      "โปรแกรมบนดิสก์ยังไม่ใช่ process เมื่อรันโปรแกรม Kernel จะสร้าง process พร้อม PID และพื้นที่หน่วยความจำ Scheduler เลือกให้ process ใช้ CPU ตามสภาวะระบบ"
    ],
    [
      "v",
      "process"
    ],
    [
      "p",
      "ถ้าเครื่องช้า ให้ดู process ที่กิน CPU หรือ RAM ก่อน อย่าฆ่า PID ที่ไม่รู้จัก คำสั่ง kill -TERM เป็นการส่ง signal ขอให้หยุดอย่างเป็นระเบียบ ส่วน SIGKILL ไม่เปิดโอกาสให้โปรแกรมเก็บงาน"
    ],
    [
      "code",
      "ps -eo pid,user,comm,%cpu,%mem --sort=-%cpu | head"
    ],
    [
      "p",
      "อ่าน PID, user และชื่อโปรแกรมร่วมกัน แล้วตรวจ service ที่เป็นเจ้าของ process หากต้องเปลี่ยนสถานะ service ควรใช้ systemctl เมื่อเหมาะสม"
    ]
  ],
  "1-9": [
    [
      "p",
      "เมื่อคืน Server Restart แต่เช้าวันนี้เว็บไซต์ไม่กลับมาให้บริการ ทั้งที่เมื่อวานเราสั่ง Start ไปแล้ว ปัญหานี้เกิดจากสถานะการทำงานตอนนี้กับการตั้งค่าเริ่มตอนบูตเป็นคนละเรื่อง"
    ],
    [
      "v",
      "systemd"
    ],
    [
      "p",
      "systemd จัดการ unit ซึ่งอธิบายว่า service เริ่มอย่างไรและมี dependency อะไร เมื่อเรียก systemctl เรากำลังส่งคำขอให้ service manager"
    ],
    [
      "play"
    ],
    [
      "p",
      "ลอง Start แล้ว Reboot ก่อนกด Enable จะเห็นว่าบริการที่ยัง disabled อาจไม่เริ่มเองในแบบจำลอง จากนั้น Enable แล้ว Reboot อีกครั้ง"
    ],
    [
      "t",
      [
        "คำสั่ง",
        "ทำตอนนี้",
        "มีผลกับ boot"
      ],
      [
        [
          "start",
          "เริ่ม",
          "ไม่เปลี่ยน"
        ],
        [
          "stop",
          "หยุด",
          "ไม่เปลี่ยน"
        ],
        [
          "enable",
          "ไม่เริ่มโดยลำพัง",
          "ตั้งค่า"
        ],
        [
          "enable --now",
          "เริ่ม",
          "ตั้งค่า"
        ]
      ]
    ],
    [
      "p",
      "ถ้า service ไม่เริ่มตามที่คาด ให้ตรวจ systemctl status และ journalctl -u ชื่อ.service เพราะ enabled ไม่ได้รับประกันว่าบริการจะ start สำเร็จ"
    ]
  ],
  "1-10": [
    [
      "p",
      "SSH ทำให้เราดูแล Linux จาก Laptop ได้โดยไม่ต้องเดินไปหน้าจอ Server แต่ต้องแยกการยืนยันว่า Server เป็นเครื่องที่เราตั้งใจเชื่อมต่อ ออกจากการยืนยันตัวตนของผู้ใช้"
    ],
    [
      "v",
      "ssh"
    ],
    [
      "p",
      "Public key สามารถนำไปไว้ใน authorized_keys บน Server ได้ ส่วน private key ต้องอยู่กับ Client SSH ใช้การพิสูจน์ว่าผู้ใช้ครอบครอง private key โดยไม่ต้องส่ง private key ข้ามเครือข่าย"
    ],
    [
      "play"
    ],
    [
      "note",
      "ครั้งแรกที่เชื่อมต่อ ตรวจ host key fingerprint จากช่องทางที่เชื่อถือได้ก่อนยอมรับ หาก timeout ให้ตรวจเส้นทางและพอร์ต หาก Permission denied ให้ตรวจบัญชีและ authentication"
    ]
  ],
  "1-11": [
    [
      "p",
      "ถ้า ping IP ได้ แต่ ping ชื่อเครื่องไม่ได้ แสดงว่าการแก้ปัญหาต้องแยก Network ออกจากการแปลงชื่อ DNS ช่วยเปลี่ยนชื่อเป็น IP ส่วน routing table เลือกเส้นทางส่ง packet"
    ],
    [
      "v",
      "network"
    ],
    [
      "p",
      "Prefix /24 หมายถึง 24 บิตแรกเป็นส่วน network; สำหรับ IPv4 subnet ทั่วไป /24 มี 256 addresses รวม network และ broadcast จึงมักมี 254 host addresses"
    ],
    [
      "play"
    ],
    [
      "p",
      "ip a ดูสถานะปัจจุบัน ip route ดูเส้นทาง และ nmcli connection show ดู profile ที่ NetworkManager ใช้เก็บ config ถาวร เวลาปรับ network ของ VM ให้ใช้ console เพื่อไม่ตัด SSH ของตัวเอง"
    ]
  ],
  "1-12": [
    [
      "p",
      "ถ้าติดตั้ง Apache จากไฟล์เอง เราอาจต้องไล่หา library ทีละตัว DNF อ่าน metadata จาก repository แล้วแก้ dependency และดำเนิน transaction ติดตั้ง package RPM ให้"
    ],
    [
      "v",
      "package"
    ],
    [
      "t",
      [
        "คำสั่ง",
        "เหตุผล"
      ],
      [
        [
          "dnf repolist",
          "รู้ว่าใช้แหล่ง package ไหน"
        ],
        [
          "dnf info httpd",
          "ดูรายละเอียดก่อนติดตั้ง"
        ],
        [
          "rpm -q httpd",
          "ตรวจว่าได้ติดตั้งแล้วหรือไม่"
        ]
      ]
    ],
    [
      "p",
      "ถ้า DNF หา package ไม่เจอ ไม่ได้หมายความว่า package ไม่มีเสมอไป ให้ตรวจ repository, subscription, DNS และ OS version ก่อน"
    ]
  ],
  "1-13": [
    [
      "p",
      "Disk, filesystem และ directory ไม่ใช่สิ่งเดียวกัน Disk เป็นพื้นที่ block; filesystem จัดวิธีเก็บไฟล์; mount ทำให้ filesystem ปรากฏใน directory tree"
    ],
    [
      "v",
      "mount"
    ],
    [
      "p",
      "df แสดงพื้นที่ของ filesystem ที่ mount ส่วน du รวมขนาดไฟล์ที่เข้าถึงได้ใน directory จึงอาจต่างกัน เช่น process ยังเปิดไฟล์ที่ถูกลบอยู่"
    ],
    [
      "t",
      [
        "เครื่องมือ",
        "คำถามที่ตอบ"
      ],
      [
        [
          "lsblk -f",
          "มีอุปกรณ์และ filesystem อะไร"
        ],
        [
          "findmnt",
          "mount จากที่ไหนไปที่ไหน"
        ],
        [
          "df -hT",
          "filesystem ไหนใกล้เต็ม"
        ],
        [
          "find",
          "ไฟล์ใดตรงเงื่อนไข"
        ]
      ]
    ]
  ],
  "1-14": [
    [
      "p",
      "เมื่อ Server มีปัญหา เราต้องเก็บหลักฐานก่อนแก้ Cockpit เป็น web console ที่ช่วยมองภาพระบบ ส่วน sos report รวบรวมข้อมูล configuration และ log เพื่อให้ทีม support วิเคราะห์"
    ],
    [
      "p",
      "ทั้งสองเครื่องมือไม่ได้แก้ปัญหาให้อัตโนมัติ และ sos report อาจมีข้อมูลละเอียดอ่อน ตรวจและปกปิดข้อมูลก่อนส่งออกจากองค์กร"
    ],
    [
      "t",
      [
        "อาการ",
        "เริ่มตรวจ"
      ],
      [
        [
          "Cockpit เปิดไม่ได้",
          "systemctl status cockpit.socket"
        ],
        [
          "ต้องรวบรวมข้อมูล support",
          "sos report --help"
        ]
      ]
    ]
  ],
  "2-1": [
    [
      "p",
      "งานตรวจไฟล์ทุกเช้าสามารถเปลี่ยนจากการพิมพ์คำสั่งซ้ำ ๆ เป็น Bash script ได้ Script อ่าน input ตัดสินใจจากเงื่อนไข เรียกคำสั่ง และส่ง exit status ให้ผู้เรียก"
    ],
    [
      "code",
      "if [ -f /etc/passwd ]; then\n  echo \"FOUND\"\nfi"
    ],
    [
      "p",
      "วงเล็บเหลี่ยมเป็นคำสั่งทดสอบ เงื่อนไข -f ตรวจว่ามี regular file ถ้าเป็นจริง then จะรัน echo ส่วน fi ปิด if"
    ],
    [
      "play"
    ],
    [
      "p",
      "bash -n ตรวจ syntax โดยไม่รันคำสั่งจริง เมื่อรันแล้ว exit status 0 โดยทั่วไปหมายถึงสำเร็จ ควรตรวจ quoting และ path ก่อนใช้งานกับข้อมูลจริง"
    ]
  ],
  "2-2": [
    [
      "p",
      "ถ้า Backup ต้องรันทุกคืน ไม่ควรพึ่งคนที่ต้องล็อกอินอยู่ cron จัดตารางงานซ้ำ ส่วน at ใช้กับงานครั้งเดียว งานตามเวลามี environment อาจต่างจาก Shell ที่เราเปิดเอง"
    ],
    [
      "play"
    ],
    [
      "p",
      "ห้าช่องของ crontab คือ minute, hour, day of month, month, day of week แล้วตามด้วย command ใช้ path ที่ชัดเจนและระบุว่าจะเก็บ output ที่ไหน"
    ],
    [
      "code",
      "0 2 * * * /usr/local/bin/backup.sh"
    ],
    [
      "note",
      "นี่เป็นตัวอย่างรูปแบบ ไม่ใช่สคริปต์ backup ที่มีอยู่จริง ตรวจ user, timezone, PATH และ log เมื่อ job ไม่ทำงาน"
    ]
  ],
  "2-3": [
    [
      "p",
      "เมื่อ service ล่มตอนตีสอง เราต้องรู้ว่าอะไรเกิดก่อนอะไร Application และ Kernel สร้างเหตุการณ์ journald เก็บ event และ metadata ส่วน rsyslog สามารถเขียนหรือส่ง log ตาม policy"
    ],
    [
      "v",
      "logs"
    ],
    [
      "p",
      "เวลาของเครื่องที่ต่างกันจะทำให้ timeline ข้าม Server สับสน chronyd จึงช่วยซิงค์นาฬิกากับ NTP"
    ],
    [
      "code",
      "journalctl -b -u sshd --no-pager\nchronyc tracking"
    ],
    [
      "p",
      "ถ้า log หายหลัง reboot ให้ตรวจ journal storage และ retention อย่าคิดว่าไม่มี error เพียงเพราะหา log ไม่เจอ"
    ]
  ],
  "2-4": [
    [
      "p",
      "การสำรองไฟล์มีสามเรื่องที่มักสับสน: รวมหลายไฟล์เป็น archive, บีบอัด และส่งข้อมูลไปอีกเครื่อง tar ทำเรื่องแรก gzip ทำเรื่องที่สอง ส่วน scp/rsync ทำเรื่องที่สาม"
    ],
    [
      "v",
      "archive"
    ],
    [
      "t",
      [
        "เครื่องมือ",
        "หน้าที่"
      ],
      [
        [
          "tar -czf",
          "รวมและบีบอัดด้วย gzip"
        ],
        [
          "tar -tzf",
          "ดูรายการก่อนแตก"
        ],
        [
          "scp",
          "โอนผ่าน SSH"
        ],
        [
          "rsync -n",
          "ทดลองดูสิ่งที่จะโอน"
        ]
      ]
    ],
    [
      "p",
      "Backup ที่ดีต้องทดลอง restore ได้จริง ตรวจ metadata, destination และพื้นที่ ไม่ใช่ดูเพียงว่าคำสั่ง exit 0"
    ]
  ],
  "2-5": [
    [
      "p",
      "Server ที่รันงาน batch พร้อมเว็บอาจตอบสนองช้า nice มีผลต่อลำดับความสำคัญในการจัดสรร CPU ของ process ทั่วไป แต่ไม่ได้จำกัด CPU เป็นเปอร์เซ็นต์"
    ],
    [
      "t",
      [
        "nice",
        "ความหมายโดยทั่วไป"
      ],
      [
        [
          "-20",
          "priority สูงกว่า (ต้องมีสิทธิ์ตามระบบ)"
        ],
        [
          "0",
          "ค่าปกติ"
        ],
        [
          "19",
          "priority ต่ำกว่า"
        ]
      ]
    ],
    [
      "p",
      "tuned ใช้ profile ปรับค่า performance หลายด้านตาม workload การปรับค่าไม่ควรเดา ให้ตรวจ CPU, RAM, I/O และ latency ก่อนและหลัง"
    ]
  ],
  "2-6": [
    [
      "p",
      "Apache อ่านไฟล์ไม่ได้ทั้งที่ chmod ดูถูกต้อง เป็นตัวอย่างว่าการอนุญาตใน Linux ไม่ได้จบที่ Unix permissions SELinux เพิ่มการควบคุมตาม policy ที่ Kernel บังคับใช้"
    ],
    [
      "v",
      "selinux"
    ],
    [
      "p",
      "Process มี domain เช่น httpd_t และไฟล์มี type เช่น httpd_sys_content_t Policy ตรวจว่าการกระทำของ domain ต่อ type ได้รับอนุญาตหรือไม่"
    ],
    [
      "play"
    ],
    [
      "p",
      "getenforce ตรวจ mode, ls -Z ตรวจ context, restorecon คืน label ตาม policy และ ausearch ช่วยหา AVC denial เมื่อแก้ปัญหาไม่ควรปิด SELinux เพื่อให้คำสั่งผ่าน"
    ]
  ],
  "2-7": [
    [
      "p",
      "เพิ่ม disk 10 GiB ใน VMware ไม่ได้แปลว่ามี directory ใหม่ให้เก็บไฟล์ทันที Linux ต้องรู้ว่า block device จะถูกแบ่งอย่างไร ใช้ filesystem อะไร และจะเข้าถึงที่ path ไหน"
    ],
    [
      "v",
      "storage"
    ],
    [
      "p",
      "Partition แบ่งพื้นที่ดิสก์ mkfs สร้าง filesystem และ mount นำ filesystem มาเชื่อมกับ directory หากต้องอยู่หลัง reboot ต้องกำหนด fstab ส่วน swap ไม่ใช่ directory สำหรับเก็บไฟล์"
    ],
    [
      "note",
      "mkfs และคำสั่งแบ่ง disk อาจทำลายข้อมูล ตรวจ lsblk, device, mount และ snapshot ก่อนทำ Lab เสมอ"
    ]
  ],
  "2-8": [
    [
      "p",
      "สมมติ /data ใกล้เต็ม แต่เราเพิ่ม disk ให้ VM ได้อีกหนึ่งลูก หากใช้ LVM เราสามารถเพิ่มพื้นที่เข้า pool แล้วจัดสรรให้ Logical Volume ที่ต้องการ โดยไม่จำเป็นต้องสร้าง filesystem ใหม่ทับของเดิม"
    ],
    [
      "v",
      "lvm"
    ],
    [
      "p",
      "ในแผนภาพ Disk สองลูกถูกเตรียมเป็น Physical Volume แล้วรวมเป็น Volume Group ชื่อ vg_app จากนั้นแบ่งให้ lv_web และ lv_data พื้นที่ที่ยังไม่จัดสรรสามารถนำไปขยาย LV ได้"
    ],
    [
      "play"
    ],
    [
      "p",
      "สิ่งสำคัญคือ LV กับ filesystem เป็นคนละชั้น การขยาย LV อย่างเดียวไม่ได้แปลว่า df -h จะเพิ่มขึ้น ต้องขยาย filesystem ให้รองรับพื้นที่ใหม่ด้วย"
    ],
    [
      "t",
      [
        "ตรวจอะไร",
        "คำสั่ง"
      ],
      [
        [
          "Physical Volume",
          "pvs"
        ],
        [
          "พื้นที่ใน pool",
          "vgs"
        ],
        [
          "Logical Volume",
          "lvs"
        ],
        [
          "พื้นที่ใช้งานจริงของ filesystem",
          "df -h"
        ]
      ]
    ],
    [
      "note",
      "XFS ขยายได้แต่ไม่รองรับ shrink ตัวอย่างขนาดในภาพเป็นค่าประมาณก่อน metadata overhead"
    ]
  ],
  "2-9": [
    [
      "p",
      "หลาย Server ต้องใช้ home directory ชุดเดียวกัน เราไม่อยากคัดลอกไฟล์ทุกครั้ง NFS ให้เครื่องหนึ่งแชร์ filesystem แล้วให้ Client mount ผ่าน Network"
    ],
    [
      "v",
      "nfs"
    ],
    [
      "p",
      "autofs ทำให้การ mount เกิดเมื่อเข้าถึง path ที่กำหนด แทนที่จะต้อง mount ทุกอย่างตั้งแต่ boot โดย server export กำหนดว่า Client ใดเข้าถึงได้"
    ],
    [
      "play"
    ],
    [
      "p",
      "เมื่อเข้าถึงไม่ได้ ตรวจชื่อเครื่องและ network ก่อน แล้วตรวจ export, map, UID/GID และสิทธิ์ไฟล์ ไม่แก้ทุกอย่างด้วยการเปิด export ให้ทุกคน"
    ]
  ],
  "2-10": [
    [
      "p",
      "Server ไม่จำเป็นต้องบูตเข้า Desktop เสมอ systemd target เป็นกลุ่ม units และ dependencies ที่ช่วยกำหนดสถานะที่เครื่องต้องการ เช่น multi-user.target หรือ graphical.target"
    ],
    [
      "v",
      "boot"
    ],
    [
      "play"
    ],
    [
      "p",
      "systemctl get-default ดู target ที่ตั้งไว้สำหรับ boot ถัดไป ส่วน isolate เปลี่ยนสถานะตอนนี้และอาจหยุด service อื่น จึงไม่ควรทดลองผ่าน SSH โดยไม่มี console"
    ]
  ],
  "2-11": [
    [
      "p",
      "สมมติ Apache ตั้งให้ฟัง TCP 8282 แต่ผู้ใช้เข้าเว็บไม่ได้ ปัญหาอาจอยู่ที่ network firewall, service ที่ไม่ listen หรือ SELinux ที่ไม่อนุญาตให้ process bind พอร์ตหรืออ่านไฟล์"
    ],
    [
      "v",
      "firewall"
    ],
    [
      "p",
      "สามส่วนนี้ไม่ใช่กฎชนิดเดียวกัน firewalld กรอง traffic ส่วน SELinux ตรวจการกระทำของ process; แม้เปิด firewall ก็ไม่ได้ทำให้ service ที่ไม่รันกลับมาทำงาน"
    ],
    [
      "play"
    ],
    [
      "t",
      [
        "ต้องตรวจอะไร",
        "เครื่องมือ"
      ],
      [
        [
          "Service listen หรือไม่",
          "ss -lnt"
        ],
        [
          "Zone และ port",
          "firewall-cmd --list-all"
        ],
        [
          "SELinux mode / port type",
          "getenforce / semanage port -l"
        ]
      ]
    ]
  ],
  "2-12": [
    [
      "p",
      "ถ้าต้องติดตั้ง Server 30 เครื่องด้วย configuration เดียวกัน การคลิก Installer ทุกเครื่องมีโอกาสผิดพลาด Kickstart เป็นไฟล์คำตอบที่ Anaconda อ่านเพื่อเลือก disk, package, user และค่าต่าง ๆ"
    ],
    [
      "p",
      "Kickstart ไม่ใช่ Shell script ที่รันบนระบบ Production โดยตรง แม้มีส่วน script ที่ installer เรียกได้ก็ตาม ตรวจตัวอย่างจาก anaconda-ks.cfg และทดสอบบน VM ใหม่ก่อน"
    ],
    [
      "note",
      "Storage directives อาจลบข้อมูล จึงต้องตรวจ disk selection และใช้เครื่องที่ไม่มีข้อมูลสำคัญ"
    ]
  ],
  "2-13": [
    [
      "p",
      "ถ้า application ต้องใช้ library รุ่นหนึ่ง แต่ Server มีอีกเวอร์ชัน Container ช่วยแยก environment ให้ทำซ้ำได้ Image คือแม่แบบ ส่วน Container คือ instance ที่กำลังหรือเคยรัน"
    ],
    [
      "v",
      "container"
    ],
    [
      "p",
      "Container ใช้ Kernel ของ Host ไม่ได้มี Guest Kernel แยกแบบ VM ข้อมูลที่ต้องอยู่หลังลบ container ควรเก็บใน volume หรือ bind mount"
    ],
    [
      "p",
      "Quadlet เชื่อม Podman กับ systemd ผ่านไฟล์กำหนด container เพื่อจัดการ lifecycle ส่วนการแก้ปัญหาให้ตรวจ log, port mapping, volume permission และ SELinux label"
    ]
  ],
  "3-1": [
    [
      "p",
      "Flatpak เหมาะกับการจัดการ application ที่ใช้ runtime และ sandbox โดย remote เป็นแหล่งดาวน์โหลด application กับ runtime ส่วน scope แบบ user และ system แยกขอบเขตการติดตั้ง"
    ],
    [
      "t",
      [
        "คำสั่ง",
        "สิ่งที่ตรวจ"
      ],
      [
        [
          "flatpak remotes",
          "แหล่ง software"
        ],
        [
          "flatpak list",
          "รายการที่ติดตั้ง"
        ],
        [
          "flatpak info APP_ID",
          "ข้อมูลของ application"
        ]
      ]
    ],
    [
      "p",
      "ถ้า app เปิดไฟล์ไม่ได้ ให้ตรวจ permission ของ sandbox และ runtime ก่อน อย่าคิดว่า sandbox ทำให้ปลอดภัยจากทุกปัญหา"
    ]
  ],
  "3-2": [
    [
      "p",
      "systemd timer แยกเรื่องเวลาออกจากคำสั่งที่ต้องรัน เช่น backup.timer กำหนดเวลา ส่วน backup.service อธิบายงาน backup"
    ],
    [
      "v",
      "timer"
    ],
    [
      "play"
    ],
    [
      "p",
      "OnCalendar ใช้เวลาปฏิทิน ส่วน OnBootSec และ OnUnitActiveSec ใช้เวลาแบบสัมพัทธ์ Persistent มีประโยชน์กับ calendar timer ที่พลาดขณะเครื่องปิด ตรวจการทำงานด้วย list-timers และ journalctl -u"
    ]
  ],
  "3-3": [
    [
      "p",
      "เมื่อ VM ฝึกลืม password root เราอาจต้องใช้ recovery ผ่าน console เพราะ SSH ยังต้องผ่านขั้นตอน authentication ตามปกติ Bootloader ส่ง kernel arguments ให้ Kernel และวิธี recovery ที่รองรับขึ้นกับรุ่น OS"
    ],
    [
      "v",
      "boot"
    ],
    [
      "play"
    ],
    [
      "note",
      "ทดลองเฉพาะ VM ที่เธอเป็นผู้ดูแลและมี snapshot ใช้ขั้นตอน recovery ที่ตรวจสอบกับ RHEL 10 จริง ไม่ทำบน Production โดยเดาจากคู่มือรุ่นเก่า"
    ]
  ],
  "3-4": [
    [
      "p",
      "IPv6 และ Persistent Journal เป็นสองหัวข้ออิสระ IPv6 ใช้ address 128 บิตและ prefix เพื่อกำหนดเครือข่าย ส่วน journal persistence กำหนดว่า event จะเก็บอยู่หลัง reboot หรือไม่"
    ],
    [
      "t",
      [
        "โจทย์",
        "คำสั่งตรวจ"
      ],
      [
        [
          "IPv6 address",
          "ip -6 addr show"
        ],
        [
          "IPv6 route",
          "ip -6 route show"
        ],
        [
          "Boot history",
          "journalctl --list-boots"
        ]
      ]
    ],
    [
      "p",
      "อย่าใช้ความสำเร็จของ IPv6 เป็นตัวบอกว่า journal ถูกบันทึกถาวร ต้องตรวจทั้งสองระบบแยกกัน"
    ]
  ],
  "3-5": [
    [
      "p",
      "การเลือก filesystem ต้องดูข้อจำกัดของ workload XFS ขยายได้แต่ย่อไม่ได้ ext4 ย่อแบบ offline ได้ตามข้อจำกัด ส่วน VFAT ไม่มี Unix ownership/permission แบบ native"
    ],
    [
      "t",
      [
        "Filesystem",
        "ขยาย",
        "ย่อ"
      ],
      [
        [
          "XFS",
          "ได้",
          "ไม่ได้"
        ],
        [
          "ext4",
          "ได้",
          "ได้แบบ offline"
        ],
        [
          "VFAT",
          "ขึ้นกับเครื่องมือและเงื่อนไข",
          "ขึ้นกับเครื่องมือและเงื่อนไข"
        ]
      ]
    ],
    [
      "p",
      "UUID ใช้ระบุ filesystem โดยไม่พึ่งชื่อ disk ที่อาจเปลี่ยน เมื่อเลิกใช้ LV ต้องถอน mount และ fstab ที่เกี่ยวข้องก่อนลบ volume"
    ],
    [
      "note",
      "ตรวจ backup และ dependency ก่อนลบ LV/VG/PV เพราะการลบอาจทำให้ข้อมูลสูญหาย"
    ]
  ],
  "3-6": [
    [
      "p",
      "Script ที่รับชื่อไฟล์จากผู้ใช้ควรทำงานได้แม้ชื่อมีช่องว่าง Bash ส่ง argument ให้ script ตามตำแหน่ง $1 คือ argument แรก และ $# คือจำนวน argument"
    ],
    [
      "play"
    ],
    [
      "p",
      "\"$@\" รักษาขอบเขตของแต่ละ argument จึงเหมาะกับการวนลูปด้วย for arg in \"$@\" มากกว่าการขยายโดยไม่ quote"
    ],
    [
      "code",
      "for arg in \"$@\"; do\n  printf \"%s\\n\" \"$arg\"\ndone"
    ],
    [
      "p",
      "ตรวจจำนวน argument ก่อนใช้ $1 เพื่อไม่ให้ script ทำงานกับ input ที่ขาดหาย"
    ]
  ],
  "3-7": [
    [
      "p",
      "ข้อสอบปฏิบัติไม่ได้วัดว่าจำคำสั่งได้กี่คำ แต่วัดว่าทำให้ระบบอยู่ในสถานะที่โจทย์ต้องการได้ไหม ใช้ Lab ต่อไปนี้ฝึกอ่าน requirement จัดลำดับงาน และตรวจผลด้วยตัวเอง"
    ],
    [
      "t",
      [
        "ลำดับคิด",
        "ตัวอย่าง"
      ],
      [
        [
          "เข้าใจ desired state",
          "ต้องมี filesystem mount ถาวร"
        ],
        [
          "ตรวจสถานะเดิม",
          "lsblk, findmnt"
        ],
        [
          "เปลี่ยนเฉพาะสิ่งจำเป็น",
          "ทำตาม dependency"
        ],
        [
          "ตรวจหลัง reboot",
          "บริการและ mount ยังทำงาน"
        ]
      ]
    ],
    [
      "note",
      "โจทย์และเวลาฝึกเป็นแบบจำลอง ไม่ใช่ข้อสอบจริงของ Red Hat ให้ทำบน VM ที่ reset ได้และลองทำก่อนเปิดเฉลย"
    ]
  ]
};
