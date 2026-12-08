(function () {
  'use strict';
  window.NetEng = window.NetEng || {};

  window.NetEng.CcnaData = {
    examMeta: {
      code: '200-301 (CCNA v1.1)',
      seriesTitle: "Free CCNA 200-301 Complete Course (Jeremy's IT Lab — Day 1 → Day 61)",
      playlistUrl: 'https://www.youtube.com/playlist?list=PLxbwE86jKRgMpuZuLBivzlM8s2Dk5lXBQ',
      duration: '120 phút • ~100–120 câu hỏi & Lab thực hành',
      passingScore: 'Thang 300–1000 (Ngưỡng đạt ~825 điểm)',
      domains: [
        { id: 'd1', name: '1.0 Network Fundamentals', weight: '20%', vi: 'Nền tảng mạng, OSI/TCP-IP, thiết bị & Subnetting' },
        { id: 'd2', name: '2.0 Network Access', weight: '20%', vi: 'VLAN, Trunk 802.1Q, STP/RSTP & Wireless' },
        { id: 'd3', name: '3.0 IP Connectivity', weight: '25%', vi: 'Routing Fundamentals, Static Route & OSPFv2' },
        { id: 'd4', name: '4.0 IP Services', weight: '10%', vi: 'DHCP, NAT/PAT, DNS, NTP, SNMP & QoS' },
        { id: 'd5', name: '5.0 Security Fundamentals', weight: '15%', vi: 'ACL, Port Security, DHCP Snooping, AAA & VPN' },
        { id: 'd6', name: '6.0 Automation & Programmability', weight: '10%', vi: 'SDN, Control/Data Plane & REST APIs' }
      ]
    },

    lessons: [
      {
        id: 'ccna-01',
        order: 1,
        dayLabel: 'Day 1',
        domainId: 'd1',
        domainLabel: 'Domain 1: Network Fundamentals (20%)',
        title: 'Thiết bị mạng cốt lõi: Router, Switch, Firewall & Server',
        creator: "Jeremy's IT Lab",
        videoTitle: 'Free CCNA | Network Devices | Day 1 | CCNA 200-301 Complete Course',
        youtubeId: 'H8W9oMNSuwo',
        durationHint: '~34 phút',
        summary: 'Bài mở đầu chuỗi Free CCNA của Jeremy\'s IT Lab: làm quen với kiến trúc mạng doanh nghiệp, vai trò thực tế của Router, Switch, Firewall (NGFW) và Endpoints.',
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
              'Router Wi-Fi tại nhà (SOHO) thực chất là thiết bị gộp 4 chức năng: Router + Switch + Wireless AP + Firewall NAT cơ bản.'
            ]
          }
        ],
        cliCommands: [
          { cmd: 'show version', desc: 'Kiểm tra model thiết bị, phiên bản Cisco IOS và uptime' },
          { cmd: 'show ip interface brief', desc: 'Xem nhanh danh sách cổng, IP và trạng thái Up/Up' }
        ],
        examTips: [
          'Ký hiệu chuẩn Cisco trong đề thi: hộp vuông nhiều mũi tên 2 chiều là Switch, hình trụ tròn có 4 mũi tên vào/ra tâm là Router.',
          'Host-based Firewall chạy dưới dạng phần mềm trên Windows/Linux; Network Firewall (Cisco ASA/FTD) là thiết bị phần cứng đặt ở biên mạng.'
        ],
        exercises: [
          {
            prompt: 'Bài tập 1: Một văn phòng 3 tầng, mỗi tầng 30 máy tính cần dùng chung Server nội bộ và ra Internet qua cáp quang FTTH. Hãy thiết kế tối thiểu cần những loại thiết bị nào?',
            solution: 'Mỗi tầng đặt ít nhất 1 Switch 48-port (hoặc 2 Switch 24-port) gom 30 máy; đặt 1 Firewall/Router biên làm Default Gateway, chạy NAT và lọc truy cập Internet.'
          },
          {
            prompt: 'Bài tập 2: Giải thích khác biệt về Collision Domain và Broadcast Domain khi gắn 4 PC vào Switch Layer 2 so với gắn vào Hub.',
            solution: 'Với Hub: 4 PC chung 1 Collision Domain và 1 Broadcast Domain (dễ đụng độ). Với Switch Layer 2: mỗi cổng Switch là 1 Collision Domain riêng biệt, nhưng mặc định tất cả cổng vẫn chung 1 Broadcast Domain.'
          }
        ],
        quiz: [
          {
            q: 'Thiết bị nào cung cấp nhiều cổng Ethernet nhất để kết nối máy tính nhân viên trong mạng LAN?',
            options: ['Switch', 'Router', 'Modem DSL', 'Firewall biên'],
            answer: 0,
            explanation: 'Access Switch doanh nghiệp thường có 24 hoặc 48 cổng để đấu nối trực tiếp máy trạm.'
          },
          {
            q: 'Lệnh Cisco IOS nào tóm tắt nhanh trạng thái Up/Down và địa chỉ IP trên các cổng?',
            options: ['show mac address-table', 'show ip interface brief', 'show spanning-tree', 'show running-config'],
            answer: 1,
            explanation: '`show ip interface brief` hiển thị Interface, IP Address, Status (Layer 1) và Protocol (Layer 2).'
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
        id: 'ccna-02',
        order: 2,
        dayLabel: 'Day 3',
        domainId: 'd1',
        domainLabel: 'Domain 1: Network Fundamentals (20%)',
        title: 'Mô hình OSI & Bộ giao thức TCP/IP (Encapsulation)',
        creator: "Jeremy's IT Lab",
        videoTitle: 'Free CCNA | OSI Model & TCP/IP Suite | Day 3 | CCNA 200-301 Complete Course',
        youtubeId: 't-ai8JzhHuY',
        durationHint: '~34 phút',
        summary: 'Nền tảng giải thích cách dữ liệu di chuyển từ ứng dụng xuống dây cáp qua 7 tầng OSI và 4 tầng TCP/IP, chuẩn bị cho mọi bài Switch & Router phía sau.',
        theoryBlocks: [
          {
            heading: '1. Đối chiếu 7 tầng OSI & Bộ giao thức TCP/IP',
            bullets: [
              'Application / Presentation / Session (Layer 7–5): Tương tác trực tiếp với phần mềm người dùng (HTTP, HTTPS, DNS, SSH).',
              'Transport (Layer 4): TCP (tin cậy, 3-Way Handshake) & UDP (tốc độ cao, DNS/VoIP) — đơn vị Segment.',
              'Network / Internet (Layer 3): Đánh địa chỉ IPv4/IPv6 và định tuyến giữa các mạng — đơn vị Packet.',
              'Data Link (Layer 2) & Physical (Layer 1): Ethernet Switch dùng địa chỉ MAC (Frame) chuyển qua tín hiệu Bit trên cáp.'
            ]
          },
          {
            heading: '2. Đóng gói (Encapsulation) & Mở gói (De-encapsulation)',
            bullets: [
              'Bên gửi lần lượt gắn Header từ Layer 7 xuống Layer 1; Layer 2 gắn thêm cả Trailer FCS ở cuối Frame để kiểm tra lỗi.',
              'Switch đọc đến Layer 2 (MAC Header); Router xử lý tới Layer 3 (IP Header).'
            ]
          }
        ],
        cliCommands: [],
        examTips: [
          'Nhớ tên PDU từng tầng hay ra thi CCNA: Layer 4 = Segment, Layer 3 = Packet, Layer 2 = Frame, Layer 1 = Bits.',
          'Adjacent-layer interaction là giao tiếp giữa các tầng liền kề trên cùng 1 máy; Same-layer interaction là giao tiếp logic giữa cùng tầng ở máy gửi và máy nhận.'
        ],
        exercises: [
          {
            prompt: 'Bài tập 1: Sắp xếp thứ tự Đóng gói (Encapsulation) đúng từ lúc trình duyệt gửi HTTP GET cho tới khi phát xung điện lên dây cáp, ghi rõ PDU từng tầng.',
            solution: '1) Application Data (HTTP) → 2) TCP Segment (Layer 4) → 3) IP Packet (Layer 3) → 4) Ethernet Frame + FCS Trailer (Layer 2) → 5) Bits (Layer 1).'
          },
          {
            prompt: 'Bài tập 2: Gói tin đi từ Laptop qua Router R1 tới Web Server. Khi đi qua R1, IP nguồn/đích và MAC nguồn/đích thay đổi như thế nào?',
            solution: 'IP nguồn/đích giữ nguyên suốt hành trình (nếu không NAT). MAC nguồn/đích thay đổi ở từng chặng (hop-by-hop) mỗi khi đi qua Router.'
          }
        ],
        quiz: [
          {
            q: 'Đơn vị dữ liệu (PDU) ở Layer 2 (Data Link) trong mô hình OSI được gọi là gì?',
            options: ['Segment', 'Packet', 'Frame', 'Datagram'],
            answer: 2,
            explanation: 'Layer 2 đóng gói IP Packet thành Ethernet Frame (gắn MAC Header + Trailer FCS).'
          },
          {
            q: 'Tầng nào trong mô hình OSI chịu trách nhiệm thêm Trailer FCS để phát hiện lỗi truyền dẫn trên Ethernet?',
            options: ['Physical (Layer 1)', 'Data Link (Layer 2)', 'Network (Layer 3)', 'Transport (Layer 4)'],
            answer: 1,
            explanation: 'Data Link là tầng duy nhất vừa gắn Header vừa gắn Trailer (FCS).'
          },
          {
            q: 'Giao thức TCP và UDP nằm ở tầng nào của mô hình OSI?',
            options: ['Session (Layer 5)', 'Transport (Layer 4)', 'Network (Layer 3)', 'Application (Layer 7)'],
            answer: 1,
            explanation: 'TCP và UDP là hai giao thức cốt lõi của tầng Transport (Layer 4).'
          }
        ]
      },
      {
        id: 'ccna-03',
        order: 3,
        dayLabel: 'Day 11 (1)',
        domainId: 'd3',
        domainLabel: 'Domain 3: IP Connectivity (25%)',
        title: 'Nguyên lý Định tuyến: Routing Table & Longest Prefix Match',
        creator: "Jeremy's IT Lab",
        videoTitle: 'Free CCNA | Routing Fundamentals | Day 11 (part 1) | CCNA 200-301 Complete Course',
        youtubeId: 'aHwAm8GYbn8',
        durationHint: '~30 phút',
        summary: 'Nền tảng IP Routing trước khi cấu hình lệnh: hiểu cách Router tự sinh tuyến Connected (`C`) và Local (`L`), đọc bảng `show ip route` và quy tắc Longest Prefix Match.',
        theoryBlocks: [
          {
            heading: '1. Tuyến Connected (C) và Local (L) tự động',
            bullets: [
              'Ngay khi cấu hình IPv4 và `no shutdown` trên cổng Router, bảng định tuyến tự động thêm 2 dòng: `C` (mạng subnet gắn với cổng, ví dụ `/24`) và `L` (địa chỉ `/32` chính xác của cổng đó).',
              'Nếu không có tuyến đường khớp IP đích trong bảng định tuyến, Router sẽ HỦY (Drop) gói tin ngay lập tức.'
            ]
          },
          {
            heading: '2. Quy tắc tối thượng: Longest Prefix Match',
            bullets: [
              'Nếu một IP đích khớp đồng thời nhiều tuyến trong bảng định tuyến (ví dụ `10.1.1.0/24` và `10.1.1.0/26`), Router LUÔN chọn tuyến có prefix dài nhất (`/26` cụ thể hơn `/24`).',
              'Tuyến `0.0.0.0/0` (Default Route) có prefix `/0` ngắn nhất — chỉ dùng khi không khớp tuyến nào cụ thể hơn.'
            ]
          }
        ],
        cliCommands: [
          { cmd: 'show ip route', desc: 'Hiển thị toàn bộ bảng định tuyến của Router (C, L, S, O...)' }
        ],
        examTips: [
          'Đề thi CCNA hay bẫy thứ tự ưu tiên: Longest Prefix Match LUÔN được xét TRƯỚC Administrative Distance (AD) và Metric.',
          'Ký hiệu `L` trong `show ip route` luôn có Subnet Mask `/32` để nhận diện lưu lượng gửi tới chính IP của Router.'
        ],
        exercises: [
          {
            prompt: 'Bài tập 1: Bảng định tuyến có 3 dòng: `192.168.1.0/24`, `192.168.1.0/25`, và `192.168.1.128/26`. Gói tin có IP đích `192.168.1.140` sẽ đi theo tuyến nào?',
            solution: 'Điểm đích `.140` khớp cả `/24` và `192.168.1.128/26` (dải `.128`–`.191`), KHÔNG khớp `192.168.1.0/25` (`.0`–`.127`). Do `/26` dài hơn `/24` nên Router chọn `192.168.1.128/26`.'
          },
          {
            prompt: 'Bài tập 2: Bạn gán IP `10.0.5.1/24` lên cổng `G0/0` nhưng quên gõ `no shutdown`. Bảng `show ip route` có hiện tuyến `C 10.0.5.0/24` không?',
            solution: 'KHÔNG! Tuyến Connected (`C`) và Local (`L`) chỉ xuất hiện khi trạng thái interface là `up/up`.'
          }
        ],
        quiz: [
          {
            q: 'Trong lệnh `show ip route`, chữ cái `L` đại diện cho loại tuyến đường nào?',
            options: ['Loopback', 'Local (/32 IP của chính cổng Router)', 'Link-state OSPF', 'Longest Route'],
            answer: 1,
            explanation: '`L` (Local) là tuyến `/32` trỏ thẳng tới địa chỉ IP cấu hình trên interface của Router.'
          },
          {
            q: 'Router có 2 tuyến khớp IP đích `172.16.10.5`: tuyến A học qua Static (`/24`, AD 1) và tuyến B học qua OSPF (`/26`, AD 110). Router chọn tuyến nào?',
            options: ['Tuyến A vì Static AD=1 nhỏ hơn', 'Tuyến B vì /26 dài hơn /24 (Longest Prefix Match)', 'Cân bằng tải cả 2 tuyến', 'Hủy gói tin'],
            answer: 1,
            explanation: 'Longest Prefix Match luôn được ưu tiên hàng đầu trước khi so sánh Administrative Distance.'
          },
          {
            q: 'Nếu gói tin có IP đích không khớp bất kỳ tuyến đường nào kể cả Default Route, Router làm gì?',
            options: ['Flood ra mọi cổng như Switch', 'Giữ lại đợi ARP', 'Drop (hủy) gói tin', 'Tự hỏi hàng xóm qua OSPF'],
            answer: 2,
            explanation: 'Khác với Switch (flood Unknown Unicast), Router sẽ hủy ngay gói tin không có tuyến đường.'
          }
        ]
      },
      {
        id: 'ccna-04',
        order: 4,
        dayLabel: 'Day 11 (2)',
        domainId: 'd3',
        domainLabel: 'Domain 3: IP Connectivity (25%)',
        title: 'Định tuyến Tĩnh (Static Routing & Default Route)',
        creator: "Jeremy's IT Lab",
        videoTitle: 'Free CCNA | Static Routing | Day 11 (part 2) | CCNA 200-301 Complete Course',
        youtubeId: 'YCv4-_sMvYE',
        durationHint: '~30 phút',
        summary: 'Nối tiếp Day 11 Phần 1: cấu hình câu lệnh `ip route`, phân biệt Next-Hop IP vs Exit Interface, cấu hình Default Route ra Internet và Floating Static Route dự phòng.',
        theoryBlocks: [
          {
            heading: '1. Cú pháp `ip route` & Tuyến mặc định `0.0.0.0 0.0.0.0`',
            bullets: [
              '`ip route <network-id> <subnet-mask> <next-hop-ip>`: Chỉ định đường tới mạng ở xa thông qua IP của Router kế tiếp.',
              'Default Route (`ip route 0.0.0.0 0.0.0.0 <ISP-next-hop>`) đóng vai trò "Gateway of last resort" đẩy mọi lưu lượng Internet không có tuyến cụ thể.'
            ]
          },
          {
            heading: '2. Floating Static Route (Đường dự phòng)',
            bullets: [
              'Mặc định Static Route có Administrative Distance (AD) = 1. Nếu gắn thêm số AD lớn hơn OSPF (ví dụ AD = 115) ở cuối lệnh `ip route`, đường tĩnh sẽ ẩn đi khi OSPF còn sống và tự bật lên nếu OSPF đứt.'
            ]
          }
        ],
        cliCommands: [
          { cmd: 'ip route 192.168.20.0 255.255.255.0 10.0.12.2', desc: 'Tạo Static Route tới mạng 192.168.20.0/24 qua Next-Hop 10.0.12.2' },
          { cmd: 'ip route 0.0.0.0 0.0.0.0 203.0.113.1', desc: 'Cấu hình Default Route (S*) đẩy lưu lượng Internet ra ISP' },
          { cmd: 'ip route 192.168.20.0 255.255.255.0 10.0.13.2 120', desc: 'Floating Static Route (AD = 120 > OSPF 110) làm đường dự phòng' }
        ],
        examTips: [
          'Ký hiệu `S*` trong `show ip route` nghĩa là Static Default Route (`Candidate default`).',
          'Nhớ đảm bảo định tuyến 2 chiều (Forward & Return path): ping muốn thành công thì cả R1 cần route tới mạng R2 lẫn R2 cần route quay về mạng R1!'
        ],
        exercises: [
          {
            prompt: 'Bài tập 1: R1 (mạng LAN `192.168.1.0/24`) nối với R2 (mạng LAN `192.168.2.0/24`) qua link `10.0.12.0/30` (R1 `.1`, R2 `.2`). Viết 2 lệnh Static Route trên R1 và R2 để 2 LAN ping thông nhau.',
            solution: 'Trên R1: `ip route 192.168.2.0 255.255.255.0 10.0.12.2`. Trên R2: `ip route 192.168.1.0 255.255.255.0 10.0.12.1`.'
          },
          {
            prompt: 'Bài tập 2: Để Static Route chỉ hoạt động khi OSPF (AD = 110) bị mất kết nối, ta cần đặt Administrative Distance cho Floating Static Route tối thiểu là bao nhiêu?',
            solution: 'Phải đặt AD > 110 (ví dụ `111` hoặc `120`) ở cuối câu lệnh `ip route ... 120` để OSPF được ưu tiên lúc bình thường.'
          }
        ],
        quiz: [
          {
            q: 'Ký hiệu `S*` xuất hiện bên trái một dòng trong `show ip route` có ý nghĩa gì?',
            options: ['Static Route đang lỗi', 'Static Default Route (0.0.0.0/0)', 'Standard ACL Route', 'Secondary OSPF Route'],
            answer: 1,
            explanation: '`S` là Static và dấu `*` là Candidate Default.'
          },
          {
            q: 'Giá trị Administrative Distance mặc định của Static Route (khi dùng Next-Hop IP) là bao nhiêu?',
            options: ['0', '1', '90', '110'],
            answer: 1,
            explanation: 'Connected = 0, Static = 1.'
          },
          {
            q: 'Bạn cấu hình `ip route 10.2.0.0 255.255.0.0 192.168.1.2 130` trên Router đang chạy OSPF (AD 110). Điều gì xảy ra khi đường OSPF tới `10.2.0.0/16` bị đứt?',
            options: ['Floating Static Route tự động được cài vào bảng định tuyến', 'Router tắt nguồn', 'OSPF tự đổi AD thành 131', 'Gói tin lặp vô hạn'],
            answer: 0,
            explanation: 'Khi tuyến AD 110 biến mất, tuyến dự phòng AD 130 lập tức kích hoạt trong Routing Table.'
          }
        ]
      },
      {
        id: 'ccna-05',
        order: 5,
        dayLabel: 'Day 13',
        domainId: 'd1',
        domainLabel: 'Domain 1: Network Fundamentals (20%)',
        title: 'Chia mạng con IPv4 Subnetting (CIDR & Bước nhảy)',
        creator: "Jeremy's IT Lab",
        videoTitle: 'Free CCNA | Subnetting (Part 1) | Day 13 | CCNA 200-301 Complete Course',
        youtubeId: 'bQ8sdpGQu8c',
        durationHint: '~25 phút',
        summary: 'Phương pháp chia Subnet chuẩn thi CCNA từ Jeremy\'s IT Lab: tính nhanh Network Address, Broadcast Address, dải Host khả dụng và thiết kế CIDR không lãng phí IP.',
        theoryBlocks: [
          {
            heading: '1. Nguyên tắc mượn bit Host để chia Subnet',
            bullets: [
              'Mượn `s` bit từ phần Host tạo ra `2^s` mạng con (subnets).',
              'Số host dùng được mỗi mạng con = `2^h - 2` (với `h` là số bit 0 còn lại, trừ Network ID và Broadcast).'
            ]
          },
          {
            heading: '2. Bảng bước nhảy & Tìm Subnet chứa IP',
            bullets: [
              'Bước nhảy tại Octet đang chia = `256 - Mask tại Octet đó` (hoặc `2^(32 - prefix)` ở Octet cuối `/25.. /30`).',
              'Ví dụ `/26` (`255.255.255.192`) có bước nhảy `64`: các mạng con lần lượt `.0`, `.64`, `.128`, `.192`.'
            ]
          }
        ],
        cliCommands: [
          { cmd: 'interface g0/0\n ip address 192.168.10.65 255.255.255.192\n no shutdown', desc: 'Gán địa chỉ Gateway đầu tiên của subnet 192.168.10.64/26' }
        ],
        examTips: [
          'Học thuộc nhanh mặt nạ `/25`–`/30`: `/25=.128`, `/26=.192`, `/27=.224`, `/28=.240`, `/29=.248`, `/30=.252`.',
          'Trong 1 mạng con bất kỳ: Network ID luôn là số CHẴN, Broadcast IP luôn là số LẺ (đối với các subnet đến `/30`).'
        ],
        exercises: [
          {
            prompt: 'Bài tập 1: Cho `192.168.10.75/26`. Tìm Network ID, dải Host khả dụng và Broadcast Address (có thể kiểm chứng bằng Công cụ Subnetting trong app).',
            solution: '`/26` = `.192`, bước nhảy `64` (`.0`, `.64`, `.128`, `.192`). Vì 75 thuộc [64..127] nên Network = `192.168.10.64`, Host = `.65`–`.126`, Broadcast = `192.168.10.127`.'
          },
          {
            prompt: 'Bài tập 2: Phòng kế toán cần 28 địa chỉ IP cho máy tính. Từ dải `172.16.5.0/24`, prefix nào đủ cho 28 host mà tiết kiệm IP nhất?',
            solution: '`2^4 - 2 = 14` (thiếu), `2^5 - 2 = 30` (đủ 28!). Vậy giữ lại 5 bit Host → `32 - 5 = /27` (`255.255.255.224`).'
          }
        ],
        quiz: [
          {
            q: 'Một subnet `/27` cung cấp tối đa bao nhiêu địa chỉ IP khả dụng cho thiết bị (usable hosts)?',
            options: ['14', '30', '32', '62'],
            answer: 1,
            explanation: '`/27` còn 5 bit host → `2^5 - 2 = 30` host dùng được.'
          },
          {
            q: 'Địa chỉ Broadcast của mạng `10.10.10.32/28` là gì?',
            options: ['10.10.10.47', '10.10.10.48', '10.10.10.63', '10.10.10.255'],
            answer: 0,
            explanation: '`/28` bước nhảy 16 → subnet kế tiếp `.48`, nên Broadcast là `.47`.'
          },
          {
            q: 'Để nối trực tiếp 2 Router (Point-to-Point) mà tiết kiệm tối đa địa chỉ IPv4 truyền thống, prefix nào hay dùng nhất?',
            options: ['/24', '/28', '/29', '/30'],
            answer: 3,
            explanation: '`/30` cung cấp đúng `2^2 - 2 = 2` địa chỉ khả dụng cho 2 đầu Router.'
          }
        ]
      },
      {
        id: 'ccna-06',
        order: 6,
        dayLabel: 'Day 16',
        domainId: 'd2',
        domainLabel: 'Domain 2: Network Access (20%)',
        title: 'VLANs (Part 1) & Phân đoạn mạng nội bộ LAN',
        creator: "Jeremy's IT Lab",
        videoTitle: 'Free CCNA | VLANs (Part 1) | Day 16 | CCNA 200-301 Complete Course',
        youtubeId: 'cjFzOnm6u1g',
        durationHint: '~30 phút',
        summary: 'Cách chia Switch vật lý thành nhiều Broadcast Domain tách biệt bằng VLAN, gán Access Port và hiểu nền tảng chuẩn bị cho Trunking 802.1Q.',
        theoryBlocks: [
          {
            heading: '1. Tại sao phải chia VLAN?',
            bullets: [
              'Mặc định toàn bộ cổng Switch nằm chung VLAN 1 → mọi gói Broadcast (ARP/DHCP) tràn ngập toàn công ty và không tách biệt phòng ban.',
              'Mỗi VLAN tạo một Broadcast Domain riêng và tương ứng với một IP Subnet độc lập (ví dụ VLAN 10 Sales, VLAN 20 IT).'
            ]
          },
          {
            heading: '2. Access Port vs Trunk Port (802.1Q)',
            bullets: [
              'Access Port chỉ thuộc 1 VLAN duy nhất và nối xuống thiết bị đầu cuối (PC, Printer); Frame không mang thẻ VLAN.',
              'Trunk Port mang lưu lượng nhiều VLAN giữa Switch–Switch hoặc Switch–Router nhờ chèn Tag IEEE 802.1Q (4 byte).'
            ]
          }
        ],
        cliCommands: [
          { cmd: 'vlan 10\n name SALES\nvlan 20\n name IT_ADMIN', desc: 'Tạo VLAN 10 và VLAN 20 trên Switch Cisco' },
          { cmd: 'interface range g0/1 - 12\n switchport mode access\n switchport access vlan 10', desc: 'Gán cổng Access vào VLAN 10' },
          { cmd: 'show vlan brief', desc: 'Kiểm tra danh sách VLAN và cổng thành viên' }
        ],
        examTips: [
          'Native VLAN mặc định là VLAN 1; đề thi yêu cầu bảo mật luôn đổi Native VLAN sang VLAN riêng không dùng và khớp nhau hai đầu Trunk.',
          'Hai PC khác VLAN muốn giao tiếp bắt buộc phải đi qua thiết bị Layer 3 (Router-on-a-Stick hoặc Switch Layer 3 SVI).'
        ],
        exercises: [
          {
            prompt: 'Bài tập 1: Bạn gõ `switchport access vlan 30` trên `Fa0/5` khi chưa tạo VLAN 30 trước. Cisco Switch xử lý thế nào?',
            solution: 'Cisco IOS tự động tạo VLAN 30 (`VLAN0030`) và gán `Fa0/5` vào đó. Kiểm tra bằng `show vlan brief`.'
          },
          {
            prompt: 'Bài tập 2: Viết các lệnh tạo VLAN 50 (`ENG`) và gán `Gi0/1`, `Gi0/2` làm Access Port cho VLAN 50.',
            solution: '`configure terminal` → `vlan 50` → `name ENG` → `interface range gi0/1 - 2` → `switchport mode access` → `switchport access vlan 50` → `end`.'
          }
        ],
        quiz: [
          {
            q: 'Trong header Ethernet IEEE 802.1Q, thẻ (Tag) VLAN có kích thước bao nhiêu byte?',
            options: ['2 byte', '4 byte', '8 byte', '12 byte'],
            answer: 1,
            explanation: 'Tag 802.1Q dài 4 byte được chèn vào Ethernet Frame trên đường Trunk.'
          },
          {
            q: 'Dải Normal Range VLAN trên Cisco IOS nằm từ số mấy đến số mấy?',
            options: ['1 – 255', '1 – 1005', '1006 – 4094', '1 – 4094'],
            answer: 1,
            explanation: 'Normal Range là 1–1005; Extended Range là 1006–4094.'
          },
          {
            q: 'Tính năng nào bắt buộc để PC ở VLAN 10 ping được tới Server ở VLAN 20?',
            options: ['Spanning Tree', 'EtherChannel', 'Inter-VLAN Routing (Layer 3)', 'PortFast'],
            answer: 2,
            explanation: 'VLAN tách Broadcast Domain ở Layer 2 nên bắt buộc phải định tuyến Layer 3 giữa các VLAN.'
          }
        ]
      },
      {
        id: 'ccna-07',
        order: 7,
        dayLabel: 'Day 20',
        domainId: 'd2',
        domainLabel: 'Domain 2: Network Access (20%)',
        title: 'Spanning Tree Protocol (STP) & Chống lặp Layer 2',
        creator: "Jeremy's IT Lab",
        videoTitle: 'Free CCNA | Spanning Tree Protocol (Part 1) | Day 20 | CCNA 200-301 Complete Course',
        youtubeId: 'j-bK-EFt9cY',
        durationHint: '~35 phút',
        summary: 'Cách STP ngăn Broadcast Storm & MAC Flapping khi đấu dây dự phòng giữa nhiều Switch: bầu chọn Root Bridge, Root Port và trạng thái Blocking/Forwarding.',
        theoryBlocks: [
          {
            heading: '1. Thảm họa Layer 2 Loop khi không có STP',
            bullets: [
              'Ethernet Frame không có trường TTL như gói IP → Broadcast lặp vĩnh viễn thành Broadcast Storm làm sập mạng và gây MAC Table Flapping.'
            ]
          },
          {
            heading: '2. Bầu Root Bridge & Vai trò cổng STP',
            bullets: [
              'Switch trao đổi BPDU mỗi 2s để bầu 1 Root Bridge có Bridge ID thấp nhất (Priority + MAC; Priority mặc định = 32768).',
              'Các Switch còn lại chọn 1 Root Port gần Root nhất (Root Path Cost nhỏ nhất) và khóa cổng thừa về Blocking/Alternate.'
            ]
          }
        ],
        cliCommands: [
          { cmd: 'spanning-tree mode rapid-pvst', desc: 'Dùng Rapid PVST+ (802.1w) hội tụ nhanh ~1–2 giây' },
          { cmd: 'spanning-tree vlan 10 root primary', desc: 'Ép Switch làm Root Bridge chính cho VLAN 10' },
          { cmd: 'show spanning-tree', desc: 'Xem Root Bridge và trạng thái Root/Designated/Alternate của từng cổng' }
        ],
        examTips: [
          'Cổng cắm PC nên bật `spanning-tree portfast` và `spanning-tree bpduguard enable` để lên mạng ngay và chặn cắm nhầm Switch lạ.',
          'Bầu Root Bridge / Root Port luôn ưu tiên giá trị THẤP HƠN (Priority thấp thắng, Cost thấp thắng, MAC thấp thắng).'
        ],
        exercises: [
          {
            prompt: 'Bài tập 1: SW1 có Priority 32768, MAC `0001.1111.1111`; SW2 có Priority 24576, MAC `0009.9999.9999`. Switch nào thắng làm Root Bridge?',
            solution: 'SW2 thắng vì so sánh Bridge Priority trước (`24576 < 32768`).'
          },
          {
            prompt: 'Bài tập 2: So sánh tốc độ hội tụ của 802.1D (Classic STP) với 802.1w (RSTP).',
            solution: '802.1D mất 30–50 giây qua Blocking → Listening → Learning → Forwarding; 802.1w RSTP bỏ Listening và hội tụ chỉ trong ~1–2 giây (Discarding, Learning, Forwarding).'
          }
        ],
        quiz: [
          {
            q: 'Giá trị STP Bridge Priority mặc định (chưa cộng VLAN ID) trên Switch Cisco là bao nhiêu?',
            options: ['4096', '16384', '32768', '65535'],
            answer: 2,
            explanation: 'Priority mặc định là 32768 (với PVST+ VLAN 1 hiển thị 32769).'
          },
          {
            q: 'Tại sao Layer 2 Loop nguy hiểm hơn Layer 3 Routing Loop?',
            options: ['Switch không có IP', 'Ethernet Frame không có trường TTL nên lặp vĩnh viễn', 'Cáp đồng chạy chậm', 'Router tự reset'],
            answer: 1,
            explanation: 'IP Packet có TTL tự giảm và tự hủy về 0, còn Ethernet Frame không có TTL.'
          },
          {
            q: 'Tính năng nào khóa ngay cổng Access PortFast về `err-disabled` nếu nhận phải BPDU?',
            options: ['Root Guard', 'Loop Guard', 'BPDU Guard', 'DHCP Snooping'],
            answer: 2,
            explanation: 'BPDU Guard bảo vệ cổng PortFast bằng cách tắt cổng ngay khi phát hiện Switch lạ cắm vào.'
          }
        ]
      },
      {
        id: 'ccna-08',
        order: 8,
        dayLabel: 'Day 26',
        domainId: 'd3',
        domainLabel: 'Domain 3: IP Connectivity (25%)',
        title: 'Định tuyến Động OSPF (LSA, LSDB & Dijkstra SPF)',
        creator: "Jeremy's IT Lab",
        videoTitle: 'Free CCNA | OSPF Part 1 | Day 26 | CCNA 200-301 Complete Course',
        youtubeId: 'pvuaoJ9YzoI',
        durationHint: '~28 phút',
        summary: 'Nâng cấp từ Static Routing (Day 11) sang giao thức định tuyến động OSPF: tự phát hiện hàng xóm, đồng bộ bản đồ LSDB và tự tính lại đường đi khi đứt cáp.',
        theoryBlocks: [
          {
            heading: '1. Cơ chế Link-State của OSPFv2',
            bullets: [
              'Router gửi gói Hello tới Multicast `224.0.0.5` để thiết lập kết nghĩa Neighbor (FULL).',
              'Đồng bộ bản đồ Topology (LSDB) qua các gói LSA, sau đó chạy thuật toán Dijkstra SPF tính đường có tổng Metric Cost nhỏ nhất.'
            ]
          },
          {
            heading: '2. Wildcard Mask & Công thức OSPF Cost',
            bullets: [
              'Lệnh `network <IP> <Wildcard-Mask> area 0` kích hoạt OSPF trên interface khớp dải IP (Wildcard = `255.255.255.255 - Subnet Mask`).',
              'OSPF Cost = Reference Bandwidth (mặc định 100 Mbps) / Interface Bandwidth.'
            ]
          }
        ],
        cliCommands: [
          { cmd: 'router ospf 1\n router-id 1.1.1.1\n network 10.0.12.0 0.0.0.3 area 0\n passive-interface g0/1', desc: 'Cấu hình OSPF Area 0, đặt Router ID và bật passive-interface xuống LAN' },
          { cmd: 'show ip ospf neighbor\nshow ip route ospf', desc: 'Kiểm tra Neighbor FULL và bảng định tuyến OSPF' }
        ],
        examTips: [
          'Nhớ Administrative Distance (AD): Connected = 0, Static = 1, EIGRP = 90, OSPF = 110, RIP = 120.',
          'Đổi `auto-cost reference-bandwidth 1000` (hoặc `10000`) đồng nhất trên mọi Router để phân biệt được cổng 1 Gbps nhanh hơn 100 Mbps.'
        ],
        exercises: [
          {
            prompt: 'Bài tập 1: R1 và R2 nối nhau bằng mạng `10.1.1.0/30`. Viết câu lệnh `network` chuẩn trong `router ospf 1` cho Area 0.',
            solution: 'Mask `/30` = `.252` → Wildcard = `0.0.0.3`. Lệnh chuẩn: `network 10.1.1.0 0.0.0.3 area 0`.'
          },
          {
            prompt: 'Bài tập 2: Cùng prefix `/24`, Router nhận được 1 đường qua OSPF (AD 110) và 1 đường qua Static (AD 1). Router cài tuyến nào vào Routing Table?',
            solution: 'Chọn Static Route vì Administrative Distance nhỏ hơn (`1 < 110`).'
          }
        ],
        quiz: [
          {
            q: 'Administrative Distance (AD) mặc định của OSPFv2 trên Cisco IOS là bao nhiêu?',
            options: ['90', '100', '110', '120'],
            answer: 2,
            explanation: 'OSPF có AD mặc định là 110.'
          },
          {
            q: 'Wildcard Mask ứng với Subnet Mask `255.255.255.224` (`/27`) là gì?',
            options: ['0.0.0.31', '0.0.0.32', '0.0.0.63', '0.0.0.15'],
            answer: 0,
            explanation: '`255 - 224 = 31`, nên Wildcard Mask là `0.0.0.31`.'
          },
          {
            q: 'Lệnh nào chặn gửi OSPF Hello ra cổng nối PC mà vẫn quảng bá subnet của cổng đó vào OSPF?',
            options: ['no auto-summary', 'passive-interface g0/0', 'shutdown', 'ip ospf cost 1'],
            answer: 1,
            explanation: '`passive-interface` ngừng gửi Hello trên cổng LAN nhưng vẫn quảng bá mạng của cổng đó.'
          }
        ]
      },
      {
        id: 'ccna-09',
        order: 9,
        dayLabel: 'Day 34',
        domainId: 'd5',
        domainLabel: 'Domain 5: Security Fundamentals (15%)',
        title: 'Access Control Lists (ACL): Standard ACL & Quy tắc lọc gói',
        creator: "Jeremy's IT Lab",
        videoTitle: 'Free CCNA | Standard ACLs | Day 34 | CCNA 200-301 Complete Course',
        youtubeId: 'z023_eRUtSo',
        durationHint: '~37 phút',
        summary: 'Bước sang mảng bảo mật và lọc lưu lượng: thứ tự khớp Top-Down, bẫy Implicit Deny ngầm định và vị trí đặt Standard ACL so với Extended ACL.',
        theoryBlocks: [
          {
            heading: '1. Nguyên tắc xử lý Top-Down & Implicit Deny',
            bullets: [
              'Router kiểm tra từng dòng ACE từ trên xuống và dừng ở dòng khớp đầu tiên (First Match).',
              'Cuối mỗi ACL luôn có dòng ẩn `deny any` (Implicit Deny) — quên `permit any` ở cuối sẽ chặn toàn bộ traffic còn lại.'
            ]
          },
          {
            heading: '2. Standard ACL (1–99) vs Extended ACL (100–199)',
            bullets: [
              'Standard ACL chỉ kiểm tra Source IP → đặt càng GẦN ĐÍCH (Destination) càng tốt.',
              'Extended ACL lọc theo Source IP, Destination IP, Protocol và Port → đặt càng GẦN NGUỒN (Source) càng tốt.'
            ]
          }
        ],
        cliCommands: [
          { cmd: 'access-list 10 deny 192.168.1.50 0.0.0.0\naccess-list 10 permit any', desc: 'Chặn IP 192.168.1.50 và cho phép các IP khác' },
          { cmd: 'interface g0/1\n ip access-group 10 out', desc: 'Áp ACL 10 chiều Outbound trên cổng g0/1' },
          { cmd: 'show access-lists', desc: 'Xem các dòng ACL và số gói tin matches' }
        ],
        examTips: [
          'Áp ACL lên interface dùng `ip access-group <id> in|out`; áp lên cổng VTY SSH/Telnet dùng `access-class <id> in`.',
          'Mỗi cổng gắn được tối đa 1 ACL mỗi chiều (`in` / `out`) cho từng giao thức IPv4.'
        ],
        exercises: [
          {
            prompt: 'Bài tập 1: Bạn viết `access-list 20 deny host 10.0.0.5` và áp `ip access-group 20 in` (không thêm dòng nào nữa). PC `10.0.0.6` có đi qua được không?',
            solution: 'KHÔNG! Vì dòng ẩn `deny any` ở cuối ACL 20 chặn luôn mọi IP khác. Phải thêm `access-list 20 permit any`.'
          },
          {
            prompt: 'Bài tập 2: Cần chặn PC `192.168.1.10` truy cập HTTPS (Port 443) tới Server `10.10.10.100`, nhưng vẫn cho Ping/SSH. Nên dùng loại ACL nào và đặt ở đâu?',
            solution: 'Dùng Extended ACL (lọc cả IP nguồn, IP đích và Port TCP 443) và đặt càng gần nguồn (`192.168.1.10`) càng tốt.'
          }
        ],
        quiz: [
          {
            q: 'Theo khuyến nghị của Cisco, Standard ACL nên được đặt ở vị trí nào?',
            options: ['Càng gần nguồn (Source)', 'Càng gần đích (Destination)', 'Chỉ đặt trên cổng Loopback', 'Chỉ đặt trên Switch Access'],
            answer: 1,
            explanation: 'Standard ACL chỉ đọc IP nguồn nên phải đặt gần đích để tránh chặn nhầm sang mạng khác.'
          },
          {
            q: 'Điều gì xảy ra nếu gói tin không khớp với bất kỳ dòng nào bạn tự viết trong ACL?',
            options: ['Mặc định được permit', 'Router gửi ICMP Redirect', 'Bị chặn bởi Implicit Deny ngầm định', 'Chuyển sang ACL tiếp theo'],
            answer: 2,
            explanation: 'Mọi ACL kết thúc bằng dòng `deny any` ẩn.'
          },
          {
            q: 'Lệnh nào gắn ACL 10 lên cổng `G0/0` để lọc gói tin đi VÀO Router?',
            options: ['access-class 10 in', 'ip access-group 10 in', 'ip access-list 10 in', 'switchport acl 10 in'],
            answer: 1,
            explanation: 'Interface dùng `ip access-group`; Line VTY dùng `access-class`.'
          }
        ]
      },
      {
        id: 'ccna-10',
        order: 10,
        dayLabel: 'Day 39',
        domainId: 'd4',
        domainLabel: 'Domain 4: IP Services (10%)',
        title: 'Dịch vụ DHCP: Quy trình DORA 4 bước & DHCP Relay',
        creator: "Jeremy's IT Lab",
        videoTitle: 'Free CCNA | DHCP | Day 39 | CCNA 200-301 Complete Course',
        youtubeId: 'hzkleGAC2_Y',
        durationHint: '~36 phút',
        summary: 'Cách cấp phát IP, Subnet Mask, Gateway và DNS tự động trong mạng doanh nghiệp (DORA), cấu hình Cisco Router làm DHCP Server và `ip helper-address` qua khác mạng.',
        theoryBlocks: [
          {
            heading: '1. Quy trình 4 bước DORA (UDP 67 / 68)',
            bullets: [
              '1) Discover (Client Broadcast) → 2) Offer (Server đề nghị IP) → 3) Request (Client xác nhận chọn) → 4) Acknowledge / ACK (Server cấp phép + Lease Time).'
            ]
          },
          {
            heading: '2. DHCP Relay Agent (`ip helper-address`)',
            bullets: [
              'Gói Discover là Broadcast nên Router chặn lại. Dùng `ip helper-address <IP-DHCP-Server>` trên cổng Gateway LAN để chuyển thành Unicast gửi tới DHCP Server ở subnet khác.'
            ]
          }
        ],
        cliCommands: [
          { cmd: 'ip dhcp excluded-address 192.168.10.1 192.168.10.10\nip dhcp pool LAN_POOL\n network 192.168.10.0 255.255.255.0\n default-router 192.168.10.1\n dns-server 8.8.8.8', desc: 'Cấu hình Router làm DHCP Server cấp phát mạng 192.168.10.0/24' },
          { cmd: 'interface g0/0\n ip helper-address 10.0.99.10', desc: 'Bật DHCP Relay chuyển tiếp qua khác subnet' }
        ],
        examTips: [
          'Server lắng nghe UDP port 67, Client nhận UDP port 68.',
          'Luôn loại trừ IP tĩnh (Gateway, Server, Printer) bằng `ip dhcp excluded-address` trước khi tạo DHCP Pool.'
        ],
        exercises: [
          {
            prompt: 'Bài tập 1: PC ở VLAN 10 (`192.168.10.0/24`) không xin được IP từ DHCP Server `10.50.0.10` ở VLAN 99 dù các tuyến đường đã thông. Cần thêm lệnh gì và ở đâu?',
            solution: 'Vào cổng Gateway của VLAN 10 (`G0/0` hoặc `G0/0.10` / `Vlan 10`) và cấu hình `ip helper-address 10.50.0.10`.'
          },
          {
            prompt: 'Bài tập 2: Nêu thứ tự 4 bước DORA và cho biết bước nào là Client Broadcast?',
            solution: 'Discover → Offer → Request → ACK. Cả Discover và Request ban đầu đều gửi dưới dạng Broadcast để các Server trong LAN nghe thấy.'
          }
        ],
        quiz: [
          {
            q: 'Cặp cổng nguồn và cổng đích UDP khi Client gửi gói DHCP Discover là gì?',
            options: ['67 → 68', '68 → 67', '53 → 53', '69 → 68'],
            answer: 1,
            explanation: 'Client dùng UDP 68 gửi tới Server lắng nghe trên UDP 67.'
          },
          {
            q: 'Lệnh đặt trên cổng Gateway của Router để chuyển tiếp DHCP sang Server ở subnet khác là gì?',
            options: ['ip dhcp relay', 'ip helper-address <IP>', 'ip forward-protocol', 'service dhcp'],
            answer: 1,
            explanation: '`ip helper-address` đổi Broadcast DHCP thành Unicast tới địa chỉ DHCP Server.'
          },
          {
            q: 'Để tránh DHCP Server cấp nhầm IP `.1` đến `.20` đã gán cho Router/Switch, dùng lệnh nào?',
            options: ['ip dhcp conflict logging', 'ip dhcp excluded-address', 'deny ip 192.168.1.1', 'default-router exclude'],
            answer: 1,
            explanation: '`ip dhcp excluded-address <start> <end>` giữ lại dải IP tĩnh.'
          }
        ]
      },
      {
        id: 'ccna-11',
        order: 11,
        dayLabel: 'Day 44',
        domainId: 'd4',
        domainLabel: 'Domain 4: IP Services (10%)',
        title: 'NAT / PAT: Inside/Outside Local & Global, NAT Overload',
        creator: "Jeremy's IT Lab",
        videoTitle: 'Free CCNA | NAT (Part 1) | Day 44 | CCNA 200-301 Complete Course',
        youtubeId: '2TZCfTgopeg',
        durationHint: '~30 phút',
        summary: 'Chuyển đổi địa chỉ IPv4 giữa mạng nội bộ Private và Internet Public: phân biệt 4 khái niệm Local/Global và cấu hình Static NAT, Dynamic NAT, PAT.',
        theoryBlocks: [
          {
            heading: '1. 4 Thuật ngữ NAT hay gặp nhất trong CCNA',
            bullets: [
              'Inside Local: IP Private thực của máy nội bộ (`192.168.1.10`).',
              'Inside Global: IP Public đại diện cho máy nội bộ khi đi ra Internet (`203.0.113.5`).',
              'Outside Global: IP Public thực của máy chủ đích (`8.8.8.8`).'
            ]
          },
          {
            heading: '2. Static NAT (1-1) vs PAT / Overload (Nhiều-1)',
            bullets: [
              'Static NAT ánh xạ 1-1 cố định cho Server công ty; PAT (NAT Overload) dùng số Port để hàng nghìn PC dùng chung 1 IP WAN.'
            ]
          }
        ],
        cliCommands: [
          { cmd: 'interface g0/0\n ip nat inside\ninterface g0/1\n ip nat outside', desc: 'Xác định đúng cổng Inside (LAN) và Outside (WAN)' },
          { cmd: 'ip nat inside source static 192.168.1.100 203.0.113.5', desc: 'Static NAT 1-1 cho Web Server' },
          { cmd: 'show ip nat translations', desc: 'Kiểm tra bảng ánh xạ NAT đang chạy' }
        ],
        examTips: [
          'Lỗi hay gặp nhất: quên gắn `ip nat inside` và `ip nat outside` trên hai interface của Router biên.',
          'Kết hợp kiến thức ACL vừa học ở Day 34 để lọc những IP Private nào được phép NAT ra ngoài qua PAT.'
        ],
        exercises: [
          {
            prompt: 'Bài tập 1: PC `192.168.1.25` truy cập `1.1.1.1` qua Router biên có IP WAN `14.161.20.5` đang chạy PAT. Xác định Inside Local, Inside Global, Outside Global.',
            solution: 'Inside Local = `192.168.1.25`; Inside Global = `14.161.20.5`; Outside Global = `1.1.1.1`.'
          },
          {
            prompt: 'Bài tập 2: 100 nhân viên dùng chung 1 đường truyền Internet chỉ được cấp 1 IP Public duy nhất. Phải chọn loại NAT nào và từ khóa cuối lệnh là gì?',
            solution: 'Chọn PAT (Dynamic NAT Overload) với từ khóa `overload` ở cuối câu lệnh `ip nat inside source list ... interface ... overload`.'
          }
        ],
        quiz: [
          {
            q: 'Địa chỉ IP Private của PC nội bộ TRƯỚC khi được Router dịch sang IP Public được gọi là gì?',
            options: ['Inside Global', 'Inside Local', 'Outside Local', 'Outside Global'],
            answer: 1,
            explanation: 'Inside Local là IP thực của thiết bị trong mạng nội bộ trước NAT.'
          },
          {
            q: 'Từ khóa bắt buộc ở cuối lệnh để bật PAT (nhiều máy dùng chung 1 IP Public) là gì?',
            options: ['static', 'dynamic', 'overload', 'pat-enable'],
            answer: 2,
            explanation: 'Từ khóa `overload` bật Port Address Translation.'
          },
          {
            q: 'Lệnh nào kiểm tra bảng các phiên NAT đang hoạt động trên Router Cisco?',
            options: ['show nat table', 'show ip nat translations', 'show access-lists', 'show ip route nat'],
            answer: 1,
            explanation: '`show ip nat translations` hiển thị chi tiết từng phiên NAT.'
          }
        ]
      },
      {
        id: 'ccna-12',
        order: 12,
        dayLabel: 'Day 59',
        domainId: 'd6',
        domainLabel: 'Domain 6: Automation & Programmability (10%)',
        title: 'Tự động hóa mạng & SDN (Data / Control / Management Plane)',
        creator: "Jeremy's IT Lab",
        videoTitle: 'Intro to Network Automation | CCNA 200-301 Day 59 (part 1)',
        youtubeId: '4tsBgMCPVuc',
        durationHint: '~30 phút',
        summary: 'Chuyển sang Domain 6: hiểu tại sao hạ tầng mạng hiện đại chuyển sang SDN Controller, phân tách 3 mặt phẳng Data / Control / Management Plane và vai trò Northbound/Southbound API.',
        theoryBlocks: [
          {
            heading: '1. Ba mặt phẳng (Planes) bên trong thiết bị mạng',
            bullets: [
              'Data Plane (Forwarding): Đẩy gói tin từ cổng vào sang cổng ra cực nhanh theo CAM Table / FIB / ASIC.',
              'Control Plane: Bộ não học đường đi (OSPF, STP, ARP) để nạp cho Data Plane.',
              'Management Plane: Quản trị và giám sát thiết bị (SSH, SNMP, Syslog, RESTCONF).'
            ]
          },
          {
            heading: '2. Kiến trúc SDN Controller & Northbound / Southbound APIs',
            bullets: [
              'SDN tập trung Control Plane về một Controller trung tâm (như Cisco Catalyst Center / DNA Center).',
              'Northbound API (REST) nối ứng dụng Python/Automation với Controller; Southbound API (NETCONF, RESTCONF, OpenFlow) đẩy cấu hình xuống Switch/Router.'
            ]
          }
        ],
        cliCommands: [],
        examTips: [
          'Nhớ phân biệt hướng: Northbound đi LÊN ứng dụng điều khiển / script người dùng; Southbound đi XUỐNG các thiết bị Switch/Router.',
          'Traditional Network xử lý Control Plane phân tán trên từng thiết bị; SDN tập trung hóa Control Plane về Controller.'
        ],
        exercises: [
          {
            prompt: 'Bài tập 1: Phân loại các hoạt động vào đúng Plane (Data / Control / Management): a) Switch forward Frame theo MAC; b) Router trao đổi OSPF Hello; c) Admin SSH vào Router.',
            solution: 'a) Data Plane; b) Control Plane; c) Management Plane.'
          },
          {
            prompt: 'Bài tập 2: Giữa Controller và các Switch vật lý phía dưới gọi là API hướng nào? Cho 2 ví dụ giao thức ở hướng này.',
            solution: 'Southbound Interface (SBI). Ví dụ: NETCONF, RESTCONF, OpenFlow, OpFlex.'
          }
        ],
        quiz: [
          {
            q: 'Giao diện API kết nối giữa SDN Controller và ứng dụng quản lý / Python script phía trên gọi là gì?',
            options: ['Southbound API', 'Northbound API', 'East-West API', 'Console Port'],
            answer: 1,
            explanation: 'Northbound API hướng từ SDN Controller lên ứng dụng phía trên.'
          },
          {
            q: 'Hoạt động đẩy gói tin từ cổng này sang cổng kia dựa trên bảng định tuyến CEF/FIB nằm ở mặt phẳng nào?',
            options: ['Data Plane', 'Control Plane', 'Management Plane', 'Application Layer'],
            answer: 0,
            explanation: 'Data Plane (Forwarding Plane) trực tiếp chuyển tiếp từng gói tin.'
          },
          {
            q: 'Giao thức quản trị SSH và SNMP thuộc mặt phẳng nào của thiết bị mạng?',
            options: ['Data Plane', 'Control Plane', 'Management Plane', 'Physical Plane'],
            answer: 2,
            explanation: 'SSH, Telnet, SNMP, Syslog thuộc Management Plane dùng để cấu hình & giám sát.'
          }
        ]
      },
      {
        id: 'ccna-13',
        order: 13,
        dayLabel: 'Day 61',
        domainId: 'd6',
        domainLabel: 'Domain 6: Automation & Programmability (10%)',
        title: 'REST APIs, CRUD HTTP Methods & Dữ liệu JSON',
        creator: "Jeremy's IT Lab",
        videoTitle: 'Free CCNA | REST APIs | Day 61 | CCNA 200-301 Complete Course',
        youtubeId: 'Luei0p-2h10',
        durationHint: '~30 phút',
        summary: 'Bài kết nối trực tiếp với Day 59: hiểu cách script Python và phần mềm tự động hóa giao tiếp với SDN Controller qua HTTP REST API (GET, POST, PUT, DELETE) và định dạng JSON.',
        theoryBlocks: [
          {
            heading: '1. Đối chiếu CRUD và HTTP Methods trong REST API',
            bullets: [
              'Create → `POST`: Tạo mới tài nguyên cấu hình.',
              'Read → `GET`: Đọc thông tin (ví dụ danh sách thiết bị, trạng thái cổng).',
              'Update → `PUT` (cập nhật toàn bộ) / `PATCH` (cập nhật một phần); Delete → `DELETE`.'
            ]
          },
          {
            heading: '2. Dữ liệu JSON & Xác thực REST',
            bullets: [
              'JSON biểu diễn object bằng `{ "key": "value" }` và mảng bằng `[ ... ]` — rất nhẹ và được Python/JS đọc trực tiếp.',
              'RESTful dùng HTTP/HTTPS Stateless và hay xác thực bằng Bearer Token trong Header (`Authorization: Bearer <token>`).'
            ]
          }
        ],
        cliCommands: [
          { cmd: 'GET /dna/intent/api/v1/network-device HTTP/1.1\nHost: sandboxdnac.cisco.com\nX-Auth-Token: <token>', desc: 'Gọi Northbound REST API lấy danh sách thiết bị từ Cisco DNA Center' }
        ],
        examTips: [
          'Mã HTTP Response hay hỏi thi: `200 OK`, `201 Created`, `400 Bad Request`, `401 Unauthorized`, `404 Not Found`.',
          'Nhận diện đúng cú pháp JSON trong câu hỏi thi: Key BẮT BUỘC đặt trong dấu ngoặc kép `"key"`, không có comment `//` như JS.'
        ],
        exercises: [
          {
            prompt: 'Bài tập 1: Ghép đúng 4 thao tác CRUD (Create, Read, Update, Delete) với các HTTP Method tương ứng.',
            solution: 'Create → POST; Read → GET; Update → PUT / PATCH; Delete → DELETE.'
          },
          {
            prompt: 'Bài tập 2: Đoạn `{ hostname: "R1", }` có phải JSON hợp lệ không? Nếu không, sửa lại cho chuẩn.',
            solution: 'KHÔNG hợp lệ vì 2 lỗi: tên key `hostname` thiếu ngoặc kép `""` và có dấu phẩy thừa ở cuối (`trailing comma`). Chuẩn JSON là `{"hostname": "R1"}`.'
          }
        ],
        quiz: [
          {
            q: 'Trong REST API, HTTP Method nào tương ứng với thao tác ĐỌC (Read) dữ liệu mà không làm thay đổi cấu hình?',
            options: ['POST', 'GET', 'PUT', 'DELETE'],
            answer: 1,
            explanation: '`GET` chỉ đọc/truy vấn dữ liệu (Read).'
          },
          {
            q: 'HTTP Status Code nào báo hiệu yêu cầu tạo mới (POST) tài nguyên thành công?',
            options: ['201 Created', '301 Moved Permanently', '401 Unauthorized', '404 Not Found'],
            answer: 0,
            explanation: 'Nhóm `2xx` là thành công: `200 OK`, `201 Created` (tạo mới xong).'
          },
          {
            q: 'Ký tự nào được dùng để bao quanh một Mảng (Array/List) giá trị trong định dạng JSON?',
            options: ['{ ... }', '[ ... ]', '( ... )', '< ... >'],
            answer: 1,
            explanation: 'JSON dùng `[ ]` cho Array và `{ }` cho Object (cặp key-value).'
          }
        ]
      }
    ],

    bonusVideos: [
      {
        title: 'FREE CCNA // What is a Network? // Day 0 (Mở đầu truyền cảm hứng)',
        creator: 'NetworkChuck',
        youtubeId: 'S7MNX_UD7vY',
        desc: 'Video tổng quan ngắn, sinh động của NetworkChuck giúp lấy cảm hứng trước khi học sâu chuỗi bài giảng của Jeremy\'s IT Lab.'
      },
      {
        title: 'what is an IP Address? // You SUCK at Subnetting // EP 1',
        creator: 'NetworkChuck',
        youtubeId: '5WfiTHiU4x8',
        desc: 'Cách giải thích trực quan về địa chỉ IPv4 và hệ nhị phân để ôn thêm song song với Day 13 Subnetting.'
      }
    ]
  };
})();
