(function () {
  'use strict';
  window.NetEng = window.NetEng || {};

  window.NetEng.CcnaData = {
    examMeta: {
      code: '200-301 (CCNA v1.1)',
      duration: '120 phút • ~100–120 câu hỏi & Lab thực hành',
      passingScore: 'Thang 300–1000 (Ngưỡng đạt ~825 điểm)',
      domains: [
        { id: 'd1', name: '1.0 Network Fundamentals', weight: '20%', vi: 'Nền tảng mạng, OSI/TCP-IP, thiết bị & IPv4/IPv6' },
        { id: 'd2', name: '2.0 Network Access', weight: '20%', vi: 'VLAN, Trunk 802.1Q, STP/RSTP, EtherChannel & Wireless' },
        { id: 'd3', name: '3.0 IP Connectivity', weight: '25%', vi: 'Routing Table, Static Route & OSPFv2 Single-Area' },
        { id: 'd4', name: '4.0 IP Services', weight: '10%', vi: 'NAT/PAT, DHCP, DNS, NTP, SNMP, Syslog & QoS' },
        { id: 'd5', name: '5.0 Security Fundamentals', weight: '15%', vi: 'ACL, Port Security, DHCP Snooping, AAA & VPN' },
        { id: 'd6', name: '6.0 Automation & Programmability', weight: '10%', vi: 'SDN, REST API, JSON, Ansible/Terraform & AI Ops' }
      ]
    },

    lessons: [
      {
        id: 'ccna-01',
        order: 1,
        domainId: 'd1',
        domainLabel: 'Domain 1: Network Fundamentals (20%)',
        title: 'Nhập môn CCNA: Mạng máy tính & Mô hình OSI / TCP-IP',
        creator: 'NetworkChuck',
        videoTitle: 'FREE CCNA // What is a Network? // Day 0',
        youtubeId: 'S7MNX_UD7vY',
        durationHint: '~14 phút',
        summary: 'Tổng quan lộ trình chứng chỉ Cisco CCNA 200-301, lý do kỹ sư mạng là xương sống của hạ tầng Cloud/AI hiện đại và cách phân tích luồng dữ liệu theo mô hình phân tầng.',
        theoryBlocks: [
          {
            heading: '1. Chuẩn bị tư duy học CCNA 200-301 hiệu quả',
            bullets: [
              'CCNA 200-301 kiểm tra cả lý thuyết giao thức lẫn thao tác cấu hình/debug trực tiếp trên Cisco IOS (Lab simulation).',
              'Mọi gói tin khi truyền trên mạng đều đi qua quá trình Đóng gói (Encapsulation) từ Application → Segment (TCP/UDP) → Packet (IP) → Frame (Ethernet) → Bit (Cáp/Sóng).'
            ]
          },
          {
            heading: '2. Đối chiếu nhanh 7 tầng OSI & 4 tầng TCP/IP',
            bullets: [
              'Layer 1 (Physical): Cáp UTP Cat5e/6, cáp quang SMF/MMF, Repeater, Hub — làm việc với Bit/tín hiệu.',
              'Layer 2 (Data Link): Switch Ethernet, địa chỉ MAC (48-bit), Frame FCS — chuyển mạch trong LAN.',
              'Layer 3 (Network): Router, địa chỉ IP (IPv4/IPv6), Packet — chọn đường đi tối ưu giữa các mạng.',
              'Layer 4 (Transport): TCP (tin cậy, 3-Way Handshake) & UDP (tốc độ cao, DNS/VoIP).'
            ]
          }
        ],
        cliCommands: [],
        examTips: [
          'Nhớ đơn vị dữ liệu (PDU) từng tầng hay ra thi CCNA: Layer 4 = Segment/Datagram, Layer 3 = Packet, Layer 2 = Frame, Layer 1 = Bits.',
          'Mô hình TCP/IP thực tế gồm 4 (hoặc 5) tầng; tầng Network trong OSI tương ứng tầng Internet trong TCP/IP.'
        ],
        exercises: [
          {
            prompt: 'Bài tập 1: Sắp xếp thứ tự Đóng gói (Encapsulation) đúng từ lúc trình duyệt gửi HTTP GET cho tới khi phát xung điện lên dây cáp mạng, ghi rõ tên PDU ở mỗi bước.',
            solution: '1) Application Data (HTTP GET) → 2) TCP Segment (gắn Port nguồn/đích, ví dụ đích 80/443) → 3) IP Packet (gắn IP nguồn/đích) → 4) Ethernet Frame (gắn MAC Header + Trailer FCS) → 5) Bits (tín hiệu điện/quang trên cáp Layer 1).'
          },
          {
            prompt: 'Bài tập 2: Một gói tin đi từ Laptop (192.168.1.10) qua 2 Router (R1, R2) tới Web Server (8.8.8.8). Khi qua R1, địa chỉ IP nguồn/đích có đổi không? Địa chỉ MAC nguồn/đích có đổi không?',
            solution: 'IP nguồn/đích KHÔNG đổi trên toàn hành trình (trừ khi có NAT). Ngược lại, MAC nguồn/đích THAY ĐỔI ở từng chặng (hop-by-hop) mỗi khi đi qua Router để chuyển Frame sang mạng kế tiếp.'
          }
        ],
        quiz: [
          {
            q: 'Đơn vị dữ liệu (PDU) ở Layer 2 (Data Link) trong mô hình OSI được gọi là gì?',
            options: ['Segment', 'Packet', 'Frame', 'Datagram'],
            answer: 2,
            explanation: 'Layer 2 đóng gói Packet nhận từ Layer 3 thành Frame (thêm Header MAC và Trailer FCS).'
          },
          {
            q: 'Thiết bị nào sau đây hoạt động chính tại Layer 3 và định tuyến dựa trên IP?',
            options: ['Hub', 'Switch Layer 2', 'Router', 'Access Point thuần'],
            answer: 2,
            explanation: 'Router đọc IP đích trong Layer 3 Packet để tra bảng định tuyến (Routing Table).'
          },
          {
            q: 'Giao thức nào ở Layer 4 đảm bảo thứ tự gói tin và truyền lại khi mất gói?',
            options: ['UDP', 'TCP', 'ICMP', 'ARP'],
            answer: 1,
            explanation: 'TCP (Transmission Control Protocol) có đánh số Sequence, ACK xác nhận và cơ chế truyền lại.'
          }
        ]
      },
      {
        id: 'ccna-02',
        order: 2,
        domainId: 'd1',
        domainLabel: 'Domain 1: Network Fundamentals (20%)',
        title: 'Thiết bị mạng cốt lõi: Router, Switch, Firewall & Server',
        creator: "Jeremy's IT Lab",
        videoTitle: 'Free CCNA | Network Devices | Day 1 | CCNA 200-301 Complete Course',
        youtubeId: 'H8W9oMNSuwo',
        durationHint: '~34 phút',
        summary: 'Phân biệt vai trò thực tế của Router, Switch, Next-Gen Firewall (NGFW) và Endpoints trong hệ thống mạng doanh nghiệp từ góc nhìn bài giảng số 1 nổi tiếng của Jeremy\'s IT Lab.',
        theoryBlocks: [
          {
            heading: '1. Phân biệt Switch và Router',
            bullets: [
              'Switch có mật độ cổng RJ45/SFP lớn (24–48 cổng), dùng để kết nối các thiết bị đầu cuối (PC, IP Phone, AP) trong cùng một mạng LAN (Layer 2).',
              'Router có ít cổng hơn nhưng hỗ trợ nhiều loại kết nối WAN, thực hiện liên kết các mạng LAN khác nhau và định tuyến ra Internet (Layer 3).'
            ]
          },
          {
            heading: '2. Next-Generation Firewall (NGFW) & SOHO',
            bullets: [
              'Firewall giám sát và lọc lưu lượng vào/ra dựa trên quy tắc bảo mật (Stateful Inspection, Application Visibility, IPS).',
              'Router Wi-Fi tại nhà (SOHO) thực chất là thiết bị gộp 4 chức năng: Router + Switch 4 port + Wireless AP + Firewall NAT cơ bản.'
            ]
          }
        ],
        cliCommands: [
          { cmd: 'show version', desc: 'Kiểm tra model thiết bị, phiên bản Cisco IOS và uptime' },
          { cmd: 'show ip interface brief', desc: 'Xem nhanh danh sách cổng, IP và trạng thái Up/Up' }
        ],
        examTips: [
          'Đề thi CCNA thường dùng ký hiệu chuẩn Cisco: hình hộp vuông nhiều mũi tên 2 chiều là Switch, hình trụ tròn có 4 mũi tên vào/ra tâm là Router.',
          'Host-based Firewall chạy dưới dạng phần mềm trên Windows/Linux endpoint; Network Firewall (Cisco ASA/FTD) là thiết bị chuyên dụng đặt ở biên mạng.'
        ],
        exercises: [
          {
            prompt: 'Bài tập 1: Một văn phòng 3 tầng, mỗi tầng có 30 máy tính cần truy cập chung Server nội bộ và ra Internet qua đường truyền cáp quang FTTH. Hãy thiết kế tối thiểu cần những loại thiết bị nào và lý giải?',
            solution: 'Mỗi tầng đặt ít nhất 1 Switch 48-port (hoặc Switch 24+24) để gom 30 máy; đặt 1 Firewall/Router biên làm Default Gateway, chạy NAT và lọc truy cập Internet; dùng Access Point mỗi tầng nếu có laptop/điện thoại.'
          },
          {
            prompt: 'Bài tập 2: Giải thích khác biệt giữa Collision Domain (miền đụng độ) và Broadcast Domain khi gắn 4 PC vào Switch Layer 2 so với gắn vào Hub.',
            solution: 'Với Hub: 4 PC chung 1 Collision Domain và 1 Broadcast Domain (dễ xung đột). Với Switch Layer 2: mỗi cổng Switch là 1 Collision Domain riêng biệt (hết đụng độ với Full-Duplex), nhưng toàn bộ cổng mặc định vẫn chung 1 Broadcast Domain (trừ khi chia VLAN).'
          }
        ],
        quiz: [
          {
            q: 'Thiết bị nào cung cấp nhiều cổng Ethernet nhất để kết nối máy tính nhân viên trong mạng LAN?',
            options: ['Switch', 'Router', 'Modem DSL', 'Firewall biên'],
            answer: 0,
            explanation: 'Access Switch doanh nghiệp thường có 24 hoặc 48 cổng để đấu nối thiết bị đầu cuối.'
          },
          {
            q: 'Lệnh Cisco IOS nào giúp kiểm tra nhanh trạng thái Up/Down và địa chỉ IP trên các cổng?',
            options: ['show mac address-table', 'show ip interface brief', 'show spanning-tree', 'show running-config'],
            answer: 1,
            explanation: '`show ip interface brief` tóm tắt ngắn gọn Interface, IP Address, Status (Layer 1) và Protocol (Layer 2).'
          },
          {
            q: 'Trên một Router có 3 cổng GigabitEthernet đang nối 3 mạng LAN khác nhau, có bao nhiêu Broadcast Domain?',
            options: ['1', '2', '3', 'Không giới hạn'],
            answer: 2,
            explanation: 'Mỗi cổng Router là ranh giới chặn Broadcast, nên 3 cổng tương ứng 3 Broadcast Domain độc lập.'
          }
        ]
      },
      {
        id: 'ccna-03',
        order: 3,
        domainId: 'd1',
        domainLabel: 'Domain 1: Network Fundamentals (20%)',
        title: 'Địa chỉ IPv4, Hệ nhị phân & Nghệ thuật Chia Subnet',
        creator: 'NetworkChuck',
        videoTitle: 'what is an IP Address? // You SUCK at Subnetting // EP 1',
        youtubeId: '5WfiTHiU4x8',
        durationHint: '~19 phút',
        summary: 'Làm chủ bản chất 32-bit của địa chỉ IPv4, cách chuyển đổi nhị phân 8-bit tốc độ cao (128-64-32-16-8-4-2-1) và kỹ thuật tính bước nhảy để giải mọi câu hỏi Subnetting trong CCNA dưới 20 giây.',
        theoryBlocks: [
          {
            heading: '1. Giải phẫu địa chỉ IPv4 32-bit',
            bullets: [
              'Mỗi địa chỉ IPv4 gồm 4 Octet (mỗi Octet = 8 bit, giá trị từ 0 đến 255).',
              'Subnet Mask (hoặc ký hiệu CIDR `/24`, `/26`, `/30`) cho thiết bị biết phần nào là Network ID (bit 1) và phần nào là Host ID (bit 0).'
            ]
          },
          {
            heading: '2. Công thức vàng cho phòng thi CCNA',
            bullets: [
              'Số Host khả dụng trên một subnet = 2^h - 2 (với h là số bit 0 còn lại dành cho Host; trừ 2 địa chỉ là Network ID và Broadcast).',
              'Bước nhảy (Block Size / Magic Number) tại Octet đang chia = 256 - Subnet Mask tại Octet đó (ví dụ `/26` = `.192` → bước nhảy 64).'
            ]
          }
        ],
        cliCommands: [
          { cmd: 'interface g0/0\n ip address 192.168.10.1 255.255.255.192\n no shutdown', desc: 'Cấu hình IPv4 với Subnet Mask /26 trên cổng Router' }
        ],
        examTips: [
          'Học thuộc dãy bit Subnet Mask: `/25=.128`, `/26=.192`, `/27=.224`, `/28=.240`, `/29=.248`, `/30=.252`.',
          'Mạng điểm-tới-điểm (Point-to-Point) giữa 2 Router luôn ưu tiên `/30` (2 host dùng được) hoặc `/31` để tiết kiệm IP.'
        ],
        exercises: [
          {
            prompt: 'Bài tập 1: Cho IP `192.168.10.75/26`. Hãy tìm Network ID, dải Host khả dụng, Broadcast IP và kiểm tra xem `192.168.10.125` có nằm cùng mạng với nó không? (Gợi ý: thử kiểm tra lại bằng tab Công cụ Subnetting trong app).',
            solution: 'Mask `/26` = `255.255.255.192`, bước nhảy = 256 - 192 = 64. Các subnet: `.0`, `.64`, `.128`, `.192`. Vì 75 nằm trong [64..127], nên Network ID = `192.168.10.64`, dải Host = `.65` đến `.126`, Broadcast = `192.168.10.127`. Do 125 thuộc [65..126] nên CÙNG MẠNG.'
          },
          {
            prompt: 'Bài tập 2: Một phòng ban có tối đa 50 nhân viên. Nếu dùng mạng `172.16.5.0/24`, prefix nhỏ nhất (tiết kiệm IP nhất) đủ cấp cho 50 máy là `/bao nhiêu`?',
            solution: 'Cần >= 50 host khả dụng: `2^5 - 2 = 30` (thiếu), `2^6 - 2 = 62` (đủ!). Vậy cần 6 bit Host → `32 - 6 = 26` bit Network → chọn `/26` (`255.255.255.192`).'
          }
        ],
        quiz: [
          {
            q: 'Một subnet `/27` cung cấp tối đa bao nhiêu địa chỉ IP khả dụng cho thiết bị (usable hosts)?',
            options: ['14', '30', '32', '62'],
            answer: 1,
            explanation: '`/27` còn `32 - 27 = 5` bit host → `2^5 - 2 = 30` IP dùng được.'
          },
          {
            q: 'Địa chỉ Broadcast của mạng `10.10.10.32/28` là gì?',
            options: ['10.10.10.47', '10.10.10.48', '10.10.10.63', '10.10.10.255'],
            answer: 0,
            explanation: '`/28` có bước nhảy 16. Subnet tiếp theo là `.48`, vậy Broadcast của subnet `.32` là `.47`.'
          },
          {
            q: 'Dải IP nào dưới đây là địa chỉ Private RFC 1918?',
            options: ['172.32.10.1', '192.168.50.1', '11.0.0.5', '172.15.255.254'],
            answer: 1,
            explanation: 'RFC 1918 Private IPv4 gồm `10.0.0.0/8`, `172.16.0.0/12` (`172.16`–`172.31`) và `192.168.0.0/16`.'
          }
        ]
      },
      {
        id: 'ccna-04',
        order: 4,
        domainId: 'd2',
        domainLabel: 'Domain 2: Network Access (20%)',
        title: 'VLANs & Phân đoạn mạng nội bộ doanh nghiệp',
        creator: "Jeremy's IT Lab",
        videoTitle: 'Free CCNA | VLANs (Part 1) | Day 16 | CCNA 200-301 Complete Course',
        youtubeId: 'cjFzOnm6u1g',
        durationHint: '~30 phút',
        summary: 'Hiểu bản chất VLAN (Virtual LAN) trên Switch Cisco: cách chia 1 Switch vật lý thành nhiều Broadcast Domain tách biệt để tăng bảo mật, giảm nhiễu Broadcast và gán cổng Access.',
        theoryBlocks: [
          {
            heading: '1. Tại sao cần VLAN trong mạng Switch?',
            bullets: [
              'Mặc định mọi cổng Switch đều nằm trong VLAN 1 → toàn bộ lưu lượng Broadcast (ARP, DHCP) lan khắp công ty và mọi phòng ban đều thấy nhau.',
              'VLAN tạo ranh giới Layer 2 ảo: mỗi VLAN là một Subnet IPv4 riêng và một Broadcast Domain độc lập (ví dụ VLAN 10 Sales, VLAN 20 IT).'
            ]
          },
          {
            heading: '2. Access Port vs Trunk Port (802.1Q)',
            bullets: [
              'Access Port chỉ thuộc về 1 VLAN duy nhất (gắn xuống PC, máy in). Frame rời Access Port không mang tag VLAN.',
              'Trunk Port (chuẩn IEEE 802.1Q) vận chuyển lưu lượng của nhiều VLAN giữa 2 Switch hoặc từ Switch lên Router bằng cách chèn thêm Tag 4-byte.'
            ]
          }
        ],
        cliCommands: [
          { cmd: 'vlan 10\n name SALES\nvlan 20\n name IT_ADMIN', desc: 'Tạo VLAN 10 và VLAN 20 kèm tên gợi nhớ' },
          { cmd: 'interface range g0/1 - 12\n switchport mode access\n switchport access vlan 10', desc: 'Gán dải cổng g0/1–12 vào VLAN 10 ở chế độ Access' },
          { cmd: 'show vlan brief', desc: 'Kiểm tra danh sách VLAN và các cổng thành viên' }
        ],
        examTips: [
          'Không bao giờ dùng VLAN 1 làm Native VLAN hoặc VLAN quản trị trong thực tế bảo mật — đề thi rất hay hỏi câu bẫy đổi Native VLAN trên hai đầu Trunk khớp nhau.',
          'Hai PC thuộc 2 VLAN khác nhau MUỐN giao tiếp bắt buộc phải đi qua thiết bị Layer 3 (Router-on-a-Stick hoặc Switch Layer 3 SVI).'
        ],
        exercises: [
          {
            prompt: 'Bài tập 1: Bạn gõ `switchport access vlan 30` trên cổng `Fa0/5` khi VLAN 30 chưa tồn tại. Switch Cisco xử lý ra sao, và lệnh nào dùng để kiểm tra?',
            solution: 'Cisco IOS tự động tạo ra VLAN 30 với tên mặc định `VLAN0030` và gán `Fa0/5` vào đó. Kiểm tra bằng lệnh `show vlan brief` hoặc `show interfaces Fa0/5 switchport`.'
          },
          {
            prompt: 'Bài tập 2: Viết các bước cấu hình VLAN 50 (`ENG`) trên Switch và gán hai cổng `Gi0/1`, `Gi0/2` làm Access Port cho VLAN này.',
            solution: '`configure terminal` → `vlan 50` → `name ENG` → `interface range gi0/1 - 2` → `switchport mode access` → `switchport access vlan 50` → `end` → `show vlan brief`.'
          }
        ],
        quiz: [
          {
            q: 'Trong header khung Ethernet chuẩn IEEE 802.1Q, thẻ (Tag) VLAN chiếm bao nhiêu byte?',
            options: ['2 byte', '4 byte', '8 byte', '12 byte'],
            answer: 1,
            explanation: 'Tag IEEE 802.1Q dài 4 byte chèn ngay sau trường Source MAC Address (gồm TPID 0x8100 + TCI 12-bit VLAN ID).'
          },
          {
            q: 'Dải Normal Range VLAN trên Cisco IOS nằm trong khoảng nào?',
            options: ['1 – 255', '1 – 1005', '1006 – 4094', '1 – 4094'],
            answer: 1,
            explanation: 'Normal Range từ 1–1005 (trong đó 1002–1005 dành riêng cho FDDI/Token Ring), Extended Range từ 1006–4094.'
          },
          {
            q: 'Thiết bị hoặc tính năng nào cần thiết để PC ở VLAN 10 ping được tới Server ở VLAN 20?',
            options: ['Spanning Tree Protocol', 'EtherChannel', 'Inter-VLAN Routing (Layer 3)', 'PortFast'],
            answer: 2,
            explanation: 'VLAN chia Broadcast Domain ở Layer 2 nên bắt buộc cần định tuyến Layer 3 (Router-on-a-Stick hoặc Switch L3) để đi giữa các VLAN.'
          }
        ]
      },
      {
        id: 'ccna-05',
        order: 5,
        domainId: 'd2',
        domainLabel: 'Domain 2: Network Access (20%)',
        title: 'Spanning Tree Protocol (STP) & Cơ chế chống sập LAN',
        creator: "Jeremy's IT Lab",
        videoTitle: 'Free CCNA | Spanning Tree Protocol (Part 1) | Day 20 | CCNA 200-301 Complete Course',
        youtubeId: 'j-bK-EFt9cY',
        durationHint: '~35 phút',
        summary: 'Giải mã tại sao đấu dây vòng (Loop) giữa các Switch lại gây Broadcast Storm làm sập mạng trong 2 giây và cách STP/RSTP tự động bầu Root Bridge, khóa cổng dự phòng.',
        theoryBlocks: [
          {
            heading: '1. Thảm họa Layer 2 Loop khi không có STP',
            bullets: [
              'Ethernet Frame không có trường TTL (Time-To-Live) như gói tin IP → một Broadcast Frame chạy vòng tròn vĩnh viễn qua các Switch đấu vòng.',
              'Hệ quả: Broadcast Storm ăn sạch 100% băng thông/CPU Switch và MAC Table Flapping (địa chỉ MAC nhảy liên tục giữa các cổng).'
            ]
          },
          {
            heading: '2. Thuật toán bầu Root Bridge & Trạng thái cổng STP',
            bullets: [
              'Các Switch trao đổi gói tin BPDU để bầu 1 Switch trung tâm duy nhất gọi là Root Bridge dựa trên Bridge ID (Priority + MAC nhỏ nhất thắng; Priority mặc định = 32768).',
              'Các Switch khác chọn 1 Root Port gần Root nhất (Root Path Cost nhỏ nhất) và khóa các đường thừa về trạng thái Blocking/Alternate.'
            ]
          }
        ],
        cliCommands: [
          { cmd: 'spanning-tree mode rapid-pvst', desc: 'Bật Rapid PVST+ (802.1w) hội tụ nhanh hơn STP cũ' },
          { cmd: 'spanning-tree vlan 10 root primary', desc: 'Ép Switch hiện tại làm Root Bridge chính cho VLAN 10' },
          { cmd: 'show spanning-tree', desc: 'Xem Root Bridge, Bridge ID và vai trò Root/Designated/Alternate của từng cổng' }
        ],
        examTips: [
          'Cổng cắm xuống PC đầu cuối nên bật `spanning-tree portfast` và `spanning-tree bpduguard enable` để PC có mạng ngay lập tức và chặn người dùng cắm Switch lạ gây loop.',
          'Trong bầu Root Bridge / Root Port: luôn so sánh từ THẤP ĐẾN CAO (Priority thấp thắng, không bằng nhau thì MAC thấp thắng; Cost thấp thắng).'
        ],
        exercises: [
          {
            prompt: 'Bài tập 1: SW1 có Priority 32768, MAC `0001.1111.1111`; SW2 có Priority 24576, MAC `0009.9999.9999`. Switch nào thắng làm Root Bridge?',
            solution: 'SW2 thắng! STP luôn so sánh Bridge Priority trước rồi mới xét MAC. Vì 24576 < 32768 nên SW2 làm Root Bridge bất kể MAC lớn hơn.'
          },
          {
            prompt: 'Bài tập 2: Nêu sự khác biệt chính về thời gian hội tụ và trạng thái cổng giữa Classic STP (802.1D) với Rapid STP (802.1w).',
            solution: '802.1D mất 30–50 giây hội tụ qua các bước Blocking → Listening → Learning → Forwarding. 802.1w RSTP bỏ Listening, rút ngắn chỉ còn ~1–2 giây với 3 trạng thái Discarding, Learning, Forwarding.'
          }
        ],
        quiz: [
          {
            q: 'Thông số mặc định của STP Bridge Priority (chưa cộng Extended System ID) trên Switch Cisco là bao nhiêu?',
            options: ['4096', '16384', '32768', '65535'],
            answer: 2,
            explanation: 'Bridge Priority mặc định của Cisco là 32768 (sau khi cộng VLAN ID với PVST+ cho VLAN 1 sẽ hiển thị 32769).'
          },
          {
            q: 'Tại sao Layer 2 Ethernet Loop nguy hiểm hơn nhiều so với Layer 3 Routing Loop?',
            options: [
              'Switch không hỗ trợ địa chỉ IP',
              'Ethernet Frame không có trường TTL nên lặp vĩnh viễn',
              'Cáp đồng truyền chậm hơn cáp quang',
              'Router tự ngắt nguồn khi có loop'
            ],
            answer: 1,
            explanation: 'IP Packet có TTL tự giảm mỗi hop và bị hủy khi về 0, còn Ethernet Frame hoàn toàn không có TTL.'
          },
          {
            q: 'Tính năng nào tắt ngay cổng Switch (err-disabled) nếu nhận được gói BPDU trên cổng cấu hình PortFast?',
            options: ['Root Guard', 'Loop Guard', 'BPDU Guard', 'DHCP Snooping'],
            answer: 2,
            explanation: 'BPDU Guard bảo vệ các cổng Access PortFast bằng cách shutdown (err-disable) nếu phát hiện BPDU cắm nhầm Switch.'
          }
        ]
      },
      {
        id: 'ccna-06',
        order: 6,
        domainId: 'd3',
        domainLabel: 'Domain 3: IP Connectivity (25%)',
        title: 'Định tuyến động OSPF (Thuật toán Dijkstra & Cấu hình Router)',
        creator: "Jeremy's IT Lab",
        videoTitle: 'Free CCNA | OSPF Part 1 | Day 26 | CCNA 200-301 Complete Course',
        youtubeId: 'pvuaoJ9YzoI',
        durationHint: '~28 phút',
        summary: 'Tìm hiểu giao thức định tuyến phổ biến nhất trong mạng doanh nghiệp (Domain chiếm 25% điểm thi CCNA): cách Router tìm hàng xóm Hello, trao đổi LSA xây bản đồ mạng LSDB và chọn đường Cost nhỏ nhất.',
        theoryBlocks: [
          {
            heading: '1. Nguyên lý hoạt động Link-State của OSPFv2',
            bullets: [
              'Mỗi Router OSPF gửi gói Hello (Multicast `224.0.0.5`) mỗi 10s để kết nghĩa Neighbor.',
              'Các Router đồng bộ bản đồ Topology (LSDB - Link-State Database) qua các gói LSA, sau đó chạy thuật toán đường đi ngắn nhất Dijkstra (SPF) để chọn tuyến tối ưu đưa vào Routing Table.'
            ]
          },
          {
            heading: '2. Wildcard Mask & Công thức tính Cost',
            bullets: [
              'Lệnh `network <IP> <Wildcard-Mask> area 0` bật OSPF trên các interface có IP khớp (Wildcard Mask là nghịch đảo bit của Subnet Mask, ví dụ `/24` → `0.0.0.255`).',
              'OSPF Cost = Reference Bandwidth (mặc định 100 Mbps) / Interface Bandwidth. Mọi cổng tốc độ >= 100 Mbps đều có Cost = 1 nếu không tăng Reference Bandwidth!'
            ]
          }
        ],
        cliCommands: [
          { cmd: 'router ospf 1\n router-id 1.1.1.1\n network 10.0.12.0 0.0.0.3 area 0\n passive-interface g0/1', desc: 'Cấu hình OSPFv2 Area 0, đặt Router ID và chặn Hello xuống LAN g0/1' },
          { cmd: 'show ip ospf neighbor\nshow ip route ospf', desc: 'Kiểm tra trạng thái kết nghĩa FULL và các tuyến đường `O` học được' }
        ],
        examTips: [
          'Administrative Distance (AD) mặc định: Connected = 0, Static = 1, OSPF = 110, RIP = 120.',
          'Với mạng Gigabit (1 Gbps) và FastEthernet (100 Mbps), nhớ đổi `auto-cost reference-bandwidth 1000` (hoặc `10000`) đồng nhất trên tất cả Router để OSPF phân biệt được đường 1G nhanh hơn 100M.'
        ],
        exercises: [
          {
            prompt: 'Bài tập 1: R1 và R2 nối nhau bằng mạng `10.1.1.0/30`. Hãy viết câu lệnh `network` chính xác trong `router ospf 1` để bật OSPF cho riêng mạng này trong Area 0.',
            solution: 'Subnet Mask `/30` là `255.255.255.252`, nên Wildcard Mask = `255.255.255.255 - 255.255.255.252 = 0.0.0.3`. Lệnh chuẩn: `network 10.1.1.0 0.0.0.3 area 0`.'
          },
          {
            prompt: 'Bài tập 2: Router biết 2 đường tới mạng `192.168.50.0/24`: một qua OSPF (Cost 15) và một qua Static Route vừa cấu hình. Router sẽ chọn đường nào?',
            solution: 'Nếu cả 2 tuyến có cùng độ dài prefix `/24`, Router so sánh Administrative Distance: Static (AD 1) nhỏ hơn OSPF (AD 110) nên chọn Static Route. (Lưu ý: nếu OSPF có prefix dài hơn như `/25`, quy tắc Longest Prefix Match luôn thắng trước cả AD!)'
          }
        ],
        quiz: [
          {
            q: 'Giá trị Administrative Distance (AD) mặc định của OSPFv2 trên Cisco IOS là bao nhiêu?',
            options: ['90', '100', '110', '120'],
            answer: 2,
            explanation: 'EIGRP = 90, OSPF = 110, IS-IS = 115, RIP = 120.'
          },
          {
            q: 'Wildcard Mask tương ứng với Subnet Mask `255.255.255.224` (`/27`) là gì?',
            options: ['0.0.0.31', '0.0.0.32', '0.0.0.63', '0.0.0.15'],
            answer: 0,
            explanation: '`255 - 224 = 31`, nên Wildcard Mask là `0.0.0.31`.'
          },
          {
            q: 'Để ngăn Router gửi gói OSPF Hello ra cổng nối xuống mạng máy tính nhân viên (tiết kiệm băng thông & tăng bảo mật), ta dùng lệnh nào?',
            options: ['no auto-summary', 'passive-interface g0/0', 'shutdown', 'ip ospf cost 1'],
            answer: 1,
            explanation: '`passive-interface` vẫn quảng bá subnet của cổng đó vào OSPF nhưng không gửi/nhận Hello trên cổng đó.'
          }
        ]
      },
      {
        id: 'ccna-07',
        order: 7,
        domainId: 'd4',
        domainLabel: 'Domain 4: IP Services (10%)',
        title: 'Dịch vụ DHCP: Quy trình DORA 4 bước & DHCP Relay',
        creator: "Jeremy's IT Lab",
        videoTitle: 'Free CCNA | DHCP | Day 39 | CCNA 200-301 Complete Course',
        youtubeId: 'hzkleGAC2_Y',
        durationHint: '~36 phút',
        summary: 'Hiểu cơ chế cấp phát IP tự động DHCP (Discover, Offer, Request, ACK), cấu hình Router Cisco làm DHCP Server và chuyển tiếp yêu cầu qua khác subnet bằng `ip helper-address`.',
        theoryBlocks: [
          {
            heading: '1. Quy trình 4 bước DORA của DHCP (UDP Port 67 / 68)',
            bullets: [
              '1) Discover (Client → Broadcast 255.255.255.255): Tìm DHCP Server khả dụng trong mạng.',
              '2) Offer (Server → Client): Đề nghị một địa chỉ IP, Subnet Mask, Default Gateway và DNS.',
              '3) Request (Client → Broadcast): Chấp nhận địa chỉ vừa được Offer (đồng thời báo cho Server khác biết nếu có nhiều Server).',
              '4) Acknowledge / ACK (Server → Client): Xác nhận cấp phát chính thức kèm thời hạn thuê (Lease Time).'
            ]
          },
          {
            heading: '2. Chuyển tiếp DHCP qua Router bằng DHCP Relay Agent',
            bullets: [
              'Vì gói DHCP Discover là Broadcast (Layer 3 `255.255.255.255`), Router mặc định chặn lại và không chuyển tiếp sang subnet chứa DHCP Server trung tâm.',
              'Dùng lệnh `ip helper-address <IP-DHCP-Server>` trên cổng Gateway của mạng Client để Router biến Broadcast thành Unicast gửi thẳng tới DHCP Server.'
            ]
          }
        ],
        cliCommands: [
          { cmd: 'ip dhcp excluded-address 192.168.10.1 192.168.10.10\nip dhcp pool LAN_POOL\n network 192.168.10.0 255.255.255.0\n default-router 192.168.10.1\n dns-server 8.8.8.8', desc: 'Cấu hình Cisco Router làm DHCP Server cấp phát mạng LAN' },
          { cmd: 'interface g0/0\n ip helper-address 10.0.99.10', desc: 'Cấu hình DHCP Relay chuyển tiếp yêu cầu tới Server ở VLAN/mạng khác' }
        ],
        examTips: [
          'Nhớ cặp UDP port của DHCP hay thi: Server lắng nghe trên UDP 67, Client nhận trên UDP 68.',
          'Luôn cấu hình `ip dhcp excluded-address` trước khi tạo `pool` để Server không cấp trùng IP của Router Gateway hay máy in tĩnh!'
        ],
        exercises: [
          {
            prompt: 'Bài tập 1: PC ở mạng `192.168.10.0/24` (Gateway `G0/0` trên R1 = `192.168.10.1`) không nhận được IP dù DHCP Server `10.50.0.10` ở mạng trung tâm vẫn hoạt động bình thường. Thiếu lệnh gì và gõ ở đâu?',
            solution: 'Thiếu DHCP Relay trên interface Gateway phía Client (`G0/0` của R1). Vào `interface g0/0` và thêm lệnh `ip helper-address 10.50.0.10`.'
          },
          {
            prompt: 'Bài tập 2: Nêu thứ tự 4 thông điệp của quy trình DHCP (DORA) và cho biết Server và Client sử dụng cổng UDP nào?',
            solution: 'DORA = Discover (Client → Server) → Offer (Server → Client) → Request (Client → Server) → Acknowledge (Server → Client). Server dùng UDP port 67, Client dùng UDP port 68.'
          }
        ],
        quiz: [
          {
            q: 'Cổng nguồn và cổng đích UDP khi Client gửi gói DHCP Discover ban đầu là cặp nào?',
            options: ['67 → 68', '68 → 67', '53 → 53', '69 → 68'],
            answer: 1,
            explanation: 'Client luôn dùng UDP 68 để gửi Discover/Request tới cổng UDP 67 của DHCP Server.'
          },
          {
            q: 'Lệnh nào đặt trên cổng Router nối xuống LAN để chuyển tiếp Broadcast DHCP sang DHCP Server ở subnet khác?',
            options: ['ip dhcp relay', 'ip helper-address <IP>', 'ip forward-protocol dhcp', 'service dhcp'],
            answer: 1,
            explanation: '`ip helper-address` biến các gói Broadcast UDP (mặc định gồm DHCP 67/68) thành gói Unicast gửi tới Server.'
          },
          {
            q: 'Để tránh DHCP Server cấp nhầm địa chỉ `.1` đến `.20` đã gán tĩnh cho thiết bị mạng, cần dùng lệnh nào ở Global Config?',
            options: ['ip dhcp conflict logging', 'ip dhcp excluded-address', 'deny ip 192.168.1.1', 'default-router exclude'],
            answer: 1,
            explanation: '`ip dhcp excluded-address <start-ip> [<end-ip>]` loại trừ dải IP tĩnh khỏi pool cấp phát.'
          }
        ]
      },
      {
        id: 'ccna-08',
        order: 8,
        domainId: 'd4',
        domainLabel: 'Domain 4: IP Services (10%)',
        title: 'NAT / PAT: Cách mạng nội bộ dùng chung IP Public ra Internet',
        creator: "Jeremy's IT Lab",
        videoTitle: 'Free CCNA | NAT (Part 1) | Day 44 | CCNA 200-301 Complete Course',
        youtubeId: '2TZCfTgopeg',
        durationHint: '~30 phút',
        summary: 'Nắm trọn 4 thuật ngữ dễ nhầm nhất của CCNA (Inside Local, Inside Global, Outside Local, Outside Global) cùng cách cấu hình Static NAT, Dynamic NAT và PAT (NAT Overload).',
        theoryBlocks: [
          {
            heading: '1. Giải mã 4 thuật ngữ NAT kinh điển trong CCNA',
            bullets: [
              'Inside Local: IP Private thực của máy nội bộ (ví dụ `192.168.1.10`).',
              'Inside Global: IP Public đại diện cho máy nội bộ khi ra ngoài Internet (ví dụ `203.0.113.5`).',
              'Outside Global: IP Public thực của máy chủ đích trên Internet (ví dụ `8.8.8.8`).'
            ]
          },
          {
            heading: '2. Static NAT vs Dynamic NAT vs PAT (Overload)',
            bullets: [
              'Static NAT (1-1 cố định): hay dùng cho Web/Mail Server nội bộ cần địa chỉ Public không đổi.',
              'PAT / NAT Overload (Nhiều-1 qua số Port): hàng nghìn thiết bị Private dùng chung 1 IP Public bằng cách gán các Source Port khác nhau.'
            ]
          }
        ],
        cliCommands: [
          { cmd: 'interface g0/0\n ip nat inside\ninterface g0/1\n ip nat outside', desc: 'Đánh dấu cổng phía LAN là Inside và cổng phía WAN là Outside' },
          { cmd: 'ip nat inside source static 192.168.1.100 203.0.113.5', desc: 'Static NAT 1-1 cho Web Server nội bộ' },
          { cmd: 'show ip nat translations', desc: 'Xem bảng ánh xạ NAT đang hoạt động' }
        ],
        examTips: [
          'Lỗi quên mất phổ biến nhất trong bài lab NAT: cấu hình đúng ACL & Pool nhưng quên gắn `ip nat inside` và `ip nat outside` lên các cổng Router.',
          'Với Dynamic NAT Overload (PAT), từ khóa `overload` ở cuối câu lệnh `ip nat inside source list ... interface ... overload` là bắt buộc!'
        ],
        exercises: [
          {
            prompt: 'Bài tập 1: PC `192.168.1.25` truy cập `1.1.1.1` qua Router biên có IP WAN `14.161.20.5` đang bật PAT. Hãy xác định Inside Local, Inside Global và Outside Global.',
            solution: 'Inside Local = `192.168.1.25`; Inside Global = `14.161.20.5`; Outside Global = `1.1.1.1`.'
          },
          {
            prompt: 'Bài tập 2: Phân biệt nhanh Static NAT với PAT (Overload) về số lượng IP Public cần thiết cho 200 máy nhân viên cùng lướt web.',
            solution: 'Static NAT 1-1 cần tới 200 IP Public (rất tốn kém). PAT (Overload) chỉ cần duy nhất 1 IP Public và phân biệt 200 kết nối nhờ số Source Port khác nhau.'
          }
        ],
        quiz: [
          {
            q: 'Địa chỉ IP Private của máy tính nội bộ TRƯỚC khi được Router biên dịch sang IP Public được gọi là gì?',
            options: ['Inside Global', 'Inside Local', 'Outside Local', 'Outside Global'],
            answer: 1,
            explanation: 'Inside = mạng phía trong của bạn; Local = nhìn từ phía mạng nội bộ → đó chính là IP Private thực của PC.'
          },
          {
            q: 'Từ khóa nào trong lệnh `ip nat inside source ...` cho phép hàng trăm máy LAN dùng chung 1 IP WAN?',
            options: ['static', 'dynamic', 'overload', 'pat-enable'],
            answer: 2,
            explanation: 'Từ khóa `overload` kích hoạt Port Address Translation (PAT).'
          },
          {
            q: 'Lệnh nào kiểm tra bảng các phiên ánh xạ IP nội bộ ↔ IP Public đang chạy trên Router Cisco?',
            options: ['show nat table', 'show ip nat translations', 'show access-lists', 'show ip route nat'],
            answer: 1,
            explanation: '`show ip nat translations` liệt kê đủ 4 cột Pro, Inside global, Inside local, Outside local, Outside global.'
          }
        ]
      },
      {
        id: 'ccna-09',
        order: 9,
        domainId: 'd5',
        domainLabel: 'Domain 5: Security Fundamentals (15%)',
        title: 'Access Control Lists (ACL): Lọc gói tin & Bảo mật biên',
        creator: "Jeremy's IT Lab",
        videoTitle: 'Free CCNA | Standard ACLs | Day 34 | CCNA 200-301 Complete Course',
        youtubeId: 'z023_eRUtSo',
        durationHint: '~37 phút',
        summary: 'Học cách thiết kế Access Control List trên Cisco IOS: quy tắc khớp từ trên xuống dưới, bẫy Implicit Deny ngầm ở cuối ACL và vị trí đặt chuẩn cho Standard vs Extended ACL.',
        theoryBlocks: [
          {
            heading: '1. Quy tắc xử lý & Implicit Deny mọi kỹ sư phải nhớ',
            bullets: [
              'Router đọc các dòng ACE trong ACL theo thứ tự từ trên xuống dưới (Top-Down) và dừng ngay ở dòng khớp đầu tiên (First Match).',
              'Cuối mọi ACL luôn ẩn chứa một dòng ngầm định `deny any` (Implicit Deny) — nếu chỉ viết toàn dòng `deny` mà quên dòng `permit any`, toàn bộ lưu lượng sẽ bị chặn sạch!'
            ]
          },
          {
            heading: '2. Standard ACL (1–99) vs Extended ACL (100–199)',
            bullets: [
              'Standard ACL chỉ kiểm tra được Source IP → nên đặt càng GẦN ĐÍCH (Destination) càng tốt để tránh chặn nhầm các dịch vụ khác.',
              'Extended ACL lọc chi tiết theo Source IP, Destination IP, Protocol (TCP/UDP/ICMP) và Port → đặt càng GẦN NGUỒN (Source) càng tốt để chặn sớm.'
            ]
          }
        ],
        cliCommands: [
          { cmd: 'access-list 10 deny 192.168.1.50 0.0.0.0\naccess-list 10 permit any', desc: 'Tạo Standard ACL chặn IP 192.168.1.50 và cho phép các IP còn lại' },
          { cmd: 'interface g0/1\n ip access-group 10 out', desc: 'Áp ACL 10 theo chiều Outbound (ra khỏi Router) lên cổng g0/1' },
          { cmd: 'show access-lists', desc: 'Xem các dòng ACL kèm bộ đếm số gói tin matches' }
        ],
        examTips: [
          'Áp ACL lên interface dùng lệnh `ip access-group <id|name> in|out`, còn áp ACL giới hạn truy cập SSH/Telnet vào cổng VTY dùng `access-class <id|name> in`.',
          'Mỗi cổng chỉ gắn được tối đa 1 ACL cho chiều `in` và 1 ACL cho chiều `out` đối với mỗi giao thức (IPv4).'
        ],
        exercises: [
          {
            prompt: 'Bài tập 1: Bạn viết 1 dòng `access-list 20 deny host 10.0.0.5` và áp `ip access-group 20 in` lên cổng `G0/0`. Kết quả người dùng khác ở `10.0.0.6` có đi qua được không? Vì sao?',
            solution: 'KHÔNG! Vì ở cuối ACL 20 có dòng ẩn `deny any` (Implicit Deny). Mọi IP khác `10.0.0.5` đều trượt xuống và bị chặn hết. Cần thêm `access-list 20 permit any` ngay sau đó.'
          },
          {
            prompt: 'Bài tập 2: Cần chặn riêng PC `192.168.1.10` truy cập Web (HTTPS Port 443) tới Server `10.10.10.100` nhưng vẫn cho phép SSH/Ping. Nên dùng loại ACL nào và đặt gần đâu?',
            solution: 'Phải dùng Extended ACL (vì cần lọc cả IP nguồn, IP đích và Port TCP 443) và đặt càng gần nguồn (`192.168.1.10`) càng tốt để khỏi lãng phí băng thông mạng trung gian.'
          }
        ],
        quiz: [
          {
            q: 'Theo best practice của Cisco trong đề thi CCNA, Standard ACL nên được đặt ở đâu?',
            options: ['Càng gần nguồn (Source) càng tốt', 'Càng gần đích (Destination) càng tốt', 'Chỉ đặt trên Switch Access', 'Chỉ đặt trên cổng Loopback'],
            answer: 1,
            explanation: 'Standard ACL chỉ lọc Source IP, nếu đặt gần nguồn sẽ chặn luôn mọi truy cập sang các mạng khác → phải đặt gần đích.'
          },
          {
            q: 'Nếu gói tin không khớp với bất kỳ dòng nào do quản trị viên cấu hình trong ACL, điều gì xảy ra ở cuối danh sách?',
            options: ['Mặc định được phép đi qua', 'Router gửi lại ICMP Redirect', 'Bị chặn bởi Implicit Deny ngầm định', 'Tự động thử ACL tiếp theo'],
            answer: 2,
            explanation: 'Mọi ACL trên Cisco IOS luôn kết thúc bằng `deny any` vô hình.'
          },
          {
            q: 'Lệnh nào dùng để gắn một Standard/Extended ACL đã tạo vào cổng Router để lọc gói tin đi VÀO?',
            options: ['access-class 10 in', 'ip access-group 10 in', 'ip access-list 10 in', 'switchport acl 10 in'],
            answer: 1,
            explanation: 'Trên interface dùng `ip access-group <num/name> {in | out}`. Còn `access-class` dùng cho `line vty`.'
          }
        ]
      },
      {
        id: 'ccna-10',
        order: 10,
        domainId: 'd6',
        domainLabel: 'Domain 6: Automation & Programmability (10%)',
        title: 'Tự động hóa mạng (SDN, Control/Data Plane & REST API)',
        creator: "Jeremy's IT Lab",
        videoTitle: 'Intro to Network Automation | CCNA 200-301 Day 59 (part 1)',
        youtubeId: '4tsBgMCPVuc',
        durationHint: '~30 phút',
        summary: 'Bước chuyển từ cấu hình CLI thủ công từng thiết bị sang hạ tầng NetDevOps hiện đại: phân tách Data Plane / Control Plane / Management Plane, kiến trúc SDN Controller & giao tiếp REST API / JSON.',
        theoryBlocks: [
          {
            heading: '1. Ba mặt phẳng (Planes) bên trong thiết bị mạng',
            bullets: [
              'Data Plane (Forwarding Plane): Thực hiện đẩy gói tin thật từ cổng vào sang cổng ra cực nhanh bằng bảng MAC/CEF/ASIC.',
              'Control Plane: Bộ não tính toán đường đi (OSPF, STP, ARP) để nạp vào Data Plane.',
              'Management Plane: Giao diện cấu hình và giám sát thiết bị (SSH, SNMP, Syslog, RESTCONF).'
            ]
          },
          {
            heading: '2. Kiến trúc SDN, Northbound & Southbound APIs',
            bullets: [
              'Trong SDN (như Cisco Catalyst Center / DNA Center), Control Plane tập trung vào một SDN Controller trung tâm.',
              'Northbound API (REST/JSON) kết nối ứng dụng tự động hóa/Python với Controller; Southbound API (NETCONF, RESTCONF, OpenFlow) đẩy cấu hình xuống Switch/Router.'
            ]
          }
        ],
        cliCommands: [
          { cmd: 'GET /dna/intent/api/v1/network-device\nAuthorization: Bearer <token>', desc: 'Ví dụ gọi REST API lấy danh sách thiết bị từ Cisco DNA Center (Northbound)' }
        ],
        examTips: [
          'Đối chiếu CRUD với HTTP Methods trong REST API hay hỏi thi: Create = `POST`, Read = `GET`, Update = `PUT`/`PATCH`, Delete = `DELETE`.',
          'JSON biểu diễn key-value (`{"hostname": "R1"}`) và mảng (`[...]`) — định dạng phổ biến nhất của REST API; xem thêm video phụ về REST APIs tại Day 61 (`youtube.com/watch?v=Luei0p-2h10`).'
        ],
        exercises: [
          {
            prompt: 'Bài tập 1: Phân loại các hoạt động sau vào đúng Plane (Data / Control / Management): a) Switch đẩy Frame dựa trên CAM Table; b) Router trao đổi OSPF Hello & LSA; c) Kỹ sư SSH vào thiết bị xem `show run`.',
            solution: 'a) Data Plane (Forwarding Plane); b) Control Plane; c) Management Plane.'
          },
          {
            prompt: 'Bài tập 2: Trong chuẩn cấu hình tự động hóa hiện đại (Ansible, Terraform, Python Requests), hãy ghép đúng cặp CRUD (Create, Read, Update, Delete) với HTTP Verb tương ứng.',
            solution: 'Create → POST; Read → GET; Update → PUT (thay thế toàn bộ) / PATCH (cập nhật 1 phần); Delete → DELETE.'
          }
        ],
        quiz: [
          {
            q: 'Giao diện API nào dùng để giao tiếp giữa SDN Controller và các ứng dụng điều khiển / script Python bên trên?',
            options: ['Southbound API (SBI)', 'Northbound API (NBI)', 'East-West API', 'Serial Console'],
            answer: 1,
            explanation: 'Northbound API hướng lên ứng dụng quản lý phía trên (thường là REST API dùng JSON).'
          },
          {
            q: 'Trong REST API, HTTP Method nào tương ứng với thao tác ĐỌC (Read) thông tin thiết bị?',
            options: ['POST', 'PUT', 'GET', 'DELETE'],
            answer: 2,
            explanation: 'CRUD: Create = POST, Read = GET, Update = PUT/PATCH, Delete = DELETE.'
          },
          {
            q: 'Bảng định tuyến (Routing Table) và giao thức OSPF hoạt động ở mặt phẳng nào của Router?',
            options: ['Data Plane', 'Control Plane', 'Physical Layer', 'Power Plane'],
            answer: 1,
            explanation: 'Control Plane học cấu trúc mạng (OSPF, EIGRP, BGP, ARP) để tính toán đường đi trước khi đẩy xuống Data Plane (FIB/CEF).'
          }
        ]
      }
    ]
  };
})();
