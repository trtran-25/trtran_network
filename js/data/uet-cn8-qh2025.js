(function () {
  'use strict';
  window.NetEng = window.NetEng || {};

  window.NetEng.UETData = {
    meta: {
      university: 'Trường Đại học Công nghệ – ĐHQGHN (UET - VNU)',
      cohort: 'Khóa QH-2025 (K70)',
      admissionCode: 'CN8',
      majorCode: '7480101',
      majorName: 'Khoa học máy tính (Computer Science)',
      totalCredits: 135,
      duration: '4 năm (8 học kỳ)',
      structure: [
        {
          block: 'I. Giáo dục đại cương',
          credits: 56,
          detail: 'Bắt buộc chung ĐHQGHN (21 TC) + Đại cương theo lĩnh vực Toán, Lý, Tin (35 TC). Chưa tính GDTC & GDQP-AN.'
        },
        {
          block: 'II.1. Cơ sở ngành',
          credits: 21,
          detail: 'Bắt buộc 18 TC (6 môn x 3 TC, gồm Mạng máy tính UET.CN2042) + Tự chọn 3 TC (chọn 1/4 môn ở HK4).'
        },
        {
          block: 'II.2. Cốt lõi ngành',
          credits: 42,
          detail: 'Bắt buộc 12 TC (Học máy, KHDL, Thực hành nghiên cứu, Vấn đề hiện đại) + Tự chọn 30 TC (chọn 10 môn x 3 TC ở HK5-HK7).'
        },
        {
          block: 'III. Kiến thức bổ trợ',
          credits: 3,
          detail: '3 TC tự chọn (có thể xin học liên ngành An ninh mạng UET.CN3124 hoặc Điện toán đám mây UET.CN3134) + Kỹ năng bổ trợ.'
        },
        {
          block: 'IV. Thực tập & Tốt nghiệp',
          credits: 13,
          detail: 'Thực tập doanh nghiệp UET.CS4022 (3 TC) + Khóa luận / Dự án tốt nghiệp (10 TC).'
        }
      ]
    },

    strategySummary: {
      title: 'Tại sao sinh viên CN8 (Khoa học máy tính) lại có "Siêu lợi thế" khi làm Network Engineer?',
      points: [
        {
          heading: '1. Nhận diện khoảng trống của chương trình CN8',
          text: 'CN8 là ngành Khoa học máy tính nên trong phần Bắt buộc chỉ có đúng 1 môn mạng thuần túy là UET.CN2042 (Mạng máy tính - 3 TC) ở HK4, và phần lớn môn tự chọn nghiêng về AI/Dữ liệu. Nếu chỉ học trên lớp mà không tự luyện thêm, bạn sẽ thiếu kỹ năng cấu hình Switch/Router thực tế trên Cisco Packet Tracer, chia VLAN, OSPF, NAT, Firewall.'
        },
        {
          heading: '2. App này bù đắp 100% thực chiến — còn CN8 cho bạn vũ khí tối thượng',
          text: 'Kỹ sư mạng truyền thống chỉ biết bấm CLI đang dần bị thay thế bởi NetDevOps / Cloud Network Engineer — những người viết code tự động hóa mạng (Python), hiểu sâu Kernel Linux, thuật toán đồ thị định tuyến và kiến trúc hệ thống lớn. Đây chính là những môn BẮT BUỘC bạn được học cực mạnh ở CN8 (UET.COM1050 Python, UET.CS1058 Thuật toán, UET.IS2100 Hệ điều hành)!'
        },
        {
          heading: '3. Chiến lược chọn 36 tín chỉ Tự chọn "chuẩn không cần chỉnh"',
          text: 'Trong 3 TC Tự chọn Cơ sở ngành, hãy chọn UET.CE2021 (Kiến trúc máy tính). Trong 30 TC Tự chọn Cốt lõi, hãy ưu tiên 5 môn hạ tầng-hệ thống (CS3145, CE2020, CS3153, CS3140, IT3292) cộng với 5 môn mạng P2P/Đồ thị/Log/Quản trị dự án. Ở khối Tự chọn bổ trợ/liên ngành (3 TC), đăng ký ngay UET.CN3124 (An toàn mạng) hoặc UET.CN3134 (Điện toán đám mây) vì bạn đã đủ tiên quyết UET.CN2042!'
        }
      ]
    },

    semesters: [
      {
        id: 'hk1',
        name: 'Học kỳ 1 (Năm 1)',
        focus: 'Làm quen Tư duy lập trình Python & Nền tảng toán học',
        appGoal: 'Hoàn thành Phase 1 (Bài 1.1 – 1.4) & Lab 0, Lab 1 trên Cisco Packet Tracer (nắm chắc OSI, IPv4, Subnetting ngay từ năm nhất).',
        courses: [
          { code: 'UET.COM1050', name: 'Tư duy tính toán (Python)', credits: 5, type: 'Bắt buộc (ĐC lĩnh vực)', relevance: 'Tiên quyết cho Mạng máy tính UET.CN2042 & nền tảng viết script Python tự động hóa mạng (Netmiko).' },
          { code: 'UET.MAT1050', name: 'Giải tích 1', credits: 5, type: 'Bắt buộc (ĐC lĩnh vực)', relevance: 'Rèn tư duy logic và xử lý tín hiệu truyền thông.' },
          { code: 'UET.MAT1053', name: 'Đại số tuyến tính cho kỹ thuật', credits: 5, type: 'Bắt buộc (ĐC lĩnh vực)', relevance: 'Nền tảng toán học cho xử lý tín hiệu, mật mã và AI.' },
          { code: 'VNU1001', name: 'Nhập môn công nghệ số & ứng dụng AI', credits: 3, type: 'Bắt buộc ĐHQGHN', relevance: 'Tổng quan hạ tầng số và ứng dụng AI hiện đại.' },
          { code: 'POL1001', name: 'Tư tưởng Hồ Chí Minh', credits: 2, type: 'Bắt buộc ĐHQGHN', relevance: 'Học phần chung bắt buộc.' }
        ]
      },
      {
        id: 'hk2',
        name: 'Học kỳ 2 (Năm 1)',
        focus: 'Lập trình nâng cao & Toán rời rạc (nền tảng định tuyến)',
        appGoal: 'Hoàn thành Phase 2 (Bài 2.1 – 2.2) & Lab 2, Lab 3 (Cấu hình CLI Switch Cisco, SSH, VLAN đầu tay).',
        courses: [
          { code: 'UET.CS2043', name: 'Lập trình nâng cao', credits: 3, type: 'Bắt buộc (Cơ sở ngành)', relevance: 'Thành thạo C++/lập trình hệ thống giúp hiểu quản lý bộ nhớ & socket.' },
          { code: 'UET.MAT1057', name: 'Toán học rời rạc', credits: 3, type: 'Bắt buộc (ĐC lĩnh vực)', relevance: 'CỰC QUAN TRỌNG: Lý thuyết đồ thị, cây khung (nền tảng STP) & đường đi ngắn nhất (nền tảng OSPF)!' },
          { code: 'UET.MAT1051', name: 'Giải tích 2', credits: 5, type: 'Bắt buộc (ĐC lĩnh vực)', relevance: 'Toán nền tảng kỹ thuật.' },
          { code: 'UET.PHY1095', name: 'Vật lý đại cương 1', credits: 3, type: 'Bắt buộc (ĐC lĩnh vực)', relevance: 'Cơ sở vật lý của tín hiệu điện & truyền dẫn.' },
          { code: 'FLF1107', name: 'Tiếng Anh B1', credits: 5, type: 'Bắt buộc ĐHQGHN', relevance: 'CẦN THIẾT: 100% tài liệu Cisco CCNA, RFC và đề thi quốc tế đều bằng tiếng Anh.' },
          { code: 'PHI1006', name: 'Triết học Mác - Lênin', credits: 3, type: 'Bắt buộc ĐHQGHN', relevance: 'Học phần chung bắt buộc.' }
        ]
      },
      {
        id: 'hk3',
        name: 'Học kỳ 3 (Năm 2)',
        focus: 'Cấu trúc dữ liệu & Cơ sở dữ liệu',
        appGoal: 'Hoàn thành hết Phase 2 (Bài 2.3 – 2.4) & Lab 4, 5, 6 (Trunking, Inter-VLAN, STP, EtherChannel). Luyện thành thạo Công cụ Subnetting trong App.',
        courses: [
          { code: 'UET.CS1058', name: 'Cấu trúc dữ liệu và giải thuật', credits: 3, type: 'Bắt buộc (ĐC lĩnh vực)', relevance: 'QUAN TRỌNG: Thuật toán Dijkstra (OSPF), cây tìm kiếm tiền tố (Routing Table Lookup), bảng băm (MAC Table).' },
          { code: 'UET.IS2099', name: 'Cơ sở dữ liệu', credits: 3, type: 'Bắt buộc (Cơ sở ngành)', relevance: 'Quản lý dữ liệu cấu hình CMDB, log mạng & hệ thống xác thực RADIUS.' },
          { code: 'UET.MAT1052', name: 'Xác suất thống kê', credits: 3, type: 'Bắt buộc (ĐC lĩnh vực)', relevance: 'Phân tích lưu lượng mạng, độ trễ, rớt gói và hàng đợi (Queueing).' },
          { code: 'UET.PHY1096', name: 'Vật lý đại cương 2 (Điện - Từ - Quang)', credits: 3, type: 'Bắt buộc (ĐC lĩnh vực)', relevance: 'Hiểu bản chất sóng điện từ (Wi-Fi), cáp đồng UTP & truyền dẫn cáp quang (Fiber).' },
          { code: 'PEC1008', name: 'Kinh tế chính trị Mác - Lênin', credits: 2, type: 'Bắt buộc ĐHQGHN', relevance: 'Học phần chung bắt buộc.' },
          { code: 'THL1057', name: 'Nhà nước và pháp luật đại cương', credits: 2, type: 'Bắt buộc ĐHQGHN', relevance: 'Hiểu khung pháp lý cơ bản (liên quan quy định an toàn thông tin).' }
        ]
      },
      {
        id: 'hk4',
        name: 'Học kỳ 4 (Năm 2) — KỲ BẢN LỀ NETWORK',
        focus: 'Học môn Mạng máy tính UET.CN2042, Hệ điều hành & Kiến trúc máy tính',
        appGoal: 'Hoàn thành Phase 3 (Bài 3.1 – 3.4) & Lab 7, 8, 9 (Static Route, OSPF, DHCP/DNS). Tự tin đạt điểm A/A+ môn UET.CN2042 tại UET!',
        courses: [
          { code: 'UET.CN2042', name: 'Mạng máy tính (Computer Networks)', credits: 3, type: 'Bắt buộc (Cơ sở ngành)', relevance: 'MÔN XƯƠNG SỐNG: Toàn bộ lý thuyết OSI, TCP/IP, HTTP, DNS, TCP, IP, Routing, Ethernet. Là tiên quyết mở khóa các môn chuyên sâu.' },
          { code: 'UET.IS2100', name: 'Nguyên lý hệ điều hành', credits: 3, type: 'Bắt buộc (Cơ sở ngành)', relevance: 'CỰC QUAN TRỌNG: Nắm Linux, Process, Socket/IO, Network Stack của OS để quản trị Server & Router Linux.' },
          { code: 'UET.CE2021', name: 'Kiến trúc máy tính (KHUYÊN CHỌN)', credits: 3, type: 'Tự chọn Cơ sở (3/3 TC)', relevance: '5★ MUST-PICK trong nhóm II.1.2: Hiểu CPU, RAM, Bus, NIC, DMA — giải thích vì sao Switch chuyển mạch bằng phần cứng ASIC nhanh gấp nghìn lần CPU.' },
          { code: 'UET.CS2045', name: 'Công nghệ phần mềm', credits: 3, type: 'Bắt buộc (Cơ sở ngành)', relevance: 'Quy trình phát triển phần mềm, Git & CI/CD cho NetDevOps.' },
          { code: 'UET.CS2046', name: 'Trí tuệ nhân tạo', credits: 3, type: 'Bắt buộc (Cơ sở ngành)', relevance: 'Nền tảng AI, có thể kết hợp phát hiện tấn công mạng.' },
          { code: 'PHI1002', name: 'Chủ nghĩa xã hội khoa học', credits: 2, type: 'Bắt buộc ĐHQGHN', relevance: 'Học phần chung bắt buộc.' }
        ]
      },
      {
        id: 'hk5',
        name: 'Học kỳ 5 (Năm 3)',
        focus: 'Bắt đầu Tự chọn Cốt lõi: Hạ tầng hệ thống lớn & Truyền thông mạng',
        appGoal: 'Hoàn thành Phase 4 (Bài 4.1 – 4.3) & Lab 10, 11 (ACL, Port Security, NAT/PAT). Chọn ngay UET.CS3145 & UET.CS3153!',
        courses: [
          { code: 'UET.CS3145', name: 'Triển khai và tối ưu các hệ thống lớn', credits: 3, type: 'Tự chọn Cốt lõi (5★)', relevance: 'Tiên quyết UET.CN2042! Học Load Balancer L4/L7, Nginx, Docker/K8s Networking, High Availability — sát thực tế doanh nghiệp nhất.' },
          { code: 'UET.CS3153', name: 'Truyền thông đa phương tiện', credits: 3, type: 'Tự chọn Cốt lõi (5★)', relevance: 'Chuyên sâu RTP/RTCP, UDP streaming, QoS, Jitter, Latency, Multicast (VoIP/ISP Network).' },
          { code: 'UET.IT3291', name: 'Phân tích và thiết kế hệ thống', credits: 3, type: 'Tự chọn Cốt lõi (4★)', relevance: 'Kỹ năng viết tài liệu thiết kế kiến trúc hệ thống HLD/LLD cho dự án mạng.' },
          { code: 'UET.CS3136', name: 'Học máy (Machine Learning)', credits: 3, type: 'Bắt buộc (Cốt lõi)', relevance: 'Môn bắt buộc khối cốt lõi; ứng dụng ML phân tích lưu lượng mạng bất thường.' },
          { code: 'HIS1001', name: 'Lịch sử Đảng Cộng sản Việt Nam', credits: 2, type: 'Bắt buộc ĐHQGHN', relevance: 'Học phần chung bắt buộc.' }
        ]
      },
      {
        id: 'hk6',
        name: 'Học kỳ 6 (Năm 3) — BỨT TỐC CCNA & LAB NGHIÊN CỨU',
        focus: 'Lập trình hệ thống (Sockets/Linux), Bảo mật/Cloud & Nghiên cứu mạng',
        appGoal: 'Hoàn thành Lab 12 Capstone Project! Mục tiêu: Thi chứng chỉ quốc tế Cisco CCNA 200-301 (hoặc AWS Cloud Practitioner) cuối HK6.',
        courses: [
          { code: 'UET.CE2020', name: 'Lập trình hệ thống (Systems Programming)', credits: 3, type: 'Tự chọn Cốt lõi (5★)', relevance: '5★ MUST-PICK: Lập trình POSIX Sockets TCP/UDP trên Linux, I/O Multiplexing (epoll), đa tiến trình.' },
          { code: 'UET.CS3140', name: 'Lý thuyết thông tin', credits: 3, type: 'Tự chọn Cốt lõi (5★)', relevance: 'Định lý Shannon, dung lượng băng thông kênh truyền, mã sửa lỗi CRC/FEC.' },
          { code: 'UET.IT3292', name: 'Thiết kế các hệ thống phần mềm lớn', credits: 3, type: 'Tự chọn Cốt lõi (5★)', relevance: 'Hệ phân tán, API Gateway, kiến trúc chịu lỗi (Fault Tolerance) & hạ tầng lớn.' },
          { code: 'UET.CN3124', name: 'An toàn & An ninh mạng (hoặc UET.CN3134 Cloud)', credits: 3, type: 'Tự chọn Bổ trợ / Liên ngành (5★)', relevance: 'Đăng ký vào 3 TC Khối bổ trợ hoặc học vượt: Firewall, IDS/IPS, VPN, Security hạ tầng mạng.' },
          { code: 'UET.CS3137', name: 'Khoa học dữ liệu', credits: 3, type: 'Bắt buộc (Cốt lõi)', relevance: 'Phân tích dữ liệu lớn (áp dụng phân tích log NetFlow/SIEM).' },
          { code: 'UET.CS3138', name: 'Thực hành nghiên cứu', credits: 3, type: 'Bắt buộc (Cốt lõi)', relevance: 'MẸO VÀNG: Chọn thầy/Lab Mạng máy tính & Truyền thông tại UET làm đề tài SDN, eBPF hoặc NetSec!' },
          { code: 'UET.CS3139', name: 'Các vấn đề hiện đại trong KHMT', credits: 3, type: 'Bắt buộc (Cốt lõi)', relevance: 'Cập nhật công nghệ mới.' }
        ]
      },
      {
        id: 'hk7',
        name: 'Học kỳ 7 (Năm 4)',
        focus: 'Hoàn thiện 30 TC Tự chọn Cốt lõi & Thực tập Doanh nghiệp',
        appGoal: 'Ôn lại toàn bộ 13 Labs & Linux/Python NetDevOps; ứng tuyển Thực tập Network/Cloud/NOC Engineer tại Viettel, VNPT, FPT Telecom, VNG, Techcombank.',
        courses: [
          { code: 'UET.CS4022', name: 'Thực tập doanh nghiệp (IT)', credits: 3, type: 'Bắt buộc (Tốt nghiệp)', relevance: 'Thực tập thực tế vị trí Network Engineer / SysAdmin / Cloud Infra / SOC Analyst.' },
          { code: 'UET.IS3281', name: 'Công nghệ Blockchain (P2P & Mật mã)', credits: 3, type: 'Tự chọn Cốt lõi (4★)', relevance: 'Mạng ngang hàng P2P, Gossip, PKI/Chữ ký số & đồng thuận phân tán.' },
          { code: 'UET.CS3147', name: 'Lý thuyết đồ thị cho Học máy', credits: 3, type: 'Tự chọn Cốt lõi (4★)', relevance: 'Phân tích đồ thị Topology mạng & phát hiện tấn công mạng.' },
          { code: 'UET.IS3276', name: 'Phân tích dữ liệu lớn', credits: 3, type: 'Tự chọn Cốt lõi (4★)', relevance: 'Xử lý log mạng quy mô lớn (ELK, NetFlow, Telemetry).' },
          { code: 'UET.IT3290', name: 'Quản lý dự án CNTT', credits: 3, type: 'Tự chọn Cốt lõi (4★)', relevance: 'Triển khai dự án hạ tầng mạng, quản trị rủi ro & SLA.' },
          { code: 'UET.CS3146', name: 'Các chuyên đề trong KHMT', credits: 3, type: 'Tự chọn Cốt lõi (4★)', relevance: 'Chọn chuyên đề hạ tầng Cloud / Edge / SDN / Bảo mật.' }
        ]
      },
      {
        id: 'hk8',
        name: 'Học kỳ 8 (Năm 4)',
        focus: 'Khóa luận Tốt nghiệp & Sẵn sàng đi làm Chính thức',
        appGoal: 'Làm Khóa luận tốt nghiệp đề tài Mạng / Cloud / Bảo mật / NetDevOps và thi nâng cấp chứng chỉ CCNP ENCOR / AWS SAA.',
        courses: [
          { code: 'UET.CS4023', name: 'Khóa luận tốt nghiệp (hoặc UET.CS4024 Dự án TN)', credits: 10, type: 'Bắt buộc (Tốt nghiệp)', relevance: 'Đề tài gợi ý: Tự động hóa cấu hình mạng SDN/Ansible, Hệ thống phát hiện xâm nhập DDoS bằng eBPF/ML, hoặc Thiết kế hạ tầng Kubernetes Multi-Cluster.' }
        ]
      }
    ],

    electiveBuckets: {
      foundation: {
        title: '1. Nhóm Tự chọn Cơ sở ngành (II.1.2 — Cần chọn 1 môn = 3 TC)',
        targetCredits: 3,
        courses: [
          {
            code: 'UET.CE2021',
            name: 'Kiến trúc máy tính (Computer Architecture)',
            credits: 3,
            semester: 'HK4',
            prereq: 'UET.COM1050',
            stars: 5,
            tag: 'BẮT BUỘC NÊN CHỌN #1',
            reason: 'Giúp bạn hiểu phần cứng thật sự bên trong Router/Switch: CPU, Cache, RAM, Bus PCIe, Card mạng NIC, DMA và ngắt (Interrupt). Giải thích được tại sao Switch Layer 2/3 chuyển gói tin bằng chip ASIC nhanh hơn Router phần mềm.'
          },
          {
            code: 'UET.MAT2044',
            name: 'Tối ưu hóa (Optimization)',
            credits: 3,
            semester: 'HK4',
            prereq: 'Toán đại cương',
            stars: 3.5,
            tag: 'Nghiên cứu định tuyến',
            reason: 'Hữu ích nếu bạn muốn đi sâu nghiên cứu tối ưu luồng lưu lượng mạng (Traffic Engineering) và định tuyến QoS.'
          },
          {
            code: 'UET.CS2048',
            name: 'Thuật toán nâng cao và ứng dụng',
            credits: 3,
            semester: 'HK4',
            prereq: 'UET.CS1058',
            stars: 3.5,
            tag: 'Thuật toán đồ thị',
            reason: 'Bổ sung các bài toán luồng cực đại (Max-Flow Min-Cut) trên đồ thị mạng — tốt cho nghiên cứu học thuật hơn là cấu hình mạng doanh nghiệp.'
          },
          {
            code: 'UET.CS2047',
            name: 'Chương trình dịch (Compiling Techniques)',
            credits: 3,
            semester: 'HK4',
            prereq: 'UET.COM1050',
            stars: 2,
            tag: 'Ít liên quan',
            reason: 'Thiên về thiết kế trình biên dịch (Lexer, Parser). Ít dùng trực tiếp cho Network Engineer.'
          }
        ]
      },
      core: {
        title: '2. Nhóm Tự chọn Cốt lõi ngành (II.2.2 — Cần chọn 10 môn = 30 TC)',
        targetCredits: 30,
        courses: [
          // Tier 1: 5 stars
          {
            code: 'UET.CS3145',
            name: 'Triển khai và tối ưu các hệ thống lớn',
            credits: 3,
            semester: 'HK5',
            prereq: 'UET.CN2042, UET.COM1050',
            stars: 5,
            tag: '5★ CỐT TỬ (Hạ tầng/Cloud)',
            reason: 'Môn tự chọn GIÁ TRỊ NHẤT cho dân Network/Infra ở CN8! Có tiên quyết là Mạng máy tính UET.CN2042; dạy triển khai Load Balancer L4/L7, Reverse Proxy (Nginx/HAProxy), CDN, Container Networking & High Availability.'
          },
          {
            code: 'UET.CE2020',
            name: 'Lập trình hệ thống (Systems Programming)',
            credits: 3,
            semester: 'HK6',
            prereq: 'UET.CS2043, UET.IS2100',
            stars: 5,
            tag: '5★ CỐT TỬ (Linux & Socket)',
            reason: 'Học sâu Linux/Unix System Calls, lập trình POSIX Socket (TCP/UDP), đa tiến trình, epoll. Đây là nền tảng để làm chủ Kernel Network Stack, Firewall/eBPF và xử lý sự cố mạng sâu.'
          },
          {
            code: 'UET.CS3153',
            name: 'Truyền thông đa phương tiện',
            credits: 3,
            semester: 'HK5',
            prereq: 'UET.CN2042',
            stars: 5,
            tag: '5★ RẤT SÁT MẠNG (QoS/VoIP)',
            reason: 'Đi thẳng vào giao thức thời gian thực trên mạng (RTP/RTCP, RTSP, WebRTC), UDP streaming, kiểm soát độ trễ (Latency), Jitter, Mất gói và QoS — cực kỳ quan trọng khi làm ở ISP/Viễn thông.'
          },
          {
            code: 'UET.CS3140',
            name: 'Lý thuyết thông tin',
            credits: 3,
            semester: 'HK6',
            prereq: 'UET.MAT1052',
            stars: 5,
            tag: '5★ NỀN TẢNG TRUYỀN DẪN',
            reason: 'Hiểu bản chất truyền tin ở tầng Vật lý & Liên kết dữ liệu: định lý giới hạn kênh Shannon, mã hóa nguồn, mã sửa lỗi (CRC/Hamming) và nén dữ liệu.'
          },
          {
            code: 'UET.IT3292',
            name: 'Thiết kế các hệ thống phần mềm lớn',
            credits: 3,
            semester: 'HK6/HK7',
            prereq: 'UET.CS2045',
            stars: 5,
            tag: '5★ KIẾN TRÚC PHÂN TÁN',
            reason: 'Hiểu cách các hệ thống triệu người dùng giao tiếp qua mạng: API Gateway, Microservices, Service Mesh, Fault Tolerance & Disaster Recovery.'
          },
          // Tier 2: 4 stars
          {
            code: 'UET.IS3281',
            name: 'Công nghệ Blockchain',
            credits: 3,
            semester: 'HK6/HK7',
            prereq: 'UET.CS1058, UET.CN2042',
            stars: 4,
            tag: '4★ Mạng P2P & Mật mã',
            reason: 'Thực chất dạy rất sâu về mạng ngang hàng P2P Overlay, giao thức truyền tin Gossip/DHT, PKI/Mật mã khóa công khai (giống TLS/IPsec) và đồng thuận phân tán.'
          },
          {
            code: 'UET.CS3147',
            name: 'Lý thuyết đồ thị cho Học máy',
            credits: 3,
            semester: 'HK7',
            prereq: 'UET.CS1058, UET.CS3136',
            stars: 4,
            tag: '4★ Đồ thị Topology',
            reason: 'Biểu diễn đồ thị mạng (Topology) quy mô lớn, tính toán luồng và phát hiện bất thường/tấn công mạng dựa trên đồ thị.'
          },
          {
            code: 'UET.IS3276',
            name: 'Phân tích dữ liệu lớn',
            credits: 3,
            semester: 'HK7',
            prereq: 'UET.CS3137',
            stars: 4,
            tag: '4★ Telemetry & Log mạng',
            reason: 'Kỹ năng xử lý log mạng khổng lồ (Syslog, NetFlow, SIEM/ELK) phục vụ giám sát NOC và SOC.'
          },
          {
            code: 'UET.IT3291',
            name: 'Phân tích và thiết kế hệ thống',
            credits: 3,
            semester: 'HK5',
            prereq: 'UET.CS2045',
            stars: 4,
            tag: '4★ Thiết kế HLD/LLD',
            reason: 'Rèn kỹ năng khảo sát yêu cầu khách hàng và vẽ/viết hồ sơ thiết kế hệ thống (HLD/LLD) — cực cần cho kỹ sư tích hợp hệ thống (SI).'
          },
          {
            code: 'UET.IT3290',
            name: 'Quản lý dự án công nghệ thông tin',
            credits: 3,
            semester: 'HK6/HK7',
            prereq: 'UET.CS2045',
            stars: 4,
            tag: '4★ Triển khai dự án & SLA',
            reason: 'Rất thực tế khi bạn làm Team Lead hoặc kỹ sư triển khai dự án hạ tầng mạng cho ngân hàng/viễn thông (SLA, timeline, rủi ro).'
          },
          {
            code: 'UET.CS3146',
            name: 'Các chuyên đề trong Khoa học máy tính',
            credits: 3,
            semester: 'HK6/HK7',
            prereq: 'Theo chuyên đề',
            stars: 4,
            tag: '4★ Chuyên đề SDN/Cloud',
            reason: 'Môn mở cho phép chọn chủ đề nóng theo từng kỳ như Mạng điều khiển bằng phần mềm (SDN), Cloud/Edge hoặc An ninh mạng.'
          },
          {
            code: 'UET.IT3294',
            name: 'Phân tích và kiểm thử chương trình',
            credits: 3,
            semester: 'HK5',
            prereq: 'UET.CS2043',
            stars: 4,
            tag: '4★ CI/CD & Fuzzing bảo mật',
            reason: 'Hỗ trợ tư duy viết test tự động cấu hình mạng (NetDevOps CI/CD) và fuzzing tìm lỗi giao thức.'
          },
          // Tier 3: 3 stars (AI & App extension)
          {
            code: 'UET.AI3056',
            name: 'Học sâu (Deep Learning)',
            credits: 3,
            semester: 'HK5',
            prereq: 'UET.CS3136',
            stars: 3.5,
            tag: '3.5★ AI cho Security (IDS)',
            reason: 'Phù hợp nếu bạn muốn làm đề tài NCKH/Khóa luận dùng Deep Learning phát hiện gói tin độc hại hoặc DDoS.'
          },
          {
            code: 'UET.AI3067',
            name: 'Mô hình ngôn ngữ lớn và ứng dụng',
            credits: 3,
            semester: 'HK6',
            prereq: 'UET.CS3136',
            stars: 3.5,
            tag: '3.5★ AIOps / NetBot',
            reason: 'Xây dựng AI Copilot hỗ trợ đọc log Cisco/Linux và tự động gợi ý sửa lỗi cho NOC.'
          },
          {
            code: 'UET.AI3058',
            name: 'Học tăng cường và lập kế hoạch',
            credits: 3,
            semester: 'HK6',
            prereq: 'UET.CS3136, UET.MAT1052',
            stars: 3,
            tag: '3★ Nghiên cứu SDN',
            reason: 'Thường dùng trong các bài báo khoa học tối ưu định tuyến thông minh trên mạng SDN.'
          },
          {
            code: 'UET.AI3059',
            name: 'Lập trình song song với GPU',
            credits: 3,
            semester: 'HK5',
            prereq: 'UET.CS2043',
            stars: 3,
            tag: '3★ AI Data Center Infra',
            reason: 'Hiểu hạ tầng tính toán HPC, tiền đề tìm hiểu mạng tốc độ siêu cao cho AI Cluster (InfiniBand / RoCEv2).'
          },
          {
            code: 'UET.CS3142',
            name: 'Xử lý ngôn ngữ tự nhiên',
            credits: 3,
            semester: 'HK5',
            prereq: 'UET.CS3136',
            stars: 2.5,
            tag: 'Mảng AI thuần',
            reason: 'Chuyên sâu NLP, ít liên quan trực tiếp đến Network Engineering.'
          },
          {
            code: 'UET.CS3144',
            name: 'Tính toán khoa học cho Học máy',
            credits: 3,
            semester: 'HK5',
            prereq: 'Toán',
            stars: 2.5,
            tag: 'Mảng AI thuần',
            reason: 'Toán tối ưu cho Machine Learning, ít dùng trong hạ tầng mạng.'
          },
          {
            code: 'UET.CS3150',
            name: 'Xử lý ảnh và thị giác máy tính',
            credits: 3,
            semester: 'HK6',
            prereq: 'UET.COM1050',
            stars: 2,
            tag: 'Ít liên quan',
            reason: 'Mảng Computer Vision, không cần thiết cho Network Engineer.'
          },
          {
            code: 'UET.CS3152',
            name: 'Thiết kế giao diện người dùng (UI/UX)',
            credits: 3,
            semester: 'HK5',
            prereq: 'UET.COM1050',
            stars: 2,
            tag: 'Ít liên quan',
            reason: 'Thiên về thiết kế giao diện sản phẩm.'
          },
          {
            code: 'UET.IT3289',
            name: 'Phát triển ứng dụng đa nền tảng',
            credits: 3,
            semester: 'HK5',
            prereq: 'UET.CS2043',
            stars: 2.5,
            tag: 'Làm công cụ nội bộ',
            reason: 'Hữu ích nếu tự xây tool/dashboard giám sát mạng, nhưng không phải cốt lõi mạng.'
          }
        ]
      },
      supplementary: {
        title: '3. Khối Bổ trợ & Tự chọn Liên ngành Khoa CNTT (III — Cần 3 TC)',
        targetCredits: 3,
        courses: [
          {
            code: 'UET.CN3124',
            name: 'An toàn và an ninh mạng (Network Security)',
            credits: 3,
            semester: 'HK6',
            prereq: 'UET.CN2042 (Đã học ở HK4!)',
            stars: 5,
            tag: '5★ KHUYÊN CHỌN SỐ 1 (NetSec)',
            reason: 'Môn thuộc Khoa CNTT UET (cùng mã tiên quyết UET.CN2042). Dạy tường lửa Firewall, IDS/IPS, VPN IPsec, tấn công & phòng thủ hạ tầng mạng. Rất đáng đăng ký vào phần bổ trợ/tự chọn liên ngành!'
          },
          {
            code: 'UET.CN3134',
            name: 'Điện toán đám mây (Cloud Computing)',
            credits: 3,
            semester: 'HK6',
            prereq: 'UET.CN2042 (Đã học ở HK4!)',
            stars: 5,
            tag: '5★ KHUYÊN CHỌN SỐ 1 (Cloud/DevOps)',
            reason: 'Dạy kiến trúc hạ tầng đám mây (IaaS/PaaS/SaaS), AWS VPC, ảo hóa mạng & triển khai dịch vụ Cloud. Nếu hướng tới Cloud Network Engineer / NetDevOps, hãy chọn môn này!'
          },
          {
            code: 'UET.CS4301',
            name: 'Phát triển ứng dụng IoT',
            credits: 3,
            semester: 'HK6/HK7',
            prereq: 'UET.COM1050',
            stars: 4,
            tag: '4★ Mạng cảm biến & Edge',
            reason: 'Tìm hiểu mạng không dây công suất thấp, giao thức nhẹ MQTT, CoAP và Edge Gateway kết nối thiết bị vật lý lên mạng.'
          }
        ]
      }
    },

    presets: [
      {
        id: 'core-infra',
        name: 'Hướng 1: Kỹ sư Hạ tầng Mạng & Hệ thống lớn (Core Network & Infra)',
        badge: 'Khuyên dùng cho chuẩn Network Engineer',
        description: 'Cân bằng hoàn hảo giữa phần cứng thiết bị mạng, giao thức hệ thống Linux/Socket, truyền thông QoS và triển khai hệ thống chịu tải cao tại ISP / Ngân hàng / Tập đoàn.',
        foundation: ['UET.CE2021'],
        core: [
          'UET.CS3145', 'UET.CE2020', 'UET.CS3153', 'UET.CS3140', 'UET.IT3292',
          'UET.IS3281', 'UET.CS3147', 'UET.IT3291', 'UET.IT3290', 'UET.CS3146'
        ],
        supplementary: ['UET.CN3124']
      },
      {
        id: 'cloud-netdevops',
        name: 'Hướng 2: Kỹ sư Mạng Đám mây & Tự động hóa (Cloud & NetDevOps)',
        badge: 'Lương cao & Xu hướng hiện đại',
        description: 'Kết hợp sức mạnh lập trình của sinh viên CN8 với Cloud VPC, hệ phân tán, CI/CD tự động hóa cấu hình mạng và AI Copilot cho vận hành NOC.',
        foundation: ['UET.CE2021'],
        core: [
          'UET.CS3145', 'UET.CE2020', 'UET.IT3292', 'UET.IS3276', 'UET.IS3281',
          'UET.IT3294', 'UET.IT3291', 'UET.IT3290', 'UET.AI3067', 'UET.CS3146'
        ],
        supplementary: ['UET.CN3134']
      },
      {
        id: 'ai-netsec-research',
        name: 'Hướng 3: An ninh mạng Thông minh & Nghiên cứu Lab UET (SDN / AI-NetSec)',
        badge: 'Mạnh cho NCKH & Khóa luận',
        description: 'Tận dụng tối đa nền tảng AI/ML của ngành Khoa học máy tính để nghiên cứu Mạng điều khiển bằng phần mềm (SDN) và phát hiện xâm nhập mạng bằng Deep Learning.',
        foundation: ['UET.CE2021'],
        core: [
          'UET.CS3145', 'UET.CE2020', 'UET.CS3140', 'UET.CS3153', 'UET.CS3147',
          'UET.AI3056', 'UET.AI3058', 'UET.IS3281', 'UET.IS3276', 'UET.CS3146'
        ],
        supplementary: ['UET.CN3124']
      }
    ]
  };
})();
