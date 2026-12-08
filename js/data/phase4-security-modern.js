(function () {
  'use strict';
  window.NetEng = window.NetEng || {};

  window.NetEng.Phase4 = {
    id: 'phase-4',
    order: 4,
    title: 'Phase 4: Bảo Mật Hạ Tầng, Wi-Fi/BGP, NetDevOps (CN8 Advantage) & Sự Nghiệp',
    uetTag: 'Beej Socket, Linux iproute2, Python NetDevOps, AWS VPC & CCNA v1.1 | HK5–HK8 UET',
    description: 'Hoàn thiện năng lực kỹ sư mạng toàn diện: lọc gói ACL + phòng thủ L2, Stateful Firewall/IPsec/Wi-Fi/BGP, kết nối trực tiếp lập trình Socket/Linux/Python của sinh viên CN8 với tự động hóa mạng & Cloud VPC, và quy trình chẩn đoán sự cố.',
    lessons: [
      {
        id: 'p4-l1',
        phaseId: 'phase-4',
        order: 13,
        title: 'Lọc Gói tin Stateless ACLs & Bộ Ba Phòng Thủ Tầng 2 (Port Security, DHCP Snooping, DAI)',
        subtitle: 'Cơ chế khớp tuần tự First-Match của ACL, phép toán Wildcard Mask và lá chắn chống MAC Flooding, Rogue DHCP & ARP Spoofing',
        estimatedMinutes: 28,
        uetLink: 'Nền tảng thực chiến cho môn Tự chọn UET.CN3124 (An toàn và an ninh mạng)',
        objectives: [
          'Hiểu cơ chế xử lý tuần tự từ trên xuống (Top-Down First-Match) và dòng ngầm định implicit deny any cuối mọi ACL.',
          'Tính nhanh Wildcard Mask cho mọi mạng/dải IP đặc biệt và đặt đúng vị trí Standard vs Extended ACL.',
          'Nắm rõ 3 kiểu tấn công tầng 2 kinh điển (MAC Flooding, Rogue DHCP, ARP Spoofing) và cách bật Port Security + DHCP Snooping + DAI.'
        ],
        academicSources: [
          { label: 'Loyola IntroNetworks — Ch. 21 Network Security & Firewalls', url: 'https://intronetworks.cs.luc.edu/current2/html/security.html' },
          { label: 'Cisco NetAcad — Access Control Lists & Switch Security', url: 'https://www.netacad.com/catalogs/learn/networking' },
          { label: 'Jeremy\'s IT Lab — ACLs & Layer 2 Security Deep Dive', url: 'https://www.jeremysitlab.com/' }
        ],
        analogy: {
          title: 'Ví dụ đời thường: Anh bảo vệ đọc tờ giấy từ trên xuống dưới (ACL) & Khóa vân tay từng ổ cắm (Port Security)',
          text: 'ACL là tờ danh sách luật gắn lên cổng Router (chiều IN hoặc OUT). Router đọc từng dòng từ trên xuống dưới: gặp dòng nào khớp là làm ngay và DỪNG đọc tiếp! Dưới đáy tờ giấy luôn có một dòng mực tàng hình: "CẤM TẤT CẢ NHỮNG GÌ CHƯA NHẮC TÊN" (<code>implicit deny any</code>). Còn <strong>Port Security</strong> giống như ổ cắm điện thông minh: chỉ nhận đúng vân tay (MAC) máy nhân viên công ty, ai rút dây cắm Laptop lạ vào là tự sập nguồn ổ cắm đó!'
        },
        diagram: {
          width: 740,
          height: 210,
          caption: 'Phòng thủ đa lớp: SW1 khóa Port Security + DHCP Snooping/DAI ở L2; Router R1 lọc Extended ACL ngay cửa ngõ g0/0.30 IN.',
          nodes: [
            { id: 'guest', type: 'pc', label: 'VLAN 30 Khách', sub: '192.168.30.10', x: 95, y: 60 },
            { id: 'tech', type: 'pc', label: 'VLAN 20 Kỹ thuật', sub: '192.168.20.10', x: 95, y: 160 },
            { id: 'sw1', type: 'switch', label: 'SW1 (Khiên L2)', sub: 'PortSec + DHCP Snoop', x: 300, y: 110 },
            { id: 'r1', type: 'router', label: 'R1 (Extended ACL)', sub: 'Gắn tại g0/0.30 IN', x: 500, y: 110 },
            { id: 'srv', type: 'server', label: 'Server Tài chính', sub: '10.0.99.50 (:80 / :22)', x: 660, y: 110 }
          ],
          links: [
            { from: 'guest', to: 'sw1', label: 'Cấm SSH :22' },
            { from: 'tech', to: 'sw1', label: 'Sticky MAC' },
            { from: 'sw1', to: 'r1', label: 'Trunk', style: 'trunk' },
            { from: 'r1', to: 'srv', label: 'Chỉ cho HTTP :80' }
          ]
        },
        packetHeader: {
          title: 'Các Trường Trong Gói Tin Mà Extended ACL Kiểm Tra & Chuỗi Phòng Thủ Tầng 2',
          subtitle: 'Mỗi cổng Router chỉ được áp tối đa 1 ACL chiều IN và 1 ACL chiều OUT trên mỗi giao thức (IPv4/IPv6).',
          fields: [
            { name: 'Action + Protocol', size: 'permit / deny', tone: 'blue', desc: 'Lọc theo Giao thức: ip (tất cả), tcp, udp, icmp.' },
            { name: 'Source IP + Wildcard', size: '32-bit + Mask', tone: 'indigo', desc: 'Bit 0 = phải khớp chính xác; Bit 1 = bỏ qua (0.0.0.255 = cả /24; host = 0.0.0.0).' },
            { name: 'Dest IP + Wildcard', size: '32-bit + Mask', tone: 'emerald', desc: 'Địa chỉ đích (any = 0.0.0.0 255.255.255.255).' },
            { name: 'Port Operator', size: 'eq / gt / lt', tone: 'amber', desc: 'eq 80 (HTTP), eq 443 (HTTPS), eq 22 (SSH), eq 53 (DNS)...' },
            { name: 'Implicit Deny Any', size: 'Cuối mọi ACL', tone: 'neutral', desc: 'Mặc định chặn hết nếu không viết "permit ip any any" ở dòng cuối!' }
          ]
        },
        sections: [
          {
            id: 'sec-1',
            heading: '1. Nguyên tắc viết & Vị trí đặt Standard ACL vs Extended ACL',
            sourceQuote: {
              citation: 'Cisco Enterprise Security Design — ACL Placement & Evaluation Rules',
              original: '"Access Control Lists are evaluated sequentially from top to bottom on a first-match basis, terminating with an implicit deny any. Place Extended ACLs closest to the source and Standard ACLs closest to the destination."',
              translation: 'ACL được kiểm tra tuần tự từ trên xuống dưới theo nguyên tắc khớp dòng đầu tiên là dừng, và kết thúc bằng một lệnh từ chối tất cả ngầm định. Hãy đặt Extended ACL gần nguồn nhất có thể và Standard ACL gần đích nhất có thể.'
            },
            html: '<p><strong>Vì sao Extended đặt gần nguồn còn Standard đặt gần đích?</strong> Standard ACL (số <code>1–99</code>) chỉ lọc theo <em>IP Nguồn</em> (không biết đích hay Port). Nếu đặt Standard ACL ở cổng gần nguồn để cấm PC A tới Server Tài chính, PC A sẽ bị chặn luôn đường đi Google hay Máy in! Còn Extended ACL (số <code>100–199</code> hoặc <code>Named</code>) ghi rõ Nguồn + Đích + Port, đặt ngay cửa ngõ vào gần nguồn giúp chặn gói rác ngay từ đầu, không tốn băng thông mạng công ty. Luôn đặt dòng cụ thể nhất (vd <code>permit tcp ... eq 80</code>) lên TRÊN dòng tổng quát (<code>deny ip ...</code>)!</p>',
            keyTakeaway: 'Quy tắc nhớ nhanh: Standard -> Gần ĐÍCH; Extended -> Gần NGUỒN. Luôn kiểm tra dòng cuối có permit ip any any (trừ khi muốn whitelist tuyệt đối).'
          },
          {
            id: 'sec-2',
            heading: '2. Bộ ba phòng thủ Switch Layer 2 chống nghe lén & giả mạo trong mạng LAN',
            sourceQuote: {
              citation: 'Cisco Catalyst Layer 2 Security Best Practices',
              original: '"Port Security mitigates MAC flooding attacks by limiting MAC addresses per port. DHCP Snooping prevents rogue DHCP servers and builds the binding database required by Dynamic ARP Inspection (DAI) to stop ARP poisoning."',
              translation: 'Port Security ngăn chặn tấn công làm tràn bảng MAC bằng cách giới hạn số MAC trên mỗi cổng. DHCP Snooping chặn máy chủ DHCP giả mạo và xây dựng bảng liên kết (Binding Table) làm cơ sở cho Dynamic ARP Inspection (DAI) tiêu diệt tấn công giả mạo ARP.'
            },
            html: '<ul><li><strong>1. Port Security:</strong> Trên cổng Access, đặt <code>maximum 1</code> và <code>mac-address sticky</code> -> chặn hacker cắm tool xả 10,000 địa chỉ MAC giả làm tràn CAM Table (khi tràn CAM Table, Switch biến thành Hub phát tán mọi gói tin cho hacker nghe lén!).</li><li><strong>2. DHCP Snooping:</strong> Chỉ đánh dấu cổng uplink nối về DHCP Server thật là <code>ip dhcp snooping trust</code>; mọi cổng cắm PC đều là <code>untrusted</code> (cấm tự ý phát bản tin DHCP Offer giả mạo làm Gateway!).</li><li><strong>3. Dynamic ARP Inspection (DAI):</strong> Đối chiếu từng gói ARP Reply đi vào cổng untrusted với bảng <code>IP ↔ MAC ↔ VLAN ↔ Port</code> mà DHCP Snooping đã thu thập; gói ARP nào nói dối IP lập tức bị hủy bỏ!</li></ul>',
            keyTakeaway: 'DHCP Snooping không chỉ chống DHCP giả mạo mà còn là nền móng bắt buộc để chạy Dynamic ARP Inspection (DAI) chống nghe lén LAN.'
          }
        ],
        cliPreview: [
          { cmd: 'R1(config)# ip access-list extended GUEST_FILTER', desc: 'Tạo Extended Named ACL (dễ chèn/sửa dòng)' },
          { cmd: 'R1(config-ext-nacl)# permit tcp 192.168.30.0 0.0.0.255 host 10.0.99.50 eq 80', desc: 'Cho phép VLAN 30 mở Web Port 80' },
          { cmd: 'R1(config-ext-nacl)# deny ip 192.168.30.0 0.0.0.255 10.0.99.0 0.0.0.255', desc: 'Chặn mọi truy cập khác (Ping/SSH) vào vùng Server' },
          { cmd: 'R1(config-ext-nacl)# permit ip any any', desc: 'Cho phép ra Internet bình thường' },
          { cmd: 'R1(config-subif)# ip access-group GUEST_FILTER in', desc: 'Gắn ACL vào chiều IN của cổng Gateway VLAN 30' },
          { cmd: 'SW1(config-if)# switchport port-security maximum 1', desc: '[Port Security] Tối đa 1 MAC' },
          { cmd: 'SW1(config-if)# switchport port-security mac-address sticky', desc: '[Port Security] Khóa dính MAC đầu tiên' },
          { cmd: 'SW1(config)# ip dhcp snooping', desc: '[DHCP Snooping] Bật bảo vệ chống DHCP giả mạo' }
        ],
        commonMistakes: [
          'Viết dòng deny chung chung nằm TRÊN dòng permit cụ thể -> dòng permit bên dưới không bao giờ được chạm tới!',
          'Quên lệnh permit ip any any ở cuối danh sách chặn (blacklist) khiến toàn bộ mạng mất kết nối.',
          'Quên đánh dấu ip dhcp snooping trust ở cổng Trunk nối về Router/DHCP Server thật khiến không một PC nào xin được IP!'
        ],
        linkedLabIds: ['lab-10'],
        quiz: [
          {
            question: 'Một kẻ tấn công cắm vào mạng LAN và liên tục gửi hàng nghìn khung Ethernet với địa chỉ MAC nguồn ngẫu nhiên (MAC Flooding). Mục đích tấn công là làm đầy bộ nhớ nào của Switch để ép Switch hoạt động như Hub (Flood mọi lưu lượng ra cổng của kẻ tấn công)?',
            options: ['Bảng định tuyến (RIB)', 'Bảng CAM (MAC Address Table)', 'Bộ đệm DNS Cache', 'NVRAM'],
            correctIndex: 1,
            explanation: 'Khi CAM Table của Switch bị làm tràn (overflow), Switch không học thêm được MAC mới và phải Flood khung Unknown Unicast ra mọi cổng.'
          },
          {
            question: 'Dòng lệnh ACL nào sau đây cho phép DUY NHẤT máy chủ 10.0.99.50 nhận kết nối SSH (TCP 22) từ bất kỳ máy nào trong dải mạng Kỹ thuật 192.168.20.0/24?',
            options: [
              'permit ip 192.168.20.0 255.255.255.0 host 10.0.99.50 eq 22',
              'permit tcp 192.168.20.0 0.0.0.255 host 10.0.99.50 eq 22',
              'permit udp host 10.0.99.50 192.168.20.0 0.0.0.255 eq 22',
              'access-list 10 permit 192.168.20.0 0.0.0.255'
            ],
            correctIndex: 1,
            explanation: 'SSH chạy trên TCP cổng 22, Wildcard Mask của /24 là 0.0.0.255, thứ tự luôn là [giao thức] [nguồn] [đích] [eq port].'
          }
        ]
      },
      {
        id: 'p4-l2',
        phaseId: 'phase-4',
        order: 14,
        title: 'Stateful Firewall, Đường hầm IPsec VPN (RFC 4301), Wi-Fi IEEE 802.11 & BGP-4 (RFC 4271)',
        subtitle: 'State Table (CONNTRACK), kiến trúc DMZ, đường hầm IKEv2/ESP, CSMA/CA & WPA3-Enterprise 802.1X, WLC CAPWAP và định tuyến xương sống BGP',
        estimatedMinutes: 28,
        uetLink: 'Mở rộng chuyên sâu UET.CN3124 (An ninh mạng) & UET.CS3153 (Truyền thông đa phương tiện / QoS)',
        objectives: [
          'Phân biệt Stateless Packet Filter (ACL) vs Stateful Inspection Firewall (CONNTRACK) và mô hình 3 vùng Inside / DMZ / Outside.',
          'Nắm khung bảo mật VPN IPsec (IKEv2 UDP 500/4500 thiết lập khóa + giao thức ESP mã hóa/xác thực gói IP).',
          'Hiểu chuẩn Wi-Fi IEEE 802.11 (CSMA/CA, kênh 1-6-11 ở 2.4GHz, WPA2/WPA3-Enterprise 802.1X RADIUS) và kiến trúc WLC + CAPWAP.',
          'Hiểu vai trò của BGP-4 (Path-Vector giữa các AS) làm xương sống Internet và DiffServ QoS cho thoại/video.'
        ],
        academicSources: [
          { label: 'Peterson & Davie — Ch. 8 Network Security & Ch. 4.1 BGP', url: 'https://book.systemsapproach.org/security.html' },
          { label: 'Kurose & Ross — Ch. 7 Wireless & Mobile Networks (802.11)', url: 'https://gaia.cs.umass.edu/kurose_ross/lectures.php' },
          { label: 'IETF RFC 4301 (IPsec) & RFC 4271 (BGP-4)', url: 'https://www.rfc-editor.org/rfc/rfc4271' }
        ],
        analogy: {
          title: 'Ví dụ đời thường: Hải quan giữ sổ xuất cảnh (Stateful Firewall) & Đường hầm mã hóa (VPN)',
          text: 'ACL chỉ đọc từng gói riêng lẻ mà không nhớ lịch sử. Còn <strong>Stateful Firewall</strong> ghi lại vào sổ (State Table) mỗi khi máy công ty gọi ra ngoài: "Máy 192.168.1.10:50123 vừa mở kết nối TCP tới Google 443". Nhờ đó khi gói trả lời quay về đúng chiều ngược lại, Firewall tự động cho qua — còn bất kỳ kẻ lạ nào từ Internet tự ý gõ cửa chui vào đều bị chặn đứng! Trong doanh nghiệp, các máy chủ công khai cho khách hàng vào (Web Server) được đặt ở khu đệm riêng gọi là <strong>DMZ</strong> để lỡ Web bị hack cũng không leo sang được mạng Nội bộ.'
        },
        diagram: {
          width: 740,
          height: 220,
          caption: 'Kiến trúc biên bảo mật: Firewall chia Inside (LAN + Wi-Fi WLC) / DMZ (Web công khai) / Outside, nối chi nhánh bằng VPN IPsec và ISP chạy BGP.',
          nodes: [
            { id: 'wlc', type: 'switch', label: 'WLC + AP (802.1X)', sub: 'Hầm CAPWAP UDP 5246', x: 95, y: 65 },
            { id: 'dmz', type: 'server', label: 'Vùng DMZ', sub: 'Web/Mail Công khai', x: 95, y: 165 },
            { id: 'fw', type: 'firewall', label: 'Stateful Firewall', sub: 'CONNTRACK + NAT + VPN', x: 310, y: 115 },
            { id: 'isp', type: 'cloud', label: 'Internet (BGP AS)', sub: 'Đường hầm IPsec ESP', x: 510, y: 115 },
            { id: 'br', type: 'router', label: 'Chi nhánh HCM', sub: '10.20.0.0/16', x: 665, y: 115 }
          ],
          links: [
            { from: 'wlc', to: 'fw', label: 'Inside (Tin cậy)' },
            { from: 'dmz', to: 'fw', label: 'DMZ (Bán tin cậy)' },
            { from: 'fw', to: 'isp', label: 'IPsec Tunnel', style: 'trunk' },
            { from: 'isp', to: 'br', label: 'BGP AS-Path', style: 'dashed' }
          ]
        },
        packetHeader: {
          title: 'Cấu trúc Đường hầm IPsec ESP Tunnel Mode (RFC 4301) — Bọc kín toàn bộ gói IP gốc bên trong',
          subtitle: 'Dù truyền qua Internet công cộng hay Wi-Fi quán cà phê, kẻ nghe trộm chỉ thấy Header ngoài và khối dữ liệu đã mã hóa AES!',
          fields: [
            { name: 'New Outer IP Header', size: '20 Bytes', tone: 'blue', desc: 'IP Public của Firewall Hà Nội -> IP Public của Firewall HCM.' },
            { name: 'ESP Header (SPI + Seq)', size: '8 Bytes', tone: 'indigo', desc: 'Security Parameters Index chọn khóa phiên + chống phát lại (Anti-Replay).' },
            { name: 'Orig IP + TCP + Data (ENCRYPTED)', size: 'AES-GCM Mã hóa', tone: 'emerald', desc: 'Toàn bộ gói tin nội bộ thật bị mã hóa bí mật tuyệt đối!' },
            { name: 'ESP Trailer + Auth Tag (ICV)', size: 'HMAC-SHA256', tone: 'amber', desc: 'Chữ ký toàn vẹn đảm bảo không ai sửa được 1 bit trên đường đi.' }
          ]
        },
        sections: [
          {
            id: 'sec-1',
            heading: '1. Stateful Firewall vs Stateless ACL & Kiến trúc IPsec VPN (IKEv2 + ESP)',
            sourceQuote: {
              citation: 'Peterson & Davie, Computer Networks: A Systems Approach, Ch. 8.5 (Firewalls & IPsec)',
              original: '"Unlike stateless packet filters, a stateful firewall tracks active connection state (TCP handshakes and UDP pseudo-sessions), permitting return traffic automatically while blocking unsolicited inbound connections."',
              translation: 'Khác với bộ lọc gói không trạng thái (Stateless ACL), Stateful Firewall theo dõi trạng thái từng kết nối đang mở, tự động cho phép lưu lượng hồi đáp hợp lệ trong khi chặn đứng mọi kết nối tự ý gọi từ bên ngoài vào.'
            },
            html: '<ul><li><strong>Vùng DMZ (Demilitarized Zone):</strong> Firewall thường có 3 chân: <em>Inside</em> (Mức tin cậy cao nhất), <em>DMZ</em> (Chứa Web/Mail công khai cho khách ngoài vào), và <em>Outside</em> (Internet). Inside được gọi vào DMZ và Outside; Outside CHỈ được vào đúng Port 80/443 của DMZ; DMZ KHÔNG được phép tự mở kết nối ngược vào Inside!</li><li><strong>IPsec VPN gồm 2 pha:</strong> Pha 1 dùng <strong>IKEv2</strong> (UDP 500/4500) xác thực danh tính và thỏa thuận khóa bí mật bằng Diffie-Hellman; Pha 2 dùng giao thức <strong>ESP (IP Protocol 50)</strong> để mã hóa (Confidentiality - AES) và băm xác thực toàn vẹn (Integrity - SHA256).</li></ul>',
            keyTakeaway: 'Tam giác CIA: Confidentiality (Mã hóa AES) - Integrity (Băm SHA256) - Availability (Dự phòng HSRP/Chống DDoS).'
          },
          {
            id: 'sec-2',
            heading: '2. Wi-Fi Doanh nghiệp (IEEE 802.11 CSMA/CA, WPA3/802.1X & WLC CAPWAP) + BGP-4 (RFC 4271)',
            sourceQuote: {
              citation: 'Kurose & Ross, Ch. 7.3 (802.11 CSMA/CA) & IETF RFC 4271 (BGP-4)',
              original: '"IEEE 802.11 uses CSMA/CA (Collision Avoidance) with link-layer ACKs because wireless radios cannot easily detect collisions while transmitting. At the Internet core, BGP-4 exchanges reachability across Autonomous Systems using AS-PATH attributes."',
              translation: 'Chuẩn Wi-Fi IEEE 802.11 sử dụng CSMA/CA (tránh đụng độ) kèm xác nhận ACK ở tầng liên kết vì sóng vô tuyến khó tự phát hiện va chạm trong lúc đang phát. Ở mạng lõi Internet, BGP-4 trao đổi khả năng kết nối giữa các Hệ tự trị (AS) dựa trên thuộc tính AS-PATH.'
            },
            html: '<ul><li><strong>Tại sao 2.4 GHz chỉ dùng kênh 1, 6, 11?</strong> Vì mỗi kênh Wi-Fi rộng 20–22 MHz còn tâm các kênh chỉ cách nhau 5 MHz; chỉ duy nhất bộ 3 kênh <code>1, 6, 11</code> không đè sóng vào nhau. Băng tần <code>5 GHz</code> có hàng chục kênh không chồng lấn cho tốc độ cao gấp nhiều lần.</li><li><strong>Kiến trúc Wi-Fi Enterprise:</strong> Hàng trăm Lightweight AP nối qua hầm <strong>CAPWAP (UDP 5246/5247)</strong> về bộ não <strong>WLC (Wireless LAN Controller)</strong>. Người dùng xác thực bằng <strong>WPA2/WPA3-Enterprise (802.1X + RADIUS Server)</strong> — mỗi sinh viên/nhân viên đăng nhập bằng tài khoản riêng thay vì chung 1 mật khẩu Wi-Fi!</li><li><strong>OSPF vs BGP-4:</strong> OSPF chạy <em>bên trong</em> 1 doanh nghiệp (IGP); <strong>BGP-4 (TCP Port 179)</strong> là giao thức duy nhất nối <em>giữa</em> các nhà mạng Viettel, VNPT, FPT, Cloudflare, Google (mỗi tổ chức có một số hiệu AS riêng).</li></ul>',
            keyTakeaway: 'Wi-Fi 2.4GHz dùng kênh 1-6-11; Doanh nghiệp dùng WLC + CAPWAP + 802.1X RADIUS; Nội bộ dùng OSPF còn liên kết nhà mạng Internet dùng BGP-4.'
          }
        ],
        cliPreview: [
          { cmd: 'R1(config)# crypto isakmp policy 10', desc: '[IPsec] Thiết lập chính sách bắt tay IKE' },
          { cmd: 'R1(config-if)# crypto map VPN_SITE2SITE', desc: '[IPsec] Áp đường hầm mã hóa ra cổng WAN' },
          { cmd: 'R1(config)# router bgp 65001', desc: '[BGP] Khởi tạo phiên BGP cho hệ tự trị AS 65001 nối nhà mạng' }
        ],
        commonMistakes: [
          'Đặt nhiều Access Point 2.4GHz cạnh nhau dùng kênh 2, 3, 4 khiến chúng tự phá sóng lẫn nhau.',
          'Nhầm lẫn vai trò giữa OSPF (định tuyến nội miền IGP) và BGP (định tuyến liên miền EGP trên Internet).'
        ],
        linkedLabIds: ['lab-10', 'lab-12'],
        quiz: [
          {
            question: 'Tại sao mạng không dây Wi-Fi IEEE 802.11 phải dùng CSMA/CA (tránh đụng độ + gửi ACK từng khung) thay vì CSMA/CD như cáp Ethernet đời cũ?',
            options: [
              'Vì không dây không hỗ trợ IPv4',
              'Do vấn đề nút ẩn (Hidden Node) và phần cứng sóng vô tuyến không thể vừa phát công suất lớn vừa nghe va chạm trên cùng tần số, nên cần tránh trước và xác nhận ACK từng khung',
              'Vì Wi-Fi chỉ chạy ở tầng 4',
              'Để tiết kiệm pin cho Switch'
            ],
            correctIndex: 1,
            explanation: 'Trên không trung sóng phát ra lấn át tín hiệu thu tại chính anten nên không tự phát hiện đụng độ được; đồng thời tồn tại các máy khuất tầm nhau (Hidden Terminal).'
          },
          {
            question: 'Tại sao tại các trường đại học (như UET/VNU) hay tập đoàn lớn, hệ thống Wi-Fi yêu cầu mỗi người nhập riêng Tên đăng nhập + Mật khẩu cá nhân thay vì dùng chung 1 mật khẩu Wi-Fi (PSK)?',
            options: [
              'Vì dùng cơ chế WPA2/WPA3-Enterprise kết hợp IEEE 802.1X & máy chủ RADIUS/AD giúp cấp quyền theo từng danh tính và khóa riêng từng phiên',
              'Vì chạy trên đường cáp đồng',
              'Vì tắt hết mã hóa AES',
              'Để tiết kiệm địa chỉ IP'
            ],
            correctIndex: 0,
            explanation: 'Chuẩn Enterprise (802.1X + EAP + RADIUS) xác thực từng tài khoản độc lập qua WLC và AP, chống lộ mật khẩu chung khi nhân sự nghỉ việc.'
          }
        ]
      },
      {
        id: 'p4-l3',
        phaseId: 'phase-4',
        order: 15,
        title: 'Lợi thế Sinh viên CN8: Socket (Beej\'s Guide), Linux Network Stack, Python NetDevOps & Cloud VPC',
        subtitle: 'Cầu nối trực tiếp từ UET.COM1050 (Python), UET.IS2100 (OS) & UET.CE2020 (Systems Programming) sang tự động hóa mạng & AWS VPC',
        estimatedMinutes: 30,
        uetLink: 'Liên kết trực tiếp UET.COM1050, UET.IS2100, UET.CE2020, UET.CS3145 & UET.CN3134!',
        objectives: [
          'Hiểu vòng đời POSIX Socket (socket -> bind -> listen -> accept / connect) kết nối ứng dụng C/Python xuống ngăn xếp TCP/IP nhân Linux.',
          'Sử dụng bộ lệnh chẩn đoán mạng Linux hiện đại iproute2 (ip a, ip r, ss -tulnp, dig, mtr, tcpdump).',
          'Đọc hiểu và biết cách viết script Python tự động hóa cấu hình/backup thiết bị Cisco qua Netmiko & RESTCONF API.',
          'Ánh xạ chính xác 1-1 kiến thức mạng vật lý sang hạ tầng Cloud AWS VPC (Subnet, IGW, NAT Gateway, Security Group vs NACL).'
        ],
        academicSources: [
          { label: 'Beej\'s Guide to Network Programming (CC0 Public Domain)', url: 'https://beej.us/guide/bgnet/' },
          { label: 'Linux Kernel Networking & iproute2 Documentation', url: 'https://man7.org/linux/man-pages/man8/ip.8.html' },
          { label: 'AWS Virtual Private Cloud (VPC) Architecture Guide', url: 'https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html' }
        ],
        analogy: {
          title: 'Ví dụ đời thường: Cắm dây tay 200 lần vs Lập trình Robot NetDevOps + Hạ tầng Đám mây VPC',
          text: 'Một kỹ sư chỉ biết gõ CLI tay khi gặp 300 chiếc Switch cần đổi mật khẩu sẽ mất cả ngày và dễ gõ nhầm làm sập mạng. Sinh viên CN8 học <code>UET.COM1050</code> (Python) và <code>UET.CE2020</code> (Socket/Hệ thống) chỉ cần chạy 20 dòng Python <code>Netmiko</code> hoặc gọi API <code>RESTCONF/Ansible</code> là 300 con Switch tự động cập nhật đồng bộ trong 30 giây và lưu backup vào Git! Tương tự, trên Cloud (AWS/GCP), mọi khái niệm bạn học từ Phase 1–3 đều giữ nguyên bản chất chỉ đổi tên thành VPC, Route Table, IGW và NAT Gateway.'
        },
        diagram: {
          width: 740,
          height: 215,
          caption: 'Kỹ sư NetDevOps & Cloud Network: Từ Linux/Python Control Host quản trị đồng loạt Switch (SSH/RESTCONF) và Cloud VPC.',
          nodes: [
            { id: 'ctrl', type: 'pc', label: 'Linux Control Host', sub: 'Python Netmiko / Ansible / ss', x: 105, y: 108 },
            { id: 'sw', type: 'switch', label: 'Cisco Catalyst Fleet', sub: 'SSH CLI & RESTCONF JSON', x: 375, y: 55 },
            { id: 'vpc', type: 'cloud', label: 'Cloud AWS VPC', sub: 'Public/Private Subnet + IGW', x: 375, y: 165 },
            { id: 'git', type: 'server', label: 'Git Config Repo', sub: 'Infrastructure as Code', x: 630, y: 108 }
          ],
          links: [
            { from: 'ctrl', to: 'sw', label: 'Netmiko / YANG' },
            { from: 'ctrl', to: 'vpc', label: 'Terraform / API' },
            { from: 'sw', to: 'git', label: 'GitOps Backup', style: 'dashed' }
          ]
        },
        packetHeader: {
          title: 'Vòng đời POSIX TCP Socket trong Nhân Linux (Beej\'s Guide — UET.CE2020 & UET.IS2100)',
          subtitle: 'Cách code Python/C mở một kết nối TCP thực sự và kích hoạt Bắt tay 3 bước dưới tầng Kernel:',
          fields: [
            { name: '1. socket()', size: 'FD Handle', tone: 'blue', desc: 'Xin nhân Linux cấp 1 File Descriptor cho AF_INET (IPv4) + SOCK_STREAM (TCP).' },
            { name: '2. bind() & listen()', size: 'Server Side', tone: 'indigo', desc: 'Gắn vào IP:Port (vd 0.0.0.0:8080) và mở hàng đợi chờ kết nối đến (hiện trong lệnh ss -tulnp!).' },
            { name: '3. connect() ↔ accept()', size: '3-Way Handshake', tone: 'emerald', desc: 'Client gọi connect() làm Kernel phát gói SYN; Server accept() sau khi hoàn tất SYN-ACK/ACK.' },
            { name: '4. send() / recv() / close()', size: 'Byte Stream', tone: 'amber', desc: 'Đọc/ghi dữ liệu liên tục; gọi close() làm Kernel phát cờ FIN đóng kết nối.' }
          ]
        },
        sections: [
          {
            id: 'sec-1',
            heading: '1. Làm chủ Linux Network Stack & Tự động hóa Python (Netmiko / RESTCONF)',
            sourceQuote: {
              citation: 'Beej\'s Guide to Network Programming & Linux iproute2 Manual',
              original: '"Everything in Unix is a file descriptor: a TCP socket is simply a kernel-managed communication endpoint created via socket() and inspected live from user space via iproute2 (ip, ss) and libpcap (tcpdump)."',
              translation: 'Mọi thứ trong Unix/Linux đều là một bộ mô tả tệp (file descriptor): một Socket TCP chính là điểm đầu cuối giao tiếp do nhân hệ điều hành quản lý tạo bởi socket(), và có thể giám sát trực tiếp bằng iproute2 (ip, ss) và tcpdump.'
            },
            html: '<p><strong>Ví dụ Python NetDevOps (nền tảng từ <code>UET.COM1050</code>) tự động backup &amp; cấu hình VLAN qua SSH:</strong></p><pre style="background:#0b1120;color:#e2e8f0;padding:14px;border-radius:10px;overflow-x:auto;font-size:12.8px;"><code>from netmiko import ConnectHandler\n\nfor host in ["192.168.99.11", "192.168.99.12"]:\n    dev = {"device_type": "cisco_ios", "host": host, "username": "admin", "password": "UetPassword!"}\n    with ConnectHandler(**dev) as ssh:\n        ssh.send_config_set(["vlan 50", "name NETDEVOPS"])\n        running = ssh.send_command("show running-config")\n        with open(f"backup_{host}.cfg", "w") as f:\n            f.write(running)</code></pre><p>Thiết bị mạng đời mới (Cisco IOS XE, Arista, Juniper) hỗ trợ thêm giao thức chuẩn hóa dữ liệu <strong>NETCONF / RESTCONF</strong> dùng mô hình dữ liệu <strong>YANG</strong> trả về JSON chuẩn (thay vì phải parse chuỗi chữ CLI thủ công!).</p>',
            keyTakeaway: 'Trên Linux, dùng bộ lệnh mới ip a, ip r, ss -tulnp, tcpdump thay cho ifconfig/netstat đã lỗi thời.'
          },
          {
            id: 'sec-2',
            heading: '2. Bảng đối chiếu 1-1: Mạng Vật Lý → Kiến trúc Cloud AWS VPC (UET.CN3134)',
            sourceQuote: {
              citation: 'Amazon Web Services (AWS) VPC Architecture Reference',
              original: '"An Amazon VPC is a logically isolated virtual network where Public Subnets route 0.0.0.0/0 to an Internet Gateway (IGW), Private Subnets route outbound traffic through a NAT Gateway, and Security Groups enforce stateful rules while Network ACLs enforce stateless rules."',
              translation: 'Một Amazon VPC là mạng ảo cô lập logic, trong đó Public Subnet định tuyến 0.0.0.0/0 ra Internet Gateway (IGW), Private Subnet đi ra ngoài qua NAT Gateway, còn Security Group hoạt động theo kiểu Stateful trong khi Network ACL (NACL) hoạt động Stateless.'
            },
            html: '<div class="data-table-wrap"><table class="data-table"><thead><tr><th>Khái niệm Mạng Vật Lý (Phase 1–4)</th><th>Thành phần tương ứng trên Cloud AWS VPC</th></tr></thead><tbody><tr><td>Mạng LAN/Campus nội bộ (vd <code>10.0.0.0/16</code>)</td><td><strong>VPC (Virtual Private Cloud)</strong></td></tr><tr><td>Các VLAN riêng (<code>10.0.1.0/24</code>, <code>10.0.2.0/24</code>)</td><td><strong>Public Subnet / Private Subnet</strong></td></tr><tr><td>Router biên kết nối thẳng ra ISP</td><td><strong>Internet Gateway (IGW)</strong></td></tr><tr><td>Edge Router chạy PAT (NAT Overload)</td><td><strong>NAT Gateway</strong></td></tr><tr><td><code>show ip route</code> trên Router</td><td><strong>VPC Route Table</strong></td></tr><tr><td>Stateful Firewall vs Cisco Stateless ACL</td><td><strong>Security Group (Stateful)</strong> vs <strong>Network ACL (Stateless)</strong></td></tr></tbody></table></div>',
            keyTakeaway: 'Nắm chắc Routing, Subnetting, NAT/PAT và Stateful/Stateless ACL đồng nghĩa bạn đã hiểu trọn bản chất của Cloud Networking!'
          }
        ],
        cliPreview: [
          { cmd: 'ip -br addr && ip route', desc: '[Linux] Xem nhanh IP các card mạng và bảng định tuyến' },
          { cmd: 'ss -tulnp', desc: '[Linux] Kiểm tra các cổng TCP/UDP đang mở Listening & tiến trình sở hữu' },
          { cmd: 'mtr -n 8.8.8.8', desc: '[Linux] Đo ping và % mất gói qua từng Router hop theo thời gian thực' },
          { cmd: 'sudo tcpdump -nn -i eth0 port 80 or icmp', desc: '[Linux] Bắt trực tiếp gói tin HTTP/ICMP trên giao diện eth0' }
        ],
        commonMistakes: [
          'Nhầm Security Group (Stateful, chỉ viết luật Allow) với Network ACL (Stateless, đọc theo số thứ tự từ nhỏ tới lớn giống Cisco ACL) khi làm bài thi Cloud.',
          'Quên kiểm tra cả 2 chiều trên Stateless NACL khiến gói tin đi vào được nhưng gói trả lời bị NACL chiều về chặn lại.'
        ],
        linkedLabIds: ['lab-02', 'lab-12'],
        quiz: [
          {
            question: 'Theo mô hình POSIX Socket (Beej\'s Guide), hàm hệ thống nào phía Server làm cho cổng dịch vụ xuất hiện trạng thái LISTEN khi kiểm tra bằng lệnh "ss -tulnp" trên Linux?',
            options: ['connect()', 'listen()', 'ping()', 'arp()'],
            correctIndex: 1,
            explanation: 'Sau khi socket() và bind() gắn cổng, lời gọi listen() chuyển socket sang trạng thái thụ động lắng nghe (LISTEN) chờ Client gọi connect().'
          },
          {
            question: 'Trên hạ tầng Cloud AWS VPC, thành phần bảo mật nào hoạt động giống hệt Cisco Stateless ACL (phải cho phép rõ ràng CẢ chiều Inbound lẫn chiều Outbound trả lời, đọc theo thứ tự Rule Number)?',
            options: ['Security Group', 'Network ACL (NACL)', 'Internet Gateway', 'NAT Gateway'],
            correctIndex: 1,
            explanation: 'Security Group trên AWS là Stateful (tự mở chiều trả về), còn Network ACL (NACL) gắn ở mức Subnet là Stateless đọc theo thứ tự giống Cisco ACL.'
          }
        ]
      },
      {
        id: 'p4-l4',
        phaseId: 'phase-4',
        order: 16,
        title: 'Phương pháp Luận Chẩn đoán Sự cố Mạng, Lộ trình CCNA 200-301 v1.1 & Định hướng UET CN8',
        subtitle: 'Quy trình 7 bước Cisco Troubleshooting, phân tích lỗi vật lý CRC/Duplex Mismatch, Blueprint thi CCNA và đề tài Nghiên cứu/Khóa luận UET',
        estimatedMinutes: 25,
        uetLink: 'Định hướng cho UET.CS3138 (Thực hành nghiên cứu), UET.CS4022 (Thực tập) & UET.CS4023 (Khóa luận)',
        objectives: [
          'Áp dụng quy trình 7 bước xử lý sự cố chuẩn Cisco kết hợp 3 chiến lược (Bottom-Up, Top-Down, Divide-and-Conquer).',
          'Đọc hiểu bộ đếm lỗi phần cứng trên lệnh show interfaces (CRC, Runts, Giants, Late Collisions -> Duplex Mismatch).',
          'Nắm rõ trọng số 6 lĩnh vực trong đề thi quốc tế Cisco CCNA 200-301 v1.1 và chiến lược ôn luyện miễn phí.',
          'Lựa chọn hướng đề tài NCKH/Khóa luận chất lượng cao kết hợp Khoa học máy tính CN8 + Mạng (SDN, eBPF, NetDevOps, AI-IDS).'
        ],
        academicSources: [
          { label: 'Cisco CCNA 200-301 v1.1 Official Exam Topics Blueprint', url: 'https://www.cisco.com/site/us/en/learn/training-certifications/exams/ccna.html' },
          { label: 'Jeremy\'s IT Lab — Free CCNA 200-301 Full Course & Anki', url: 'https://www.jeremysitlab.com/' },
          { label: 'UMass Kurose & Ross — Wireshark Packet Analysis Labs', url: 'https://gaia.cs.umass.edu/kurose_ross/wireshark.php' }
        ],
        analogy: {
          title: 'Ví dụ đời thường: Bác sĩ khám theo phương pháp Chia để trị (Divide-and-Conquer)',
          text: 'Thay vì đoán mò rút dây lung tung khi mạng lỗi, kỹ sư giàu kinh nghiệm luôn chia đôi vấn đề bằng 1 lệnh <strong>Ping Gateway</strong> (tầng 3): nếu Ping Gateway KHÔNG được -> lỗi nằm ở nửa dưới (cáp, VLAN, IP, ARP). Nếu Ping Gateway ĐƯỢC mà không mở web được -> nửa dưới sạch bóng, lỗi chắc chắn nằm ở nửa trên (Routing ngoài, NAT, ACL hoặc DNS)!'
        },
        diagram: {
          width: 740,
          height: 205,
          caption: 'Sơ đồ Chia để trị & Bottom-Up cô lập sự cố mạng từ L1 (Physical) lên L7 (Application) trong vòng 60 giây.',
          nodes: [
            { id: 's1', type: 'pc', label: '1. L1 Vật lý & IP', sub: 'show ip int br / ipconfig', x: 95, y: 105 },
            { id: 's2', type: 'switch', label: '2. Ping Gateway', sub: 'Kiểm chứng L2/VLAN/ARP', x: 255, y: 105 },
            { id: 's3', type: 'router', label: '3. Ping IP & tracert', sub: 'Kiểm chứng Route & NAT', x: 425, y: 105 },
            { id: 's4', type: 'server', label: '4. nslookup & curl', sub: 'Kiểm chứng DNS & ACL/Port', x: 590, y: 105 },
            { id: 'ok', type: 'cloud', label: '5. Sửa & Ghi Log', sub: 'copy run start', x: 700, y: 105 }
          ],
            links: [
              { from: 's1', to: 's2', label: 'up/up' },
              { from: 's2', to: 's3', label: 'GW OK' },
              { from: 's3', to: 's4', label: '8.8.8.8 OK' },
              { from: 's4', to: 'ok', label: 'L7 OK' }
            ]
        },
        packetHeader: {
          title: 'Đọc Bộ Đếm Lỗi Phần Cứng trên Lệnh "show interfaces" (Cực hay hỏi thi & phỏng vấn NOC)',
          subtitle: 'Khi người dùng kêu mạng lúc được lúc mất (chập chờn), gõ "show interfaces g0/1" nhìn 4 chỉ số sau:',
          fields: [
            { name: 'CRC Errors', size: 'Tầng 1/2 (Lỗi FCS)', tone: 'amber', desc: 'Tăng liên tục -> Dây cáp hỏng/bấm lỏng đầu, nhiễu điện từ hoặc đầu quang bẩn!' },
            { name: 'Late Collisions', size: 'Duplex Mismatch', tone: 'indigo', desc: '1 đầu ép Full-Duplex, đầu kia để Half-Duplex (hoặc dây > 100m)! Cần bật lại duplex auto.' },
            { name: 'Runts (< 64B)', size: 'Khung quá ngắn', tone: 'blue', desc: 'Thường do va chạm collision trên liên kết Half-Duplex cũ.' },
            { name: 'Giants (> 1518B)', size: 'Khung quá dài', tone: 'emerald', desc: 'MTU hai đầu không khớp (hoặc Jumbo Frame vs chuẩn 1500B).' }
          ]
        },
        sections: [
          {
            id: 'sec-1',
            heading: '1. Chiến lược Chẩn đoán Sự cố & Đọc nhanh Status/Protocol',
            sourceQuote: {
              citation: 'Cisco Enterprise Network Troubleshooting Methodology',
              original: '"Divide-and-conquer troubleshooting begins at an intermediate layer (commonly ping to the default gateway at Layer 3), immediately isolating the fault to either lower layers (L1-L2) or upper layers (L3-L7)."',
              translation: 'Phương pháp Chia-để-trị bắt đầu kiểm tra ngay từ tầng giữa (thường là ping tới Default Gateway ở Tầng 3), lập tức khoanh vùng lỗi nằm ở tầng thấp (L1–L2) hay các tầng cao hơn (L3–L7).'
            },
            html: '<div class="data-table-wrap"><table class="data-table"><thead><tr><th>Kết quả <code>show ip interface brief</code></th><th>Ý nghĩa chính xác</th><th>Hướng xử lý</th></tr></thead><tbody><tr><td><code>administratively down / down</code></td><td>Cổng đang bị tắt bằng lệnh <code>shutdown</code>.</td><td>Vào <code>interface</code> gõ <code>no shutdown</code>.</td></tr><tr><td><code>down / down</code></td><td>Tầng 1 mất tín hiệu vật lý (chưa cắm dây, hỏng dây, đầu kia tắt).</td><td>Kiểm tra dây cáp, mô-đun quang SFP, bật cổng đầu kia.</td></tr><tr><td><code>up / down</code></td><td>Vật lý có điện nhưng Tầng 2 lỗi (lệch tốc độ/đóng gói, đàm phán hỏng).</td><td>Kiểm tra <code>speed/duplex</code> hoặc chuẩn đóng gói WAN hai đầu.</td></tr><tr><td><code>up / up</code></td><td>Hoạt động bình thường!</td><td>Kiểm tra IP/Mask/VLAN/Route/ACL.</td></tr></tbody></table></div>',
            keyTakeaway: 'Học thuộc bảng 4 trạng thái (Status / Protocol) của show ip interface brief để đọc vị lỗi thiết bị trong 5 giây.'
          },
          {
            id: 'sec-2',
            heading: '2. Blueprint CCNA 200-301 v1.1 & Gợi ý Hướng Nghiên cứu UET CN8',
            sourceQuote: {
              citation: 'Cisco CCNA 200-301 v1.1 Exam Domains Breakdown',
              original: '"CCNA 200-301 v1.1 tests: Network Fundamentals (20%), Network Access (20%), IP Connectivity (25%), IP Services (10%), Security Fundamentals (15%), and Automation & Programmability (10%)."',
              translation: 'Cấu trúc đề thi CCNA 200-301 v1.1 gồm 6 mảng: Kiến thức nền tảng (20%), Truy cập mạng VLAN/STP/Wi-Fi (20%), Định tuyến IP/OSPF (25%), Dịch vụ DHCP/NAT/NTP (10%), Bảo mật ACL/PortSec/VPN (15%), và Tự động hóa mạng REST/Ansible/AI (10%).'
            },
            html: '<p>Toàn bộ 16 bài học + 13 bài Lab Packet Tracer trong ứng dụng này bám sát 100% 6 mảng kiến thức trên! Để thi đạt chứng chỉ CCNA ngay trong năm 3 (HK6), sau khi xong Lab 12, bạn chỉ cần làm thêm bộ flashcard Anki và đề thi thử của <strong>Jeremy\'s IT Lab</strong> (miễn phí 100%). Song song đó, với sinh viên <strong>CN8 Khoa học máy tính UET</strong>, bạn có thể chọn các hướng đề tài cực "ăn điểm" cho <code>UET.CS3138</code> &amp; <code>UET.CS4023</code>: <em>Phát hiện DDoS/xâm nhập mạng bằng eBPF + Machine Learning</em>, <em>Tối ưu định tuyến SDN bằng Học tăng cường (UET.AI3058)</em>, hoặc <em>Tự động hóa vận hành hạ tầng Kubernetes/Network với Ansible &amp; LLM AIOps (UET.AI3067)</em>.</p>',
            keyTakeaway: 'Hoàn thành xong App này + 13 Labs + ôn đề Jeremy\'s IT Lab là bạn đủ sức thi đỗ CCNA 200-301 và tự tin đi thực tập từ HK6–HK7!'
          }
        ],
        cliPreview: [
          { cmd: 'Router# show ip interface brief', desc: 'Bước #1: Kiểm tra trạng thái up/up của tất cả cổng' },
          { cmd: 'Switch# show interfaces g0/1', desc: 'Bước #2: Soi CRC errors, Late collisions (Duplex mismatch), Input/Output drops' },
          { cmd: 'Switch# show logging', desc: 'Bước #3: Đọc nhật ký cảnh báo (Port Security violation, OSPF flap, Native VLAN mismatch)' }
        ],
        commonMistakes: [
          'Nhìn thấy "up / down" nhưng chỉ lo cấu hình lại OSPF trong khi vấn đề nằm ở Tầng 2/Tầng 1 chưa lên.',
          'Ép cứng 100/Full ở một đầu dây cáp nhưng để đầu bên kia Auto-Negotiation -> sinh ra hàng loạt Late Collisions làm mạng cực chậm.'
        ],
        linkedLabIds: ['lab-12'],
        quiz: [
          {
            question: 'Khi gõ "show interfaces fastEthernet0/1" trên Switch và thấy bộ đếm "Late Collisions" tăng liên tục cùng phàn nàn mạng rất chập chờn, nguyên nhân kinh điển nhất là gì?',
            options: [
              'Sai mật khẩu Enable',
              'Duplex Mismatch (một đầu đặt Full-Duplex, đầu đối diện đang chạy Half-Duplex)',
              'Quên cấu hình DNS Server',
              'Thiếu Default Route'
            ],
            correctIndex: 1,
            explanation: 'Khi một đầu chạy Full-Duplex (phát bất cứ lúc nào) còn đầu kia chạy Half-Duplex (kiểm tra CSMA/CD), đầu Half-Duplex sẽ ghi nhận hiện tượng Late Collisions liên tục.'
          },
          {
            question: 'Một nhân viên báo không truy cập được trang web nội bộ. Bạn chạy thử lệnh ping tới Default Gateway thành công, ping tới IP 10.0.99.50 của Web Server thành công, nhưng mở trình duyệt gõ tên miền lại không ra. Bằng phương pháp Chia-để-trị, lỗi đang nằm ở đâu?',
            options: [
              'Đứt dây cáp mạng Tầng 1',
              'Gán sai VLAN trên Switch',
              'Lỗi phân giải tên miền DNS hoặc Firewall/ACL đang chặn Port HTTP/HTTPS (Tầng 4–7)',
              'Thiếu đường Static Route'
            ],
            correctIndex: 2,
            explanation: 'Ping tới Gateway và IP đích đều thành công chứng tỏ Tầng 1, 2 và 3 hoạt động tốt; vấn đề nằm ở DNS hoặc chặn Port dịch vụ ở Tầng 4–7.'
          }
        ]
      }
    ]
  };
})();
