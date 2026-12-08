(function () {
  'use strict';
  window.NetEng = window.NetEng || {};

  window.NetEng.Phase2 = {
    id: 'phase-2',
    order: 2,
    title: 'Phase 2: Chuyển Mạch Ethernet, VLAN 802.1Q, Inter-VLAN & STP',
    uetTag: 'Chuẩn IEEE 802.3 / 802.1Q / 802.1w & Loyola IntroNetworks Ch. 2',
    description: 'Làm chủ hoạt động tầng 2 của Switch Cisco từ đặc tả khung Ethernet II, giao thức ARP (RFC 826), cơ chế gắn thẻ 4-byte 802.1Q Trunk, định tuyến Inter-VLAN đến thuật toán cây khung Spanning Tree của Radia Perlman.',
    lessons: [
      {
        id: 'p2-l1',
        phaseId: 'phase-2',
        order: 5,
        title: 'Khung Ethernet II (IEEE 802.3), Giao thức ARP (RFC 826) & Cách Switch học bảng MAC',
        subtitle: 'Giải phẫu khung Ethernet, thuật toán Backward Learning của Switch (CAM Table), 6 bước phân giải ARP và 4 chế độ Cisco IOS CLI',
        estimatedMinutes: 25,
        uetLink: 'Mở rộng chuyên sâu phần Data Link Layer của UET.CN2042',
        objectives: [
          'Đọc hiểu mọi trường của khung Ethernet II (Preamble, Dst/Src MAC, EtherType, Payload 46–1500B, 32-bit FCS).',
          'Mô tả chính xác 4 hành động của Switch: Learn (từ MAC nguồn), Flood, Forward và Filter trên CAM Table.',
          'Theo dõi đầy đủ quy trình ARP Request (Broadcast) và ARP Reply (Unicast) theo RFC 826.',
          'Sử dụng thành thạo 4 chế độ dòng lệnh Cisco IOS và 3 lệnh bảo vệ CLI cơ bản.'
        ],
        academicSources: [
          { label: 'Loyola IntroNetworks — Ch. 2 Ethernet & Switches', url: 'https://intronetworks.cs.luc.edu/current2/html/ethernet.html' },
          { label: 'Peterson & Davie — Ch. 2.6 & 3.1 Switched Ethernet', url: 'https://book.systemsapproach.org/direct/ethernet.html' },
          { label: 'IETF RFC 826 — Address Resolution Protocol (ARP)', url: 'https://www.rfc-editor.org/rfc/rfc826' }
        ],
        analogy: {
          title: 'Ví dụ đời thường: Bảng danh bạ phòng Switch & Câu hỏi loa phát thanh ARP',
          text: 'Switch mới bật chưa biết máy nào ngồi ở cổng nào. Khi PC1 cần gửi gói tin cho IP <code>192.168.1.20</code> mà chưa biết MAC đích, PC1 hét lên qua loa (ARP Broadcast): "Ai là 192.168.1.20 cho xin MAC!". Ngay khi gói tin đi qua, anh bảo vệ Switch ghi chép vào sổ (CAM Table): "MAC của PC1 nằm ở cổng Fa0/1". Lúc PC2 trả lời lại, Switch ghi tiếp "MAC của PC2 nằm ở cổng Fa0/2". Từ lần sau, Switch chuyển thẳng mà không làm phiền bất cứ cổng nào khác!'
        },
        diagram: {
          width: 720,
          height: 210,
          caption: 'Switch học MAC nguồn tại mỗi cổng vào bảng CAM (thời hạn lưu 300s) để chuyển mạch chính xác ở tốc độ phần cứng.',
          nodes: [
            { id: 'pc1', type: 'pc', label: 'PC1 (Fa0/1)', sub: 'MAC: AAA1 | .10', x: 110, y: 55 },
            { id: 'pc2', type: 'pc', label: 'PC2 (Fa0/2)', sub: 'MAC: BBB2 | .20', x: 110, y: 155 },
            { id: 'sw1', type: 'switch', label: 'Switch SW1 (CAM Table)', sub: 'Fa0/1->AAA1 | Fa0/2->BBB2', x: 360, y: 105 },
            { id: 'pc3', type: 'pc', label: 'PC3 (Fa0/3)', sub: 'MAC: CCC3 | .30', x: 600, y: 105 }
          ],
          links: [
            { from: 'pc1', to: 'sw1', label: '1. Học AAA1' },
            { from: 'pc2', to: 'sw1', label: '2. Forward BBB2' },
            { from: 'sw1', to: 'pc3', label: 'Không nhận Unicast', style: 'dashed' }
          ]
        },
        packetHeader: {
          title: 'Định dạng Khung Ethernet II Chuẩn IEEE 802.3 (Kích thước Payload 46 – 1500 Bytes)',
          subtitle: 'Mỗi Ethernet Frame dài tối thiểu 64 Bytes và tối đa 1518 Bytes (chưa tính 8B Preamble/SFD đồng bộ sóng).',
          fields: [
            { name: 'Preamble + SFD', size: '7B + 1B', tone: 'neutral', desc: '7 byte 10101010... đồng bộ xung nhịp + 1 byte SFD (10101011) báo hiệu bắt đầu Frame.' },
            { name: 'Destination MAC', size: '6 Bytes', tone: 'blue', desc: 'Địa chỉ 48-bit máy nhận tiếp theo (3B đầu là mã hãng OUI, 3B sau số serial NIC).' },
            { name: 'Source MAC', size: '6 Bytes', tone: 'blue', desc: 'Địa chỉ 48-bit máy gửi (Switch LUÔN đọc trường này để học CAM Table!).' },
            { name: 'EtherType', size: '2 Bytes', tone: 'indigo', desc: '0x0800 (IPv4), 0x0806 (ARP), 0x86DD (IPv6).' },
            { name: 'Payload + Padding', size: '46–1500 Bytes', tone: 'emerald', desc: 'Chứa IP Packet/ARP. Nếu < 46B (như ARP 28B) phải đệm thêm byte 0 cho đủ 64B tối thiểu!' },
            { name: 'FCS (CRC-32)', size: '4 Bytes', tone: 'amber', desc: 'Chuỗi kiểm lỗi; nếu hỏng bit trên dây cáp, Switch vứt bỏ Frame âm thầm (không báo lại).' }
          ]
        },
        sections: [
          {
            id: 'sec-1',
            heading: '1. Thuật toán Tự học Ngược (Backward Learning) của Switch trên CAM Table',
            sourceQuote: {
              citation: 'Peterson & Davie, Computer Networks: A Systems Approach, Ch. 3.1 (Learning Bridges)',
              original: '"Whenever a frame arrives on port P, the switch records the pair (Source MAC, P) in its forwarding table. If the Destination MAC is found on port Q (Q != P), it forwards only to Q; otherwise, it floods out all ports except P."',
              translation: 'Mỗi khi một khung tin đi vào cổng P, Switch ghi nhận cặp (MAC Nguồn, cổng P) vào bảng chuyển tiếp. Nếu MAC Đích được tìm thấy ở cổng Q (khác P), nó chỉ đẩy ra duy nhất cổng Q; ngược lại (Unknown Unicast hoặc Broadcast), nó phát tràn ra mọi cổng trừ cổng P.'
            },
            html: '<p><strong>4 thao tác cốt lõi (L-F-F-F):</strong> <strong>Learn</strong> (học MAC nguồn, reset bộ đếm 300s), <strong>Flood</strong> (đẩy mọi cổng trừ cổng nhận nếu chưa biết đích hoặc gặp Broadcast <code>FF:FF:FF:FF:FF:FF</code>), <strong>Forward</strong> (chuyển đúng cổng đích), và <strong>Filter</strong> (hủy bỏ nếu cổng đích trùng với cổng nhận).</p><div class="beginner-bridge"><strong>💡 Tại sao ngày nay không còn Collision (đụng độ) trên mạng LAN?</strong> Trước đây cáp đồng trục hoặc Hub chỉ chạy Half-Duplex nên cần CSMA/CD tránh nói đè nhau. Ngày nay 100% Switch chạy <strong>Full-Duplex</strong> trên cáp UTP 4 cặp riêng biệt (cặp truyền TX riêng, cặp nhận RX riêng) nên mỗi cổng Switch là một miền đụng độ độc lập — CSMA/CD hoàn toàn không cần kích hoạt nữa!</div>',
            keyTakeaway: 'Switch luôn học từ MAC NGUỒN và quyết định chuyển đi dựa trên MAC ĐÍCH. Toàn bộ cổng Switch mặc định chung 1 Miền Broadcast.'
          },
          {
            id: 'sec-2',
            heading: '2. Cơ chế Giao thức ARP (RFC 826) & Proxy ARP',
            sourceQuote: {
              citation: 'IETF RFC 826 — An Ethernet Address Resolution Protocol',
              original: '"When a host wishes to send a packet to a target IP address in the same broadcast domain and does not have an entry in its ARP cache, it broadcasts an ARP Request packet containing its own protocol and hardware addresses."',
              translation: 'Khi một máy muốn gửi gói tin tới một IP đích cùng miền quảng bá nhưng chưa có mục lưu trong ARP Cache, nó phát quảng bá gói ARP Request chứa địa chỉ IP và MAC của chính mình để hỏi.'
            },
            html: '<p><strong>Diễn biến thực tế trong Wireshark:</strong></p><ol><li><strong>ARP Request (L2 Broadcast <code>FF:FF:FF:FF:FF:FF</code>):</strong> "Tell <code>192.168.1.10</code>, Who has <code>192.168.1.20</code>?" — Mọi máy trong LAN đều nhận được; chỉ máy giữ IP <code>.20</code> trả lời (đồng thời các máy khác cũng học luôn MAC của <code>.10</code>).</li><li><strong>ARP Reply (L2 Unicast):</strong> "<code>192.168.1.20</code> is at <code>BB:BB:BB:22:22:22</code>" — Gửi thẳng về MAC của PC1 và lưu vào bảng đệm (<code>arp -a</code>).</li><li><em>Mở rộng bảo mật:</em> Kẻ tấn công trong cùng LAN có thể gửi liên tục gói <strong>Gratuitous ARP giả mạo</strong> nói dối mình là Gateway (ARP Spoofing). Đó là lý do ở Phase 4 ta cần bật Dynamic ARP Inspection (DAI) trên Switch!</li></ol>',
            keyTakeaway: 'ARP Request là Broadcast toàn LAN; ARP Reply là Unicast gửi trực tiếp về máy hỏi.'
          },
          {
            id: 'sec-3',
            heading: '3. 4 Chế độ Dòng lệnh Cisco IOS & Cách lưu cấu hình an toàn',
            sourceQuote: {
              citation: 'Cisco IOS Command-Line Interface Reference',
              original: '"Cisco IOS software separates management sessions into User EXEC (>), Privileged EXEC (#), Global Configuration (config)#, and specific sub-configuration modes to prevent accidental changes."',
              translation: 'Hệ điều hành Cisco IOS phân tách phiên quản trị thành các cấp quyền: User EXEC (>), Privileged EXEC (#), Global Configuration (config)# và các chế độ con để tránh thay đổi nhầm cấu hình đang chạy.'
            },
            html: '<div class="data-table-wrap"><table class="data-table"><thead><tr><th>Chế độ</th><th>Dấu nhắc</th><th>Lệnh truy cập</th><th>Vai trò</th></tr></thead><tbody><tr><td>User EXEC</td><td><code>Switch&gt;</code></td><td>Mặc định</td><td>Xem trạng thái cơ bản, ping.</td></tr><tr><td>Privileged EXEC</td><td><code>Switch#</code></td><td><code>enable</code></td><td>Chạy mọi lệnh <code>show ...</code>, lưu cấu hình vào NVRAM.</td></tr><tr><td>Global Config</td><td><code>Switch(config)#</code></td><td><code>configure terminal</code></td><td>Đặt tên, tạo VLAN, tắt domain-lookup, bật định tuyến.</td></tr><tr><td>Interface / Line</td><td><code>Switch(config-if)#</code></td><td><code>interface fa0/1</code></td><td>Gán IP, <code>no shutdown</code>, gán VLAN, Port Security.</td></tr></tbody></table></div>',
            keyTakeaway: 'Luôn chạy copy running-config startup-config (viết tắt wr) sau khi hoàn thành để lưu cấu hình từ RAM sang NVRAM.'
          }
        ],
        cliPreview: [
          { cmd: 'Switch> enable', desc: 'Vào chế độ Đặc quyền #' },
          { cmd: 'Switch# configure terminal', desc: 'Vào chế độ Cấu hình (config)#' },
          { cmd: 'Switch(config)# hostname SW-UET', desc: 'Đặt tên Switch' },
          { cmd: 'Switch(config)# no ip domain-lookup', desc: 'Chống treo 30s khi gõ sai lệnh' },
          { cmd: 'SW-UET# show mac address-table', desc: 'Kiểm tra bảng CAM Table trên Switch' },
          { cmd: 'SW-UET# copy running-config startup-config', desc: 'Lưu cấu hình lâu dài vào NVRAM' }
        ],
        commonMistakes: [
          'Quên lưu running-config sang startup-config -> khởi động lại mất sạch công sức cấu hình.',
          'Gõ lệnh cấu hình ở sai chế độ (ví dụ gõ ip address ở (config)# thay vì (config-if)#).',
          'Không tắt ip domain-lookup khiến khi gõ nhầm lệnh phải bấm Ctrl+Shift+6 mới thoát được.'
        ],
        linkedLabIds: ['lab-01', 'lab-02'],
        quiz: [
          {
            question: 'Theo thuật toán Backward Learning, khi Switch nhận được một Ethernet Frame đi vào cổng Fa0/3 với MAC nguồn = M1 và MAC đích = M9 (M9 chưa hề có trong CAM Table), Switch sẽ làm gì?',
            options: [
              'Hủy bỏ gói tin và báo lỗi ARP',
              'Lưu (M1 -> Fa0/3) vào bảng CAM, rồi Flood gói tin ra TẤT CẢ các cổng khác trừ Fa0/3',
              'Chỉ gửi tới Router Default Gateway',
              'Lưu (M9 -> Fa0/3) vào bảng CAM'
            ],
            correctIndex: 1,
            explanation: 'Switch luôn học MAC nguồn vào cổng nhận (M1 -> Fa0/3), và khi chưa biết vị trí MAC đích (Unknown Unicast) thì buộc phải Flood ra tất cả cổng còn lại trừ Fa0/3.'
          },
          {
            question: 'Gói tin ARP Request tìm địa chỉ MAC của Default Gateway được gửi dưới dạng nào ở Tầng 2?',
            options: ['Unicast', 'Multicast 224.0.0.5', 'Broadcast FF:FF:FF:FF:FF:FF', 'Anycast'],
            correctIndex: 2,
            explanation: 'Vì chưa biết MAC đích, ARP Request bắt buộc phải dùng MAC đích FF:FF:FF:FF:FF:FF (Broadcast toàn miền LAN).'
          },
          {
            question: 'Vì sao các mạng Switch Ethernet tốc độ Gigabit ngày nay chạy Full-Duplex không cần sử dụng thuật toán tránh đụng độ CSMA/CD nữa?',
            options: [
              'Vì dây cáp quang không có đụng độ',
              'Vì mỗi cổng Switch là một miền đụng độ riêng với cặp dây Truyền (TX) và Nhận (RX) hoạt động đồng thời tách biệt',
              'Vì IPv4 đã tắt CSMA/CD',
              'Vì tất cả máy cùng dùng 1 địa chỉ MAC'
            ],
            correctIndex: 1,
            explanation: 'Trong Full-Duplex Switched Ethernet, đường phát và đường thu tách biệt hoàn toàn giữa PC và cổng Switch nên không thể xảy ra va chạm tín hiệu.'
          }
        ]
      },
      {
        id: 'p2-l2',
        phaseId: 'phase-2',
        order: 6,
        title: 'Mạng LAN Ảo (VLAN) & Đặc tả Gắn thẻ IEEE 802.1Q Trunking',
        subtitle: 'Phân tách Broadcast Domain, giải phẫu thẻ 802.1Q 4-byte (TPID 0x8100 + VID 12-bit), Native VLAN và chống VLAN Hopping',
        estimatedMinutes: 25,
        uetLink: 'Chuẩn thực hành thiết kế mạng doanh nghiệp & trường học',
        objectives: [
          'Hiểu bản chất VLAN là chia nhỏ 1 Broadcast Domain vật lý thành nhiều Broadcast Domain độc lập trên Switch.',
          'Nắm rõ cấu trúc 4-byte thẻ IEEE 802.1Q (TPID 0x8100, PCP, DEI, VID 12-bit = 4096 VLAN).',
          'Phân biệt xử lý khung tin ở cổng Access (không thẻ) vs cổng Trunk (gắn thẻ VLAN ID).',
          'Biết đổi Native VLAN khỏi VLAN 1 mặc định và giới hạn allowed vlan để phòng thủ VLAN Hopping.'
        ],
        academicSources: [
          { label: 'Loyola IntroNetworks — Ch. 2.5 Virtual LANs (VLANs)', url: 'https://intronetworks.cs.luc.edu/current2/html/ethernet.html#virtual-lans-vlans' },
          { label: 'Peterson & Davie — Ch. 3.1 Switches & VLANs', url: 'https://book.systemsapproach.org/internetworking/switching.html' },
          { label: 'IEEE 802.1Q Bridges and Bridged Networks Standard', url: 'https://standards.ieee.org/ieee/802.1Q/6844/' }
        ],
        analogy: {
          title: 'Ví dụ đời thường: Chia làn xe riêng trên cùng cây cầu vượt',
          text: 'Công ty có Kế toán và Kỹ thuật ngồi lẫn lộn ở tầng 1 và tầng 2. VLAN cắt 1 chiếc Switch thành nhiều Switch ảo độc lập nhau hoàn toàn ở Tầng 2. Để nối hai tầng mà chỉ cần 1 sợi cáp Trunk duy nhất, Switch dán một chiếc "tem màu 4-byte" (Thẻ 802.1Q: tem 10 = Kế toán, tem 20 = Kỹ thuật) vào mỗi Frame trước khi đi qua dây Trunk, và bóc tem đi ngay trước khi giao xuống cho PC!'
        },
        diagram: {
          width: 740,
          height: 225,
          caption: 'Dây Trunk 802.1Q (G0/1) chèn thẻ 4-byte VLAN ID để chở nhiều VLAN độc lập trên cùng một sợi cáp vật lý.',
          nodes: [
            { id: 'pc1', type: 'pc', label: 'PC1 (VLAN 10)', sub: '192.168.10.10', x: 95, y: 55 },
            { id: 'pc2', type: 'pc', label: 'PC2 (VLAN 20)', sub: '192.168.20.10', x: 95, y: 170 },
            { id: 'sw1', type: 'switch', label: 'SW1 (Tầng 1)', sub: 'Gắn thẻ 802.1Q lên Trunk', x: 270, y: 112 },
            { id: 'sw2', type: 'switch', label: 'SW2 (Tầng 2)', sub: 'Bóc thẻ khi trả ra Access', x: 470, y: 112 },
            { id: 'pc3', type: 'pc', label: 'PC3 (VLAN 10)', sub: '192.168.10.11', x: 645, y: 55 },
            { id: 'pc4', type: 'pc', label: 'PC4 (VLAN 20)', sub: '192.168.20.11', x: 645, y: 170 }
          ],
          links: [
            { from: 'pc1', to: 'sw1', label: 'Untagged' },
            { from: 'pc2', to: 'sw1', label: 'Untagged' },
            { from: 'sw1', to: 'sw2', label: '802.1Q Trunk (G0/1)', style: 'trunk' },
            { from: 'sw2', to: 'pc3', label: 'Untagged' },
            { from: 'sw2', to: 'pc4', label: 'Untagged' }
          ]
        },
        packetHeader: {
          title: 'Cấu trúc Thẻ IEEE 802.1Q (Chèn 4 Bytes vào giữa Source MAC và EtherType)',
          subtitle: 'Khi chèn thêm 4 byte Tag, Switch tự động tính lại đuôi FCS 4-byte ở cuối Frame (kích thước tối đa tăng thành 1522B).',
          fields: [
            { name: 'Dst & Src MAC', size: '12 Bytes', tone: 'blue', desc: 'Giữ nguyên địa chỉ MAC nguồn/đích.' },
            { name: 'TPID (Tag Protocol ID)', size: '2 Bytes', tone: 'indigo', desc: 'Giá trị cố định 0x8100 báo hiệu đây là Frame có gắn thẻ 802.1Q!' },
            { name: 'PCP (Priority)', size: '3 bits', tone: 'emerald', desc: 'Mức ưu tiên QoS Tầng 2 (0–7, vd 5 cho thoại VoIP).' },
            { name: 'DEI', size: '1 bit', tone: 'neutral', desc: 'Drop Eligible Indicator (cho phép loại bỏ trước khi nghẽn).' },
            { name: 'VID (VLAN ID)', size: '12 bits', tone: 'amber', desc: 'Mã VLAN từ 0–4095 (Dùng thực tế: 1 đến 4094; 1002–1005 dành riêng cũ).' },
            { name: 'EtherType + Payload + FCS', size: 'Khung gốc', tone: 'neutral', desc: 'EtherType thật (0x0800 IPv4) lùi lại phía sau thẻ 802.1Q.' }
          ]
        },
        sections: [
          {
            id: 'sec-1',
            heading: '1. Nguyên lý Hoạt động Access Port vs Trunk Port theo IEEE 802.1Q',
            sourceQuote: {
              citation: 'Loyola IntroNetworks, Ch. 2.5 — Virtual LANs (VLANs)',
              original: '"To carry frames from multiple VLANs across a single switch-to-switch link, IEEE 802.1Q inserts a 4-byte tag header after the source MAC address containing the 12-bit VLAN Identifier (VID), allowing up to 4094 distinct VLANs."',
              translation: 'Để truyền tải khung tin từ nhiều VLAN xuyên qua một đường nối giữa các Switch, chuẩn IEEE 802.1Q chèn một thẻ tiêu đề 4-byte ngay sau địa chỉ MAC nguồn, chứa mã định danh VLAN 12-bit (VID), cho phép tách tối đa 4094 VLAN độc lập.'
            },
            html: '<ul><li><strong>Access Port (Nối PC/Máy in/Server thường):</strong> Chỉ thuộc về <strong>1 VLAN duy nhất</strong> (plus tối đa 1 Voice VLAN cho điện thoại IP). PC gửi/nhận Ethernet Frame bình thường <em>không có thẻ 802.1Q</em>.</li><li><strong>Trunk Port (Nối Switch ↔ Switch hoặc Switch ↔ Router):</strong> Chở đồng thời <strong>tất cả các VLAN được cấp phép</strong> bằng cách gắn thẻ <code>0x8100 + VID</code> khi phát ra và đọc thẻ để phân loại khi nhận vào.</li></ul>',
            keyTakeaway: '1 VLAN = 1 Broadcast Domain riêng = 1 dải Subnet IP riêng biệt.'
          },
          {
            id: 'sec-2',
            heading: '2. Native VLAN & Lỗ hổng Bảo mật Double-Tagging (VLAN Hopping)',
            sourceQuote: {
              citation: 'IEEE 802.1Q Untagged Frame Rule & Cisco Switch Security Best Practices',
              original: '"Each 802.1Q trunk port assigns one Native VLAN whose egress frames are transmitted untagged. To prevent VLAN Hopping and DTP spoofing, disable DTP negotiation and change the Native VLAN away from VLAN 1."',
              translation: 'Mỗi cổng Trunk 802.1Q chỉ định một Native VLAN mà khung tin đi ra thuộc VLAN đó sẽ KHÔNG gắn thẻ. Để phòng chống tấn công nhảy VLAN (VLAN Hopping) và giả mạo DTP, hãy tắt đàm phán DTP và đổi Native VLAN khỏi VLAN 1 mặc định.'
            },
            html: '<div class="beginner-bridge"><strong>⚠️ Tại sao phải đổi Native VLAN sang VLAN 99 trống (unused)?</strong> Mặc định toàn bộ cổng PC mới mở đều nằm ở <code>VLAN 1</code> và Native VLAN trên đường Trunk cũng là <code>VLAN 1</code>. Nếu một PC kẻ xấu ở VLAN 1 cố tình tự đóng gói khung Ethernet có 2 lớp thẻ 802.1Q (thẻ ngoài VLAN 1, thẻ trong VLAN 20), Switch 1 thấy thẻ ngoài khớp Native VLAN 1 nên bóc bỏ thẻ ngoài rồi đẩy qua Trunk — sang Switch 2 lộ thẻ VLAN 20 và lọt thẳng sang mạng khác! Đổi Native VLAN sang <code>99</code> (không có PC nào ở VLAN 99) + gõ <code>switchport nonegotiate</code> sẽ triệt tiêu hoàn toàn kiểu tấn công này!</div>',
            keyTakeaway: 'Luôn đặt Native VLAN giống nhau ở cả hai đầu Trunk (tránh dùng VLAN 1) và dùng switchport trunk allowed vlan chỉ định đúng VLAN cần thiết.'
          }
        ],
        cliPreview: [
          { cmd: 'SW1(config)# vlan 10', desc: 'Tạo VLAN 10' },
          { cmd: 'SW1(config-vlan)# name KETOAN', desc: 'Đặt tên gợi nhớ VLAN 10' },
          { cmd: 'SW1(config)# interface range fa0/1 - 10', desc: 'Chọn nhóm cổng Access' },
          { cmd: 'SW1(config-if-range)# switchport mode access', desc: 'Ép chế độ Access (tắt đàm phán DTP)' },
          { cmd: 'SW1(config-if-range)# switchport access vlan 10', desc: 'Gán vào VLAN 10' },
          { cmd: 'SW1(config)# interface g0/1', desc: 'Chọn cổng Uplink nối Switch/Router' },
          { cmd: 'SW1(config-if)# switchport mode trunk', desc: 'Bật chuẩn 802.1Q Trunking' },
          { cmd: 'SW1(config-if)# switchport trunk native vlan 99', desc: 'Đổi Native VLAN bảo mật sang 99' },
          { cmd: 'SW1(config-if)# switchport nonegotiate', desc: 'Tắt bản tin DTP tránh giả mạo Trunk' },
          { cmd: 'SW1# show interfaces trunk', desc: 'Kiểm tra Trunking và Native VLAN' }
        ],
        commonMistakes: [
          'Để lệch Native VLAN giữa SW1 và SW2 khiến hệ thống báo lỗi đỏ CDP Native VLAN mismatch.',
          'Quên tạo VLAN trên Switch trung gian SW2 khiến gói tin của VLAN đó bị chặn ở đầu kia.',
          'Cắm PC thường vào cổng đang cấu hình switchport mode trunk.'
        ],
        linkedLabIds: ['lab-03', 'lab-04'],
        quiz: [
          {
            question: 'Trong chuẩn IEEE 802.1Q, thẻ VLAN Tag dài 4-byte được chèn vào vị trí nào của khung Ethernet và trường VID có độ dài bao nhiêu bit?',
            options: [
              'Đặt ở cuối Frame cạnh FCS; VID dài 8 bit (tối đa 255 VLAN)',
              'Chèn giữa Source MAC và EtherType với TPID 0x8100; VID dài 12 bit (tối đa 4096 VLAN)',
              'Đặt bên trong gói tin IPv4 Header; VID dài 16 bit',
              'Thay thế địa chỉ MAC nguồn'
            ],
            correctIndex: 1,
            explanation: 'Chuẩn 802.1Q chèn 4 byte ngay sau Source MAC (TPID = 0x8100 + PCP 3b + DEI 1b + VID 12b).'
          },
          {
            question: 'Khung tin thuộc về VLAN nào sẽ đi qua đường Trunk 802.1Q ở dạng KHÔNG gắn thẻ (untagged)?',
            options: ['VLAN 10', 'Mọi VLAN', 'Native VLAN được cấu hình trên cổng Trunk đó', 'Không có VLAN nào'],
            correctIndex: 2,
            explanation: 'Mọi khung tin thuộc Native VLAN sẽ truyền qua đường Trunk không cần gắn thẻ 4-byte 802.1Q.'
          }
        ]
      },
      {
        id: 'p2-l3',
        phaseId: 'phase-2',
        order: 7,
        title: 'Định tuyến Liên VLAN (Inter-VLAN): Router-on-a-Stick vs Switch Layer 3 (ASIC)',
        subtitle: 'Theo dõi sự biến đổi MAC & VLAN Tag qua từng hop khi định tuyến giữa VLAN 10 và VLAN 20; so sánh Sub-interface vs SVI + ip routing',
        estimatedMinutes: 25,
        uetLink: 'Nối liền kiến thức Chuyển mạch L2 và Định tuyến L3 trong mạng Campus',
        objectives: [
          'Giải thích vì sao thiết bị thuộc hai VLAN khác nhau không thể giao tiếp trực tiếp nếu thiếu thiết bị Tầng 3.',
          'Theo dõi chính xác từng bước thay đổi MAC & VLAN Tag trong mô hình Router-on-a-Stick (ROAS).',
          'Cấu hình thành thạo Sub-interface (encapsulation dot1Q) trên Router và SVI (ip routing) trên Switch Layer 3.'
        ],
        academicSources: [
          { label: 'Cisco NetAcad — Inter-VLAN Routing Architecture', url: 'https://www.netacad.com/catalogs/learn/networking' },
          { label: 'Loyola IntroNetworks — Ch. 2.5 & Ch. 3 Switching/Routing', url: 'https://intronetworks.cs.luc.edu/current2/html/ethernet.html' },
          { label: 'Jeremy\'s IT Lab — Inter-VLAN Routing (ROAS & L3 SVI)', url: 'https://www.jeremysitlab.com/' }
        ],
        analogy: {
          title: 'Ví dụ đời thường: Tổng đài chuyển tiếp ROAS vs Xử lý nội bộ tốc độ cao trên L3 Switch',
          text: 'Hai VLAN giống như hai tòa nhà ngăn cách nhau. Trong mô hình <strong>Router-on-a-Stick</strong>, gói tin từ VLAN 10 chạy trên sợi dây Trunk lên gặp Router để tháo thẻ 10, gắn thẻ 20, rồi chạy ngược lại đúng sợi dây đó xuống VLAN 20 (giống đường hai chiều chung 1 làn xe nên dễ tắc khi tải nặng). Còn <strong>Layer 3 Switch (3560/9300)</strong> tích hợp sẵn bộ định tuyến phần cứng <strong>ASIC</strong> ngay bên trong thân Switch — chuyển mạch liên VLAN ở tốc độ dây cáp gần như 0ms độ trễ!'
        },
        diagram: {
          width: 720,
          height: 215,
          caption: 'Router-on-a-Stick: 1 dây Trunk nối SW1 (G0/1) lên R1 (G0/0). R1 tạo cổng ảo g0/0.10 & g0/0.20 làm Gateway cho 2 VLAN.',
          nodes: [
            { id: 'pc1', type: 'pc', label: 'PC1 (VLAN 10)', sub: '.10.10 | GW .10.1', x: 110, y: 55 },
            { id: 'pc2', type: 'pc', label: 'PC2 (VLAN 20)', sub: '.20.10 | GW .20.1', x: 110, y: 165 },
            { id: 'sw1', type: 'switch', label: 'SW1 (2960)', sub: 'G0/1 Mode Trunk', x: 350, y: 110 },
            { id: 'r1', type: 'router', label: 'Router R1', sub: 'g0/0.10 & g0/0.20', x: 585, y: 110 }
          ],
          links: [
            { from: 'pc1', to: 'sw1', label: 'Untagged V10' },
            { from: 'pc2', to: 'sw1', label: 'Untagged V20' },
            { from: 'sw1', to: 'r1', label: 'Trunk V10 + V20', style: 'trunk' }
          ]
        },
        packetHeader: {
          title: 'Biến đổi Header khi PC1 (VLAN 10) gửi gói tới PC2 (VLAN 20) qua Router-on-a-Stick',
          subtitle: 'IP Nguồn (.10.10) và IP Đích (.20.10) GIỮ NGUYÊN suốt hành trình; chỉ có VLAN Tag và MAC Nguồn/Đích đổi khi đi qua Router!',
          fields: [
            { name: 'Chặng 1: PC1 → SW1', size: 'Untagged', tone: 'blue', desc: 'SrcMAC: PC1 | DstMAC: R1(g0/0) | Không có thẻ 802.1Q.' },
            { name: 'Chặng 2: SW1 → R1', size: 'Tag VID=10', tone: 'indigo', desc: 'SW1 chèn thẻ VLAN 10 và đẩy lên đường Trunk G0/1 tới cổng con g0/0.10.' },
            { name: 'Chặng 3: Trong R1 (L3)', size: 'Route Lookup', tone: 'amber', desc: 'R1 bóc vỏ L2 cũ, tra show ip route thấy .20.0/24 nối với g0/0.20, giảm TTL -1.' },
            { name: 'Chặng 4: R1 → SW1', size: 'Tag VID=20', tone: 'indigo', desc: 'SrcMAC: R1(g0/0) | DstMAC: PC2 | R1 chèn thẻ VLAN 20 đẩy ngược xuống Trunk.' },
            { name: 'Chặng 5: SW1 → PC2', size: 'Untagged', tone: 'emerald', desc: 'SW1 tháo thẻ VLAN 20 ra và giao Frame sạch cho cổng Access của PC2.' }
          ]
        },
        sections: [
          {
            id: 'sec-1',
            heading: '1. Router-on-a-Stick (Sub-interface) — Cấu trúc & Trình tự lệnh bắt buộc',
            sourceQuote: {
              citation: 'Cisco Enterprise Switching Guide — Subinterface Encapsulation',
              original: '"A single physical router Ethernet interface can be divided into multiple logical subinterfaces, each tagged with an 802.1Q VLAN ID via encapsulation dot1Q before an IPv4/IPv6 gateway address can be assigned."',
              translation: 'Một cổng Ethernet vật lý trên Router có thể được chia nhỏ thành nhiều cổng con logic (subinterface), mỗi cổng con phải được gán thẻ VLAN 802.1Q bằng lệnh encapsulation dot1Q trước khi có thể gán địa chỉ IP Gateway.'
            },
            html: '<p>Ba điều tuyệt đối không được quên khi làm Router-on-a-Stick:</p><ol><li>Cổng vật lý cha (ví dụ <code>g0/0</code>) <strong>KHÔNG đặt IP</strong> nhưng <strong>BẮT BUỘC phải gõ <code>no shutdown</code></strong> để kích hoạt toàn bộ cổng con.</li><li>Trên từng cổng con (<code>g0/0.10</code>), phải gõ <code>encapsulation dot1Q 10</code> <strong>TRƯỚC</strong> lệnh <code>ip address</code>.</li><li>Phía Switch nối lên cổng Router bắt buộc phải đặt là <code>switchport mode trunk</code>.</li></ol>',
            keyTakeaway: 'Cổng cha no shutdown -> Subinterface -> encapsulation dot1Q [ID] -> ip address.'
          },
          {
            id: 'sec-2',
            heading: '2. Multilayer Switch (Switch Layer 3 — SVI & Hardware ASIC Forwarding)',
            sourceQuote: {
              citation: 'Cisco Catalyst Architecture — CEF & SVI Hardware Switching',
              original: '"Multilayer switches perform Inter-VLAN routing directly in hardware ASICs using Cisco Express Forwarding (CEF) once ip routing is enabled and Switch Virtual Interfaces (SVIs) are configured."',
              translation: 'Switch đa tầng (Layer 3) thực hiện định tuyến giữa các VLAN trực tiếp bằng chip phần cứng ASIC (dùng bảng CEF) ngay khi bật lệnh ip routing và cấu hình các cổng ảo SVI (interface vlan).'
            },
            html: '<div class="data-table-wrap"><table class="data-table"><thead><tr><th>Đặc điểm</th><th>Router-on-a-Stick (2911 + 2960)</th><th>Switch Layer 3 (3560 / 9300)</th></tr></thead><tbody><tr><td><strong>Thông lượng (Throughput)</strong></td><td>Bị nghẽn cổ chai vì lên và xuống chung 1 sợi Trunk</td><td>Tốc độ dây cáp (Wire-speed, hàng chục Gbps nhờ chip ASIC)</td></tr><tr><td><strong>Cổng giao tiếp Gateway</strong></td><td>Sub-interface <code>g0/0.10</code></td><td>Cổng ảo SVI <code>interface vlan 10</code> (+ lệnh <code>ip routing</code>)</td></tr><tr><td><strong>Nối lên Edge Router ngoài</strong></td><td>Cắm cáp LAN thường</td><td>Dùng <strong>Routed Port</strong> (gõ lệnh <code>no switchport</code> để đặt thẳng IP lên cổng Switch!)</td></tr></tbody></table></div>',
            keyTakeaway: 'Lưu ý trên Switch 3560: trước lệnh switchport mode trunk phải gõ switchport trunk encapsulation dot1q; và để định tuyến phải bật ip routing!'
          }
        ],
        cliPreview: [
          { cmd: 'R1(config)# interface g0/0', desc: '[ROAS] Vào cổng cha' },
          { cmd: 'R1(config-if)# no shutdown', desc: '[ROAS] Bật cổng cha (bắt buộc!)' },
          { cmd: 'R1(config)# interface g0/0.10', desc: '[ROAS] Tạo cổng con VLAN 10' },
          { cmd: 'R1(config-subif)# encapsulation dot1Q 10', desc: '[ROAS] Khớp thẻ VLAN 10 trước khi đặt IP' },
          { cmd: 'R1(config-subif)# ip address 192.168.10.1 255.255.255.0', desc: '[ROAS] IP Gateway cho VLAN 10' },
          { cmd: 'L3-SW(config)# ip routing', desc: '[Switch L3] Kích hoạt định tuyến phần cứng ASIC' },
          { cmd: 'L3-SW(config)# interface vlan 10', desc: '[Switch L3] Tạo SVI làm Gateway VLAN 10' },
          { cmd: 'L3-SW(config-if)# ip address 192.168.10.1 255.255.255.0', desc: '[Switch L3] Đặt IP cho SVI (nhớ no shutdown)' }
        ],
        commonMistakes: [
          'Quên gõ no shutdown ở cổng vật lý cha g0/0 khiến toàn bộ subinterface nằm ở trạng thái down.',
          'Trên Switch Layer 3 tạo xong SVI nhưng quên gõ lệnh ip routing.',
          'Quên gõ encapsulation dot1Q trước ip address trên cổng con Router.'
        ],
        linkedLabIds: ['lab-05', 'lab-12'],
        quiz: [
          {
            question: 'Trong mô hình Router-on-a-Stick, khi gói tin đi từ PC1 (VLAN 10) qua Switch lên Router R1 và quay xuống PC2 (VLAN 20), trường nào của gói tin được Router R1 thay đổi trước khi đẩy ra cổng con g0/0.20?',
            options: [
              'Đổi địa chỉ IP nguồn từ .10.10 thành .20.1',
              'Đổi thẻ 802.1Q từ VLAN 10 thành VLAN 20, cập nhật MAC Nguồn/Đích và giảm TTL đi 1',
              'Xóa bỏ hoàn toàn địa chỉ IP đích',
              'Đổi số Port đích của ứng dụng'
            ],
            correctIndex: 1,
            explanation: 'Router thực hiện chức năng Tầng 3: giữ nguyên IP nguồn/đích, giảm TTL 1 đơn vị, đóng lại Header L2 mới (MAC của g0/0 và PC2) kèm thẻ 802.1Q VLAN 20.'
          },
          {
            question: 'Trên Switch Layer 3 Cisco Catalyst 3560, lệnh nào chuyển một cổng vật lý (ví dụ G0/2) từ cổng chuyển mạch L2 thành cổng Routed Port để đặt trực tiếp địa chỉ IP nối lên Edge Router?',
            options: ['switchport mode access', 'no switchport', 'ip helper-address', 'spanning-tree portfast'],
            correctIndex: 1,
            explanation: 'Lệnh no switchport chuyển cổng vật lý của Switch L3 thành cổng Layer 3 có thể gán thẳng địa chỉ ip address như Router.'
          }
        ]
      },
      {
        id: 'p2-l4',
        phaseId: 'phase-2',
        order: 8,
        title: 'Cây Khung Spanning Tree (IEEE 802.1D / RSTP 802.1w) & Gộp kênh LACP (802.1AX)',
        subtitle: 'Thuật toán Radia Perlman chống bão Broadcast Storm, 4 bước bầu Root Bridge/Port, RSTP 1-2 giây, PortFast/BPDU Guard và EtherChannel',
        estimatedMinutes: 28,
        uetLink: 'Ứng dụng trực tiếp bài toán Cây khung nhỏ nhất (Minimum Spanning Tree) từ Toán rời rạc UET.MAT1057!',
        objectives: [
          'Hiểu rõ vì sao vòng lặp L2 tạo ra Broadcast Storm làm sập Switch trong vài giây.',
          'Tính toán đúng Root Bridge, Root Port, Designated Port và Blocked Port dựa trên 4 tiêu chí bầu chọn của STP.',
          'Phân biệt tốc độ hội tụ giữa STP cổ điển (802.1D: 30–50s) và Rapid-PVST+ (802.1w: 1–2s).',
          'Cấu hình chuẩn PortFast + BPDU Guard và gộp 2–8 cáp bằng LACP EtherChannel (mode active).'
        ],
        academicSources: [
          { label: 'Loyola IntroNetworks — Ch. 2.4 Spanning Tree Algorithm', url: 'https://intronetworks.cs.luc.edu/current2/html/ethernet.html#spanning-tree-algorithm' },
          { label: 'Peterson & Davie — Ch. 3.1.2 Bridges & Spanning Tree', url: 'https://book.systemsapproach.org/internetworking/switching.html#spanning-tree-algorithm' },
          { label: 'IEEE 802.1w (RSTP) & IEEE 802.1AX (LACP Link Aggregation)', url: 'https://standards.ieee.org/' }
        ],
        analogy: {
          title: 'Ví dụ đời thường: Cắt nhánh vòng tròn thành hình cây (Spanning Tree) & Bó đũa LACP',
          text: 'Các Switch nối thành tam giác dự phòng rất an toàn nếu đứt cáp, nhưng Ethernet Frame KHÔNG CÓ trường TTL như IP! Một gói ARP Broadcast sẽ quay vòng vô tận giữa 3 Switch và tự nhân đôi cho tới khi làm treo 100% CPU (Broadcast Storm). Thuật toán Cây khung của Tiến sĩ Radia Perlman tạm thời khóa (Block) 1 đường nối thành đèn cam để biến tam giác thành hình cây không vòng lặp. Còn nếu muốn CẢ 2 sợi cáp nối trực tiếp giữa 2 Switch cùng truyền tin nhân đôi tốc độ mà không bị STP khóa? Dùng LACP gộp 2 sợi thành 1 ống duy nhất!'
        },
        diagram: {
          width: 720,
          height: 220,
          caption: 'Tam giác 3 Switch: SW1 (Priority 24576 nhỏ nhất) thắng làm Root Bridge; cổng phía SW3 trên đoạn SW2–SW3 bị STP khóa (Alternate/Blocked).',
          nodes: [
            { id: 'sw1', type: 'switch', label: 'SW1 (Root Bridge)', sub: 'Priority 24576 (All DP)', x: 360, y: 50 },
            { id: 'sw2', type: 'switch', label: 'SW2 (BID nhỏ hơn SW3)', sub: 'Priority 32768 | RP & DP', x: 165, y: 170 },
            { id: 'sw3', type: 'switch', label: 'SW3', sub: 'Priority 32768 | RP & BLK', x: 555, y: 170 }
          ],
          links: [
            { from: 'sw1', to: 'sw2', label: 'Cost 4 (Forwarding)' },
            { from: 'sw1', to: 'sw3', label: 'Cost 4 (Forwarding)' },
            { from: 'sw2', to: 'sw3', label: 'Đầu SW3 Blocked (Cam)', style: 'dashed' }
          ]
        },
        packetHeader: {
          title: 'Cấu trúc Bridge Protocol Data Unit (BPDU) 35 Bytes — Trao đổi mỗi 2 giây (Hello Timer)',
          subtitle: 'Mọi Switch dựa vào trường Root ID và Root Path Cost trong gói BPDU để tự động dựng cây khung mà không cần cấu hình thủ công.',
          fields: [
            { name: 'Protocol ID + Version + Type', size: '4 Bytes', tone: 'neutral', desc: '0x0000 (STP), Version 0 (802.1D) hoặc 2 (RSTP 802.1w).' },
            { name: 'Flags (TC / Proposal / Agreement)', size: '1 Byte', tone: 'indigo', desc: 'Trong RSTP dùng cơ chế Proposal/Agreement bắt tay đồng bộ chỉ 1–2 giây!' },
            { name: 'Root Bridge ID (8 Bytes)', size: '4b Pri + 12b SysID + 48b MAC', tone: 'blue', desc: 'Priority mặc định 32768 + VLAN ID + MAC. Switch có Root BID NHỎ NHẤT làm gốc!' },
            { name: 'Root Path Cost', size: '4 Bytes', tone: 'emerald', desc: 'Tổng chi phí tới Root (10Mbps=100, 100Mbps=19, 1Gbps=4, 10Gbps=2).' },
            { name: 'Sender Bridge ID & Port ID', size: '8B + 2B', tone: 'amber', desc: 'Dùng để phân thắng bại (Tie-breaker) khi hai đường có cùng Cost về Root.' }
          ]
        },
        sections: [
          {
            id: 'sec-1',
            heading: '1. Thuật toán bầu chọn Cây khung 4 bước (STP Election Rules)',
            sourceQuote: {
              citation: 'Peterson & Davie, Computer Networks: A Systems Approach, Ch. 3.1 (Radia Perlman Algorithm)',
              original: '"The bridges elect a single root bridge—the one with the smallest bridge ID—and each non-root bridge selects its single root port offering the lowest-cost path back to the root, blocking all redundant ports."',
              translation: 'Các Switch bầu chọn một Root Bridge duy nhất — thiết bị có Bridge ID nhỏ nhất — và mỗi Switch còn lại chọn duy nhất một Root Port mang tổng chi phí đường đi về Root thấp nhất, đồng thời khóa (Block) mọi cổng dư thừa.'
            },
            html: '<ol><li><strong>Chọn 1 Root Bridge duy nhất trên mỗi VLAN:</strong> Bridge ID nhỏ nhất thắng (<code>Priority + MAC</code>). Kỹ sư luôn đặt tay <code>spanning-tree vlan 1 root primary</code> (hạ Priority xuống 24576) cho Core Switch để kiểm soát topo!</li><li><strong>Trên mỗi Switch phụ, chọn đúng 1 Root Port (RP):</strong> Cổng hướng về Root có <strong>Tổng Path Cost NHỎ NHẤT</strong>. Nếu Cost bằng nhau → chọn cổng nhận được BPDU từ hàng xóm có Sender BID nhỏ hơn → nếu cùng 1 hàng xóm (2 dây song song) → chọn Sender Port ID nhỏ hơn (vd <code>Fa0/1</code> thắng <code>Fa0/2</code>).</li><li><strong>Trên mỗi đoạn dây nối, chọn đúng 1 Designated Port (DP):</strong> Đầu dây có đường về Root rẻ hơn (toàn bộ cổng của Root Bridge luôn là DP Forwarding).</li><li><strong>Tất cả cổng còn lại:</strong> Chuyển sang trạng thái <strong>Blocked / Alternate</strong> để cắt vòng lặp.</li></ol>',
            keyTakeaway: 'Thứ tự so sánh STP từ trên xuống: (1) Lowest Root BID -> (2) Lowest Root Path Cost -> (3) Lowest Sender BID -> (4) Lowest Sender Port ID.'
          },
          {
            id: 'sec-2',
            heading: '2. RSTP (802.1w), PortFast + BPDU Guard & Gộp băng thông LACP (802.1AX)',
            sourceQuote: {
              citation: 'IEEE 802.1w RSTP & IEEE 802.1AX Link Aggregation Specifications',
              original: '"Rapid Spanning Tree Protocol (802.1w) reduces convergence from 30-50 seconds down to under a few seconds via active Proposal-Agreement handshakes, while LACP bundles parallel physical links into one logical Port-Channel."',
              translation: 'Giao thức RSTP (802.1w) rút ngắn thời gian hội tụ từ 30–50 giây xuống dưới vài giây nhờ cơ chế bắt tay chủ động Proposal-Agreement, trong khi LACP bó các liên kết vật lý song song thành một cổng logic Port-Channel duy nhất.'
            },
            html: '<ul><li><strong>PortFast + BPDU Guard:</strong> Trên cổng cắm PC (không bao giờ cắm Switch), bật <code>spanning-tree portfast</code> để bỏ qua 30s chờ giúp xin DHCP tức thì, kèm <code>spanning-tree bpduguard enable</code> để tự động khóa cổng (<code>err-disabled</code>) nếu có ai cắm trộm Switch lậu vào ổ mạng!</li><li><strong>EtherChannel (LACP):</strong> Bó 2 đến 8 cổng giống hệt nhau (cùng tốc độ, Duplex, Mode Access/Trunk, Allowed VLAN) thành 1 kênh logic <code>Port-Channel 1</code> (STP coi như 1 dây duy nhất nên KHÔNG khóa cổng nào!). Dùng chuẩn mở <strong>LACP</strong> với ít nhất 1 đầu <code>mode active</code> (khuyên đặt cả 2 đầu <code>active</code>).</li></ul>',
            keyTakeaway: 'Cặp đôi cho cổng PC: PortFast + BPDU Guard. Cặp đôi nâng băng thông Switch-Switch: LACP mode active + switchport mode trunk trên Port-Channel.'
          }
        ],
        cliPreview: [
          { cmd: 'SW-CORE(config)# spanning-tree mode rapid-pvst', desc: 'Nâng cấp toàn bộ Switch lên Rapid-PVST+' },
          { cmd: 'SW-CORE(config)# spanning-tree vlan 1 root primary', desc: 'Ép Core Switch làm Root Bridge chính' },
          { cmd: 'SW1(config-if-range)# spanning-tree portfast', desc: 'Chỉ dùng cho cổng cắm PC/Server' },
          { cmd: 'SW1(config-if-range)# spanning-tree bpduguard enable', desc: 'Khóa cổng nếu phát hiện BPDU lạ' },
          { cmd: 'SW1(config-if-range)# channel-group 1 mode active', desc: 'Gộp các cổng đã chọn vào LACP Port-Channel 1' },
          { cmd: 'SW1# show etherchannel summary', desc: 'Kiểm tra trạng thái SU (Layer 2 bundled)' }
        ],
        commonMistakes: [
          'Bật PortFast lên cổng nối sang một Switch khác — có thể gây vòng lặp tạm thời làm sập mạng.',
          'Gộp LACP EtherChannel khi hai đầu lệch Mode (1 đầu Trunk, 1 đầu Access) hoặc cả hai đầu đều để passive.',
          'Quên đặt Priority thấp cho Core Switch để mặc định 32768 khiến Switch cùi bắp ở rìa mạng làm Root Bridge.'
        ],
        linkedLabIds: ['lab-06'],
        quiz: [
          {
            question: 'Trên mạng 3 Switch chạy STP: SW1 (Priority 24576), SW2 (Priority 32768, MAC AA:...), SW3 (Priority 32768, MAC BB:...). Switch nào trở thành Root Bridge và tổng Path Cost mặc định trên 1 đường Gigabit 1Gbps là bao nhiêu?',
            options: [
              'SW3 làm Root; Cost 1Gbps = 19',
              'SW1 làm Root; Cost 1Gbps = 4',
              'SW2 làm Root; Cost 1Gbps = 4',
              'Cả 3 cùng làm Root'
            ],
            correctIndex: 1,
            explanation: 'Priority 24576 của SW1 nhỏ nhất nên SW1 chắc chắn làm Root Bridge. Trong chuẩn STP IEEE, link 1Gbps có Cost = 4 (100Mbps = 19, 10Gbps = 2).'
          },
          {
            question: 'Lợi ích chính của tính năng BPDU Guard kết hợp với PortFast trên các cổng Access cắm máy trạm văn phòng là gì?',
            options: [
              'Tăng băng thông cổng lên gấp đôi',
              'Tự động đưa cổng vào trạng thái err-disabled nếu có ai cắm nhầm hoặc cố tình gắn Switch lạ gửi BPDU vào cổng đó',
              'Tự động cấp địa chỉ IP cho PC',
              'Mã hóa mật khẩu SSH'
            ],
            correctIndex: 1,
            explanation: 'BPDU Guard bảo vệ cấu trúc cây khung STP bằng cách tắt ngay cổng Access nếu phát hiện gói BPDU từ một Switch lạ cắm vào.'
          }
        ]
      }
    ]
  };
})();
