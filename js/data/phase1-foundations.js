(function () {
  'use strict';
  window.NetEng = window.NetEng || {};

  window.NetEng.Phase1 = {
    id: 'phase-1',
    order: 1,
    title: 'Phase 1: Kiến Trúc Mạng, Độ Trễ, Mô Hình Phân Tầng & IPv4/IPv6',
    uetTag: 'Chuẩn UMass Kurose-Ross & Loyola IntroNetworks | Nền tảng HK1–HK2 UET',
    description: 'Tiếp cận mạng máy tính đúng chuẩn giáo trình Đại học Mỹ & RFC gốc: từ cơ chế Chuyển mạch gói, công thức tính 4 loại độ trễ (hay thi UET.CN2042), giải phẫu Header IPv4/IPv6 đến thuật toán chia mạng con CIDR/VLSM.',
    lessons: [
      {
        id: 'p1-l1',
        phaseId: 'phase-1',
        order: 1,
        title: 'Kiến trúc Mạng, Thiết bị, Môi trường Truyền dẫn & 4 Thành phần Độ trễ',
        subtitle: 'Packet Switching (Store-and-Forward) vs Circuit Switching, công thức độ trễ Kurose-Ross và phân biệt Hub/Switch/Router/Cáp mạng',
        estimatedMinutes: 25,
        uetLink: 'Bám sát Chương 1 giáo trình UET.CN2042 (Mạng máy tính) & Vật lý đại cương 2 (UET.PHY1096)',
        objectives: [
          'Phân biệt Chuyển mạch gói (Packet Switching) và Chuyển mạch kênh (Circuit Switching) theo chuẩn Kurose & Ross.',
          'Tính toán chính xác 4 thành phần độ trễ tại nút mạng (Processing, Queueing, Transmission L/R, Propagation d/s).',
          'Phân biệt đúng chức năng của NIC, Hub, Switch (L2), Router (L3), Access Point và Firewall.',
          'Chọn đúng cáp thẳng (Straight-Through), cáp chéo (Cross-Over), cáp Console và cáp quang SMF/MMF; quy đổi đúng Mbps sang MB/s.'
        ],
        academicSources: [
          { label: 'Kurose & Ross — Ch. 1 Lectures (UMass Amherst)', url: 'https://gaia.cs.umass.edu/kurose_ross/lectures.php' },
          { label: 'Peterson & Davie — Ch. 1 Foundation (CC BY 4.0)', url: 'https://book.systemsapproach.org/foundation.html' },
          { label: 'Loyola IntroNetworks — Ch. 1 Overview', url: 'https://intronetworks.cs.luc.edu/current2/html/intro.html' }
        ],
        analogy: {
          title: 'Ví dụ đời thường: Đặt đường cao tốc (Circuit) vs Bưu phẩm gửi chung đường (Packet)',
          text: 'Điện thoại bàn thời xưa dùng Chuyển mạch kênh: trước khi nói chuyện, nhà mạng phải dành riêng 1 sợi dây xuyên suốt từ A đến B dù hai bên im lặng không nói gì (lãng phí tài nguyên). Ngược lại, Internet dùng Chuyển mạch gói (Packet Switching): dữ liệu được cắt nhỏ thành từng bưu phẩm gọi là Packet, tất cả mọi người dùng chung mặt đường. Khi một Packet tới bưu cục trung gian (Router), bưu cục phải nhận ĐỦ cả bưu phẩm đó rồi mới đọc địa chỉ và đẩy lên xe kế tiếp — cơ chế này gọi là Store-and-Forward.'
        },
        diagram: {
          width: 740,
          height: 210,
          caption: 'Chuyển mạch gói (Store-and-Forward): PC nối Switch (LAN) -> Router (WAN/ISP) -> Server. Mỗi chặng chịu 4 loại độ trễ nút mạng.',
          nodes: [
            { id: 'pc1', type: 'pc', label: 'PC Sinh viên', sub: 'NIC (MAC) | 192.168.1.10', x: 85, y: 60 },
            { id: 'pc2', type: 'pc', label: 'Laptop', sub: 'NIC (MAC) | 192.168.1.11', x: 85, y: 155 },
            { id: 'sw1', type: 'switch', label: 'Switch 2960 (L2)', sub: 'Chuyển tiếp theo MAC', x: 265, y: 108 },
            { id: 'r1', type: 'router', label: 'Router 2911 (L3)', sub: 'Store-and-Forward IP', x: 455, y: 108 },
            { id: 'isp', type: 'cloud', label: 'Mạng lõi ISP', sub: 'Cáp quang SMF', x: 645, y: 108 }
          ],
          links: [
            { from: 'pc1', to: 'sw1', label: 'UTP Thẳng' },
            { from: 'pc2', to: 'sw1', label: 'UTP Thẳng' },
            { from: 'sw1', to: 'r1', label: 'UTP Thẳng' },
            { from: 'r1', to: 'isp', label: 'Fiber L/R & d/s', style: 'dashed' }
          ]
        },
        packetHeader: {
          title: 'Mô hình 4 Thành phần Độ trễ tại một Nút mạng (Nodal Delay — Kurose & Ross Ch. 1.4)',
          subtitle: 'Công thức chuẩn: d_nodal = d_proc + d_queue + d_trans + d_prop',
          fields: [
            { name: '1. d_proc (Xử lý)', size: 'vài micro-giây', tone: 'blue', desc: 'Thời gian Router kiểm tra lỗi bit và tra bảng định tuyến để chọn cổng ra.' },
            { name: '2. d_queue (Hàng đợi)', size: 'biến thiên (ms)', tone: 'amber', desc: 'Thời gian gói tin chờ trong bộ đệm (buffer) khi có nhiều gói đến cùng lúc (gây mất gói nếu đầy!).' },
            { name: '3. d_trans (Truyền tải)', size: 'L / R', tone: 'indigo', desc: 'Thời gian đẩy hết L bit của gói tin lên dây cáp có tốc độ R (bps). Tăng tốc độ mạng R sẽ giảm d_trans!' },
            { name: '4. d_prop (Lan truyền)', size: 'd / s', tone: 'emerald', desc: 'Thời gian tín hiệu vật lý chạy quãng đường d (mét) với vận tốc ánh sáng trong cáp s (~2×10^8 m/s).' }
          ]
        },
        sections: [
          {
            id: 'sec-1',
            heading: '1. Store-and-Forward Packet Switching & Bản chất 4 thành phần độ trễ',
            sourceQuote: {
              citation: 'Kurose & Ross, Computer Networking: A Top-Down Approach, Ch. 1.3 – 1.4',
              original: '"Most packet switches use store-and-forward transmission at the inputs to the links. Store-and-forward transmission means that the switch must receive the entire packet before it can begin to transmit the first bit of the packet onto the outbound link."',
              translation: 'Phần lớn bộ chuyển mạch gói sử dụng cơ chế truyền lưu-và-chuyển-tiếp (store-and-forward) ở đầu vào các liên kết: bộ chuyển mạch bắt buộc phải nhận xong toàn bộ gói tin trước khi có thể bắt đầu đẩy bit đầu tiên của gói tin đó ra đường truyền kế tiếp.'
            },
            html: '<div class="beginner-bridge"><strong>💡 Giải nghĩa cho người mới & Bài toán hay gặp khi thi UET.CN2042:</strong> Người mới rất hay nhầm giữa <strong>Transmission Delay (L/R)</strong> và <strong>Propagation Delay (d/s)</strong>. Hãy tưởng tượng một đoàn 10 xe tải (kích thước gói tin <code>L</code> bit) đi qua trạm thu phí có tốc độ phục vụ <code>R</code> (xe/giây) rồi chạy trên cao tốc dài <code>d</code> (km) với vận tốc xe <code>s</code> (km/h). Thời gian cả 10 xe chui qua trạm thu phí là <code>L/R</code> (Transmission); còn thời gian một chiếc xe chạy hết chiều dài đường cao tốc là <code>d/s</code> (Propagation)!</div><p>Ví dụ tính chuẩn xác: Gửi một gói tin dài <code>L = 12,000 bits</code> (1,500 Bytes) qua đường truyền tốc độ <code>R = 100 Mbps</code> (10^8 bps) dài <code>d = 2,000 km</code> (2×10^6 m) với tốc độ tín hiệu trong cáp <code>s = 2×10^8 m/s</code>:</p><ul><li><code>d_trans = L / R = 12,000 / 100,000,000 = 0.00012 s = 0.12 ms</code>.</li><li><code>d_prop = d / s = (2 × 10^6) / (2 × 10^8) = 0.01 s = 10 ms</code>.</li><li>Như vậy trên đường truyền xuyên quốc gia, độ trễ lan truyền <code>d_prop</code> chiếm phần lớn độ trễ (Ping từ Hà Nội đi Singapore ~35ms dù bạn nâng cấp gói Internet từ 100Mbps lên 1Gbps!).</li></ul>',
            keyTakeaway: 'Nâng băng thông đường truyền (R) giúp giảm Transmission Delay (L/R), nhưng KHÔNG giảm được Propagation Delay (d/s) vốn bị giới hạn bởi tốc độ ánh sáng và chiều dài dây cáp.'
          },
          {
            id: 'sec-2',
            heading: '2. Phân biệt các thiết bị mạng thực tế (Layer 1 → Layer 3 & Bảo mật)',
            sourceQuote: {
              citation: 'Peterson & Davie, Computer Networks: A Systems Approach, Ch. 3.1 (Switching)',
              original: '"Switches operate at the link layer by forwarding frames based on MAC addresses, whereas routers operate at the network layer by forwarding packets based on IP addresses across heterogeneous networks."',
              translation: 'Switch hoạt động ở tầng liên kết dữ liệu bằng cách chuyển tiếp các khung tin dựa trên địa chỉ MAC, trong khi Router hoạt động ở tầng mạng bằng cách định tuyến gói tin dựa trên địa chỉ IP xuyên qua các mạng không đồng nhất.'
            },
            html: '<ul><li><strong>NIC (Network Interface Card):</strong> Card mạng gắn trên bo mạch chủ. Mang sẵn địa chỉ vật lý <strong>MAC 48-bit</strong> duy nhất toàn cầu (Burned-In Address).</li><li><strong>Repeater &amp; Hub (Tầng 1 — Đã lỗi thời):</strong> Chỉ khuếch đại tín hiệu điện và sao chép mù quáng sang TẤT CẢ các cổng khác. Tất cả máy cắm Hub tạo thành 1 <em>Collision Domain</em> (đụng độ tín hiệu, chỉ chạy Half-Duplex).</li><li><strong>Switch (Tầng 2 — Chuẩn LAN):</strong> Lưu bảng <code>MAC ↔ Cổng</code> (CAM Table), chỉ gửi frame đúng cổng đích. Mỗi cổng Switch là một Collision Domain riêng biệt hỗ trợ <strong>Full-Duplex</strong> (vừa gửi vừa nhận đồng thời).</li><li><strong>Router (Tầng 3 — Biên mạng):</strong> Tách biệt các <em>Broadcast Domain</em> (chặn gói Broadcast), đọc địa chỉ IP đích để định tuyến giữa nhiều mạng LAN/WAN khác nhau.</li><li><strong>Access Point (AP) &amp; Firewall:</strong> AP chuyển đổi khung Ethernet có dây sang chuẩn sóng vô tuyến IEEE 802.11; Firewall kiểm tra trạng thái kết nối và luật bảo mật tại cửa ngõ mạng.</li></ul>',
            keyTakeaway: 'Switch tạo mạng cục bộ (LAN) dùng địa chỉ MAC; Router nối nhiều mạng khác nhau lại (Internetwork) dùng địa chỉ IP.'
          },
          {
            id: 'sec-3',
            heading: '3. Chuẩn dây cáp UTP (TIA/EIA-568), Cáp quang & Đơn vị bps vs B/s',
            sourceQuote: {
              citation: 'Loyola University Chicago IntroNetworks, Ch. 1.2 & Ch. 2 (Media & Ethernet)',
              original: '"Unshielded Twisted Pair (UTP) Category 5e/6 cabling supports Gigabit Ethernet up to 100 meters, while single-mode optical fiber uses laser light for long-haul transmissions spanning tens of kilometers."',
              translation: 'Cáp xoắn đôi không chống nhiễu UTP Cat5e/6 hỗ trợ Ethernet tốc độ Gigabit ở khoảng cách tối đa 100 mét, trong khi cáp quang Single-mode sử dụng tia laser để truyền dẫn đường dài qua hàng chục kilomet.'
            },
            html: '<div class="data-table-wrap"><table class="data-table"><thead><tr><th>Loại cáp / Chuẩn bấm</th><th>Thông số chuẩn kỹ thuật</th><th>Khi nào sử dụng?</th></tr></thead><tbody><tr><td><strong>UTP Straight-Through (Cáp thẳng)</strong></td><td>Hai đầu bấm giống nhau (cùng chuẩn T568B). Tối đa <strong>100 mét</strong>.</td><td>Nối 2 thiết bị <em>khác loại</em>: PC ↔ Switch, Switch ↔ Router.</td></tr><tr><td><strong>UTP Cross-Over (Cáp chéo)</strong></td><td>Đảo cặp dây phát (1-2) sang cặp nhận (3-6) (1 đầu T568A, 1 đầu T568B).</td><td>Nối 2 thiết bị <em>cùng nhóm</em>: PC ↔ PC, Switch ↔ Switch, Router ↔ Router, Router ↔ PC.</td></tr><tr><td><strong>Cáp Console (Rollover)</strong></td><td>Đầu RJ45/USB cắm thẳng vào cổng <code>Console</code> xanh dương.</td><td>Cắm trực tiếp cấu hình Router/Switch mới khi chưa có IP.</td></tr><tr><td><strong>Cáp quang MMF vs SMF</strong></td><td><strong>Multi-mode (MMF)</strong> lõi lớn (50/62.5 µm, đèn LED, vài trăm mét). <strong>Single-mode (SMF)</strong> lõi 9 µm, tia Laser, vài chục km.</td><td>MMF dùng nội bộ Data Center/tòa nhà; SMF nối liên tỉnh/ISP.</td></tr></tbody></table></div><p><strong>Quy đổi băng thông &amp; dung lượng (hay nhầm):</strong> Truyền thông mạng đo bằng <strong>bit/giây</strong> (<code>1 Mbps = 10^6 bps</code>), còn lưu trữ file trên OS đo bằng <strong>Byte</strong> (<code>1 Byte = 8 bits</code>). Gói Internet <code>200 Mbps</code> có tốc độ tải tối đa lý thuyết là <code>200 / 8 = 25 MB/s</code>.</p>',
            keyTakeaway: 'Cáp đồng UTP giới hạn 100m; 1 Byte = 8 bits (chia 8 khi đổi Mbps sang MB/s).'
          }
        ],
        cliPreview: [
          { cmd: 'ipconfig /all', desc: '[Windows] Kiểm tra địa chỉ MAC (Physical Address) và IP của NIC' },
          { cmd: 'ping -n 4 8.8.8.8', desc: 'Đo Round-Trip Time (RTT = tổng 2 chiều d_nodal) tới DNS Google' }
        ],
        commonMistakes: [
          'Nhầm d_trans = L/R (thời gian đẩy gói lên dây) với d_prop = d/s (thời gian tín hiệu chạy hết chiều dài dây).',
          'Nhầm đơn vị Mbps với MB/s (quên 1 Byte = 8 bits).',
          'Dùng dây Console (dây cấu hình serial) cắm vào cổng dữ liệu FastEthernet/GigabitEthernet.'
        ],
        linkedLabIds: ['lab-00', 'lab-01'],
        quiz: [
          {
            question: 'Một gói tin dài L = 8,000 bits đi qua một liên kết có băng thông R = 10 Mbps (10^7 bps) và chiều dài cáp d = 1,000 km (tốc độ truyền tín hiệu s = 2×10^8 m/s). Giá trị Transmission Delay (d_trans) và Propagation Delay (d_prop) lần lượt là bao nhiêu?',
            options: [
              'd_trans = 0.8 ms và d_prop = 5 ms',
              'd_trans = 5 ms và d_prop = 0.8 ms',
              'd_trans = 8 ms và d_prop = 50 ms',
              'd_trans = 0.8 ms và d_prop = 0.5 ms'
            ],
            correctIndex: 0,
            explanation: 'd_trans = L / R = 8,000 / 10,000,000 = 0.0008 s = 0.8 ms. d_prop = d / s = 1,000,000 / 200,000,000 = 0.005 s = 5 ms.'
          },
          {
            question: 'Theo định nghĩa Store-and-Forward Packet Switching trong Kurose & Ross, bộ định tuyến trung gian phải làm gì trước khi truyền bit đầu tiên của gói tin ra cổng kế tiếp?',
            options: [
              'Truyền ngay từng bit vừa nhận được mà không cần chờ',
              'Nhận hoàn chỉnh toàn bộ gói tin vào bộ đệm trước rồi mới kiểm tra lỗi và đẩy ra ngoài',
              'Gửi bản sao cho tất cả các cổng như Hub',
              'Thiết lập mạch vật lý cố định trước 30 giây'
            ],
            correctIndex: 1,
            explanation: 'Store-and-Forward yêu cầu nút mạng nhận đủ toàn bộ các bit của packet trước khi bắt đầu phát gói đó sang liên kết tiếp theo.'
          },
          {
            question: 'Loại cáp quang nào dùng tia laser, lõi nhỏ (~9 µm) và truyền dẫn được hàng chục kilomet giữa các tòa nhà / tỉnh thành?',
            options: ['UTP Cat5e', 'Cáp quang Multi-Mode (MMF)', 'Cáp quang Single-Mode (SMF)', 'Cáp Console RJ45'],
            correctIndex: 2,
            explanation: 'Single-mode fiber (SMF) dùng nguồn sáng laser truyền dọc theo 1 mode duy nhất nên ít tán sắc, đi xa hàng chục km.'
          }
        ]
      },
      {
        id: 'p1-l2',
        phaseId: 'phase-1',
        order: 2,
        title: 'Phân tầng Giao thức (OSI 7 tầng & TCP/IP) & Cơ chế Đóng gói PDU',
        subtitle: 'Nguyên lý Service/Protocol/Interface theo Peterson & Davie, giải mã Encapsulation và 3 khóa Multiplexing (EtherType, IP Proto, Port)',
        estimatedMinutes: 25,
        uetLink: 'Trọng tâm Chương 1 môn UET.CN2042 — câu hỏi lý thuyết & vẽ sơ đồ đóng gói gói tin',
        objectives: [
          'Hiểu kiến trúc phân tầng trừu tượng hóa (Layering), Service vs Protocol theo Peterson & Davie và CNP3.',
          'Thuộc tên 7 tầng OSI, 5 tầng mô hình tham chiếu Internet và 5 loại PDU tương ứng.',
          'Theo dõi được sự thay đổi của Header tầng 2 và tầng 3 khi gói tin đi qua Switch và Router.',
          'Biết 3 trường phân kênh (Demultiplexing Keys): EtherType, IP Protocol Number và TCP/UDP Port.'
        ],
        academicSources: [
          { label: 'Peterson & Davie — Ch. 1.3 Network Architecture', url: 'https://book.systemsapproach.org/foundation/architecture.html' },
          { label: 'UCLouvain CNP3 — Principles & Layering', url: 'https://www.computer-networking.info/syllabus/default/principles/index.html' },
          { label: 'IETF RFC 1122 — Requirements for Internet Hosts', url: 'https://www.rfc-editor.org/rfc/rfc1122' }
        ],
        analogy: {
          title: 'Ví dụ đời thường: Đặt chiếc bàn phím cơ từ Hà Nội vào TP.HCM',
          text: 'Dữ liệu ứng dụng (lá thư đặt hàng) được đặt vào hộp có đánh số thứ tự để kiểm đủ kiện (Transport Segment). Hộp đó bỏ vào thùng carton ghi địa chỉ gốc và địa chỉ đích cố định (Network Packet). Mỗi chặng xe tải chở thùng carton lại dán vận đơn chuyến xe hiện tại (Data Link Frame) rồi chạy trên đường nhựa (Physical Bits). Qua mỗi trạm trung chuyển (Router), nhân viên bóc vận đơn xe cũ, đọc địa chỉ thùng carton rồi dán vận đơn xe chặng mới!'
        },
        diagram: {
          width: 740,
          height: 225,
          caption: 'Đóng gói (Encapsulation) từ trên xuống tại máy gửi & Mở gói từng lớp tại máy nhận (Router trung gian chỉ xử lý tới Tầng 3).',
          nodes: [
            { id: 'app', type: 'server', label: 'Tầng 7-5: Data', sub: 'HTTP / DNS / SSH', x: 95, y: 110 },
            { id: 'trans', type: 'pc', label: 'Tầng 4: Segment', sub: '+TCP/UDP Hdr (Port)', x: 245, y: 110 },
            { id: 'net', type: 'router', label: 'Tầng 3: Packet', sub: '+IP Hdr (IP Src/Dst)', x: 400, y: 110 },
            { id: 'dl', type: 'switch', label: 'Tầng 2: Frame', sub: '+MAC Hdr & FCS Trailer', x: 555, y: 110 },
            { id: 'phy', type: 'cloud', label: 'Tầng 1: Bits', sub: 'Xung điện / Ánh sáng', x: 680, y: 110 }
          ],
          links: [
            { from: 'app', to: 'trans', label: 'Encapsulate' },
            { from: 'trans', to: 'net', label: '+20B IP' },
            { from: 'net', to: 'dl', label: '+14B MAC + 4B FCS' },
            { from: 'dl', to: 'phy', label: 'Transmit' }
          ]
        },
        packetHeader: {
          title: 'Giải phẫu 1 Khung Ethernet hoàn chỉnh trên dây cáp (Nested Encapsulation + Khóa Demultiplexing)',
          subtitle: 'Mỗi Header chứa một trường chỉ dẫn cho máy nhận biết phải đưa phần ruột lên giao thức nào ở tầng trên!',
          fields: [
            { name: 'Ethernet Header (L2)', size: '14 Bytes', tone: 'indigo', desc: 'MAC Đích (6B) + MAC Nguồn (6B) + EtherType (2B: 0x0800=IPv4, 0x0806=ARP, 0x86DD=IPv6).' },
            { name: 'IPv4 Header (L3)', size: '20 Bytes', tone: 'blue', desc: 'IP Nguồn/Đích (8B) + TTL + Protocol (1B: 1=ICMP, 6=TCP, 17=UDP).' },
            { name: 'TCP Header (L4)', size: '20 Bytes', tone: 'emerald', desc: 'Port Nguồn (2B) + Port Đích (2B, vd 443=HTTPS, 22=SSH) + Seq/Ack.' },
            { name: 'App Payload (L7)', size: 'Biến thiên', tone: 'neutral', desc: 'Dữ liệu thực sự (HTTP GET /index.html, truy vấn DNS, dòng lệnh SSH...).' },
            { name: 'FCS Trailer (L2)', size: '4 Bytes', tone: 'amber', desc: 'Mã kiểm tra dư vòng CRC-32 giúp Switch/NIC phát hiện bit lỗi trên đường truyền.' }
          ]
        },
        sections: [
          {
            id: 'sec-1',
            heading: '1. Kiến trúc Phân tầng (Layering): Đối chiếu OSI 7 tầng & Mô hình Internet 5 tầng',
            sourceQuote: {
              citation: 'Peterson & Davie, Computer Networks: A Systems Approach, Ch. 1.3',
              original: '"Layering provides two nice features. First, it decomposes the problem of building a network into more manageable components. Second, it provides a more modular design."',
              translation: 'Phân tầng mang lại hai ưu điểm tuyệt vời: Thứ nhất, nó chia nhỏ bài toán xây dựng mạng phức tạp thành các thành phần dễ quản lý hơn. Thứ hai, nó tạo ra thiết kế dạng mô-đun (thay đổi công nghệ 1 tầng không làm hỏng các tầng khác).'
            },
            html: '<div class="data-table-wrap"><table class="data-table"><thead><tr><th>Tầng ISO/OSI (7 tầng)</th><th>Mô hình Internet / UET (5 tầng)</th><th>PDU</th><th>Chức năng cốt lõi &amp; Ví dụ</th></tr></thead><tbody><tr><td><strong>7. Application</strong><br><strong>6. Presentation</strong> (Mã hóa/Nén)<br><strong>5. Session</strong> (Phiên)</td><td><strong>5. Application</strong></td><td><strong>Data</strong> (Message)</td><td>Giao tiếp ứng dụng người dùng, định dạng JSON/HTML, mã hóa TLS. Giao thức: HTTP, DNS, DHCP, SSH.</td></tr><tr><td><strong>4. Transport</strong></td><td><strong>4. Transport</strong></td><td><strong>Segment</strong> (TCP)<br><strong>Datagram</strong> (UDP)</td><td>Truyền tin tiến trình-tới-tiến trình (Process-to-Process) qua <strong>Port</strong>; kiểm soát tin cậy (TCP) &amp; tắc nghẽn.</td></tr><tr><td><strong>3. Network</strong></td><td><strong>3. Network</strong></td><td><strong>Packet</strong> (Datagram)</td><td>Đánh địa chỉ logic <strong>IP</strong> toàn cầu, định tuyến (Routing) &amp; chuyển tiếp qua nhiều mạng. Thiết bị: <strong>Router</strong>.</td></tr><tr><td><strong>2. Data Link</strong></td><td><strong>2. Link</strong></td><td><strong>Frame</strong></td><td>Truyền khung tin giữa 2 nút kề nhau trên cùng 1 đoạn dây/Wi-Fi bằng địa chỉ <strong>MAC</strong>, kiểm lỗi FCS. Thiết bị: <strong>Switch</strong>.</td></tr><tr><td><strong>1. Physical</strong></td><td><strong>1. Physical</strong></td><td><strong>Bits</strong></td><td>Mã hóa bit 0/1 thành xung điện áp, xung ánh sáng hoặc sóng vô tuyến. Thiết bị: Cáp, Hub, Repeater.</td></tr></tbody></table></div>',
            keyTakeaway: 'Tầng 6 (TLS/mã hóa, UTF-8) và Tầng 5 (quản lý phiên) trong OSI thường được gộp thẳng vào tầng Application của ngăn xếp TCP/IP thực tế.'
          },
          {
            id: 'sec-2',
            heading: '2. Hành trình Encapsulation & Decapsulation: Vì sao MAC đổi còn IP giữ nguyên?',
            sourceQuote: {
              citation: 'UCLouvain CNP3, Ch. 1 — Reference Models & Encapsulation',
              original: '"Each layer adds its own header (and possibly a trailer) to the SDU received from the upper layer. Intermediate routers only inspect up to the Network layer header, replacing the Data Link header at each hop."',
              translation: 'Mỗi tầng gắn thêm phần tiêu đề riêng (và có thể thêm phần đuôi ở tầng 2) vào dữ liệu nhận từ tầng trên. Các bộ định tuyến trung gian chỉ mở kiểm tra đến tiêu đề tầng Mạng (IP) và thay thế tiêu đề tầng Liên kết (MAC) ở từng chặng nhảy.'
            },
            html: '<div class="beginner-bridge"><strong>🔍 So sánh 3 loại địa chỉ (MAC vs IP vs Port):</strong><ul><li><strong>Địa chỉ MAC (Tầng 2, 48-bit):</strong> Có ý nghĩa <em>cục bộ từng chặng (hop-by-hop)</em>. Khi PC gửi ra Internet, MAC đích ban đầu là <strong>MAC của Default Gateway (Router R1)</strong>, KHÔNG phải MAC của Google! Qua mỗi Router, Header L2 cũ bị tháo bỏ và thay bằng cặp MAC mới của chặng kế tiếp.</li><li><strong>Địa chỉ IP (Tầng 3, 32-bit):</strong> Có ý nghĩa <em>từ đầu đến cuối (end-to-end)</em> từ máy gửi tới máy đích (trừ khi đi qua NAT).</li><li><strong>Số Port (Tầng 4, 16-bit 0–65535):</strong> Định danh <em>đúng ứng dụng/tiến trình</em> trên cùng một máy tính (Demultiplexing giữa Chrome, Zalo, Terminal SSH).</li></ul></div>',
            keyTakeaway: 'Khi gói tin đi qua Router: IP nguồn/đích giữ nguyên (nếu không NAT), TTL giảm đi 1, còn MAC nguồn/đích đổi mới hoàn toàn và FCS tính lại!'
          },
          {
            id: 'sec-3',
            heading: '3. Cơ chế Multiplexing / Demultiplexing nhờ các trường định danh',
            sourceQuote: {
              citation: 'IETF RFC 1122 & IEEE 802.3 Type Field Specification',
              original: '"The EtherType field in the Ethernet frame identifies which network-layer protocol is encapsulated in the payload (0x0800 for IPv4, 0x0806 for ARP, 0x86DD for IPv6); similarly, the IP Protocol field demultiplexes to Transport protocols."',
              translation: 'Trường EtherType trong khung Ethernet cho biết giao thức tầng mạng nào được bọc bên trong (0x0800 là IPv4, 0x0806 là ARP, 0x86DD là IPv6); tương tự, trường Protocol trong gói IP phân kênh lên các giao thức tầng Giao vận (6 là TCP, 17 là UDP, 1 là ICMP).'
            },
            html: '<p>Nhờ các con số định danh chuẩn hóa này, phần mềm Wireshark và card mạng có thể giải mã chuẩn xác từng lớp giao thức lồng nhau mà không bao giờ đoán mò:</p><ul><li><strong>EtherType (Tầng 2 → 3):</strong> <code>0x0800</code> (IPv4), <code>0x0806</code> (ARP), <code>0x86DD</code> (IPv6), <code>0x8100</code> (Thẻ VLAN 802.1Q).</li><li><strong>IP Protocol (Tầng 3 → 4):</strong> <code>1</code> (ICMP/Ping), <code>6</code> (TCP), <code>17</code> (UDP), <code>89</code> (OSPF).</li><li><strong>Port Đích (Tầng 4 → 7):</strong> <code>22</code> (SSH), <code>53</code> (DNS), <code>80</code> (HTTP), <code>443</code> (HTTPS).</li></ul>',
            keyTakeaway: 'Ba chìa khóa giải mã gói tin trên Wireshark: EtherType (L2->L3), IP Protocol (L3->L4), Port Number (L4->L7).'
          }
        ],
        cliPreview: [
          { cmd: 'Switch# show mac address-table', desc: 'Kiểm tra bảng địa chỉ MAC Tầng 2 của Switch' },
          { cmd: 'Router# show ip route', desc: 'Kiểm tra bảng định tuyến Tầng 3 mà Router dùng để forward Packet' }
        ],
        commonMistakes: [
          'Nghĩ rằng PC đặt MAC đích là MAC của máy chủ Facebook ở Mỹ (sai — MAC đích luôn là Default Gateway nếu khác mạng LAN!).',
          'Gọi nhầm PDU của Tầng 2 là Packet (Tầng 2 = Frame, Tầng 3 = Packet, Tầng 4 = Segment).',
          'Nhầm thứ tự 7 tầng OSI (Tầng 1 nằm dưới cùng là Physical, Tầng 7 nằm trên cùng là Application).'
        ],
        linkedLabIds: ['lab-01'],
        quiz: [
          {
            question: 'Khi một gói tin IP đi từ PC của bạn (mạng LAN 192.168.1.0/24) qua 3 con Router để tới Web Server 93.184.216.34, khung Ethernet đầu tiên rời khỏi PC của bạn có chứa địa chỉ MAC đích là của thiết bị nào?',
            options: [
              'MAC của Web Server 93.184.216.34',
              'MAC của Switch LAN đang cắm PC',
              'MAC của cổng Router Default Gateway (192.168.1.1)',
              'MAC Broadcast FF:FF:FF:FF:FF:FF'
            ],
            correctIndex: 2,
            explanation: 'Vì IP đích nằm ngoài mạng LAN, PC đẩy gói tin tới Default Gateway nên MAC đích ở Frame tầng 2 là MAC của cổng Router Gateway.'
          },
          {
            question: 'Khi một Switch Layer 2 nhận được 1 Ethernet Frame hoàn chỉnh, nó dựa vào trường nào để biết phần dữ liệu bên trong là gói IPv4 (0x0800) hay bản tin ARP (0x0806)?',
            options: ['TTL (Time to Live)', 'EtherType (2-byte trong Ethernet Header)', 'IP Protocol Field', 'Port Đích'],
            correctIndex: 1,
            explanation: 'Trường EtherType nằm ở byte thứ 13–14 của Ethernet II Header xác định giao thức tầng trên được đóng gói bên trong.'
          },
          {
            question: 'Giá trị trường Protocol = 6 trong tiêu đề gói tin IPv4 cho biết lớp đóng gói bên trong là giao thức nào?',
            options: ['ICMP', 'UDP', 'TCP', 'OSPF'],
            correctIndex: 2,
            explanation: 'Theo quy định IANA/RFC: 1 = ICMP, 6 = TCP, 17 = UDP, 89 = OSPF.'
          }
        ]
      },
      {
        id: 'p1-l3',
        phaseId: 'phase-1',
        order: 3,
        title: 'Đặc tả Giao thức IPv4 (RFC 791), Hệ Nhị phân & Không gian Địa chỉ (RFC 1918)',
        subtitle: 'Giải phẫu toàn bộ 20-byte IPv4 Header, TTL, Phân mảnh MTU, Bitwise AND và phân loại Private/APIPA/Loopback',
        estimatedMinutes: 25,
        uetLink: 'Cốt lõi Chương Network Layer Data Plane của UET.CN2042 & kiến trúc bit trong UET.CE2021',
        objectives: [
          'Đọc hiểu ý nghĩa từng trường trong Header IPv4 20-byte chuẩn RFC 791 (TTL, Protocol, Flags, Fragment Offset, Checksum).',
          'Chuyển đổi qua lại số thập phân 8-bit ↔ nhị phân bằng dãy trọng số 128–64–32–16–8–4–2–1 trong 20 giây.',
          'Thực hiện phép toán Bitwise AND (IP & Subnet Mask) để chứng minh bản chất toán học của Network ID.',
          'Phân biệt chuẩn xác các dải Private IP (RFC 1918), Loopback, APIPA (RFC 3927) và Multicast.'
        ],
        academicSources: [
          { label: 'IETF RFC 791 — Internet Protocol (IPv4 Standard)', url: 'https://www.rfc-editor.org/rfc/rfc791' },
          { label: 'Loyola IntroNetworks — Ch. 9 IP version 4', url: 'https://intronetworks.cs.luc.edu/current2/html/ipv4.html' },
          { label: 'IETF RFC 1918 — Address Allocation for Private Internets', url: 'https://www.rfc-editor.org/rfc/rfc1918' }
        ],
        analogy: {
          title: 'Ví dụ đời thường: Tên đường (Network ID) + Số nhà (Host ID) & Tuổi thọ gói tin (TTL)',
          text: 'Địa chỉ IP giống như "Số 144, Đường Xuân Thủy": mọi ngôi nhà trên cùng một con phố đều dùng chung tên đường (Network ID), chỉ khác số nhà (Host ID). Còn trường <strong>TTL (Time To Live)</strong> trong tiêu đề IPv4 giống như phiếu đếm bước: cứ đi qua mỗi Router thì bị trừ 1. Nếu chẳng may mạng bị vòng lặp định tuyến, TTL về 0 thì Router vứt gói tin đi ngay để tránh tắc nghẽn vĩnh viễn trên Internet!'
        },
        diagram: {
          width: 720,
          height: 195,
          caption: 'Phép toán Bitwise AND (IP & Mask): 24 bit đầu là Network Prefix (mạng 192.168.1.0), 8 bit cuối là Host ID (.10).',
          nodes: [
            { id: 'o1', type: 'router', label: 'Octet 1: 192', sub: '11000000 (Net)', x: 105, y: 95 },
            { id: 'o2', type: 'router', label: 'Octet 2: 168', sub: '10101000 (Net)', x: 275, y: 95 },
            { id: 'o3', type: 'router', label: 'Octet 3: 1', sub: '00000001 (Net)', x: 445, y: 95 },
            { id: 'o4', type: 'pc', label: 'Octet 4: 10', sub: '00001010 (Host)', x: 615, y: 95 }
          ],
          links: [
            { from: 'o1', to: 'o2', label: 'Mask 255' },
            { from: 'o2', to: 'o3', label: 'Mask 255' },
            { from: 'o3', to: 'o4', label: 'Ranh giới /24', style: 'dashed' }
          ]
        },
        packetHeader: {
          title: 'Cấu trúc IPv4 Header Chuẩn 20 Bytes (RFC 791 Section 3.1)',
          subtitle: 'Mỗi hàng trong RFC dài đúng 32 bit (4 Bytes). Phần Header tối thiểu = 5 hàng × 4 Bytes = 20 Bytes (IHL = 5).',
          fields: [
            { name: 'Ver (4b) + IHL (4b)', size: '1 Byte', tone: 'blue', desc: 'Version = 4 (IPv4). IHL = độ dài header tính theo cụm 4 byte (thường = 5 -> 20B).' },
            { name: 'DSCP (6b) + ECN (2b)', size: '1 Byte', tone: 'neutral', desc: 'Đánh dấu ưu tiên QoS (cho VoIP/Video) và cảnh báo tắc nghẽn sớm.' },
            { name: 'Total Length', size: '2 Bytes', tone: 'blue', desc: 'Tổng kích thước cả IP Header + Payload (tối đa 65,535 bytes; thường ≤ MTU 1500B).' },
            { name: 'ID + Flags + Frag Offset', size: '4 Bytes', tone: 'amber', desc: 'Phân mảnh gói tin (Fragmentation) nếu đi qua liên kết có MTU nhỏ hơn (cờ DF = Don\'t Fragment).' },
            { name: 'TTL (Time To Live)', size: '1 Byte', tone: 'emerald', desc: 'Số hop tối đa (vd 64 Linux, 128 Windows). Giảm 1 ở mỗi Router; về 0 -> vứt bỏ & gửi ICMP Time Exceeded (cơ chế lệnh traceroute!).' },
            { name: 'Protocol', size: '1 Byte', tone: 'indigo', desc: 'Chỉ định giao thức tầng 4: 1 (ICMP), 6 (TCP), 17 (UDP), 89 (OSPF).' },
            { name: 'Header Checksum', size: '2 Bytes', tone: 'neutral', desc: 'Kiểm lỗi phần IP Header; phải tính lại ở mỗi Router vì TTL vừa bị giảm 1.' },
            { name: 'Source & Dest IPv4', size: '8 Bytes (4B+4B)', tone: 'blue', desc: 'Địa chỉ IP 32-bit của máy gửi và máy nhận đích.' }
          ]
        },
        sections: [
          {
            id: 'sec-1',
            heading: '1. Đặc tả IPv4 Header (RFC 791), MTU 1500B & Cách lệnh traceroute lợi dụng TTL',
            sourceQuote: {
              citation: 'IETF RFC 791 — Section 3.1 (Internet Header Format)',
              original: '"Time to Live: 8 bits. This field indicates the maximum time the datagram is allowed to remain in the internet system. If this field contains the value zero, then the datagram must be destroyed."',
              translation: 'Time to Live (8 bit): Trường này chỉ định thời gian/số chặng tối đa mà gói tin được phép tồn tại trong hệ thống liên mạng. Nếu trường này về giá trị 0, gói tin bắt buộc phải bị hủy bỏ.'
            },
            html: '<div class="beginner-bridge"><strong>💡 Bí mật của lệnh <code>tracert / traceroute</code>:</strong> Khi bạn chạy <code>tracert 8.8.8.8</code>, máy tính cố tình gửi gói thăm dò đầu tiên với <code>TTL = 1</code> -> Router đầu tiên trừ đi còn 0, vứt gói tin và trả về thông báo lỗi <em>ICMP Time Exceeded</em> kèm IP của chính Router đó! Tiếp theo PC gửi gói thứ hai với <code>TTL = 2</code> -> lòi ra Router thứ 2... Cứ thế vẽ trọn bản đồ từng chặng nhảy xuyên thế giới!</div>',
            keyTakeaway: 'TTL là lá chắn chống vòng lặp định tuyến Tầng 3 và là cơ chế cốt lõi để lệnh traceroute/mtr dò đường đi.'
          },
          {
            id: 'sec-2',
            heading: '2. Đổi Nhị phân 8-bit nhanh & Bản chất Bitwise AND của Subnet Mask',
            sourceQuote: {
              citation: 'Loyola IntroNetworks, Ch. 9.4 — Classless IP Delivery & Bitmasks',
              original: '"To determine whether a destination IP address belongs to a given subnet, a host or router performs a bitwise AND of the IP address with the subnet mask and compares the result to the subnet prefix."',
              translation: 'Để xác định một địa chỉ IP đích có thuộc về một mạng con cho trước hay không, máy trạm hoặc bộ định tuyến thực hiện phép toán AND từng bit giữa địa chỉ IP đó với Subnet Mask rồi so sánh kết quả với tiền tố mạng.'
            },
            html: '<p><strong>Dãy 8 trọng số nhị phân (cần thuộc lòng):</strong> <code>128 | 64 | 32 | 16 | 8 | 4 | 2 | 1</code> (tổng cả 8 số = 255).</p><div class="data-table-wrap"><table class="data-table"><thead><tr><th>Số thập phân</th><th>128</th><th>64</th><th>32</th><th>16</th><th>8</th><th>4</th><th>2</th><th>1</th><th>Kết quả nhị phân</th></tr></thead><tbody><tr><td><strong>192</strong> (= 128 + 64)</td><td>1</td><td>1</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td><code>11000000</code></td></tr><tr><td><strong>168</strong> (= 128 + 32 + 8)</td><td>1</td><td>0</td><td>1</td><td>0</td><td>1</td><td>0</td><td>0</td><td>0</td><td><code>10101000</code></td></tr><tr><td><strong>240</strong> (= 128+64+32+16)</td><td>1</td><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td><td>0</td><td>0</td><td><code>11110000</code></td></tr></tbody></table></div><p>Ví dụ Bitwise AND với <code>192.168.1.75</code> và Mask <code>255.255.255.192</code> (<code>/26</code>): ở Octet thứ 4, <code>75 = 01001011</code> AND với <code>192 = 11000000</code> → ra <code>01000000 = 64</code>. Do đó Network ID chắc chắn là <code>192.168.1.64</code>!</p>',
            keyTakeaway: 'Phép toán (IP AND Subnet Mask) luôn cho ra chính xác Network ID của dải mạng chứa IP đó.'
          },
          {
            id: 'sec-3',
            heading: '3. Không gian địa chỉ Private (RFC 1918), Loopback & APIPA (RFC 3927)',
            sourceQuote: {
              citation: 'IETF RFC 1918 — Section 3 (Private Address Space)',
              original: '"The Internet Assigned Numbers Authority (IANA) has reserved the following three blocks of the IP address space for private internets: 10.0.0.0 - 10.255.255.255 (10/8 prefix), 172.16.0.0 - 172.31.255.255 (172.16/12 prefix), 192.168.0.0 - 192.168.255.255 (192.168/16 prefix)."',
              translation: 'IANA đã dành riêng 3 khối địa chỉ IPv4 cho các mạng nội bộ dùng miễn phí (không định tuyến trực tiếp trên Internet công cộng): 10.0.0.0/8, 172.16.0.0/12 và 192.168.0.0/16.'
            },
            html: '<ul><li><strong>Private Lớp A (<code>10.0.0.0/8</code>):</strong> Tập đoàn lớn, Data Center, Cloud VPC.</li><li><strong>Private Lớp B (<code>172.16.0.0/12</code>, tức <code>172.16.x.x</code> tới <code>172.31.x.x</code>):</strong> Mạng trường đại học, Docker bridge.</li><li><strong>Private Lớp C (<code>192.168.0.0/16</code>):</strong> Mạng gia đình, văn phòng nhỏ, bài lab Packet Tracer.</li><li><strong>Loopback (<code>127.0.0.0/8</code>):</strong> <code>127.0.0.1</code> luôn trỏ về chính máy hiện tại để test ngăn xếp TCP/IP.</li><li><strong>APIPA / Link-Local (<code>169.254.0.0/16</code>, RFC 3927):</strong> Windows/macOS tự gán khi gửi DHCP Discover không thấy DHCP Server trả lời (dấu hiệu lỗi mất kết nối LAN/DHCP!).</li></ul>',
            keyTakeaway: 'Thấy máy có IP 169.254.x.x nghĩa là mất liên lạc với DHCP Server; thấy 172.32.x.x là Public IP (vì RFC 1918 chỉ tới 172.31.255.255).'
          }
        ],
        cliPreview: [
          { cmd: 'ping 127.0.0.1', desc: 'Kiểm tra nội tại TCP/IP Stack trên card mạng' },
          { cmd: 'Router(config-if)# ip address 172.16.10.1 255.255.255.0', desc: 'Gán địa chỉ Private lớp B chia subnet /24 lên cổng Router' }
        ],
        commonMistakes: [
          'Nhầm 172.32.0.1 là Private IP (dải RFC 1918 lớp B chỉ kết thúc ở 172.31.255.255!).',
          'Nhầm tưởng gói tin TTL = 0 vẫn đi tới đích được (bị Router vứt bỏ ngay lập tức!).',
          'Gán IP Network hoặc Broadcast (bit host toàn 0 hoặc toàn 1) cho máy tính đầu cuối.'
        ],
        linkedLabIds: ['lab-01'],
        quiz: [
          {
            question: 'Khi chạy lệnh traceroute/tracert, công cụ này dựa vào trường nào trong tiêu đề IPv4 Header để ép các Router trung gian dọc đường lộ diện?',
            options: ['Header Checksum', 'Time To Live (TTL)', 'DSCP / QoS', 'Fragment Offset'],
            correctIndex: 1,
            explanation: 'traceroute tăng dần TTL từ 1, 2, 3... để mỗi Router làm TTL giảm về 0 phải trả về bản tin ICMP Time Exceeded chứa IP của mình.'
          },
          {
            question: 'Kết quả của phép toán Bitwise AND giữa IP 192.168.10.150 và Subnet Mask 255.255.255.224 (/27) là địa chỉ mạng nào?',
            options: ['192.168.10.0', '192.168.10.96', '192.168.10.128', '192.168.10.160'],
            correctIndex: 2,
            explanation: '150 = 10010110, 224 = 11100000. Phép AND cho ra 10000000 = 128 => Network ID là 192.168.10.128.'
          },
          {
            question: 'Địa chỉ nào sau đây thuộc dải Private IPv4 theo đặc tả RFC 1918?',
            options: ['172.15.20.1', '172.24.8.10', '192.169.1.5', '169.254.1.10'],
            correctIndex: 1,
            explanation: 'Dải RFC 1918 lớp B là 172.16.0.0/12 (172.16.0.0 – 172.31.255.255). 169.254.x.x là Link-Local/APIPA (RFC 3927).'
          }
        ]
      },
      {
        id: 'p1-l4',
        phaseId: 'phase-1',
        order: 4,
        title: 'Thuật toán Chia Mạng Con (CIDR Subnetting, VLSM) & Kiến trúc IPv6 (RFC 8200)',
        subtitle: 'Chứng minh toán học phương pháp Bước nhảy, quy trình chia VLSM không chồng lấn & giải phẫu Header IPv6 40-byte tối giản',
        estimatedMinutes: 30,
        uetLink: 'Kỹ năng trọng tâm để làm bài tập lớn quy hoạch mạng ở UET.CN2042 và bài thi CCNA',
        objectives: [
          'Tính nhanh Network ID, Broadcast, First/Last Host cho mọi prefix từ /8 đến /30 bằng công thức Bước nhảy (256 - Mask Octet).',
          'Nắm quy tắc quy hoạch VLSM (Variable Length Subnet Mask) giảm dần từ lớn xuống nhỏ tránh chồng lấn dải IP.',
          'Hiểu kiến trúc Header cố định 40-byte của IPv6 (RFC 8200) tối ưu phần cứng hơn IPv4 như thế nào.',
          'Viết rút gọn chuẩn RFC 5952 và phân biệt Global Unicast (2000::/3), Link-Local (fe80::/10), Multicast (ff00::/8).'
        ],
        academicSources: [
          { label: 'IETF RFC 4632 — Classless Inter-domain Routing (CIDR)', url: 'https://www.rfc-editor.org/rfc/rfc4632' },
          { label: 'Loyola IntroNetworks — Ch. 9.4 Subnets & Ch. 8 IPv6', url: 'https://intronetworks.cs.luc.edu/current2/html/ipv6.html' },
          { label: 'IETF RFC 8200 — Internet Protocol Version 6 (IPv6)', url: 'https://www.rfc-editor.org/rfc/rfc8200' }
        ],
        analogy: {
          title: 'Ví dụ đời thường: Cắt bánh Pizza vừa khít số người (VLSM) & Hệ thống địa chỉ không giới hạn (IPv6)',
          text: 'Thay vì chia đều mỗi phòng 1 mạng /24 (254 IP) cực kỳ lãng phí, VLSM chia phòng Kỹ thuật 60 người miếng /26 (62 IP), phòng Kế toán 25 người miếng /27 (30 IP) và đường dây nối 2 Router miếng /30 (chỉ đúng 2 IP!). Còn IPv6 với 128-bit tạo ra 3.4 × 10^38 địa chỉ — đủ cấp hàng tỷ IP cho từng hạt cát trên Trái Đất mà không còn cần tới NAT nữa!'
        },
        diagram: {
          width: 740,
          height: 210,
          caption: 'Sơ đồ chia VLSM từ mạng gốc 192.168.10.0/24 theo thứ tự từ LỚN đến NHỎ (tránh phân mảnh chồng lấn dải IP).',
          nodes: [
            { id: 'base', type: 'cloud', label: 'Mạng gốc /24', sub: '192.168.10.0/24 (256 IP)', x: 110, y: 105 },
            { id: 's1', type: 'switch', label: '1. Kỹ thuật (/26)', sub: '.0 – .63 (62 host)', x: 375, y: 40 },
            { id: 's2', type: 'switch', label: '2. Kế toán (/27)', sub: '.64 – .95 (30 host)', x: 375, y: 108 },
            { id: 's3', type: 'router', label: '3. Link WAN (/30)', sub: '.96 – .99 (2 host)', x: 375, y: 175 },
            { id: 'free', type: 'server', label: 'Phần dư liền mạch', sub: '.100 – .255 (156 IP)', x: 625, y: 108 }
          ],
          links: [
            { from: 'base', to: 's1', label: '64 IP' },
            { from: 'base', to: 's2', label: '32 IP' },
            { from: 'base', to: 's3', label: '4 IP' },
            { from: 's2', to: 'free', label: 'Liền khối', style: 'dashed' }
          ]
        },
        packetHeader: {
          title: 'Cấu trúc IPv6 Header Cố Định 40 Bytes (RFC 8200 — Tối giản để Router chuyển gói siêu nhanh)',
          subtitle: 'IPv6 đã loại bỏ trường IHL, Fragmentation (chỉ nguồn phân mảnh) và Header Checksum (nhờ L2 FCS & L4 Checksum đã kiểm)!',
          fields: [
            { name: 'Ver (4b=6) + Traffic Class (8b)', size: '1.5 Bytes', tone: 'blue', desc: 'Phiên bản 6 và trường ưu tiên QoS/DSCP.' },
            { name: 'Flow Label (20b)', size: '2.5 Bytes', tone: 'indigo', desc: 'Nhận diện luồng dữ liệu thời gian thực (VoIP/Video) để phần cứng xử lý đồng nhất.' },
            { name: 'Payload Length', size: '2 Bytes', tone: 'neutral', desc: 'Độ dài phần dữ liệu sau Header 40-byte (khác IPv4 là tính cả header).' },
            { name: 'Next Header + Hop Limit', size: '2 Bytes', tone: 'emerald', desc: 'Next Header = Protocol (6 TCP, 17 UDP); Hop Limit chính là TTL mới.' },
            { name: 'Source IPv6 Address', size: '16 Bytes (128-bit)', tone: 'blue', desc: 'Địa chỉ 128-bit máy gửi (biểu diễn 8 nhóm Hexa).' },
            { name: 'Destination IPv6 Address', size: '16 Bytes (128-bit)', tone: 'blue', desc: 'Địa chỉ 128-bit máy đích.' }
          ]
        },
        sections: [
          {
            id: 'sec-1',
            heading: '1. Công thức Bước nhảy (Block Size) & Bảng tra cứu CIDR mọi kỹ sư phải thuộc',
            sourceQuote: {
              citation: 'Loyola IntroNetworks, Ch. 9.4 — Classless IP Delivery & Subnets',
              original: '"If a subnet mask has k host bits (so prefix length is 32 - k), the block size is 2^k addresses; excluding the all-zeros network address and all-ones broadcast address leaves 2^k - 2 usable host addresses."',
              translation: 'Nếu một mạng con có k bit cho phần Host (tức độ dài tiền tố là 32 - k), kích thước cả khối là 2^k địa chỉ; trừ đi địa chỉ mạng (bit host toàn 0) và địa chỉ quảng bá (bit host toàn 1) sẽ còn lại 2^k - 2 địa chỉ gán được cho máy trạm.'
            },
            html: '<div class="beginner-bridge"><strong>⚡ Tính nhanh trong 15 giây với ví dụ <code>172.16.20.75/22</code> (khó hơn /24!):</strong><ol><li><code>/22 = 8 + 8 + 6</code> bit ở <strong>Octet thứ 3</strong>. Giá trị Octet thứ 3 của Mask là <code>11111100 = 252</code> → Mask = <code>255.255.252.0</code>.</li><li><strong>Bước nhảy</strong> ở Octet thứ 3 = <code>256 - 252 = 4</code>. Các khối mạng là <code>.16.0</code>, <code>.16.4</code>, ..., <code>.16.20</code>, <code>.16.24</code>!</li><li>Số <code>20</code> khớp ngay đầu khối <code>20 – 23</code>! Vậy Network ID = <code>172.16.20.0/22</code>, Broadcast = <code>172.16.23.255</code>, dải máy dùng được từ <code>172.16.20.1</code> đến <code>172.16.23.254</code> (<code>2^10 - 2 = 1022</code> máy!).</li></ol></div><div class="data-table-wrap"><table class="data-table"><thead><tr><th>CIDR</th><th>Mask đuôi (Octet 4)</th><th>Bước nhảy</th><th>Host dùng được (2^h - 2)</th></tr></thead><tbody><tr><td><code>/24</code></td><td>255.255.255.0</td><td>256 (1 mạng /24)</td><td>254</td></tr><tr><td><code>/25</code></td><td>255.255.255.128</td><td>128</td><td>126</td></tr><tr><td><code>/26</code></td><td>255.255.255.192</td><td>64</td><td>62</td></tr><tr><td><code>/27</code></td><td>255.255.255.224</td><td>32</td><td>30</td></tr><tr><td><code>/28</code></td><td>255.255.255.240</td><td>16</td><td>14</td></tr><tr><td><code>/30</code></td><td>255.255.255.252</td><td>4</td><td>2 (Chuẩn nối 2 Router P2P)</td></tr></tbody></table></div><p><em>Mở rộng RFC 3021:</em> Trên liên kết điểm-điểm giữa 2 Router hiện đại có thể dùng mặt nạ <code>/31</code> (chỉ 2 IP, không cần địa chỉ broadcast) để tiết kiệm 50% IPv4 so với <code>/30</code>.</p>',
            keyTakeaway: 'Bước nhảy ở Octet thú vị = 256 - Giá trị Mask của Octet đó. Mở tab Subnetting & VLSM trong App để luyện ngay!'
          },
          {
            id: 'sec-2',
            heading: '2. Vì sao VLSM bắt buộc phải chia từ phòng lớn nhất xuống nhỏ nhất?',
            sourceQuote: {
              citation: 'IETF RFC 4632 — Section 3 (CIDR Aggregation & Alignment)',
              original: '"Every CIDR block of size 2^k must begin at an address that is an exact multiple of 2^k (address alignment); otherwise the prefix cannot be represented by a contiguous bitmask."',
              translation: 'Mọi khối mạng con CIDR có kích thước 2^k bắt buộc phải bắt đầu tại một địa chỉ chia hết cho 2^k (căn lề nhị phân); nếu không, khối địa chỉ đó không thể biểu diễn bằng mặt nạ bit liên tiếp.'
            },
            html: '<p>Nếu bạn chia một mạng <code>/30</code> (4 IP: <code>.0 – .3</code>) trước rồi mới chia tiếp <code>/26</code> (64 IP), thì dải <code>/26</code> tiếp theo KHÔNG thể bắt đầu từ <code>.4</code> (không chia hết cho 64!) mà buộc phải nhảy cóc sang <code>.64</code>, làm vứt bỏ lãng phí toàn bộ 60 địa chỉ từ <code>.4 – .63</code>! Sắp xếp phòng cần nhiều host nhất lên trước giúp mọi khối kế tiếp tự động chia hết cho lũy thừa 2 của chính nó.</p>',
            keyTakeaway: 'Luôn sắp xếp yêu cầu VLSM GIẢM DẦN theo số lượng Host trước khi cấp phát địa chỉ.'
          },
          {
            id: 'sec-3',
            heading: '3. Kiến trúc IPv6 (RFC 8200), Quy tắc rút gọn (RFC 5952) & Không còn Broadcast',
            sourceQuote: {
              citation: 'IETF RFC 8200 & RFC 5952 — IPv6 Representation & Addressing',
              original: '"IPv6 increases the IP address size from 32 bits to 128 bits. In IPv6, there are no broadcast addresses; their function is superseded by multicast addresses (ff00::/8) and Neighbor Discovery Protocol."',
              translation: 'IPv6 mở rộng kích thước địa chỉ IP từ 32 bit lên 128 bit. Trong IPv6 hoàn toàn không tồn tại địa chỉ Broadcast; chức năng này được thay thế bằng địa chỉ Multicast (ff00::/8) và giao thức Khám phá Láng giềng (NDP).'
            },
            html: '<ul><li><strong>2 quy tắc rút gọn IPv6 chuẩn RFC 5952:</strong> (1) Bỏ các số 0 đứng đầu mỗi cụm 4 ký tự hexa (<code>0db8</code> → <code>db8</code>, <code>0000</code> → <code>0</code>); (2) Thay thế cụm 0 liên tiếp dài nhất bằng dấu <code>::</code> (<strong>chỉ dùng duy nhất 1 lần</strong> trong cả địa chỉ).</li><li><strong>Các loại địa chỉ IPv6 hay gặp:</strong> <strong>Global Unicast (<code>2000::/3</code>)</strong> tương đương Public IP; <strong>Link-Local (<code>fe80::/10</code>)</strong> tự sinh trên mọi cổng để chạy định tuyến &amp; NDP; <strong>Multicast (<code>ff02::1</code>)</strong> gửi tới mọi nút trong phân đoạn mạng; <strong>Loopback (<code>::1/128</code>)</strong> tương đương <code>127.0.0.1</code>.</li></ul>',
            keyTakeaway: 'IPv6 có Header cố định 40 Bytes, không có Broadcast (dùng Multicast thay thế) và chỉ được viết :: tối đa 1 lần.'
          }
        ],
        cliPreview: [
          { cmd: 'R1(config-if)# ip address 172.16.20.1 255.255.252.0', desc: 'Đặt Gateway cho mạng lớn /22 (1022 hosts)' },
          { cmd: 'R1(config)# ipv6 unicast-routing', desc: 'Kích hoạt định tuyến IPv6 trên Router Cisco' },
          { cmd: 'R1(config-if)# ipv6 address 2001:db8:acad:1::1/64', desc: 'Gán địa chỉ IPv6 Global Unicast chuẩn /64' }
        ],
        commonMistakes: [
          'Đếm sai khi chia VLSM (ví dụ xếp phòng 10 máy chia trước phòng 50 máy gây lỗ hổng địa chỉ).',
          'Không nhận ra mạng /22 hay /21 có Octet thú vị nằm ở Octet thứ 3 chứ không phải Octet thứ 4.',
          'Viết hai dấu :: trong cùng 1 địa chỉ IPv6 hoặc quên bật lệnh ipv6 unicast-routing trên Router Cisco.'
        ],
        linkedLabIds: ['lab-01', 'lab-07'],
        quiz: [
          {
            question: 'Địa chỉ 172.16.19.200/21 có Network ID và Broadcast IP là gì?',
            options: [
              'Network: 172.16.16.0 | Broadcast: 172.16.23.255',
              'Network: 172.16.18.0 | Broadcast: 172.16.19.255',
              'Network: 172.16.0.0 | Broadcast: 172.16.255.255',
              'Network: 172.16.19.0 | Broadcast: 172.16.19.255'
            ],
            correctIndex: 0,
            explanation: '/21 có Mask 255.255.248.0 => Bước nhảy ở Octet 3 = 256 - 248 = 8. Các mạng: .0, .8, .16, .24. Số 19 nằm giữa 16 và 24 => Network = 172.16.16.0, Broadcast = 172.16.23.255.'
          },
          {
            question: 'Vì sao tiêu đề IPv6 Header (40 bytes) được thiết kế KHÔNG có trường Header Checksum và bỏ phân mảnh tại các Router trung gian?',
            options: [
              'Để giảm dung lượng bộ nhớ của trình duyệt web',
              'Giúp Router chuyển gói tin bằng phần cứng cực nhanh vì tầng Data Link (FCS) và Transport (TCP/UDP Checksum) đã kiểm tra lỗi rồi',
              'Vì IPv6 không bao giờ bị lỗi truyền dẫn',
              'Để tương thích với Hub tầng 1'
            ],
            correctIndex: 1,
            explanation: 'Theo RFC 8200, loại bỏ Checksum ở L3 giúp Router không phải tính lại checksum sau mỗi bước giảm Hop Limit (TTL), tăng tốc độ chuyển tiếp gói.'
          },
          {
            question: 'Trong IPv6, địa chỉ nào tương đương với vai trò Public IP có thể định tuyến toàn cầu trên Internet?',
            options: ['fe80::/10 (Link-Local)', 'ff00::/8 (Multicast)', '2000::/3 (Global Unicast)', '::1/128 (Loopback)'],
            correctIndex: 2,
            explanation: 'Dải Global Unicast Address (2000::/3) là địa chỉ IPv6 duy nhất toàn cầu định tuyến được trên Internet.'
          }
        ]
      }
    ]
  };
})();
