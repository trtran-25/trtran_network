(function () {
  'use strict';
  window.NetEng = window.NetEng || {};

  window.NetEng.Phase3 = {
    id: 'phase-3',
    order: 3,
    title: 'Module 3: Kết nối nhiều mạng với Router (OSPF, TCP/UDP, DHCP, DNS & NAT)',
    uetTag: 'Chuẩn UC Berkeley CS168, Stanford CS144, UMass Kurose-Ross & IETF RFCs | UET.CN2042',
    description: 'Cách Router chọn đường chính xác tuyệt đối, giao thức tự tìm đường OSPF, cách TCP đảm bảo dữ liệu không mất 1 byte nào, dịch vụ tự động cấp IP (DHCP), dịch tên miền (DNS) và bí mật giúp 500 máy dùng chung 1 IP Public (NAT).',
    lessons: [
      {
        id: 'p3-l1',
        phaseId: 'phase-3',
        order: 9,
        title: 'Cách Router chọn đường (Longest Prefix Match) & Định tuyến Tĩnh dự phòng',
        subtitle: 'Hiểu quy tắc "khớp cụ thể nhất luôn thắng", cách chỉ đường thủ công Static Route, lối thoát Internet 0.0.0.0/0 và đường dự phòng Floating Static',
        estimatedMinutes: 25,
        uetLink: 'Chương Network Layer UET.CN2042, UC Berkeley CS168 & Stanford CS144 (IP Forwarding)',
        objectives: [
          'Phân biệt hai công việc bên trong một Router: Vẽ bản đồ tuyến đường (Control Plane) và Đẩy gói tin cực nhanh (Data Plane).',
          'Áp dụng chuẩn xác quy tắc ưu tiên số 1 của mọi Router trên thế giới: Khớp tiền tố dài nhất (Longest Prefix Match).',
          'Cấu hình được tuyến tĩnh hai chiều (Static Route), tuyến mặc định ra Internet (0.0.0.0/0) và tuyến dự phòng (Floating Static).'
        ],
        academicSources: [
          { label: 'UC Berkeley CS168 — IP Addressing & Longest Prefix Match', url: 'https://textbook.cs168.io/routing/forwarding.html' },
          { label: 'Stanford CS144 — How Internet Routers Forward Packets', url: 'https://cs144.github.io/' },
          { label: 'Peterson & Davie — Ch. 3.2 Internetworking & Forwarding', url: 'https://book.systemsapproach.org/internetworking/basic-ip.html' }
        ],
        quickTerms: [
          { term: 'Routing Table (Bảng định tuyến)', short: 'Quyển sổ chỉ đường của Router (lệnh show ip route): ghi "Muốn tới mạng X thì đẩy sang cổng nào hoặc Router hàng xóm nào".' },
          { term: 'Longest Prefix Match', short: 'Quy tắc vàng: Nếu một địa chỉ IP đích khớp nhiều dòng trong sổ, dòng nào có mặt nạ /CIDR cụ thể nhất (số lớn nhất, vd /28 thắng /24) luôn được chọn!' },
          { term: 'Admin Distance (AD)', short: 'Điểm tin cậy của nguồn học đường (số CÀNG NHỎ càng tin): Cắm trực tiếp = 0, Tự viết Static = 1, OSPF tự học = 110.' },
          { term: 'Next-Hop IP', short: 'Địa chỉ IP cổng của con Router HÀNG XÓM kế tiếp mà ta muốn đẩy gói tin sang (không phải IP của chính mình!).' }
        ],
        analogy: {
          title: 'Ví dụ đời thường: Người đưa thư chỉ chọn dòng địa chỉ chi tiết nhất (Longest Prefix Match)',
          text: 'Giả sử bưu tá nhìn thấy bức thư gửi tới <code>Số 144 Xuân Thủy, Cầu Giấy, Hà Nội</code>. Trong sổ hướng dẫn có 3 dòng đều khớp: <em>(1) Miền Bắc: đưa xe A</em>; <em>(2) Hà Nội: đưa xe B</em>; <em>(3) Phố Xuân Thủy: đưa xe C</em>. Bưu tá chắc chắn đưa cho <strong>xe C</strong> vì chỉ dẫn tới tận phố Xuân Thủy là chi tiết nhất! Router làm y hệt vậy với <strong>Longest Prefix Match</strong>: một tuyến <code>/26</code> luôn thắng tuyến <code>/24</code> hay tuyến tổng quát <code>/0</code> bất kể được học bằng cách nào!'
        },
        walkthrough: {
          title: 'Cách Router giải quyết khi một IP khớp nhiều dòng đường đi cùng lúc',
          steps: [
            { label: 'Bước 1', title: 'Gói tin cần tìm đường tới 192.168.1.140', detail: 'Router HN-R1 nhận được một gói tin gửi tới 192.168.1.140. Nó mở bảng định tuyến (show ip route) có 3 dòng đều chứa được IP này: 0.0.0.0/0 (Static AD=1), 192.168.1.0/24 (Static AD=1), và 192.168.1.128/26 (OSPF AD=110).', highlight: 'Cả 3 dòng (/0, /24, /26) đều khớp 192.168.1.140!' },
            { label: 'Bước 2', title: 'Áp dụng quy tắc #1: Longest Prefix Match (Chi tiết nhất thắng)', detail: 'Dù Static có độ tin cậy AD=1 tốt hơn OSPF (AD=110), Router KHÔNG SO AD VỘI! Nó nhìn độ dài /CIDR trước: /26 dài hơn /24 và /0 -> Dòng 192.168.1.128/26 thắng tuyệt đối!', highlight: 'Chọn ngay dòng /26 (bỏ qua độ tin cậy AD ở bước này)' },
            { label: 'Bước 3', title: 'Nếu hai nguồn chỉ CÙNG MỘT mạng /24 -> Mới xét AD', detail: 'Giả sử có cả đường Static AD=1 và OSPF AD=110 cùng chỉ tới chính xác 192.168.10.0/24 (cùng /24!). Lúc này Router mới so AD: số 1 nhỏ hơn 110 nên đưa đường Static lên bảng chạy chính.', highlight: 'Cùng /24 -> Static (AD=1) thắng OSPF (AD=110)' },
            { label: 'Bước 4', title: 'Nếu đường Static chính đứt -> Đường Floating AD=5 lên thay!', detail: 'Nếu ta viết thêm một dòng dự phòng qua đường phụ với AD=5 (lớn hơn 1), nó tạm ẩn mình. Hễ cáp đường chính đứt, dòng AD=5 lập tức xuất hiện thay thế để không rớt mạng!', highlight: 'Đứt link AD=1 -> Tuyến AD=5 tự động kích hoạt' }
          ]
        },
        diagram: {
          width: 740,
          height: 210,
          caption: 'Định tuyến hai chiều HN-R1 ↔ HCM-R2 kèm đường dự phòng Floating Static (AD=5) khi cáp chính (AD=1) gặp sự cố.',
          nodes: [
            { id: 'lan1', type: 'pc', label: 'LAN Hà Nội', sub: '192.168.10.0/24', x: 85, y: 105 },
            { id: 'r1', type: 'router', label: 'HN-R1', sub: 'Chính AD=1 | Phụ AD=5', x: 255, y: 105 },
            { id: 'r2', type: 'router', label: 'HCM-R2', sub: 'Cổng tới .20.0/24', x: 495, y: 105 },
            { id: 'lan2', type: 'server', label: 'Server HCM', sub: '192.168.20.50', x: 655, y: 105 }
          ],
          links: [
            { from: 'lan1', to: 'r1', label: 'Cắm trực tiếp (AD=0)' },
            { from: 'r1', to: 'r2', label: 'Static Chính (AD=1)' },
            { from: 'r1', to: 'r2', label: 'Floating Phụ (AD=5)', style: 'dashed' },
            { from: 'r2', to: 'lan2', label: 'Cắm trực tiếp (AD=0)' }
          ]
        },
        packetHeader: {
          title: 'Thứ tự 4 bước Router quyết định chọn đường đi cho mọi gói tin',
          subtitle: 'Ghi nhớ đúng thứ tự từ 1 → 4 này là giải được 100% bài tập định tuyến ở trường ĐH:',
          fields: [
            { name: '1. Longest Prefix Match', size: 'Ưu tiên #1', tone: 'blue', desc: 'Mặt nạ /CIDR càng lớn (chi tiết nhất) càng thắng. VD: /28 > /24 > /16 > /0.' },
            { name: '2. Admin Distance (AD)', size: 'Ưu tiên #2', tone: 'indigo', desc: 'Khi 2 dòng có cùng /CIDR: Connected (0) < Static (1) < EIGRP (90) < OSPF (110) < RIP (120).' },
            { name: '3. Metric (Chi phí đường)', size: 'Ưu tiên #3', tone: 'emerald', desc: 'Khi cùng loại (vd 2 đường OSPF), chọn đường có tổng chi phí băng thông thấp nhất.' },
            { name: '4. Default Route 0.0.0.0/0', size: 'Lối thoát cuối', tone: 'amber', desc: 'Không khớp bất kỳ mạng cụ thể nào -> Đi ra lối thoát mặc định (Internet) hoặc vứt bỏ!' }
          ]
        },
        sections: [
          {
            id: 'sec-1',
            heading: '1. Tư duy 2 chiều: Tại sao Ping đi được mà không thấy trả lời về?',
            sourceQuote: {
              citation: 'UC Berkeley CS168 — Forwarding State & Path Symmetry',
              original: '"Routing is inherently hop-by-hop and bidirectional communication requires valid forwarding entries in BOTH directions; routers do not remember reverse paths automatically."',
              translation: 'Định tuyến hoạt động độc lập theo từng chặng, và để giao tiếp hai chiều thành công bắt buộc cả chiều đi lẫn chiều về đều phải có đường dẫn hợp lệ; Router không tự nhớ đường quay ngược lại.'
            },
            html: '<p>Đây là lỗi số 1 của người mới khi làm bài Lab có từ 2 Router trở lên! Giả sử LAN Hà Nội ping sang Server HCM:</p><ul><li>Bạn viết đúng lệnh <code>ip route 192.168.20.0 255.255.255.0 10.0.12.2</code> trên <strong>HN-R1</strong> để gói Ping bay sang tới HCM thành công.</li><li>Nhưng bạn <strong>QUÊN viết đường quay về</strong> trên <strong>HCM-R2</strong>! Lúc Server HCM gửi gói trả lời (Echo Reply về 192.168.10.10), HCM-R2 mở bảng định tuyến không thấy tên mạng <code>192.168.10.0/24</code> bèn vứt bỏ gói tin → Màn hình của bạn báo <em>Request timed out</em> dù gói đi đã tới đích!</li></ul>',
            keyTakeaway: 'Ping là cuộc hội thoại 2 chiều: luôn cấu hình đủ đường đi trên R1 VÀ đường về trên R2!'
          },
          {
            id: 'sec-2',
            heading: '2. Ba câu lệnh Static Route cực gọn trên Router Cisco',
            sourceQuote: {
              citation: 'Stanford CS144 — Static Routing & Default Routes',
              original: '"A default route (0.0.0.0/0) serves as the route of last resort for any destination prefix lacking a more specific match."',
              translation: 'Tuyến mặc định (0.0.0.0/0) đóng vai trò lối thoát cuối cùng cho mọi địa chỉ đích không khớp với mạng con cụ thể nào.'
            },
            html: '<ul><li><strong>1. Static Route chuẩn:</strong> <code>ip route [Mạng đích] [Mask] [IP cổng Router kế tiếp]</code>. Dùng cho mạng nội bộ chi nhánh biết rõ IP.</li><li><strong>2. Default Route (Lối thoát Internet):</strong> <code>ip route 0.0.0.0 0.0.0.0 [IP cổng nhà mạng ISP]</code>. Thay vì nhập hàng triệu dòng IP của Facebook, Google, YouTube..., Router chỉ cần 1 dòng này để đẩy hết lưu lượng Internet ra nhà mạng!</li><li><strong>3. Floating Static (Đường dự phòng im lặng):</strong> Chỉ cần thêm 1 con số AD ở cuối lệnh! Ví dụ muốn dự phòng cho đường Static chính (AD=1), thêm số <code>5</code> ở cuối; muốn dự phòng cho OSPF (AD=110), thêm số <code>130</code> ở cuối!</li></ul>',
            keyTakeaway: 'Lệnh Default Route 0.0.0.0 0.0.0.0 khớp mọi IP nhưng luôn có độ ưu tiên thấp nhất nhờ /0.'
          }
        ],
        cliPreview: [
          { cmd: 'R1(config)# ip route 192.168.20.0 255.255.255.0 10.0.12.2', desc: 'Chỉ đường tới mạng 20.0/24 qua hàng xóm 10.0.12.2' },
          { cmd: 'R1(config)# ip route 192.168.20.0 255.255.255.0 10.0.13.2 5', desc: 'Tuyến dự phòng Floating Static (AD = 5) chỉ bật khi đường chính đứt' },
          { cmd: 'R1(config)# ip route 0.0.0.0 0.0.0.0 203.0.113.2', desc: 'Đẩy mọi lưu lượng không rõ (ra Internet) qua ISP 203.0.113.2' },
          { cmd: 'R1# show ip route', desc: 'Kiểm tra bảng định tuyến (C = trực tiếp, S = Static, S* = Default, O = OSPF)' }
        ],
        commonMistakes: [
          'Cấu hình đường đi từ R1 sang R2 nhưng quên viết đường quay về trên R2.',
          'Gõ nhầm Next-Hop là địa chỉ IP cổng của CHÍNH MÌNH thay vì địa chỉ IP của Router đối diện.',
          'Tưởng Static AD=1 luôn thắng OSPF AD=110 ngay cả khi OSPF chỉ tới dải /28 cụ thể hơn dải /24.'
        ],
        linkedLabIds: ['lab-07'],
        quiz: [
          {
            question: 'Bảng định tuyến của R1 có 3 dòng đều khớp với IP đích 10.20.5.35: (1) 10.20.0.0/16 qua Static (AD=1); (2) 10.20.5.32/28 qua OSPF (AD=110); (3) 0.0.0.0/0 qua Static (AD=1). Gói tin sẽ đi đường nào?',
            options: [
              'Đường (1) vì Static có AD=1 tốt hơn OSPF AD=110',
              'Đường (2) 10.20.5.32/28 qua OSPF vì có mặt nạ dài/cụ thể nhất (/28 > /16 > /0)',
              'Đường (3) 0.0.0.0/0',
              'Vứt bỏ gói tin'
            ],
            correctIndex: 1,
            explanation: 'Quy tắc #1 Longest Prefix Match luôn xét TRƯỚC Administrative Distance. /28 cụ thể nhất nên thắng tuyệt đối.'
          },
          {
            question: 'Để tạo một đường Static Route dự phòng chỉ tự kích hoạt khi đường chính OSPF (AD=110) bị đứt, bạn cần đặt số AD ở cuối lệnh là bao nhiêu?',
            options: ['AD = 1', 'AD = 90', 'AD = 130 (lớn hơn 110)', 'AD = 0'],
            correctIndex: 2,
            explanation: 'Phải đặt AD lớn hơn 110 (ví dụ 120 hoặc 130) để khi OSPF chạy bình thường thì đường Static ẩn đi, khi OSPF mất thì đường Static nhảy vào thay.'
          }
        ]
      },
      {
        id: 'p3-l2',
        phaseId: 'phase-3',
        order: 10,
        title: 'Router tự học đường đi (OSPF & Dijkstra) + Dự phòng Gateway (HSRP)',
        subtitle: 'Tại sao mạng lớn không gõ Static tay, cách OSPF chia sẻ bản đồ tìm đường ngắn nhất không vòng lặp và cách đặt 2 Router dự phòng Gateway cho công ty',
        estimatedMinutes: 30,
        uetLink: 'Ứng dụng thuật toán Dijkstra UET.MAT1057/CS1058, UC Berkeley CS168 & RFC 2328',
        objectives: [
          'Hiểu sự khác biệt dễ thấy giữa Distance-Vector ("nghe đồn từ hàng xóm") và Link-State ("cùng dựng một bản đồ chung như OSPF").',
          'Biết ý nghĩa Wildcard Mask (số ngược của Subnet Mask) và công thức tính Cost OSPF theo tốc độ cáp.',
          'Biết cách cấu hình OSPF Area 0, cố định Router-ID và dùng HSRP để lỡ chết 1 Router chính thì PC trong công ty vẫn dùng mạng bình thường.'
        ],
        academicSources: [
          { label: 'UC Berkeley CS168 — Link-State Routing (Dijkstra & OSPF)', url: 'https://textbook.cs168.io/routing/ls.html' },
          { label: 'UMass Kurose & Ross — Ch. 5.2 Link-State Routing & OSPF', url: 'https://gaia.cs.umass.edu/kurose_ross/lectures.php' },
          { label: 'IETF RFC 2328 (OSPFv2) & RFC 2281 (HSRP)', url: 'https://www.rfc-editor.org/rfc/rfc2328' }
        ],
        quickTerms: [
          { term: 'OSPF (Link-State)', short: 'Giao thức định tuyến tự động phổ biến nhất trong doanh nghiệp: mọi Router chia sẻ tình trạng các đường dây của mình để cùng có bản đồ giống hệt nhau rồi tự tính đường đi tốt nhất.' },
          { term: 'Wildcard Mask', short: 'Ngược lại hoàn toàn với Subnet Mask (lấy 255.255.255.255 trừ đi Subnet Mask)! Ví dụ Mask 255.255.255.0 có Wildcard là 0.0.0.255. Số 0 = phải khớp, 255 = bỏ qua.' },
          { term: 'Area 0 (Backbone)', short: 'Vùng xương sống trung tâm trong OSPF. Mọi mạng OSPF đều phải bắt đầu từ Area 0.' },
          { term: 'HSRP (Gateway ảo)', short: 'Kỹ thuật cho 2 Router (1 Active chính, 1 Standby dự phòng) dùng chung 1 địa chỉ IP Gateway ảo (vd .1) để lỡ Router chính cháy nguồn thì Router phụ nhận việc ngay trong vài giây!' }
        ],
        analogy: {
          title: 'Ví dụ đời thường: Hỏi đường truyền miệng (RIP) vs Mở bản đồ Google Maps chung (OSPF)',
          text: 'Nếu công ty có 30 con Router mà ngồi gõ Static Route tay, chỉ cần thêm 1 phòng ban mới là phải đi sửa tay 30 con máy — vừa chậm vừa dễ sai! Giao thức đời cũ (RIP) lại giống như hỏi đường truyền miệng: <em>"Bác hàng xóm bảo đi ngõ kia 2km"</em> nhưng chẳng biết cả tuyến đường bên kia đang kẹt hay đứt, rất dễ chỉ lòng vòng. Còn <strong>OSPF</strong> hiện đại hơn: mỗi Router chụp ảnh hiện trạng các ngã tư quanh mình rồi chia sẻ lên bản đồ chung của cả vùng (<code>Area 0</code>). Có đủ bản đồ, mỗi Router tự chạy thuật toán <strong>Dijkstra</strong> (mà sinh viên CN8 học ở môn CTDL&amp;GT!) để tính ngay con đường rộng và ngắn nhất không bao giờ bị lặp vòng!'
        },
        walkthrough: {
          title: 'Xem 2 Router mới cắm dây làm quen nhau và học đường qua OSPF thế nào',
          steps: [
            { label: 'Bước 1', title: 'Chào hỏi tìm hàng xóm (Gói Hello mỗi 10 giây)', detail: 'Khi bật OSPF trên R1 và R2, cứ mỗi 10 giây chúng gửi gói Hello (tới Multicast 224.0.0.5) ra các cổng. Hai bên kiểm tra xem có khớp Area ID, Subnet Mask và hẹn giờ không. Khớp rồi -> chuyển sang trạng thái 2-Way!', highlight: 'R1 <-> R2: Khớp Area 0 & Mask -> Kết bạn!' },
            { label: 'Bước 2', title: 'So sánh mục lục bản đồ (DBD)', detail: 'Hai Router gửi bảng tóm tắt các tuyến đường mình đang biết (gói Database Description - DBD) để đối chiếu xem bên nào đang thiếu thông tin nào.', highlight: 'ExStart / Exchange: Gửi mục lục bản đồ LSDB' },
            { label: 'Bước 3', title: 'Xin chi tiết và cập nhật đủ bản đồ (LSR -> LSU -> LSAck)', detail: 'R1 hỏi xin những tuyến còn thiếu (LSR), R2 gửi nguyên chi tiết (LSU), R1 xác nhận đã nhận đủ (LSAck). Lúc này hai Router đạt trạng thái FULL!', highlight: 'FULL Neighbor -> Toàn mạng có bản đồ giống hệt nhau' },
            { label: 'Bước 4', title: 'Chạy thuật toán Dijkstra & Cập nhật bảng định tuyến', detail: 'Mỗi Router tự tính đường có tổng Cost nhỏ nhất (Cost càng nhỏ càng ưu tiên -> đường 1Gbps rẻ hơn đường 100Mbps) rồi nạp các tuyến chữ O (OSPF) vào show ip route!', highlight: 'Lệnh "show ip route" xuất hiện chữ O thành công!' }
          ]
        },
        diagram: {
          width: 740,
          height: 220,
          caption: 'R1 & R2 dự phòng Gateway bằng HSRP (chung Gateway ảo .1) và chạy OSPF Area 0 với R3 tới Server Farm.',
          nodes: [
            { id: 'r1', type: 'router', label: 'R1 (Active HSRP)', sub: 'RID 1.1.1.1 | Pri 110', x: 185, y: 70 },
            { id: 'r2', type: 'router', label: 'R2 (Standby)', sub: 'RID 2.2.2.2 | Pri 100', x: 185, y: 170 },
            { id: 'r3', type: 'router', label: 'R3 (Core)', sub: 'RID 3.3.3.3 | Area 0', x: 460, y: 120 },
            { id: 'srv', type: 'server', label: 'Server Farm', sub: '10.10.10.0/24', x: 645, y: 120 }
          ],
          links: [
            { from: 'r1', to: 'r3', label: 'OSPF Cost 1' },
            { from: 'r2', to: 'r3', label: 'OSPF Cost 1' },
            { from: 'r1', to: 'r2', label: 'Gateway ảo .1', style: 'dashed' },
            { from: 'r3', to: 'srv', label: 'Quảng bá OSPF' }
          ]
        },
        packetHeader: {
          title: '5 gói tin giúp OSPF tự động đồng bộ đường đi (RFC 2328)',
          subtitle: 'Hai Router hàng xóm OSPF trao đổi trực tiếp qua IP Protocol 89 (địa chỉ Multicast 224.0.0.5) bằng 5 gói tin sau:',
          fields: [
            { name: '1. Hello', size: 'Mỗi 10 giây', tone: 'blue', desc: 'Chào hỏi kết bạn hàng xóm (40s không thấy trả lời là coi như đứt kết nối).' },
            { name: '2. DBD (Database Desc)', size: 'Mục lục', tone: 'indigo', desc: 'Trao đổi danh sách tóm tắt các tuyến đường đang có.' },
            { name: '3. LSR (Request)', size: 'Hỏi xin', tone: 'amber', desc: 'Gửi xin chi tiết các đường mình chưa biết từ đối phương.' },
            { name: '4. LSU (Update)', size: 'Cập nhật', tone: 'emerald', desc: 'Gửi toàn bộ thông tin các mạng con mới nhất sang cho hàng xóm.' },
            { name: '5. LSAck', size: 'Xác nhận', tone: 'neutral', desc: 'Báo lại "Đã nhận đủ bản cập nhật LSU" để không bị sót dữ liệu.' }
          ]
        },
        sections: [
          {
            id: 'sec-1',
            heading: '1. Ba mẹo giúp cấu hình OSPF chạy ngay lần đầu không bị kẹt',
            sourceQuote: {
              citation: 'IETF RFC 2328 & Kurose & Ross Ch. 5.2 (OSPF Protocol)',
              original: '"Every router in an OSPF area constructs an identical Link-State Database and independently computes the shortest-path tree using Dijkstra\'s algorithm."',
              translation: 'Mỗi Router trong cùng một Area OSPF đều dựng nên một cơ sở dữ liệu trạng thái liên kết giống hệt nhau và tự tính toán cây đường đi ngắn nhất bằng thuật toán Dijkstra.'
            },
            html: '<ul><li><strong>Mẹo 1 — Chỉnh Reference Bandwidth:</strong> Công thức <code>Cost = Reference Bandwidth / Interface Bandwidth</code>. Mặc định Cisco đặt số tham chiếu chỉ bằng <code>100 Mbps</code>, khiến dây FastEthernet (100M) và dây Gigabit (1000M) đều ra Cost bằng 1 như nhau! Hãy gõ <code>auto-cost reference-bandwidth 10000</code> (10Gbps) trên mọi Router để đường 1Gbps (Cost 10) được ưu tiên hơn đường 100Mbps (Cost 100).</li><li><strong>Mẹo 2 — Tắt phát Hello thừa xuống cổng PC:</strong> Cổng nào cắm xuống phòng ban PC (không nối sang Router khác), hãy gõ <code>passive-interface g0/0</code> — tuyến mạng đó vẫn được quảng bá cho đồng nghiệp nhưng không gửi gói Hello vô ích xuống máy nhân viên.</li><li><strong>Mẹo 3 — Thấy "2-WAY" với DROTHER đừng hoảng:</strong> Nếu cắm chung nhiều Router vào 1 Switch LAN, OSPF bầu ra 1 trưởng nhóm (<strong>DR</strong>) và 1 phó (<strong>BDR</strong>). Các Router khác chỉ lên FULL với DR/BDR, còn giữa chúng với nhau dừng ở <code>2-WAY</code> là hoàn toàn đúng chuẩn!</li></ul>',
            keyTakeaway: 'Để 2 Router hàng xóm bắt tay OSPF được với nhau: phải trùng Area ID, trùng Subnet Mask trên dây nối chung, và trùng thời gian Hello/Dead.'
          },
          {
            id: 'sec-2',
            heading: '2. Không bao giờ để chết mạng khi hỏng 1 Router chính nhờ HSRP (Gateway ảo)',
            sourceQuote: {
              citation: 'IETF RFC 2281 — Hot Standby Router Protocol (HSRP)',
              original: '"HSRP allows multiple routers to present a single Virtual IP and Virtual MAC address as the Default Gateway to LAN hosts, failing over transparently within seconds."',
              translation: 'HSRP cho phép nhiều Router hợp tác hiển thị một địa chỉ IP ảo và MAC ảo duy nhất làm Default Gateway cho máy trạm LAN, tự động chuyển đổi khi có sự cố chỉ trong vài giây.'
            },
            html: '<p>Giả sử mọi máy tính trong công ty trỏ Default Gateway về IP <code>192.168.10.1</code>. Nếu bạn chỉ dùng 1 Router duy nhất giữ IP <code>.10.1</code> và một ngày nó hỏng nguồn, toàn bộ công ty mất Internet ngay! Giải pháp cực thông minh là <strong>HSRP</strong>:</p><p>Lắp song song 2 con Router: đặt IP thật <code>.10.2</code> cho R1 và <code>.10.3</code> cho R2, sau đó trên cả 2 con gõ <code>standby 1 ip 192.168.10.1</code>! R1 được đặt Priority <code>110</code> + <code>preempt</code> sẽ giữ vai <strong>Active</strong> cầm IP ảo <code>.10.1</code> phục vụ cả công ty; R2 đứng <strong>Standby</strong> nghe ngóng. Hễ R1 tắt điện, R2 tự tiếp quản ngay IP ảo <code>.10.1</code> khiến hàng trăm PC không hề phải sửa một chữ cấu hình nào!</p>',
            keyTakeaway: 'HSRP giúp 2 Router dùng chung 1 Gateway ảo: nhớ đặt Priority > 100 và gõ standby [nhóm] preempt cho Router chính.'
          }
        ],
        cliPreview: [
          { cmd: 'R1(config)# router ospf 1', desc: 'Bật tiến trình OSPF (số 1 chỉ có ý nghĩa cục bộ trên từng máy)' },
          { cmd: 'R1(config-router)# router-id 1.1.1.1', desc: 'Đặt ID định danh cố định cho Router' },
          { cmd: 'R1(config-router)# auto-cost reference-bandwidth 10000', desc: 'Phân biệt đúng tốc độ đường 1G vs 100M' },
          { cmd: 'R1(config-router)# network 192.168.10.0 0.0.0.255 area 0', desc: 'Quảng bá mạng bằng Wildcard Mask vào Area 0' },
          { cmd: 'R1(config-router)# passive-interface g0/0', desc: 'Chặn gói Hello thừa xuống phía máy tính LAN' },
          { cmd: 'R1(config-if)# standby 1 ip 192.168.10.1', desc: '[HSRP] Tạo Gateway ảo .1 dùng chung giữa R1 và R2' },
          { cmd: 'R1# show ip ospf neighbor && show standby brief', desc: 'Kiểm tra hàng xóm OSPF và trạng thái Active/Standby HSRP' }
        ],
        commonMistakes: [
          'Gõ Subnet Mask (255.255.255.0) vào lệnh network của OSPF thay vì Wildcard Mask (0.0.0.255).',
          'Thấy trạng thái 2-WAY/DROTHER giữa hai Router cắm chung Switch rồi nghĩ cấu hình bị lỗi.',
          'Đặt HSRP Priority 110 trên R1 nhưng quên chữ "preempt" khiến sau khi R1 khởi động lại vẫn không giành lại được quyền Active.'
        ],
        linkedLabIds: ['lab-08'],
        quiz: [
          {
            question: 'Để quảng bá mạng con 192.168.10.0/26 (Subnet Mask 255.255.255.192) vào OSPF Area 0, Wildcard Mask bạn phải gõ là bao nhiêu?',
            options: ['0.0.0.255', '0.0.0.63', '255.255.255.192', '0.0.0.192'],
            correctIndex: 1,
            explanation: 'Wildcard Mask = 255.255.255.255 - 255.255.255.192 = 0.0.0.63.'
          },
          {
            question: 'Khi thiết lập HSRP giữa R1 (Priority 110) và R2 (Priority 100) dùng chung Gateway ảo 192.168.10.1, dòng lệnh nào giúp R1 tự động lấy lại vai trò Active sau khi sửa chữa và bật nguồn lại?',
            options: [
              'passive-interface g0/0',
              'standby 1 preempt',
              'no shutdown',
              'router-id 1.1.1.1'
            ],
            correctIndex: 1,
            explanation: 'Từ khóa preempt cho phép Router có Priority cao hơn giành lại quyền Active ngay khi hoạt động trở lại.'
          }
        ]
      },
      {
        id: 'p3-l3',
        phaseId: 'phase-3',
        order: 11,
        title: 'TCP vs UDP (Bắt tay 3 bước, Gửi tin cậy), Cấp IP tự động (DHCP) & Tên miền (DNS)',
        subtitle: 'Hiểu tại sao xem YouTube hay gọi điện thoại dùng UDP còn tải file dùng TCP, cách máy tính tự xin IP (DORA) và biến tên miền thành IP',
        estimatedMinutes: 30,
        uetLink: 'Chương 2 & 3 UET.CN2042, Stanford CS144 (TCP) & MIT 6.033 (Naming/DNS)',
        objectives: [
          'Hiểu bản chất 2 "shipper" của tầng Giao vận: TCP (cẩn thận, bắt tay 3 bước, đếm từng byte không bao giờ làm mất) vs UDP (siêu nhanh, gọn nhẹ).',
          'Theo dõi đúng 4 bước máy tính tự xin địa chỉ IP khi vừa bật Wi-Fi (DHCP DORA) và vai trò DHCP Relay khi Server đặt khác phòng.',
          'Hiểu cách hệ thống tên miền DNS toàn cầu đổi từ "uet.vnu.edu.vn" sang địa chỉ IP chỉ trong vài chục mili-giây.'
        ],
        academicSources: [
          { label: 'Stanford CS144 — TCP 3-Way Handshake & Flow/Congestion Control', url: 'https://cs144.github.io/' },
          { label: 'UMass Kurose & Ross — Ch. 2 (DNS/DHCP) & Ch. 3 (TCP/UDP)', url: 'https://gaia.cs.umass.edu/kurose_ross/wireshark.php' },
          { label: 'MIT 6.033 — Naming Systems (DNS) & Reliable Transport', url: 'https://ocw.mit.edu/courses/6-033-computer-system-engineering-spring-2018/' }
        ],
        quickTerms: [
          { term: 'TCP (Tin cậy)', short: 'Giao thức vận chuyển đảm bảo 100% không mất, không sai thứ tự dữ liệu (Web, Email, SSH, Tải file) nhờ bắt tay 3 bước và xác nhận ACK.' },
          { term: 'UDP (Siêu tốc)', short: 'Giao thức gọn nhẹ chỉ 8-byte vỏ, gửi thẳng đi luôn không cần bắt tay hay chờ xác nhận — cực hợp cho Gọi Video, Game FPS, DNS, DHCP.' },
          { term: 'DORA (DHCP)', short: '4 tin nhắn giúp máy mới tự nhận IP: Discover (Em mới tới!) -> Offer (Cho mượn IP này nhé!) -> Request (Em lấy cái này!) -> Ack (Chốt đơn!).' },
          { term: 'DNS (Danh bạ Internet)', short: 'Hệ thống phân cấp đổi tên miền dễ nhớ (google.com) thành địa chỉ IP máy hiểu được, chạy chủ yếu trên Port 53.' }
        ],
        analogy: {
          title: 'Ví dụ đời thường: Shipper ký nhận từng kiện (TCP) vs Loa phát thanh trực tiếp (UDP)',
          text: 'Hãy so sánh hai cách giao dữ liệu: <strong>TCP</strong> giống như gửi chuyển phát nhanh bảo đảm: trước khi gửi phải gọi điện xác nhận 3 câu xem bên kia nghe rõ chưa (<strong>Bắt tay 3 bước SYN → SYN-ACK → ACK</strong>), dán số thứ tự lên từng thùng hàng, người nhận ký nhận từng đợt và nhắn báo lại nếu kho sắp đầy (<strong>Flow Control</strong>) hoặc đường tắc (<strong>Congestion Control</strong>). Còn <strong>UDP</strong> giống bình luận bóng đá trực tiếp: thà mất 1 khung hình vỡ nhẹ còn hơn dừng trận đấu để chờ gửi lại khung hình cũ 1 giây trước!'
        },
        walkthrough: {
          title: 'Diễn biến 4 bước Bắt tay 3 bước TCP & Quy trình xin IP tự động DHCP',
          steps: [
            { label: 'Bước 1', title: 'Mở Wi-Fi -> Máy tính xin IP bằng DHCP (D-O-R-A)', detail: 'Máy chưa có IP liền gửi gói Discover (UDP Broadcast Port 68->67). DHCP Server (hoặc Router) đề nghị một IP trống (Offer), máy xác nhận chọn (Request), và Server chốt cấp (Ack) kèm Subnet Mask + Gateway + DNS!', highlight: 'DORA: Discover -> Offer -> Request -> Ack' },
            { label: 'Bước 2', title: 'Đổi tên miền thành IP bằng DNS (Port 53)', detail: 'Bạn gõ uet.vnu.edu.vn. Máy tính gửi truy vấn UDP Port 53 tới DNS Resolver (vd 8.8.8.8). Nếu chưa có trong bộ nhớ đệm, nó hỏi lần lượt Root (.) -> TLD (.vn) -> Authoritative (vnu.edu.vn) để trả về địa chỉ IP.', highlight: 'DNS trả về bản ghi A (IPv4) hoặc AAAA (IPv6)' },
            { label: 'Bước 3', title: 'TCP Bắt tay 3 bước (SYN -> SYN-ACK -> ACK)', detail: 'Client gửi cờ SYN với số thứ tự đầu Seq=100. Server nhận được liền trả lời SYN-ACK với Seq=5000 và Ack=101 ("Tôi nhận 100 rồi, gửi tôi byte 101 đi!"). Client gửi chốt ACK=5001 -> Mở kết nối!', highlight: 'SYN (Seq=100) -> SYN-ACK (Ack=101, Seq=5000) -> ACK (Ack=5001)' },
            { label: 'Bước 4', title: 'Truyền dữ liệu an toàn & điều chỉnh tốc độ', detail: 'Trong lúc tải trang web, nếu bộ đệm máy nhận báo còn trống ít (Window Size nhỏ) hoặc mạng nghẽn làm rớt gói, TCP tự giảm tốc độ gửi (Congestion Control) rồi tự gửi lại đúng phần bị rơi!', highlight: 'Flow Control (bảo vệ máy nhận) vs Congestion Control (bảo vệ đường mạng)' }
          ]
        },
        diagram: {
          width: 740,
          height: 215,
          caption: 'Khi DHCP Server tập trung đặt ở VLAN khác (10.0.99.10), Router R1 dùng ip helper-address để chuyển tiếp hộ gói xin IP (điền trường giaddr).',
          nodes: [
            { id: 'pc1', type: 'pc', label: 'PC mới bật', sub: '1. Discover (Broadcast)', x: 95, y: 108 },
            { id: 'sw1', type: 'switch', label: 'Switch SW1', sub: 'VLAN 10', x: 265, y: 108 },
            { id: 'r1', type: 'router', label: 'Router R1 Relay', sub: 'giaddr = 192.168.10.1', x: 455, y: 108 },
            { id: 'srv', type: 'server', label: 'DHCP & DNS Server', sub: '10.0.99.10 (Cấp Pool V10)', x: 645, y: 108 }
          ],
          links: [
            { from: 'pc1', to: 'sw1', label: 'Chưa có IP' },
            { from: 'sw1', to: 'r1', label: 'UDP 68 -> 67' },
            { from: 'r1', to: 'srv', label: 'ip helper-address', style: 'trunk' }
          ]
        },
        packetHeader: {
          title: 'So sánh vỏ TCP (20 Bytes — Chặt chẽ) vs vỏ UDP (Chỉ 8 Bytes — Siêu nhẹ)',
          subtitle: 'UDP chỉ có đúng 4 ô (Src Port, Dst Port, Length, Checksum); còn TCP có thêm Sequence, Ack, Flags và Window Size:',
          fields: [
            { name: 'Source & Dest Port', size: '4 Bytes', tone: 'blue', desc: 'Định danh ứng dụng (vd 443 Web, 22 SSH, 53 DNS).' },
            { name: 'Sequence Number', size: '4 Bytes (Chỉ TCP)', tone: 'indigo', desc: 'Đánh số thứ tự từng byte dữ liệu để ghép lại đúng trình tự dù đi lạc đường.' },
            { name: 'Ack Number', size: '4 Bytes (Chỉ TCP)', tone: 'emerald', desc: 'Xác nhận đã nhận an toàn tới đâu và báo số thứ tự byte TIẾP THEO đang mong chờ.' },
            { name: 'Flags (SYN/ACK/FIN/RST)', size: '1.5 Bytes (Chỉ TCP)', tone: 'amber', desc: 'Cờ điều khiển mở (SYN), xác nhận (ACK), đóng êm đẹp (FIN) hay ngắt khẩn (RST).' },
            { name: 'Window Size (rwnd)', size: '2 Bytes (Chỉ TCP)', tone: 'blue', desc: 'Cho phép kiểm soát luồng: báo dung lượng RAM còn trống của máy nhận.' },
            { name: 'Checksum', size: '2 Bytes', tone: 'neutral', desc: 'Kiểm lỗi phát hiện dữ liệu bị biến dạng trên đường truyền.' }
          ]
        },
        sections: [
          {
            id: 'sec-1',
            heading: '1. Hiểu rõ sự khác nhau giữa Flow Control và Congestion Control trong TCP',
            sourceQuote: {
              citation: 'Stanford CS144 & IETF RFC 9293 (TCP Specification)',
              original: '"Flow control prevents a fast sender from overwhelming a slow receiver\'s buffer (advertised via rwnd), while congestion control limits total traffic injected into the network (via cwnd) to prevent router queue collapse."',
              translation: 'Kiểm soát luồng (Flow Control) ngăn người gửi nhanh làm tràn bộ đệm máy nhận (qua Window Size rwnd), còn kiểm soát tắc nghẽn (Congestion Control) tự hãm tốc độ để không làm nghẽn sập các Router trên mạng (qua cwnd).'
            },
            html: '<p>Hai khái niệm này cực hay bị nhầm ở các đề thi Đại học:</p><ul><li><strong>Flow Control (Kiểm soát luồng — Bảo vệ máy nhận):</strong> Giống như một anh thợ rót nước vào cốc. Nếu máy nhận yếu (RAM sắp đầy), nó gửi gói ACK ghi <code>Window Size</code> nhỏ lại (thậm chí bằng 0 = "Dừng lại chút để tôi uống bớt đã!").</li><li><strong>Congestion Control (Kiểm soát tắc nghẽn — Bảo vệ đường cao tốc mạng):</strong> Dù máy nhận có siêu máy tính RAM vô hạn, nhưng ngã tư đường mạng ở giữa đang kẹt xe khiến gói tin bị mất hoặc 3 gói ACK trùng lặp quay về, TCP tự hiểu mạng đang nghẽn và chủ động giảm một nửa tốc độ gửi (Slow Start / AIMD) để mọi người cùng thoát tắc!</li></ul>',
            keyTakeaway: 'Flow Control giữ máy nhận không bị ngập (rwnd); Congestion Control giữ đường mạng chung không bị kẹt (cwnd).'
          },
          {
            id: 'sec-2',
            heading: '2. Bí mật lệnh "ip helper-address" giúp 1 DHCP Server cấp IP cho nhiều VLAN',
            sourceQuote: {
              citation: 'IETF RFC 2131 — Section 4.1 (DHCP Relay Agent)',
              original: '"When a DHCP relay agent receives a broadcast DHCPDISCOVER, it inserts its ingress interface IP into the giaddr field and forwards as a unicast to the DHCP server."',
              translation: 'Khi Router đóng vai DHCP Relay nhận được gói Broadcast xin IP từ máy khách, nó điền địa chỉ IP cổng nhận của mình vào trường giaddr rồi gửi thẳng tới DHCP Server.'
            },
            html: '<p>Tại sao bình thường đặt DHCP Server ở VLAN 99 thì máy ở VLAN 10 KHÔNG xin được IP? Bởi vì bước 1 của DHCP là gói <strong>Broadcast</strong> (loa phát thanh), mà <strong>Router mặc định chặn đứng mọi gói Broadcast</strong> không cho lọt qua VLAN khác!</p><p><strong>Cách giải quyết 1 dòng:</strong> Vào cổng Gateway của VLAN 10 trên Router (<code>interface g0/0.10</code>) gõ <code>ip helper-address 10.0.99.10</code>. Từ đó hễ nghe thấy tiếng "Discover!" từ VLAN 10, Router gói nó lại gửi thẳng (Unicast) qua cho DHCP Server kèm mảnh giấy note ghi <code>giaddr = 192.168.10.1</code> — nhìn giấy này Server biết ngay phải rút một IP trong rổ VLAN 10 để trả về! Ngoài ra luôn dùng <code>ip dhcp excluded-address</code> để chừa lại các IP đầu tiên cho Gateway và máy chủ khỏi bị cấp trùng.</p>',
            keyTakeaway: 'Router chặn Broadcast DHCP; dùng "ip helper-address [IP Server]" trên cổng Gateway để chuyển tiếp DHCP sang VLAN khác.'
          },
          {
            id: 'sec-3',
            heading: '3. Phân giải DNS hoạt động ra sao & 5 bản ghi DNS bạn cần biết',
            sourceQuote: {
              citation: 'UMass Kurose & Ross, Ch. 2.4 & MIT 6.033 (Naming)',
              original: '"DNS is a distributed, hierarchical database (Root, Top-Level Domain, and Authoritative servers) mapping human-readable hostnames to IP addresses."',
              translation: 'DNS là hệ thống cơ sở dữ liệu phân cấp phân tán (máy chủ Gốc Root, tên miền cấp cao TLD và Authoritative) giúp ánh xạ tên miền con người dễ đọc sang địa chỉ IP.'
            },
            html: '<p>Bạn không thể nhớ <code>142.250.199.14</code> mỗi lần vào Google — đó là lý do DNS ra đời. Nếu máy chủ DNS gần nhà bạn (như <code>8.8.8.8</code> hay DNS nhà mạng) chưa lưu sẵn kết quả, nó đi hỏi 3 cấp chỉ trong chớp mắt: <strong>Máy chủ Gốc (<code>.</code>)</strong> → trỏ tới <strong>Máy chủ tên miền <code>.vn</code> (TLD)</strong> → trỏ tới <strong>Máy chủ quản lý <code>vnu.edu.vn</code> (Authoritative)</strong> để lấy đáp án chính xác về lưu tạm (Cache).</p><p><strong>5 bản ghi DNS quen thuộc nhất:</strong> <code>A</code> (Tên → IPv4), <code>AAAA</code> (Tên → IPv6), <code>CNAME</code> (Tên phụ trỏ sang tên chính, vd <code>www</code> → domain gốc), <code>MX</code> (Máy chủ nhận Email), <code>NS</code> (Máy chủ quản lý DNS cho tên miền đó).</p>',
            keyTakeaway: 'Nếu Ping 8.8.8.8 được nhưng vào trình duyệt báo "Không tìm thấy trang web" -> lỗi gần như chắc chắn ở DNS (cổng UDP 53)!'
          }
        ],
        cliPreview: [
          { cmd: 'R1(config)# ip dhcp excluded-address 192.168.10.1 192.168.10.10', desc: 'Chừa lại 10 IP đầu không cấp động cho nhân viên' },
          { cmd: 'R1(config)# ip dhcp pool VLAN10', desc: 'Tạo kho cấp IP tự động cho VLAN 10' },
          { cmd: 'R1(dhcp-config)# network 192.168.10.0 255.255.255.0', desc: 'Khai báo dải mạng cấp phát' },
          { cmd: 'R1(dhcp-config)# default-router 192.168.10.1', desc: 'Cấp sẵn Gateway cho máy khách' },
          { cmd: 'R1(dhcp-config)# dns-server 8.8.8.8', desc: 'Cấp sẵn DNS Server cho máy khách' },
          { cmd: 'R1(config-subif)# ip helper-address 10.0.99.10', desc: '[Nếu dùng Server riêng] Nhờ Router chuyển tiếp gói DHCP sang VLAN khác' }
        ],
        commonMistakes: [
          'Quên dòng ip dhcp excluded-address khiến DHCP Server cấp trùng chính IP Gateway (.1) cho một máy tính gây xung đột IP!',
          'Đặt DHCP Server khác VLAN nhưng quên gõ ip helper-address trên cổng Gateway của VLAN đó.',
          'Quên điền dns-server trong DHCP Pool nên máy xin được IP, ping được 8.8.8.8 nhưng không mở web theo tên miền được.'
        ],
        linkedLabIds: ['lab-09'],
        quiz: [
          {
            question: 'Trong quá trình Bắt tay 3 bước TCP (3-Way Handshake), máy Client gửi gói SYN với Seq = 4500 và Server chọn Seq = 9000. Giá trị Ack trong gói SYN-ACK của Server trả về sẽ là bao nhiêu?',
            options: ['4500', '4501', '9000', '9001'],
            correctIndex: 1,
            explanation: 'Cờ SYN chiếm 1 đơn vị số thứ tự; Server trả về Ack = 4500 + 1 = 4501 để báo đã nhận SYN và chờ byte thứ 4501.'
          },
          {
            question: 'Khi dùng một DHCP Server đặt ở VLAN 99 để cấp IP cho cả VLAN 10 và VLAN 20, tại sao bạn phải gõ lệnh "ip helper-address" trên cổng con Router của từng VLAN?',
            options: [
              'Vì gói DHCP Discover lúc đầu là Broadcast, mặc định không tự vượt qua được Router sang VLAN khác',
              'Vì DNS yêu cầu lệnh này',
              'Để tăng băng thông cổng Trunk',
              'Để mã hóa mật khẩu Wi-Fi'
            ],
            correctIndex: 0,
            explanation: 'Router chặn mọi Broadcast L2/L3; ip helper-address chuyển đổi DHCP Broadcast thành Unicast gửi thẳng về Server kèm địa chỉ giaddr của VLAN gốc.'
          },
          {
            question: 'Bạn thử Ping tới IP 8.8.8.8 thành công rực rỡ (0% mất gói), nhưng mở trình duyệt gõ bất kỳ trang web nào (như google.com) đều báo lỗi không tìm thấy địa chỉ. Bạn nên kiểm tra dịch vụ nào đầu tiên?',
            options: ['Dây cáp mạng Tầng 1', 'Cổng Trunk VLAN', 'Dịch vụ DNS (cài đặt DNS Server / UDP Port 53)', 'Bảng MAC Switch'],
            correctIndex: 2,
            explanation: 'Ping IP thành công chứng tỏ đường truyền L1–L3 đã thông; không mở được theo tên miền là dấu hiệu kinh điển của lỗi DNS.'
          }
        ]
      },
      {
        id: 'p3-l4',
        phaseId: 'phase-3',
        order: 12,
        title: 'Bí mật giúp 500 máy chung 1 IP ra Internet (NAT / PAT & Mở Port Server)',
        subtitle: 'Tại sao IP nội bộ 192.168.1.x đi được Internet, cách Router viết lại IP + Port (PAT Overload) và mở Port cho Web Server trong nhà',
        estimatedMinutes: 25,
        uetLink: 'Chương 4 UET.CN2042, Stanford CS144 (NAT) & Chuẩn RFC 3022',
        objectives: [
          'Hiểu rõ vì sao IP nội bộ (Private IP 192.168.x.x) không thể tự đi thẳng ngoài Internet nếu không được Router biên dịch sang Public IP.',
          'Hiểu cơ chế PAT (NAT Overload — dùng 1 IP Public + đổi số Port khác nhau) để phục vụ cùng lúc hàng nghìn máy tính.',
          'Biết phân biệt Static Port Forwarding (mở cổng cho người ngoài vào Web Server) và biết 2 lệnh đánh dấu ip nat inside / outside.'
        ],
        academicSources: [
          { label: 'IETF RFC 3022 — Traditional IP Network Address Translator (NAPT)', url: 'https://www.rfc-editor.org/rfc/rfc3022' },
          { label: 'Stanford CS144 & Kurose-Ross Ch. 4.3.3 — NAT', url: 'https://gaia.cs.umass.edu/kurose_ross/lectures.php' },
          { label: 'Loyola IntroNetworks — Ch. 9.6 Network Address Translation', url: 'https://intronetworks.cs.luc.edu/current2/html/ipv4.html#network-address-translation' }
        ],
        quickTerms: [
          { term: 'NAT / PAT (Overload)', short: 'Kỹ thuật dịch địa chỉ ở Router biên: gom hàng trăm máy dùng Private IP (192.168.x.x) mượn chung 1 Public IP duy nhất để lên Internet bằng cách đổi số Port riêng cho từng phiên.' },
          { term: 'Inside vs Outside', short: 'Góc nhìn của Router NAT: Inside là phía mạng công ty nội bộ của mình; Outside là phía dây cắm ra nhà mạng Internet.' },
          { term: 'Port Forwarding', short: 'Mở cố định 1 cổng trên IP Public (vd cổng 80/443) để hễ ai ngoài Internet gõ tới cổng đó là Router đẩy thẳng vào máy chủ Web bên trong nhà bạn.' },
          { term: 'CGNAT (100.64.0.0/10)', short: 'Khi nhà mạng chia sẻ 1 IP Public cho nhiều hộ gia đình cùng lúc — khiến bạn không tự mở Port tại nhà được trừ khi xin IP Public riêng hoặc dùng IPv6.' }
        ],
        analogy: {
          title: 'Ví dụ đời thường: Anh tổng đài công ty chỉ có 1 số điện thoại chính nhưng phục vụ 500 nhân viên',
          text: 'Công ty bạn có 500 nhân viên dùng số máy nội bộ <code>192.168.1.x</code>, nhưng khi gọi ra ngoài chỉ thuê đúng <strong>1 số hotline Public</strong> là <code>203.0.113.1</code>. Khi cả bạn (<code>.10</code>) lẫn đồng nghiệp (<code>.20</code>) cùng gọi ra ngoài Google, anh tổng đài (Router chạy <strong>PAT</strong>) chuyển thành cuộc gọi đi từ số hotline <code>203.0.113.1</code> nhưng gắn kèm mã máy lẻ tạm (Port <code>:10001</code> cho bạn, Port <code>:10002</code> cho đồng nghiệp) và ghi vào sổ. Khi Google gọi lại mã <code>:10002</code>, anh tổng đài mở sổ tra ngay và nối đúng về máy <code>.20</code>!'
        },
        walkthrough: {
          title: 'Theo dõi Router biên dịch IP & Port cho 2 máy cùng vào Google',
          steps: [
            { label: 'Bước 1', title: 'PC1 & PC2 gửi gói tin từ LAN ra Edge-R1', detail: 'PC1 (192.168.1.10, dùng tạm Port nguồn 49152) và PC2 (192.168.1.20, tình cờ cũng chọn Port nguồn 49152!) cùng gửi yêu cầu tới Web Server 8.8.8.8:443.', highlight: 'Bên trong LAN: hai máy dùng Private IP gửi tới 8.8.8.8:443' },
            { label: 'Bước 2', title: 'Edge-R1 đổi cả IP lẫn Port nguồn & ghi vào Bảng NAT', detail: 'Edge-R1 thay IP nguồn của cả hai thành Public IP chung 203.0.113.1, nhưng cấp 2 Port khác nhau để khỏi đụng hàng: PC1 -> :10001, PC2 -> :10002, rồi ghi lại vào bảng (show ip nat translations).', highlight: 'Ngoài Internet chỉ thấy: 203.0.113.1:10001 & :10002' },
            { label: 'Bước 3', title: 'Web Server 8.8.8.8 trả gói tin về Public IP', detail: 'Google không hề biết bên trong có hàng trăm máy Private IP! Google trả lời về địa chỉ đích 203.0.113.1 tại Port :10002.', highlight: 'Google trả về -> 203.0.113.1:10002' },
            { label: 'Bước 4', title: 'Edge-R1 tra bảng dịch ngược trả đúng cho PC2', detail: 'Edge-R1 thấy Port :10002 trong sổ khớp đúng với PC2 (192.168.1.20:49152) nên đổi lại địa chỉ đích thành 192.168.1.20:49152 và đẩy vào LAN!', highlight: 'Trả gói chuẩn xác về đúng từng máy tính!' }
          ]
        },
        diagram: {
          width: 740,
          height: 205,
          caption: 'Edge-R1 đánh dấu cổng vào LAN là Inside, cổng ra ISP là Outside và dịch nhiều Private IP ra chung 1 Public IP (PAT overload).',
          nodes: [
            { id: 'pc1', type: 'pc', label: 'PC1 (Inside Local)', sub: '192.168.1.10:49152', x: 100, y: 58 },
            { id: 'pc2', type: 'pc', label: 'PC2 (Inside Local)', sub: '192.168.1.20:49153', x: 100, y: 155 },
            { id: 'r1', type: 'router', label: 'Edge-R1 (PAT)', sub: 'Inside -> Outside', x: 355, y: 105 },
            { id: 'isp', type: 'cloud', label: 'ISP (Public IP)', sub: 'Global: 203.0.113.1', x: 545, y: 105 },
            { id: 'web', type: 'server', label: 'Web 8.8.8.8', sub: 'Outside Global', x: 680, y: 105 }
          ],
          links: [
            { from: 'pc1', to: 'r1', label: 'ip nat inside' },
            { from: 'pc2', to: 'r1', label: 'ip nat inside' },
            { from: 'r1', to: 'isp', label: 'PAT overload', style: 'trunk' },
            { from: 'isp', to: 'web', label: ':443 HTTPS' }
          ]
        },
        packetHeader: {
          title: 'Giải mã 4 khái niệm hay gây rối nhất khi đọc Bảng NAT của Cisco',
          subtitle: 'Mẹo nhớ siêu dễ: "Inside" = phía máy công ty mình; "Outside" = phía Internet; "Local" = nhìn từ trong LAN; "Global" = nhìn từ ngoài Internet:',
          fields: [
            { name: 'Inside Local', size: '192.168.1.10', tone: 'blue', desc: 'Địa chỉ Private thật của máy bạn ngồi trong mạng nội bộ.' },
            { name: 'Inside Global', size: '203.0.113.1', tone: 'indigo', desc: 'Địa chỉ Public đại diện cho máy bạn khi người ngoài Internet nhìn vào (IP cục mạng nhà bạn!).' },
            { name: 'Outside Global', size: '8.8.8.8', tone: 'emerald', desc: 'Địa chỉ Public thật của máy chủ Google/Facebook ngoài Internet.' },
            { name: 'Port Forwarding', size: 'Static TCP 80', tone: 'amber', desc: 'Lệnh nối thẳng cổng Public 80/443 vào máy Server đặt cố định trong LAN.' }
          ]
        },
        sections: [
          {
            id: 'sec-1',
            heading: '1. PAT (NAT Overload) vs Mở Port (Static Port Forwarding)',
            sourceQuote: {
              citation: 'IETF RFC 3022 — Section 2.2 (Network Address Port Translation)',
              original: '"NAPT translates both network IP addresses and transport port identifiers, enabling thousands of internal private sessions to multiplex onto a single registered public IP address."',
              translation: 'NAPT (PAT) dịch đồng thời cả địa chỉ IP lẫn số Port tầng Giao vận, cho phép hàng nghìn phiên kết nối từ mạng nội bộ dùng chung một địa chỉ IP Public duy nhất.'
            },
            html: '<p>Trong bài thi và đi làm, bạn sẽ gặp hai tình huống cấu hình NAT phổ biến nhất:</p><div class="data-table-wrap"><table class="data-table"><thead><tr><th>Nhu cầu thực tế</th><th>Tên kỹ thuật &amp; Lệnh Cisco IOS</th><th>Cách hoạt động</th></tr></thead><tbody><tr><td>Cho <strong>toàn bộ công ty</strong> đi ra Internet đọc báo, xem YouTube</td><td><strong>PAT (NAT Overload)</strong><br><code>ip nat inside source list 1 interface g0/1 overload</code></td><td>Dịch nhiều IP Private sang chung 1 Public IP trên cổng g0/1 bằng từ khóa <code>overload</code>.</td></tr><tr><td>Cho <strong>người ngoài Internet</strong> truy cập vào Web Server đặt trong công ty mình</td><td><strong>Static Port Forwarding</strong><br><code>ip nat inside source static tcp 192.168.1.100 80 203.0.113.1 80</code></td><td>Ai từ ngoài kết nối tới cổng <code>80</code> của IP Public <code>203.0.113.1</code> đều được dẫn thẳng vào Server <code>192.168.1.100:80</code>.</td></tr></tbody></table></div>',
            keyTakeaway: 'Nếu cấu hình PAT cho cả công ty mà QUÊN chữ "overload" ở cuối lệnh -> chỉ đúng 1 máy ra được mạng!'
          },
          {
            id: 'sec-2',
            heading: '2. Bốn bước cài đặt NAT chuẩn không bao giờ sót trên Router Cisco',
            sourceQuote: {
              citation: 'Cisco IOS NAT Configuration Best Practices',
              original: '"NAT requires explicitly defining ip nat inside and ip nat outside interfaces alongside an ACL matching the internal private range and a valid default route to the ISP."',
              translation: 'Cấu hình NAT bắt buộc phải khai báo rõ cổng nào là inside, cổng nào là outside, kèm một danh sách ACL chỉ định dải Private IP được phép dịch và tuyến Default Route ra nhà mạng.'
            },
            html: '<ol><li><strong>Bước 1 — Đánh dấu cổng:</strong> Cổng hướng xuống Switch LAN gõ <code>ip nat inside</code>; cổng hướng ra nhà mạng ISP gõ <code>ip nat outside</code>.</li><li><strong>Bước 2 — Chọn dải IP nội bộ được đi mạng:</strong> Viết 1 dòng ACL liệt kê dải LAN, vd <code>access-list 1 permit 192.168.0.0 0.0.255.255</code>.</li><li><strong>Bước 3 — Bật lệnh PAT có chữ overload:</strong> <code>ip nat inside source list 1 interface g0/1 overload</code>.</li><li><strong>Bước 4 — Đừng quên Default Route!</strong> Router phải biết đường đẩy gói ra nhà mạng bằng <code>ip route 0.0.0.0 0.0.0.0 [IP_ISP]</code> (NAT chỉ đổi vỏ IP, không tự thay thế việc định tuyến!).</li></ol>',
            keyTakeaway: 'NAT lỗi gần như chỉ vì 3 quên: quên inside/outside, quên overload, hoặc quên Default Route.'
          }
        ],
        cliPreview: [
          { cmd: 'Edge(config)# interface g0/0', desc: 'Vào cổng quay xuống mạng LAN công ty' },
          { cmd: 'Edge(config-if)# ip nat inside', desc: 'Đánh dấu phía TRONG (Inside)' },
          { cmd: 'Edge(config)# interface g0/1', desc: 'Vào cổng quay ra nhà mạng ISP' },
          { cmd: 'Edge(config-if)# ip nat outside', desc: 'Đánh dấu phía NGOÀI (Outside)' },
          { cmd: 'Edge(config)# access-list 1 permit 192.168.0.0 0.0.255.255', desc: 'Cho phép dải mạng 192.168.x.x được dịch ra ngoài' },
          { cmd: 'Edge(config)# ip nat inside source list 1 interface g0/1 overload', desc: 'Bật PAT cho toàn mạng dùng chung IP cổng g0/1' },
          { cmd: 'Edge# show ip nat translations', desc: 'Xem trực tiếp bảng ánh xạ IP:Port đang chạy' }
        ],
        commonMistakes: [
          'Quên từ khóa "overload" ở cuối lệnh khiến người thứ 2 không vào được mạng.',
          'Gắn ngược ip nat inside / ip nat outside trên 2 cổng của Router biên.',
          'Quên lệnh Default Route (0.0.0.0 0.0.0.0) đẩy lưu lượng ra ISP.'
        ],
        linkedLabIds: ['lab-11'],
        quiz: [
          {
            question: 'Tại sao hàng trăm máy tính ở nhà hay quán cà phê dùng chung 1 địa chỉ Public IP duy nhất mà vẫn lướt web độc lập không bị nhận nhầm trang web của nhau?',
            options: [
              'Vì Switch tự chia lại IP Public',
              'Nhờ PAT (NAT Overload): Router ghi nhớ cặp (Public IP : số Port riêng biệt) cho mỗi phiên kết nối để khi gói trả về biết đường giao đúng cho từng máy',
              'Vì trình duyệt tự lọc bằng tên miền',
              'Vì các máy dùng chung địa chỉ MAC'
            ],
            correctIndex: 1,
            explanation: 'PAT ánh xạ đồng thời IP nguồn và số Port nguồn thành các Port duy nhất trên 1 Public IP để phân biệt từng phiên của từng máy.'
          },
          {
            question: 'Trong bảng "show ip nat translations", thuật ngữ "Inside Local" dùng để chỉ địa chỉ nào?',
            options: [
              'Địa chỉ IP Public thật của Google',
              'Địa chỉ IP Public đại diện cho công ty bạn trên Internet',
              'Địa chỉ IP Private thật của máy tính bên trong mạng LAN nhà bạn (vd 192.168.1.10)',
              'Địa chỉ Loopback 127.0.0.1'
            ],
            correctIndex: 2,
            explanation: 'Inside = phía mạng nội bộ mình; Local = góc nhìn nội bộ bên trong LAN -> IP Private thật của PC trong nhà.'
          }
        ]
      }
    ]
  };
})();
