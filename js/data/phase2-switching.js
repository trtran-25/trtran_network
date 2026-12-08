(function () {
  'use strict';
  window.NetEng = window.NetEng || {};

  window.NetEng.Phase2 = {
    id: 'phase-2',
    order: 2,
    title: 'Module 2: Mạng nội bộ LAN chuyên nghiệp (Switch, VLAN, Trunking & Chống lặp STP)',
    uetTag: 'Chuẩn IEEE 802.3 / 802.1Q / 802.1w & UC Berkeley CS168 + Loyola IntroNetworks',
    description: 'Làm chủ chiếc Switch trong mạng doanh nghiệp: từ cách Switch tự học vị trí từng máy, giao thức ARP tìm MAC, chia phòng ban bằng VLAN, gộp đường Trunk qua nhiều tầng, nối các VLAN qua Router đến cơ chế chống lặp Spanning Tree.',
    lessons: [
      {
        id: 'p2-l1',
        phaseId: 'phase-2',
        order: 5,
        title: 'Cách Switch tự học vị trí máy (MAC Table), Giao thức ARP & Làm quen lệnh Cisco',
        subtitle: 'Hiểu tại sao Switch mới cắm vào đã chạy ngay không cần cài đặt, quy trình PC hỏi MAC qua ARP và 4 bước gõ lệnh Cisco IOS',
        estimatedMinutes: 25,
        uetLink: 'Nền tảng Data Link UET.CN2042, Stanford CS144 & Loyola IntroNetworks Ch. 2',
        objectives: [
          'Hiểu chính xác 4 hành động của Switch khi có khung tin tới: Học MAC nguồn, Phát tràn nếu chưa biết, Chuyển đúng cổng, hoặc Hủy bỏ.',
          'Theo dõi từng bước giao thức ARP (Hỏi bằng Broadcast → Trả lời bằng Unicast) để biến địa chỉ IP thành địa chỉ MAC.',
          'Nắm vững 4 cấp quyền gõ lệnh trên thiết bị Cisco (> , # , (config)# , (config-if)#) và lệnh lưu cấu hình an toàn.'
        ],
        academicSources: [
          { label: 'Stanford CS144 — Ethernet Switching & Address Resolution (ARP)', url: 'https://cs144.github.io/' },
          { label: 'Loyola IntroNetworks — Ch. 2 Ethernet & Learning Switches', url: 'https://intronetworks.cs.luc.edu/current2/html/ethernet.html' },
          { label: 'IETF RFC 826 — Address Resolution Protocol (ARP)', url: 'https://www.rfc-editor.org/rfc/rfc826' }
        ],
        quickTerms: [
          { term: 'MAC Table (CAM Table)', short: 'Cuốn sổ ghi nhớ của Switch: "Máy có MAC AA:AA... đang cắm ở cổng số 1". Switch tự viết sổ này bằng cách nhìn người gửi, không cần bạn nhập tay!' },
          { term: 'ARP (RFC 826)', short: 'Giao thức giúp máy tính đổi từ IP (biết trước) sang địa chỉ MAC (chưa biết) trong cùng mạng LAN bằng cách hỏi cả phòng.' },
          { term: 'Flooding (Phát tràn)', short: 'Khi Switch chưa biết người nhận ngồi cổng nào, nó gửi bản sao ra TẤT CẢ các cổng còn lại (trừ cổng vừa nhận vào).' },
          { term: 'Cisco IOS CLI', short: 'Hệ điều hành dòng lệnh của Switch và Router Cisco. Chuyển từ chế độ xem (>) sang cấu hình (# rồi config#) để tránh bấm nhầm.' }
        ],
        analogy: {
          title: 'Ví dụ đời thường: Anh lễ tân Switch mới nhận việc & Câu hỏi loa phát thanh ARP',
          text: 'Khi mới bật nguồn, Switch hoàn toàn trắng sổ (chưa biết máy nào ngồi lỗ cắm nào). Khi PC1 muốn ping sang <code>192.168.1.20</code> mà chỉ biết IP chưa biết MAC, PC1 bắc loa hỏi cả phòng (<strong>ARP Request</strong>): "Ai giữ IP <code>.20</code> cho tôi xin số MAC!". Ngay khi gói tin đó đi qua lỗ <code>Fa0/1</code>, Switch lén ghi ngay vào sổ: <em>"MAC PC1 ở Fa0/1"</em> rồi phát loa ra cả phòng. PC2 nghe đúng IP của mình liền trả lời riêng cho PC1 (<strong>ARP Reply</strong>) qua lỗ <code>Fa0/2</code> — Switch lại ghi tiếp <em>"MAC PC2 ở Fa0/2"</em>. Từ gói tin sau trở đi, Switch chuyển thẳng tay cho nhau không làm phiền PC3 nữa!'
        },
        walkthrough: {
          title: 'Quan sát 4 bước Switch và ARP phối hợp trong Lab 1 Packet Tracer',
          steps: [
            { label: 'Bước 1', title: 'PC1 thiếu MAC đích -> Gửi ARP Request', detail: 'PC1 cần gửi dữ liệu tới 192.168.1.20. Nó kiểm tra bảng nhớ tạm (ARP Cache) thấy trống, bèn tạo gói ARP Request với MAC đích toàn chữ F (FF:FF:FF:FF:FF:FF = Broadcast cả LAN).', highlight: 'PC1 -> Fa0/1: Hỏi cả phòng "Ai là 192.168.1.20?"' },
            { label: 'Bước 2', title: 'Switch học MAC nguồn của PC1 rồi Flood', detail: 'Switch nhận gói từ cổng Fa0/1, lập tức lưu (Fa0/1 ↔ MAC của PC1) vào CAM Table. Vì MAC đích là Broadcast nên nó đẩy ra cả Fa0/2 (PC2) lẫn Fa0/3 (PC3).', highlight: 'CAM Table: [Fa0/1 = PC1] -> Gửi sang Fa0/2 & Fa0/3' },
            { label: 'Bước 3', title: 'PC3 im lặng, PC2 trả lời ARP Reply riêng', detail: 'PC3 thấy không phải IP của mình nên vứt bỏ. PC2 thấy đúng .20, ghi nhớ luôn MAC của PC1 rồi gửi trả một gói ARP Reply (Unicast - chỉ đích danh MAC PC1) vào cổng Fa0/2.', highlight: 'PC2 -> Fa0/2: Gửi riêng "192.168.1.20 là MAC của tôi đây"' },
            { label: 'Bước 4', title: 'Switch học MAC PC2 -> Nối thẳng tay!', detail: 'Switch ghi thêm (Fa0/2 ↔ MAC của PC2) vào sổ và đẩy gói Reply đúng về Fa0/1. Từ giờ khi PC1 Ping PC2, Switch tra sổ đưa thẳng từ Fa0/1 sang Fa0/2, PC3 hoàn toàn rảnh rỗi!', highlight: 'Forward trực tiếp Fa0/1 <-> Fa0/2 (Không làm phiền PC3)' }
          ]
        },
        diagram: {
          width: 720,
          height: 210,
          caption: 'Switch học địa chỉ MAC từ người GỬI ở mỗi cổng và lưu trong 300 giây để chuyển tiếp chính xác.',
          nodes: [
            { id: 'pc1', type: 'pc', label: 'PC1 (Fa0/1)', sub: 'MAC: AAA1 | .10', x: 110, y: 55 },
            { id: 'pc2', type: 'pc', label: 'PC2 (Fa0/2)', sub: 'MAC: BBB2 | .20', x: 110, y: 155 },
            { id: 'sw1', type: 'switch', label: 'Switch SW1 (Sổ MAC)', sub: 'Fa0/1:AAA1 | Fa0/2:BBB2', x: 360, y: 105 },
            { id: 'pc3', type: 'pc', label: 'PC3 (Fa0/3)', sub: 'MAC: CCC3 | .30', x: 600, y: 105 }
          ],
          links: [
            { from: 'pc1', to: 'sw1', label: '1. Học AAA1' },
            { from: 'pc2', to: 'sw1', label: '2. Đẩy thẳng BBB2' },
            { from: 'sw1', to: 'pc3', label: 'PC3 không bị phiền', style: 'dashed' }
          ]
        },
        packetHeader: {
          title: 'Bên trong một Khung Ethernet II chuẩn IEEE 802.3 (64 – 1518 Bytes)',
          subtitle: 'Switch đọc 14 byte đầu (MAC Đích & MAC Nguồn) để quyết định cổng ra và 4 byte cuối (FCS) để phát hiện khung hỏng.',
          fields: [
            { name: 'Preamble + SFD', size: '8 Bytes', tone: 'neutral', desc: 'Nhịp 10101010... đánh thức card mạng đầu bên kia chuẩn bị đọc khung tin.' },
            { name: 'Destination MAC', size: '6 Bytes', tone: 'blue', desc: 'MAC người nhận kế tiếp (48-bit). Switch tra bảng CAM bằng trường này!' },
            { name: 'Source MAC', size: '6 Bytes', tone: 'blue', desc: 'MAC người gửi (48-bit). Switch LUÔN đọc trường này để ghi vào bảng MAC!' },
            { name: 'EtherType', size: '2 Bytes', tone: 'indigo', desc: '0x0800 (IPv4), 0x0806 (ARP), 0x86DD (IPv6).' },
            { name: 'Payload (Dữ liệu)', size: '46–1500 Bytes', tone: 'emerald', desc: 'Chứa IP Packet/ARP bên trong. Nếu ngắn quá (dưới 46B) phải chèn thêm số 0.' },
            { name: 'FCS (Kiểm lỗi CRC-32)', size: '4 Bytes', tone: 'amber', desc: 'Nếu dây cáp nhiễu làm hỏng bit, Switch vứt bỏ khung tin âm thầm ngay.' }
          ]
        },
        sections: [
          {
            id: 'sec-1',
            heading: '1. Bốn hành động của Switch & Tại sao Ethernet ngày nay không còn đụng độ?',
            sourceQuote: {
              citation: 'Peterson & Davie, Computer Networks: A Systems Approach, Ch. 3.1 (Learning Bridges)',
              original: '"Whenever a frame arrives on port P, the switch records (Source MAC, P) in its table. If Destination MAC is known at port Q != P, it forwards only to Q; otherwise it floods all ports except P."',
              translation: 'Mỗi khi khung tin vào cổng P, Switch lưu cặp (MAC nguồn, cổng P). Nếu đã biết MAC đích nằm ở cổng Q (khác P), nó chỉ đẩy ra đúng cổng Q; nếu chưa biết thì phát tràn ra mọi cổng khác trừ P.'
            },
            html: '<p><strong>4 hành động của Switch (L-F-F-F):</strong></p><ul><li><strong>1. Learn (Học):</strong> Ghi MAC Nguồn + số cổng vào bảng CAM (nhớ trong 5 phút / 300 giây nếu không có gói mới).</li><li><strong>2. Flood (Phát tràn):</strong> Gửi ra mọi cổng còn lại nếu MAC Đích chưa có trong sổ, hoặc đó là gói Broadcast <code>FF:FF:FF:FF:FF:FF</code>.</li><li><strong>3. Forward (Chuyển tiếp):</strong> Đẩy ra ĐÚNG 1 cổng đích duy nhất khi đã biết.</li><li><strong>4. Filter (Lọc bỏ):</strong> Hủy khung tin nếu máy gửi và máy nhận nằm trên cùng một nhánh cổng (không cần đẩy ra ngoài nữa).</li></ul><p><strong>Tại sao mạng Switch hiện đại chạy cực nhanh không bị "nói đè" (Collision)?</strong> Cáp UTP ngày nay có các cặp dây Phát (TX) và Nhận (RX) tách riêng gọi là <strong>Full-Duplex</strong>, nên PC1 vừa có thể gửi vừa nhận đồng thời trên cùng một sợi dây mà chẳng bao giờ va chạm tín hiệu!</p>',
            keyTakeaway: 'Switch luôn HỌC từ MAC Nguồn và CHUYỂN TIẾP theo MAC Đích.'
          },
          {
            id: 'sec-2',
            heading: '2. Giao thức ARP (RFC 826) & Rủi ro giả mạo trong mạng công cộng',
            sourceQuote: {
              citation: 'IETF RFC 826 — An Ethernet Address Resolution Protocol',
              original: '"When a host wishes to send a packet to a target IP address on the same network without an ARP cache entry, it broadcasts an ARP Request."',
              translation: 'Khi một máy tính muốn gửi gói tin tới IP nằm cùng mạng nhưng chưa biết địa chỉ MAC tương ứng, nó phát quảng bá bản tin ARP Request để hỏi.'
            },
            html: '<p>Mạng máy tính dùng IP để định tuyến, nhưng phần cứng Ethernet LAN lại chỉ hiểu địa chỉ MAC! Do đó luôn cần ARP làm cầu nối: <strong>ARP Request</strong> hỏi chung cả LAN (<code>Broadcast</code>), còn máy khớp IP trả lời lại bằng <strong>ARP Reply</strong> gửi riêng (<code>Unicast</code>).</p><p><strong>Góc nhìn An toàn thông tin:</strong> Vì ARP không có mật khẩu kiểm chứng, ở quán cà phê công cộng kẻ xấu có thể gửi gói ARP giả mạo nói dối <em>"Tôi chính là Router Wi-Fi đây!"</em> (ARP Spoofing) để nghe trộm lưu lượng. Ở Module 4 ta sẽ học cách cấu hình Switch chống lại tấn công này!</p>',
            keyTakeaway: 'ARP Request là hỏi cả xóm (Broadcast); ARP Reply là trả lời riêng (Unicast).'
          },
          {
            id: 'sec-3',
            heading: '3. Làm quen 4 cấp chế độ dòng lệnh Cisco IOS cho người mới',
            sourceQuote: {
              citation: 'Cisco IOS Command-Line Interface Reference',
              original: '"Cisco IOS separates management sessions into User EXEC (>), Privileged EXEC (#), Global Configuration (config)#, and sub-configuration modes."',
              translation: 'Cisco IOS phân tách phiên gõ lệnh theo 4 mức quyền: User (>), Đặc quyền (#), Cấu hình chung (config)# và Cấu hình cổng (config-if)#.'
            },
            html: '<p>Khi vào Packet Tracer bấm vào tab <strong>CLI</strong> của Switch/Router, bạn hãy nhìn vào ký tự cuối dòng nhắc lệnh để biết mình đang đứng ở tầng quyền nào:</p><div class="data-table-wrap"><table class="data-table"><thead><tr><th>Chế độ</th><th>Dấu nhắc trên màn hình</th><th>Lệnh bước vào</th><th>Bạn làm được gì?</th></tr></thead><tbody><tr><td>1. Xem cơ bản (User)</td><td><code>Switch&gt;</code></td><td>Mặc định khi mới mở</td><td>Chỉ xem thông tin đơn giản, dùng lệnh <code>ping</code>.</td></tr><tr><td>2. Đặc quyền (Privileged)</td><td><code>Switch#</code></td><td>Gõ <code>enable</code> (tắt <code>en</code>)</td><td>Xem mọi bảng hệ thống (<code>show ...</code>) và <strong>lưu cấu hình</strong> (<code>wr</code>).</td></tr><tr><td>3. Cấu hình chung</td><td><code>Switch(config)#</code></td><td>Gõ <code>configure terminal</code> (tắt <code>conf t</code>)</td><td>Đổi tên máy, tạo VLAN, bật định tuyến...</td></tr><tr><td>4. Cấu hình từng cổng</td><td><code>Switch(config-if)#</code></td><td>Gõ <code>interface fa0/1</code></td><td>Bật/tắt cổng (<code>no shutdown</code>), đặt IP, gán VLAN.</td></tr></tbody></table></div><p><strong>Mẹo sống còn:</strong> Dùng nút <code>Tab</code> để tự điền nốt tên lệnh cho khỏi sai chính tả, và gõ <code>?</code> bất kỳ lúc nào để thiết bị nhắc các lệnh hợp lệ tiếp theo!</p>',
            keyTakeaway: 'Sau khi cấu hình xong phải về dấu nhắc # chạy lệnh "copy running-config startup-config" (hoặc "wr") để không bị mất khi tắt điện!'
          }
        ],
        cliPreview: [
          { cmd: 'Switch> enable', desc: 'Vào chế độ Đặc quyền (#)' },
          { cmd: 'Switch# configure terminal', desc: 'Vào chế độ Cấu hình chung (config)#' },
          { cmd: 'Switch(config)# hostname SW-UET', desc: 'Đặt tên thiết bị thành SW-UET' },
          { cmd: 'Switch(config)# no ip domain-lookup', desc: 'Tắt tự tìm DNS để gõ nhầm lệnh không bị đơ máy 30 giây' },
          { cmd: 'SW-UET# show mac address-table', desc: 'Xem Switch đã học được những MAC nào' },
          { cmd: 'SW-UET# copy running-config startup-config', desc: 'Lưu cấu hình lâu dài (tránh mất khi khởi động lại)' }
        ],
        commonMistakes: [
          'Đang đứng ở Switch(config)# (bậc 3) nhưng lại gõ lệnh xem bảng show mac address-table (chỉ chạy ở bậc 2 # trừ khi thêm chữ do đằng trước).',
          'Không tắt ip domain-lookup khiến lỡ gõ sai chữ là phải chờ rất lâu mới gõ tiếp được.',
          'Quên lưu running-config sang startup-config trước khi nộp bài Lab hoặc tắt máy.'
        ],
        linkedLabIds: ['lab-01', 'lab-02'],
        quiz: [
          {
            question: 'Khi Switch nhận một khung tin đi vào cổng Fa0/1 với MAC nguồn là AAA1 và MAC đích là ZZZ9 (chưa hề có trong bảng MAC), Switch xử lý thế nào?',
            options: [
              'Hủy khung tin ngay lập tức',
              'Ghi (AAA1 -> Fa0/1) vào bảng MAC, rồi phát tràn (Flood) ra mọi cổng trừ Fa0/1',
              'Đẩy thẳng về Router Gateway',
              'Lưu ZZZ9 vào Fa0/1'
            ],
            correctIndex: 1,
            explanation: 'Switch luôn học MAC nguồn vào cổng nhận, và khi chưa biết MAC đích ở đâu thì buộc phải Flood ra tất cả cổng còn lại.'
          },
          {
            question: 'Khi bạn muốn chạy lệnh "hostname SW1" hoặc "vlan 10" trên thiết bị Cisco, dấu nhắc màn hình phải đang ở chế độ nào?',
            options: ['Switch>', 'Switch#', 'Switch(config)#', 'Switch(config-if)#'],
            correctIndex: 2,
            explanation: 'Các lệnh cấu hình toàn thiết bị chạy trong chế độ Global Configuration: Switch(config)#.'
          },
          {
            question: 'Quên gõ lệnh nào khiến toàn bộ cài đặt mất sạch khi bạn tắt bật lại nguồn Switch/Router?',
            options: ['no shutdown', 'copy running-config startup-config (hoặc wr)', 'enable', 'show ip route'],
            correctIndex: 1,
            explanation: 'Cấu hình đang chạy nằm trên RAM (running-config); cần lưu xuống NVRAM (startup-config) để giữ lại khi mất điện.'
          }
        ]
      },
      {
        id: 'p2-l2',
        phaseId: 'phase-2',
        order: 6,
        title: 'Chia phòng ban bằng VLAN & Nối nhiều tầng chỉ với 1 dây Trunk (802.1Q)',
        subtitle: 'Biến 1 chiếc Switch vật lý thành nhiều Switch ảo độc lập nhau (Access Port vs Trunk Port), thẻ 802.1Q 4-byte và bảo mật Native VLAN',
        estimatedMinutes: 25,
        uetLink: 'Chuẩn IEEE 802.1Q, Loyola IntroNetworks Ch. 2.5 & thiết kế mạng Campus UET',
        objectives: [
          'Hiểu VLAN giúp chia 1 Switch thật thành nhiều vùng LAN cách ly hoàn toàn để bảo mật và giảm nhiễu Broadcast.',
          'Phân biệt cực rõ hai loại cổng trên Switch: Access Port (cắm PC, 1 VLAN) vs Trunk Port (nối giữa các Switch, chở nhiều VLAN).',
          'Hiểu cơ chế dán thẻ 4-byte IEEE 802.1Q khi đi qua đường Trunk và mẹo bảo mật đổi Native VLAN khỏi VLAN 1.'
        ],
        academicSources: [
          { label: 'Loyola IntroNetworks — Ch. 2.5 Virtual LANs (VLANs)', url: 'https://intronetworks.cs.luc.edu/current2/html/ethernet.html#virtual-lans-vlans' },
          { label: 'Peterson & Davie — Ch. 3.1 Switches & Virtual LANs', url: 'https://book.systemsapproach.org/internetworking/switching.html' },
          { label: 'IEEE 802.1Q Bridges and Bridged Networks Standard', url: 'https://standards.ieee.org/ieee/802.1Q/6844/' }
        ],
        quickTerms: [
          { term: 'VLAN (Virtual LAN)', short: 'Mạng LAN ảo: gom nhóm các cổng cắm trên Switch lại thành một phòng độc lập (ví dụ VLAN 10 = Kế toán, VLAN 20 = Kỹ thuật). Máy hai VLAN KHÔNG tự thấy nhau dù cắm chung 1 Switch!' },
          { term: 'Access Port', short: 'Lỗ cắm dùng để nối máy tính PC, máy in, camera. Chỉ thuộc đúng 1 VLAN và không gắn thêm thẻ gì vào gói tin.' },
          { term: 'Trunk Port (802.1Q)', short: 'Lỗ cắm chuyên nối hai Switch với nhau (hoặc Switch lên Router). Chở đồng thời lưu lượng của nhiều VLAN trên cùng 1 sợi cáp bằng cách dán thẻ VLAN ID.' },
          { term: 'Native VLAN', short: 'VLAN đặc biệt trên cổng Trunk được phép đi qua KHÔNG cần dán thẻ. Nên đổi khỏi VLAN 1 mặc định sang một VLAN trống (như 99) để chống hack nhảy VLAN.' }
        ],
        analogy: {
          title: 'Ví dụ đời thường: Một tòa nhà lắp thang máy chung có thẻ từ phân tầng',
          text: 'Hãy hình dung công ty bạn có phòng Kế toán (VLAN 10) và phòng Kỹ thuật (VLAN 20) ngồi xen kẽ ở cả tầng 1 lẫn tầng 2. Nếu kéo 2 sợi cáp riêng xuyên tầng cho 2 phòng ban thì rất tốn dây! Thay vào đó ta dùng <strong>chỉ 1 sợi cáp trục Trunk 802.1Q</strong> nối Switch tầng 1 lên Switch tầng 2. Trước khi gói tin bước lên dây trục, Switch dán vào nó chiếc <strong>thẻ từ 4-byte</strong> ghi số <code>10</code> (Kế toán) hoặc <code>20</code> (Kỹ thuật). Sang đầu bên kia, Switch bóc chiếc thẻ đó ra rồi giao đúng cho máy thuộc phòng tương ứng!'
        },
        walkthrough: {
          title: 'Hành trình một gói tin VLAN 10 đi từ tầng 1 lên đồng nghiệp VLAN 10 ở tầng 2',
          steps: [
            { label: 'Bước 1', title: 'PC1 (Kế toán tầng 1) gửi Frame bình thường', detail: 'Máy PC1 không hề biết mình đang nằm trong VLAN nào cả! Nó gửi một Ethernet Frame sạch sẽ không có thẻ vào cổng Access Fa0/1 (gắn VLAN 10) của SW1.', highlight: 'PC1 -> SW1 (Access Fa0/1): Frame không thẻ' },
            { label: 'Bước 2', title: 'SW1 dán thẻ 802.1Q (VID = 10) đẩy qua đường Trunk', detail: 'SW1 biết Fa0/1 thuộc VLAN 10 nên chặn toàn bộ máy VLAN 20 trên SW1 lại. Để chuyển lên tầng 2 qua cổng Trunk G0/1, SW1 chèn thêm chiếc thẻ 4-byte mang số 10 vào giữa khung tin.', highlight: 'Đường Trunk G0/1: [MAC] + [Thẻ 802.1Q: VLAN 10] + [Payload]' },
            { label: 'Bước 3', title: 'SW2 đọc thẻ và bóc bỏ thẻ trước khi giao PC3', detail: 'SW2 ở tầng 2 nhận khung tin từ cổng Trunk, đọc thấy thẻ VID = 10 → nó biết chỉ gửi cho các cổng thuộc VLAN 10 (bỏ qua VLAN 20). Khi đẩy ra cổng Access Fa0/1 tới PC3, SW2 bóc sạch thẻ 802.1Q đi.', highlight: 'SW2 -> PC3 (Access VLAN 10): Trả về Frame sạch như ban đầu' },
            { label: 'Bước 4', title: 'Nhấn mạnh an toàn & cô lập', detail: 'Nếu PC1 (VLAN 10) thử gửi gói Broadcast hỏi cả phòng, chỉ PC3 (VLAN 10) nhận được — toàn bộ máy VLAN 20 trên cả 2 tầng đều im lặng hoàn toàn!', highlight: '1 VLAN = 1 Mạng riêng = 1 Dải địa chỉ IP riêng' }
          ]
        },
        diagram: {
          width: 740,
          height: 225,
          caption: 'Dây Trunk G0/1 nối hai Switch chở cả VLAN 10 lẫn VLAN 20 qua một sợi cáp vật lý duy nhất.',
          nodes: [
            { id: 'pc1', type: 'pc', label: 'PC1 (VLAN 10)', sub: '192.168.10.10', x: 95, y: 55 },
            { id: 'pc2', type: 'pc', label: 'PC2 (VLAN 20)', sub: '192.168.20.10', x: 95, y: 170 },
            { id: 'sw1', type: 'switch', label: 'SW1 (Tầng 1)', sub: 'Dán thẻ lên Trunk', x: 270, y: 112 },
            { id: 'sw2', type: 'switch', label: 'SW2 (Tầng 2)', sub: 'Bóc thẻ ra Access', x: 470, y: 112 },
            { id: 'pc3', type: 'pc', label: 'PC3 (VLAN 10)', sub: '192.168.10.11', x: 645, y: 55 },
            { id: 'pc4', type: 'pc', label: 'PC4 (VLAN 20)', sub: '192.168.20.11', x: 645, y: 170 }
          ],
          links: [
            { from: 'pc1', to: 'sw1', label: 'Access V10' },
            { from: 'pc2', to: 'sw1', label: 'Access V20' },
            { from: 'sw1', to: 'sw2', label: '802.1Q Trunk (G0/1)', style: 'trunk' },
            { from: 'sw2', to: 'pc3', label: 'Access V10' },
            { from: 'sw2', to: 'pc4', label: 'Access V20' }
          ]
        },
        packetHeader: {
          title: 'Bên trong chiếc thẻ 4-byte IEEE 802.1Q chèn giữa MAC Nguồn và EtherType',
          subtitle: 'Khi gắn thẻ 4 byte, kích thước khung tối đa tăng từ 1518 byte lên 1522 byte và Switch tự tính lại FCS.',
          fields: [
            { name: 'MAC Đích & Nguồn', size: '12 Bytes', tone: 'blue', desc: 'Giữ nguyên địa chỉ MAC của người gửi/nhận.' },
            { name: 'TPID (Mã nhận dạng thẻ)', size: '2 Bytes', tone: 'indigo', desc: 'Luôn mang giá trị 0x8100 báo cho Switch kia biết: "Ê, đây là gói có gắn thẻ VLAN!"' },
            { name: 'PCP (Ưu tiên) + DEI', size: '4 bits', tone: 'emerald', desc: 'Giúp ưu tiên gói thoại VoIP/họp trực tuyến đi trước khi mạng bận.' },
            { name: 'VID (VLAN ID)', size: '12 bits', tone: 'amber', desc: 'Lưu số hiệu VLAN từ 1 đến 4094 (2^12 = 4096 giá trị).' },
            { name: 'EtherType + Dữ liệu + FCS', size: 'Phần gốc', tone: 'neutral', desc: 'Phần dữ liệu IPv4/ARP gốc theo ngay phía sau thẻ.' }
          ]
        },
        sections: [
          {
            id: 'sec-1',
            heading: '1. Ba lý do mọi doanh nghiệp đều phải chia VLAN ngay từ đầu',
            sourceQuote: {
              citation: 'Loyola IntroNetworks, Ch. 2.5 — Virtual LANs (VLANs)',
              original: '"IEEE 802.1Q inserts a 4-byte tag header containing a 12-bit VLAN Identifier (VID), logically partitioning one physical switch infrastructure into isolated broadcast domains."',
              translation: 'Chuẩn IEEE 802.1Q chèn một thẻ tiêu đề 4-byte chứa mã định danh VLAN 12-bit, giúp chia một hạ tầng Switch vật lý duy nhất thành nhiều miền quảng bá cô lập logic hoàn toàn với nhau.'
            },
            html: '<p>Giả sử công ty có 500 máy cắm chung vào dàn Switch mà KHÔNG chia VLAN:</p><ul><li><strong>1. Nhiễu Broadcast:</strong> Một máy bị lỗi hoặc hỏi ARP Broadcast là cả 500 máy phải dừng CPU để đọc!</li><li><strong>2. Mất an toàn nội bộ:</strong> Máy của khách tới chơi cắm Wi-Fi lại nhìn thấy chung mạng với máy chủ Kế toán và Camera!</li><li><strong>3. Lãng phí thiết bị:</strong> Nếu không có VLAN, muốn tách riêng 3 phòng ban bạn phải đi mua 3 chiếc Switch riêng lẻ. Có VLAN, một chiếc Switch 24 cổng chia gọn thành 3 vùng độc lập: mỗi VLAN ứng với một dải IP riêng (vd VLAN 10 = <code>192.168.10.0/24</code>, VLAN 20 = <code>192.168.20.0/24</code>).</li></ul>',
            keyTakeaway: 'Nguyên tắc vàng: 1 VLAN = 1 Phòng ban cô lập = 1 Dải Subnet IP riêng.'
          },
          {
            id: 'sec-2',
            heading: '2. Cách bảo vệ cổng Trunk: Đổi Native VLAN & Tắt DTP',
            sourceQuote: {
              citation: 'IEEE 802.1Q Standard & Cisco Switch Security Best Practices',
              original: '"To prevent VLAN Hopping (double-tagging) and DTP spoofing attacks, change the Native VLAN away from VLAN 1 and disable automatic trunk negotiation with switchport nonegotiate."',
              translation: 'Để ngăn chặn tấn công nhảy VLAN (gắn thẻ kép) và giả mạo đường Trunk, hãy đổi Native VLAN ra khỏi VLAN 1 mặc định và tắt đàm phán tự động bằng lệnh switchport nonegotiate.'
            },
            html: '<p>Mặc định khi mua Switch Cisco mới về, toàn bộ cổng đều thuộc <code>VLAN 1</code> và <code>Native VLAN</code> trên cổng Trunk cũng là <code>VLAN 1</code>. Điều này dễ bị kẻ xấu lợi dụng chèn 2 lớp thẻ (lớp ngoài VLAN 1 tự bị bóc trên Trunk để lớp trong VLAN 20 lọt sang Switch bên kia).</p><p><strong>Hai lệnh bảo vệ cực đơn giản khi làm Lab thật:</strong> Tạo một VLAN rỗng không gán cho máy tính nào (ví dụ <code>vlan 99</code> đặt tên <code>NATIVE_UNUSED</code>), đặt làm Native VLAN trên cả 2 đầu đường Trunk, đồng thời tắt tính năng tự đàm phán Trunk bằng lệnh <code>switchport nonegotiate</code> để không ai cắm laptop giả làm Switch xin mở đường Trunk được!</p>',
            keyTakeaway: 'Luôn dùng "switchport mode access" cho cổng PC và cấu hình Native VLAN giống hệt nhau ở hai đầu Trunk (khuyên tránh VLAN 1).'
          }
        ],
        cliPreview: [
          { cmd: 'SW1(config)# vlan 10', desc: 'Tạo VLAN 10' },
          { cmd: 'SW1(config-vlan)# name KETOAN', desc: 'Đặt tên gợi nhớ VLAN 10' },
          { cmd: 'SW1(config)# interface range fa0/1 - 10', desc: 'Chọn nhanh một loạt cổng từ Fa0/1 đến Fa0/10' },
          { cmd: 'SW1(config-if-range)# switchport mode access', desc: 'Ép các cổng này chỉ cắm PC/Thiết bị đầu cuối' },
          { cmd: 'SW1(config-if-range)# switchport access vlan 10', desc: 'Gán chúng vào VLAN 10' },
          { cmd: 'SW1(config)# interface g0/1', desc: 'Chọn cổng Uplink nối sang Switch tầng khác / Router' },
          { cmd: 'SW1(config-if)# switchport mode trunk', desc: 'Chuyển cổng này sang chế độ Trunk 802.1Q' },
          { cmd: 'SW1(config-if)# switchport trunk native vlan 99', desc: 'Đổi Native VLAN bảo mật sang 99' },
          { cmd: 'SW1# show vlan brief && show interfaces trunk', desc: 'Kiểm tra lại danh sách VLAN và cổng Trunk' }
        ],
        commonMistakes: [
          'Đổi Native VLAN sang 99 trên SW1 nhưng quên đổi trên SW2 -> thiết bị báo lỗi không khớp Native VLAN.',
          'Tạo VLAN 10 trên SW1 nhưng quên tạo VLAN 10 trên SW2 nối ở giữa -> gói tin bị rớt ở SW2.',
          'Gõ lệnh switchport trunk cho cổng cắm PC bình thường (card mạng PC thường không đọc thẻ 802.1Q).'
        ],
        linkedLabIds: ['lab-03', 'lab-04'],
        quiz: [
          {
            question: 'Chuẩn IEEE 802.1Q dùng bao nhiêu bit cho mã VLAN ID (VID), và tương ứng tối đa đặt được bao nhiêu VLAN độc lập?',
            options: ['8 bit (256 VLAN)', '12 bit (lên tới 4094 VLAN dùng được)', '16 bit (65,535 VLAN)', '32 bit'],
            correctIndex: 1,
            explanation: 'Trường VID dài 12 bit (2^12 = 4096 giá trị từ 0–4095, bỏ giá trị đầu cuối còn 1–4094).'
          },
          {
            question: 'Sự khác biệt cốt lõi giữa Access Port và Trunk Port là gì?',
            options: [
              'Access Port chạy chậm hơn Trunk Port',
              'Access Port chỉ thuộc 1 VLAN (không gắn thẻ); Trunk Port chở nhiều VLAN cùng lúc (gắn thẻ 802.1Q)',
              'Trunk Port chỉ cắm cho PC',
              'Access Port bắt buộc nối Router'
            ],
            correctIndex: 1,
            explanation: 'Access Port kết nối thiết bị đầu cuối vào đúng 1 VLAN; Trunk Port kết nối Switch–Switch hoặc Switch–Router để vận chuyển nhiều VLAN.'
          }
        ]
      },
      {
        id: 'p2-l3',
        phaseId: 'phase-2',
        order: 7,
        title: 'Cho các VLAN nói chuyện với nhau (Inter-VLAN Routing: ROAS & Switch L3)',
        subtitle: 'Tại sao PC VLAN 10 không ping được PC VLAN 20 và 2 cách nối lại: Chia cổng ảo trên Router (Router-on-a-Stick) vs Switch Layer 3',
        estimatedMinutes: 25,
        uetLink: 'Nối kiến thức L2 Switching sang L3 Routing trong mạng Campus doanh nghiệp',
        objectives: [
          'Hiểu rõ bản chất: hai VLAN khác nhau nghĩa là hai mạng IP khác nhau, nên bắt buộc phải đi qua một thiết bị Tầng 3 mới giao tiếp được.',
          'Biết cách tạo Sub-interface (cổng con logic g0/0.10, g0/0.20) trên Router theo mô hình Router-on-a-Stick.',
          'So sánh ưu nhược điểm giữa Router-on-a-Stick và Switch Layer 3 (SVI + lệnh ip routing).'
        ],
        academicSources: [
          { label: 'Cisco NetAcad — Inter-VLAN Routing Concepts', url: 'https://www.netacad.com/catalogs/learn/networking' },
          { label: 'Loyola IntroNetworks — Ch. 2.5 & Routing Between Subnets', url: 'https://intronetworks.cs.luc.edu/current2/html/ethernet.html' },
          { label: 'Jeremy\'s IT Lab — Router-on-a-Stick vs Layer 3 Switch', url: 'https://www.jeremysitlab.com/' }
        ],
        quickTerms: [
          { term: 'Inter-VLAN Routing', short: 'Định tuyến giữa các VLAN: quá trình chuyển gói tin từ mạng của VLAN này sang mạng của VLAN khác thông qua Router hoặc Switch Layer 3.' },
          { term: 'Sub-interface (g0/0.10)', short: 'Cổng con logic chia ra từ 1 cổng dây vật lý duy nhất của Router. Mỗi cổng con nhận thẻ 802.1Q của 1 VLAN và làm Default Gateway cho VLAN đó.' },
          { term: 'Router-on-a-Stick (ROAS)', short: 'Mô hình nối 1 sợi dây Trunk duy nhất từ Switch lên Router; lưu lượng các VLAN chạy lên Router rồi quay ngược xuống cùng trên 1 sợi dây đó.' },
          { term: 'SVI (interface vlan 10)', short: 'Cổng ảo Layer 3 tạo trực tiếp bên trong Switch cao cấp (Switch Layer 3 như Cisco 3560/9300) để Switch tự định tuyến luôn mà không cần gửi ra ngoài Router.' }
        ],
        analogy: {
          title: 'Ví dụ đời thường: Bưu cục ngoài ngõ (ROAS) vs Cầu nối nội bộ giữa hai tầng (Switch L3)',
          text: 'VLAN 10 và VLAN 20 giống như hai văn phòng riêng biệt có cửa khóa chặt. Muốn gửi giấy tờ từ VLAN 10 sang VLAN 20, bắt buộc phải đi qua <strong>cổng kiểm soát Tầng 3</strong>. Với <strong>Router-on-a-Stick</strong>, Switch đẩy gói tin từ cổng Trunk chạy một lượt lên Router ở bên trên rồi chạy ngược lại đúng sợi dây đó xuống VLAN 20 (tiết kiệm tiền vì dùng Router sẵn có, nhưng dễ nghẽn cổ chai ở sợi dây Trunk). Còn với <strong>Switch Layer 3</strong>, Switch có sẵn bộ xử lý phần cứng ở bên trong thân mình — đẩy thẳng từ phòng 10 sang phòng 20 gần như ngay lập tức!'
        },
        walkthrough: {
          title: 'Theo dõi gói tin khi PC1 (VLAN 10) ping PC2 (VLAN 20) qua Router R1',
          steps: [
            { label: 'Bước 1', title: 'PC1 nhận ra IP đích khác mạng -> Gửi tới Gateway', detail: 'PC1 (192.168.10.10) thấy PC2 (192.168.20.10) nằm khác dải mạng với mình. Nó gửi Frame (chưa gắn thẻ) sang Switch SW1, nhắm tới MAC của Default Gateway 192.168.10.1.', highlight: 'PC1 -> SW1: Gửi về Default Gateway .10.1' },
            { label: 'Bước 2', title: 'SW1 gắn thẻ VLAN 10 đẩy lên cổng Trunk cho R1', detail: 'SW1 đóng thẻ 802.1Q VLAN 10 rồi đẩy qua dây Trunk G0/1 lên cổng cha G0/0 của Router R1.', highlight: 'SW1 -> R1 (g0/0.10): Frame có thẻ VLAN 10' },
            { label: 'Bước 3', title: 'Router R1 đổi thẻ từ VLAN 10 sang VLAN 20', detail: 'Cổng con g0/0.10 nhận gói, bóc vỏ VLAN 10 ra, nhìn IP đích .20.10 thấy nối trực tiếp với cổng con g0/0.20 của chính mình! Nó gắn lại thẻ VLAN 20 và MAC của PC2, giảm TTL đi 1.', highlight: 'R1 xử lý Layer 3: Đổi thẻ 10 -> 20, giữ nguyên IP' },
            { label: 'Bước 4', title: 'SW1 gỡ thẻ 20 và giao tận tay PC2', detail: 'Gói tin chạy ngược dây Trunk xuống SW1. SW1 thấy thẻ 20 liền tháo thẻ ra và giao cho cổng Access của PC2. Kết nối giữa 2 VLAN thông suốt!', highlight: 'SW1 -> PC2: Frame sạch không thẻ, Ping thành công!' }
          ]
        },
        diagram: {
          width: 720,
          height: 215,
          caption: 'Router-on-a-Stick: Một sợi cáp Trunk nối SW1 lên R1 tạo các cổng con g0/0.10 và g0/0.20 làm Gateway cho từng VLAN.',
          nodes: [
            { id: 'pc1', type: 'pc', label: 'PC1 (VLAN 10)', sub: '.10.10 | GW .10.1', x: 110, y: 55 },
            { id: 'pc2', type: 'pc', label: 'PC2 (VLAN 20)', sub: '.20.10 | GW .20.1', x: 110, y: 165 },
            { id: 'sw1', type: 'switch', label: 'SW1 (2960)', sub: 'G0/1 Mode Trunk', x: 350, y: 110 },
            { id: 'r1', type: 'router', label: 'Router R1', sub: 'g0/0.10 & g0/0.20', x: 585, y: 110 }
          ],
          links: [
            { from: 'pc1', to: 'sw1', label: 'VLAN 10' },
            { from: 'pc2', to: 'sw1', label: 'VLAN 20' },
            { from: 'sw1', to: 'r1', label: '1 Dây Trunk chung', style: 'trunk' }
          ]
        },
        packetHeader: {
          title: 'Những thứ ĐỔI và GIỮ NGUYÊN khi đi qua Inter-VLAN Router',
          subtitle: 'Quy luật cực kỳ quan trọng giúp bạn trả lời mọi câu hỏi thi trắc nghiệm:',
          fields: [
            { name: 'IP Nguồn & IP Đích', size: 'GIỮ NGUYÊN', tone: 'blue', desc: 'Luôn là 192.168.10.10 -> 192.168.20.10 từ đầu đến cuối.' },
            { name: 'Thẻ VLAN 802.1Q', size: 'ĐỔI (10 → 20)', tone: 'indigo', desc: 'Lên từ VLAN 10 nên mang thẻ 10; đi xuống VLAN 20 phải đổi sang thẻ 20.' },
            { name: 'MAC Nguồn & Đích', size: 'ĐỔI MỚI', tone: 'emerald', desc: 'Khi R1 đẩy xuống, MAC Nguồn đổi thành MAC cổng R1, MAC Đích thành MAC PC2.' },
            { name: 'Tuổi thọ TTL', size: 'GIẢM 1', tone: 'amber', desc: 'Vì vừa đi qua 1 thiết bị định tuyến Tầng 3 (R1).' }
          ]
        },
        sections: [
          {
            id: 'sec-1',
            heading: '1. Ba bước bắt buộc để cấu hình Router-on-a-Stick không bị lỗi',
            sourceQuote: {
              citation: 'Cisco Enterprise Switching Guide — Subinterface Encapsulation',
              original: '"A single physical router Ethernet interface can be divided into multiple logical subinterfaces, each bound to an 802.1Q VLAN ID via encapsulation dot1Q prior to assigning its IP address."',
              translation: 'Một cổng Ethernet vật lý trên Router có thể chia thành nhiều cổng con logic; mỗi cổng con phải được khai báo mã VLAN 802.1Q bằng lệnh encapsulation dot1Q trước khi đặt địa chỉ IP.'
            },
            html: '<p>Người mới cài Router-on-a-Stick trong Packet Tracer thường mắc kẹt ở 3 chỗ. Bạn chỉ cần làm đúng 3 bước theo thứ tự sau là chạy ngay:</p><ol><li><strong>Bật cổng vật lý cha (nhưng KHÔNG đặt IP lên nó!):</strong> Vào <code>interface g0/0</code> gõ đúng 1 lệnh <code>no shutdown</code> rồi thoát ra.</li><li><strong>Tạo cổng con theo đúng thứ tự lệnh:</strong> Vào <code>interface g0/0.10</code> → gõ <code>encapsulation dot1Q 10</code> <strong>TRƯỚC</strong> → rồi mới gõ <code>ip address 192.168.10.1 255.255.255.0</code>! Nếu gõ `ip address` trước, Cisco IOS sẽ báo lỗi từ chối ngay.</li><li><strong>Đầu Switch phải là Trunk &amp; PC phải có Gateway:</strong> Kiểm tra cổng G0/1 của SW1 đang là <code>switchport mode trunk</code> và trên mỗi PC phải điền đúng ô <em>Default Gateway</em> (<code>.10.1</code> cho VLAN 10, <code>.20.1</code> cho VLAN 20).</li></ol>',
            keyTakeaway: 'Thứ tự bất di bất dịch trên Router: Bật cổng cha (no shutdown) -> Vào cổng con -> encapsulation dot1Q -> ip address.'
          },
          {
            id: 'sec-2',
            heading: '2. Nâng cấp lên Switch Layer 3 (3560 / 9300): Nhanh hơn gấp nhiều lần nhờ SVI',
            sourceQuote: {
              citation: 'Cisco Catalyst Architecture — Hardware ASIC & SVI Routing',
              original: '"Multilayer switches perform Inter-VLAN routing in hardware ASICs once ip routing is enabled and Switch Virtual Interfaces (SVIs) are configured."',
              translation: 'Switch đa tầng thực hiện định tuyến giữa các VLAN trực tiếp trên chip phần cứng ngay khi bật lệnh ip routing và cấu hình các cổng ảo SVI.'
            },
            html: '<p>Ở mạng công ty hàng trăm người, đẩy hết lưu lượng lên 1 dây nối Router-on-a-Stick sẽ bị nghẽn cổ chai. Do đó các doanh nghiệp dùng <strong>Switch Layer 3</strong> (ví dụ Cisco 3560 trong Packet Tracer):</p><div class="data-table-wrap"><table class="data-table"><thead><tr><th>Điểm khác nhau</th><th>Router-on-a-Stick</th><th>Switch Layer 3 (Multilayer)</th></tr></thead><tbody><tr><td><strong>Tốc độ</strong></td><td>Chia sẻ chung băng thông 1 dây Trunk lên Router</td><td>Xử lý bằng chip phần cứng ASIC ở tốc độ dây cáp</td></tr><tr><td><strong>Cách tạo Gateway VLAN</strong></td><td><code>interface g0/0.10</code></td><td><code>interface vlan 10</code> (gọi là SVI)</td></tr><tr><td><strong>Lệnh "chìa khóa" hay quên</strong></td><td><code>no shutdown</code> ở cổng cha g0/0</td><td><code>ip routing</code> (nếu quên thì Switch L3 chỉ là Switch L2!)</td></tr></tbody></table></div><p>Ngoài ra, muốn cắm trực tiếp từ Switch Layer 3 lên Router nhà mạng bên ngoài như 1 cổng Router bình thường, hãy vào cổng đó gõ <code>no switchport</code> rồi đặt thẳng <code>ip address</code> lên!</p>',
            keyTakeaway: 'Trên Switch 3560, muốn định tuyến giữa các VLAN bắt buộc phải bật lệnh "ip routing" ở chế độ (config)#.'
          }
        ],
        cliPreview: [
          { cmd: 'R1(config)# interface g0/0', desc: '[ROAS] Vào cổng cha' },
          { cmd: 'R1(config-if)# no shutdown', desc: '[ROAS] Bật sáng cổng cha (quan trọng nhất!)' },
          { cmd: 'R1(config)# interface g0/0.10', desc: '[ROAS] Tạo cổng con logic cho VLAN 10' },
          { cmd: 'R1(config-subif)# encapsulation dot1Q 10', desc: '[ROAS] Gắn thẻ VLAN 10 (gõ trước ip address)' },
          { cmd: 'R1(config-subif)# ip address 192.168.10.1 255.255.255.0', desc: '[ROAS] Đặt IP làm Gateway cho VLAN 10' },
          { cmd: 'L3-SW(config)# ip routing', desc: '[Switch L3] Bật bộ não định tuyến phần cứng' },
          { cmd: 'L3-SW(config)# interface vlan 10', desc: '[Switch L3] Tạo SVI làm Gateway cho VLAN 10' }
        ],
        commonMistakes: [
          'Quên bật "no shutdown" ở cổng vật lý cha g0/0 khiến mọi cổng con đều tắt ngúm.',
          'Gõ "ip address" trước "encapsulation dot1Q" trên cổng con Router.',
          'Trên Switch Layer 3 3560 tạo đủ interface vlan 10, 20 nhưng quên gõ "ip routing".'
        ],
        linkedLabIds: ['lab-05', 'lab-12'],
        quiz: [
          {
            question: 'Khi cấu hình Router-on-a-Stick trên cổng g0/0.20, tại sao bạn gõ "ip address 192.168.20.1 255.255.255.0" ngay lập tức lại bị Cisco IOS báo lỗi?',
            options: [
              'Vì IP 192.168.20.1 sai Subnet Mask',
              'Vì chưa gõ lệnh "encapsulation dot1Q 20" cho cổng con biết nó phục vụ VLAN nào trước khi đặt IP',
              'Vì cổng g0/0 không đặt được IP',
              'Vì thiếu lệnh switchport mode access'
            ],
            correctIndex: 1,
            explanation: 'Cổng con bắt buộc phải được gắn thẻ VLAN bằng encapsulation dot1Q [ID] trước khi gán địa chỉ IP.'
          },
          {
            question: 'Trên Switch Layer 3 (Catalyst 3560), bạn đã tạo đủ "interface vlan 10" và "interface vlan 20", cả 2 cổng đều UP/UP nhưng PC giữa 2 VLAN vẫn không ping thấy nhau. Lệnh nào rất có thể bạn đã quên?',
            options: ['ip routing', 'no ip domain-lookup', 'switchport nonegotiate', 'enable secret'],
            correctIndex: 0,
            explanation: 'Mặc định Switch Layer 3 chưa kích hoạt bảng định tuyến; cần gõ lệnh "ip routing" trong chế độ Global Config.'
          }
        ]
      },
      {
        id: 'p2-l4',
        phaseId: 'phase-2',
        order: 8,
        title: 'Chống sập mạng do lặp dây (Spanning Tree - STP) & Gộp đôi đường truyền (LACP)',
        subtitle: 'Tại sao cắm vòng 2 dây giữa 3 Switch làm treo toàn mạng trong 3 giây, cách STP tự ngắt 1 dây dự phòng và cách LACP gộp 2 dây chạy song song',
        estimatedMinutes: 28,
        uetLink: 'Ứng dụng trực tiếp Cây khung nhỏ nhất Toán rời rạc UET.MAT1057 & UC Berkeley CS168',
        objectives: [
          'Hiểu rõ "Bão Broadcast" (Broadcast Storm): vì sao nối Switch thành vòng tròn mà không có TTL lại làm chết mạng ngay lập tức.',
          'Biết cách STP bầu 1 Switch làm Gốc (Root Bridge) và tự khóa 1 đầu dây dư thừa sang đèn màu cam (Blocked) để cắt vòng tròn.',
          'Biết cách bật Rapid-PVST+ (hội tụ 1-2s), PortFast + BPDU Guard cho cổng PC, và dùng LACP gộp 2-8 dây cáp nhân đôi tốc độ.'
        ],
        academicSources: [
          { label: 'UC Berkeley CS168 — Spanning Tree Protocol & Ethernet Loops', url: 'https://textbook.cs168.io/routing/stp.html' },
          { label: 'Loyola IntroNetworks — Ch. 2.4 Spanning Tree Algorithm', url: 'https://intronetworks.cs.luc.edu/current2/html/ethernet.html#spanning-tree-algorithm' },
          { label: 'Peterson & Davie — Ch. 3.1.2 Radia Perlman Spanning Tree', url: 'https://book.systemsapproach.org/internetworking/switching.html#spanning-tree-algorithm' }
        ],
        quickTerms: [
          { term: 'Broadcast Storm', short: 'Khi nối Switch thành vòng kín không có TTL, một gói Broadcast chạy lòng vòng tự nhân đôi liên tục hàng triệu lần/giây làm treo 100% CPU toàn bộ Switch!' },
          { term: 'STP (Spanning Tree)', short: 'Thuật toán thiên tài của TS. Radia Perlman: biến mạng hình vòng tròn thành "hình cây" bằng cách tạm khóa một đường dây dự phòng thành đèn cam.' },
          { term: 'Root Bridge', short: 'Chiếc Switch "Trưởng nhóm" làm gốc rễ cho cả cây khung mạng LAN (Switch có Priority nhỏ nhất thắng!). Nên luôn chọn Switch lõi mạnh nhất làm Root.' },
          { term: 'LACP EtherChannel', short: 'Công nghệ "bó đũa": gộp 2 đến 8 sợi dây cáp song song thành 1 ống duy nhất để STP không khóa bất kỳ dây nào, vừa nhân đôi tốc độ vừa dự phòng đứt 1 dây.' }
        ],
        analogy: {
          title: 'Ví dụ đời thường: Ngắt cầu giao dự phòng (STP) vs Bó hai làn xe thành cao tốc (LACP)',
          text: 'Trong hệ thống dây mạng thực tế, kỹ sư luôn muốn cắm dây dự phòng thành vòng tròn để lỡ đứt 1 sợi cáp mạng vẫn chạy. Nhưng Switch lại KHÔNG CÓ số đếm TTL như Router! Kết quả là chỉ 1 gói tin hỏi MAC chạy vòng quanh sẽ nhân bản đến vô tận và làm sập mạng trong vài giây (<strong>Broadcast Storm</strong>). Thuật toán <strong>STP</strong> giải quyết bằng cách tự động tìm chỗ ít dùng nhất để tạm khóa thành đèn cam dự phòng. Còn nếu giữa hai chiếc Switch bạn cắm 2 sợi cáp song song và muốn CẢ HAI sợi cùng truyền tin một lúc cho khỏe? Dùng <strong>LACP EtherChannel</strong> bó 2 sợi thành 1 kênh ảo duy nhất!'
        },
        walkthrough: {
          title: '4 bước STP biến tam giác Switch thành Cây không vòng lặp',
          steps: [
            { label: 'Bước 1', title: 'Các Switch tự gửi thư chào BPDU giới thiệu mình', detail: 'Mỗi 2 giây, SW1, SW2 và SW3 gửi bản tin BPDU ghi mã số Bridge ID của mình (Priority + MAC). Switch nào có số Priority nhỏ nhất sẽ được bầu làm Root Bridge (Gốc cây).', highlight: 'SW1 có Priority 24576 (nhỏ nhất) -> Trúng cử Root Bridge!' },
            { label: 'Bước 2', title: 'Các Switch phụ chọn 1 đường ngắn nhất về Root', detail: 'SW2 và SW3 đo chi phí (Cost) đường đi về SW1 (cáp 1Gbps có Cost = 4, cáp 100Mbps có Cost = 19). Cổng nối thẳng lên SW1 rẻ nhất (Cost 4) được chọn làm Root Port (Cổng chính).', highlight: 'SW2 & SW3 đều bật xanh cổng hướng thẳng về SW1' },
            { label: 'Bước 3', title: 'Xử lý đoạn dây nối ngang giữa SW2 và SW3', detail: 'Đoạn nối trực tiếp giữa SW2 và SW3 chính là cạnh khép kín tam giác gây vòng lặp! STP so sánh Priority/MAC của SW2 và SW3: bên nào số lớn hơn (SW3) phải tự khóa cổng của mình lại (đèn cam Blocked).', highlight: 'Đầu phía SW3 chuyển đèn CAM (Blocked) -> Hết vòng lặp!' },
            { label: 'Bước 4', title: 'Tự động cứu hộ khi đứt dây chính!', detail: 'Nếu dây giữa SW1 và SW3 bất ngờ bị chuột cắn đứt, sau 1–2 giây (với Rapid-PVST+), cổng cam trên SW3 tự động chuyển sang XANH cho dữ liệu chạy vòng qua SW2 về SW1!', highlight: 'Đứt cáp SW1–SW3 -> Cổng cam mở khóa thành XANH tức thì!' }
          ]
        },
        diagram: {
          width: 720,
          height: 220,
          caption: 'SW1 (Priority 24576 nhỏ nhất) làm Root Bridge; cạnh thừa nối SW2–SW3 bị khóa 1 đầu phía SW3 để cắt vòng lặp.',
          nodes: [
            { id: 'sw1', type: 'switch', label: 'SW1 (Root Bridge)', sub: 'Priority 24576 (All Green)', x: 360, y: 50 },
            { id: 'sw2', type: 'switch', label: 'SW2 (BID nhỏ hơn SW3)', sub: 'Priority 32768', x: 165, y: 170 },
            { id: 'sw3', type: 'switch', label: 'SW3', sub: 'Priority 32768 (1 Cổng Cam)', x: 555, y: 170 }
          ],
          links: [
            { from: 'sw1', to: 'sw2', label: 'Cost 4 (Xanh)' },
            { from: 'sw1', to: 'sw3', label: 'Cost 4 (Xanh)' },
            { from: 'sw2', to: 'sw3', label: 'Khóa đầu SW3 (Cam)', style: 'dashed' }
          ]
        },
        packetHeader: {
          title: 'Bên trong gói tin BPDU (35 Bytes — gửi mỗi 2 giây để dựng cây STP)',
          subtitle: 'Mọi Switch dựa vào 2 con số quan trọng nhất trong BPDU là Root ID và Root Path Cost.',
          fields: [
            { name: 'Protocol + Flags', size: '5 Bytes', tone: 'indigo', desc: 'Phiên bản STP cổ điển (0) hay RSTP nhanh (2) dùng cơ chế bắt tay hội tụ 1–2s.' },
            { name: 'Root Bridge ID', size: '8 Bytes', tone: 'blue', desc: 'Priority (mặc định 32768) + Địa chỉ MAC của Switch đang làm gốc. Nhỏ nhất là thắng!' },
            { name: 'Root Path Cost', size: '4 Bytes', tone: 'emerald', desc: 'Tổng chi phí tới Root: 100Mbps = 19, 1Gbps = 4, 10Gbps = 2.' },
            { name: 'Sender BID & Port ID', size: '10 Bytes', tone: 'amber', desc: 'Dùng phân thắng bại khi hai đường có tổng Cost bằng nhau.' }
          ]
        },
        sections: [
          {
            id: 'sec-1',
            heading: '1. Làm sao tự điều khiển được Root Bridge thay vì để STP chọn bừa?',
            sourceQuote: {
              citation: 'UC Berkeley CS168 — Spanning Tree Protocol Design',
              original: '"The bridges elect a single root bridge with the smallest Bridge ID. If left at default priority 32768, an old edge switch with a low MAC address could win and become an unintended traffic bottleneck."',
              translation: 'Các Switch bầu một Root Bridge có Bridge ID nhỏ nhất. Nếu để nguyên mức ưu tiên mặc định 32768, một chiếc Switch cũ rì ngoài rìa tình cờ có MAC nhỏ có thể thắng cử và biến thành nút thắt cổ chai cho toàn công ty.'
            },
            html: '<p>Vì giá trị Priority mặc định của mọi Switch Cisco đều bằng <code>32768</code>, nếu bạn không chỉnh tay thì chiếc Switch nhỏ nhất có địa chỉ MAC đầu nhỏ nhất sẽ làm trung tâm! Mọi lưu lượng trong tòa nhà bị ép chạy vòng qua nó rất chậm.</p><p><strong>Cách chỉnh chuẩn kỹ sư:</strong> Trên Core Switch mạnh nhất ở phòng Server, chỉ cần gõ 1 dòng <code>spanning-tree vlan 1 root primary</code> (Switch sẽ tự hạ Priority xuống 24576 nhỏ hơn tất cả các Switch khác), kèm lệnh <code>spanning-tree mode rapid-pvst</code> để mạng tự chuyển đường dự phòng chỉ mất 1–2 giây (thay vì 30–50 giây ở bản STP cổ điển).</p>',
            keyTakeaway: 'Luôn hạ Priority để chọn Core Switch làm Root Bridge và bật mode rapid-pvst.'
          },
          {
            id: 'sec-2',
            heading: '2. PortFast + BPDU Guard cho cổng PC & Gộp băng thông LACP',
            sourceQuote: {
              citation: 'IEEE 802.1w RSTP & IEEE 802.1AX Link Aggregation',
              original: '"PortFast allows edge ports connected to end stations to transition directly to forwarding, while LACP bundles parallel links into one logical Port-Channel immune to STP blocking."',
              translation: 'PortFast cho phép các cổng nối máy tính bỏ qua thời gian chờ để vào trạng thái chạy ngay, trong khi LACP gộp các liên kết song song thành một cổng logic duy nhất mà STP không bao giờ khóa.'
            },
            html: '<ul><li><strong>Bật PortFast + BPDU Guard trên cổng cắm PC:</strong> Mặc định mỗi lần bạn cắm dây vào máy tính, STP bắt cổng Switch chớp đèn cam chờ nghe ngóng mất 30 giây (dễ làm Windows xin IP thất bại và nhảy ra APIPA 169.254!). Gõ <code>spanning-tree portfast</code> giúp cổng xanh ngay lập tức; và gõ thêm <code>spanning-tree bpduguard enable</code> để tự động khóa cổng đó lại nếu ai đó cắm nhầm một Switch lậu vào ổ cắm văn phòng.</li><li><strong>Gộp 2–8 cáp bằng LACP EtherChannel:</strong> Khi cắm 2 sợi cáp nối trực tiếp giữa SW1 và SW2 để tăng băng thông 1Gbps thành 2Gbps, STP lại tưởng bị lặp vòng và khóa mất 1 sợi! Để chạy cả 2 sợi cùng lúc, chọn nhóm 2 cổng đó và gõ <code>channel-group 1 mode active</code> ở cả 2 Switch. Cả hai sợi lập tức hợp nhất thành cổng ảo <code>Port-Channel 1</code>!</li></ul>',
            keyTakeaway: 'Cổng cắm PC dùng cặp lệnh: PortFast + BPDU Guard. Nối nhiều dây giữa 2 Switch dùng: LACP mode active.'
          }
        ],
        cliPreview: [
          { cmd: 'SW-CORE(config)# spanning-tree mode rapid-pvst', desc: 'Chuyển sang Rapid-PVST+ (hội tụ nhanh 1–2 giây)' },
          { cmd: 'SW-CORE(config)# spanning-tree vlan 1 root primary', desc: 'Chỉ định Core Switch làm Root Bridge trung tâm' },
          { cmd: 'SW1(config-if-range)# spanning-tree portfast', desc: 'Chỉ bật trên cổng cắm PC để vào mạng ngay không phải chờ 30s' },
          { cmd: 'SW1(config-if-range)# spanning-tree bpduguard enable', desc: 'Khóa cổng nếu phát hiện ai cắm trộm Switch lạ' },
          { cmd: 'SW1(config-if-range)# channel-group 1 mode active', desc: 'Gộp các dây song song thành 1 đường LACP Port-Channel 1' },
          { cmd: 'SW1# show etherchannel summary', desc: 'Kiểm tra nhóm gộp có hiện chữ SU (hoạt động tốt) không' }
        ],
        commonMistakes: [
          'Bật nhầm PortFast trên cổng đang nối sang một Switch khác — có thể gây lặp gói tin sập mạng.',
          'Gộp EtherChannel LACP khi hai sợi dây bị cấu hình lệch nhau (ví dụ 1 dây Trunk, 1 dây Access).',
          'Quên chỉnh Priority khiến Switch yếu ngoài rìa vô tình làm Root Bridge.'
        ],
        linkedLabIds: ['lab-06'],
        quiz: [
          {
            question: 'Trong mạng gồm 3 Switch chạy STP: SW1 (Priority 24576), SW2 (Priority 32768), SW3 (Priority 32768). Chiếc Switch nào sẽ được bầu làm Root Bridge?',
            options: ['SW3', 'SW1 vì có Priority nhỏ nhất (24576)', 'Cả 3 cùng làm', 'Không chiếc nào'],
            correctIndex: 1,
            explanation: 'Nguyên tắc bầu Root Bridge của STP: Bridge ID nhỏ nhất luôn thắng (Priority 24576 < 32768).'
          },
          {
            question: 'Tại sao bạn nên cấu hình LACP EtherChannel khi nối 2 sợi cáp song song giữa SW1 và SW2?',
            options: [
              'Để không cần dùng địa chỉ IP nữa',
              'Để biến 2 sợi cáp thành 1 đường logic duy nhất: không bị STP khóa bớt 1 dây, nhân đôi tốc độ và vẫn dự phòng khi đứt 1 sợi',
              'Để tắt mật khẩu trên Switch',
              'Để chặn gói ARP'
            ],
            correctIndex: 1,
            explanation: 'STP nhìn thấy 2 dây rời sẽ khóa 1 dây để tránh lặp; gộp LACP biến chúng thành 1 cổng Port-Channel duy nhất để chạy cả hai.'
          }
        ]
      }
    ]
  };
})();
