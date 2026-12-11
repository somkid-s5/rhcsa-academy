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
      "ถ้า lscpu รายงาน CPU(s): 4 แสดงว่าระบบเห็น logical CPU 4 ตัว ไม่ได้หมายความว่ามี physical core 4 ตัวเสมอไป เพราะแต่ละ core อาจมีหลาย hardware threads และใน VM ตัวเลขนี้คือ vCPU ที่ hypervisor จัดให้"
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
      "เครื่อง node1 ที่เราเพิ่งสำรวจในบทแรกยังไม่มี Web Server สมมติเราต้องเข้าไปตรวจ configuration บนเครื่องที่ไม่มี Desktop เราจะทำงานผ่าน Command Line ได้อย่างไร?"
    ],
    [
      "h",
      "Terminal, Shell และ Command ไม่ใช่สิ่งเดียวกัน"
    ],
    [
      "p",
      "Terminal คือช่องทางรับส่งข้อความ เช่น หน้าต่าง Terminal บน RHEL หรือ SSH session ส่วน Shell คือโปรแกรมที่อ่านคำสั่ง Bash เป็น Shell หนึ่งชนิด เมื่อพิมพ์ ls Shell จะตีความคำสั่ง หาโปรแกรมที่เหมาะสม และเรียกให้ทำงาน"
    ],
    [
      "v",
      "shell"
    ],
    [
      "p",
      "บางคำสั่งเป็น Shell built-in เช่น cd เพราะต้องเปลี่ยน working directory ของ Shell ที่กำลังใช้งานเอง บางคำสั่งเป็นโปรแกรมภายนอก เช่น /usr/bin/ls และยังมี alias กับ function ที่ Shell ตรวจหาได้ด้วย"
    ],
    [
      "code",
      "type cd\ntype ls\ncommand -v ls"
    ],
    [
      "p",
      "type บอกว่าชื่อที่เรียกหมายถึง built-in, alias, function หรือโปรแกรม ส่วน command -v แสดงวิธีที่ Shell จะ resolve ชื่อนั้น ไม่จำเป็นต้องได้ path เสมอไป"
    ],
    [
      "h",
      "อ่าน Prompt ก่อนพิมพ์คำสั่ง"
    ],
    [
      "widget",
      "shell-prompt"
    ],
    [
      "p",
      "Prompt ปรับแต่งได้ เครื่องหมาย $ หรือ # เป็นเพียงธรรมเนียม ไม่ใช่หลักฐานยืนยันสิทธิ์ ใช้ whoami และ id ตรวจตัวตน ใช้ hostname ตรวจเครื่อง และ pwd ตรวจ directory ก่อนแก้ระบบจริง"
    ],
    [
      "v",
      "syntax"
    ],
    [
      "widget",
      "shell-words"
    ],
    [
      "p",
      "Option และ argument เป็นข้อมูลที่ส่งให้โปรแกรมตีความ ไม่ใช่ทุกโปรแกรมใช้ option แบบเดียวกัน Shell แยกคำตามกฎของตัวเอง ช่องว่างในชื่อไฟล์จึงต้อง quote เช่น ls -l 'my report.txt' มิฉะนั้นจะกลายเป็นสอง argument"
    ],
    [
      "h",
      "Environment Variables และ PATH"
    ],
    [
      "p",
      "ตัวแปร Shell ใช้เก็บค่า เช่น HOME คือ home directory ของผู้ใช้ ตัวแปรที่ export จะถูกส่งเป็น environment ให้โปรแกรมลูก แต่ไม่ได้แก้ environment ของโปรแกรมแม่หรือ session อื่น"
    ],
    [
      "code",
      "printf \"%s\\n\" \"$HOME\" \"$PATH\"\nLAB_NAME=node1\nexport LAB_NAME\nbash -c 'printf \"%s\\n\" \"$LAB_NAME\"'"
    ],
    [
      "p",
      "PATH เป็นรายการ directory คั่นด้วย colon เมื่อเรียกชื่อโปรแกรมที่ไม่ใช่ built-in หรือ alias/function Bash จะค้นตามลำดับใน PATH ชื่อที่มี / จะใช้ path ที่ระบุแทน การพิมพ์ ./check.sh จึงแตกต่างจาก check.sh"
    ],
    [
      "widget",
      "path-search"
    ],
    [
      "note",
      "อย่าเพิ่ม . หรือ directory ที่ทุกคนเขียนได้ไว้ต้น PATH ของ root เพราะอาจเรียกโปรแกรมที่ไม่ตั้งใจ ไม่ต้องแก้ PATH ถาวรใน Lab นี้"
    ],
    [
      "h",
      "ทดลองอ่านข้อมูลผ่าน Shell"
    ],
    [
      "play"
    ],
    [
      "p",
      "เครื่องมือจำลองเดิมใช้ทดสอบคำสั่งพื้นฐาน แต่ไม่ใช่ Bash จริง ต่อไปลองคำสั่งบน node1 ด้วยบัญชี student"
    ],
    [
      "t",
      [
        "คำสั่ง",
        "สิ่งที่ควรสังเกต"
      ],
      [
        [
          "whoami; hostname; pwd",
          "ผู้ใช้ เครื่อง ตำแหน่ง"
        ],
        [
          "type cd; command -v ls",
          "built-in กับโปรแกรม"
        ],
        [
          "printf '%s\\n' \"$HOME\" \"$PATH\"",
          "ตัวแปรและลำดับค้นหา"
        ],
        [
          "file /etc/passwd",
          "ชนิดข้อมูล"
        ],
        [
          "head -n 3 /etc/passwd",
          "สามบรรทัดแรก"
        ],
        [
          "wc -l /etc/passwd",
          "จำนวนบรรทัด"
        ]
      ]
    ],
    [
      "p",
      "ถ้าโปรแกรมรันจบ ให้ตรวจ exit status ด้วย echo $? ทันที 0 หมายถึงสำเร็จตาม convention ทั่วไป ค่าที่ไม่ใช่ 0 มีความหมายตามโปรแกรม เช่น grep 1 หมายถึงไม่พบข้อความ ไม่ได้แปลว่าเกิดความผิดพลาดทุกกรณี"
    ],
    [
      "code",
      "true\necho $?\nfalse\necho $?"
    ],
    [
      "p",
      "ใช้ Tab เติมชื่อคำสั่งหรือ path, Ctrl+R ค้น history, Ctrl+C ส่ง interrupt ให้ foreground job ใน terminal ปกติ และ Ctrl+L เคลียร์หน้าจอ อย่ารันคำสั่งจาก history โดยไม่ตรวจเนื้อหาก่อน"
    ],
    [
      "widget",
      "shell-incident"
    ],
    [
      "note",
      "ทุกคำสั่ง Lab บทนี้อ่านข้อมูลหรือเปลี่ยนตัวแปรเฉพาะ session ไม่ต้อง sudo ค่าจริงอาจต่างจากตัวอย่าง"
    ]
  ],
  "1-3": [
    [
      "p",
      "ลองนึกว่าต้องหาไฟล์ config ของ Apache และเก็บสำเนาก่อนแก้ไข Linux ไม่เริ่มจาก drive letter แบบ Windows แต่ใช้ directory tree ที่มี / เป็นจุดเริ่มต้น Filesystem ที่ mount เพิ่มจะปรากฏเป็น directory ในต้นไม้เดียวกัน"
    ],
    [
      "v",
      "tree"
    ],
    [
      "t",
      [
        "Path",
        "บทบาททั่วไป"
      ],
      [
        [
          "/etc",
          "configuration"
        ],
        [
          "/home",
          "home ของผู้ใช้ทั่วไป"
        ],
        [
          "/root",
          "home ของ root ไม่ใช่ /"
        ],
        [
          "/var",
          "ข้อมูลที่เปลี่ยน เช่น log และ application data"
        ],
        [
          "/run",
          "ข้อมูล runtime ที่มักอยู่บน tmpfs"
        ],
        [
          "/usr",
          "โปรแกรมและข้อมูลที่ใช้ร่วมกัน"
        ],
        [
          "/boot",
          "ไฟล์บูต"
        ],
        [
          "/dev",
          "device nodes"
        ],
        [
          "/proc, /sys",
          "virtual filesystem สำหรับข้อมูล kernel/process/device"
        ],
        [
          "/tmp",
          "ไฟล์ชั่วคราว นโยบายล้างขึ้นกับระบบ"
        ]
      ]
    ],
    [
      "p",
      "Absolute path เริ่มด้วย / จึงอ้างถึงตำแหน่งจาก root ส่วน relative path เริ่มจาก current working directory เช่น ../notes.txt หมายถึงไฟล์ notes.txt ใน directory แม่ . คือ directory ปัจจุบัน และ .. คือ directory แม่ ~ ถูก Shell ขยายเป็น home directory ในบริบทที่รองรับ"
    ],
    [
      "widget",
      "path-navigate"
    ],
    [
      "h",
      "ไฟล์หนึ่งไฟล์มีชื่อได้หลายชื่อ"
    ],
    [
      "p",
      "Directory entry เชื่อมชื่อไปยัง inode ภายใน filesystem inode เก็บ metadata เช่น ownership, permission และข้อมูลที่จำเป็นสำหรับเข้าถึงเนื้อหา ชื่อไฟล์ไม่ได้เก็บอยู่ใน inode โดยทั่วไป inode number มีความหมายภายใน filesystem นั้นเท่านั้น"
    ],
    [
      "widget",
      "inode-life"
    ],
    [
      "p",
      "Hard link คือ directory entry อีกชื่อที่อ้าง inode เดียวกัน ดังนั้นแก้เนื้อหาผ่านชื่อหนึ่ง ชื่ออื่นก็เห็นข้อมูลเดียวกัน Hard link ข้าม filesystem ไม่ได้ และผู้ใช้ทั่วไปไม่สร้าง hard link ของ directory ส่วน symbolic link มี inode ของตัวเองและเก็บ path ของเป้าหมาย"
    ],
    [
      "play"
    ],
    [
      "p",
      "การลบชื่อไฟล์ด้วย rm เป็นการ unlink เมื่อ link count เป็นศูนย์และไม่มี process ถือ file reference อยู่ ระบบจึงสามารถคืนพื้นที่ได้ ถ้าไฟล์ log ถูกลบขณะ process ยังเปิดอยู่ df อาจยังไม่ลดลง"
    ],
    [
      "widget",
      "ls-fields"
    ],
    [
      "h",
      "เลือกคำสั่งให้ตรงกับสิ่งที่ต้องการทำ"
    ],
    [
      "t",
      [
        "งาน",
        "คำสั่งตัวอย่าง"
      ],
      [
        [
          "สร้าง directory",
          "mkdir -p reports/2026"
        ],
        [
          "คัดลอกไฟล์",
          "cp original copy"
        ],
        [
          "ย้ายหรือเปลี่ยนชื่อ",
          "mv copy renamed"
        ],
        [
          "อ่าน metadata",
          "stat original"
        ],
        [
          "ดู inode และ link count",
          "ls -li"
        ],
        [
          "สร้าง hard link",
          "ln original hard"
        ],
        [
          "สร้าง symlink",
          "ln -s original soft"
        ]
      ]
    ],
    [
      "note",
      "cp อาจเขียนทับปลายทาง mv ข้าม filesystem อาจเป็นการ copy แล้วลบต้นทาง rm ไม่ใช่การส่งเข้า Recycle Bin ทดลองเฉพาะ directory ใหม่ที่สร้างขึ้นเอง"
    ],
    [
      "h",
      "Guided Lab — พิสูจน์ด้วย inode"
    ],
    [
      "p",
      "สร้างพื้นที่ทดสอบใหม่ด้วย mktemp -d เพื่อให้ไม่ชนไฟล์เดิม เรียกคำสั่งทีละบรรทัดใน Shell เดียวกัน ถ้าสร้าง directory ไม่สำเร็จให้หยุดก่อนทำขั้นต่อไป"
    ],
    [
      "code",
      "lab=$(mktemp -d \"$HOME/academy-links.XXXXXX\")\nprintf \"%s\\n\" \"$lab\"\ncd \"$lab\""
    ],
    [
      "code",
      "printf 'hello\\n' > original\nln original hard\nln -s original soft\nls -li\nstat original hard soft"
    ],
    [
      "p",
      "สังเกต original กับ hard มี inode เดียวกัน และ link count เท่ากับ 2 ส่วน soft มี inode ต่างกัน ลองเปลี่ยนเนื้อหาผ่าน hard แล้วอ่านจาก original"
    ],
    [
      "code",
      "printf 'changed\\n' >> hard\ncat original\nrm -- original\ncat hard\ncat soft\nls -li"
    ],
    [
      "p",
      "ผลที่ควรได้: hard ยังมี hello และ changed แต่ soft ชี้ไปยังชื่อ original ที่ไม่อยู่แล้ว ไม่ต้องลบ directory ทดสอบจนกว่าจะตรวจเนื้อหาครบ หากต้องเก็บหลักฐานให้จด inode จาก VM ของตัวเอง"
    ],
    [
      "note",
      "คำสั่งเหล่านี้สร้างและแก้เฉพาะไฟล์ทดลองภายใน directory ใหม่ ไม่ใช้ rm -rf หรือแก้ /etc จริง"
    ]
  ],
  "1-4": [
    [
      "p",
      "ในห้องสอบปฏิบัติหรือ Server ที่ไม่มี Internet สิ่งที่ช่วยชีวิตเราไม่ใช่การจำคำสั่งได้ทุก option แต่คือรู้ว่าจะค้นคู่มือจากที่ไหน และอ่านแล้วนำมาทดลองได้อย่างปลอดภัย"
    ],
    [
      "h",
      "เลือกคู่มือตามคำถาม"
    ],
    [
      "t",
      [
        "สิ่งที่ต้องการ",
        "เริ่มจาก"
      ],
      [
        [
          "รู้ชื่อคำสั่งแล้ว อยากดู option",
          "command --help"
        ],
        [
          "รู้ชื่อคำสั่ง อยากอ่านรายละเอียด",
          "man 1 command"
        ],
        [
          "อยากรู้รูปแบบ config",
          "man 5 filename"
        ],
        [
          "อยากอ่านคู่มือ admin command",
          "man 8 command"
        ],
        [
          "ไม่รู้ชื่อคำสั่ง แต่รู้ keyword",
          "man -k keyword หรือ apropos keyword"
        ],
        [
          "Shell built-in",
          "help cd หรือ help export"
        ],
        [
          "ตัวอย่างจาก package",
          "/usr/share/doc และ rpm -qd package"
        ]
      ]
    ],
    [
      "p",
      "man เป็นตัวอ่านคู่มือที่ติดตั้งในเครื่อง ไม่ใช่เว็บออนไลน์ section 1 คือ user commands, 5 คือ file formats, 8 คือ system administration commands เลขอื่นก็มีหน้าที่เฉพาะ เช่น 2 เป็น system calls บาง package อาจไม่มีคู่มือหรือติดตั้งเอกสารไม่ครบ"
    ],
    [
      "widget",
      "man-sections"
    ],
    [
      "h",
      "อ่าน SYNOPSIS ให้เป็น"
    ],
    [
      "p",
      "SYNOPSIS เป็นรูปแบบย่อของวิธีเรียกคำสั่ง [OPTION] มักหมายถึงส่วนที่เลือกใส่ได้ เครื่องหมาย ... หมายถึงอาจมีหลายค่า ให้ดูคำอธิบายของคำสั่งนั้นก่อนนำไปใช้จริง ไม่ต้องพิมพ์วงเล็บเหลี่ยมหรือคำว่า FILE ตามตัวอักษร"
    ],
    [
      "widget",
      "synopsis"
    ],
    [
      "p",
      "ใน man ใช้ /keyword เพื่อค้นในหน้าปัจจุบัน n ไปผลถัดไป N ย้อนผลก่อนหน้า และ q ออก หากมี pager ที่แตกต่างกันปุ่มอาจไม่เหมือนกัน man -k ต้องอาศัยฐานข้อมูลคู่มือ; ถ้าค้นไม่เจออาจเป็นเพราะไม่ได้ติดตั้ง man page หรือ index ยังไม่พร้อม"
    ],
    [
      "h",
      "Guided Lab — หาคำตอบโดยไม่ใช้เว็บ"
    ],
    [
      "p",
      "โจทย์แรก: ต้องการรู้ว่า /etc/passwd แต่ละช่องแปลว่าอะไร ให้เปิด section 5 แล้วค้น DESCRIPTION โจทย์ที่สอง: ต้องการรู้ว่า passwd ทำหน้าที่อะไร ให้เปิด section 1 แล้วเปรียบเทียบ NAME และ SYNOPSIS"
    ],
    [
      "code",
      "man 5 passwd\nman 1 passwd"
    ],
    [
      "p",
      "กด q เพื่อออกจากแต่ละหน้า จากนั้นลองหาเครื่องมือจาก keyword และดูเอกสารที่มากับ package ที่ติดตั้ง"
    ],
    [
      "code",
      "man -k password\nhelp cd\nrpm -qd bash\nls /usr/share/doc"
    ],
    [
      "widget",
      "help-incident"
    ],
    [
      "note",
      "ถ้า man หรือคู่มือบางหน้าไม่มีใน Minimal Install ให้จดข้อจำกัดไว้ ไม่ติดตั้ง package หรือเปลี่ยน repo บนระบบงานจริงโดยไม่ได้รับอนุญาต"
    ]
  ],
  "1-5": [
    [
      "p",
      "สมมติเธอต้องตรวจ application log ที่มีหลายพันบรรทัด อยากแยกเฉพาะ ERROR เก็บผลไว้ให้เพื่อนร่วมทีม และแก้ config ตัวอย่างหนึ่งไฟล์ เราสามารถทำงานทั้งหมดนี้ผ่านเครื่องมืออ่านข้อความของ Linux"
    ],
    [
      "h",
      "ข้อมูลไหลเข้าและออกจากโปรแกรมอย่างไร"
    ],
    [
      "v",
      "streams"
    ],
    [
      "p",
      "โปรแกรมที่รันผ่าน Shell มักมี file descriptors 0 (stdin), 1 (stdout), 2 (stderr) โดยปกติ stdout กับ stderr ไปที่ Terminal แต่เป็น stream คนละช่อง Pipe | เชื่อม stdout จากคำสั่งด้านซ้ายไปยัง stdin ด้านขวา ไม่ส่ง stderr โดยอัตโนมัติ"
    ],
    [
      "widget",
      "stream-lab"
    ],
    [
      "p",
      "Redirection ถูกจัดการโดย Shell ก่อนโปรแกรมทำงาน > เปิดไฟล์เพื่อเขียนทับ ส่วน >> เปิดเพื่อเขียนต่อท้าย 2> เปลี่ยนปลายทาง stderr คำสั่ง &> ใน Bash รวม stdout/stderr ไปที่ไฟล์เดียวกัน"
    ],
    [
      "play"
    ],
    [
      "t",
      [
        "รูปแบบ Bash",
        "ผล"
      ],
      [
        [
          "cmd > out.txt",
          "stdout ลงไฟล์แบบเขียนทับ"
        ],
        [
          "cmd >> out.txt",
          "stdout ต่อท้าย"
        ],
        [
          "cmd 2> errors.txt",
          "stderr ลงไฟล์"
        ],
        [
          "cmd > all.txt 2>&1",
          "ทั้งสอง stream ไปไฟล์เดียว"
        ],
        [
          "cmd 2>&1 > out.txt",
          "stderr ยังชี้ปลายทาง stdout เดิม"
        ],
        [
          "cmd | grep ERROR",
          "stdout เป็น input ของ grep"
        ],
        [
          "cmd | tee out.txt",
          "แสดง stdout และบันทึกไฟล์"
        ]
      ]
    ],
    [
      "note",
      "ลำดับ redirection มีผล 2>&1 ทำสำเนาปลายทางปัจจุบันของ stdout ไม่ใช่ผูกตามการเปลี่ยนแปลงในภายหลัง อย่าทิ้ง stderr ลง /dev/null ก่อนอ่านเมื่อกำลังแก้ incident"
    ],
    [
      "h",
      "grep: ค้นข้อมูลตาม pattern"
    ],
    [
      "p",
      "grep พิมพ์บรรทัดที่ตรงกับ pattern โดยปกติสนตัวพิมพ์เล็กใหญ่ -i ไม่สน case, -n เพิ่มเลขบรรทัด, -v กลับเงื่อนไข, -E ใช้ extended regular expression และ -F มอง pattern เป็นข้อความ literal"
    ],
    [
      "widget",
      "grep-play"
    ],
    [
      "p",
      "Regex เช่น ^ERROR หมายถึง ERROR ที่ต้นบรรทัด ส่วน ERROR|WARN เมื่อใช้ grep -E หมายถึงอย่างใดอย่างหนึ่ง ควร quote pattern ให้ Shell ไม่ตีความ | หรือ * ก่อนส่งเข้า grep"
    ],
    [
      "code",
      "grep -n 'ERROR' app.log\ngrep -Ei '^(ERROR|WARN)' app.log\ngrep -F 'app.conf' app.log"
    ],
    [
      "p",
      "ตัวอย่างคำสั่งนี้ต้องมี app.log ก่อน ใน Lab ด้านล่างเราจะสร้างไฟล์จำลองเอง grep exit 0 เมื่อพบ match, 1 เมื่อไม่พบ และ 2 เมื่อเกิด error ตาม GNU grep โดยทั่วไป"
    ],
    [
      "h",
      "อ่านและแก้ไฟล์ด้วย Vim"
    ],
    [
      "p",
      "Vim ทำงานแบบ modal editor เปิดไฟล์มาจะอยู่ Normal mode โดยทั่วไป พิมพ์ i เพื่อเข้า Insert mode แล้วใส่ข้อความ กด Esc กลับ Normal mode จากนั้น :wq บันทึกและออก หรือ :q! ออกโดยไม่บันทึกการเปลี่ยนแปลง"
    ],
    [
      "widget",
      "vim-modes"
    ],
    [
      "p",
      "ถ้า nano ติดตั้งอยู่ สามารถใช้ nano สำหรับแก้ไฟล์เบื้องต้นได้ Ctrl+O แล้ว Enter บันทึก Ctrl+X ออก แต่ควรฝึก Vim ด้วย เพราะอาจไม่มี nano ในบาง environment ตรวจ command -v vim และ command -v nano ก่อน"
    ],
    [
      "h",
      "Guided Lab — ทำงานกับ log จำลอง"
    ],
    [
      "p",
      "สร้าง directory ใหม่ด้วย mktemp -d ภายใน home ของเธอ แล้ว cd เข้าไป ตรวจ pwd ก่อนสร้างไฟล์ หยุดหากขั้นใดไม่สำเร็จ"
    ],
    [
      "code",
      "lab=$(mktemp -d \"$HOME/academy-text.XXXXXX\")\nprintf \"%s\\n\" \"$lab\"\ncd \"$lab\""
    ],
    [
      "code",
      "printf 'INFO started\\nWARN disk usage\\nERROR connection\\ninfo recovered\\n' > app.log\ngrep -n 'ERROR' app.log\ngrep -Ei '^(ERROR|WARN)' app.log | tee issues.txt\ncat issues.txt\nwc -l issues.txt"
    ],
    [
      "p",
      "issues.txt ควรมี 2 บรรทัด WARN และ ERROR ลอง append ข้อความเพิ่มด้วย >> แล้วอ่านซ้ำ ทดสอบ stdout/stderr แยกกันด้วยชื่อไฟล์ที่ไม่มีอยู่ใน directory ทดลอง"
    ],
    [
      "code",
      "printf 'INFO test finished\\n' >> app.log\ncat app.log missing.txt > result.txt 2> errors.txt\ncat result.txt\ncat errors.txt"
    ],
    [
      "p",
      "จากนั้นสร้าง notes.txt ด้วย vim notes.txt กด i พิมพ์ข้อความ กด Esc พิมพ์ :wq แล้ว Enter ตรวจด้วย cat notes.txt หากไม่มี Vim ให้ใช้ editor ที่ติดตั้งและฝึก Vim ใน VM ที่พร้อมภายหลัง"
    ],
    [
      "widget",
      "redirect-incident"
    ],
    [
      "note",
      "ตัวอย่างทั้งหมดอยู่ใน directory ทดลอง ไม่แก้ log หรือ config ของระบบจริง อย่าคัดลอกคำสั่ง redirection ไปใช้กับไฟล์ production โดยไม่ตรวจปลายทาง"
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
