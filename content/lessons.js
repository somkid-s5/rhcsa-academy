window.LESSONS = [
  {
    "id": "0-0",
    "part": "PART 0: LAB SETUP (WINDOWS 11 PRO)",
    "title": "0. เตรียมเครื่อง Lab RHEL 10 ตั้งแต่ศูนย์ (จับมือทำ)",
    "time": "เริ่มที่นี่",
    "tag": "start",
    "body": "<div class=\"callout warn\">เริ่มจาก RHEL 10 เป็นหลัก ตรวจ CPU compatibility, subscription และ repository ก่อนลง Lab; ใช้ NAT ที่แยกจาก production ตรวจ MAC/IP หลัง clone และกำหนด hostname ไม่ซ้ำกัน สร้าง Snapshot ทั้งสองเครื่องก่อนทำ Lab เปลี่ยนแปลงระบบ</div>\n    <div class=\"callout info\"><strong>สำหรับมือใหม่ 100%:</strong> ทำตามขั้นตอนนี้ทีละคลิกบน Laptop Windows 11 Pro เพื่อสร้างเซิร์ฟเวอร์จำลอง 2 เครื่อง (<code>node1</code> + <code>nfsserver</code>) ที่พร้อมทำครบทุก Lab</div>\n\n    <h3>ขั้นที่ 1: เช็ก Laptop Windows 11 Pro ก่อนเริ่ม</h3>\n    <ul>\n      <li><strong>RAM &amp; Disk:</strong> RAM อย่างน้อย 8 GB (แนะนำ 16 GB) และพื้นที่ว่างบน Drive C: อย่างน้อย 100 GB (หากมีพื้นที่)</li>\n      <li><strong>เช็ก Virtualization:</strong> กด <code>Ctrl + Shift + Esc</code> → <strong>Performance</strong> → <strong>CPU</strong> → ดูมุมขวาล่างว่า <code>Virtualization: Enabled</code> (ถ้า Disabled ให้เปิด VT-x / AMD-V ใน BIOS)</li>\n      <li>สร้างโฟลเดอร์ <code>C:\\RHCSA-Lab\\ISO\\</code> และ <code>C:\\RHCSA-Lab\\VMs\\</code></li>\n    </ul>\n\n    <h3>ขั้นที่ 2: ดาวน์โหลดไฟล์ติดตั้ง (ฟรีทั้งหมด)</h3>\n    <ul>\n      <li><strong>VMware Workstation Pro (ฟรี):</strong> สมัครฟรีที่ <code>support.broadcom.com</code> → โหลดและติดตั้งสำหรับ Windows → เลือก <em>Use for Personal Use</em></li>\n      <li><strong>ไฟล์ ISO (เลือก 1 แบบ):</strong>\n        <ul>\n          <li><strong>Rocky Linux 10 (ทางเลือกสำหรับฝึกพื้นฐาน):</strong> โหลด DVD ISO (x86_64) จาก <code>rockylinux.org/download</code></li>\n          <li><strong>RHEL 10 แท้ (ใกล้เคียงสภาพแวดล้อมการสอบ):</strong> สมัครฟรีที่ <code>developers.redhat.com</code> → โหลด RHEL 10 DVD ISO</li>\n        </ul>\n      </li>\n    </ul>\n\n    <h3>ขั้นที่ 3: สร้างเครื่องที่ 1 (<code>node1</code>) + ดิสก์เปล่า 10 GB</h3>\n    <ol>\n      <li>เปิด VMware → <strong>Create a New Virtual Machine</strong> → <strong>Typical</strong> → เลือก <strong>I will install the operating system later</strong></li>\n      <li>เลือก <strong>Linux</strong> → <strong>Red Hat Enterprise Linux 9/10 64-bit</strong> → ตั้งชื่อ <code>node1</code> → ดิสก์หลัก <strong>40 GB</strong> (Single file)</li>\n      <li>กด <strong>Customize Hardware...</strong>: ปรับ RAM <code>2048–4096 MB</code>, CPU <code>2</code> Cores, CD/DVD ชี้ไปที่ไฟล์ ISO, Network เป็น <strong>NAT</strong></li>\n      <li><strong>เพิ่มดิสก์ลูกที่ 2 (สำคัญมากสำหรับ Lab 1!):</strong> กด <strong>Add...</strong> → <strong>Hard Disk</strong> → <strong>NVMe</strong> → Create new virtual disk → ขนาด <strong>10 GB</strong> → Single file → Finish</li>\n      <li>เปิดเครื่องติดตั้ง: เลือกภาษา <strong>English (US)</strong>, Timezone <strong>Asia/Bangkok</strong>, Software <strong>Server with GUI</strong>, <strong>Installation Destination ติ๊กเฉพาะดิสก์ 40 GiB เท่านั้น (ปล่อย 10 GiB ว่างไว้!)</strong>, เปิด Network เป็น <strong>ON</strong> ตั้งชื่อ <code>node1.lab.local</code>, ตั้ง Root Password และสร้าง User <code>student</code> (ติ๊ก Make administrator)</li>\n    </ol>\n\n    <h3>ขั้นที่ 4: เชื่อมต่อผ่าน Windows 11 Terminal (ก๊อปวางคำสั่งง่ายสุด!)</h3>\n    <p>เปิด Terminal ใน <code>node1</code> พิมพ์ <code>ip -br a</code> เพื่อดูเลข IP (ที่ไม่ใช่ <code>lo</code>) จากนั้นบน Windows 11 กด <code>Win + X</code> → เลือก <strong>Terminal</strong>:</p>\n    <pre><code>ssh student@192.168.x.131     # เปลี่ยนเป็น IP จริงของ node1\n# พิมพ์ yes แล้วพิมพ์รหัสผ่าน (หน้าจอจะไม่ขึ้น * เป็นเรื่องปกติ ให้พิมพ์ครบแล้วกด Enter)</code></pre>\n\n    <h3>ขั้นที่ 5: Clone เป็นเครื่องที่ 2 (<code>nfsserver</code>) + เปิด NFS Share</h3>\n    <ol>\n      <li>สั่ง <code>sudo poweroff</code> บน <code>node1</code> → คลิกขวาที่ <code>node1</code> ใน VMware → <strong>Manage</strong> → <strong>Clone...</strong> → <strong>Full Clone</strong> → ตั้งชื่อ <code>nfsserver</code></li>\n      <li>เข้า Settings ของ <code>nfsserver</code> → ลบ Hard Disk 2 (10 GB) ออก → เปิดเครื่อง → SSH เข้าไปรันชุดคำสั่งนี้:</li>\n    </ol>\n    <pre><code>sudo hostnamectl set-hostname nfsserver.lab.local\nsudo dnf install -y nfs-utils\nsudo mkdir -p /shares/home/student\nsudo chown student:student /shares/home/student\necho \"NFS AutoFS Test File OK\" | sudo tee /shares/home/student/welcome.txt\nsudo nano /etc/exports\n# เพิ่มบรรทัด: /shares/home NODE1_IP(rw,sync,root_squash)\n# แทน NODE1_IP ด้วย IP จริงก่อนบันทึก\nsudo systemctl enable --now nfs-server\nsudo exportfs -avr\nsudo firewall-cmd --add-service=nfs --add-service=rpc-bind --add-service=mountd --permanent\nsudo firewall-cmd --reload</code></pre>\n\n    <h3>ขั้นที่ 6: เชื่อม 2 เครื่องให้รู้จักกัน + ถ่าย Snapshot ปุ่มย้อนเวลา</h3>\n    <pre><code># รันบนทั้ง node1 และ nfsserver (เปลี่ยน IP เป็นของเครื่องคุณจริง)\ncat &lt;&lt; 'EOF' | sudo tee -a /etc/hosts\nNODE1_IP  node1.lab.local node1\nNFSSERVER_IP  nfsserver.lab.local nfsserver\nEOF\nping -c 2 nfsserver</code></pre>\n    <div class=\"callout warn\"><strong>ห้ามลืมถ่าย Snapshot!</strong> คลิกขวาทั้ง <code>node1</code> และ <code>nfsserver</code> → <strong>Snapshot → Take Snapshot...</strong> ตั้งชื่อว่า <code>00-Clean-Install</code> (ถ้าฝึกทำ Lab แล้วพัง ย้อนกลับไปสถานะที่บันทึกไว้ได้ (เวลาแตกต่างตาม VM))</div>\n\n    <h3>ปัญหาที่มือใหม่เจอบ่อย</h3>\n    <table>\n      <tr><th>ปัญหา</th><th>วิธีแก้ทันที</th></tr>\n      <tr><td>เมาส์ติดในจอ VMware ออกไม่ได้</td><td>กด <code>Ctrl + Alt</code> พร้อมกัน</td></tr>\n      <tr><td>พิมพ์รหัสผ่านแล้วไม่ขึ้น <code>*</code></td><td>เป็นเรื่องปกติของ Linux พิมพ์ครบแล้วกด <code>Enter</code></td></tr>\n      <tr><td>วางคำสั่งใน Windows Terminal ไม่ได้</td><td>คลิกขวา 1 ครั้ง หรือกด <code>Ctrl + Shift + V</code></td></tr>\n    </table>",
    "concept": "VM คือคอมพิวเตอร์จำลองที่ใช้ทรัพยากรของเครื่องจริง แต่มีดิสก์และ OS ของตัวเอง Snapshot เก็บสถานะให้ย้อนกลับมาฝึกใหม่ได้",
    "practice": "เปิด RHEL ใน VMware Console แล้ว login ด้วย student ก่อนเชื่อมผ่าน SSH; ตรวจทั้งสอง VM ว่า IP ไม่ซ้ำและมองเห็นกัน",
    "commands": "hostnamectl\nip -br a\nlsblk -o NAME,SIZE,TYPE,FSTYPE,MOUNTPOINTS",
    "expected": "เห็น hostname ถูกต้อง, IP บน interface ที่ไม่ใช่ lo และดิสก์ระบบแยกจากดิสก์ฝึก",
    "questions": [
      {
        "q": "Snapshot ใช้ทำอะไร?",
        "options": [
          "ย้อนสถานะ VM",
          "แทนระบบ backup ทุกกรณี",
          "เพิ่ม RAM ถาวร"
        ],
        "answer": 0,
        "explain": "Snapshot ช่วยย้อนกลับการฝึก แต่ไม่แทน backup"
      }
    ]
  },
  {
    "id": "1-1",
    "part": "PART 1: RH124",
    "title": "1. Getting Started With RHEL",
    "time": "00:00:00",
    "yt": "https://www.youtube.com/watch?v=eGbNXqPdUa4&t=0s",
    "body": "\n    <h3>ภาพรวม Linux &amp; Red Hat Ecosystem</h3>\n    <ul>\n      <li><strong>RHEL 10:</strong> ระบบปฏิบัติการระดับองค์กร เน้นเสถียรภาพ ความปลอดภัย และ CLI สามารถใช้ <strong>Red Hat Developer Subscription (ฟรี)</strong> หรือ <strong>Rocky Linux 10</strong> เพื่อฝึก Lab เตรียมสอบ EX200</li>\n      <li><strong>Ecosystem:</strong> Ansible (Automation), OpenShift (Kubernetes), Podman (Containers)</li>\n    </ul>\n    <div class=\"callout info\"><strong>หลักการสอบ EX200 (RHEL 10):</strong> สอบปฏิบัติ 100% บนเครื่องจริง ไม่มีปรนัย และ <strong>การตั้งค่าที่โจทย์กำหนดให้ถาวรต้องคงอยู่หลังรีบูตเครื่อง (Persistent across reboots)</strong></div>",
    "concept": "Kernel จัดการ CPU, Memory และอุปกรณ์ ส่วน Shell รับคำสั่งและเรียกโปรแกรม Distro รวม Kernel กับซอฟต์แวร์และระบบจัดการแพ็กเกจ",
    "practice": "สำรวจ node1: ยืนยัน hostname และ user, ระบุ distribution กับ kernel, จด logical CPUs, available RAM, block devices และพื้นที่ filesystem; อ่านผลโดยไม่เปลี่ยนระบบ",
    "commands": "hostname\nwhoami\ncat /etc/os-release\nuname -r\nlscpu\nfree -h\nlsblk -o NAME,SIZE,TYPE,MOUNTPOINTS\ndf -hT /",
    "expected": "จดค่าจริงของ VM: ชื่อเครื่องและ user, PRETTY_NAME, kernel release, CPU(s), Mem total/available, block devices และ filesystem ของ /. ไม่จำเป็นต้องตรงกับตัวอย่าง; อธิบายว่า lsblk กับ df ต่างกันอย่างไร และ free ต่ำเพียงอย่างเดียวยังบอกไม่ได้ว่า RAM หมด",
    "questions": [
      {
        "q": "ส่วนใดควบคุมทรัพยากรเครื่อง?",
        "options": [
          "Shell",
          "Kernel",
          "Terminal"
        ],
        "answer": 1,
        "explain": "Kernel จัดการทรัพยากรและ system calls"
      },
      {
        "q": "เครื่องใช้ RHEL 10 แต่ uname -r แสดงเลข 6.12... ข้อใดถูก?",
        "options": [
          "เครื่องใช้ OS เวอร์ชัน 6.12",
          "uname แสดง kernel release ไม่ใช่ OS release",
          "เครื่องติดตั้งผิดแน่นอน"
        ],
        "answer": 1,
        "explain": "ตรวจ distribution จาก /etc/os-release และ kernel release จาก uname -r แยกกัน"
      },
      {
        "q": "เมื่อ cat ต้องอ่านไฟล์ สิ่งใดจัดการการเข้าถึง filesystem และบังคับใช้สิทธิ์?",
        "options": [
          "Kernel",
          "หน้าต่าง Terminal",
          "ชื่อ Distribution"
        ],
        "answer": 0,
        "explain": "cat เป็นโปรแกรมใน user space ที่ขอบริการผ่าน system calls; kernel จัดการการเข้าถึง"
      },
      {
        "q": "free -h แสดง free 0.5 GiB แต่ available 9 GiB ควรสรุปอะไร?",
        "options": [
          "RAM หมดทันที",
          "ต้องรีบ reboot",
          "ควรดู available และอาการ/แนวโน้มก่อนสรุป memory pressure"
        ],
        "answer": 2,
        "explain": "free ต่ำอาจเกิดจากการใช้ cache; available เป็นค่าประมาณหน่วยความจำที่ยังใช้เริ่มงานใหม่ได้"
      },
      {
        "q": "เพิ่มดิสก์ให้ VM แล้วเห็นใน lsblk แต่ df ยังไม่เพิ่ม เพราะอะไรได้บ้าง?",
        "options": [
          "lsblk ต้องรัน sudo เสมอ",
          "ดิสก์ยังไม่ได้ถูกนำไปขยายหรือสร้างและ mount filesystem",
          "df แสดงจำนวน CPU"
        ],
        "answer": 1,
        "explain": "lsblk แสดง block devices ส่วน df แสดงพื้นที่ filesystem ที่ mount แล้ว"
      },
      {
        "q": "ต้องการตรวจจำนวน logical CPU และ architecture ควรใช้คำสั่งใด?",
        "options": [
          "lscpu",
          "uname -r",
          "df -hT"
        ],
        "answer": 0,
        "explain": "lscpu รายงาน CPU topology ที่ระบบเห็น ซึ่งอาจเป็น virtual CPUs"
      },
      {
        "q": "เมื่อผู้ใช้บอกว่าเครื่องช้า การเริ่มต้นที่เหมาะสมคือ?",
        "options": [
          "kill process ที่ใช้ RAM มากที่สุดทันที",
          "ปิด cache ของ kernel",
          "ตรวจเครื่องที่ถูกต้องและเก็บหลักฐานของทรัพยากรที่เกี่ยวข้องก่อน"
        ],
        "answer": 2,
        "explain": "แยกอาการและตรวจข้อเท็จจริงก่อนเปลี่ยน configuration หรือหยุดบริการ"
      }
    ],
    "tag": ""
  },
  {
    "id": "1-2",
    "part": "PART 1: RH124",
    "title": "2. Access The Command Line",
    "time": "00:09:28",
    "yt": "https://www.youtube.com/watch?v=eGbNXqPdUa4&t=568s",
    "body": "\n    <h3>Terminal, TTY และคำสั่งพื้นฐาน</h3>\n    <ul>\n      <li><strong>Virtual Consoles:</strong> สลับ TTY1–TTY6 ด้วย <code>Ctrl + Alt + F1..F6</code></li>\n      <li><strong>Shell Prompt:</strong> <code>$</code> = ผู้ใช้ทั่วไป, <code>#</code> = <code>root</code>, <code>~</code> = Home Directory</li>\n      <li><strong>คีย์ลัดสำคัญ:</strong> <code>Tab</code> (เติมคำอัตโนมัติ), <code>Ctrl+r</code> (ค้นหาคำสั่งเก่า), <code>Ctrl+c</code> (ยกเลิกคำสั่ง), <code>!&lt;เลข&gt;</code> (รันซ้ำจาก <code>history</code>)</li>\n    </ul>\n    <pre><code>whoami; id\ntimedatectl\nfile /etc/passwd\nhead -n 5 /etc/passwd\ntail -n 5 /etc/passwd\nwc -l /etc/passwd</code></pre>",
    "concept": "Terminal คือช่องทางพิมพ์คำสั่ง Shell คือโปรแกรมที่ตีความคำสั่ง; command option argument เป็นองค์ประกอบต่างกัน",
    "practice": "ตรวจ identity, built-in, PATH, environment และ exit status บน node1 โดยไม่แก้ระบบ",
    "commands": "whoami\nhostname\npwd\ntype cd\ncommand -v ls\nprintf '%s\\n' \"$HOME\" \"$PATH\"\nLAB_NAME=node1\nexport LAB_NAME\nbash -c 'printf \"%s\\n\" \"$LAB_NAME\"'\ntrue\necho $?\nfalse\necho $?",
    "expected": "type cd ระบุ built-in; PATH มีหลาย directory; child Bash แสดง node1; true คืน 0 และ false คืน 1",
    "questions": [
      {
        "q": "คำสั่งใดบอกตำแหน่งปัจจุบัน?",
        "options": [
          "id",
          "ls",
          "pwd"
        ],
        "answer": 2,
        "explain": "pwd แสดง working directory"
      },
      {
        "q": "สัญลักษณ์ ~ และ $ ใน Shell Prompt [student@rocky1 ~]$ หมายถึงอะไร?",
        "options": [
          "อยู่ในไดเรกทอรี /root และกำลังใช้งานด้วยสิทธิ์ผู้ดูแลระบบสูงสุด",
          "อยู่ใน Home Directory ของผู้ใช้ student และกำลังใช้งานด้วยสิทธิ์ผู้ใช้ทั่วไป",
          "กำลังเชื่อมต่อ SSH ระยะไกลและรันคำสั่งใน Background"
        ],
        "answer": 1,
        "explain": "ถูกต้อง! เครื่องหมาย ~ แทน Home Directory ของผู้ใช้ปัจจุบัน (/home/student) และ $ แสดงว่าเป็นผู้ใช้ทั่วไป (ไม่ใช่ root ซึ่งจะแสดง #)"
      },
      {
        "q": "คำสั่ง cd เป็นอะไรใน Bash?",
        "options": [
          "Shell built-in",
          "Kernel module",
          "Filesystem"
        ],
        "answer": 0,
        "explain": "cd ต้องเปลี่ยน working directory ของ Shell ปัจจุบัน"
      },
      {
        "q": "ชื่อไฟล์มีช่องว่าง ควรส่งเป็น argument เดียวอย่างไร?",
        "options": [
          "ls -l my report.txt",
          "ls -l 'my report.txt'",
          "ls -l | my report.txt"
        ],
        "answer": 1,
        "explain": "quote รักษาช่องว่างภายใน argument"
      },
      {
        "q": "เมื่อชื่อโปรแกรมไม่มี / และไม่ใช่ built-in/alias/function Bash ใช้อะไรค้น?",
        "options": [
          "HOME",
          "PATH",
          "UID"
        ],
        "answer": 1,
        "explain": "PATH คือรายการ directory คั่นด้วย colon"
      },
      {
        "q": "export ตัวแปรมีผลอย่างไร?",
        "options": [
          "ส่งให้โปรแกรมลูกที่รันหลังจากนั้น",
          "เปลี่ยนทุก session",
          "แก้ Kernel"
        ],
        "answer": 0,
        "explain": "export ส่ง environment ไป child process"
      },
      {
        "q": "ต้องการตรวจผลคำสั่งล่าสุด ควรใช้?",
        "options": [
          "echo $HOME",
          "echo $?",
          "echo $PATH"
        ],
        "answer": 1,
        "explain": "$? คือ exit status ล่าสุด ต้องอ่านทันที"
      }
    ],
    "reference": "\n<div class=\"section-card\">\n<h3>2.1 วิธีการเข้าถึง Command Line และ Virtual Consoles (TTY)</h3>\n<ul>\n<li><strong>ผ่านหน้าจอ GNOME Desktop (GUI):</strong> ล็อกอินด้วยบัญชีผู้ใช้ (เช่น <code>student</code>) คลิก <strong>Activities</strong> มุมซ้ายบน → เลือกไอคอน <strong>Terminal</strong> (ขยายตัวอักษรกด <code>Ctrl</code> + <code>+</code>, ย่อกด <code>Ctrl</code> + <code>-</code>)</li>\n<li><strong>ผ่าน Virtual Consoles (TTY) บนเครื่อง Text-only / Server:</strong> กดคีย์ลัด <code>Ctrl</code> + <code>Alt</code> + <code>F1</code> ถึง <code>F6</code> เพื่อสลับหน้าจอ Terminal เสมือนได้สูงสุด 6 หน้าจอพร้อมกัน (ในระบบที่มี GUI หน้าจอ F1/F2 มักเป็นหน้าจอ Desktop ส่วน F3–F6 เป็น Text Console)</li>\n<li><strong>การอ่านโครงสร้าง Shell Prompt:</strong> <code>[student@rocky1 ~]$</code>\n<ul>\n<li><code>student</code> = ชื่อผู้ใช้ปัจจุบัน (Username)</li>\n<li><code>rocky1</code> = ชื่อเครื่องเซิร์ฟเวอร์ (Hostname)</li>\n<li><code>~</code> = ตำแหน่งปัจจุบัน (<code>~</code> แทน Home Directory ของผู้ใช้)</li>\n<li><code>$</code> = ผู้ใช้ทั่วไป (Regular User) | <code>#</code> = ผู้ดูแลระบบสูงสุด (<code>root</code>)</li>\n</ul>\n</li>\n</ul>\n</div>\n<div class=\"section-card\">\n<h3>2.2 กลไกของ Shell (Bash) และชุดคำสั่งพื้นฐานที่ต้องใช้คล่อง</h3>\n<p><strong>Bash (Bourne Again Shell)</strong> ทำหน้าที่เป็นล่าม (Command Interpreter) แปลงข้อความคำสั่งที่มนุษย์พิมพ์ให้เป็นคำสั่งระดับระบบส่งให้ <strong>Linux Kernel</strong> ประมวลผล และ Linux เป็นระบบ <strong>Case-Sensitive</strong> (ตัวพิมพ์เล็ก-ใหญ่ถือเป็นคนละคำสั่ง)</p>\n<table>\n<tr><th>คำสั่ง / คีย์ลัด</th><th>หน้าที่และการใช้งานละเอียด</th><th>ตัวอย่าง</th></tr>\n<tr><td><code>whoami</code> / <code>id</code></td><td>ดูชื่อผู้ใช้ปัจจุบัน (<code>whoami</code>) และดู UID, GID, กลุ่มทั้งหมด (<code>id</code>)</td><td><code>whoami; id</code></td></tr>\n<tr><td><code>timedatectl</code> / <code>date</code></td><td>ดูและตั้งค่าวันที่ เวลา และ Timezone (<code>timedatectl</code> เป็นเครื่องมือยุคใหม่)</td><td><code>timedatectl</code></td></tr>\n<tr><td><code>passwd</code></td><td>เปลี่ยนรหัสผ่าน (ผู้ใช้ทั่วไปต้องตั้งตามนโยบายความซับซ้อน ส่วน <code>root</code> ตั้งแบบใดก็ได้)</td><td><code>passwd</code></td></tr>\n<tr><td><code>file &lt;file&gt;</code></td><td>ตรวจสอบชนิดที่แท้จริงของไฟล์ (เพราะ Linux ไม่ยึดติดกับนามสกุลไฟล์)</td><td><code>file /etc/passwd</code></td></tr>\n<tr><td><code>cat</code> / <code>more</code> / <code>less</code></td><td>แสดงเนื้อหาไฟล์ข้อความ (<code>less</code> เลื่อนขึ้น-ลงได้ กด <code>q</code> เพื่อออก)</td><td><code>less /etc/passwd</code></td></tr>\n<tr><td><code>head</code> / <code>tail</code></td><td>ดู 10 บรรทัดแรก (<code>head</code>) หรือ 10 บรรทัดสุดท้าย (<code>tail</code>) ระบุจำนวนด้วย <code>-n</code></td><td><code>tail -n 5 /etc/passwd</code></td></tr>\n<tr><td><code>wc</code></td><td>นับจำนวนบรรทัด (<code>-l</code>), คำ (<code>-w</code>) และตัวอักษร/ไบต์ (<code>-c</code>)</td><td><code>wc -l /etc/passwd</code></td></tr>\n<tr><td><code>history</code> / <code>!N</code> / <code>Ctrl+r</code></td><td>ดูประวัติคำสั่ง, รันซ้ำด้วย <code>!หมายเลข</code>, หรือค้นหาคำสั่งเก่าแบบโต้ตอบด้วย <code>Ctrl+r</code></td><td><code>!35</code></td></tr>\n<tr><td><code>Tab</code> / <code>Ctrl+c</code></td><td><code>Tab</code> เติมชื่อคำสั่ง/Path อัตโนมัติ | <code>Ctrl+c</code> ยกเลิกคำสั่งที่กำลังทำงานทันที</td><td><code>cat /etc/pas&lt;Tab&gt;</code></td></tr>\n</table>\n</div>\n",
    "tag": ""
  },
  {
    "id": "1-3",
    "part": "PART 1: RH124",
    "title": "3. Manage Files From CLI & Links",
    "time": "00:41:13",
    "yt": "https://www.youtube.com/watch?v=eGbNXqPdUa4&t=2473s",
    "body": "\n    <h3>FHS, Path และ Soft Link vs Hard Link</h3>\n    <ul>\n      <li><strong>โครงสร้างสำคัญ:</strong> <code>/etc</code> (Config), <code>/var</code> (Log/Web/DB), <code>/boot</code> (Kernel/GRUB2), <code>/dev</code> (Hardware), <code>/run</code> (Runtime ล้างเมื่อรีบูต), <code>/root</code> (Home ของ root)</li>\n      <li><strong>Soft Link (<code>ln -s</code>):</strong> เหมือน Shortcut มีคนละ Inode ชี้โฟลเดอร์และข้าม Partition ได้ ถ้าลบต้นฉบับลิงก์จะเสีย</li>\n      <li><strong>Hard Link (<code>ln</code>):</strong> ชื่อเรียกอีกชื่อของ Inode เดียวกัน ใช้ได้เฉพาะใน filesystem เดียวกัน ลบชื่อแรกแล้วข้อมูลยังอยู่หากมี hard link หรือ open file reference เหลืออยู่</li>\n    </ul>\n    <p>ใช้ Guided Lab ในเนื้อหาหลักเพื่อสร้าง directory ใหม่ด้วย mktemp และตรวจ inode โดยไม่ชนไฟล์ใน /tmp</p>",
    "concept": "ไฟล์อยู่ในต้นไม้ที่เริ่มจาก /; hard link เป็นชื่ออีกชื่อของ inode เดียวกัน ส่วน symlink ชี้ไปที่ path",
    "practice": "สร้าง directory ใหม่ภายใน home แล้วพิสูจน์ hard link กับ symlink ด้วย inode",
    "commands": "lab=$(mktemp -d \"$HOME/academy-links.XXXXXX\")\ncd \"$lab\"\nprintf 'hello\\n' > original\nln original hard\nln -s original soft\nls -li\nprintf 'changed\\n' >> hard\ncat original\nrm -- original\ncat hard\ncat soft",
    "expected": "original/hard มี inode เดียวกัน; หลัง unlink original ยังอ่าน hard ได้ แต่ soft ชี้ชื่อที่ไม่มีอยู่",
    "questions": [
      {
        "q": "ลิงก์ใดใช้ inode เดียวกับชื่อเดิม?",
        "options": [
          "Hard link",
          "Soft link",
          "ทั้งสอง"
        ],
        "answer": 0,
        "explain": "hard link อ้างอิง inode เดียวกัน"
      },
      {
        "q": "ข้อใดกล่าวถูกต้องเกี่ยวกับ Hard Link ในระบบไฟล์ Linux?",
        "options": [
          "สามารถสร้าง Hard Link ให้กับไดเรกทอรี (Folder) และข้าม Partition ได้",
          "มีหมายเลข Inode Number เดียวกันกับไฟล์ต้นฉบับ และข้อมูลจะยังไม่หายหากลบไฟล์ชื่อแรกทิ้ง",
          "เมื่อแก้ไขข้อมูลผ่าน Hard Link ไฟล์ต้นฉบับจะไม่ได้รับผลกระทบ"
        ],
        "answer": 1,
        "explain": "Hard link เป็นอีกชื่อที่อ้าง inode เดียวกันใน filesystem เดียวกัน ข้อมูลยังอยู่ขณะมี link หรือ open file reference เหลืออยู่"
      },
      {
        "q": "Path ใดเป็น absolute?",
        "options": [
          "../etc",
          "etc/passwd",
          "/etc/passwd"
        ],
        "answer": 2,
        "explain": "absolute เริ่มที่ /"
      },
      {
        "q": "rm ชื่อแรกของไฟล์ที่ยังมี hard link เกิดอะไร?",
        "options": [
          "inode ถูกลบทันที",
          "ชื่ออื่นยังอ่าน inode เดิมได้",
          "ทุก symlink จะเปลี่ยนเป้าหมายเอง"
        ],
        "answer": 1,
        "explain": "unlink ลบ directory entry ไม่ใช่ลบข้อมูลทันที"
      },
      {
        "q": "Soft link ชี้ข้าม filesystem ได้หรือไม่?",
        "options": [
          "ได้ เพราะเก็บ path",
          "ไม่ได้ทุกกรณี",
          "ได้เฉพาะ root"
        ],
        "answer": 0,
        "explain": "symlink เก็บ path ไม่ใช่การอ้าง inode ใน filesystem เดียวกัน"
      },
      {
        "q": "ls -li ใช้ดูอะไรเพิ่มเติม?",
        "options": [
          "inode number",
          "CPU",
          "IP"
        ],
        "answer": 0,
        "explain": "-i แสดง inode number"
      },
      {
        "q": "ลบ log แล้ว df ยังไม่ลดลง สาเหตุหนึ่งคือ?",
        "options": [
          "process ยังถือ file reference อยู่",
          "rm เพิ่ม RAM เสมอ",
          "inode number เปลี่ยน"
        ],
        "answer": 0,
        "explain": "พื้นที่ยังอาจไม่ถูกคืนเมื่อมี open file reference"
      }
    ],
    "reference": "\n<div class=\"section-card\">\n<h3>3.1 โครงสร้างระบบไฟล์มาตรฐาน (Filesystem Hierarchy Standard)</h3>\n<p>ใน Linux <strong>ทุกสิ่งทุกอย่างคือไฟล์ (Everything is a file)</strong> เริ่มต้นจากจุดสูงสุดคือ <code>/</code> (Root Directory):</p>\n<table>\n<tr><th>ไดเรกทอรี</th><th>หน้าที่สำคัญในระบบ</th></tr>\n<tr><td><code>/</code></td><td>Root Directory จุดเริ่มต้นสูงสุดของระบบไฟล์ทั้งหมด</td></tr>\n<tr><td><code>/bin</code> &amp; <code>/usr/bin</code></td><td>คำสั่งพื้นฐาน (Binaries) ที่ผู้ใช้ทั่วไปเรียกใช้งานได้ (ใน RHEL ใหม่ <code>/bin</code> ลิงก์ไป <code>/usr/bin</code>)</td></tr>\n<tr><td><code>/sbin</code> &amp; <code>/usr/sbin</code></td><td>คำสั่งสำหรับผู้ดูแลระบบ (System Binaries) เช่น <code>ip</code>, <code>reboot</code></td></tr>\n<tr><td><code>/boot</code></td><td>ไฟล์สำหรับบูตระบบปฏิบัติการ เช่น Kernel (<code>vmlinuz</code>), <code>initramfs</code>, GRUB</td></tr>\n<tr><td><code>/dev</code></td><td>Device Files ตัวแทนอุปกรณ์ฮาร์ดแวร์ เช่น ดิสก์ (<code>/dev/nvme0n1</code>), <code>/dev/null</code></td></tr>\n<tr><td><code>/etc</code></td><td>ไฟล์ตั้งค่าหลักของระบบและเซอร์วิสทั้งหมด (Configuration Files)</td></tr>\n<tr><td><code>/home</code> &amp; <code>/root</code></td><td><code>/home/&lt;user&gt;</code> คือพื้นที่ส่วนตัวผู้ใช้ทั่วไป ส่วน <code>/root</code> คือพื้นที่ส่วนตัวของ <code>root</code></td></tr>\n<tr><td><code>/run</code></td><td>ข้อมูลชั่วคราวขณะระบบทำงาน (Runtime Data) ถูกล้างใหม่ทุกครั้งที่รีบูต</td></tr>\n<tr><td><code>/tmp</code> &amp; <code>/var/tmp</code></td><td>พื้นที่เก็บไฟล์ชั่วคราวของระบบและแอปพลิเคชัน</td></tr>\n<tr><td><code>/usr</code></td><td>โปรแกรม แอปพลิเคชัน ไลบรารี และเอกสารคู่มือที่ติดตั้งในระบบ</td></tr>\n<tr><td><code>/var</code></td><td>ข้อมูลที่มีการเปลี่ยนแปลงตลอดเวลา (Variable Data) เช่น <code>/var/log</code>, <code>/var/www</code></td></tr>\n</table>\n</div>\n<div class=\"section-card\">\n<h3>3.2 Absolute Path vs Relative Path และคำสั่งจัดการไฟล์</h3>\n<ul>\n<li><strong>Absolute Path:</strong> ขึ้นต้นด้วย <code>/</code> เสมอ อ้างอิงจากจุดเริ่มต้นสูงสุด ไม่ว่าอยู่ที่ไหนก็ชี้ไปจุดเดิม เช่น <code>/usr/bin/passwd</code></li>\n<li><strong>Relative Path:</strong> อ้างอิงจากตำแหน่งปัจจุบัน (<code>.</code> = โฟลเดอร์ปัจจุบัน, <code>..</code> = ถอยขึ้นไป 1 ชั้น) เช่น <code>../../usr/bin</code></li>\n<li><strong>คำสั่งสำคัญ:</strong> <code>pwd</code> (ดูตำแหน่งปัจจุบัน), <code>which &lt;cmd&gt;</code> (หา Path ของคำสั่ง), <code>mkdir -p a/b/c</code> (สร้างโฟลเดอร์ซ้อนหลายชั้น), <code>touch file</code> (สร้างไฟล์เปล่า/อัปเดตเวลา), <code>cp -rv</code> (คัดลอก), <code>mv</code> (ย้าย/เปลี่ยนชื่อ), <code>rmdir</code> (ลบโฟลเดอร์ว่าง), <code>rm -rf</code> (ลบโฟลเดอร์และเนื้อหาทั้งหมดแบบบังคับ — ระวังสูงสุด!)</li>\n</ul>\n</div>\n<div class=\"section-card\">\n<h3>3.3 Soft Link (Symbolic Link) vs Hard Link</h3>\n<table>\n<tr><th>หัวข้อเปรียบเทียบ</th><th>Soft Link (<code>ln -s target link</code>)</th><th>Hard Link (<code>ln target link</code>)</th></tr>\n<tr><td>หลักการทำงาน</td><td>เหมือน Shortcut ชี้ไปยัง Path ของต้นฉบับ</td><td>ตั้งชื่อเรียกอีกชื่อหนึ่งให้ข้อมูลก้อนเดียวกัน</td></tr>\n<tr><td>หมายเลข Inode (<code>ls -li</code>)</td><td><strong>คนละ Inode Number</strong> กับไฟล์ต้นฉบับ (ขึ้นต้นด้วย <code>l</code>)</td><td><strong>Inode Number เดียวกัน</strong> กับไฟล์ต้นฉบับ</td></tr>\n<tr><td>ใช้กับไดเรกทอรี / ข้ามดิสก์</td><td>สร้างกับโฟลเดอร์ได้ และข้าม Partition ได้</td><td><strong>ใช้ได้เฉพาะไฟล์ปกติเท่านั้น</strong> และต้องอยู่ Partition เดียวกัน</td></tr>\n<tr><td>เมื่อลบไฟล์ต้นฉบับทิ้ง</td><td>ลิงก์จะเสียทันที (Broken Link)</td><td><strong>ข้อมูลยังอยู่ครบ</strong> ตราบใดที่ยังเหลือ Hard Link อย่างน้อย 1 ชื่อ</td></tr>\n</table>\n</div>\n",
    "tag": ""
  },
  {
    "id": "1-4",
    "part": "PART 1: RH124",
    "title": "4. Get Help In RHEL (Offline)",
    "time": "01:21:04",
    "yt": "https://www.youtube.com/watch?v=eGbNXqPdUa4&t=4864s",
    "body": "\n    <h3>การค้นหาคู่มือในห้องสอบที่ไม่มีอินเทอร์เน็ต</h3>\n    <ul>\n      <li><code>&lt;cmd&gt; --help</code> : ดูสรุปตัวเลือกอย่างรวดเร็ว</li>\n      <li><code>man 5 passwd</code> : ระบุ Section (1 = User Cmd, 5 = Config File Format, 8 = Admin Cmd)</li>\n      <li><code>man -k &lt;keyword&gt;</code> หรือ <code>apropos &lt;keyword&gt;</code> : ค้นหาคำสั่งจากคำอธิบาย</li>\n      <li><code>/usr/share/doc/&lt;pkg&gt;/</code> : ไฟล์ตัวอย่าง Config และ README ของแต่ละแพ็กเกจ</li>\n    </ul>",
    "concept": "man มีหลายหมวด; section 1 สำหรับคำสั่ง 5 สำหรับรูปแบบไฟล์ 8 สำหรับคำสั่งผู้ดูแล",
    "practice": "ใช้คู่มือ offline เพื่อหาความหมายของ passwd และ /etc/passwd รวมถึง Bash built-in",
    "commands": "man 5 passwd\nman 1 passwd\nman -k password\nhelp cd\nrpm -qd bash",
    "expected": "section 5 อธิบายรูปแบบไฟล์; section 1 อธิบายคำสั่ง; q ออกจาก pager ทีละหน้า; ผลค้นอาจต่างตามเอกสารที่ติดตั้ง",
    "questions": [
      {
        "q": "ต้องการรูปแบบไฟล์ /etc/passwd ใช้คำสั่งใด?",
        "options": [
          "man 1 passwd",
          "man 5 passwd",
          "passwd -l"
        ],
        "answer": 1,
        "explain": "section 5 อธิบายไฟล์และรูปแบบข้อมูล"
      },
      {
        "q": "หากต้องการอ่านคู่มืออธิบายโครงสร้างคอลัมน์ภายในไฟล์ /etc/passwd ต้องใช้คำสั่งใด?",
        "options": [
          "man passwd",
          "man 5 passwd",
          "passwd --help"
        ],
        "answer": 1,
        "explain": "Section 5 อธิบาย file formats; man passwd โดยไม่ระบุ section จะเลือกตามคู่มือที่ติดตั้งและลำดับค้นหา จึงควรระบุ 5 โดยตรง"
      },
      {
        "q": "ต้องการคู่มือ built-in cd เริ่มจาก?",
        "options": [
          "help cd",
          "man 5 cd",
          "rpm -q cd"
        ],
        "answer": 0,
        "explain": "help เป็น built-in ที่อธิบายคำสั่งภายใน Bash"
      },
      {
        "q": "man -k password ทำอะไร?",
        "options": [
          "เปลี่ยน password",
          "ค้นชื่อ/คำอธิบายคู่มือจาก keyword",
          "อ่าน /etc/shadow"
        ],
        "answer": 1,
        "explain": "apropos หรือ man -k ค้นฐานข้อมูลคู่มือ"
      },
      {
        "q": "ใน SYNOPSIS [OPTION] หมายถึง?",
        "options": [
          "มักเป็นส่วนที่เลือกใส่ได้",
          "ต้องพิมพ์วงเล็บทุกครั้ง",
          "เป็น path เสมอ"
        ],
        "answer": 0,
        "explain": "อ่าน convention จากคู่มือของโปรแกรม"
      },
      {
        "q": "ใน pager แบบ less ใช้ปุ่มใดค้นข้อความ?",
        "options": [
          "q",
          "/keyword",
          "Ctrl+C"
        ],
        "answer": 1,
        "explain": "/ ใช้ค้น แล้ว n ไปผลถัดไป"
      }
    ],
    "reference": "\n<div class=\"section-card\">\n<h3>4.1 การค้นหาคู่มือและ Sections ใน Manual Pages (<code>man</code>)</h3>\n<ul>\n<li><strong>Option <code>--help</code>:</strong> คำสั่ง 99% รองรับการต่อท้ายด้วย <code>--help</code> เพื่อแสดงสรุปวิธีใช้และตัวเลือกทั้งหมดอย่างรวดเร็ว เช่น <code>passwd --help</code></li>\n<li><strong>Manual Pages (<code>man</code>):</strong> เปิดคู่มือฉบับเต็ม เช่น <code>man passwd</code> (กด <code>/คำค้น</code> เพื่อค้นหา, กด <code>n</code> เพื่อเลื่อนจุดถัดไป, กด <code>q</code> เพื่อออก)</li>\n<li><strong>ความสำคัญของเลข Section ใน <code>man</code>:</strong>\n<ul>\n<li><strong>Section 1:</strong> User Commands (ไฟล์คำสั่งที่รันได้)</li>\n<li><strong>Section 5:</strong> File Formats and Conventions (รูปแบบและโครงสร้างไฟล์ตั้งค่า)</li>\n<li><strong>Section 8:</strong> System Administration Commands (คำสั่งดูแลระบบ)</li>\n</ul>\n</li>\n</ul>\n<div class=\"callout\">\n<strong>จุดสำคัญสำหรับข้อสอบ RHCSA:</strong> คำสั่ง <code>passwd</code> (โปรแกรมเปลี่ยนรหัสผ่าน) และไฟล์ <code>/etc/passwd</code> (ฐานข้อมูลบัญชีผู้ใช้) ใช้ชื่อเดียวกัน! หากพิมพ์ <code>man passwd</code> ระบบจะเปิด Section 1 ให้ก่อนเสมอ หากต้องการดูโครงสร้างไฟล์ <code>/etc/passwd</code> ต้องระบุเลข Section 5 กำกับ:<br/>\n<code>man 5 passwd</code>\n</div>\n</div>\n",
    "tag": ""
  },
  {
    "id": "1-5",
    "part": "PART 1: RH124",
    "title": "5. Text Files, Redirection, grep & Vim",
    "time": "01:25:34",
    "yt": "https://www.youtube.com/watch?v=eGbNXqPdUa4&t=5134s",
    "body": "\n    <h3>I/O Redirection &amp; Pipelines</h3>\n    <ul>\n      <li><code>&gt;</code> เขียนทับ, <code>&gt;&gt;</code> ต่อท้าย, <code>2&gt;/dev/null</code> ทิ้ง Error, <code>&amp;&gt;</code> รวม stdout+stderr, <code>|</code> ส่งต่อคำสั่ง, <code>tee</code> แสดงจอพร้อมลงไฟล์</li>\n      <li><code>grep -i</code> (ไม่สนพิมพ์เล็ก-ใหญ่), <code>-v</code> (กลับเงื่อนไข), <code>-n</code> (เลขบรรทัด), <code>-E</code> (Regex), <code>-B/-A</code> (บริบทก่อน/หลัง)</li>\n    </ul>\n    <h3>คีย์ลัด Vim ที่ต้องคล่อง</h3>\n    <p><code>i / A / o / O</code> (เข้า Insert) • <code>Esc</code> (กลับ Command Mode) • <code>yy</code> (คัดลอก) • <code>dd</code> (ลบ) • <code>p</code> (วาง) • <code>u</code> (Undo) • <code>:wq</code> (บันทึกและออก) • <code>:q!</code> (ออกไม่บันทึก)</p><h3>ทางเลือกสำหรับมือใหม่: nano</h3><p>ตรวจด้วย <code>command -v nano</code> ก่อน หากไม่มีให้ติดตั้งเมื่อ repo พร้อม แล้วลอง <code>nano ~/notes.txt</code> กด Ctrl+O, Enter เพื่อบันทึก และ Ctrl+X เพื่อออก; ฝึก Vim ด้วย <code>vimtutor</code> หากมี</p>",
    "concept": "stdin คือข้อมูลเข้า stdout คือผลลัพธ์ stderr คือข้อความผิดพลาด; pipe ส่ง stdout ต่อให้คำสั่งถัดไป",
    "practice": "สร้าง log จำลองใน directory ใหม่ กรองข้อความ แยก stdout/stderr และทดลองแก้ไฟล์",
    "commands": "lab=$(mktemp -d \"$HOME/academy-text.XXXXXX\")\ncd \"$lab\"\nprintf 'INFO started\\nWARN disk usage\\nERROR connection\\ninfo recovered\\n' > app.log\ngrep -n 'ERROR' app.log\ngrep -Ei '^(ERROR|WARN)' app.log | tee issues.txt\nwc -l issues.txt\ncat app.log missing.txt > result.txt 2> errors.txt\ncat errors.txt",
    "expected": "grep -n แสดง 3:ERROR connection; issues.txt มี 2 บรรทัด; result.txt มี stdout และ errors.txt มีข้อความไฟล์ missing.txt ไม่พบ",
    "questions": [
      {
        "q": "สัญลักษณ์ใดเขียนต่อท้ายไฟล์?",
        "options": [
          ">",
          "2>",
          ">>"
        ],
        "answer": 2,
        "explain": ">> append โดยไม่เขียนทับไฟล์"
      },
      {
        "q": "หากต้องการรันคำสั่ง find / -name fstab โดยซ่อนข้อความ Permission denied ทั้งหมดไม่ให้รกหน้าจอ ควรใช้รูปแบบใด?",
        "options": [
          "find / -name fstab > /dev/null",
          "find / -name fstab 2> /dev/null",
          "find / -name fstab | tee /dev/null"
        ],
        "answer": 1,
        "explain": "ถูกต้อง! เลข 2 คือ Standard Error (stderr) การใช้ 2> /dev/null จะส่งข้อความ Error ทั้งหมดไปทิ้งที่ /dev/null และเหลือเฉพาะผลลัพธ์ที่สำเร็จบนหน้าจอ"
      },
      {
        "q": "Pipe | ส่งอะไรเป็นค่าเริ่มต้น?",
        "options": [
          "stderr เท่านั้น",
          "stdout ไป stdin ของคำสั่งถัดไป",
          "ทั้ง stdout/stderr เสมอ"
        ],
        "answer": 1,
        "explain": "stderr แยก stream และต้อง redirect เองถ้าต้องการรวม"
      },
      {
        "q": "cmd > out 2>&1 ทำอะไร?",
        "options": [
          "ทั้ง stdout/stderr ไป out",
          "เฉพาะ stderr ไป Terminal",
          "ต่อท้าย out"
        ],
        "answer": 0,
        "explain": "2>&1 ทำสำเนาปลายทาง stdout หลัง stdout ถูก redirect"
      },
      {
        "q": "grep -F ใช้ทำอะไร?",
        "options": [
          "มอง pattern เป็น literal",
          "ขยาย filesystem",
          "เปลี่ยน owner"
        ],
        "answer": 0,
        "explain": "-F เป็น fixed strings ไม่ตีความ regex"
      },
      {
        "q": "grep ไม่พบข้อความ คืน exit status ใดตาม GNU grep?",
        "options": [
          "0",
          "1",
          "2 เสมอ"
        ],
        "answer": 1,
        "explain": "1 คือ no match; 2 คือ error โดยทั่วไป"
      },
      {
        "q": "Vim กด i แล้วพิมพ์เสร็จ ต้องทำอย่างไรเพื่อบันทึกออก?",
        "options": [
          "พิมพ์ :wq ใน Insert mode",
          "Esc แล้ว :wq แล้ว Enter",
          "Ctrl+C แล้ว rm"
        ],
        "answer": 1,
        "explain": "Esc กลับ Normal mode ก่อนใช้ command-line mode"
      },
      {
        "q": "เมื่อใช้ > กับไฟล์ที่มีอยู่ ผลทั่วไปคือ?",
        "options": [
          "ต่อท้าย",
          "เขียนทับหรือ truncate",
          "ไม่เปลี่ยนอะไร"
        ],
        "answer": 1,
        "explain": "Shell เปิดปลายทางแบบ truncate ก่อนเริ่มโปรแกรมตามปกติ"
      }
    ],
    "reference": "\n<div class=\"section-card\">\n<h3>5.1 I/O Redirection, Pipe (<code>|</code>) และ <code>tee</code></h3>\n<ul>\n<li><strong>File Descriptors มาตรฐาน:</strong> <code>0</code> = stdin (ข้อมูลเข้า), <code>1</code> = stdout (ผลลัพธ์ปกติ), <code>2</code> = stderr (ข้อความ Error)</li>\n<li><code>&gt;</code> : บันทึก stdout ลงไฟล์โดย <strong>เขียนทับ (Overwrite)</strong> เนื้อหาเดิมทั้งหมด เช่น <code>echo \"hi\" &gt; file.txt</code></li>\n<li><code>&gt;&gt;</code> : บันทึก stdout ลงไฟล์โดย <strong>เขียนต่อท้าย (Append)</strong> ไม่ลบของเก่า เช่น <code>echo \"line2\" &gt;&gt; file.txt</code></li>\n<li><code>2&gt;</code> และ <code>2&gt; /dev/null</code> : แยกส่งเฉพาะ Error ลงไฟล์ หรือทิ้งลงหลุมดำ <code>/dev/null</code> เช่น <code>find / -name fstab 2&gt; /dev/null</code></li>\n<li><code>|</code> (Pipe) : ส่ง stdout ของคำสั่งซ้ายไปเป็น stdin ของคำสั่งขวา เช่น <code>cat /etc/passwd | grep -i student</code> (<code>-i</code> = ไม่สนตัวพิมพ์เล็ก-ใหญ่, <code>-v</code> = กลับด้านผลลัพธ์)</li>\n<li><code>tee</code> : แยกข้อมูลออก 2 ทางพร้อมกัน คือ <strong>แสดงบนหน้าจอด้วย และบันทึกลงไฟล์ด้วย</strong> เช่น <code>ls -l | tee output.txt</code></li>\n</ul>\n</div>\n<div class=\"section-card\">\n<h3>5.2 คีย์ลัดโปรแกรมแก้ไขข้อความ Vi / Vim</h3>\n<p>ใน RHEL <code>vim</code> มีระบบ <strong>Syntax Highlighting</strong> ช่วยแยกสีความถูกต้องของไฟล์ตั้งค่าใน <code>/etc</code> กด <code>Esc</code> เพื่อกลับสู่ <strong>Command Mode</strong> เสมอ</p>\n<table>\n<tr><th>กลุ่มคำสั่ง</th><th>ปุ่ม / คำสั่งใน Vim</th><th>การทำงาน</th></tr>\n<tr><td>เข้าสู่โหมดพิมพ์ (Insert Mode)</td><td><code>i</code> / <code>Shift+a</code> / <code>o</code> / <code>Shift+o</code></td><td><code>i</code> แทรกจุดปัจจุบัน | <code>A</code> ท้ายบรรทัด | <code>o</code> เปิดบรรทัดใหม่ด้านล่าง | <code>O</code> เปิดบรรทัดใหม่ด้านบน</td></tr>\n<tr><td>คัดลอก ลบ วาง ย้อนกลับ</td><td><code>yy</code> / <code>dd</code> / <code>cc</code> / <code>p</code> / <code>u</code></td><td><code>yy</code> คัดลอกบรรทัด | <code>dd</code> ลบบรรทัด (<code>4dd</code> ลบ 4 บรรทัด) | <code>cc</code> ลบและพิมพ์ใหม่ | <code>p</code> วาง | <code>u</code> Undo</td></tr>\n<tr><td>กระโดดไปบรรทัดที่ระบุ</td><td><code>:16</code></td><td>ข้ามไปยังบรรทัดที่ 16 ทันที</td></tr>\n<tr><td>บันทึกและออกจากโปรแกรม</td><td><code>:w</code> / <code>:wq</code> / <code>:x</code> / <code>:q!</code></td><td><code>:w</code> บันทึก | <code>:wq</code> หรือ <code>:x</code> บันทึกและออก | <code>:q!</code> <strong>ออกทันทีโดยไม่บันทึก</strong></td></tr>\n</table>\n</div>\n",
    "tag": ""
  },
  {
    "id": "1-6",
    "part": "PART 1: RH124",
    "title": "6. Local Users, Groups & /etc/login.defs",
    "time": "02:06:08",
    "yt": "https://www.youtube.com/watch?v=eGbNXqPdUa4&t=7568s",
    "body": "\n    <h3>su vs sudo และไฟล์ฐานข้อมูลบัญชี</h3>\n    <ul>\n      <li>ใช้ <code>su -</code> เสมอเพื่อโหลด Environment ของ <code>root</code> อย่างสมบูรณ์ และตั้งสิทธิ์ <code>sudo</code> ผ่าน <code>visudo</code> หรือ <code>/etc/sudoers.d/</code></li>\n      <li>3 ไฟล์หลัก: <code>/etc/passwd</code> (7 ช่อง), <code>/etc/shadow</code> (Hash + Aging), <code>/etc/group</code></li>\n    </ul>\n    <h3>คำสั่งสำคัญ + นโยบายเริ่มต้น (/etc/login.defs)</h3>\n    <pre><code>groupadd -g 4000 devops\nuseradd -u 2500 -G devops -s /sbin/nologin svc_bot\nusermod -aG wheel alice       # ห้ามลืม -a มิฉะนั้นจะทับกลุ่มรองเดิม!\nusermod -L bob                # ล็อกบัญชี (-U เพื่อปลดล็อก)\nchage -M 90 -W 7 -E 2027-12-31 alice\nchage -d 0 alice              # บังคับเปลี่ยนรหัสผ่านทันทีตอนล็อกอินครั้งหน้า</code></pre>\n    <div class=\"callout info\"><strong>แนวคิดสำคัญ:</strong> แก้ <code>PASS_MAX_DAYS</code> ใน <code>/etc/login.defs</code> จะมีผลกับผู้ใช้ที่สร้าง <strong>หลังจาก</strong> แก้ไฟล์เท่านั้น และไฟล์ใน <code>/etc/skel/</code> จะถูกคัดลอกให้ผู้ใช้ใหม่ทุกคน</div>",
    "concept": "User มี UID, Group มี GID; sudo ใช้สิทธิ์ตามนโยบาย ไม่ใช่ทุกคนที่ใช้ได้",
    "practice": "บน VM lab เท่านั้น สร้างกลุ่มและผู้ใช้ทดสอบ แล้วตรวจ membership",
    "commands": "sudo groupadd academyteam\nsudo useradd -G academyteam academyuser\nid academyuser\ngetent group academyteam",
    "expected": "id แสดง academyteam เป็นกลุ่มรอง",
    "questions": [
      {
        "q": "เพิ่มกลุ่มรองโดยไม่ทับกลุ่มเดิมต้องใช้?",
        "options": [
          "usermod -aG",
          "usermod -G",
          "groupdel"
        ],
        "answer": 0,
        "explain": "-a append เมื่อใช้ร่วมกับ -G"
      },
      {
        "q": "เหตุใดเมื่อใช้คำสั่ง usermod เพื่อเพิ่มผู้ใช้เข้ากลุ่มรอง (Secondary Group) จึงต้องใส่ Option -a คู่กับ -G (-aG) เสมอ?",
        "options": [
          "เพื่อให้ระบบสร้าง Home Directory ใหม่ให้ผู้ใช้อัตโนมัติ",
          "เพื่อเป็นการเพิ่มต่อท้าย (Append) หากไม่ใส่ -a ระบบจะลบผู้ใช้ออกจากกลุ่มรองเดิมทั้งหมด",
          "เพื่อตั้งค่าให้กลุ่มใหม่กลายเป็น Primary Group ของผู้ใช้ทันที"
        ],
        "answer": 1,
        "explain": "ถูกต้อง! Option -a (Append) ป้องกันไม่ให้ usermod -G เขียนทับรายชื่อกลุ่มรองเดิมที่ผู้ใช้เคยสังกัดอยู่"
      }
    ],
    "reference": "\n<div class=\"section-card\">\n<h3>6.1 การยกระดับสิทธิ์: <code>su -</code> vs <code>sudo</code></h3>\n<ul>\n<li><strong><code>su -</code> (Substitute User):</strong> สลับเป็นบัญชี <code>root</code> โดยต้องใช้รหัสผ่านของ <code>root</code> การใส่ขีดกลาง (<code>-</code>) สำคัญมากเพราะจะโหลด Environment Variables และ PATH ของ <code>root</code> มาด้วยอย่างสมบูรณ์ (ออกด้วย <code>exit</code> หรือ <code>Ctrl+d</code>)</li>\n<li><strong><code>sudo</code> (Superuser Do):</strong> รันคำสั่งในฐานะ <code>root</code> โดยใช้ <strong>รหัสผ่านของตัวผู้ใช้เอง</strong> และบันทึก Log การใช้งานระบุตัวบุคคลไว้ที่ <code>/var/log/secure</code> ตั้งค่าใน <code>/etc/sudoers</code> เช่น:<br/>\n<code>student ALL=(ALL) ALL</code> หรือกลุ่ม <code>%wheel ALL=(ALL) NOPASSWD: ALL</code></li>\n</ul>\n</div>\n<div class=\"section-card\">\n<h3>6.2 ฐานข้อมูลผู้ใช้และกลุ่ม + คำสั่งบริหารจัดการ</h3>\n<ul>\n<li><strong><code>/etc/passwd</code>:</strong> เก็บข้อมูลผู้ใช้ 7 ช่อง (<code>username:x:UID:GID:Comment:Home:Shell</code>) โดย <code>UID 0</code> = root, <code>1–999</code> = System Accounts, <code>1000+</code> = Regular Users และ Shell <code>/sbin/nologin</code> ใช้สำหรับบัญชีเซอร์วิสที่ห้ามล็อกอิน</li>\n<li><strong><code>/etc/shadow</code>:</strong> เก็บรหัสผ่านที่เข้ารหัสแล้วและวันหมดอายุรหัสผ่าน (เครื่องหมาย <code>!!</code> แปลว่ายังไม่ตั้งรหัสผ่านหรือบัญชีถูกล็อก)</li>\n<li><strong><code>/etc/group</code>:</strong> เก็บรายชื่อกลุ่ม GID และรายชื่อสมาชิกกลุ่มรอง</li>\n</ul>\n\n</div>\n",
    "tag": ""
  },
  {
    "id": "1-7",
    "part": "PART 1: RH124",
    "title": "7. Permissions, Special Bits & Umask",
    "time": "02:41:08",
    "yt": "https://www.youtube.com/watch?v=eGbNXqPdUa4&t=9668s",
    "body": "\n    <h3>สิทธิ์พิเศษทั้ง 3 แบบ (SUID / SGID / Sticky Bit)</h3>\n    <table>\n      <tr><th>สิทธิ์</th><th>เลข</th><th>สัญลักษณ์</th><th>ผลการใช้งานที่ใช้บ่อย</th></tr>\n      <tr><td><strong>SUID</strong></td><td>4</td><td><code>rws...</code></td><td>ไฟล์ Executable รันด้วยสิทธิ์เจ้าของไฟล์</td></tr>\n      <tr><td><strong>SGID</strong></td><td>2</td><td><code>...rws...</code></td><td><strong>โฟลเดอร์แชร์:</strong> ไฟล์ใหม่สืบทอด Group ของโฟลเดอร์อัตโนมัติ</td></tr>\n      <tr><td><strong>Sticky</strong></td><td>1</td><td><code>...rwt</code></td><td><strong>โฟลเดอร์สาธารณะ:</strong> ลบได้เฉพาะไฟล์ที่ตัวเองเป็นเจ้าของ</td></tr>\n    </table>\n    <pre><code>chown root:devops /shared/devops\nchmod 3770 /shared/devops     # SGID (2) + Sticky (1) + rwxrwx---\n# ตั้ง umask ถาวรสำหรับผู้ใช้: เพิ่ม \"umask 0027\" ใน ~/.bashrc</code></pre>",
    "concept": "r=4 w=2 x=1; สิทธิ์ของ owner/group/others แยกกัน สำหรับ directory x หมายถึง traverse",
    "practice": "สร้างไฟล์ทดลองและเปลี่ยนสิทธิ์ แล้วอ่านผลด้วย stat",
    "commands": "touch ~/academy-perm.txt\nchmod 640 ~/academy-perm.txt\nstat -c \"%a %A\" ~/academy-perm.txt",
    "expected": "640 -rw-r-----",
    "questions": [
      {
        "q": "สิทธิ์ 640 ให้ group ทำอะไรได้?",
        "options": [
          "อ่านและเขียน",
          "อ่านอย่างเดียว",
          "execute"
        ],
        "answer": 1,
        "explain": "เลข 4 หมายถึง read"
      },
      {
        "q": "คุณสร้างโฟลเดอร์ /shared เพื่อให้ทีม dev ทำงานร่วมกัน และต้องการให้ไฟล์ใหม่ทุกไฟล์ที่สร้างในโฟลเดอร์นี้มี Group เป็น dev อัตโนมัติ ต้องตั้งสิทธิ์พิเศษใด?",
        "options": [
          "SUID (chmod 4775 /shared)",
          "SGID (chmod 2775 /shared)",
          "Sticky Bit (chmod 1775 /shared)"
        ],
        "answer": 1,
        "explain": "ถูกต้อง! SGID (เลข 2 หรือ chmod g+s) บนไดเรกทอรี จะทำให้ไฟล์ใหม่ทั้งหมดที่สร้างภายในโฟลเดอร์ได้รับ Group Ownership สืบทอดมาจากไดเรกทอรีโดยอัตโนมัติ"
      }
    ],
    "reference": "\n<div class=\"section-card\">\n<h3>7.1 ความแตกต่างของ <code>r</code>, <code>w</code>, <code>x</code> ระหว่าง ไฟล์ กับ ไดเรกทอรี</h3>\n<table>\n<tr><th>สิทธิ์ (ค่าเลข)</th><th>ผลต่อ ไฟล์ (File)</th><th>ผลต่อ ไดเรกทอรี (Directory)</th></tr>\n<tr><td><code>r</code> (Read = 4)</td><td>อ่านเนื้อหาในไฟล์ได้ (<code>cat</code>, <code>less</code>)</td><td>ดูรายชื่อไฟล์ในโฟลเดอร์ได้ (<code>ls</code>)</td></tr>\n<tr><td><code>w</code> (Write = 2)</td><td>แก้ไข/เขียนทับเนื้อหาในไฟล์ได้</td><td><strong>สร้าง ลบ เปลี่ยนชื่อไฟล์ข้างในโฟลเดอร์ได้</strong> (แม้เป็นไฟล์ของคนอื่น หากไม่มี Sticky Bit!)</td></tr>\n<tr><td><code>x</code> (Execute = 1)</td><td>รันไฟล์เป็นโปรแกรมหรือสคริปต์ได้</td><td><strong>เข้าสู่โฟลเดอร์ได้ (<code>cd</code>)</strong> และเข้าถึง Metadata ของไฟล์ข้างใน</td></tr>\n</table>\n<p><strong>คำสั่งเปลี่ยนเจ้าของ:</strong> <code>chown user:group file</code> (ใช้ <code>-R</code> สำหรับทั้งโฟลเดอร์) | <code>chgrp group file</code></p>\n</div>\n\n<div class=\"section-card\">\n<h3>7.2 สิทธิ์พิเศษ (SUID, SGID, Sticky Bit) และ Default <code>umask</code></h3>\n<ul>\n<li><strong>SUID (4 — <code>u+s</code>):</strong> ใช้กับไฟล์ Executable ทำให้รันด้วยสิทธิ์ของ <strong>เจ้าของไฟล์ (Owner)</strong> แทนสิทธิ์ของผู้รัน เช่น <code>/usr/bin/passwd</code></li>\n<li><strong>SGID (2 — <code>g+s</code>):</strong> หากตั้งบน <strong>ไดเรกทอรี</strong> ไฟล์ใหม่ทุกไฟล์ที่สร้างข้างในจะได้รับ <strong>Group Ownership สืบทอดจากโฟลเดอร์อัตโนมัติ</strong> (หัวใจสำคัญของการทำ Shared Directory ร่วมกันในทีม)</li>\n<li><strong>Sticky Bit (1 — <code>o+t</code>):</strong> ใช้กับโฟลเดอร์สาธารณะ (เช่น <code>/tmp</code>, <code>/var/tmp</code>) ป้องกันไม่ให้ผู้ใช้ลบไฟล์ของคนอื่น ลบได้เฉพาะไฟล์ที่ตัวเองสร้าง</li>\n<li><strong>การคำนวณ <code>umask</code> (ค่ามาตรฐานใน RHEL = <code>0022</code>):</strong>\n<ul>\n<li>ไฟล์ใหม่เริ่มจาก <code>666</code> ลบ <code>022</code> = <strong><code>644</code> (<code>-rw-r--r--</code>)</strong></li>\n<li>ไดเรกทอรีใหม่เริ่มจาก <code>777</code> ลบ <code>022</code> = <strong><code>755</code> (<code>drwxr-xr-x</code>)</strong></li>\n</ul>\n</li>\n</ul>\n</div>\n",
    "tag": ""
  },
  {
    "id": "1-8",
    "part": "PART 1: RH124",
    "title": "8. Monitor & Manage Processes",
    "time": "03:38:39",
    "yt": "https://www.youtube.com/watch?v=eGbNXqPdUa4&t=13119s",
    "body": "\n    <h3>ตรวจสอบและส่งสัญญาณควบคุมโปรเซส</h3>\n    <pre><code>ps aux --sort=-%cpu | head\ntop                           # กด 1 แยก Core, M เรียง RAM, P เรียง CPU\nkill -15 &lt;PID&gt;                # SIGTERM ปิดอย่างนุ่มนวล (Default)\nkill -9 $(pidof sleep)        # SIGKILL บังคับฆ่าทันที\npkill -u alice                # ยกเลิกโปรเซสทั้งหมดของ alice</code></pre>",
    "concept": "Process คือโปรแกรมที่กำลังทำงานและมี PID; ส่ง SIGTERM เพื่อขอให้หยุดอย่างสุภาพ",
    "practice": "เริ่ม sleep แบบ background แล้วหยุดเฉพาะ process ที่เพิ่งสร้าง",
    "commands": "sleep 300 &\nPID=$!\nps -p \"$PID\"\nkill -TERM \"$PID\"\nps -p \"$PID\"",
    "expected": "ก่อน kill พบ sleep หลัง kill ไม่พบ PID เดิม",
    "questions": [
      {
        "q": "สัญญาณใดขอให้ process หยุดปกติก่อน?",
        "options": [
          "SIGKILL",
          "SIGSTOP",
          "SIGTERM"
        ],
        "answer": 2,
        "explain": "SIGTERM เปิดโอกาสให้โปรแกรม cleanup"
      },
      {
        "q": "ความแตกต่างหลักระหว่าง kill -15 (SIGTERM) และ kill -9 (SIGKILL) คืออะไร?",
        "options": [
          "kill -15 ใช้สำหรับฆ่าโปรเซสของ root เท่านั้น ส่วน kill -9 ใช้กับผู้ใช้ทั่วไป",
          "kill -15 สั่งให้โปรเซสปิดตัวอย่างสะอาด (Clean exit) ส่วน kill -9 บังคับตัดการทำงานทันทีโดยไม่สนใจสถานะใดๆ",
          "kill -15 คือการรีสตาร์ทโปรเซส ส่วน kill -9 คือการพักการทำงานชั่วคราว"
        ],
        "answer": 1,
        "explain": "ถูกต้อง! Signal 15 (SIGTERM) เป็นค่าเริ่มต้นที่อนุญาตให้โปรเซสเคลียร์ไฟล์และปิดการเชื่อมต่ออย่างเรียบร้อยก่อนจบ ส่วน Signal 9 (SIGKILL) เป็นการบังคับตัดทันที"
      }
    ],
    "reference": "\n<div class=\"section-card\">\n<h3>8.1 การตรวจสอบโปรเซสและทรัพยากร CPU</h3>\n<ul>\n<li><strong>PID &amp; PPID:</strong> ทุกโปรเซสจะมีหมายเลขประจำตัว <strong>PID</strong> และเลขโปรเซสแม่ผู้สร้าง <strong>PPID</strong> (โดย <code>systemd</code> คือ PID 1)</li>\n<li><code>ps -ef</code> : แสดงรายการโปรเซสทั้งหมดแบบภาพนิ่ง (Snapshot) แสดง UID, PID, PPID และคำสั่ง (<code>[...]</code> คือ Kernel Threads)</li>\n<li><code>ps aux</code> : แสดงรายการโปรเซสพร้อมเปอร์เซ็นต์การใช้ <code>%CPU</code> และ <code>%MEM</code></li>\n<li><code>pstree -p</code> : แสดงโครงสร้างความสัมพันธ์ Parent-Child ของโปรเซสแบบแผนภูมิต้นไม้พร้อม PID</li>\n<li><code>top</code> : ติดตามโปรเซสและโหลดระบบแบบ Real-time (กดเลข <code>1</code> เพื่อแยกดู CPU ทุก Core, กด <code>q</code> เพื่อออก)</li>\n<li><code>lscpu</code> : ดูสเปกและจำนวน Core ของ CPU</li>\n</ul>\n</div>\n<div class=\"section-card\">\n<h3>8.2 การจัดการโปรเซสและสัญญาณ <code>kill</code> Signals</h3>\n<ul>\n<li>รันโปรเซสใน Background ด้วย <code>&amp;</code> เช่น <code>sleep 1000 &amp;</code> และค้นหา PID ด้วย <code>pidof sleep</code></li>\n<li><strong>Signal <code>1</code> (<code>SIGHUP</code>):</strong> สั่งรีโหลดค่าคอนฟิกหรือรีสตาร์ทโปรเซส</li>\n<li><strong>Signal <code>15</code> (<code>SIGTERM</code> — ค่าเริ่มต้นของ <code>kill &lt;PID&gt;</code>):</strong> สั่งให้โปรเซสปิดตัวเองอย่างสะอาดและนุ่มนวล (Clean Termination) ควรใช้เป็นอันดับแรกเสมอ</li>\n<li><strong>Signal <code>9</code> (<code>SIGKILL</code> — <code>kill -9 &lt;PID&gt;</code>):</strong> บังคับฆ่าโปรเซสทันทีโดยไม่รอเคลียร์ข้อมูล ใช้เมื่อโปรเซสค้างไม่ตอบสนองต่อ Signal 15</li>\n</ul>\n\n</div>\n",
    "tag": ""
  },
  {
    "id": "1-9",
    "part": "PART 1: RH124",
    "title": "9. Control Services & Daemons",
    "time": "03:56:28",
    "yt": "https://www.youtube.com/watch?v=eGbNXqPdUa4&t=14188s",
    "body": "\n    <h3>หลักการ I-S-E-T (Install → Start → Enable → Test)</h3>\n    <pre><code>systemctl enable --now httpd\nsystemctl status httpd\nsystemctl reload httpd\nsystemctl mask iptables       # ป้องกันไม่ให้เปิดทำงานเด็ดขาด\nfirewall-cmd --add-service=http --permanent &amp;&amp; firewall-cmd --reload</code></pre>",
    "concept": "start ทำให้ service รันตอนนี้; enable ตั้งให้เริ่มเมื่อ boot สองสถานะเป็นอิสระ",
    "practice": "ตรวจ SSH service ที่ใช้อยู่ โดยไม่ปิด SSH",
    "commands": "systemctl status sshd --no-pager\nsystemctl is-active sshd\nsystemctl is-enabled sshd",
    "expected": "active และ enabled ถ้าตั้งให้ทำงานอัตโนมัติ",
    "questions": [
      {
        "q": "คำสั่งใดตั้งให้ service เริ่มตอน boot?",
        "options": [
          "enable",
          "start",
          "status"
        ],
        "answer": 0,
        "explain": "enable สร้างการเชื่อมโยง unit ตาม install section"
      },
      {
        "q": "คำสั่งใดทำหน้าที่สั่งให้เซอร์วิส httpd เปิดทำงานอัตโนมัติตอนบูตเครื่อง และสั่งให้เริ่มทำงานทันทีในบรรทัดเดียว?",
        "options": [
          "systemctl start --boot httpd",
          "systemctl enable --now httpd",
          "systemctl reload --permanent httpd"
        ],
        "answer": 1,
        "explain": "ถูกต้อง! systemctl enable --now <service> เป็นคำสั่งยอดนิยมที่ใช้เปิดทั้ง Auto-start ตอนบูต และ Start เซอร์วิสทันที"
      }
    ],
    "reference": "\n<div class=\"section-card\">\n<h3>9.1 การจัดการเซอร์วิสด้วย <code>systemctl</code> และหลักการ I-S-E-T</h3>\n<p>ใน RHEL ยุคใหม่ <code>systemd</code> คือตัวจัดการเซอร์วิสทั้งหมด ขั้นตอนมาตรฐานในการนำเซอร์วิสขึ้นใช้งานคือ <strong>Install → Start → Enable → Test</strong>:</p>\n\n</div>\n<div class=\"section-card\">\n<h3>9.2 การเปิดพอร์ต Firewall ด้วย <code>firewall-cmd</code></h3>\n<p>หลังเปิดเซอร์วิส <code>httpd</code> เครื่องภายนอกจะยังเข้าเว็บไม่ได้จนกว่าจะเปิดอนุญาตใน Firewall (ค่าเริ่มต้นคือโซน <code>public</code>):</p>\n\n</div>\n",
    "tag": ""
  },
  {
    "id": "1-10",
    "part": "PART 1: RH124",
    "title": "10. Configure & Secure SSH",
    "time": "04:07:21",
    "yt": "https://www.youtube.com/watch?v=eGbNXqPdUa4&t=14841s",
    "body": "\n    <h3>ตั้งค่า sshd และ Passwordless SSH Key</h3>\n    <ul>\n      <li>ใน RHEL 9/10 ตรวจสอบทั้ง <code>/etc/ssh/sshd_config</code> และไฟล์ Drop-in ใน <code>/etc/ssh/sshd_config.d/*.conf</code></li>\n      <li>ทดสอบไวยากรณ์ด้วย <code>sshd -t</code> ก่อน <code>systemctl restart sshd</code></li>\n    </ul>\n    <pre><code>ssh-keygen -t ed25519\nssh-copy-id student@192.168.1.50</code></pre>",
    "concept": "SSH เป็นการเชื่อมต่อระยะไกลแบบเข้ารหัส; private key อยู่บน client, public key อยู่บน server",
    "practice": "จาก node1 ตรวจ service และลอง SSH ไป nfsserver ด้วยผู้ใช้ student; ตรวจ fingerprint ก่อนตอบ yes",
    "commands": "systemctl is-active sshd\nssh student@nfsserver\nwhoami\nhostname\nexit",
    "expected": "shell ปลายทางแสดง hostname nfsserver",
    "questions": [
      {
        "q": "ไฟล์ใดห้ามส่งให้คนอื่น?",
        "options": [
          "Public key",
          "Private key",
          "Hostname"
        ],
        "answer": 1,
        "explain": "private key ใช้ยืนยันตัวตน ต้องเก็บเป็นความลับ"
      },
      {
        "q": "เมื่อใช้คำสั่ง ssh-copy-id ข้อมูล Public Key จะถูกนำไปบันทึกไว้ที่ไฟล์ใดบนเครื่องเซิร์ฟเวอร์ปลายทาง?",
        "options": [
          "/etc/ssh/sshd_config",
          "~/.ssh/authorized_keys",
          "~/.ssh/known_hosts"
        ],
        "answer": 1,
        "explain": "ถูกต้อง! ssh-copy-id จะคัดลอก Public Key ไปต่อท้ายไฟล์ ~/.ssh/authorized_keys ของบัญชีผู้ใช้ปลายทางพร้อมกำหนดสิทธิ์ไฟล์ให้ปลอดภัยอัตโนมัติ"
      }
    ],
    "reference": "\n<div class=\"section-card\">\n<h3>10.1 การเชื่อมต่อ SSH และการตั้งค่า <code>/etc/ssh/sshd_config</code></h3>\n<ul>\n<li>เชื่อมต่อระยะไกล: <code>ssh student@192.168.1.50</code> (ครั้งแรกจะถามยืนยัน Fingerprint และบันทึกลง <code>~/.ssh/known_hosts</code>)</li>\n<li><strong>ความปลอดภัยบัญชี <code>root</code>:</strong> RHEL ปิดกั้นการล็อกอินตรงเข้า <code>root</code> ผ่าน SSH เป็นค่าเริ่มต้น หากต้องการแก้ไขให้ปรับค่า <code>PermitRootLogin</code> ในไฟล์ <strong><code>/etc/ssh/sshd_config</code></strong> แล้วรัน <code>systemctl restart sshd</code></li>\n</ul>\n</div>\n<div class=\"section-card\">\n<h3>10.2 การตั้งค่า SSH Key-Based Authentication (Passwordless SSH)</h3>\n<ol>\n<li><strong>สร้างคู่กุญแจบนเครื่องต้นทาง (Client):</strong> รัน <code>ssh-keygen</code> จะได้ Private Key (<code>~/.ssh/id_rsa</code> — ห้ามแจกจ่าย) และ Public Key (<code>~/.ssh/id_rsa.pub</code>)</li>\n<li><strong>คัดลอก Public Key ไปยังเครื่องปลายทาง (Server):</strong>\n\n ระบบจะนำ Public Key ไปต่อท้ายไฟล์ <strong><code>~/.ssh/authorized_keys</code></strong> บนเครื่องปลายทางอัตโนมัติ (ทำงานทิศทางเดียว หากต้องการเชื่อมกลับต้องทำย้อนกลับอีกฝั่ง)\n </li>\n<li><strong>การเพิกถอนสิทธิ์ (Revoke):</strong> ลบบรรทัด Public Key ของเครื่องนั้นออกจากไฟล์ <code>~/.ssh/authorized_keys</code> บนเซิร์ฟเวอร์ปลายทาง</li>\n</ol>\n</div>\n",
    "tag": ""
  },
  {
    "id": "1-11",
    "part": "PART 1: RH124",
    "title": "11. Manage Networking & Hostname",
    "time": "04:20:55",
    "yt": "https://www.youtube.com/watch?v=eGbNXqPdUa4&t=15655s",
    "body": "\n    <h3>ตั้งค่า IP ถาวรด้วย nmcli, Hostname และ /etc/hosts</h3>\n    <pre><code>ip a; ip r; ss -tulnp\nnmcli connection add con-name static ifname ens160 type ethernet \\\n  ipv4.addresses 192.168.1.50/24 ipv4.gateway 192.168.1.1 \\\n  ipv4.dns \"1.1.1.1 8.8.8.8\" ipv4.dns-search example.com ipv4.method manual\nnmcli connection up static\nhostnamectl set-hostname node1.example.com</code></pre>",
    "concept": "IP ระบุ interface, prefix ระบุส่วนเครือข่าย, gateway ใช้ไปเครือข่ายอื่น DNS แปลงชื่อเป็น IP",
    "practice": "ตรวจเครือข่ายจาก console ไม่แก้ profile ที่กำลังใช้ SSH",
    "commands": "ip -br a\nip route\nnmcli connection show --active\ngetent hosts nfsserver",
    "expected": "พบ active profile และ IP ของ nfsserver หากตั้ง hosts แล้ว",
    "questions": [
      {
        "q": "/24 ใน IPv4 หมายถึงอะไร?",
        "options": [
          "24 hosts",
          "24 ports",
          "24 บิต network prefix"
        ],
        "answer": 2,
        "explain": "prefix 24 บิต เหลือ 8 บิต host"
      },
      {
        "q": "หากต้องการเพิ่ม DNS Server สำรอง (8.8.8.8) เข้าไปใน Connection Profile ชื่อ static โดยไม่ลบ DNS เดิมที่มีอยู่ ต้องใช้คำสั่งใด?",
        "options": [
          "nmcli connection modify static ipv4.dns 8.8.8.8",
          "nmcli connection modify static +ipv4.dns 8.8.8.8",
          "ip addr add 8.8.8.8 dev ens160"
        ],
        "answer": 1,
        "explain": "ถูกต้อง! การใส่เครื่องหมาย + หน้า +ipv4.dns เป็นการเพิ่มค่าต่อท้าย (Append) หากไม่ใส่ + จะเป็นการเขียนทับค่า DNS เดิมทั้งหมด"
      }
    ],
    "reference": "\n<div class=\"section-card\">\n<h3>11.1 การตรวจสอบเครือข่าย (Modern Tools vs Obsolete Tools)</h3>\n<ul>\n<li><strong>หลีกเลี่ยงคำสั่งเก่า (Obsolete):</strong> <code>ifconfig</code> และ <code>route</code> (อยู่ในแพ็กเกจ <code>net-tools</code>)</li>\n<li><strong>ใช้คำสั่งยุคใหม่เป็นหลัก:</strong>\n<ul>\n<li><code>ip addr</code> (<code>ip a</code>) : ดูชื่อการ์ดแลน (เช่น <code>ens160</code>, <code>lo</code>), MAC Address และ IP Address/Prefix</li>\n<li><code>ip route</code> (<code>ip r</code>) : ดูตารางเส้นทางและ <strong>Default Gateway</strong></li>\n<li><code>dig example.com</code> (แพ็กเกจ <code>bind-utils</code>) : ตรวจสอบการแปลงชื่อโดเมนและ IP ของ <strong>DNS Server</strong></li>\n</ul>\n</li>\n</ul>\n</div>\n<div class=\"section-card\">\n<h3>11.2 การตั้งค่าเครือข่ายถาวรด้วย NetworkManager (<code>nmcli</code> / <code>nmtui</code>)</h3>\n<p>การแก้ค่าผ่าน <code>ip</code> จะหายเมื่อรีบูต แต่การตั้งค่าผ่าน <code>nmcli</code> หรือ <code>nmtui</code> จะบันทึกเป็นไฟล์ถาวรลงใน <code>/etc/NetworkManager/system-connections/</code></p>\n\n<div class=\"callout\">\n<strong>ข้อควรระวัง:</strong> หากคัดลอกไฟล์โปรไฟล์ใน <code>/etc/NetworkManager/system-connections/</code> ด้วยมือ ต้องสร้าง <code>UUID</code> ใหม่ด้วยคำสั่ง <code>uuidgen</code> มาเปลี่ยนแทนของเดิมไม่ให้ซ้ำกัน แล้วรัน <code>nmcli connection reload</code>\n</div>\n</div>\n",
    "tag": ""
  },
  {
    "id": "1-12",
    "part": "PART 1: RH124",
    "title": "12. Install & Update Software (DNF/RPM)",
    "time": "04:50:21",
    "yt": "https://www.youtube.com/watch?v=eGbNXqPdUa4&t=17421s",
    "body": "\n    <h3>DNF, RPM และไฟล์ Repository (/etc/yum.repos.d/*.repo)</h3>\n    <pre><code>dnf provides semanage         # หาชื่อแพ็กเกจที่มีคำสั่งที่ต้องการ!\ndnf repolist --all\nrpm -qf /etc/passwd           # ตรวจว่าไฟล์นี้มาจากแพ็กเกจใด\nrpm -qc httpd                 # ดูเฉพาะไฟล์ Config ของแพ็กเกจ</code></pre>\n    <pre><code>[BaseOS]\nname=RHEL 10 BaseOS\nbaseurl=http://repo.example.com/rhel10/BaseOS/\nenabled=1\ngpgcheck=0</code></pre>",
    "concept": "RPM คือรูปแบบแพ็กเกจ DNF จัดการ dependency และ repository; ต้องมี repo ที่เข้าถึงได้",
    "practice": "ตรวจ repo และข้อมูลแพ็กเกจโดยไม่ติดตั้งซอฟต์แวร์เพิ่ม",
    "commands": "dnf repolist\nrpm -q bash\ndnf info bash",
    "expected": "แสดง repo และเวอร์ชัน bash",
    "questions": [
      {
        "q": "เครื่องมือใดแก้ dependency จาก repository?",
        "options": [
          "dnf",
          "cat",
          "chmod"
        ],
        "answer": 0,
        "explain": "DNF resolves dependencies"
      },
      {
        "q": "คุณต้องการใช้คำสั่ง dig แต่ระบบแจ้งว่า command not found คุณควรใช้คำสั่งใดเพื่อค้นหาว่าต้องติดตั้งแพ็กเกจชื่ออะไร?",
        "options": [
          "rpm -qc dig",
          "dnf provides dig",
          "dnf clean all"
        ],
        "answer": 1,
        "explain": "ถูกต้อง! dnf provides <ชื่อคำสั่งหรือไฟล์> จะค้นหาใน Repository ว่าแพ็กเกจใดเป็นเจ้าของไฟล์/คำสั่งนั้น (ซึ่งคือ bind-utils)"
      }
    ],
    "reference": "\n<div class=\"section-card\">\n<h3>12.1 <code>rpm</code> vs <code>dnf</code> (และ <code>yum</code>)</h3>\n<ul>\n<li><strong><code>rpm</code> (RPM Package Manager):</strong> ติดตั้งและตรวจสอบไฟล์ <code>.rpm</code> ระดับล่าง <strong>ไม่สามารถดึง Dependencies ให้อัตโนมัติได้</strong> แต่เก่งมากเรื่องการสืบค้นข้อมูลแพ็กเกจ:\n <ul>\n<li><code>rpm -qa</code> : แสดงแพ็กเกจทั้งหมดที่ติดตั้งในเครื่อง</li>\n<li><code>rpm -qi &lt;pkg&gt;</code> : ดูรายละเอียดแพ็กเกจ (Information)</li>\n<li><code>rpm -ql &lt;pkg&gt;</code> : ดูรายการไฟล์ทั้งหมดที่แพ็กเกจนี้ติดตั้งลงเครื่อง</li>\n<li><code>rpm -qc &lt;pkg&gt;</code> : ดูเฉพาะ <strong>ไฟล์ตั้งค่า (Configuration files)</strong> ของแพ็กเกจ</li>\n<li><code>rpm -qd &lt;pkg&gt;</code> : ดูเฉพาะ <strong>เอกสารคู่มือ (Documentation)</strong> ของแพ็กเกจ</li>\n</ul>\n</li>\n<li><strong><code>dnf</code> (Dandified YUM — ตัวหลักใน RHEL 8/9/10):</strong> เชื่อมต่อ Repositories เพื่อติดตั้ง อัปเดต และ <strong>แก้ปัญหา Dependencies ให้อัตโนมัติ</strong>\n<ul>\n<li><code>dnf install &lt;pkg&gt; -y</code> : ติดตั้งจาก Repo หรือไฟล์ <code>.rpm</code> ในเครื่องพร้อมดึง Dependencies</li>\n<li><code>dnf provides &lt;command_or_file&gt;</code> : <strong>ค้นหาว่าคำสั่งหรือไฟล์ที่หายไป อยู่ในแพ็กเกจชื่ออะไร</strong> (เช่น <code>dnf provides dig</code> → <code>bind-utils</code>)</li>\n<li><code>dnf clean all</code> : ล้าง Metadata Cache ในเครื่องเพื่อให้ DNF ดึงข้อมูลล่าสุดจาก Repo</li>\n</ul>\n</li>\n</ul>\n</div>\n<div class=\"section-card\">\n<h3>12.2 โครงสร้างไฟล์ Repository (<code>/etc/yum.repos.d/*.repo</code>)</h3>\n<p>ใน RHEL แบ่ง Repo หลักออกเป็น <strong>BaseOS</strong> (แกนระบบปฏิบัติการ) และ <strong>AppStream</strong> (แอปพลิเคชันและเครื่องมือเสริม):</p>\n\n</div>\n",
    "tag": ""
  },
  {
    "id": "1-13",
    "part": "PART 1: RH124",
    "title": "13. File Systems & Advanced find -exec",
    "time": "05:18:21",
    "yt": "https://www.youtube.com/watch?v=eGbNXqPdUa4&t=19101s",
    "body": "\n    <h3>ตรวจสอบ Storage และค้นหาไฟล์ขั้นสูงด้วย find</h3>\n    <pre><code>lsblk -f; blkid; df -hT; findmnt\n# โจทย์ฮิต EX200: หาไฟล์ตามเจ้าของแล้วคัดลอกแบบรักษาสิทธิ์ทั้งหมด\nmkdir -p /root/alice_files\nfind / -user alice -type f -exec cp -a {} /root/alice_files/ \\; 2&gt;/dev/null\nfind /var -size +50M -type f\nfind /usr/bin -perm -4000 2&gt;/dev/null</code></pre>",
    "concept": "อุปกรณ์ block ต่างจาก filesystem; mount ทำให้ filesystem ปรากฏที่ไดเรกทอรีหนึ่ง",
    "practice": "ดูอุปกรณ์และพื้นที่ แล้วค้นหาไฟล์เฉพาะใน home",
    "commands": "lsblk -f\nfindmnt /\ndf -hT /\nfind \"$HOME\" -maxdepth 2 -type f -name \"*.txt\"",
    "expected": "เห็น filesystem root และไฟล์ .txt หากมี",
    "questions": [
      {
        "q": "คำสั่งใดแสดงพื้นที่ filesystem ที่ mount แล้ว?",
        "options": [
          "ls -l",
          "df -hT",
          "id"
        ],
        "answer": 1,
        "explain": "df รายงานพื้นที่ filesystem"
      },
      {
        "q": "คุณเพิ่งสร้างไฟล์ใหม่ชื่อ config_test.conf แล้วใช้คำสั่ง locate config_test.conf แต่หาไม่เจอ ต้องทำอย่างไร?",
        "options": [
          "รีบูตเครื่องเซิร์ฟเวอร์ทันที",
          "รันคำสั่ง updatedb เพื่ออัปเดตฐานข้อมูลดัชนีของ locate ก่อน",
          "ใช้คำสั่ง mount -a เพื่อรีเฟรชระบบไฟล์"
        ],
        "answer": 1,
        "explain": "ถูกต้อง! locate ค้นหาจากฐานข้อมูลดัชนีที่อัปเดตวันละครั้ง หากสร้างไฟล์ใหม่ต้องรัน updatedb เพื่อให้ฐานข้อมูลรู้จักไฟล์นั้นทันที (หรือใช้ find แทน)"
      }
    ],
    "reference": "\n<div class=\"section-card\">\n<h3>13.1 การตรวจสอบ Block Devices และพื้นที่ดิสก์</h3>\n<ul>\n<li><code>lsblk</code> / <code>lsblk -f</code> : แสดงโครงสร้างดิสก์ พาร์ติชัน (<code>nvme0n1p1</code>, <code>sda1</code>), LVM (<code>dm-0</code>), ชนิด Filesystem, UUID และ Mount Point</li>\n<li><code>blkid</code> : แสดงค่า <code>UUID</code> และชนิด Filesystem ของทุกพาร์ติชัน</li>\n<li><code>cat /proc/partitions</code> : ดูตารางพาร์ติชันที่ Kernel มองเห็น</li>\n<li><code>df -h</code> : ดูพื้นที่ว่างและพื้นที่ใช้งานของแต่ละ Partition ที่ Mount อยู่แบบ Human-readable (MB/GB)</li>\n<li><code>du -sh &lt;dir&gt;</code> : สรุปขนาดพื้นที่จริงที่ไดเรกทอรีนั้นใช้ไป</li>\n<li><code>dmesg</code> : ดูข้อความ Kernel Log เช่น การตรวจพบ USB Flash Drive ที่เพิ่งเสียบใหม่</li>\n</ul>\n</div>\n<div class=\"section-card\">\n<h3>13.2 การ Mount / Unmount และค้นหาไฟล์ด้วย <code>locate</code> vs <code>find</code></h3>\n\n<ul>\n<li><strong><code>locate &lt;name&gt;</code>:</strong> ค้นหาเร็วมากจากฐานข้อมูลดัชนี (Pre-indexed DB) หากเพิ่งสร้างไฟล์ใหม่ต้องรันคำสั่ง <strong><code>updatedb</code></strong> ก่อนจึงจะหาเจอ</li>\n<li><strong><code>find &lt;path&gt; -name \"&lt;pattern&gt;\"</code>:</strong> สแกนระบบไฟล์จริงแบบ Real-time ค้นหาตามชื่อ ขนาด เจ้าของ และสิทธิ์ได้ละเอียดแม่นยำ</li>\n</ul>\n</div>\n",
    "tag": ""
  },
  {
    "id": "1-14",
    "part": "PART 1: RH124",
    "title": "14. Analyze Servers (Cockpit & sos report)",
    "time": "05:34:13",
    "yt": "https://www.youtube.com/watch?v=eGbNXqPdUa4&t=20053s",
    "body": "\n    <h3>Cockpit Web Console และ sos report (อัปเดต RHEL 10)</h3>\n    <pre><code>dnf install -y cockpit sos\nsystemctl enable --now cockpit.socket    # เข้าที่ https://&lt;IP&gt;:9090\nsos report                               # อัปเดต RHEL 10: ใช้ \"sos report\" มีเว้นวรรค แทน sosreport</code></pre>",
    "concept": "Cockpit เป็นหน้าเว็บบริหารเครื่อง; sos report รวบรวมข้อมูลเพื่อ support และอาจมีข้อมูลละเอียดอ่อน",
    "practice": "ตรวจสถานะ socket และดูความช่วยเหลือ sos โดยไม่เปิดบริการสู่ภายนอก",
    "commands": "systemctl status cockpit.socket --no-pager\nrpm -q sos\nsos report --help",
    "expected": "ถ้าไม่ได้ติดตั้งจะพบ unit/package/command not found",
    "questions": [
      {
        "q": "ก่อนส่ง sos report ต้องทำอะไร?",
        "options": [
          "เผยแพร่ทันที",
          "ปิด firewall",
          "ตรวจข้อมูลละเอียดอ่อน"
        ],
        "answer": 2,
        "explain": "รายงานอาจมีข้อมูลระบบและเครือข่าย"
      }
    ],
    "tag": ""
  },
  {
    "id": "2-1",
    "part": "PART 2: RH134",
    "title": "1. Bash Scripting & grep",
    "time": "00:00:00",
    "yt": "https://www.youtube.com/watch?v=ylFIwclHjH8&t=0s",
    "body": "\n    <h3>โครงสร้างสคริปต์, Loop, Exit Code ($?) และเงื่อนไข</h3>\n    <ul>\n      <li>ต้องมี Shebang <code>#!/bin/bash</code> ที่บรรทัดแรก และให้สิทธิ์ <code>chmod +x script.sh</code></li>\n      <li><code>$?</code> = <code>0</code> คือสำเร็จ, <code>1–255</code> คือผิดพลาด</li>\n    </ul>\n    <pre><code>#!/bin/bash\nfor host in node1 node2; do\n  if ping -c 1 \"$host\" &amp;&gt;/dev/null; then\n    echo \"$host is UP\"\n  else\n    echo \"$host is DOWN\"\n  fi\ndone</code></pre>",
    "concept": "Bash script คือชุดคำสั่งที่รันตามลำดับ มีตัวแปร เงื่อนไข loop และ exit status",
    "practice": "สร้าง script ง่ายๆ ที่แสดงสถานะไฟล์ โดยไม่เปลี่ยนระบบ",
    "commands": "mkdir -p ~/academy-script\ncd ~/academy-script\nprintf '#!/bin/bash\\nif [ -f /etc/passwd ]; then echo FOUND; fi\\n' > check.sh\nbash -n check.sh\nbash check.sh",
    "expected": "FOUND และ syntax check ไม่มี error",
    "questions": [
      {
        "q": "exit status 0 โดยทั่วไปหมายถึง?",
        "options": [
          "สำเร็จ",
          "ผิดพลาด",
          "ยังไม่รัน"
        ],
        "answer": 0,
        "explain": "0 หมายถึง success ตาม convention"
      },
      {
        "q": "หากรันคำสั่งตรวจสอบค่า Exit Code ด้วย echo $? แล้วได้ผลลัพธ์เป็นเลข 2 หมายความว่าอย่างไร?",
        "options": [
          "คำสั่งก่อนหน้าทำงานสำเร็จสมบูรณ์ 2 รอบ",
          "คำสั่งก่อนหน้าเกิดข้อผิดพลาด (Error) เนื่องจากค่าที่สำเร็จต้องเป็น 0 เท่านั้น",
          "มีโปรเซสกำลังทำงานค้างอยู่ใน Background 2 ตัว"
        ],
        "answer": 1,
        "explain": "ถูกต้อง! ใน Linux ค่า Exit Code 0 หมายถึงสำเร็จ (Success) เสมอ ส่วนค่า 1–255 หมายถึงเกิดข้อผิดพลาดในรูปแบบต่างๆ"
      }
    ],
    "reference": "\n<div class=\"section-card\">\n<h3>1.1 การสร้าง Bash Script และโครงสร้าง Loop / Conditional</h3>\n<ul>\n<li><strong>2 องค์ประกอบหลักของ Bash Script:</strong>\n<ol>\n<li>บรรทัดแรกสุดต้องเป็น <strong>Shebang (<code>#!/bin/bash</code>)</strong> เพื่อระบุให้ระบบใช้ <code>/bin/bash</code> เป็นตัวแปลคำสั่ง (บรรทัดที่ขึ้นต้นด้วย <code>#</code> อื่นๆ คือ Comment สำหรับมนุษย์อ่าน)</li>\n<li>ต้องเพิ่มสิทธิ์การรันด้วย <strong><code>chmod +x script.sh</code></strong> จึงจะสั่งรันผ่าน <code>./script.sh</code> ได้</li>\n</ol>\n</li>\n<li><strong>ตัวอย่างสคริปต์ <code>for</code> Loop ตรวจสอบสถานะเซิร์ฟเวอร์:</strong>\n\n</li>\n</ul>\n</div>\n<div class=\"section-card\">\n<h3>1.2 การค้นหาข้อความและบริบทด้วย <code>grep</code></h3>\n<ul>\n<li><code>grep -i \"bash\" simple.sh</code> : ค้นหาคำโดยไม่สนใจตัวพิมพ์เล็ก-ใหญ่ (Case-insensitive)</li>\n<li><code>grep -B 2 -A 2 \"rocky2\" script.sh</code> : แสดงบรรทัดที่พบ พร้อมบรรทัดก่อนหน้า 2 บรรทัด (<code>-B</code> = Before) และบรรทัดถัดไป 2 บรรทัด (<code>-A</code> = After)</li>\n<li>สามารถใช้ <code>grep pattern file</code> โดยตรง ไม่จำเป็นต้องใช้ <code>cat file | grep pattern</code></li>\n</ul>\n</div>\n",
    "diagram": "assets/diagrams/2-1.svg",
    "diagramTitle": "สถาปัตยกรรมการทำงานของ Bash Script และกลไก Exit Code ($?)",
    "tag": ""
  },
  {
    "id": "2-2",
    "part": "PART 2: RH134",
    "title": "2. Schedule Tasks (at, cron, tmpfiles)",
    "time": "00:35:06",
    "yt": "https://www.youtube.com/watch?v=ylFIwclHjH8&t=2106s",
    "body": "\n    <h3>การตั้งเวลางานครั้งเดียวและงานเกิดซ้ำ</h3>\n    <ul>\n      <li><strong>at:</strong> <code>at 18:00</code> → พิมพ์คำสั่ง → <code>Ctrl+d</code> (ดูคิว <code>atq</code>, ลบ <code>atrm &lt;id&gt;</code>)</li>\n      <li><strong>cron:</strong> <code>min hour dom month dow cmd</code> — แก้ให้ user อื่นด้วย <code>crontab -u alice -e</code></li>\n      <li><strong>systemd-tmpfiles:</strong> ดูแลการล้าง <code>/tmp</code> (10 วัน) และ <code>/var/tmp</code> (30 วัน)</li>\n    </ul>",
    "concept": "cron ทำงานตามตารางเวลา at ทำครั้งเดียว; tmpfiles จัดการไฟล์ชั่วคราวตาม config",
    "practice": "อ่านคู่มือและตรวจตารางของผู้ใช้ หลีกเลี่ยงการทับ crontab เดิม",
    "commands": "man 5 crontab\ncrontab -l\nsystemctl status crond --no-pager",
    "expected": "อาจแสดง no crontab สำหรับผู้ใช้ใหม่",
    "questions": [
      {
        "q": "cron 0 8 * * * หมายถึง?",
        "options": [
          "ทุก 8 นาที",
          "08:00 ทุกวัน",
          "วันที่ 8 ทุกเดือน"
        ],
        "answer": 1,
        "explain": "ช่องแรกนาที ช่องสองชั่วโมง"
      },
      {
        "q": "ข้อใดคือความแตกต่างที่สำคัญระหว่างการตั้งเวลาผ่าน crontab -e กับการแก้ไขไฟล์ /etc/crontab โดยตรง?",
        "options": [
          "crontab -e ไม่สามารถใช้กับบัญชี root ได้",
          "ในไฟล์ /etc/crontab ต้องระบุชื่อบัญชีผู้ใช้ (Username) ที่จะใช้รันคำสั่งแทรกไว้ก่อนชื่อคำสั่งด้วย",
          "งานใน crontab -e จะหายไปทันทีเมื่อรีบูตเครื่อง"
        ],
        "answer": 1,
        "explain": "ถูกต้อง! ไฟล์ /etc/crontab เป็น System-wide crontab จึงต้องระบุคอลัมน์ User ว่าจะให้รันคำสั่งภายใต้สิทธิ์ของผู้ใช้คนใด"
      }
    ],
    "reference": "\n<div class=\"section-card\">\n<h3>2.1 การตั้งเวลางานด้วย <code>at</code> และ <code>crontab</code></h3>\n\n</div>\n",
    "diagram": "assets/diagrams/2-2.svg",
    "diagramTitle": "เปรียบเทียบกลไกการตั้งเวลา: at (ครั้งเดียว) vs cron (ทำซ้ำ) vs systemd-tmpfiles",
    "tag": ""
  },
  {
    "id": "2-3",
    "part": "PART 2: RH134",
    "title": "3. Logs (rsyslog/journalctl) & chrony NTP",
    "time": "00:57:23",
    "yt": "https://www.youtube.com/watch?v=ylFIwclHjH8&t=3443s",
    "body": "\n    <h3>rsyslog, journalctl และการซิงก์เวลาด้วย chrony</h3>\n    <pre><code>logger -p user.info \"Test message\"\njournalctl -u httpd --since \"1 hour ago\" -p err\n# ตั้งค่า NTP Server ใน /etc/chrony.conf (server &lt;ntp&gt; iburst)\ntimedatectl set-timezone Asia/Bangkok\ntimedatectl set-ntp true\nsystemctl restart chronyd &amp;&amp; chronyc sources -v</code></pre>",
    "concept": "journald เก็บ event ของ systemd; rsyslog สามารถเขียน/ส่ง log; chrony ใช้ซิงค์เวลา",
    "practice": "อ่าน log ของ boot ล่าสุดและตรวจ time sync",
    "commands": "journalctl -b -n 10 --no-pager\ntimedatectl\nchronyc tracking",
    "expected": "แสดง log และข้อมูล time synchronization หาก chronyd พร้อม",
    "questions": [
      {
        "q": "journalctl -b เลือก log ของอะไร?",
        "options": [
          "ทุกไฟล์ใน /var",
          "ไฟล์ config",
          "boot ปัจจุบัน"
        ],
        "answer": 2,
        "explain": "-b จำกัดตาม boot"
      },
      {
        "q": "ในไฟล์ /etc/rsyslog.conf บรรทัด *.* @@rocky1:514 มีความหมายว่าอย่างไร?",
        "options": [
          "ส่งเฉพาะข้อความระดับ Emergency ผ่านโปรโตคอล UDP ไปยัง rocky1",
          "ส่งข้อความ Log ทุก Facility และทุก Severity ผ่านโปรโตคอล TCP พอร์ต 514 ไปยัง rocky1",
          "รับข้อมูล Log จาก rocky1 เข้ามาเก็บไว้ใน /run/log/journal"
        ],
        "answer": 1,
        "explain": "ถูกต้อง! *.* หมายถึงทุก Facility และทุก Severity และ @@ (2 ตัว) หมายถึงการเชื่อมต่อผ่านโปรโตคอล TCP พอร์ต 514"
      }
    ],
    "reference": "\n<div class=\"section-card\">\n<h3>3.1 ตารางระดับความรุนแรงของ Syslog (Severity Levels 0–7)</h3>\n<table>\n<tr><th>ระดับ (Code)</th><th>ชื่อเรียก (Keyword)</th><th>ความหมายและการใช้งาน</th></tr>\n<tr><td><code>0</code></td><td><code>emerg</code></td><td>ระบบล่มฉุกเฉินใช้งานไม่ได้ (ส่งแจ้งเตือนทุกหน้าจอ Console/SSH)</td></tr>\n<tr><td><code>1</code></td><td><code>alert</code></td><td>ต้องแก้ไขทันที</td></tr>\n<tr><td><code>2</code></td><td><code>crit</code></td><td>สภาวะวิกฤต (Critical conditions)</td></tr>\n<tr><td><code>3</code></td><td><code>err</code></td><td>ข้อผิดพลาดในการทำงาน (Error conditions)</td></tr>\n<tr><td><code>4</code></td><td><code>warning</code></td><td>คำเตือน (Warning — ระดับ 0–4 มักต้องให้ความสนใจตรวจสอบ)</td></tr>\n<tr><td><code>5</code> / <code>6</code> / <code>7</code></td><td><code>notice</code> / <code>info</code> / <code>debug</code></td><td>แจ้งเตือนทั่วไป, ข้อมูลการทำงานปกติ และข้อมูลดีบักละเอียด</td></tr>\n</table>\n</div>\n",
    "diagram": "assets/diagrams/2-3.svg",
    "diagramTitle": "สถาปัตยกรรมระบบ Logging (rsyslog + journald) และ Remote Syslog ผ่าน TCP 514",
    "tag": ""
  },
  {
    "id": "2-4",
    "part": "PART 2: RH134",
    "title": "4. Archive & Transfer (tar, scp, rsync)",
    "time": "01:33:03",
    "yt": "https://www.youtube.com/watch?v=ylFIwclHjH8&t=5583s",
    "body": "\n    <h3>การบีบอัดและโอนย้ายไฟล์</h3>\n    <pre><code>tar -czvf /root/etc.tar.gz /etc         # gzip (-z)\ntar -cjvf /root/etc.tar.bz2 /etc        # bzip2 (-j)\ntar -cJvf /root/etc.tar.xz /etc         # xz (-J)\ntar -xvf /root/etc.tar.gz -C /var/tmp/\nrsync -avP /data/ student@server2:/backup/</code></pre>",
    "concept": "tar รวมไฟล์หลายรายการ; gzip บีบอัด; scp/rsync โอนข้อมูล",
    "practice": "สร้าง archive จากไฟล์ตัวอย่าง แล้วตรวจรายการก่อนแตกไฟล์",
    "commands": "mkdir -p ~/academy-backup\ncd ~/academy-backup\necho sample > note.txt\ntar -czf notes.tar.gz note.txt\ntar -tzf notes.tar.gz",
    "expected": "note.txt อยู่ใน archive",
    "questions": [
      {
        "q": "tar -t ใช้ทำอะไร?",
        "options": [
          "แสดงรายการ",
          "แตกไฟล์",
          "ลบ archive"
        ],
        "answer": 0,
        "explain": "-t list contents"
      },
      {
        "q": "เมื่อรันคำสั่ง rsync ข้ามเครือข่ายจาก rocky1 ไป rocky2 แล้วระบบแจ้ง Error ว่า bash: rsync: command not found บนฝั่งปลายทาง ต้องแก้ไขอย่างไร?",
        "options": [
          "เปลี่ยนไปใช้คำสั่ง tar -rs แทน",
          "ติดตั้งแพ็กเกจ rsync บนเครื่องปลายทาง (rocky2) ด้วย เพราะ rsync ต้องติดตั้งทั้งต้นทางและปลายทาง",
          "ปิด Firewall บนเครื่องต้นทาง"
        ],
        "answer": 1,
        "explain": "ถูกต้อง! การโอนย้ายด้วย rsync จำเป็นต้องมีโปรแกรม rsync ติดตั้งอยู่ทั้งฝั่งเครื่องต้นทางและเครื่องปลายทาง"
      }
    ],
    "reference": "\n<div class=\"section-card\">\n<h3>4.1 สรุปตัวเลือกการบีบอัดของ <code>tar</code></h3>\n<table>\n<tr><th>รูปแบบการบีบอัด</th><th>Option ของ <code>tar</code></th><th>นามสกุลไฟล์มาตรฐาน</th><th>แพ็กเกจที่ต้องมีในเครื่อง</th></tr>\n<tr><td>gzip (เร็ว ปานกลาง)</td><td><code>-z</code> (เช่น <code>tar -czvf</code>)</td><td><code>.tar.gz</code> หรือ <code>.tgz</code></td><td><code>gzip</code></td></tr>\n<tr><td>bzip2 (บีบอัดแน่นขึ้น)</td><td><code>-j</code> (เช่น <code>tar -cjvf</code>)</td><td><code>.tar.bz2</code></td><td><code>bzip2</code></td></tr>\n<tr><td>xz (บีบอัดสูงสุด)</td><td><code>-J</code> (เช่น <code>tar -cJvf</code>)</td><td><code>.tar.xz</code></td><td><code>xz</code></td></tr>\n</table>\n</div>\n",
    "diagram": "assets/diagrams/2-4.svg",
    "diagramTitle": "กระบวนการ Archive & Compress (tar) และการส่งไฟล์ข้ามเครือข่าย (scp vs rsync)",
    "tag": ""
  },
  {
    "id": "2-5",
    "part": "PART 2: RH134",
    "title": "5. Tune Performance (tuned & nice/renice)",
    "time": "01:47:42",
    "yt": "https://www.youtube.com/watch?v=ylFIwclHjH8&t=6462s",
    "body": "\n    <h3>tuned Profiles และลำดับความสำคัญ CPU</h3>\n    <pre><code>dnf install -y tuned &amp;&amp; systemctl enable --now tuned\ntuned-adm recommend\ntuned-adm profile $(tuned-adm recommend)\nnice -n -10 sleep 1000 &amp;      # -20 (สูงสุด) ถึง +19 (ต่ำสุด)\nrenice -n 15 -p &lt;PID&gt;</code></pre>",
    "concept": "nice เปลี่ยนความสำคัญ CPU ของ process ทั่วไป ค่ายิ่งสูงยิ่งให้ priority ต่ำ; tuned จัด profile",
    "practice": "ตรวจ profile และค่า nice ปัจจุบันโดยไม่แก้ค่าระบบ",
    "commands": "ps -o pid,ni,comm -p $$\ntuned-adm active\ntuned-adm recommend",
    "expected": "เห็นค่า NI และ profile หากติดตั้ง tuned",
    "questions": [
      {
        "q": "nice สูงขึ้นหมายถึง?",
        "options": [
          "CPU priority สูงขึ้น",
          "CPU priority ต่ำลง",
          "RAM เพิ่มขึ้น"
        ],
        "answer": 1,
        "explain": "nice สูงยอมแบ่ง CPU ให้ process อื่นมากขึ้น"
      },
      {
        "q": "ผู้ใช้ทั่วไป (student) รันคำสั่ง renice -n 10 -p 3100 กับโปรเซสของตนเองสำเร็จ ต่อมาต้องการปรับค่ากลับเป็น 0 ด้วยคำสั่ง renice -n 0 -p 3100 ผลลัพธ์จะเป็นอย่างไร?",
        "options": [
          "สำเร็จ เพราะเป็นโปรเซสที่ student สร้างขึ้นเอง",
          "ล้มเหลว (Permission denied) เพราะผู้ใช้ทั่วไปปรับได้เฉพาะไปทางค่าบวกมากขึ้น ไม่สามารถปรับลดตัวเลขกลับให้สำคัญขึ้นได้",
          "สำเร็จ แต่ต้องรอให้โปรเซสรีสตาร์ทก่อน"
        ],
        "answer": 1,
        "explain": "ถูกต้อง! ผู้ใช้ทั่วไปสามารถลดลำดับความสำคัญ (เพิ่มค่าบวก) ได้ทางเดียวเท่านั้น เฉพาะ root เท่านั้นที่สามารถปรับตัวเลขไปทางซ้าย (ลดค่าให้สำคัญขึ้น) ได้"
      }
    ],
    "reference": "\n<div class=\"section-card\">\n<h3>5.1 คำสั่งจัดการ <code>tuned</code> และ <code>nice</code> / <code>renice</code></h3>\n\n</div>\n",
    "diagram": "assets/diagrams/2-5.svg",
    "diagramTitle": "สเกลค่า Niceness (-20 ถึง +19) และสิทธิ์การปรับของ root vs ผู้ใช้ทั่วไป",
    "tag": ""
  },
  {
    "id": "2-6",
    "part": "PART 2: RH134",
    "title": "6. Manage SELinux Security",
    "time": "02:15:00",
    "yt": "https://www.youtube.com/watch?v=ylFIwclHjH8&t=8100s",
    "body": "\n    <h3>Enforcing Mode, File Context &amp; Booleans</h3>\n    <pre><code>getenforce; setenforce 1      # ถาวรแก้ /etc/selinux/config\nsemanage fcontext -a -t httpd_sys_content_t '/webroot(/.*)?'\nrestorecon -Rv /webroot\nsetsebool -P httpd_enable_homedirs on</code></pre>\n    <div class=\"callout warn\"><strong>ข้อควรระวัง:</strong> ห้ามใช้ <code>chcon</code> ในห้องสอบเพราะไม่ถาวรเมื่อ relabel ให้ใช้ <code>semanage fcontext</code> + <code>restorecon</code> เสมอ!</div>",
    "concept": "SELinux เพิ่ม Mandatory Access Control ต่อจากสิทธิ์ Unix; context และ policy มีผลต่อการอนุญาต",
    "practice": "ตรวจโหมดและ context ของไฟล์ที่มีอยู่ ห้ามปิด SELinux เพื่อแก้ปัญหา",
    "commands": "getenforce\nls -Z /etc/passwd\ngetsebool -a | head",
    "expected": "Enforcing และ security context ถ้า SELinux เปิด",
    "questions": [
      {
        "q": "คำสั่งใดคืน context ตาม policy?",
        "options": [
          "chmod",
          "chown",
          "restorecon"
        ],
        "answer": 2,
        "explain": "restorecon คืน context ที่ policy กำหนด"
      },
      {
        "q": "คุณย้ายไฟล์ index.html จาก /root ไปไว้ที่ /var/www/html ด้วยคำสั่ง mv แล้วเข้าหน้าเว็บได้ Error 403 Forbidden ทั้งที่สิทธิ์ไฟล์เป็น 644 ปกติ คำสั่งใดแก้ปัญหานี้ได้ตรงจุดที่สุด?",
        "options": [
          "chmod 777 /var/www/html/index.html",
          "restorecon -Rv /var/www/html/index.html",
          "systemctl disable firewalld"
        ],
        "answer": 1,
        "explain": "ถูกต้อง! การใช้ mv ทำให้ไฟล์พก Context เดิม (admin_home_t) ติดมาด้วย คำสั่ง restorecon -Rv จะคืนค่า Context ให้ตรงกับโฟลเดอร์ /var/www/html (httpd_sys_content_t)"
      }
    ],
    "reference": "\n<div class=\"section-card\">\n<h3>6.1 ชุดคำสั่งแก้ไขปัญหา SELinux Context และ Booleans</h3>\n\n</div>\n",
    "diagram": "assets/diagrams/2-6.svg",
    "diagramTitle": "กระบวนการตรวจสอบสิทธิ์ของ SELinux และการแก้ปัญหา Context / Booleans",
    "tag": ""
  },
  {
    "id": "2-7",
    "part": "PART 2: RH134",
    "title": "7. Basic Storage (GPT, mkfs, fstab, Swap)",
    "time": "03:00:39",
    "yt": "https://www.youtube.com/watch?v=ylFIwclHjH8&t=10839s",
    "body": "<div class=\"callout danger\"><strong>Storage safety:</strong> ทำบน VM สำหรับฝึกที่มี Snapshot เท่านั้น ตรวจ <code>lsblk -o NAME,SIZE,TYPE,FSTYPE,MOUNTPOINTS</code> และ <code>sudo wipefs -n DEVICE</code> (แทน DEVICE ด้วยดิสก์ที่ตรวจแล้ว) ก่อนคำสั่งแบ่ง/ฟอร์แมต ห้ามใช้กับ OS disk หรือข้อมูลจริง ตัวอย่างอุปกรณ์เป็นเพียงตัวอย่าง ห้ามคัดลอกโดยไม่ตรวจ</div>\n    <h3>แบ่งพาร์ติชัน GPT, ฟอร์แมต และสร้าง Swap ถาวร</h3>\n    <pre><code>gdisk /dev/nvme0n2            # หรือ parted /dev/nvme0n2\nudevadm settle\nmkfs.xfs /dev/nvme0n2p1\nmkswap /dev/nvme0n2p2\n# เพิ่ม UUID ลง /etc/fstab แล้วรันเสมอ:\nsystemctl daemon-reload &amp;&amp; mount -a &amp;&amp; swapon -a</code></pre>",
    "concept": "Partition แบ่งพื้นที่บน disk; mkfs สร้าง filesystem; fstab กำหนด mount ตอน boot; swap เป็นพื้นที่รองรับ memory",
    "practice": "ตรวจดิสก์ lab และ mount ที่มีอยู่เท่านั้น ก่อนฝึกสร้างบน snapshot แยก",
    "commands": "lsblk -o NAME,SIZE,TYPE,FSTYPE,MOUNTPOINTS\nfindmnt --verify\nswapon --show",
    "expected": "ระบุ disk ที่เพิ่มเพื่อฝึกได้แน่ชัด; ไม่มี fstab error",
    "questions": [
      {
        "q": "ก่อน mkfs ต้องตรวจอะไร?",
        "options": [
          "ชื่อดิสก์จริงและข้อมูลสำคัญ",
          "เวลาในเครื่อง",
          "สี Terminal"
        ],
        "answer": 0,
        "explain": "mkfs ทำลายโครงสร้างข้อมูลเดิม"
      },
      {
        "q": "ในระบบพาร์ติชันแบบ MBR หากคุณสร้าง Primary Partition ไปแล้ว 4 พาร์ติชัน และยังมีพื้นที่ว่างเหลือบนดิสก์อีก 10 GB คุณจะสร้างพาร์ติชันที่ 5 ได้หรือไม่?",
        "options": [
          "ได้ทันที โดยใช้คำสั่ง gdisk สร้าง Logical Partition",
          "ไม่ได้ เพราะ MBR จำกัดจำนวนพาร์ติชันหลัก (Primary + Extended) รวมกันสูงสุดเพียง 4 พาร์ติชันเท่านั้น",
          "ได้ โดยใช้คำสั่ง partprobe ขยายขีดจำกัดเป็น 16 พาร์ติชัน"
        ],
        "answer": 1,
        "explain": "ถูกต้อง! MBR จำกัดสูงสุด 4 พาร์ติชันหลัก หากต้องการมากกว่า 4 พาร์ติชัน ต้องลบพาร์ติชันที่ 4 ออกแล้วสร้างเป็น Extended Partition ก่อนจึงจะสร้าง Logical Partitions ข้างในได้"
      }
    ],
    "reference": "\n<div class=\"section-card\">\n<h3>7.1 ตัวอย่างการตั้งค่า <code>/etc/fstab</code> สำหรับ XFS และ Swap</h3>\n\n</div>\n",
    "diagram": "assets/diagrams/2-7.svg",
    "diagramTitle": "เปรียบเทียบโครงสร้างพาร์ติชัน MBR vs GPT และขั้นตอนการ Mount ถาวร",
    "tag": ""
  },
  {
    "id": "2-8",
    "part": "PART 2: RH134",
    "title": "8. Storage Stack — LVM (+ Stratis)",
    "time": "03:51:00",
    "yt": "https://www.youtube.com/watch?v=ylFIwclHjH8&t=13860s",
    "body": "<div class=\"callout danger\"><strong>Storage safety:</strong> ทำบน VM สำหรับฝึกที่มี Snapshot เท่านั้น ตรวจ <code>lsblk -o NAME,SIZE,TYPE,FSTYPE,MOUNTPOINTS</code> และ <code>sudo wipefs -n DEVICE</code> (แทน DEVICE ด้วยดิสก์ที่ตรวจแล้ว) ก่อนคำสั่งแบ่ง/ฟอร์แมต ห้ามใช้กับ OS disk หรือข้อมูลจริง ตัวอย่างอุปกรณ์เป็นเพียงตัวอย่าง ห้ามคัดลอกโดยไม่ตรวจ</div>\n    <h3>LVM เต็มระบบ + ขยายขนาดออนไลน์ด้วย -r</h3>\n    <pre><code>pvcreate /dev/nvme0n2p1\nvgcreate -s 16M vg_app /dev/nvme0n2p1    # กำหนด PE size 16M\nlvcreate -n lv_data -L 2G vg_app\nmkfs.xfs -L APP_DATA /dev/vg_app/lv_data\nlvextend -r -L +1G /dev/vg_app/lv_data   # -r ขยายทั้ง LV และ XFS/ext4 อัตโนมัติ!</code></pre>\n    <div class=\"callout warn\"><strong>Stratis [ความรู้เสริม / ไม่ออกสอบ EX200 v10]:</strong> ติดตั้ง <code>stratis-cli stratisd</code>, ใช้ <code>stratis pool create</code> และ <code>stratis filesystem create</code></div>",
    "concept": "PV คืออุปกรณ์ LVM; VG รวมพื้นที่; LV แบ่งพื้นที่จาก VG; filesystem อยู่บน LV",
    "practice": "ตรวจชั้น LVM ของ VM โดยไม่ปรับขนาดระบบ",
    "commands": "sudo pvs\nsudo vgs\nsudo lvs\nlsblk -f",
    "expected": "PV/VG/LV ตรงกับโครงสร้างจริงหรือไม่มีรายการถ้าไม่ใช้ LVM",
    "questions": [
      {
        "q": "VG free คือ?",
        "options": [
          "RAM ที่เหลือ",
          "พื้นที่ที่ยังไม่จัดให้ LV",
          "พื้นที่ว่างใน /home"
        ],
        "answer": 1,
        "explain": "VG free คือพื้นที่ยังไม่ถูกจัดสรร"
      },
      {
        "q": "คุณใช้คำสั่ง lvextend ขยายขนาด Logical Volume จาก 500 MB เป็น 1 GB สำเร็จแล้ว แต่เมื่อพิมพ์ df -h ยังเห็นขนาดพาร์ติชันเท่าเดิม (500 MB) ต้องรันคำสั่งใดเพิ่มเติม?",
        "options": [
          "partprobe /dev/vg_new/lv_new1",
          "xfs_growfs /mnt/lv_new1 (สั่งขยายขนาด XFS Filesystem บน Mount Point)",
          "vgextend --resize vg_new"
        ],
        "answer": 1,
        "explain": "ถูกต้อง! lvextend ขยายเฉพาะตัว Block Device ของ LV แต่ตัวระบบไฟล์ XFS ยังไม่ขยายตาม จนกว่าจะสั่ง xfs_growfs บน Mount Point"
      }
    ],
    "reference": "\n<div class=\"section-card\">\n<h3>8.1 ชุดคำสั่งสร้างและขยาย LVM ครบวงจร</h3>\n\n</div>\n",
    "diagram": "assets/diagrams/2-8.svg",
    "diagramTitle": "สถาปัตยกรรม LVM (PV → VG → LV) และการขยายพื้นที่ออนไลน์ (lvextend + xfs_growfs)",
    "tag": ""
  },
  {
    "id": "2-9",
    "part": "PART 2: RH134",
    "title": "9. NFS & autofs Indirect Wildcard Map",
    "time": "04:35:15",
    "yt": "https://www.youtube.com/watch?v=ylFIwclHjH8&t=16515s",
    "body": "\n    <h3>NFS Client &amp; autofs Wildcard (ฝึกตามวัตถุประสงค์)</h3>\n    <pre><code>dnf install -y autofs nfs-utils\ncat &lt;&lt; 'EOF' &gt; /etc/auto.master.d/rhome.autofs\n/rhome    /etc/auto.rhome\nEOF\ncat &lt;&lt; 'EOF' &gt; /etc/auto.rhome\n*    -rw,sync,fstype=nfs4    nfsserver:/shares/home/&amp;\nEOF\nsystemctl enable --now autofs\nls /rhome/student &amp;&amp; findmnt /rhome/student</code></pre>",
    "concept": "NFS ให้ client ใช้ filesystem ผ่านเครือข่าย; autofs mount เมื่อเข้าถึง path",
    "practice": "ตรวจว่า nfsserver resolve และ autofs พร้อม หากยังไม่พร้อมกลับ Lab Setup",
    "commands": "getent hosts nfsserver\nshowmount -e nfsserver\nsystemctl status autofs --no-pager",
    "expected": "เห็น export หาก server รองรับ showmount; NFSv4-only อาจไม่แสดง",
    "questions": [
      {
        "q": "autofs ทำงานเมื่อใด?",
        "options": [
          "เฉพาะ reboot",
          "เมื่อสร้าง user",
          "เมื่อเข้าถึง path ตาม map"
        ],
        "answer": 2,
        "explain": "autofs on-demand mount"
      }
    ],
    "reference": "\n<div class=\"section-card\">\n<h3>9.1 การตั้งค่า Direct Map ใน <code>autofs</code></h3>\n\n</div>\n",
    "tag": ""
  },
  {
    "id": "2-10",
    "part": "PART 2: RH134",
    "title": "10. Control Boot Targets",
    "time": "04:59:51",
    "yt": "https://www.youtube.com/watch?v=ylFIwclHjH8&t=17991s",
    "body": "\n    <h3>systemd Boot Targets</h3>\n    <pre><code>systemctl get-default\nsystemctl set-default multi-user.target\nsystemctl isolate graphical.target</code></pre>\n    <p>สำหรับการรีเซ็ตรหัสผ่าน <code>root</code> บน RHEL 10 (<code>init=/bin/bash</code>) ดูฉบับเต็มใน <strong>Part 3 บทเสริมที่ 3</strong></p>",
    "concept": "Boot target รวม unit ตามวัตถุประสงค์ เช่น multi-user และ graphical; default target ใช้ตอน boot",
    "practice": "ตรวจ target ปัจจุบันโดยไม่ isolate ผ่าน SSH",
    "commands": "systemctl get-default\nsystemctl list-units --type=target --state=active",
    "expected": "เห็น default target และ target ที่ active",
    "questions": [
      {
        "q": "คำสั่งใดดู default target?",
        "options": [
          "systemctl get-default",
          "systemctl start",
          "systemctl enable"
        ],
        "answer": 0,
        "explain": "get-default แสดง target ที่ตั้งเป็นค่าเริ่มต้น"
      }
    ],
    "tag": ""
  },
  {
    "id": "2-11",
    "part": "PART 2: RH134",
    "title": "11. Firewall & SELinux Port Labeling",
    "time": "05:14:00",
    "yt": "https://www.youtube.com/watch?v=ylFIwclHjH8&t=18840s",
    "body": "\n    <h3>เปิดพอร์ต Firewall + ติดป้าย SELinux Port</h3>\n    <pre><code>firewall-cmd --zone=public --add-port=8282/tcp --permanent\nfirewall-cmd --reload\nsemanage port -a -t http_port_t -p tcp 8282\nsystemctl restart httpd</code></pre>",
    "concept": "Firewall ควบคุม network traffic; SELinux ควบคุมสิ่งที่ process ทำได้ เช่น bind port และอ่านไฟล์",
    "practice": "ตรวจ firewall zone, listening socket และ SELinux mode ก่อนแก้การเข้าถึง",
    "commands": "sudo firewall-cmd --get-active-zones\nsudo firewall-cmd --list-all\nss -lnt\ngetenforce",
    "expected": "เห็น zone ที่ active และพอร์ตที่ listen; firewall ต้องเปิดใช้งาน",
    "questions": [
      {
        "q": "เปิด firewall แล้ว service ยังไม่ listen ควรทำอะไร?",
        "options": [
          "ปิด SELinux",
          "ตรวจ service และ log",
          "เพิ่ม RAM"
        ],
        "answer": 1,
        "explain": "ตรวจ service, bind และ policy แยกจาก firewall"
      }
    ],
    "reference": "\n<div class=\"section-card\">\n<h3>11.1 คำสั่งเปิดพอร์ตใหม่ให้ Apache Web Server (<code>httpd</code>) ครบทั้ง 2 ด่าน</h3>\n\n</div>\n",
    "tag": ""
  },
  {
    "id": "2-12",
    "part": "PART 2: RH134",
    "title": "12. Kickstart Unattended Install",
    "time": "05:31:44",
    "yt": "https://www.youtube.com/watch?v=ylFIwclHjH8&t=19904s",
    "tag": "bonus",
    "body": "\n    <div class=\"callout warn\"><strong>[ความรู้เสริม / ไม่ออกสอบ EX200 v10]</strong> เนื้อหานี้มีประโยชน์สำหรับการติดตั้งเซิร์ฟเวอร์จำนวนมากในงานจริง แต่ไม่ได้อยู่ในขอบเขตข้อสอบ EX200 v10</div>\n    <ul>\n      <li>ตรวจสอบไฟล์ <code>ks.cfg</code> ด้วย <code>ksvalidator ks.cfg</code> (แพ็กเกจ <code>pykickstart</code>)</li>\n      <li>เรียกใช้ตอนบูตติดตั้งด้วยพารามิเตอร์ <code>inst.ks=http://&lt;IP&gt;/ks.cfg</code></li>\n    </ul>",
    "concept": "Kickstart คือไฟล์คำตอบสำหรับตัวติดตั้ง ใช้เพื่อทำ installation ซ้ำได้; ไม่ใช่สคริปต์รันบนระบบ production โดยตรง",
    "practice": "อ่านตัวอย่าง Kickstart ที่มีอยู่ ถ้าไม่มีให้ศึกษาคู่มือก่อนสร้าง",
    "commands": "sudo ls -l /root/anaconda-ks.cfg\nrpm -q pykickstart",
    "expected": "อาจพบไฟล์ generated หรือ package not installed",
    "questions": [
      {
        "q": "Kickstart ใช้ทำอะไร?",
        "options": [
          "ตั้ง permission",
          "อ่าน log",
          "ติดตั้ง OS แบบอัตโนมัติ"
        ],
        "answer": 2,
        "explain": "Kickstart ระบุ installation choices"
      }
    ]
  },
  {
    "id": "2-13",
    "part": "PART 2: RH134",
    "title": "13. Containers (Podman & Quadlets)",
    "time": "05:55:40",
    "yt": "https://www.youtube.com/watch?v=ylFIwclHjH8&t=21340s",
    "tag": "bonus",
    "body": "\n    <div class=\"callout warn\"><strong>[ความรู้เสริม / ไม่ออกสอบ EX200 v10]</strong> ข้อสอบ EX200 เวอร์ชัน RHEL 10 <strong>ได้ตัดหัวข้อ Containers ออกไปแล้วทั้งหมด</strong></div>\n    <ul>\n      <li>คำสั่งพื้นฐาน: <code>podman pull</code>, <code>podman run -d -p 8080:8080 -v /src:/dest:Z &lt;img&gt;</code>, <code>podman ps</code></li>\n      <li><strong>อัปเดต RHEL 10:</strong> ใช้ <strong>Podman Quadlets</strong> (ไฟล์ <code>~/.config/containers/systemd/*.container</code>) แทน <code>podman generate systemd</code> ร่วมกับ <code>loginctl enable-linger &lt;user&gt;</code></li>\n    </ul>",
    "concept": "Container ใช้ kernel ของ host; image เป็นแม่แบบ; Quadlet สร้าง systemd unit จากคำอธิบาย container",
    "practice": "ตรวจ Podman ถ้าติดตั้งแล้ว โดยไม่ pull image",
    "commands": "podman --version\npodman images\npodman ps -a",
    "expected": "แสดง version และรายการหรือ command not found",
    "questions": [
      {
        "q": "Container image คืออะไร?",
        "options": [
          "แม่แบบสำหรับ container",
          "VM kernel แยกทุกตัว",
          "ไฟร์วอลล์"
        ],
        "answer": 0,
        "explain": "image เป็น filesystem layers และ metadata"
      }
    ]
  },
  {
    "id": "3-1",
    "part": "PART 3: RHEL 10 EX200",
    "title": "เสริม 1: Flatpak Application Management",
    "time": "EX200 v10",
    "tag": "new",
    "body": "\n    <h3>การจัดการแอปพลิเคชันด้วย Flatpak (หัวข้อใหม่ RHEL 10)</h3>\n    <pre><code>dnf install -y flatpak\nflatpak remotes\nflatpak remote-add --if-not-exists flathub https://dl.flathub.org/repo/flathub.flatpakrepo\nflatpak search &lt;app_name&gt;\nflatpak install flathub &lt;app_id&gt; -y\nflatpak list\nflatpak update -y\nflatpak uninstall &lt;app_id&gt; -y</code></pre>",
    "concept": "Flatpak ติดตั้งแอปใน sandbox; remote คือแหล่งแพ็กเกจ แยก scope user/system",
    "practice": "ตรวจ flatpak และ remote ที่มีอยู่ก่อนเพิ่ม repo ตามโจทย์",
    "commands": "flatpak --version\nflatpak remotes --show-details\nflatpak list",
    "expected": "เห็น remotes/apps หรือ command not found",
    "questions": [
      {
        "q": "Flatpak remote คือ?",
        "options": [
          "user account",
          "แหล่งแอป",
          "disk partition"
        ],
        "answer": 1,
        "explain": "remote คือ repository ของ Flatpak"
      }
    ]
  },
  {
    "id": "3-2",
    "part": "PART 3: RHEL 10 EX200",
    "title": "เสริม 2: Systemd Timers (.service & .timer)",
    "time": "EX200 v10",
    "tag": "new",
    "body": "\n    <h3>สร้างงานตั้งเวลาด้วย Systemd Timers</h3>\n    <pre><code># /etc/systemd/system/syscheck.service\n[Unit]\nDescription=Run System Health Check\n[Service]\nType=oneshot\nExecStart=/usr/local/bin/sys_check.sh\n\n# /etc/systemd/system/syscheck.timer\n[Unit]\nDescription=Run syscheck every 15 minutes\n[Timer]\nOnBootSec=2min\nOnUnitActiveSec=15min\n\n# Persistent=true ใช้กับ OnCalendar timers\n[Install]\nWantedBy=timers.target</code></pre>\n    <pre><code>systemctl daemon-reload\nsystemctl enable --now syscheck.timer\nsystemctl list-timers --all</code></pre>",
    "concept": "Timer unit กำหนดเวลา ส่วน service unit กำหนดคำสั่ง; Persistent มีผลกับ calendar timers ที่พลาดระหว่างปิดเครื่อง",
    "practice": "ตรวจ timers ที่มีอยู่และอ่าน unit definition",
    "commands": "systemctl list-timers --all\nsystemctl cat logrotate.timer",
    "expected": "เห็น next/last และ unit definition หากมี logrotate",
    "questions": [
      {
        "q": "unit ใดระบุ ExecStart?",
        "options": [
          "timer",
          "target",
          "service"
        ],
        "answer": 2,
        "explain": "service กำหนดโปรแกรมที่รัน"
      }
    ]
  },
  {
    "id": "3-3",
    "part": "PART 3: RHEL 10 EX200",
    "title": "เสริม 3: RHEL 10 Root Reset (init=/bin/bash) & grubby",
    "time": "EX200 Mandatory",
    "tag": "new",
    "body": "<div class=\"callout warn\">Boot recovery: ต้องใช้ VMware Console ของ VM ที่ได้รับอนุญาต ไม่ใช่ SSH; Snapshot ก่อนทดลอง ตรวจวิธีที่ตรงกับรุ่นจริงจากเอกสาร Red Hat</div>\n    <div class=\"callout danger\"><strong>⚠️ จุดเปลี่ยนสำคัญมากบน RHEL 10:</strong> วิธี <code>rd.break</code> + <code>chroot /sysroot</code> ของ RHEL 8/9 เป็นวิธีที่ต้องตรวจสอบตามรุ่นจริง; V3 เสนอวิธี <code>init=/bin/bash</code> ด้านล่างนี้แทน</div>\n    <h3>ขั้นตอนรีเซ็ตรหัสผ่าน root บน RHEL 10</h3>\n    <ol>\n      <li>รีบูตเครื่อง → กด <code>e</code> ที่หน้าเมนู GRUB2</li>\n      <li>เลื่อนไปบรรทัด <code>linux</code> → ลบ <code>rhgb quiet</code> (ถ้ามี) → เติม <code>init=/bin/bash</code> ท้ายบรรทัด</li>\n      <li>กด <code>Ctrl + x</code> เพื่อเข้า Root Bash Shell</li>\n      <li>พิมพ์ 4 คำสั่งนี้ตามลำดับ:</li>\n    </ol>\n    <pre><code>mount -o remount,rw /\npasswd root\ntouch /.autorelabel\nexec /sbin/init</code></pre>\n    <h3>ปรับ Kernel Arguments ถาวรด้วย grubby</h3>\n    <pre><code>grubby --info=ALL\ngrubby --update-kernel=ALL --args=\"net.ifnames=0\"\ngrubby --update-kernel=ALL --remove-args=\"quiet\"</code></pre>",
    "concept": "Boot recovery ต้องใช้ VMware console ไม่ใช่ SSH; ทดลองเฉพาะ VM ของตนและ snapshot ก่อนทำ",
    "practice": "ตรวจ kernel arguments โดยไม่แก้ไข boot loader",
    "commands": "cat /proc/cmdline\nsudo grubby --info=ALL",
    "expected": "แสดง kernel parameters และ boot entries",
    "questions": [
      {
        "q": "ควรเข้าทางไหนเพื่อแก้ GRUB?",
        "options": [
          "VM console",
          "SSH ที่ตัดตอน reboot",
          "Web browser"
        ],
        "answer": 0,
        "explain": "ต้องเข้าถึงหน้าจอ boot โดยตรง"
      }
    ]
  },
  {
    "id": "3-4",
    "part": "PART 3: RHEL 10 EX200",
    "title": "เสริม 4: IPv6 Networking & Persistent Journal",
    "time": "EX200 v10",
    "body": "\n    <h3>ตั้งค่า IPv6 ถาวรผ่าน nmcli</h3>\n    <pre><code>nmcli connection modify static ipv6.addresses \"2001:db8:1::50/64\" \\\n  ipv6.gateway \"2001:db8:1::1\" ipv6.dns \"2001:4860:4860::8888\" ipv6.method manual\nnmcli connection up static\nip -6 addr show &amp;&amp; ip -6 route show</code></pre>\n    <h3>เปิด Persistent Systemd Journal</h3>\n    <pre><code>mkdir -p /var/log/journal\nsystemd-tmpfiles --create --prefix /var/log/journal\nsystemctl restart systemd-journald\njournalctl --list-boots</code></pre>",
    "concept": "IPv6 ใช้ address 128 บิต; journal แบบ persistent เก็บ log ข้าม reboot; ตรวจทั้ง network profile และ journal",
    "practice": "ตรวจ IPv6 และ boot history จาก console",
    "commands": "ip -6 addr show\nip -6 route show\njournalctl --list-boots",
    "expected": "เห็น address/route ที่มี และ boot history ตามการเก็บ log",
    "questions": [
      {
        "q": "ที่เก็บ persistent journal โดยทั่วไปคือ?",
        "options": [
          "/tmp",
          "/var/log/journal",
          "/home"
        ],
        "answer": 1,
        "explain": "/var/log/journal ใช้ persistent storage"
      }
    ],
    "tag": ""
  },
  {
    "id": "3-5",
    "part": "PART 3: RHEL 10 EX200",
    "title": "เสริม 5: ext4 / vfat / xfs, UUID & LVM Cleanup",
    "time": "EX200 v10",
    "body": "<div class=\"callout danger\"><strong>Storage safety:</strong> ทำบน VM สำหรับฝึกที่มี Snapshot เท่านั้น ตรวจ <code>lsblk -o NAME,SIZE,TYPE,FSTYPE,MOUNTPOINTS</code> และ <code>sudo wipefs -n DEVICE</code> (แทน DEVICE ด้วยดิสก์ที่ตรวจแล้ว) ก่อนคำสั่งแบ่ง/ฟอร์แมต ห้ามใช้กับ OS disk หรือข้อมูลจริง ตัวอย่างอุปกรณ์เป็นเพียงตัวอย่าง ห้ามคัดลอกโดยไม่ตรวจ</div>\n    <h3>ระบบไฟล์หลายชนิด &amp; การลบ LVM อย่างถูกวิธี</h3>\n    <ul>\n      <li><code>mkfs.xfs -L DATA_XFS /dev/sdb1</code> (ขยายได้อย่างเดียว หดไม่ได้)</li>\n      <li><code>mkfs.ext4 -L DATA_EXT4 /dev/sdb2</code> (ขยายและหดได้ด้วย <code>resize2fs</code>)</li>\n      <li><code>mkfs.vfat -n USB_VFAT /dev/sdb3</code></li>\n    </ul>\n    <pre><code># ลบ LVM เรียงจากบนลงล่าง (อย่าลืมเอาออกจาก /etc/fstab ก่อน!)\numount /mnt/lv_new1\nlvremove /dev/vg_new/lv_new1\nvgremove vg_new\npvremove /dev/sdb3</code></pre>",
    "concept": "XFS ขยายได้แต่ไม่รองรับ shrink; ext4 ย่อแบบ offline ได้; VFAT มีข้อจำกัดต่างจาก Unix filesystem; UUID ใช้ระบุ filesystem",
    "practice": "อ่าน UUID และ filesystem โดยไม่ฟอร์แมต",
    "commands": "lsblk -f\nsudo blkid\nfindmnt --verify",
    "expected": "เห็น UUID/TYPE ของ filesystem ที่มี",
    "questions": [
      {
        "q": "filesystem ใดไม่รองรับ shrink?",
        "options": [
          "ext4",
          "VFAT ทุกกรณี",
          "XFS"
        ],
        "answer": 2,
        "explain": "XFS ไม่รองรับ shrink"
      }
    ],
    "tag": ""
  },
  {
    "id": "3-6",
    "part": "PART 3: RHEL 10 EX200",
    "title": "เสริม 6: Bash Positional Parameters ($1, $@, $#)",
    "time": "EX200 v10",
    "body": "\n    <h3>ตัวอย่างสคริปต์รับอาร์กิวเมนต์</h3>\n    <pre><code>#!/bin/bash\nif [ $# -eq 0 ]; then\n  echo \"Usage: $0 &lt;user1&gt; [user2 ...]\"\n  exit 1\nfi\nfor user in \"$@\"; do\n  if ! id \"$user\" &amp;&gt;/dev/null; then\n    useradd \"$user\" &amp;&amp; echo \"Created: $user\"\n  fi\ndone</code></pre>",
    "concept": "$0 ชื่อ script, $1 argument แรก, $# จำนวน argument, \"$@\" เก็บแต่ละ argument แยกกัน",
    "practice": "สร้าง script ที่พิมพ์ argument แบบรักษาช่องว่าง",
    "commands": "mkdir -p ~/academy-script\ncd ~/academy-script\nprintf '#!/bin/bash\\nprintf \"%%s\\\\n\" \"$@\"\\n' > args.sh\nbash args.sh \"two words\" hello",
    "expected": "two words และ hello แสดงคนละบรรทัด",
    "questions": [
      {
        "q": "ตัวแปรใดแทนจำนวน argument?",
        "options": [
          "$#",
          "$1",
          "$0"
        ],
        "answer": 0,
        "explain": "$# เป็นจำนวน positional arguments"
      }
    ],
    "tag": ""
  },
  {
    "id": "3-7",
    "part": "PART 3: RHEL 10 EX200",
    "title": "เสริม 7: Full 6 Mock Exam Labs + เฉลยทีละคำสั่ง",
    "time": "Mock Exam",
    "tag": "new",
    "body": "<div class=\"callout warn\">Boot recovery: ต้องใช้ VMware Console ของ VM ที่ได้รับอนุญาต ไม่ใช่ SSH; Snapshot ก่อนทดลอง ตรวจวิธีที่ตรงกับรุ่นจริงจากเอกสาร Red Hat</div><div class=\"callout danger\"><strong>Storage safety:</strong> ทำบน VM สำหรับฝึกที่มี Snapshot เท่านั้น ตรวจ <code>lsblk -o NAME,SIZE,TYPE,FSTYPE,MOUNTPOINTS</code> และ <code>sudo wipefs -n DEVICE</code> (แทน DEVICE ด้วยดิสก์ที่ตรวจแล้ว) ก่อนคำสั่งแบ่ง/ฟอร์แมต ห้ามใช้กับ OS disk หรือข้อมูลจริง ตัวอย่างอุปกรณ์เป็นเพียงตัวอย่าง ห้ามคัดลอกโดยไม่ตรวจ</div>\n    <div class=\"callout info\"><strong>กฎเหล็ก:</strong> ทำแต่ละ Lab บน VM RHEL 10 ให้เสร็จ → <strong>สั่ง <code>reboot</code></strong> → ตรวจผลตาม checklist และสคริปต์ในส่วน Practice (ยังไม่ใช่ตัวตรวจทางการ)</div>\n\n    <h3>Lab 1: GPT, Swap, LVM (PE 16M), XFS UUID &amp; Online Extend (20 นาที)</h3>\n    <p>แบ่ง GPT บน <code>/dev/nvme0n2</code>: p1 = 4GB (LVM), p2 = 1GB (Swap ถาวร) → สร้าง <code>vg_app</code> (PE 16M) + <code>lv_data</code> 2GB → XFS Label <code>APP_DATA</code> → Mount ถาวรที่ <code>/appdata</code> ด้วย UUID → ขยายเพิ่มอีก 1GB ออนไลน์</p>\n    <details><summary>▶ กดดูเฉลยทีละคำสั่ง (Lab 1)</summary>\n    <pre><code>lsblk -o NAME,SIZE,TYPE,FSTYPE,MOUNTPOINTS\n# STOP: ยืนยันชื่อดิสก์จริงและ Snapshot ก่อนดำเนินการ\nparted -s /dev/nvme0n2 mklabel gpt\nparted -s /dev/nvme0n2 mkpart primary 1MiB 4097MiB &amp;&amp; parted -s /dev/nvme0n2 set 1 lvm on\nparted -s /dev/nvme0n2 mkpart primary linux-swap 4097MiB 5121MiB\nudevadm settle\nmkswap /dev/nvme0n2p2\necho \"UUID=$(blkid -s UUID -o value /dev/nvme0n2p2) none swap defaults 0 0\" &gt;&gt; /etc/fstab\npvcreate /dev/nvme0n2p1 &amp;&amp; vgcreate -s 16M vg_app /dev/nvme0n2p1\nlvcreate -n lv_data -L 2G vg_app &amp;&amp; mkfs.xfs -L APP_DATA /dev/vg_app/lv_data\nmkdir -p /appdata\necho \"UUID=$(blkid -s UUID -o value /dev/vg_app/lv_data) /appdata xfs defaults 0 0\" &gt;&gt; /etc/fstab\nsystemctl daemon-reload &amp;&amp; swapon -a &amp;&amp; mount -a\nlvextend -r -L +1G /dev/vg_app/lv_data</code></pre></details>\n\n    <h3>Lab 2: SELinux Custom Web Port (8282) &amp; /webroot (15 นาที)</h3>\n    <p>ตั้งค่า <code>httpd</code> ฟังพอร์ต 8282 อ่านจาก <code>/webroot</code> พร้อม SELinux Enforcing + Firewall ถาวร</p>\n    <details><summary>▶ กดดูเฉลยทีละคำสั่ง (Lab 2)</summary>\n    <pre><code>dnf install -y httpd policycoreutils-python-utils\nmkdir -p /webroot &amp;&amp; echo \"RHCSA RHEL 10 OK\" &gt; /webroot/index.html\ncat &lt;&lt; 'EOF' &gt; /etc/httpd/conf.d/custom_8282.conf\nListen 8282\n&lt;VirtualHost *:8282&gt;\n  DocumentRoot \"/webroot\"\n  &lt;Directory \"/webroot\"&gt;\n    Require all granted\n  &lt;/Directory&gt;\n&lt;/VirtualHost&gt;\nEOF\nsemanage fcontext -a -t httpd_sys_content_t '/webroot(/.*)?'\nrestorecon -Rv /webroot\nsemanage port -a -t http_port_t -p tcp 8282\nfirewall-cmd --add-port=8282/tcp --permanent &amp;&amp; firewall-cmd --reload\nsystemctl enable --now httpd</code></pre></details>\n\n    <h3>Lab 3: Users, /etc/login.defs, SGID+Sticky (3770) &amp; find -exec (20 นาที)</h3>\n    <p>ตั้ง <code>PASS_MAX_DAYS 90</code> → สร้างกลุ่ม <code>devops</code> (GID 4000), user <code>alice</code>, <code>bob</code>, <code>svc_bot</code> (nologin) → โฟลเดอร์ <code>/shared/devops</code> สิทธิ์ 3770 → ค้นหาไฟล์ของ <code>alice</code> คัดลอกไป <code>/root/alice_files</code></p>\n    <details><summary>▶ กดดูเฉลยทีละคำสั่ง (Lab 3)</summary>\n    <pre><code>sed -i 's/^PASS_MAX_DAYS.*/PASS_MAX_DAYS\\t90/' /etc/login.defs\ngroupadd -g 4000 devops\nuseradd -G devops alice &amp;&amp; useradd -G devops bob &amp;&amp; useradd -s /sbin/nologin svc_bot\nmkdir -p /shared/devops &amp;&amp; chown root:devops /shared/devops &amp;&amp; chmod 3770 /shared/devops\nmkdir -p /root/alice_files\nfind / -user alice -type f -exec cp -a {} /root/alice_files/ \\; 2&gt;/dev/null</code></pre></details>\n\n    <h3>Lab 4: autofs Indirect Wildcard &amp; chrony NTP (15 นาที)</h3>\n    <p>ตั้ง <code>autofs</code> ให้ <code>/rhome/*</code> เชื่อม NFS <code>nfsserver:/shares/home/&amp;</code> และตั้ง Timezone <code>Asia/Bangkok</code> + NTP</p>\n    <details><summary>▶ กดดูเฉลยทีละคำสั่ง (Lab 4)</summary>\n    <pre><code>dnf install -y autofs nfs-utils\necho \"/rhome /etc/auto.rhome\" &gt; /etc/auto.master.d/rhome.autofs\necho \"* -rw,sync,fstype=nfs4 nfsserver:/shares/home/&amp;\" &gt; /etc/auto.rhome\nsystemctl enable --now autofs\ntimedatectl set-timezone Asia/Bangkok &amp;&amp; timedatectl set-ntp true\nsystemctl enable --now chronyd</code></pre></details>\n\n    <h3>Lab 5: Flatpak, Bash Script &amp; Systemd Timers (20 นาที)</h3>\n    <p>เพิ่ม Flathub remote → เขียนสคริปต์ <code>/usr/local/bin/disk_alert.sh</code> รับ <code>$1</code> → ตั้ง Systemd Timer รันทุก 10 นาที</p>\n    <details><summary>▶ กดดูเฉลยทีละคำสั่ง (Lab 5)</summary>\n    <pre><code>dnf install -y flatpak\nflatpak remote-add --if-not-exists flathub https://dl.flathub.org/repo/flathub.flatpakrepo\ncat &lt;&lt; 'EOF' &gt; /usr/local/bin/disk_alert.sh\n#!/bin/bash\n[ -z \"$1\" ] &amp;&amp; exit 1\necho \"$(date '+%F %T') $1 $(df -h \"$1\" | awk 'NR==2{print $5}')\" &gt;&gt; /var/log/disk_alert.log\nEOF\nchmod +x /usr/local/bin/disk_alert.sh\ncat &lt;&lt; 'EOF' &gt; /etc/systemd/system/disk-alert.service\n[Unit]\nDescription=Disk Alert\n[Service]\nType=oneshot\nExecStart=/usr/local/bin/disk_alert.sh /\nEOF\ncat &lt;&lt; 'EOF' &gt; /etc/systemd/system/disk-alert.timer\n[Unit]\nDescription=Run disk-alert every 10m\n[Timer]\nOnBootSec=1min\nOnUnitActiveSec=10min\n\n# Persistent=true ใช้กับ OnCalendar timers\n[Install]\nWantedBy=timers.target\nEOF\nsystemctl daemon-reload &amp;&amp; systemctl enable --now disk-alert.timer</code></pre></details>\n\n    <h3>Lab 6: RHEL 10 Boot Reset (init=/bin/bash), Hostname, Journal &amp; tuned (15 นาที)</h3>\n    <details><summary>▶ กดดูเฉลยทีละคำสั่ง (Lab 6)</summary>\n    <pre><code># 1) GRUB2 -&gt; กด e -&gt; เติม init=/bin/bash ท้ายบรรทัด linux -&gt; Ctrl+x -&gt; รัน:\n# mount -o remount,rw / &amp;&amp; passwd root &amp;&amp; touch /.autorelabel &amp;&amp; exec /sbin/init\n\n# 2) หลังล็อกอินด้วยรหัสผ่านใหม่:\nhostnamectl set-hostname node1.lab.local\nmkdir -p /var/log/journal &amp;&amp; systemd-tmpfiles --create --prefix /var/log/journal\nsystemctl restart systemd-journald\ndnf install -y tuned &amp;&amp; systemctl enable --now tuned\ntuned-adm profile \"$(tuned-adm recommend)\"</code></pre></details>",
    "concept": "โจทย์จำลองต้องทำบน VM ที่ reset ได้; ให้ผลจากคำสั่งตรวจจริงสำคัญกว่าการดูเฉลย",
    "practice": "เลือกหนึ่ง scenario ในหน้า Learn; ทำโดยปิดเฉลย จากนั้น reboot และตรวจสภาวะจริง",
    "commands": "lsblk -f\nfindmnt\nsystemctl --failed\ngetenforce",
    "expected": "ผลตรวจต้องสอดคล้องโจทย์ ไม่ใช่แค่ไม่มี error",
    "questions": [
      {
        "q": "หลังทำโจทย์เสร็จควรตรวจอะไร?",
        "options": [
          "แค่กดจบ",
          "ผลจริงและความคงอยู่หลัง reboot",
          "คะแนน quiz เท่านั้น"
        ],
        "answer": 1,
        "explain": "persistent configuration ต้องตรวจหลัง reboot"
      }
    ]
  }
];
