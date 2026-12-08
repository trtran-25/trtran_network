(function () {
  'use strict';
  window.NetEng = window.NetEng || {};

  window.NetEng.Phase3 = {
    id: 'phase-3',
    order: 3,
    title: 'Phase 3: Định Tuyến Liên Mạng (Routing) & Dịch Vụ Giao Vận TCP/DHCP/DNS/NAT',
    uetTag: 'Chuẩn RFC 2328 / 9293 / 2131 / 1035 / 3022 & Kurose-Ross Ch. 2–5 | HK4 UET.CN2042',
    description: 'Làm chủ mặt phẳng điều khiển & chuyển tiếp (Longest Prefix Match, OSPFv2 Dijkstra, HSRP), giải phẫu trọn vẹn 20-byte TCP Header, bắt tay 3 bước, kiểm soát tắc nghẽn, DHCP Relay, DNS phân cấp và NAT/PAT.',
    lessons: [
      {
        id: 'p3-l1',
        phaseId: 'phase-3',
        order: 9,
        title: 'Chuyển tiếp Gói tin IP, Thuật toán Longest Prefix Match & Định tuyến Tĩnh',
        subtitle: 'Phân tách Control Plane vs Data Plane (Peterson & Davie), cấu trúc Trie tra cứu bảng định tuyến (UET.CS1058), AD và Floating Static',
        estimatedMinutes: 25,
        uetLink: 'Trọng tâm Chương Network Layer Data Plane của UET.CN2042 & cấu trúc cây Trie trong UET.CS1058',
        objectives: [
          'Phân biệt mặt phẳng Dữ liệu (Forwarding / Data Plane) và mặt phẳng Điều khiển (Routing / Control Plane) theo Kurose & Ross.',
          'Áp dụng chuẩn xác quy tắc Longest Prefix Match kết hợp Administrative Distance và Metric.',
          'Cấu hình đúng Static Route, Default Route (0.0.0.0/0) và Floating Static dự phòng khi đường chính sập.'
        ],
        academicSources: [
          { label: 'Peterson & Davie — Ch. 3.2–3.3 Internetworking & Routing', url: 'https://book.systemsapproach.org/internetworking/basic-ip.html' },
          { label: 'Kurose & Ross — Ch. 4 Network Layer: Data Plane', url: 'https://gaia.cs.umass.edu/kurose_ross/lectures.php' },
          { label: 'Loyola IntroNetworks — Ch. 9.3 Classless IP Forwarding', url: 'https://intronetworks.cs.luc.edu/current2/html/ipv4.html' }
        ],
        analogy: {
          title: 'Ví dụ đời thường: Nhân viên phân loại bưu phẩm (Forwarding) vs Ban vẽ bản đồ tuyến đường (Routing)',
          text: 'Trong mỗi con Router có 2 bộ phận: <strong>Control Plane</strong> giống ban hoạch định bản đồ, ngồi tính toán đường nào nhanh nhất (từ lệnh Static hoặc OSPF) để ghi vào quyển sổ chỉ đường; còn <strong>Data Plane (Forwarding)</strong> giống anh công nhân đứng ở băng chuyền — hễ có gói tin lao tới, anh nhìn IP đích, tra nhanh dòng khớp cụ thể nhất (Longest Prefix Match) trong sổ và đẩy ra đúng cổng trong vài nano-giây!'
        },
        diagram: {
          width: 740,
          height: 210,
          caption: 'Định tuyến 2 chiều với đường dự phòng Floating Static (AD=5): bình thường ẩn mình; khi link chính (AD=1) đứt, tuyến AD=5 tự động kích hoạt.',
          nodes: [
            { id: 'lan1', type: 'pc', label: 'LAN Hà Nội', sub: '192.168.10.0/24', x: 85, y: 105 },
            { id: 'r1', type: 'router', label: 'HN-R1', sub: 'AD=1 chính | AD=5 phụ', x: 255, y: 105 },
            { id: 'r2', type: 'router', label: 'HCM-R2', sub: 'Đích 192.168.20.0/24', x: 495, y: 105 },
            { id: 'lan2', type: 'server', label: 'Server HCM', sub: '192.168.20.50', x: 655, y: 105 }
          ],
          links: [
            { from: 'lan1', to: 'r1', label: 'C (AD=0)' },
            { from: 'r1', to: 'r2', label: 'Static Chính (AD=1)' },
            { from: 'r1', to: 'r2', label: 'Floating Static (AD=5)', style: 'dashed' },
            { from: 'r2', to: 'lan2', label: 'C (AD=0)' }
          ]
        },
        packetHeader: {
          title: 'Kiến trúc Chọn Đường & 2 Mặt phẳng của Router (Cisco CEF FIB vs RIB)',
          subtitle: 'Quy trình xử lý từng gói tin khi đi vào cổng Router theo thứ tự ưu tiên từ trái sang phải:',
          fields: [
            { name: '1. Longest Prefix Match', size: 'Ưu tiên #1', tone: 'blue', desc: 'Luôn thắng nếu Mask cụ thể hơn (/28 > /24 > /0), bất chấp giao thức nào học được!' },
            { name: '2. Admin Distance (AD)', size: 'Ưu tiên #2', tone: 'indigo', desc: 'So độ tin cậy khi cùng Mask: Connected=0, Static=1, EIGRP=90, OSPF=110, RIP=120.' },
            { name: '3. Metric (Chi phí)', size: 'Ưu tiên #3', tone: 'emerald', desc: 'Nếu cùng AD (vd 2 tuyến OSPF), chọn tuyến có tổng Metric/Cost nhỏ nhất (hoặc chia tải ECMP).' },
            { name: '4. Default Route 0.0.0.0/0', size: 'Cửa thoát cuối', tone: 'amber', desc: 'Nếu không khớp đường nào và không có S* 0.0.0.0/0 -> Vứt bỏ gói + gửi ICMP Dest Unreachable!' }
          ]
        },
        sections: [
          {
            id: 'sec-1',
            heading: '1. Forwarding (Data Plane) vs Routing (Control Plane) & Thuật toán Longest Prefix Match',
            sourceQuote: {
              citation: 'Kurose & Ross, Computer Networking: A Top-Down Approach, Ch. 4.1–4.2',
              original: '"Forwarding refers to the router-local action of transferring a packet from an input link interface to the appropriate output link interface. When multiple forwarding table entries match a destination address, the router uses the longest prefix match rule."',
              translation: 'Chuyển tiếp (Forwarding) là hành động cục bộ bên trong một Router nhằm đưa gói tin từ cổng vào sang cổng ra phù hợp. Khi có nhiều dòng trong bảng cùng khớp với địa chỉ đích, Router bắt buộc áp dụng quy tắc Khớp tiền tố dài nhất (Longest Prefix Match).'
            },
            html: '<div class="beginner-bridge"><strong>🎓 Kết nối môn CTDL&amp;GT (UET.CS1058):</strong> Tại sao phần cứng Router không dùng vòng lặp `for` duyệt hàng triệu dòng bảng định tuyến BGP Internet? Router lưu các tiền tố IP vào cấu trúc cây nhị phân <strong>Radix Trie / Prefix Tree (TCAM phần cứng)</strong> để thực hiện phép tra <em>Longest Prefix Match</em> chỉ trong vài chu kỳ xung nhịp (O(W) với W=32 bit bất kể bảng có 1 triệu tuyến đường)!</div><p><strong>Ví dụ kiểm tra:</strong> Bảng định tuyến có 3 dòng: <code>192.168.1.0/24</code> (Static AD 1), <code>192.168.1.128/26</code> (OSPF AD 110) và <code>0.0.0.0/0</code> (Static AD 1). Gói tin đi tới <code>192.168.1.140</code> khớp cả 3 dòng, nhưng Router CHẮC CHẮN chọn dòng <strong><code>/26</code> (qua OSPF)</strong> vì <code>26 > 24 > 0</code> — Longest Prefix Match luôn xét TRƯỚC Administrative Distance!</p>',
            keyTakeaway: 'Thứ tự bất biến của Router: (1) Longest Prefix Match (Mask dài nhất) -> (2) AD nhỏ nhất -> (3) Metric nhỏ nhất.'
          },
          {
            id: 'sec-2',
            heading: '2. Định tuyến Tĩnh (Static), Tuyến Mặc định (0.0.0.0/0) & Floating Static',
            sourceQuote: {
              citation: 'Loyola IntroNetworks, Ch. 9.3 — Forwarding Table & Default Routes',
              original: '"A default route (0.0.0.0/0) matches every IP address with prefix length zero, serving as the route of last resort when no more specific subnet entry exists."',
              translation: 'Tuyến mặc định (0.0.0.0/0) khớp với mọi địa chỉ IPv4 với độ dài tiền tố bằng 0, đóng vai trò lối thoát cuối cùng khi không có mạng con cụ thể nào khớp.'
            },
            html: '<ul><li><strong>Quy tắc 2 chiều (Bidirectional Routing):</strong> Một lệnh Ping cần cả gói Request đi từ A->B VÀ gói Echo Reply quay về B->A. Nếu quên cấu hình đường về ở Router phía B, kết quả luôn là Timeout!</li><li><strong>Floating Static Route (Dự phòng tự động):</strong> Nếu một mạng có 2 tuyến: tuyến chính dùng Static (<code>AD = 1</code>) hoặc OSPF (<code>AD = 110</code>), ta viết thêm một lệnh <code>ip route [Mạng] [Mask] [Next-Hop-Phụ] [AD_lớn_hơn]</code> (vd AD <code>5</code> để backup cho Static, hoặc AD <code>120</code> để backup cho OSPF). Khi đường chính còn sống, tuyến có AD cao bị giấu kín; hễ đường chính đứt link (<code>down/down</code>), tuyến phụ tự động nhảy vào bảng định tuyến sau tích tắc!</li></ul>',
            keyTakeaway: 'Để dự phòng cho Static Route (AD 1) dùng AD >= 2; để dự phòng cho OSPF (AD 110) phải dùng AD >= 111!'
          }
        ],
        cliPreview: [
          { cmd: 'R1(config)# ip route 192.168.20.0 255.255.255.0 10.0.12.2', desc: 'Static Route chuẩn tới mạng 20.0/24 qua Next-Hop 10.0.12.2 (AD=1)' },
          { cmd: 'R1(config)# ip route 192.168.20.0 255.255.255.0 10.0.13.2 5', desc: 'Floating Static Route dự phòng với AD = 5' },
          { cmd: 'R1(config)# ip route 0.0.0.0 0.0.0.0 203.0.113.2', desc: 'Default Route đẩy mọi lưu lượng Internet ra cổng nhà mạng ISP' },
          { cmd: 'R1# show ip route', desc: 'Kiểm tra bảng định tuyến (C, L, S, S*, O...)' }
        ],
        commonMistakes: [
          'Chỉ gõ Static Route trên Router đi mà quên cấu hình đường quay về trên Router đích.',
          'Gõ nhầm Next-Hop là địa chỉ IP cổng của chính mình thay vì cổng của Router hàng xóm đối diện.',
          'Nghĩ rằng Static AD 1 luôn thắng OSPF AD 110 ngay cả khi tuyến OSPF có Mask /28 cụ thể hơn tuyến Static /24.'
        ],
        linkedLabIds: ['lab-07'],
        quiz: [
          {
            question: 'Router R1 có 3 tuyến đường đều khớp với IP đích 10.20.5.35: (1) 10.20.0.0/16 qua Static (AD=1), (2) 10.20.5.32/28 qua OSPF (AD=110), (3) 0.0.0.0/0 qua Static (AD=1). Gói tin sẽ đi theo tuyến nào?',
            options: [
              'Tuyến (1) vì Static AD=1 nhỏ hơn OSPF AD=110',
              'Tuyến (2) 10.20.5.32/28 qua OSPF vì có tiền tố dài nhất (/28 > /16 > /0)',
              'Tuyến (3) 0.0.0.0/0',
              'Cân bằng tải đều cả 3 tuyến'
            ],
            correctIndex: 1,
            explanation: 'Quy tắc Longest Prefix Match luôn được ưu tiên tuyệt đối trước khi xét đến Administrative Distance.'
          },
          {
            question: 'Lệnh nào trên Router Cisco tạo một tuyến dự phòng chỉ kích hoạt khi giao thức OSPF (AD=110) bị mất kết nối tới mạng 172.16.10.0/24?',
            options: [
              'ip route 172.16.10.0 255.255.255.0 10.0.0.2',
              'ip route 172.16.10.0 255.255.255.0 10.0.0.2 90',
              'ip route 172.16.10.0 255.255.255.0 10.0.0.2 130',
              'ip route 0.0.0.0 0.0.0.0 10.0.0.2 1'
            ],
            correctIndex: 2,
            explanation: 'Tuyến dự phòng cho OSPF (AD=110) phải có giá trị AD lớn hơn 110 (ví dụ 130) để không đè lên OSPF khi đường chính hoạt động bình thường.'
          }
        ]
      },
      {
        id: 'p3-l2',
        phaseId: 'phase-3',
        order: 10,
        title: 'Định tuyến Link-State OSPFv2 (RFC 2328), Thuật toán Dijkstra & HSRP (RFC 2281)',
        subtitle: 'Distance-Vector vs Link-State, 5 gói tin OSPF, 7 trạng thái Neighbor -> FULL, bầu DR/BDR & Gateway ảo dự phòng HSRP',
        estimatedMinutes: 30,
        uetLink: 'Ứng dụng trực tiếp thuật toán Đường đi ngắn nhất Dijkstra của UET.MAT1057 & UET.CS1058!',
        objectives: [
          'So sánh Link-State (OSPF + Dijkstra, nhìn toàn bản đồ) vs Distance-Vector (RIP + Bellman-Ford, truyền tin đồn).',
          'Hiểu rõ 5 loại bản tin OSPF (Hello, DBD, LSR, LSU, LSAck) và điều kiện để 2 Router lên được trạng thái FULL.',
          'Tính chuẩn Wildcard Mask và công thức Cost OSPF (Reference Bandwidth / Interface Bandwidth).',
          'Hiểu cơ chế IP/MAC ảo của giao thức dự phòng Gateway đầu tiên HSRP (Active/Standby + Preempt).'
        ],
        academicSources: [
          { label: 'IETF RFC 2328 — OSPF Version 2 Specification', url: 'https://www.rfc-editor.org/rfc/rfc2328' },
          { label: 'Kurose & Ross — Ch. 5.2 Link-State Routing (Dijkstra) & OSPF', url: 'https://gaia.cs.umass.edu/kurose_ross/lectures.php' },
          { label: 'Loyola IntroNetworks — Ch. 13 Routing-Update Algorithms', url: 'https://intronetworks.cs.luc.edu/current2/html/routing.html' }
        ],
        analogy: {
          title: 'Ví dụ đời thường: Truyền tin đồn hàng xóm (Distance-Vector) vs Chia sẻ Bản đồ Vệ tinh (OSPF)',
          text: 'Giao thức cũ như RIP (Distance-Vector) chỉ hỏi hàng xóm: "Từ nhà cậu tới B bao xa?", rất dễ bị vòng lặp đếm tới vô cực khi đường đứt. Ngược lại, <strong>OSPF (Link-State)</strong> giống như mọi ngã tư (Router) phát báo cáo trạng thái đường quanh mình (LSA) cho cả thành phố (Area 0). Nhờ vậy mọi Router đều nắm trong tay <strong>cùng 1 bản đồ vệ tinh hoàn chỉnh (LSDB)</strong>, rồi tự chạy thuật toán <strong>Dijkstra</strong> chọn ra tuyến đường có tổng độ rộng lớn nhất!'
        },
        diagram: {
          width: 740,
          height: 220,
          caption: 'Tam giác Router chạy OSPF Area 0 tự động tính đường ngắn nhất + HSRP tạo Gateway ảo chung .1 giữa R1 (Active) và R2 (Standby).',
          nodes: [
            { id: 'r1', type: 'router', label: 'R1 (Active)', sub: 'RID 1.1.1.1 | HSRP Pri 110', x: 185, y: 70 },
            { id: 'r2', type: 'router', label: 'R2 (Standby)', sub: 'RID 2.2.2.2 | HSRP Pri 100', x: 185, y: 170 },
            { id: 'r3', type: 'router', label: 'R3 (Core)', sub: 'RID 3.3.3.3 | Area 0', x: 460, y: 120 },
            { id: 'srv', type: 'server', label: 'Server Farm', sub: '10.10.10.0/24', x: 645, y: 120 }
          ],
          links: [
            { from: 'r1', to: 'r3', label: 'OSPF Cost 1' },
            { from: 'r2', to: 'r3', label: 'OSPF Cost 1' },
            { from: 'r1', to: 'r2', label: 'HSRP Virtual GW', style: 'dashed' },
            { from: 'r3', to: 'srv', label: 'Quảng bá OSPF' }
          ]
        },
        packetHeader: {
          title: '5 Loại Bản Tin OSPF (RFC 2328 — Chạy trực tiếp trên IP Protocol 89, Multicast 224.0.0.5 / 224.0.0.6)',
          subtitle: 'Hai Router hàng xóm đi qua 7 trạng thái (Down -> Init -> 2-Way -> ExStart -> Exchange -> Loading -> FULL) bằng 5 gói tin sau:',
          fields: [
            { name: 'Type 1: Hello', size: 'Mỗi 10 giây', tone: 'blue', desc: 'Tìm & duy trì hàng xóm (Dead Timer = 40s). Kiểm tra khớp Area ID, Mask, Hello/Dead.' },
            { name: 'Type 2: DBD', size: 'Database Desc', tone: 'indigo', desc: 'Trao đổi danh mục tóm tắt bản đồ LSDB (bắt tay Master/Slave ở bước ExStart/Exchange).' },
            { name: 'Type 3: LSR', size: 'Link-State Req', tone: 'amber', desc: 'Hỏi xin chi tiết các tuyến LSA mà Router mình đang bị thiếu (bước Loading).' },
            { name: 'Type 4: LSU', size: 'Link-State Upd', tone: 'emerald', desc: 'Gửi nguyên các bản ghi LSA chứa thông tin đường mạng mới nhất.' },
            { name: 'Type 5: LSAck', size: 'Acknowledge', tone: 'neutral', desc: 'Xác nhận đã nhận đủ LSU đảm bảo độ tin cậy vì OSPF chạy thẳng trên IP (không qua TCP)!' }
          ]
        },
        sections: [
          {
            id: 'sec-1',
            heading: '1. Thuật toán Dijkstra SPF, Tính Cost & Bầu DR/BDR trên Mạng Ethernet',
            sourceQuote: {
              citation: 'IETF RFC 2328 & Kurose & Ross Ch. 5.2 (Link-State Algorithm)',
              original: '"In link-state routing, each node broadcasts link-state packets to all other nodes in the area so every router constructs an identical Link-State Database (LSDB) and independently runs Dijkstra\'s shortest-path-first algorithm."',
              translation: 'Trong định tuyến Trạng thái Liên kết, mỗi nút phát quảng bá gói tin LSA tới toàn bộ các nút khác trong cùng Area để mọi Router dựng nên một Cơ sở dữ liệu LSDB giống hệt nhau và tự chạy độc lập thuật toán Dijkstra tìm cây đường đi ngắn nhất.'
            },
            html: '<ul><li><strong>Tính Metric (Cost) OSPF:</strong> <code>Cost = Reference Bandwidth (mặc định 100 Mbps) / Bandwidth cổng</code>. Cổng FastEthernet (100M) có Cost = 1; cổng Gigabit (1000M) cũng bị tính bằng 1 nếu không nâng Reference Bandwidth! Trên mạng hiện đại, nhớ gõ <code>auto-cost reference-bandwidth 10000</code> (10Gbps) trên toàn bộ Router để phân biệt được đường 1G (Cost 10) vs 10G (Cost 1).</li><li><strong>DR / BDR trên mạng Broadcast (Ethernet Switch):</strong> Nếu 10 Router cùng cắm chung 1 Switch, kết nối đầy đủ mọi cặp cần <code>10×9/2 = 45</code> phiên đồng bộ LSA rất tốn CPU! OSPF bầu 1 <strong>DR (Designated Router)</strong> và 1 <strong>BDR (Backup DR)</strong> dựa vào Priority cao nhất (hoặc Router-ID cao nhất). Các Router khác (DROTHER) chỉ đồng bộ qua DR/BDR (trạng thái với nhau dừng ở <code>2-WAY</code> là hoàn toàn bình thường!).</li><li><strong>Passive-Interface:</strong> Chặn gửi gói Hello (<code>224.0.0.5</code>) xuống các cổng LAN cắm PC để tránh lãng phí băng thông và bảo mật hạ tầng.</li></ul>',
            keyTakeaway: 'Khớp bắt buộc giữa 2 hàng xóm OSPF: Area ID, Subnet Mask trên liên kết chung, Hello/Dead Timer, Authentication (nếu có). Process ID KHÔNG cần giống nhau.'
          },
          {
            id: 'sec-2',
            heading: '2. Dự phòng Default Gateway với HSRP (RFC 2281) / VRRP',
            sourceQuote: {
              citation: 'IETF RFC 2281 — Cisco Hot Standby Router Protocol (HSRP)',
              original: '"HSRP provides high network availability by enabling a set of routers to work together to present the illusion of a single virtual router with a shared Virtual IP and Virtual MAC address (0000.0c07.acXX) to hosts on a LAN."',
              translation: 'HSRP đảm bảo tính sẵn sàng cao bằng cách cho phép một nhóm Router phối hợp tạo ảo giác như một Router ảo duy nhất với địa chỉ IP ảo và MAC ảo dùng chung (0000.0c07.acXX) làm Gateway cho các máy LAN.'
            },
            html: '<p>Cài đặt trên R1 &amp; R2 cùng cắm chung LAN <code>192.168.10.0/24</code>: R1 giữ IP thật <code>.10.2</code> (Priority <code>110</code> + <code>preempt</code> -> <strong>Active</strong>); R2 giữ IP thật <code>.10.3</code> (Priority mặc định <code>100</code> -> <strong>Standby</strong>). Cả hai cùng khai báo <code>standby 1 ip 192.168.10.1</code> và mọi PC chỉ trỏ Gateway về <code>.10.1</code>! Nếu R1 mất nguồn, R2 nhận ngay MAC ảo <code>0000.0c07.ac01</code> xử lý thay thế trong vòng vài giây mà PC không hề biết có sự cố xảy ra.</p>',
            keyTakeaway: 'HSRP ngăn chặn Single Point of Failure ở cổng Default Gateway: đặt Priority > 100 và luôn nhớ lệnh standby [nhóm] preempt cho Router chính.'
          }
        ],
        cliPreview: [
          { cmd: 'R1(config)# router ospf 1', desc: 'Bật tiến trình OSPF (Process ID mang tính cục bộ)' },
          { cmd: 'R1(config-router)# router-id 1.1.1.1', desc: 'Cố định Router-ID ổn định' },
          { cmd: 'R1(config-router)# auto-cost reference-bandwidth 10000', desc: 'Chuẩn hóa tốc độ tham chiếu 10Gbps để phân biệt link 1G vs 10G' },
          { cmd: 'R1(config-router)# network 192.168.10.0 0.0.0.255 area 0', desc: 'Quảng bá mạng bằng Wildcard Mask vào Area 0' },
          { cmd: 'R1(config-router)# passive-interface g0/0', desc: 'Không phát gói OSPF Hello xuống phía LAN' },
          { cmd: 'R1(config-if)# standby 1 ip 192.168.10.1', desc: '[HSRP] Tạo Virtual Gateway .1 dùng chung' },
          { cmd: 'R1(config-if)# standby 1 priority 110', desc: '[HSRP] Ép R1 làm Active Router' },
          { cmd: 'R1(config-if)# standby 1 preempt', desc: '[HSRP] Cho phép R1 giành lại Active sau khi sửa xong' },
          { cmd: 'R1# show ip ospf neighbor', desc: 'Kiểm tra hàng xóm (FULL với DR/BDR)' }
        ],
        commonMistakes: [
          'Gõ Subnet Mask 255.255.255.0 vào lệnh network OSPF thay vì Wildcard Mask 0.0.0.255.',
          'Thấy trạng thái 2-WAY/DROTHER giữa 2 Router không phải DR trên Switch LAN rồi tưởng bị lỗi (thực tế 2-WAY với DROTHER là chuẩn của RFC 2328!).',
          'Cấu hình Priority 110 cho HSRP nhưng quên lệnh preempt nên khi R1 khởi động lại vẫn chỉ làm Standby.'
        ],
        linkedLabIds: ['lab-08'],
        quiz: [
          {
            question: 'Trong mạng OSPF có cả đường liên kết FastEthernet 100Mbps và GigabitEthernet 1Gbps, vì sao theo mặc định cả hai đường lại có cùng OSPF Cost = 1 nếu kỹ sư chưa tinh chỉnh?',
            options: [
              'Vì OSPF không quan tâm đến tốc độ cáp',
              'Vì Reference Bandwidth mặc định của Cisco IOS chỉ là 100 Mbps và giá trị Cost làm tròn tối thiểu bằng 1 (100/1000 < 1 -> làm tròn thành 1)',
              'Vì GigabitEthernet bị tắt tính năng định tuyến',
              'Vì Wildcard Mask bị sai'
            ],
            correctIndex: 1,
            explanation: 'Reference Bandwidth mặc định = 100 Mbps khiến mọi liên kết >= 100 Mbps đều ra Cost = 1. Cần tăng auto-cost reference-bandwidth lên 10000 trở lên.'
          },
          {
            question: 'Trong 5 bản tin OSPF (RFC 2328), gói tin nào đóng vai trò đảm bảo truyền nhận tin cậy cho gói cập nhật đường mạng (LSU) do OSPF chạy thẳng trên IP Protocol 89 chứ không chạy trên TCP?',
            options: ['Hello', 'DBD', 'LSAck', 'ARP Reply'],
            correctIndex: 2,
            explanation: 'OSPF tự xây dựng cơ chế tin cậy riêng bằng cách yêu cầu nút nhận gửi trả gói Type 5 (LSAck - Link-State Acknowledgment).'
          },
          {
            question: 'Trên một đoạn mạng Ethernet có 5 Router cùng cắm vào 1 Switch chạy OSPF Area 0, hai Router cùng là DROTHER sẽ dừng trạng thái Neighbor với nhau ở bước nào?',
            options: ['Down', 'Init', '2-WAY', 'ExStart'],
            correctIndex: 2,
            explanation: 'DROTHER chỉ thiết lập quan hệ FULL với DR và BDR; giữa các DROTHER với nhau dừng ở trạng thái 2-WAY là hành vi đúng chuẩn.'
          }
        ]
      },
      {
        id: 'p3-l3',
        phaseId: 'phase-3',
        order: 11,
        title: 'Tầng Giao vận (TCP RFC 9293 vs UDP RFC 768) & Dịch vụ DHCP (RFC 2131), DNS (RFC 1035)',
        subtitle: 'Giải phẫu 20-byte TCP Header, Bắt tay 3 bước SYN/ACK, Kiểm soát luồng & tắc nghẽn, DHCP Relay (giaddr) và phân giải DNS phân cấp',
        estimatedMinutes: 30,
        uetLink: 'Trọng tâm Chương Application & Transport Layer của UET.CN2042 (giáo trình Kurose-Ross Ch. 2 & 3)',
        objectives: [
          'Đọc hiểu toàn bộ 20-byte TCP Header (Sequence/Ack Number, Cờ SYN/ACK/FIN/RST, Window Size) và so sánh với 8-byte UDP Header.',
          'Mô tả đúng TCP 3-Way Handshake và sự khác biệt giữa Flow Control (rwnd) vs Congestion Control (cwnd).',
          'Hiểu cơ chế trường giaddr trong DHCP Relay (ip helper-address) theo RFC 2131.',
          'Nắm quy trình truy vấn DNS phân cấp (Root -> TLD -> Authoritative) và các bản ghi A, AAAA, CNAME, NS, MX.'
        ],
        academicSources: [
          { label: 'IETF RFC 9293 — Transmission Control Protocol (TCP)', url: 'https://www.rfc-editor.org/rfc/rfc9293' },
          { label: 'Kurose & Ross — Ch. 2 (DNS/DHCP) & Ch. 3 (TCP/UDP) Wireshark Labs', url: 'https://gaia.cs.umass.edu/kurose_ross/wireshark.php' },
          { label: 'IETF RFC 2131 (DHCP) & RFC 1035 (DNS)', url: 'https://www.rfc-editor.org/rfc/rfc2131' }
        ],
        analogy: {
          title: 'Ví dụ đời thường: Gửi hàng ký nhận từng kiện (TCP) vs Phát thanh trực tiếp (UDP) & Lễ tân DHCP',
          text: 'TCP giống gửi hàng bảo đảm: gọi xác nhận mở kết nối 3 bước (SYN → SYN-ACK → ACK), đánh số từng byte hàng hóa (Sequence Number), người nhận ký báo đã nhận tới đâu (ACK) và điều chỉnh tốc độ tránh làm tràn kho người nhận (Flow Control) hoặc kẹt đường (Congestion Control). Còn UDP cực nhẹ (tiêu đề chỉ 8 byte) cho DNS, DHCP, VoIP và Game. Trong khi đó, DHCP Relay (<code>ip helper-address</code>) giống anh bảo vệ cổng cầm giúp tờ đơn xin IP của khách mới gửi thẳng lên phòng Server trung tâm!'
        },
        diagram: {
          width: 740,
          height: 215,
          caption: 'TCP 3-Way Handshake (Port 443) + Tiến trình DHCP DORA đi qua Router nhờ ip helper-address (điền IP Relay vào trường giaddr).',
          nodes: [
            { id: 'pc1', type: 'pc', label: 'PC Client', sub: '1. Discover (Broadcast)', x: 95, y: 108 },
            { id: 'sw1', type: 'switch', label: 'Switch SW1', sub: 'VLAN 10', x: 265, y: 108 },
            { id: 'r1', type: 'router', label: 'Router R1 Relay', sub: 'giaddr = 192.168.10.1', x: 455, y: 108 },
            { id: 'srv', type: 'server', label: 'DHCP & DNS Server', sub: '10.0.99.10 (Cấp Pool V10)', x: 645, y: 108 }
          ],
          links: [
            { from: 'pc1', to: 'sw1', label: 'Broadcast' },
            { from: 'sw1', to: 'r1', label: 'UDP 68->67' },
            { from: 'r1', to: 'srv', label: 'Unicast Relay', style: 'trunk' }
          ]
        },
        packetHeader: {
          title: 'So sánh Cấu trúc TCP Header (20 Bytes — RFC 9293) vs UDP Header (Chỉ 8 Bytes — RFC 768)',
          subtitle: 'UDP chỉ gồm đúng 4 trường: Src Port (2B) + Dst Port (2B) + Length (2B) + Checksum (2B) = 8 Bytes!',
          fields: [
            { name: 'Source & Dest Port', size: '4 Bytes (2B+2B)', tone: 'blue', desc: 'Xác định ứng dụng gửi (Port ngẫu nhiên 49152+) và đích (vd 443 HTTPS, 22 SSH).' },
            { name: 'Sequence Number', size: '4 Bytes', tone: 'indigo', desc: 'Số thứ tự byte đầu tiên trong đoạn dữ liệu giúp sắp xếp lại thứ tự nếu đi lạc.' },
            { name: 'Ack Number', size: '4 Bytes', tone: 'emerald', desc: 'Cumulative ACK: số thứ tự byte TIẾP THEO mà bên nhận đang mong chờ được nhận.' },
            { name: 'Header Len + Flags', size: '2 Bytes', tone: 'amber', desc: 'Cờ điều khiển quan trọng: SYN (mở kết nối), ACK, FIN (đóng êm), RST (ngắt khẩn).' },
            { name: 'Window Size (rwnd)', size: '2 Bytes', tone: 'blue', desc: 'Dung lượng bộ đệm còn trống của máy nhận (cơ chế Flow Control tránh tràn RAM).' },
            { name: 'Checksum + Urgent', size: '4 Bytes', tone: 'neutral', desc: 'Kiểm lỗi toàn bộ TCP Header + Payload + Pseudo-Header IP.' }
          ]
        },
        sections: [
          {
            id: 'sec-1',
            heading: '1. Bắt tay 3 bước TCP, Flow Control (rwnd) vs Congestion Control (cwnd)',
            sourceQuote: {
              citation: 'IETF RFC 9293 & Loyola IntroNetworks, Ch. 17 (TCP Transport)',
              original: '"TCP establishes a full-duplex connection via a three-way handshake (SYN, SYN-ACK, ACK) to synchronize initial sequence numbers. Flow control protects the receiver\'s buffer (rwnd), whereas congestion control limits sending rate based on perceived network congestion (cwnd)."',
              translation: 'TCP thiết lập kết nối song công qua bắt tay 3 bước (SYN, SYN-ACK, ACK) để đồng bộ số thứ tự ban đầu. Kiểm soát luồng (Flow Control - rwnd) bảo vệ bộ nhớ đệm của máy nhận, trong khi Kiểm soát tắc nghẽn (Congestion Control - cwnd) giới hạn tốc độ gửi dựa trên tình trạng nghẽn mạng.'
            },
            html: '<div class="beginner-bridge"><strong>🔍 Bắt tay 3 bước từng con số thực tế (dễ gặp khi thi UET.CN2042):</strong><ul><li><strong>Bước 1 (Client → Server):</strong> Gửi cờ <code>SYN=1</code>, chọn ngẫu nhiên <code>Seq = 100</code>.</li><li><strong>Bước 2 (Server → Client):</strong> Gửi cờ <code>SYN=1, ACK=1</code>, chọn <code>Seq = 5000</code> và đặt <code>Ack = 100 + 1 = 101</code> (ý nói: "Đã nhận SYN 100, chờ byte 101!").</li><li><strong>Bước 3 (Client → Server):</strong> Gửi cờ <code>ACK=1</code> với <code>Seq = 101</code>, <code>Ack = 5001</code>. Kết nối chuyển trạng thái <code>ESTABLISHED</code>!</li></ul><p>Khi truyền dữ liệu, bên gửi luôn bị kìm bởi giá trị nhỏ hơn giữa <code>min(cwnd, rwnd)</code> và tự động tăng tốc theo hàm mũ (Slow Start) cho tới khi chạm ngưỡng hoặc phát hiện mất gói (3 Duplicate ACKs / Timeout) thì giảm cửa sổ tắc nghẽn xuống.</p></div>',
            keyTakeaway: 'Flow Control (rwnd) ngăn làm tràn máy nhận; Congestion Control (cwnd) ngăn làm sập đường truyền mạng.'
          },
          {
            id: 'sec-2',
            heading: '2. Tiến trình DHCP DORA (RFC 2131) & Cơ chế trường giaddr của ip helper-address',
            sourceQuote: {
              citation: 'IETF RFC 2131 — Section 4.1 (DHCP Relay Agent & giaddr)',
              original: '"When a DHCP relay agent receives a broadcast DHCPDISCOVER from a client, it inserts its own ingress IP address into the giaddr (Gateway IP Address) field and forwards the packet as a unicast to the configured DHCP server."',
              translation: 'Khi một DHCP Relay Agent nhận được bản tin quảng bá DHCPDISCOVER từ máy khách, nó điền địa chỉ IP cổng nhận của chính mình vào trường giaddr rồi chuyển tiếp gói tin dưới dạng Unicast tới DHCP Server đã cấu hình.'
            },
            html: '<p>Nhờ Router điền IP Gateway của VLAN đó (vd <code>192.168.10.1</code>) vào trường <code>giaddr</code> mà 1 DHCP Server tập trung duy nhất ở VLAN 99 biết chính xác phải rút IP từ <code>POOL_V10</code> hay <code>POOL_V20</code> để cấp trả về đúng phòng ban! Luôn nhớ đặt <code>ip dhcp excluded-address</code> để chừa ra dải IP tĩnh của Router/Server.</p>',
            keyTakeaway: 'DORA = Discover (Broadcast) -> Offer -> Request -> Ack. Dùng ip helper-address trên cổng Gateway nếu DHCP Server nằm khác VLAN.'
          },
          {
            id: 'sec-3',
            heading: '3. Phân giải tên miền DNS phân cấp (RFC 1035) & Các loại bản ghi',
            sourceQuote: {
              citation: 'Kurose & Ross, Computer Networking: A Top-Down Approach, Ch. 2.4 (DNS)',
              original: '"DNS is a distributed database implemented in a hierarchy of DNS servers (Root, Top-Level Domain, and Authoritative servers) and an application-layer protocol running over UDP port 53."',
              translation: 'DNS là một cơ sở dữ liệu phân tán triển khai theo cấu trúc phân cấp gồm các máy chủ Root, TLD (tên miền cấp cao) và Authoritative, hoạt động ở tầng ứng dụng chủ yếu qua cổng UDP 53.'
            },
            html: '<p>Khi bạn gõ <code>uet.vnu.edu.vn</code>: máy tính hỏi DNS Resolver (Recursive, vd <code>8.8.8.8</code> hoặc ISP) → nếu Cache chưa có, Resolver đi hỏi lần lượt (Iterative): <strong>Root Server (<code>.</code>)</strong> → <strong>TLD Server (<code>.vn</code>)</strong> → <strong>Authoritative Server (<code>vnu.edu.vn</code>)</strong> để lấy bản ghi về và lưu vào bộ nhớ đệm (theo thời gian TTL).</p><p><strong>5 loại bản ghi (Resource Records) cần biết:</strong> <code>A</code> (Tên miền → IPv4), <code>AAAA</code> (Tên miền → IPv6), <code>CNAME</code> (Bí danh trỏ sang tên miền khác), <code>NS</code> (Máy chủ quản lý tên miền), <code>MX</code> (Máy chủ nhận Email).</p>',
            keyTakeaway: 'Ping 8.8.8.8 thông nhưng mở web báo lỗi không tìm thấy trang -> kiểm tra ngay cấu hình DNS Server hoặc Port 53!'
          }
        ],
        cliPreview: [
          { cmd: 'R1(config)# ip dhcp excluded-address 192.168.10.1 192.168.10.10', desc: 'Chừa lại 10 IP đầu tiên không cấp động' },
          { cmd: 'R1(config)# ip dhcp pool VLAN10', desc: 'Tạo Pool DHCP trên Router' },
          { cmd: 'R1(dhcp-config)# network 192.168.10.0 255.255.255.0', desc: 'Dải mạng cấp phát' },
          { cmd: 'R1(dhcp-config)# default-router 192.168.10.1', desc: 'Gateway cấp cho Client' },
          { cmd: 'R1(dhcp-config)# dns-server 8.8.8.8', desc: 'DNS cấp cho Client' },
          { cmd: 'R1(config-subif)# ip helper-address 10.0.99.10', desc: 'Bật DHCP Relay (giaddr) tới Server tập trung' }
        ],
        commonMistakes: [
          'Quên khai báo default-router hoặc dns-server trong cấu hình DHCP Pool.',
          'Đặt DHCP Server ở VLAN khác nhưng quên ip helper-address trên cổng Gateway của VLAN chứa máy trạm.',
          'Không cấu hình excluded-address khiến DHCP cấp nhầm chính IP của Router Gateway gây xung đột mạng.'
        ],
        linkedLabIds: ['lab-09'],
        quiz: [
          {
            question: 'Trong quá trình bắt tay 3 bước TCP (RFC 9293), nếu Client gửi gói SYN với Seq = 4500 và Server chọn Seq = 9000, thì các giá trị Ack trong gói SYN-ACK của Server và gói ACK tiếp theo của Client lần lượt là bao nhiêu?',
            options: [
              'Server gửi Ack = 4500; Client gửi Ack = 9000',
              'Server gửi Ack = 4501; Client gửi Ack = 9001',
              'Server gửi Ack = 9001; Client gửi Ack = 4501',
              'Cả hai cùng gửi Ack = 0'
            ],
            correctIndex: 1,
            explanation: 'Cờ SYN tiêu tốn 1 số thứ tự logic: Server xác nhận đã nhận 4500 bằng Ack = 4501; Client xác nhận nhận 9000 bằng Ack = 9001.'
          },
          {
            question: 'Khi dùng một DHCP Server duy nhất ở VLAN 99 để cấp IP cho cả VLAN 10 và VLAN 20 thông qua Router bật ip helper-address, DHCP Server dựa vào trường nào trong gói tin nhận được để biết phải cấp dải IP của VLAN 10 thay vì VLAN 20?',
            options: ['TTL của gói IP', 'Trường giaddr (Gateway IP Address) do Router Relay điền vào', 'MAC nguồn của Server', 'Số Port UDP 53'],
            correctIndex: 1,
            explanation: 'Router Relay điền IP của cổng nhận gói Discover (vd 192.168.10.1) vào trường giaddr để DHCP Server tra đúng Pool.'
          },
          {
            question: 'Bản ghi DNS nào ánh xạ trực tiếp từ tên miền sang địa chỉ IPv6 128-bit?',
            options: ['A', 'CNAME', 'AAAA', 'MX'],
            correctIndex: 2,
            explanation: 'A dùng cho IPv4 (32-bit); AAAA ("quad-A", 4×32 = 128-bit) dùng cho IPv6.'
          }
        ]
      },
      {
        id: 'p3-l4',
        phaseId: 'phase-3',
        order: 12,
        title: 'Dịch Địa Chỉ Mạng NAT & NAPT/PAT (RFC 3022) ở Biên Doanh nghiệp',
        subtitle: 'Cơ chế ánh xạ 5-tuple của NAPT, 4 góc nhìn Inside/Outside Local/Global, Static Port Forwarding & Carrier-Grade NAT',
        estimatedMinutes: 25,
        uetLink: 'Giải thích cơ chế giúp toàn bộ mạng LAN nội bộ dùng Private IP ra được Internet thực tế',
        objectives: [
          'Phân biệt chuẩn xác 4 thuật ngữ: Inside Local, Inside Global, Outside Local, Outside Global.',
          'Hiểu cơ chế viết lại IP nguồn + Port nguồn + tính lại Checksum TCP/IP của NAPT (RFC 3022).',
          'Cấu hình thành thạo PAT (NAT Overload) và Static NAT mở Port Server nội bộ ra ngoài.'
        ],
        academicSources: [
          { label: 'IETF RFC 3022 — Traditional IP Network Address Translator (NAT)', url: 'https://www.rfc-editor.org/rfc/rfc3022' },
          { label: 'Kurose & Ross — Ch. 4.3.3 Network Address Translation (NAT)', url: 'https://gaia.cs.umass.edu/kurose_ross/lectures.php' },
          { label: 'Loyola IntroNetworks — Ch. 9.6 NAT & Middleboxes', url: 'https://intronetworks.cs.luc.edu/current2/html/ipv4.html#network-address-translation' }
        ],
        analogy: {
          title: 'Ví dụ đời thường: Tổng đài viên ghi sổ phiên gọi ra từ số máy nhánh',
          text: 'Công ty có 500 máy dùng chung dải Private <code>192.168.1.x</code> nhưng chỉ thuê được 1 IP Public <code>203.0.113.1</code> từ nhà mạng. Khi PC1 (<code>.10:49152</code>) và PC2 (<code>.20:49152</code>) cùng truy cập Google, Router biên (chạy PAT) giữ chung IP Public <code>203.0.113.1</code> nhưng đổi số Port gửi đi lần lượt thành <code>:10001</code> và <code>:10002</code> rồi ghi vào sổ <code>show ip nat translations</code>. Khi gói tin trả lời từ Google quay về cổng <code>:10002</code>, Router tra sổ trả thẳng về cho PC2!'
        },
        diagram: {
          width: 740,
          height: 205,
          caption: 'Edge-R1 thực hiện NAPT/PAT dịch hàng nghìn máy LAN Private (ip nat inside) ra chung 1 IP Public 203.0.113.1 (ip nat outside).',
          nodes: [
            { id: 'pc1', type: 'pc', label: 'PC1 (Inside Local)', sub: '192.168.1.10:49152', x: 100, y: 58 },
            { id: 'pc2', type: 'pc', label: 'PC2 (Inside Local)', sub: '192.168.1.20:49153', x: 100, y: 155 },
            { id: 'r1', type: 'router', label: 'Edge-R1 (NAPT)', sub: 'Inside -> Outside', x: 355, y: 105 },
            { id: 'isp', type: 'cloud', label: 'ISP (203.0.113.0/30)', sub: 'Global: 203.0.113.1', x: 545, y: 105 },
            { id: 'web', type: 'server', label: 'Web 8.8.8.8', sub: 'Outside Global', x: 680, y: 105 }
          ],
          links: [
            { from: 'pc1', to: 'r1', label: 'Inside' },
            { from: 'pc2', to: 'r1', label: 'Inside' },
            { from: 'r1', to: 'isp', label: 'PAT (overload)', style: 'trunk' },
            { from: 'isp', to: 'web', label: ':443' }
          ]
        },
        packetHeader: {
          title: 'Bảng Ánh Xạ NAPT (RFC 3022) & 4 Góc Nhìn Địa Chỉ (Inside / Outside, Local / Global)',
          subtitle: 'Mỗi khi gói đi qua Edge Router có PAT, Router sửa IP Header + TCP/UDP Port và tính lại cả 2 Checksum!',
          fields: [
            { name: 'Inside Local', size: '192.168.1.10:49152', tone: 'blue', desc: 'IP Private thật của máy bạn bên trong LAN.' },
            { name: 'Inside Global', size: '203.0.113.1:10001', tone: 'indigo', desc: 'IP Public đại diện cho máy bạn nhìn từ phía Internet.' },
            { name: 'Outside Global', size: '8.8.8.8:443', tone: 'emerald', desc: 'IP Public thật của Server ngoài Internet.' },
            { name: 'Static Port Forward', size: 'TCP 80 -> .1.100:80', tone: 'amber', desc: 'Mở cố định 1 cổng trên IP Public trỏ vào Server nội bộ (Web/Game Server).' }
          ]
        },
        sections: [
          {
            id: 'sec-1',
            heading: '1. Kiến trúc NAPT (RFC 3022), Ưu điểm & Nhược điểm phá vỡ mô hình End-to-End',
            sourceQuote: {
              citation: 'IETF RFC 3022 — Section 2.2 (Network Address Port Translation)',
              original: '"NAPT extends the notion of translation one step further by also translating transport identifiers (TCP/UDP port numbers, ICMP query identifiers), allowing the multiplexing of sessions from many private hosts onto a single registered IP address."',
              translation: 'NAPT (PAT) mở rộng khái niệm NAT thêm một bước bằng cách dịch cả mã định danh tầng Giao vận (số Port TCP/UDP hoặc ICMP ID), cho phép gộp nhiều phiên kết nối từ hàng loạt máy Private dùng chung một địa chỉ IP Public duy nhất.'
            },
            html: '<p><strong>Ghi chú kiến trúc hệ thống:</strong> Theo Kurose &amp; Ross (Ch. 4.3), NAT giúp cứu sống Internet khỏi cạn kiệt IPv4, nhưng từng bị giới kỹ sư thuần túy tranh cãi vì vi phạm nguyên tắc <em>End-to-End</em> (Router tầng 3 lại thò tay vào sửa số Port của tầng 4!). Ngoài ra, ngày nay các nhà mạng lớn thiếu IP Public còn dùng <strong>Carrier-Grade NAT (CGNAT)</strong> với dải riêng <code>100.64.0.0/10</code> (RFC 6598) khiến người dùng gia đình không tự mở port (Port Forwarding) được nếu không xin thoát CGNAT hoặc chuyển sang IPv6.</p>',
            keyTakeaway: 'Từ khóa "overload" ở cuối lệnh ip nat inside source list 1 interface g0/1 overload chính là thứ kích hoạt NAPT/PAT.'
          },
          {
            id: 'sec-2',
            heading: '2. Phân biệt nhanh 3 cấu hình NAT trên Router biên Cisco',
            sourceQuote: {
              citation: 'Cisco IOS NAT Configuration Standard',
              original: '"Every NAT deployment requires marking internal interfaces with ip nat inside, external interfaces with ip nat outside, and configuring an appropriate static or dynamic/PAT mapping rule alongside a default route."',
              translation: 'Mọi cấu hình NAT trên Cisco đều bắt buộc đánh dấu cổng nội bộ bằng ip nat inside, cổng hướng ra ngoài bằng ip nat outside, và thiết lập luật ánh xạ Static/Dynamic/PAT đi kèm tuyến Default Route ra ISP.'
            },
            html: '<div class="data-table-wrap"><table class="data-table"><thead><tr><th>Kiểu NAT</th><th>Cú pháp mẫu Cisco IOS</th><th>Mục đích</th></tr></thead><tbody><tr><td><strong>PAT (NAT Overload)</strong></td><td><code>ip nat inside source list 1 interface g0/1 overload</code></td><td>99% doanh nghiệp dùng cho toàn bộ nhân viên đi Internet chung 1 Public IP.</td></tr><tr><td><strong>Static Port Forwarding</strong></td><td><code>ip nat inside source static tcp 192.168.1.100 80 203.0.113.1 80</code></td><td>Cho người dùng ngoài Internet truy cập vào Web Server đặt trong LAN/DMZ.</td></tr><tr><td><strong>Static NAT 1-1</strong></td><td><code>ip nat inside source static 192.168.1.100 203.0.113.10</code></td><td>Gắn chết 1 Public IP riêng cho 1 thiết bị nội bộ (ví dụ cổng VPN).</td></tr></tbody></table></div>',
            keyTakeaway: 'Kiểm tra NAT chạy hay chưa bằng 2 lệnh vàng: show ip nat translations và show ip nat statistics.'
          }
        ],
        cliPreview: [
          { cmd: 'Edge(config)# interface g0/0', desc: 'Cổng quay vào LAN' },
          { cmd: 'Edge(config-if)# ip nat inside', desc: 'Đánh dấu phía TRONG' },
          { cmd: 'Edge(config)# interface g0/1', desc: 'Cổng quay ra nhà mạng ISP' },
          { cmd: 'Edge(config-if)# ip nat outside', desc: 'Đánh dấu phía NGOÀI' },
          { cmd: 'Edge(config)# access-list 1 permit 192.168.0.0 0.0.255.255', desc: 'Chọn dải Private IP được phép dịch NAT' },
          { cmd: 'Edge(config)# ip nat inside source list 1 interface g0/1 overload', desc: 'Kích hoạt PAT (NAPT)' },
          { cmd: 'Edge# show ip nat translations', desc: 'Kiểm tra bảng ánh xạ IP:Port đang chạy' }
        ],
        commonMistakes: [
          'Quên từ khóa overload ở cuối lệnh PAT khiến chỉ đúng 1 máy ra được mạng!',
          'Quên gán ip nat inside / ip nat outside cho 2 cổng của Edge Router.',
          'Quên khai báo Default Route ip route 0.0.0.0 0.0.0.0 về phía ISP song song với NAT.'
        ],
        linkedLabIds: ['lab-11'],
        quiz: [
          {
            question: 'Theo đặc tả RFC 3022, vì sao NAPT (PAT) cần ghi đè cả IP nguồn lẫn Số Port nguồn (Source Port) vào bảng ánh xạ khi gói tin đi từ LAN ra Internet?',
            options: [
              'Để tăng tốc độ đường truyền cáp quang',
              'Vì nhiều máy tính LAN có thể ngẫu nhiên mở cùng một Source Port; Router dùng cặp (Public IP : Port duy nhất mới) để phân biệt khi gói trả lời quay về',
              'Vì Switch không hiểu số Port',
              'Để mã hóa mật khẩu HTTP'
            ],
            correctIndex: 1,
            explanation: 'NAPT thay đổi cả IP và Port nguồn để ánh xạ hàng nghìn phiên từ nhiều máy dùng chung 1 Public IP mà không bị nhầm lẫn lúc trả gói.'
          },
          {
            question: 'Trong lệnh "show ip nat translations", địa chỉ IP thật của máy chủ Google (8.8.8.8) nằm ở cột nào?',
            options: ['Inside Local', 'Inside Global', 'Outside Local / Outside Global', 'Broadcast'],
            correctIndex: 2,
            explanation: 'Outside dùng để chỉ thiết bị bên ngoài mạng công ty mình; 8.8.8.8 là Outside Global.'
          }
        ]
      }
    ]
  };
})();
