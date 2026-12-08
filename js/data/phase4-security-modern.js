(function () {
  'use strict';
  window.NetEng = window.NetEng || {};

  window.NetEng.Phase4 = {
    id: 'phase-4',
    order: 4,
    title: 'Module 4: Bảo mật mạng, Wi-Fi/Cloud/NetDevOps & Xử lý sự cố thực chiến',
    uetTag: 'MIT 6.033 (Security), UC Berkeley CS168 (BGP), Beej Socket & AWS VPC | Định hướng CN8 UET',
    description: 'Cách chặn lưu lượng trái phép bằng ACL và bảo vệ Switch, hiểu Tường lửa Stateful + VPN + Wi-Fi doanh nghiệp + BGP Internet, tận dụng kỹ năng lập trình Python/Linux/Socket của sinh viên CN8 sang NetDevOps & Cloud VPC, và quy trình chẩn đoán sửa lỗi mạng trong 60 giây.',
    lessons: [
      {
        id: 'p4-l1',
        phaseId: 'phase-4',
        order: 13,
        title: 'Chặn lưu lượng bằng ACL & Khóa an toàn cổng Switch (Port Security, DHCP Snooping)',
        subtitle: 'Cách viết danh sách luật kiểm tra ACL từ trên xuống dưới (First-Match) và ngăn chặn cắm trộm máy lạ, nghe lén trong mạng nội bộ',
        estimatedMinutes: 28,
        uetLink: 'Nền tảng cho môn tự chọn An toàn và An ninh mạng (UET.CN3124) & MIT 6.033',
        objectives: [
          'Hiểu nguyên lý đọc tuần tự từ trên xuống dưới của ACL (gặp dòng khớp là dừng ngay!) và dòng lệnh ẩn "Cấm tất cả" ở cuối danh sách.',
          'Biết phân biệt vị trí đặt tối ưu của Standard ACL (chỉ nhìn IP gửi -> đặt gần ĐÍCH) và Extended ACL (nhìn cả Gửi + Đích + Port -> đặt gần NGUỒN).',
          'Hiểu 3 lá chắn bảo vệ Switch văn phòng: Port Security (khóa theo MAC), DHCP Snooping (chặn DHCP giả) và DAI (chống nghe lén ARP).'
        ],
        academicSources: [
          { label: 'Loyola IntroNetworks — Ch. 21 Network Security & Firewalls', url: 'https://intronetworks.cs.luc.edu/current2/html/security.html' },
          { label: 'MIT 6.033 — Network Security & Access Control Principles', url: 'https://ocw.mit.edu/courses/6-033-computer-system-engineering-spring-2018/' },
          { label: 'Cisco NetAcad — ACLs & Layer 2 Switch Hardening', url: 'https://www.netacad.com/catalogs/learn/networking' }
        ],
        quickTerms: [
          { term: 'ACL (Access Control List)', short: 'Danh sách các dòng luật "Cho phép (permit)" hoặc "Cấm (deny)" gắn lên cổng Router chiều Vào (in) hoặc chiều Ra (out) để lọc gói tin.' },
          { term: 'Implicit Deny Any', short: 'Luật tàng hình luôn nằm ở dòng cuối cùng của mọi ACL Cisco: "Mọi gói tin không khớp dòng nào bên trên đều bị CẤM HẾT!".' },
          { term: 'Port Security', short: 'Tính năng trên Switch giới hạn mỗi lỗ cắm chỉ nhận tối đa 1 địa chỉ MAC thật của nhân viên; ai rút dây cắm thiết bị lạ vào sẽ tự khóa cổng!' },
          { term: 'DHCP Snooping + DAI', short: 'Đánh dấu chỉ cổng nối về Router/Server thật mới được phép phát IP (trusted) và chống kẻ xấu gửi gói ARP giả mạo nghe trộm LAN.' }
        ],
        analogy: {
          title: 'Ví dụ đời thường: Tờ danh sách cửa khẩu (ACL) & Khóa vân tay từng ổ cắm (Port Security)',
          text: '<strong>ACL</strong> giống như anh bảo vệ cầm tờ danh sách luật đứng gác cổng (<code>in</code> hoặc <code>out</code>). Anh đọc từ dòng 1 xuống dưới: hễ gặp đúng tên mình trên dòng nào là thực hiện lệnh đó (Cho qua hoặc Đuổi về) và DỪNG đọc các dòng sau ngay! Dưới đáy tờ giấy luôn có dòng mực tàng hình: <em>"Ai chưa nhắc tên đều cấm vào"</em> (nên nếu quên viết dòng cho phép ở cuối, mạng sẽ tịt hết!). Còn <strong>Port Security</strong> giống như ổ khóa chỉ nhận đúng một máy nhân viên quen — cắm máy lạ vào là ngắt nguồn lỗ cắm ngay lập tức.'
        },
        walkthrough: {
          title: '4 bước viết Extended ACL chặn Khách truy cập vùng Máy chủ mà không cắt nhầm Internet',
          steps: [
            { label: 'Bước 1', title: 'Đặt dòng CỤ THỂ (Cho phép) lên trên cùng', detail: 'Yêu cầu: Cho phép mạng Khách (VLAN 30: 192.168.30.0/24) mở trang Web công ty (Port 80) trên Server 10.0.99.50, nhưng CẤM mọi truy cập khác (như SSH, Ping) vào vùng Server (10.0.99.0/24). Dòng cụ thể nhất (permit tcp ... eq 80) phải viết ở dòng 1!', highlight: 'Dòng 10: permit tcp 192.168.30.0 0.0.0.255 host 10.0.99.50 eq 80' },
            { label: 'Bước 2', title: 'Đặt dòng CHẶN rộng hơn ở dòng tiếp theo', detail: 'Ngay sau dòng 10, viết lệnh chặn tất cả mọi truy cập còn lại từ Khách sang vùng máy chủ 10.0.99.0/24. Vì quy tắc First-Match đọc từ trên xuống, gói Web Port 80 đã thoát ở dòng 10 rồi!', highlight: 'Dòng 20: deny ip 192.168.30.0 0.0.0.255 10.0.99.0 0.0.0.255' },
            { label: 'Bước 3', title: 'CỰC QUAN TRỌNG: Mở cho khách ra Internet ở dòng cuối!', detail: 'Nếu dừng ở dòng 20, dòng tàng hình "implicit deny any" ở cuối sẽ chặn luôn cả đường ra Google của khách! Do đó phải thêm dòng "permit ip any any" ở cuối cùng.', highlight: 'Dòng 30: permit ip any any (Nếu quên -> mất sạch mạng!)' },
            { label: 'Bước 4', title: 'Gắn ACL vào đúng cổng & đúng chiều (in hay out)', detail: 'Đứng tại con Router như cảnh sát: lưu lượng từ khách VLAN 30 ĐI VÀO cổng g0/0.30 -> gắn chiều IN tại ngay cổng g0/0.30 để chặn rác ngay tại cửa ngõ!', highlight: 'R1(config-subif)# ip access-group GUEST_FILTER in' }
          ]
        },
        diagram: {
          width: 740,
          height: 210,
          caption: 'Phòng thủ hai lớp: Switch khóa Port Security + DHCP Snooping ở Tầng 2; Router R1 kiểm soát ACL ngay cửa g0/0.30 chiều IN.',
          nodes: [
            { id: 'guest', type: 'pc', label: 'VLAN 30 Khách', sub: '192.168.30.10', x: 95, y: 60 },
            { id: 'tech', type: 'pc', label: 'VLAN 20 Nhân viên', sub: '192.168.20.10', x: 95, y: 160 },
            { id: 'sw1', type: 'switch', label: 'SW1 (Khiên L2)', sub: 'PortSec + DHCP Snoop', x: 300, y: 110 },
            { id: 'r1', type: 'router', label: 'R1 (Extended ACL)', sub: 'Áp tại g0/0.30 IN', x: 500, y: 110 },
            { id: 'srv', type: 'server', label: 'Server Nội bộ', sub: '10.0.99.50 (:80 / :22)', x: 660, y: 110 }
          ],
          links: [
            { from: 'guest', to: 'sw1', label: 'Chỉ mở Web :80' },
            { from: 'tech', to: 'sw1', label: 'Sticky MAC' },
            { from: 'sw1', to: 'r1', label: 'Trunk', style: 'trunk' },
            { from: 'r1', to: 'srv', label: 'Cấm SSH vào Server' }
          ]
        },
        packetHeader: {
          title: 'Những phần thông tin mà Extended ACL kiểm tra trước khi cho qua hay chặn',
          subtitle: 'Mỗi cổng Router chỉ được gắn tối đa 1 ACL chiều IN và 1 ACL chiều OUT cho giao thức IPv4:',
          fields: [
            { name: 'Hành động + Giao thức', size: 'permit / deny', tone: 'blue', desc: 'Chọn lọc chung cả IP (ip) hoặc chi tiết riêng TCP, UDP, Ping (icmp).' },
            { name: 'IP Nguồn + Wildcard', size: '32-bit + Mask', tone: 'indigo', desc: 'Ai gửi tới? (host 1.2.3.4 = 1 máy duy nhất; 192.168.30.0 0.0.0.255 = cả mạng /24).' },
            { name: 'IP Đích + Wildcard', size: '32-bit + Mask', tone: 'emerald', desc: 'Muốn đi tới đâu? (any = mọi IP trên đời).' },
            { name: 'So sánh Port Đích', size: 'eq 80 / 443 / 22', tone: 'amber', desc: 'Lọc chuẩn từng dịch vụ: eq 80 (Web HTTP), eq 22 (SSH), eq 53 (DNS).' }
          ]
        },
        sections: [
          {
            id: 'sec-1',
            heading: '1. So sánh Standard ACL vs Extended ACL & Đặt đâu để khỏi chặn nhầm?',
            sourceQuote: {
              citation: 'Cisco Enterprise Security Design — ACL Placement Rule',
              original: '"ACL entries are processed top-down on a first-match basis. Standard ACLs filter only on source IP and should be placed closest to the destination; Extended ACLs filter source, destination, and ports and belong closest to the source."',
              translation: 'ACL được duyệt từ trên xuống dưới theo nguyên tắc khớp dòng đầu tiên là dừng. Standard ACL chỉ lọc theo IP nguồn nên đặt gần ĐÍCH; Extended ACL lọc cả nguồn, đích lẫn Port nên đặt gần NGUỒN nhất.'
            },
            html: '<p><strong>Tại sao Standard ACL (số 1–99) phải đặt gần Đích còn Extended ACL đặt gần Nguồn?</strong> Standard ACL chỉ đọc được <em>IP người gửi</em> (không biết bạn định đi Google hay định hack Server!). Nếu bạn đặt lệnh chặn máy A ngay tại cửa gần máy A, máy A sẽ bị cắt luôn cả đường ra Internet hay sang máy in! Chỉ đặt nó ở ngay trước cổng vào phòng Server thì mới chặn đúng đường tới Server mà không hại các đường khác. Còn <strong>Extended ACL (100–199 hoặc đặt tên Named)</strong> ghi rất rõ "cấm máy A đi tới Đích B ở Port 22", nên cứ đặt ngay cửa ngõ gần Nguồn để chặn lưu lượng thừa ngay từ đầu, đỡ tốn băng thông chạy vòng qua mạng!</p>',
            keyTakeaway: 'Nhớ mẹo: Standard -> đặt gần ĐÍCH; Extended -> đặt gần NGUỒN. Luôn xếp dòng cụ thể ở TRÊN dòng chung!'
          },
          {
            id: 'sec-2',
            heading: '2. Bộ ba bảo vệ Switch văn phòng: Port Security, DHCP Snooping & DAI',
            sourceQuote: {
              citation: 'Loyola IntroNetworks, Ch. 21 & Cisco Switch Hardening Guide',
              original: '"Port Security restricts the MAC addresses allowed on an access port to mitigate CAM table flooding, while DHCP Snooping filters untrusted DHCP servers and enables Dynamic ARP Inspection (DAI)."',
              translation: 'Port Security giới hạn địa chỉ MAC trên cổng Access để chống tấn công làm tràn bảng MAC, còn DHCP Snooping chặn máy chủ cấp IP giả mạo và làm nền cho Dynamic ARP Inspection (DAI) chống nghe lén ARP.'
            },
            html: '<ul><li><strong>1. Port Security (Chống tràn bảng MAC & cắm thiết bị lạ):</strong> Hacker có thể dùng phần mềm phát 10,000 MAC giả làm tràn sổ CAM Table khiến Switch biến thành cái Hub phát tán mọi gói tin cho hacker nghe lén! Cấu hình <code>maximum 1</code> + <code>mac-address sticky</code> giúp khóa chết cổng theo đúng 1 máy đầu tiên cắm vào.</li><li><strong>2. DHCP Snooping (Chống phát IP giả):</strong> Ai đó cắm nhầm một cục Wi-Fi gia đình vào ổ LAN công ty có thể khiến cả tầng nhận nhầm Gateway về cục Wi-Fi đó và mất hết mạng! Bật <code>ip dhcp snooping</code> và chỉ đánh dấu cổng nối về Router/DHCP Server thật là <code>ip dhcp snooping trust</code> — mọi ổ cắm PC đều bị cấm tự phát bản tin DHCP Offer/Ack!</li><li><strong>3. Dynamic ARP Inspection (DAI — Chống nghe lén LAN):</strong> Dựa vào danh sách máy thật mà DHCP Snooping vừa ghi lại, Switch tự động vứt bỏ mọi gói tin ARP Reply nói dối giả làm Gateway.</li></ul>',
            keyTakeaway: 'DHCP Snooping vừa chặn DHCP giả mạo vừa xây sổ trắng giúp DAI chống nghe trộm ARP trong LAN.'
          }
        ],
        cliPreview: [
          { cmd: 'R1(config)# ip access-list extended GUEST_FILTER', desc: 'Tạo Extended ACL có tên rõ ràng (dễ đọc, dễ chèn dòng)' },
          { cmd: 'R1(config-ext-nacl)# permit tcp 192.168.30.0 0.0.0.255 host 10.0.99.50 eq 80', desc: 'Cho phép Khách mở Web Port 80 của Server' },
          { cmd: 'R1(config-ext-nacl)# deny ip 192.168.30.0 0.0.0.255 10.0.99.0 0.0.0.255', desc: 'Cấm toàn bộ truy cập khác vào vùng Server' },
          { cmd: 'R1(config-ext-nacl)# permit ip any any', desc: 'Cho phép phần còn lại đi Internet bình thường' },
          { cmd: 'R1(config-subif)# ip access-group GUEST_FILTER in', desc: 'Áp ACL vào chiều IN tại Gateway của Khách' },
          { cmd: 'SW1(config-if)# switchport port-security maximum 1', desc: '[Switch] Chỉ cho phép 1 MAC duy nhất trên ổ cắm' },
          { cmd: 'SW1(config)# ip dhcp snooping', desc: '[Switch] Kích hoạt bảo vệ chống DHCP giả mạo' }
        ],
        commonMistakes: [
          'Viết nhầm dòng deny rộng lên trên dòng permit cụ thể -> lệnh permit bên dưới không bao giờ được chạy!',
          'Quên "permit ip any any" ở cuối blacklist khiến người dùng bị mất mạng hoàn toàn.',
          'Bật ip dhcp snooping trên Switch nhưng quên gõ "ip dhcp snooping trust" ở cổng Uplink nối về DHCP Server thật -> không ai xin được IP!'
        ],
        linkedLabIds: ['lab-10'],
        quiz: [
          {
            question: 'Nếu bạn viết một Extended ACL chỉ gồm 1 dòng duy nhất "deny tcp any host 10.0.99.50 eq 22" rồi gắn lên cổng chiều IN và quên không viết gì thêm nữa, chuyện gì sẽ xảy ra với mạng?',
            options: [
              'Chỉ cấm cổng 22, mọi trang web khác vẫn chạy bình thường',
              'TOÀN BỘ lưu lượng khác đều bị chặn sạch vì dòng tàng hình "implicit deny any" ở cuối ACL!',
              'Router tự động bỏ qua ACL',
              'Chỉ cấm Ping'
            ],
            correctIndex: 1,
            explanation: 'Cuối mọi ACL Cisco luôn có một lệnh deny any ngầm định; muốn giữ các kết nối khác hoạt động phải thêm "permit ip any any" ở cuối.'
          },
          {
            question: 'Tính năng nào trên Switch ngăn chặn việc ai đó tự ý cắm một Router Wi-Fi rẻ tiền vào ổ mạng công ty để phát nhầm địa chỉ IP giả cho nhân viên?',
            options: ['OSPF', 'HSRP', 'DHCP Snooping (chỉ cổng Trusted mới được cấp phát IP)', 'Spanning Tree PortFast'],
            correctIndex: 2,
            explanation: 'DHCP Snooping chặn tất cả bản tin cấp IP (Offer/Ack) đi vào từ các cổng Untrusted cắm người dùng cuối.'
          }
        ]
      },
      {
        id: 'p4-l2',
        phaseId: 'phase-4',
        order: 14,
        title: 'Tường lửa Stateful, Đường hầm VPN, Wi-Fi Doanh nghiệp & Định tuyến Internet BGP',
        subtitle: 'Tại sao Firewall thông minh hơn ACL, cách VPN mã hóa đường truyền qua Internet công cộng, chọn kênh Wi-Fi 1-6-11 không nhiễu và BGP nối các nhà mạng',
        estimatedMinutes: 28,
        uetLink: 'UET.CN3124 (An ninh mạng), UMass Kurose-Ross Ch. 7 (Wi-Fi) & UC Berkeley CS168 (BGP)',
        objectives: [
          'Phân biệt ACL (chỉ nhìn từng gói riêng lẻ) vs Stateful Firewall (nhớ toàn bộ kết nối đang mở + vùng đệm DMZ cho Web Server).',
          'Hiểu nguyên lý bọc kín dữ liệu của đường hầm IPsec VPN để nhân viên hoặc hai chi nhánh kết nối an toàn qua Internet công cộng.',
          'Hiểu cách chọn kênh 1-6-11 ở Wi-Fi 2.4GHz, đăng nhập Wi-Fi trường đại học kiểu 802.1X Enterprise và vai trò xương sống Internet của BGP-4.'
        ],
        academicSources: [
          { label: 'UC Berkeley CS168 — Interdomain Routing & BGP Architecture', url: 'https://textbook.cs168.io/routing/bgp.html' },
          { label: 'Peterson & Davie — Ch. 8 Network Security (Firewalls & IPsec)', url: 'https://book.systemsapproach.org/security.html' },
          { label: 'Kurose & Ross — Ch. 7 Wireless & Mobile Networks (802.11 CSMA/CA)', url: 'https://gaia.cs.umass.edu/kurose_ross/lectures.php' }
        ],
        quickTerms: [
          { term: 'Stateful Firewall', short: 'Tường lửa thông minh có "trí nhớ" (State Table): tự động cho gói trả lời từ Google quay về máy bạn (vì nhớ bạn vừa gọi ra), nhưng chặn đứng người lạ tự ý gọi vào!' },
          { term: 'Vùng đệm DMZ', short: 'Khu vực bán tin cậy trên Firewall chứa Web/Mail công khai cho khách ngoài vào; lỡ Web bị hack cũng bị cách ly khỏi mạng kế toán Nội bộ (Inside).' },
          { term: 'IPsec VPN', short: 'Tạo một "đường hầm mã hóa" (bằng giao thức IKEv2 + ESP AES) xuyên qua Internet công cộng nối an toàn hai văn phòng Hà Nội ↔ TP.HCM.' },
          { term: 'BGP-4 (TCP Port 179)', short: 'Giao thức định tuyến duy nhất kết nối các nhà mạng và hãng lớn toàn cầu (Viettel, VNPT, FPT, Cloudflare, Google) theo số hiệu hệ tự trị (AS).' }
        ],
        analogy: {
          title: 'Ví dụ đời thường: Hải quan có sổ xuất cảnh (Stateful Firewall) & Xe bọc thép đi xuyên đường phố (VPN)',
          text: 'ACL truyền thống hơi ngốc nghếch: muốn chặn người lạ ngoài đường vào mà lại cho bạn nhận được gói trả lời từ YouTube thì rất khó viết! Còn <strong>Stateful Firewall</strong> giữ một quyển sổ theo dõi kết nối: khi bạn gọi ra Google:443, nó ghi sổ; khi gói trả lời của Google quay về đúng phiên đó, hải quan cho đi thẳng — còn bất kỳ ai từ ngoài tự nhiên gõ cửa đều bị chặn! Trong khi đó, <strong>IPsec VPN</strong> giống như chiếc xe bọc thép chở hàng mật đi trên đường cao tốc công cộng: ai nhìn từ ngoài cũng chỉ thấy vỏ xe đen sì (Header ngoài + dữ liệu mã hóa AES), không đọc trộm nổi một chữ bên trong!'
        },
        walkthrough: {
          title: '4 góc nhìn kiến trúc mạng bảo mật của một công ty có 2 chi nhánh',
          steps: [
            { label: 'Bước 1', title: 'Phân tách 3 vùng tại Firewall biên: Inside / DMZ / Outside', detail: 'Inside (nhân viên & Wi-Fi nội bộ) tin cậy nhất -> được phép gọi ra DMZ và Internet. Outside (Internet) CHỈ được phép vào đúng cổng Web 443 ở vùng DMZ. Vùng DMZ bị cấm tự mở kết nối ngược vào Inside!', highlight: 'Inside -> DMZ/Outside OK | Outside -> chỉ vào DMZ:443 | DMZ -X-> Inside' },
            { label: 'Bước 2', title: 'Nối chi nhánh Hà Nội ↔ HCM an toàn bằng IPsec VPN', detail: 'Hai đầu Firewall bắt tay IKEv2 (UDP 500/4500) xác thực nhau và sinh khóa bí mật, sau đó bọc toàn bộ gói tin nội bộ vào đường hầm mã hóa ESP (IP Protocol 50) chạy qua Internet công cộng.', highlight: 'IKEv2 (Thỏa thuận khóa) + ESP (Mã hóa AES + Chống sửa bit SHA256)' },
            { label: 'Bước 3', title: 'Phủ sóng Wi-Fi chuẩn công ty (WLC + CAPWAP + 802.1X)', detail: 'Hàng chục cục phát AP nối về bộ não quản lý chung WLC (qua đường hầm CAPWAP). Ở dải 2.4GHz các AP cạnh nhau xếp xen kẽ kênh 1, 6, 11 để không tự nhiễu sóng; sinh viên/nhân viên đăng nhập bằng tài khoản cá nhân riêng (802.1X RADIUS) chứ không dùng chung 1 mật khẩu Wi-Fi!', highlight: 'Kênh 2.4GHz không chồng sóng: chỉ dùng 1, 6, 11 | Xác thực riêng từng người' },
            { label: 'Bước 4', title: 'Ra tới mạng lõi Internet toàn cầu: BGP-4 làm chủ cuộc chơi', detail: 'Bên trong 1 công ty dùng OSPF (tìm đường băng thông rộng nhất); còn giữa các nhà mạng Viettel, VNPT, FPT, Google với nhau lại dùng BGP (TCP Port 179) để chọn đường theo chính sách hợp đồng kinh doanh và danh sách các mạng đi qua (AS-PATH).', highlight: 'Trong công ty: OSPF | Giữa các nhà mạng toàn cầu: BGP-4' }
          ]
        },
        diagram: {
          width: 740,
          height: 220,
          caption: 'Kiến trúc tổng thể: Firewall chia 3 vùng Inside/DMZ/Outside, nối Wi-Fi WLC bên trong và dựng hầm VPN qua mạng BGP ra chi nhánh.',
          nodes: [
            { id: 'wlc', type: 'switch', label: 'Wi-Fi (WLC + AP)', sub: '802.1X + Kênh 1/6/11', x: 95, y: 65 },
            { id: 'dmz', type: 'server', label: 'Vùng đệm DMZ', sub: 'Web/Mail công khai', x: 95, y: 165 },
            { id: 'fw', type: 'firewall', label: 'Stateful Firewall', sub: 'State Table + VPN', x: 310, y: 115 },
            { id: 'isp', type: 'cloud', label: 'Internet (BGP AS)', sub: 'Đường hầm IPsec ESP', x: 510, y: 115 },
            { id: 'br', type: 'router', label: 'Chi nhánh HCM', sub: '10.20.0.0/16', x: 665, y: 115 }
          ],
          links: [
            { from: 'wlc', to: 'fw', label: 'Inside' },
            { from: 'dmz', to: 'fw', label: 'DMZ' },
            { from: 'fw', to: 'isp', label: 'IPsec Tunnel', style: 'trunk' },
            { from: 'isp', to: 'br', label: 'BGP AS-Path', style: 'dashed' }
          ]
        },
        packetHeader: {
          title: 'Bên trong gói tin Đường hầm IPsec ESP Tunnel Mode (RFC 4301)',
          subtitle: 'Kẻ nghe trộm ở quán cà phê hay trên mạng nhà mạng chỉ nhìn thấy 2 phần ngoài, hoàn toàn không thấy IP nội bộ và dữ liệu thật:',
          fields: [
            { name: 'Vỏ IP công cộng mới', size: '20 Bytes', tone: 'blue', desc: 'IP Public của Firewall Hà Nội -> IP Public của Firewall HCM (phần này lộ ra ngoài để Internet biết chuyển tới đâu).' },
            { name: 'ESP Header (SPI + Seq)', size: '8 Bytes', tone: 'indigo', desc: 'Cho đầu nhận biết mở khóa giải mã bằng chìa khóa nào và chống gửi lại gói tin cũ.' },
            { name: 'Gói IP + TCP + Dữ liệu THẬT', size: 'ĐÃ MÃ HÓA AES', tone: 'emerald', desc: 'Toàn bộ gói tin gốc bên trong bị mã hóa bí mật tuyệt đối!' },
            { name: 'Chữ ký xác thực toàn vẹn', size: 'HMAC-SHA256', tone: 'amber', desc: 'Đảm bảo kẻ xấu không sửa trộm được dù chỉ 1 bit trên đường truyền.' }
          ]
        },
        sections: [
          {
            id: 'sec-1',
            heading: '1. Ba lý do Wi-Fi hay bị chậm & Cách chọn kênh 1–6–11 + Bảo mật WPA3',
            sourceQuote: {
              citation: 'Kurose & Ross, Computer Networking: A Top-Down Approach, Ch. 7.3 (802.11)',
              original: '"IEEE 802.11 employs CSMA/CA (Collision Avoidance) with link-layer acknowledgments because wireless stations suffer from the hidden terminal problem and cannot sense collisions while transmitting."',
              translation: 'Chuẩn Wi-Fi 802.11 dùng cơ chế tránh đụng độ CSMA/CA kèm tin xác nhận ACK ở từng khung vì sóng vô tuyến gặp vấn đề nút khuất tầm nhìn và không thể tự nghe thấy va chạm trong lúc đang phát sóng.'
            },
            html: '<p>Khác với cáp đồng nối thẳng tới từng cổng Switch, sóng Wi-Fi bay chung trong không khí như mọi người ngồi chung một căn phòng lớn:</p><ul><li><strong>1. Phải nhường nhau &amp; gật đầu xác nhận (CSMA/CA):</strong> Trước khi phát, máy tính nghe xem có ai đang nói không; phát xong phải đợi AP gửi ACK xác nhận là đã nghe rõ! Hơn nữa, hai laptop đứng ở hai góc tường (bị khuất sóng không thấy nhau — <em>Hidden Terminal</em>) rất dễ nói đè lên nhau tại cục phát Wi-Fi.</li><li><strong>2. Tại sao 2.4 GHz chỉ nên đặt Kênh 1, 6 hoặc 11?</strong> Dải tần 2.4 GHz chỉ có 3 kênh hoàn toàn không dẫm sóng vào nhau là <code>1, 6, 11</code>. Nếu bạn đặt kênh 3, bạn sẽ bị cả người dùng kênh 1 lẫn kênh 6 đè nhiễu! Ở phòng trọ đông đúc hoặc công ty, hãy ưu tiên chuyển sang băng tần <strong>5 GHz / 6 GHz</strong> vì có rất nhiều kênh sạch và tốc độ cao gấp nhiều lần.</li><li><strong>3. WPA2/WPA3-Enterprise (802.1X + RADIUS):</strong> Tại trường đại học (như VNU/UET) hay tập đoàn, thay vì 1,000 người dùng chung 1 mật khẩu Wi-Fi lộ ra ngoài là ai cũng vào được, mỗi người đăng nhập bằng tài khoản cá nhân kiểm tra qua máy chủ <strong>RADIUS</strong>.</li></ul>',
            keyTakeaway: 'Trên Wi-Fi 2.4 GHz luôn dùng bộ kênh 1, 6, 11; khi triển khai mạng trường học/công ty dùng WPA3-Enterprise (802.1X + RADIUS).'
          },
          {
            id: 'sec-2',
            heading: '2. So sánh OSPF (Nội bộ) và BGP-4 (Xương sống toàn cầu Internet)',
            sourceQuote: {
              citation: 'UC Berkeley CS168 — Interdomain Routing & BGP',
              original: '"While intradomain protocols like OSPF optimize purely for shortest technical paths inside one organization, BGP exchanges reachability across independent Autonomous Systems guided by business and routing policies."',
              translation: 'Trong khi các giao thức nội miền như OSPF tối ưu thuần túy đường đi ngắn nhất bên trong một tổ chức, BGP trao đổi thông tin kết nối giữa các Hệ tự trị độc lập (AS) dựa theo chính sách kinh doanh và đường đi qua các mạng (AS-PATH).'
            },
            html: '<p><strong>Đừng nhầm OSPF và BGP:</strong> Cả hai đều là giao thức định tuyến động, nhưng chạy ở hai tầm hoàn toàn khác nhau. <strong>OSPF</strong> là đường giao thông bên trong một công ty/trường đại học (cùng chủ quản, chỉ quan tâm đường nào nhanh/rẻ nhất). Còn <strong>BGP-4 (RFC 4271, chạy trên TCP Port 179)</strong> là giao thức ngoại giao kết nối hàng chục nghìn nhà mạng và gã khổng lồ công nghệ toàn cầu (Viettel, FPT, VNPT, Google, Cloudflare — mỗi bên là một Hệ tự trị có mã số <strong>AS Number</strong> riêng). BGP quan tâm <em>chính sách</em> ("Tôi không cho mạng đối thủ đi ké băng thông của tôi về nước khác!") hơn là chỉ đếm vài mét cáp ngắn nhất.</p>',
            keyTakeaway: 'Trong nhà dùng OSPF (nhanh, tìm đường ngắn nhất); ngoài đường nối giữa các nhà mạng dùng BGP (dựa theo chính sách AS-PATH).'
          }
        ],
        cliPreview: [
          { cmd: 'R1(config)# crypto isakmp policy 10', desc: '[IPsec] Thiết lập chính sách bắt tay bảo mật IKE' },
          { cmd: 'R1(config-if)# crypto map VPN_SITE2SITE', desc: '[IPsec] Áp đường hầm mã hóa ra cổng WAN kết nối chi nhánh' },
          { cmd: 'R1(config)# router bgp 65001', desc: '[BGP] Khai báo phiên BGP cho Hệ tự trị AS 65001 nối nhà mạng' }
        ],
        commonMistakes: [
          'Cấu hình nhiều cục phát Wi-Fi 2.4GHz cạnh nhau dùng kênh 2, 3, 4 gây tự nhiễu sóng lẫn nhau.',
          'Đặt Web Server công khai ngay trong mạng LAN nội bộ (Inside) thay vì đưa ra vùng đệm DMZ.',
          'Nhầm lẫn vai trò giữa OSPF (trong cùng 1 tổ chức) và BGP (nối giữa các nhà mạng/AS trên Internet).'
        ],
        linkedLabIds: ['lab-10', 'lab-12'],
        quiz: [
          {
            question: 'Với mạng Wi-Fi băng tần 2.4 GHz, tại sao kỹ sư thường chỉ chọn cấu hình 3 kênh số 1, 6 và 11 cho các Access Point đặt gần nhau?',
            options: [
              'Vì các kênh khác bị khóa ở Việt Nam',
              'Vì chỉ có bộ 3 kênh 1, 6, 11 là không bị chồng lấn dải tần số lên nhau (giảm nhiễu xuyên kênh tối đa)',
              'Vì Wi-Fi 2.4GHz chỉ có tổng cộng 3 kênh',
              'Để tăng gấp 3 công suất phát điện'
            ],
            correctIndex: 1,
            explanation: 'Mỗi kênh Wi-Fi rộng ~22 MHz trong khi khoảng cách giữa các số kênh chỉ 5 MHz; do đó chỉ cặp 1–6–11 cách nhau 5 bước (25 MHz) mới không dẫm sóng vào nhau.'
          },
          {
            question: 'Trong thiết kế tường lửa Stateful Firewall chia 3 vùng (Inside, DMZ, Outside), kết nối nào sau đây BẮT BUỘC PHẢI BỊ CHẶN để bảo vệ công ty nếu Web Server công khai bị hacker chiếm quyền?',
            options: [
              'Inside -> Outside',
              'Outside -> DMZ (Web Port 443)',
              'DMZ tự mở kết nối ngược vào mạng nội bộ Inside',
              'Inside -> DMZ'
            ],
            correctIndex: 2,
            explanation: 'Mục tiêu sống còn của vùng đệm DMZ là cô lập các máy chủ công khai: ngay cả khi Web ở DMZ bị hack, nó không thể mở kết nối chui ngược vào mạng nhân viên Inside.'
          }
        ]
      },
      {
        id: 'p4-l3',
        phaseId: 'phase-4',
        order: 15,
        title: 'Lợi thế Sinh viên CN8: Socket, Linux Network Stack, Python NetDevOps & Cloud AWS VPC',
        subtitle: 'Cách kết hợp lập trình Python/C/Linux từ ngành Khoa học máy tính CN8 để tự động hóa hàng trăm Switch và làm chủ hạ tầng Cloud VPC',
        estimatedMinutes: 30,
        uetLink: 'Nối thẳng UET.COM1050 (Python), UET.IS2100 (OS), UET.CE2020 (Systems) sang Cloud VPC',
        objectives: [
          'Hiểu dòng code Socket (socket → bind → listen → accept / connect) trong môn Hệ điều hành/Lập trình hệ thống thực chất gọi gì xuống card mạng.',
          'Thành thạo 4 lệnh Linux quản trị mạng hiện đại (ip a, ip r, ss -tulnp, tcpdump) thay cho các lệnh cũ.',
          'Thấy rõ cách 20 dòng Python Netmiko tự cấu hình hàng loạt Switch cùng lúc, và ánh xạ kiến thức mạng vật lý sang AWS Cloud VPC 1-1.'
        ],
        academicSources: [
          { label: 'Beej\'s Guide to Network Programming (CC0 Free Book)', url: 'https://beej.us/guide/bgnet/' },
          { label: 'Linux Kernel iproute2 Manual (ip & ss commands)', url: 'https://man7.org/linux/man-pages/man8/ip.8.html' },
          { label: 'AWS Virtual Private Cloud (VPC) Architecture Guide', url: 'https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html' }
        ],
        quickTerms: [
          { term: 'POSIX Socket', short: 'Giao diện "ổ cắm lập trình" trong nhân Linux/Windows cho phép code Python, C++, Go mở cổng kết nối TCP/UDP gửi nhận byte qua card mạng.' },
          { term: 'NetDevOps', short: 'Xu hướng kỹ sư mạng biết viết code Python / Ansible / RESTCONF API để tự động hóa cấu hình và sao lưu hàng trăm Switch chỉ bằng 1 cú chạy script.' },
          { term: 'Cloud VPC', short: 'Mạng LAN/Data Center ảo trên Cloud (AWS, Google Cloud, Azure). Toàn bộ Subnet, Route Table, NAT Gateway đều hoạt động giống hệt mạng vật lý bạn vừa học!' },
          { term: 'Security Group vs NACL', short: 'Trên AWS: Security Group bảo vệ từng máy ảo kiểu Stateful (nhớ kết nối trả về); còn Network ACL (NACL) bảo vệ cả Subnet kiểu Stateless (giống hệt Cisco ACL).' }
        ],
        analogy: {
          title: 'Ví dụ đời thường: Kỹ sư gõ tay 200 lần vs Lập trình viên viết Robot điều khiển mạng (NetDevOps)',
          text: 'Nếu công ty có 200 chiếc Switch và sếp yêu cầu đổi mật khẩu quản trị hoặc thêm 1 VLAN mới cho tất cả, kỹ sư mạng truyền thống phải kết nối SSH gõ tay lặp đi lặp lại 200 lần (cực dễ gõ nhầm làm sập mạng!). Sinh viên <strong>CN8 Khoa học máy tính UET</strong> có nền tảng Python (<code>UET.COM1050</code>) và Linux/Hệ thống (<code>UET.IS2100 / UET.CE2020</code>) chỉ mất 10 phút viết 20 dòng code Python <code>Netmiko</code>: robot tự đăng nhập 200 Switch, đẩy đúng cấu hình mới, kiểm tra lại rồi tự lưu backup cấu hình về GitHub trong 30 giây!'
        },
        walkthrough: {
          title: '4 bước từ dòng code Python/C chạy xuống dây cáp mạng & lên hạ tầng Cloud',
          steps: [
            { label: 'Bước 1', title: 'Ứng dụng mở ổ cắm Socket (Beej\'s Guide)', detail: 'Khi bạn viết server bằng Python hay C, hàm socket() xin hệ điều hành cấp 1 cửa sổ giao tiếp. Trên máy chủ: bind() gắn IP:Port (vd 0.0.0.0:8080) và listen() mở hàng đợi chờ khách; trên máy khách: connect() ra lệnh cho Kernel phát gói TCP SYN bắt tay 3 bước!', highlight: 'Code App (send/recv) -> Nhân Linux (TCP/IP Stack) -> Driver NIC -> Dây cáp' },
            { label: 'Bước 2', title: 'Soi kết nối đang sống ngay trên máy Linux', detail: 'Mở terminal Linux gõ "ip -br addr" xem IP, "ip route" xem bảng định tuyến, "ss -tulnp" xem chương trình nào đang chiếm cổng nào, và "tcpdump" để bắt sống từng gói tin chạy ngang card mạng!', highlight: 'Dùng ip / ss / mtr / tcpdump thay thế ifconfig / netstat đời cũ' },
            { label: 'Bước 3', title: 'Tự động hóa mạng bằng Python Netmiko & RESTCONF API', detail: 'Thay vì gõ CLI thủ công, dùng thư viện Python Netmiko đăng nhập SSH tự động qua danh sách IP thiết bị, hoặc với thiết bị đời mới dùng RESTCONF gửi nhận thẳng dữ liệu JSON (chuẩn YANG) gọn sạch như gọi API web!', highlight: 'Infrastructure as Code: Cấu hình mạng quản lý bằng Git & Python' },
            { label: 'Bước 4', title: 'Ánh xạ toàn bộ kiến thức sang AWS Cloud VPC trong 1 phút', detail: 'Lên Cloud không hề phải học lại từ đầu: Dải mạng công ty -> VPC; Phòng ban -> Public/Private Subnet; Edge Router ra Internet -> Internet Gateway (IGW); Edge Router PAT -> NAT Gateway; Show ip route -> VPC Route Table!', highlight: 'Học chắc Network Physics -> Làm chủ Cloud Networking cực nhanh!' }
          ]
        },
        diagram: {
          width: 740,
          height: 215,
          caption: 'Từ máy điều khiển Linux/Python (Control Host), kỹ sư CN8 quản lý đồng loạt Switch doanh nghiệp lẫn hạ tầng mạng Cloud AWS VPC.',
          nodes: [
            { id: 'ctrl', type: 'pc', label: 'Linux Control Host', sub: 'Python Netmiko / Ansible / ss', x: 105, y: 108 },
            { id: 'sw', type: 'switch', label: 'Dàn Switch Cisco', sub: 'SSH CLI & RESTCONF JSON', x: 375, y: 55 },
            { id: 'vpc', type: 'cloud', label: 'Cloud AWS VPC', sub: 'Public/Private Subnet + IGW', x: 375, y: 165 },
            { id: 'git', type: 'server', label: 'Git Config Repo', sub: 'Sao lưu & Quản lý phiên bản', x: 630, y: 108 }
          ],
          links: [
            { from: 'ctrl', to: 'sw', label: 'Python Netmiko' },
            { from: 'ctrl', to: 'vpc', label: 'Terraform / API' },
            { from: 'sw', to: 'git', label: 'Auto Backup', style: 'dashed' }
          ]
        },
        packetHeader: {
          title: 'Vòng đời một Socket TCP trong Nhân Linux (Beej\'s Guide — Kết nối môn UET.CE2020)',
          subtitle: 'Bất cứ khi nào bạn gọi API web hay viết server chat trên lớp, hệ điều hành đều chạy đúng 4 bước này:',
          fields: [
            { name: '1. socket()', size: 'Khởi tạo', tone: 'blue', desc: 'Xin nhân hệ điều hành tạo một Socket cho IPv4 (AF_INET) + TCP (SOCK_STREAM).' },
            { name: '2. bind() & listen()', size: 'Phía Server', tone: 'indigo', desc: 'Chiếm giữ cổng (vd :8080) và lắng nghe kết nối (hiện trạng thái LISTEN trong ss -tulnp).' },
            { name: '3. connect() ↔ accept()', size: 'Bắt tay 3 bước', tone: 'emerald', desc: 'Client gọi connect() làm Kernel phát gói SYN; kết thúc bắt tay thì Server accept() nhận phiên mới.' },
            { name: '4. send() / recv() / close()', size: 'Truyền & Đóng', tone: 'amber', desc: 'Trao đổi luồng byte qua mạng; gọi close() để phát cờ FIN kết thúc kết nối sạch sẽ.' }
          ]
        },
        sections: [
          {
            id: 'sec-1',
            heading: '1. Đoạn code Python NetDevOps thực tế (dùng kiến thức Python năm nhất UET.COM1050)',
            sourceQuote: {
              citation: 'Beej\'s Guide to Network Programming & Linux iproute2 Manual',
              original: '"Every TCP socket is a kernel-managed file descriptor inspected live via iproute2 (ip, ss) and tcpdump, while modern network automation replaces manual SSH typing with reproducible scripts and APIs."',
              translation: 'Mỗi Socket TCP là một file descriptor do nhân hệ điều hành quản lý có thể kiểm tra trực tiếp bằng lệnh ip/ss và tcpdump, còn tự động hóa mạng hiện đại thay thế việc gõ tay lặp lại bằng script và API có thể kiểm chứng.'
            },
            html: '<p>Dưới đây là một script Python thực tế mà kỹ sư mạng hiện đại dùng để cấu hình VLAN mới và tự động sao lưu toàn bộ cấu hình của hàng loạt Switch Cisco chỉ trong một lần bấm chạy:</p><pre style="background:#0b1120;color:#e2e8f0;padding:14px;border-radius:10px;overflow-x:auto;font-size:12.8px;"><code>from netmiko import ConnectHandler\n\nfor host in ["192.168.99.11", "192.168.99.12"]:\n    dev = {"device_type": "cisco_ios", "host": host, "username": "admin", "password": "UetPassword!"}\n    with ConnectHandler(**dev) as ssh:\n        ssh.send_config_set(["vlan 50", "name NETDEVOPS"])\n        running = ssh.send_command("show running-config")\n        with open(f"backup_{host}.cfg", "w") as f:\n            f.write(running)</code></pre><p>Hơn nữa, trên các dòng Switch/Router thế hệ mới (Cisco IOS XE, Arista EOS), bạn còn có thể gọi thẳng HTTP API (<strong>RESTCONF / NETCONF</strong>) trả về dữ liệu <strong>JSON</strong> sạch sẽ theo khuôn mẫu <strong>YANG</strong> y như làm Backend Web vậy!</p>',
            keyTakeaway: 'Biết lập trình Python + Linux từ ngành CN8 chính là vũ khí giúp bạn vượt xa kỹ sư mạng chỉ biết bấm CLI thủ công.'
          },
          {
            id: 'sec-2',
            heading: '2. Bảng chuyển đổi 1-1: Kiến thức Mạng Vật lý → Cloud AWS VPC',
            sourceQuote: {
              citation: 'AWS Virtual Private Cloud (VPC) Architecture Reference',
              original: '"An Amazon VPC routes Public Subnets to an Internet Gateway, Private Subnets through a NAT Gateway, and pairs stateful Security Groups with stateless Network ACLs."',
              translation: 'Một AWS VPC định tuyến Public Subnet ra Internet Gateway, Private Subnet đi qua NAT Gateway, và kết hợp Security Group (Stateful) với Network ACL (Stateless).'
            },
            html: '<p>Rất nhiều bạn sinh viên cứ nghĩ học Cloud (AWS/GCP) phải học mạng lại từ đầu — hoàn toàn không phải! Hãy nhìn bảng đối chiếu này:</p><div class="data-table-wrap"><table class="data-table"><thead><tr><th>Bạn đã học ở Module 1–4</th><th>Tên gọi mới trên Cloud AWS VPC</th></tr></thead><tbody><tr><td>Dải mạng LAN công ty (<code>10.0.0.0/16</code>)</td><td><strong>VPC (Virtual Private Cloud)</strong></td></tr><tr><td>Chia mạng con cho từng khu (VLAN/Subnet)</td><td><strong>Public Subnet / Private Subnet</strong></td></tr><tr><td>Router nối thẳng ra dây Internet ISP</td><td><strong>Internet Gateway (IGW)</strong></td></tr><tr><td>Edge Router chạy PAT (NAT Overload)</td><td><strong>NAT Gateway</strong> (để máy Private tải bản vá ra ngoài)</td></tr><tr><td>Bảng định tuyến (<code>show ip route</code>)</td><td><strong>VPC Route Table</strong></td></tr><tr><td>Stateful Firewall vs Cisco Stateless ACL</td><td><strong>Security Group (Stateful)</strong> vs <strong>Network ACL (Stateless)</strong></td></tr></tbody></table></div>',
            keyTakeaway: 'Nếu hiểu chắc Subnetting, Routing, NAT và Firewall từ Module 1–4, bạn đã nắm 80% kiến trúc hạ tầng Cloud!'
          }
        ],
        cliPreview: [
          { cmd: 'ip -br addr && ip route', desc: '[Linux] Xem gọn IP các cổng mạng và bảng định tuyến' },
          { cmd: 'ss -tulnp', desc: '[Linux] Kiểm tra cổng TCP/UDP nào đang mở Listening và thuộc về phần mềm nào' },
          { cmd: 'mtr -n 8.8.8.8', desc: '[Linux] Theo dõi độ trễ & tỉ lệ rớt gói qua từng trạm Router theo thời gian thực' },
          { cmd: 'sudo tcpdump -nn -i eth0 port 80 or icmp', desc: '[Linux] Bắt trực tiếp gói tin chạy qua card mạng eth0 ngay trên terminal' }
        ],
        commonMistakes: [
          'Nhầm Security Group trên Cloud (Stateful — chỉ cần viết luật Allow, chiều về tự thông) với Network ACL (Stateless — phải mở rõ CẢ chiều vào lẫn chiều trả về như Cisco ACL).',
          'Vẫn cố dùng các lệnh cũ ifconfig/netstat trên Linux hiện đại thay vì ip/ss.'
        ],
        linkedLabIds: ['lab-02', 'lab-12'],
        quiz: [
          {
            question: 'Trên máy chủ Linux, khi muốn kiểm tra nhanh phần mềm/dịch vụ nào đang lắng nghe trên cổng mạng TCP/UDP nào (thay cho netstat cũ), bạn dùng lệnh hiện đại nào?',
            options: ['ip route', 'ss -tulnp', 'ping -c 4', 'vlan brief'],
            correctIndex: 1,
            explanation: 'Bộ công cụ iproute2 hiện đại dùng "ss" (Socket Statistics) với các cờ -tulnp để liệt kê các cổng TCP/UDP đang mở lắng nghe và tiến trình sở hữu.'
          },
          {
            question: 'Trên AWS Cloud VPC, nếu một máy chủ nằm trong Private Subnet cần tự tải bản cập nhật phần mềm từ Internet mà KHÔNG bị người ngoài Internet tự ý truy cập vào được, nó phải định tuyến đường 0.0.0.0/0 qua thành phần nào?',
            options: ['Internet Gateway trực tiếp không NAT', 'NAT Gateway đặt tại Public Subnet', 'Switch PortFast', 'Spanning Tree Root Bridge'],
            correctIndex: 1,
            explanation: 'NAT Gateway đóng vai trò tương tự PAT (NAT Overload) giúp các máy ở Private Subnet đi ra ngoài Internet ẩn danh một chiều an toàn.'
          }
        ]
      },
      {
        id: 'p4-l4',
        phaseId: 'phase-4',
        order: 16,
        title: 'Phương pháp Bắt bệnh & Sửa lỗi Mạng trong 60 giây + Lộ trình Nghề nghiệp & CCNA',
        subtitle: 'Cách dùng phương pháp Chia-để-trị khi mạng mất kết nối, đọc 4 dấu hiệu hỏng phần cứng, ôn thi chứng chỉ quốc tế CCNA miễn phí và hướng nghiên cứu UET CN8',
        estimatedMinutes: 25,
        uetLink: 'Hướng dẫn Thực tập UET.CS4022, Nghiên cứu UET.CS3138 & Khóa luận UET.CS4023',
        objectives: [
          'Nắm vững tư duy Chia-để-trị (Divide-and-Conquer) khi gặp sự cố mạng: kiểm tra ngay 1 phát để loại trừ một nửa nguyên nhân.',
          'Đọc hiểu ngay 4 trạng thái cổng (up/up, up/down, down/down, admin down) và các lỗi phần cứng kinh điển (CRC, Late Collisions).',
          'Có lộ trình rõ ràng để thi chứng chỉ Cisco CCNA 200-301 v1.1 miễn phí và chọn đề tài Khóa luận/Thực tập điểm cao cho sinh viên CN8.'
        ],
        academicSources: [
          { label: 'Cisco CCNA 200-301 v1.1 Official Exam Blueprint', url: 'https://www.cisco.com/site/us/en/learn/training-certifications/exams/ccna.html' },
          { label: 'Jeremy\'s IT Lab — Free Complete CCNA 200-301 Course & Anki', url: 'https://www.jeremysitlab.com/' },
          { label: 'UMass Kurose & Ross — Wireshark Packet Analysis Labs', url: 'https://gaia.cs.umass.edu/kurose_ross/wireshark.php' }
        ],
        quickTerms: [
          { term: 'Divide-and-Conquer', short: 'Chiến lược kiểm tra ngay ở điểm giữa (Ping tới Default Gateway): trượt -> tìm lỗi ở Tầng 1–2; thông -> tìm lỗi ở Tầng 3–7!' },
          { term: 'up / down (Line vs Protocol)', short: 'Cổng Router báo "up / down" nghĩa là dây đồng có điện (Tầng 1 OK) nhưng Tầng 2 bị lỗi đàm phán/đóng gói!' },
          { term: 'CRC Errors', short: 'Đếm số gói bị hỏng bit khi chạy trên dây cáp (hiện trong lệnh show interfaces): tăng cao báo hiệu dây bấm lỗi, nhiễu hoặc đầu quang bẩn!' },
          { term: 'Duplex Mismatch', short: 'Một đầu ép chạy Full-Duplex còn đầu kia chạy Half-Duplex -> sinh ra lỗi "Late Collisions" khiến mạng cực chậm và rớt gói!' }
        ],
        analogy: {
          title: 'Ví dụ đời thường: Bác sĩ khám bệnh không đoán mò — Chia đôi bản đồ kiểm tra!',
          text: 'Khi người dùng kêu <em>"Em không vào được web công ty!"</em>, người mới hay hoảng loạn rút dây cắm lại lung tung. Kỹ sư chuyên nghiệp chỉ làm đúng 1 thao tác đầu tiên để chẻ đôi vấn đề: <strong>Ping Default Gateway</strong>! Nếu Ping tới Gateway KHÔNG được -> 100% vấn đề nằm ở khúc gần (cắm nhầm VLAN, quên IP, đứt cáp, tắt cổng). Nếu Ping tới Gateway ĐƯỢC -> đoạn LAN nội bộ sạch bóng hoàn hảo, lập tức kiểm tra tiếp Routing, NAT, Firewall/ACL và DNS!'
        },
        walkthrough: {
          title: 'Quy trình 4 bước xử lý sự cố mạng bài bản trong 60 giây',
          steps: [
            { label: 'Bước 1', title: 'Kiểm tra trạng thái cổng vật lý & IP máy trạm (T1–T2)', detail: 'Chạy "ipconfig" trên PC xem có bị lỗi APIPA 169.254 hay sai Gateway không. Trên Switch/Router chạy "show ip interface brief" xem cổng đã lên trạng thái up/up chưa.', highlight: 'Nếu thấy "administratively down" -> Gõ "no shutdown"!' },
            { label: 'Bước 2', title: 'Ping Default Gateway (Điểm chia đôi L1–L2 vs L3+)', detail: 'Ping từ PC tới IP Gateway (vd 192.168.10.1). Nếu trượt -> kiểm tra lại dây cáp, cổng Access VLAN, Trunk, hoặc ARP. Nếu thông -> chuyển sang Bước 3!', highlight: 'Gateway OK -> L1 & L2 hoàn toàn khỏe mạnh!' },
            { label: 'Bước 3', title: 'Ping IP ngoài & chạy tracert (Kiểm tra Routing & NAT)', detail: 'Thử ping 8.8.8.8 (hoặc IP Server). Nếu không tới -> dùng tracert xem đứt ở chặng Router nào, kiểm tra show ip route (thiếu đường về?) và show ip nat translations.', highlight: 'Chú ý định tuyến 2 chiều đi & về' },
            { label: 'Bước 4', title: 'Kiểm tra tên miền DNS, ACL & lỗi phần cứng show interfaces', detail: 'Nếu ping 8.8.8.8 thông mà không mở được web -> kiểm tra DNS (nslookup) và ACL chặn Port 80/443. Nếu mạng chập chờn chậm rì -> gõ "show interfaces" soi CRC Errors & Late Collisions.', highlight: 'Sửa xong -> Test lại -> Chạy "copy run start"!' }
          ]
        },
        diagram: {
          width: 740,
          height: 205,
          caption: 'Quy trình Chia-để-trị 5 bước từ kiểm tra cổng vật lý -> Ping Gateway -> Ping IP/tracert -> Kiểm tra DNS/ACL -> Lưu cấu hình.',
          nodes: [
            { id: 's1', type: 'pc', label: '1. Cổng & IP', sub: 'show ip int br / ipconfig', x: 95, y: 105 },
            { id: 's2', type: 'switch', label: '2. Ping Gateway', sub: 'Loại trừ lỗi L1–L2', x: 255, y: 105 },
            { id: 's3', type: 'router', label: '3. Ping IP & tracert', sub: 'Kiểm tra Route & NAT', x: 425, y: 105 },
            { id: 's4', type: 'server', label: '4. DNS & ACL Port', sub: 'nslookup & show access-lists', x: 590, y: 105 },
            { id: 'ok', type: 'cloud', label: '5. Sửa & Lưu', sub: 'copy run start', x: 700, y: 105 }
          ],
          links: [
            { from: 's1', to: 's2', label: 'up / up' },
            { from: 's2', to: 's3', label: 'GW OK' },
            { from: 's3', to: 's4', label: 'IP OK' },
            { from: 's4', to: 'ok', label: 'L7 OK' }
          ]
        },
        packetHeader: {
          title: 'Cách đọc 4 dấu hiệu hỏng phần cứng/cáp trong lệnh "show interfaces g0/1"',
          subtitle: 'Khi người dùng kêu mạng lúc nhanh lúc đứt quãng, gõ lệnh "show interfaces" kiểm tra 4 bộ đếm sau:',
          fields: [
            { name: 'CRC Errors', size: 'Hỏng bit T1/T2', tone: 'amber', desc: 'Tăng liên tục -> Dây mạng bấm lỏng, dây bị dập, nhiễu điện hoặc đầu cáp quang bị bụi!' },
            { name: 'Late Collisions', size: 'Duplex Mismatch', tone: 'indigo', desc: '1 đầu ép Full-Duplex, đầu đối diện đang chạy Half-Duplex (hoặc kéo dây dài quá 100m)!' },
            { name: 'Runts', size: 'Dưới 64 Bytes', tone: 'blue', desc: 'Khung tin bị vỡ ngắn hơn chuẩn tối thiểu 64 byte do đụng độ tín hiệu.' },
            { name: 'Giants', size: 'Quá 1518 Bytes', tone: 'emerald', desc: 'Khung tin lớn hơn MTU chuẩn của đầu nhận (do bật nhầm Jumbo Frame không đồng bộ).' }
          ]
        },
        sections: [
          {
            id: 'sec-1',
            heading: '1. Bảng đọc vị nhanh trạng thái cổng "show ip interface brief"',
            sourceQuote: {
              citation: 'Cisco Enterprise Network Troubleshooting Methodology',
              original: '"Divide-and-conquer troubleshooting begins at an intermediate layer (commonly ping to the default gateway), immediately isolating faults to either lower physical/link layers or upper routing/application layers."',
              translation: 'Phương pháp Chia-để-trị bắt đầu kiểm tra ngay từ tầng giữa (ping tới Default Gateway), giúp lập tức khoanh vùng lỗi nằm ở tầng vật lý/liên kết bên dưới hay tầng định tuyến/ứng dụng bên trên.'
            },
            html: '<div class="data-table-wrap"><table class="data-table"><thead><tr><th>Kết quả <code>show ip interface brief</code></th><th>Tình trạng thật sự</th><th>Làm gì tiếp theo?</th></tr></thead><tbody><tr><td><code>administratively down / down</code></td><td>Cổng đang bị khóa tắt bằng phần mềm.</td><td>Vào <code>interface</code> gõ <code>no shutdown</code>.</td></tr><tr><td><code>down / down</code></td><td>Tầng 1 chưa có tín hiệu vật lý (chưa cắm dây, hỏng dây, đầu bên kia đang tắt).</td><td>Kiểm tra cắm lại dây, xem đầu bên kia đã bật cổng chưa.</td></tr><tr><td><code>up / down</code></td><td>Dây có điện (Tầng 1 OK) nhưng Tầng 2 không bắt tay được (lệch tốc độ/Duplex hoặc chuẩn đóng gói).</td><td>Kiểm tra lại <code>speed auto / duplex auto</code> ở cả 2 đầu.</td></tr><tr><td><code>up / up</code></td><td>Vật lý và Liên kết đã sạch sẽ!</td><td>Kiểm tra IP, Mask, VLAN, Route hoặc ACL.</td></tr></tbody></table></div>',
            keyTakeaway: 'Thuộc bảng 4 trạng thái (Status / Protocol) giúp bạn chẩn đoán đúng bệnh chỉ trong 5 giây.'
          },
          {
            id: 'sec-2',
            heading: '2. Lộ trình thi CCNA 200-301 v1.1 & Gợi ý đề tài NCKH / Khóa luận cho sinh viên CN8',
            sourceQuote: {
              citation: 'Cisco CCNA 200-301 v1.1 Exam Domains Breakdown',
              original: '"CCNA 200-301 v1.1 covers: Network Fundamentals (20%), Network Access (20%), IP Connectivity (25%), IP Services (10%), Security Fundamentals (15%), and Automation & Programmability (10%)."',
              translation: 'Cấu trúc đề thi CCNA 200-301 v1.1 gồm 6 phần: Kiến thức nền tảng (20%), Truy cập mạng VLAN/STP/Wi-Fi (20%), Định tuyến IP/OSPF (25%), Dịch vụ DHCP/NAT/NTP (10%), Bảo mật ACL/PortSec/VPN (15%) và Tự động hóa REST/Ansible/AI (10%).'
            },
            html: '<p><strong>Chúc mừng bạn đã đi tới bài học lý thuyết cuối cùng!</strong> Toàn bộ 16 bài học + 13 bài Lab Cisco Packet Tracer trong ứng dụng này bao phủ trọn vẹn 6 mảng kiến thức của chứng chỉ quốc tế <strong>Cisco CCNA 200-301 v1.1</strong>.</p><ul><li><strong>Mục tiêu năm 2–3 (HK5–HK6):</strong> Làm hết 13 bài Lab Packet Tracer trong app, sau đó luyện thêm bộ flashcard Anki và video chữa đề miễn phí của <strong>Jeremy\'s IT Lab</strong> là bạn hoàn toàn tự tin thi lấy bằng CCNA để đi thực tập vị trí Junior Network / Cloud / NOC Engineer!</li><li><strong>Mục tiêu Nghiên cứu &amp; Khóa luận tốt nghiệp CN8 UET (UET.CS3138 &amp; UET.CS4023):</strong> Kết hợp kiến thức Mạng với Khoa học Máy tính bằng các đề tài đang cực "hot" hiện nay: <em>Phát hiện tấn công DDoS bằng eBPF + Học máy (Machine Learning)</em>, <em>Định tuyến thông minh trên mạng SDN bằng Học tăng cường (UET.AI3058)</em>, hoặc <em>Tự động hóa vận hành hạ tầng mạng doanh nghiệp với Python, Ansible &amp; Cloud Kubernetes</em>.</li></ul>',
            keyTakeaway: 'Hãy qua tab "4. Quiz & Ghi chú" để hoàn thành bài học này, rồi chinh phục nốt Lab 12 Capstone tổng hợp toàn bộ khóa học!'
          }
        ],
        cliPreview: [
          { cmd: 'Router# show ip interface brief', desc: 'Bước 1: Xem nhanh trạng thái up/up và IP của mọi cổng' },
          { cmd: 'Switch# show interfaces g0/1', desc: 'Bước 2: Kiểm tra CRC errors, Late collisions nếu mạng bị chập chờn' },
          { cmd: 'Switch# show logging', desc: 'Bước 3: Đọc thông báo lỗi lịch sử (Native VLAN mismatch, cổng sập do Port Security...)' }
        ],
        commonMistakes: [
          'Nhìn thấy "up / down" nhưng không kiểm tra cài đặt speed/duplex hoặc dây nối hai đầu mà lại đi sửa OSPF.',
          'Ép cứng 100/Full ở đầu này nhưng đầu kia để Auto-Negotiation -> gây ra hàng loạt Late Collisions làm chậm mạng.'
        ],
        linkedLabIds: ['lab-12'],
        quiz: [
          {
            question: 'Khi chạy "show interfaces fa0/1" thấy bộ đếm "Late Collisions" tăng liên tục và người dùng than mạng cực chậm chập chờn, nguyên nhân phổ biến nhất là gì?',
            options: [
              'Sai mật khẩu enable',
              'Duplex Mismatch (một đầu đặt Full-Duplex, đầu đối diện đang chạy Half-Duplex)',
              'Quên cấu hình DNS',
              'Thiếu Default Route'
            ],
            correctIndex: 1,
            explanation: 'Một đầu chạy Full-Duplex và đầu kia chạy Half-Duplex gây xung đột thời điểm truyền tin dẫn tới lỗi Late Collisions.'
          },
          {
            question: 'Bạn thực hiện chiến lược Chia-để-trị: PC Ping được Default Gateway, Ping được IP máy chủ 10.0.99.50, nhưng mở trình duyệt gõ tên miền máy chủ lại báo lỗi không tải được. Vấn đề nằm ở đâu?',
            options: [
              'Hỏng dây cáp Tầng 1',
              'Gán sai VLAN Tầng 2',
              'Lỗi phân giải tên miền DNS hoặc Firewall/ACL đang chặn Port Web (80/443)',
              'Thiếu đường Static Route'
            ],
            correctIndex: 2,
            explanation: 'Ping Gateway và IP đích đều thông chứng tỏ L1, L2 và L3 đã thông hoàn toàn; lỗi nằm ở DNS hoặc chặn Port tầng trên.'
          }
        ]
      }
    ]
  };
})();
