(function () {
  'use strict';
  window.NetEng = window.NetEng || {};

  window.NetEng.Phase1 = {
    id: 'phase-1',
    order: 1,
    title: 'Module 1: Mạng Internet hoạt động thế nào? (Nền tảng & Chia địa chỉ IP)',
    uetTag: 'Chuẩn UC Berkeley CS168, Stanford CS144, UMass Kurose-Ross | UET.CN2042 HK1–HK2',
    description: 'Bắt đầu từ con số 0 tuyệt đối: hiểu cách một cú click mở web đi từ máy bạn qua dây cáp, Switch, Router ra Internet, giải mã địa chỉ IP nhị phân và làm chủ thuật toán chia mạng con CIDR/VLSM.',
    lessons: [
      {
        id: 'p1-l1',
        phaseId: 'phase-1',
        order: 1,
        title: 'Internet là gì? Cáp mạng, Switch, Router & Tại sao mạng bị lag (Độ trễ)',
        subtitle: 'Hiểu bản chất chia nhỏ dữ liệu thành từng gói (Packet Switching), phân biệt thiết bị mạng trong 5 phút và tính 4 nguyên nhân gây lag',
        estimatedMinutes: 25,
        uetLink: 'Chương 1 UET.CN2042 (Mạng máy tính) & CS168 UC Berkeley (Kiến trúc Internet)',
        objectives: [
          'Hiểu vì sao Internet cắt dữ liệu thành từng gói nhỏ (Packet Switching) thay vì nối một sợi dây riêng cho mỗi cuộc gọi.',
          'Phân biệt ngay bằng mắt thường: Card mạng (NIC), Switch (chia mạng trong phòng), Router (nối ra ngoài Internet) và các loại dây cáp.',
          'Biết mạng chậm (lag) thực sự đến từ 4 nguyên nhân nào, và vì sao nâng cấp gói cước 1 Gbps vẫn không giảm được Ping sang server Singapore.'
        ],
        academicSources: [
          { label: 'UC Berkeley CS168 — Statistical Multiplexing & Packet Switching', url: 'https://textbook.cs168.io/architecture/principles.html' },
          { label: 'UMass Kurose & Ross — Ch. 1.3–1.4 Delay, Loss & Throughput', url: 'https://gaia.cs.umass.edu/kurose_ross/lectures.php' },
          { label: 'MIT 6.033 — Modularity & Resource Sharing', url: 'https://ocw.mit.edu/courses/6-033-computer-system-engineering-spring-2018/' }
        ],
        quickTerms: [
          { term: 'Packet (Gói tin)', short: 'Thay vì gửi nguyên 1 file phim 1GB một cục, máy tính cắt nhỏ file ra thành hàng nghìn "phong bì" nặng ~1500 Byte gọi là Packet để gửi dần trên đường truyền.' },
          { term: 'Bandwidth (Băng thông - R)', short: 'Độ rộng của đường ống truyền dẫn, đo bằng bit/giây (Mbps, Gbps). Ống càng to thì đẩy 1 gói tin qua miệng ống càng nhanh.' },
          { term: 'Latency / Ping (Độ trễ)', short: 'Thời gian tính bằng mili-giây (ms) để 1 gói tin chạy từ máy bạn đến máy chủ (hoặc khứ hồi 2 chiều gọi là RTT). Game thủ cần Ping thấp!' },
          { term: 'Switch vs Router', short: 'Switch giống ổ chia mạng nhiều lỗ nối các máy trong CÙNG 1 phòng; Router giống "người chỉ đường" đứng ở cửa nối phòng đó ra Internet.' }
        ],
        analogy: {
          title: 'Ví dụ đời thường: Dùng chung đường cao tốc (Packet) vs Đặt riêng cả làn xe (Circuit)',
          text: 'Điện thoại bàn ngày xưa dùng <strong>Chuyển mạch kênh (Circuit Switching)</strong>: khi bạn gọi cho bạn thân, tổng đài phải khóa riêng một đường dây nối từ nhà bạn sang nhà kia. Lúc hai người im lặng suy nghĩ, sợi dây vẫn bị chiếm không ai khác dùng được! Internet làm thông minh hơn: dùng <strong>Chuyển mạch gói (Packet Switching)</strong>. Mọi người cắt dữ liệu thành từng kiện hàng nhỏ (Packet), ghi địa chỉ người nhận lên vỏ rồi gửi chung trên cùng một mặt đường cao tốc. Ai lúc nào không gửi thì nhường mặt đường cho người khác ngay lập tức!'
        },
        walkthrough: {
          title: 'Xem chuyện gì xảy ra trong 50 mili-giây khi bạn bấm mở trang web',
          steps: [
            { label: 'Bước 1', title: 'Máy tính đóng gói yêu cầu', detail: 'Trình duyệt cắt yêu cầu "Cho tôi xem trang chủ uet.vnu.edu.vn" thành 1 gói tin nhỏ (Packet) dài khoảng 500 Byte (~4,000 bit) rồi đẩy qua Card mạng (NIC) vào dây cáp.', highlight: 'Máy bạn: Tạo gói L = 4,000 bit' },
            { label: 'Bước 2', title: 'Chạy qua Switch trong phòng', detail: 'Dây cáp cắm vào Switch 2960. Switch thấy gói tin là của nhà bạn đi ra ngoài, nó chuyển thẳng tới cổng nối sang Router chỉ trong vài phần triệu giây.', highlight: 'Switch LAN: Nối máy trong cùng phòng' },
            { label: 'Bước 3', title: 'Router đợi nhận đủ gói (Store-and-Forward)', detail: 'Router không vội đẩy từng bit lẻ tẻ đi ngay. Theo cơ chế Store-and-Forward, nó nhận ĐỦ cả 4,000 bit vào bộ nhớ đệm, kiểm tra xem có bị lỗi bit nào không rồi mới chọn đường đẩy ra mạng nhà mạng (ISP).', highlight: 'Router: Nhận đủ gói -> Kiểm lỗi -> Đẩy tiếp' },
            { label: 'Bước 4', title: 'Tín hiệu chạy qua cáp quang tới Server', detail: 'Xung ánh sáng laser chạy dọc sợi cáp quang Single-mode dưới biển với tốc độ ~200,000 km/s tới máy chủ ở Singapore. Tổng thời gian chờ xếp hàng, đẩy lên dây và chạy hết quãng đường chính là số Ping bạn thấy!', highlight: 'Tổng thời gian = d_proc + d_queue + d_trans + d_prop' }
          ]
        },
        diagram: {
          width: 740,
          height: 210,
          caption: 'Sơ đồ 1 mạng điển hình: Các máy tính trong phòng cắm vào Switch -> Switch cắm lên Router -> Router nối cáp quang ra ISP.',
          nodes: [
            { id: 'pc1', type: 'pc', label: 'PC Sinh viên', sub: 'Card mạng (NIC)', x: 85, y: 60 },
            { id: 'pc2', type: 'pc', label: 'Laptop', sub: 'Wi-Fi / Cáp UTP', x: 85, y: 155 },
            { id: 'sw1', type: 'switch', label: 'Switch 2960', sub: 'Gom máy cùng LAN', x: 265, y: 108 },
            { id: 'r1', type: 'router', label: 'Router 2911', sub: 'Cửa ngõ ra Internet', x: 455, y: 108 },
            { id: 'isp', type: 'cloud', label: 'Mạng ISP & Web', sub: 'Cáp quang đường dài', x: 645, y: 108 }
          ],
          links: [
            { from: 'pc1', to: 'sw1', label: 'Cáp thẳng UTP' },
            { from: 'pc2', to: 'sw1', label: 'Cáp thẳng UTP' },
            { from: 'sw1', to: 'r1', label: 'Cáp thẳng UTP' },
            { from: 'r1', to: 'isp', label: 'Cáp quang SMF', style: 'dashed' }
          ]
        },
        packetHeader: {
          title: 'Bốn nguyên nhân gây lag tại mỗi Router (Kurose & Ross — Nodal Delay)',
          subtitle: 'Mỗi chặng đi qua Router chịu tổng độ trễ: d_nodal = d_proc + d_queue + d_trans + d_prop',
          fields: [
            { name: '1. Xử lý (d_proc)', size: 'Vài micro-giây', tone: 'blue', desc: 'Router đọc địa chỉ trên vỏ gói tin và tra bảng xem phải đẩy ra cổng nào.' },
            { name: '2. Xếp hàng (d_queue)', size: 'Biến thiên (ms)', tone: 'amber', desc: 'Giờ cao điểm nhiều gói tin tới cùng lúc phải xếp hàng chờ. Bộ đệm đầy -> rớt mạng (Packet Loss)!' },
            { name: '3. Đẩy lên dây (d_trans = L/R)', size: 'Kích thước / Tốc độ', tone: 'indigo', desc: 'Thời gian đẩy hết L bit của gói tin qua cổ chai tốc độ R bps. Tăng gói Internet sẽ giảm cái này.' },
            { name: '4. Chạy trên dây (d_prop = d/s)', size: 'Quãng đường / Ánh sáng', tone: 'emerald', desc: 'Thời gian tia sáng/điện chạy hết chiều dài cáp d với vận tốc s ≈ 2×10^8 m/s.' }
          ]
        },
        sections: [
          {
            id: 'sec-1',
            heading: '1. Tại sao mọi mạng hiện đại đều dùng Chuyển mạch gói (Packet Switching)?',
            sourceQuote: {
              citation: 'UC Berkeley CS168 — Architecture & Statistical Multiplexing',
              original: '"Packet switching enables statistical multiplexing: links are shared dynamically on demand across all active flows, avoiding wasted idle capacity inherent to circuit switching."',
              translation: 'Chuyển mạch gói cho phép ghép kênh thống kê (statistical multiplexing): các đường truyền được chia sẻ linh hoạt theo nhu cầu giữa mọi luồng dữ liệu đang chạy, tránh lãng phí băng thông lúc người dùng im lặng như ở chuyển mạch kênh.'
            },
            html: '<p><strong>Tại sao cần hiểu điều này?</strong> Nếu bạn mở 10 tab trình duyệt cùng lúc (YouTube, Chat, Google Docs), máy tính không cần lắp 10 sợi dây cáp riêng. Tất cả được cắt nhỏ thành từng <em>Packet</em> đi chung trên 1 sợi cáp.</p><p><strong>Cơ chế Store-and-Forward tại Router:</strong> Khi một gói tin chạy tới Router, Router bắt buộc phải thu đủ toàn bộ gói tin (từ bit đầu đến bit cuối) rồi mới kiểm tra lỗi và đẩy sang chặng kế tiếp. Giả sử một gói tin dài <code>L = 12,000 bit</code> (1.5 KB) đi qua đường truyền tốc độ <code>R = 100 Mbps</code> (100,000,000 bit/giây), thì riêng thời gian đẩy cả gói tin ra khỏi cổng Router là:</p><ul><li><code>d_trans = L / R = 12,000 / 100,000,000 = 0.00012 giây = 0.12 ms</code>.</li><li>Nhưng nếu quãng đường từ Hà Nội đi Singapore dài <code>d = 2,000 km</code> (2,000,000 mét) và tốc độ ánh sáng trong sợi thủy tinh là <code>s = 200,000,000 m/s</code>, thì thời gian tín hiệu chạy hết dây là <code>d_prop = d / s = 2,000,000 / 200,000,000 = 10 ms</code>!</li></ul><p><strong>Bài học thực tế:</strong> Đó là lý do dù bạn nâng cấp gói Internet nhà mình từ 100 Mbps lên 1,000 Mbps (1 Gbps), thời gian <em>tải file phim (Throughput)</em> nhanh hơn rõ rệt, nhưng <em>độ trễ Ping</em> sang máy chủ nước ngoài hầu như không đổi (vì bị giới hạn bởi vận tốc ánh sáng <code>d/s</code> và hàng đợi nghẽn giờ cao điểm).</p>',
            keyTakeaway: 'Nâng tốc độ gói cước (R) giúp tải file nhanh và giảm thời gian đẩy gói L/R, nhưng không thắng được khoảng cách địa lý d/s.'
          },
          {
            id: 'sec-2',
            heading: '2. Phân biệt 5 thiết bị mạng bạn sẽ gặp hàng ngày',
            sourceQuote: {
              citation: 'Peterson & Davie, Computer Networks: A Systems Approach, Ch. 3.1',
              original: '"Switches operate at the link layer by forwarding frames based on MAC addresses, whereas routers operate at the network layer by forwarding packets based on IP addresses across heterogeneous networks."',
              translation: 'Switch hoạt động ở tầng liên kết dữ liệu để chuyển khung tin theo địa chỉ MAC trong nội bộ mạng, còn Router hoạt động ở tầng mạng để định tuyến gói tin theo địa chỉ IP xuyên qua nhiều mạng khác nhau.'
            },
            html: '<p>Người mới rất hay nhầm giữa Modem Wi-Fi ở nhà (thường tích hợp 3-trong-1) với thiết bị chuyên dụng trong doanh nghiệp. Thực tế mỗi thiết bị đảm nhận một vai trò rõ ràng:</p><ul><li><strong>1. NIC (Card mạng):</strong> Cổng cắm dây LAN hoặc chip Wi-Fi gắn sẵn trong laptop/PC. Mỗi card mạng được nhà sản xuất khắc cứng 1 mã số định danh gọi là <strong>địa chỉ MAC</strong>.</li><li><strong>2. Hub (Thiết bị chia ngã ba đời cũ — Đã bỏ):</strong> Hễ nhận tín hiệu từ 1 cổng là nhân bản gửi mù quáng sang TẤT CẢ các cổng khác, gây đụng độ (collision) và chậm mạng.</li><li><strong>3. Switch (Bộ chuyển mạch — Dùng trong mọi LAN hiện đại):</strong> Thông minh hơn Hub rất nhiều. Nó tự nhớ máy nào cắm ở lỗ nào và chỉ chuyển dữ liệu đến ĐÚNG người nhận, cho phép nhiều cặp máy nói chuyện đồng thời hết tốc lực.</li><li><strong>4. Router (Bộ định tuyến — Nối nhiều mạng lại với nhau):</strong> Nếu Switch nối 30 máy trong phòng Lab A, thì Router đứng ở cửa nối phòng Lab A sang phòng Lab B và nối thẳng ra Internet. Router đọc <strong>địa chỉ IP</strong> trên gói tin để chọn đường đi ngắn nhất.</li><li><strong>5. Access Point (AP) &amp; Firewall:</strong> AP phát sóng Wi-Fi nối thiết bị di động vào mạng dây Switch; Firewall giống bảo vệ kiểm tra chặn các truy cập độc hại từ bên ngoài.</li></ul>',
            keyTakeaway: 'Switch gom các máy trong CÙNG mạng (dùng MAC); Router nối NHIỀU mạng khác nhau lại (dùng IP).'
          },
          {
            id: 'sec-3',
            heading: '3. Chọn đúng dây cáp mạng & Đừng nhầm Mbps với MB/s',
            sourceQuote: {
              citation: 'Loyola University Chicago IntroNetworks, Ch. 1.2 & Ch. 2 (Physical Media)',
              original: '"Unshielded Twisted Pair (UTP) Category 5e/6 cabling supports Gigabit Ethernet up to 100 meters, while single-mode optical fiber uses laser light for long-haul transmissions spanning tens of kilometers."',
              translation: 'Cáp đồng xoắn đôi UTP Cat5e/Cat6 chạy tốc độ Gigabit tối đa 100 mét, trong khi cáp quang Single-mode dùng tia laser để truyền xuyên hàng chục kilomet.'
            },
            html: '<p>Khi làm bài trên phần mềm giả lập Cisco Packet Tracer hoặc đi bấm dây ngoài đời, bạn chỉ cần nhớ 4 loại dây sau:</p><div class="data-table-wrap"><table class="data-table"><thead><tr><th>Loại dây cáp</th><th>Đặc điểm dễ nhớ</th><th>Khi nào chọn?</th></tr></thead><tbody><tr><td><strong>Cáp thẳng (Straight-Through)</strong></td><td>Dây đồng xanh/trắng đầu RJ45 thông dụng, dài tối đa <strong>100 mét</strong>.</td><td>Nối hai thiết bị <strong>KHÁC loại</strong>: PC ↔ Switch, Switch ↔ Router.</td></tr><tr><td><strong>Cáp chéo (Cross-Over)</strong></td><td>Đảo dây phát sang dây nhận ở hai đầu.</td><td>Nối hai thiết bị <strong>CÙNG nhóm</strong>: PC ↔ PC, Switch ↔ Switch, Router ↔ Router (trừ khi thiết bị có Auto-MDIX tự đảo).</td></tr><tr><td><strong>Cáp Console (Xanh dương)</strong></td><td>Đầu phẳng nối vào cổng ghi chữ <code>Console</code>.</td><td>Dây kỹ thuật cắm từ Laptop vào Router/Switch mới tinh để gõ lệnh cài đặt ban đầu (không truyền Internet).</td></tr><tr><td><strong>Cáp quang (Fiber SMF vs MMF)</strong></td><td>Truyền bằng ánh sáng, không nhiễu điện từ.</td><td><strong>Multi-mode (MMF)</strong> đi vài trăm mét trong tòa nhà; <strong>Single-mode (SMF)</strong> dùng tia Laser nối vài chục km giữa các tỉnh/ISP.</td></tr></tbody></table></div><p><strong>Mẹo quy đổi tốc độ Internet (cực hay nhầm):</strong> Nhà mạng quảng cáo gói cước theo đơn vị <strong>bit/giây</strong> (<code>Mbps</code> = Megabit/s), còn trình duyệt khi tải game lại hiện tốc độ theo <strong>Byte/giây</strong> (<code>MB/s</code> = MegaByte/s). Vì <strong>1 Byte = 8 bit</strong>, bạn chỉ cần <strong>chia cho 8</strong>! Ví dụ lắp mạng <code>240 Mbps</code> thì tốc độ tải file tối đa khoảng <code>240 / 8 = 30 MB/s</code>.</p>',
            keyTakeaway: 'Cáp đồng tối đa 100m (khác loại dùng cáp thẳng, cùng loại dùng cáp chéo); muốn đổi Mbps sang MB/s hãy chia cho 8.'
          }
        ],
        cliPreview: [
          { cmd: 'ipconfig /all', desc: '[Windows] Mở Command Prompt xem địa chỉ MAC (Physical Address) và IP máy tính' },
          { cmd: 'ping -n 4 8.8.8.8', desc: 'Gửi 4 gói tin thử sang máy chủ Google xem tổng độ trễ Ping (ms) và có rớt gói không' }
        ],
        commonMistakes: [
          'Nhầm giữa tốc độ đẩy gói lên dây (L/R) với thời gian tín hiệu chạy hết chiều dài cáp (d/s).',
          'Thấy gói Internet 160 Mbps mà tải chỉ được 20 MB/s rồi gọi tổng đài khiếu nại (thực ra 160 / 8 = 20 MB/s là đúng đủ tốc độ!).',
          'Trong Packet Tracer, lấy nhầm dây Console màu xanh dương cắm vào cổng mạng FastEthernet/GigabitEthernet.'
        ],
        linkedLabIds: ['lab-00', 'lab-01'],
        quiz: [
          {
            question: 'Một gói tin dài L = 8,000 bit đi qua đường truyền tốc độ R = 10 Mbps (10^7 bps) dài d = 1,000 km (vận tốc tín hiệu s = 2×10^8 m/s). Độ trễ đẩy gói (L/R) và độ trễ chạy trên dây (d/s) lần lượt bằng bao nhiêu?',
            options: [
              'd_trans = 0.8 ms và d_prop = 5 ms',
              'd_trans = 5 ms và d_prop = 0.8 ms',
              'd_trans = 8 ms và d_prop = 50 ms',
              'd_trans = 0.8 ms và d_prop = 0.5 ms'
            ],
            correctIndex: 0,
            explanation: 'd_trans = 8,000 / 10,000,000 = 0.0008 s = 0.8 ms. d_prop = 1,000,000 / 200,000,000 = 0.005 s = 5 ms.'
          },
          {
            question: 'Bạn đăng ký gói cước Internet 400 Mbps cho phòng trọ. Tốc độ tải game lớn nhất trên lý thuyết tính bằng MegaByte/giây (MB/s) khoảng bao nhiêu?',
            options: ['400 MB/s', '50 MB/s', '3200 MB/s', '80 MB/s'],
            correctIndex: 1,
            explanation: '1 Byte = 8 bit, nên lấy 400 Mbps / 8 = 50 MB/s.'
          },
          {
            question: 'Trong Cisco Packet Tracer, bạn cần nối một máy tính PC với cổng Switch 2960. Loại dây cáp chuẩn bạn cần chọn là gì?',
            options: ['Cáp Console (xanh dương)', 'Cáp thẳng (Copper Straight-Through)', 'Cáp chéo (Copper Cross-Over)', 'Cáp quang SMF'],
            correctIndex: 1,
            explanation: 'PC và Switch là hai thiết bị khác loại nhau nên theo quy tắc chuẩn dùng dây đồng thẳng (Straight-Through).'
          }
        ]
      },
      {
        id: 'p1-l2',
        phaseId: 'phase-1',
        order: 2,
        title: 'Mô hình Phân tầng (OSI & TCP/IP) & Hành trình Gói tin bọc nhiều lớp vỏ',
        subtitle: 'Tại sao phải chia 5/7 tầng như hộp lồng hộp (Encapsulation), phân biệt cực dễ MAC vs IP vs Port và cách Wireshark nhận ra giao thức',
        estimatedMinutes: 25,
        uetLink: 'Chương 1 UET.CN2042, Stanford CS144 & MIT 6.033 (Modularity & Layering)',
        objectives: [
          'Hiểu nguyên lý chia lớp (Layering) mà MIT 6.033 và UC Berkeley CS168 giải thích: tại sao đổi Wi-Fi sang 4G mà Chrome vẫn chạy bình thường.',
          'Nhớ nhẹ nhàng 5 tầng thực tế của Internet (Physical → Link → Network → Transport → Application) và tên gọi gói tin ở mỗi tầng.',
          'Phân biệt rạch ròi 3 địa chỉ đi kèm mỗi gói tin: MAC (chặng ngắn), IP (điểm đầu-cuối) và Port (đúng ứng dụng).'
        ],
        academicSources: [
          { label: 'Stanford CS144 — The Internet Layering Model & Encapsulation', url: 'https://cs144.github.io/' },
          { label: 'Peterson & Davie — Ch. 1.3 Network Architecture (Protocol & Service)', url: 'https://book.systemsapproach.org/foundation/architecture.html' },
          { label: 'UC Berkeley CS168 — Layering & The Hourglass Architecture', url: 'https://textbook.cs168.io/architecture/layering.html' }
        ],
        quickTerms: [
          { term: 'Protocol (Giao thức)', short: 'Bộ luật giao tiếp quy định định dạng tin nhắn và thứ tự ai nói trước, ai trả lời sau giữa hai máy tính (ví dụ HTTP, TCP, IP).' },
          { term: 'Encapsulation (Đóng gói)', short: 'Quá trình dữ liệu đi từ trên xuống dưới: mỗi tầng dán thêm một "nhãn thông tin" (Header) của riêng mình bọc bên ngoài phần lõi.' },
          { term: 'MAC vs IP vs Port', short: 'IP = địa chỉ nhà (giữ nguyên từ Hà Nội tới Mỹ); MAC = biển số xe chặng hiện tại (đổi qua từng trạm); Port = số phòng của người nhận trong tòa nhà.' },
          { term: 'Demultiplexing', short: 'Cách máy nhận nhìn con số trên vỏ (EtherType, Protocol, Port) để biết đưa gói tin lên cho ứng dụng nào xử lý.' }
        ],
        analogy: {
          title: 'Ví dụ đời thường: Gửi chiếc bàn phím cơ từ Hà Nội vào TP.HCM bằng nhiều lớp bọc',
          text: 'Hãy tưởng tượng bạn (Application) viết một lá thư đặt hàng. Bạn bỏ thư vào hộp nhỏ ghi tên người nhận ở căn hộ số 443 (<strong>Transport Port 443</strong>). Hộp nhỏ đặt vào thùng carton lớn ghi địa chỉ gốc Hà Nội và đích TP.HCM (<strong>Network IP</strong>). Để giao hàng, thùng carton được chất lên xe tải chặng Hà Nội → Vinh có gắn biển vận đơn chặng 1 (<strong>Link MAC</strong>). Đến trạm trung chuyển Vinh (<strong>Router</strong>), nhân viên bóc vận đơn chặng 1 đi, nhìn địa chỉ TP.HCM trên thùng carton rồi dán vận đơn chặng 2 để đi tiếp — tuyệt đối không cần xé hộp thư bên trong!'
        },
        walkthrough: {
          title: 'Theo dõi một gói tin từ máy bạn đi qua 1 Switch và 1 Router tới Web Server',
          steps: [
            { label: 'Bước 1', title: 'Ứng dụng tạo dữ liệu & gắn Port (Tầng 5 → 4)', detail: 'Chrome tạo thông điệp "GET /index.html". Tầng Giao vận (TCP) bọc thêm Header chứa Port đích = 443 (HTTPS) và Port nguồn ngẫu nhiên = 52100. Cục này gọi là Segment.', highlight: 'Segment = TCP Header (Port 52100 -> 443) + Data' },
            { label: 'Bước 2', title: 'Gắn địa chỉ IP (Tầng 3)', detail: 'Tầng Mạng (IP) bọc thêm vỏ ngoài: IP Nguồn = máy bạn (192.168.1.10) và IP Đích = Web Server (93.184.216.34). Cục này gọi là Packet.', highlight: 'Packet = IP Header (192.168.1.10 -> 93.184.216.34) + Segment' },
            { label: 'Bước 3', title: 'Gắn địa chỉ MAC (Tầng 2) & đẩy lên dây (Tầng 1)', detail: 'Để đi được khỏi phòng LAN, Tầng Liên kết bọc vỏ ngoài cùng là Frame gồm MAC Nguồn = máy bạn, và MAC Đích = Router Gateway nhà bạn (không phải MAC của Web Server!).', highlight: 'Frame = MAC (Bạn -> Router) + Packet + Đuôi kiểm lỗi FCS' },
            { label: 'Bước 4', title: 'Router trung gian chỉ thay vỏ MAC, giữ nguyên IP', detail: 'Khi gói tin đến Router, Router vứt vỏ MAC cũ, nhìn vào IP Đích thấy đường ra ISP, rồi bọc cặp MAC MỚI cho chặng cáp tiếp theo. IP nguồn/đích và Port bên trong hoàn toàn giữ nguyên!', highlight: 'Qua Router: MAC ĐỔI mới | IP & Port GIỮ NGUYÊN' }
          ]
        },
        diagram: {
          width: 740,
          height: 225,
          caption: 'Đóng gói từ trên xuống dưới (Application -> Bits): càng xuống sâu càng có thêm lớp vỏ Header bao bên ngoài.',
          nodes: [
            { id: 'app', type: 'server', label: 'Tầng 5: Application', sub: 'Data (HTTP / DNS)', x: 90, y: 110 },
            { id: 'trans', type: 'pc', label: 'Tầng 4: Transport', sub: 'Segment (+Port)', x: 245, y: 110 },
            { id: 'net', type: 'router', label: 'Tầng 3: Network', sub: 'Packet (+IP)', x: 400, y: 110 },
            { id: 'dl', type: 'switch', label: 'Tầng 2: Link', sub: 'Frame (+MAC + FCS)', x: 555, y: 110 },
            { id: 'phy', type: 'cloud', label: 'Tầng 1: Physical', sub: 'Bits (Điện / Quang)', x: 685, y: 110 }
          ],
          links: [
            { from: 'app', to: 'trans', label: '+TCP/UDP' },
            { from: 'trans', to: 'net', label: '+IP Hdr' },
            { from: 'net', to: 'dl', label: '+MAC/FCS' },
            { from: 'dl', to: 'phy', label: '010110...' }
          ]
        },
        packetHeader: {
          title: 'Bên trong một Khung Ethernet hoàn chỉnh chạy trên dây cáp',
          subtitle: 'Mỗi lớp vỏ chứa đúng một con số "chìa khóa" chỉ dẫn máy nhận phải mở tiếp đưa lên tầng nào bên trên:',
          fields: [
            { name: 'Vỏ ngoài: MAC (Tầng 2)', size: '14 Bytes', tone: 'indigo', desc: 'MAC Đích (6B) + MAC Nguồn (6B) + EtherType (2B: 0x0800 báo bên trong là IPv4, 0x0806 là ARP).' },
            { name: 'Vỏ giữa: IPv4 (Tầng 3)', size: '20 Bytes', tone: 'blue', desc: 'IP Nguồn/Đích (8B) + Tuổi thọ TTL + Protocol (1B: 6 là TCP, 17 là UDP, 1 là Ping ICMP).' },
            { name: 'Vỏ trong: TCP (Tầng 4)', size: '20 Bytes', tone: 'emerald', desc: 'Port Nguồn + Port Đích (vd 443 = Web HTTPS, 22 = SSH, 53 = DNS).' },
            { name: 'Lõi dữ liệu (Tầng 5–7)', size: 'Tùy độ dài', tone: 'neutral', desc: 'Nội dung thật sự của bạn (tin nhắn chat, file ảnh, trang web HTML...).' },
            { name: 'Đuôi kiểm lỗi FCS (Tầng 2)', size: '4 Bytes', tone: 'amber', desc: 'Mã kiểm tra tổng (CRC-32) ở cuối cùng giúp phát hiện dây cáp bị nhiễu hỏng bit.' }
          ]
        },
        sections: [
          {
            id: 'sec-1',
            heading: '1. Tại sao cần chia mạng thành nhiều tầng? (Kiến trúc "Đồng hồ cát" Hourglass)',
            sourceQuote: {
              citation: 'UC Berkeley CS168 — The Narrow Waist / Hourglass Design of IP',
              original: '"Layering decomposes a complex networking problem into clean, independent modules. The Internet adopts an hourglass shape with IP as the thin waist—allowing any application above to run over any physical link below."',
              translation: 'Phân tầng chia nhỏ bài toán mạng phức tạp thành các mô-đun độc lập, sạch sẽ. Internet mang hình chiếc đồng hồ cát với giao thức IP làm phần eo thắt duy nhất — cho phép mọi ứng dụng bên trên chạy mượt trên bất kỳ công nghệ cáp hay sóng vô tuyến nào bên dưới.'
            },
            html: '<p><strong>Tại sao cần hiểu điều này?</strong> Nếu không có phân tầng, người viết app Zalo hay trình duyệt Chrome sẽ phải tự viết code cho từng loại card Wi-Fi, 4G, 5G và cáp quang khác nhau! Nhờ phân tầng (theo triết lý <em>Modularity</em> của MIT 6.033):</p><ul><li>Bạn rút dây LAN ra và chuyển sang Wi-Fi hay 5G (thay đổi Tầng 1 &amp; 2), ứng dụng bên trên ở Tầng 4 &amp; 5 vẫn chạy nguyên vẹn không cần sửa một dòng code nào.</li></ul><div class="data-table-wrap"><table class="data-table"><thead><tr><th>Mô hình 5 tầng (Internet / UET)</th><th>Mô hình 7 tầng OSI (Lý thuyết)</th><th>Tên gói tin (PDU)</th><th>Làm nhiệm vụ gì?</th></tr></thead><tbody><tr><td><strong>5. Application</strong></td><td>7. Application + 6. Presentation (mã hóa TLS) + 5. Session</td><td><strong>Data</strong></td><td>Ứng dụng bạn dùng hàng ngày: Chrome (HTTP/HTTPS), tìm tên miền (DNS), điều khiển từ xa (SSH).</td></tr><tr><td><strong>4. Transport</strong></td><td>4. Transport</td><td><strong>Segment</strong> (TCP)<br><strong>Datagram</strong> (UDP)</td><td>Đưa dữ liệu đến đúng ứng dụng qua <strong>Port</strong>; đảm bảo không mất dữ liệu (TCP) hoặc ưu tiên tốc độ (UDP).</td></tr><tr><td><strong>3. Network</strong></td><td>3. Network</td><td><strong>Packet</strong></td><td>Gắn địa chỉ <strong>IP</strong> và chọn đường đi xuyên qua các Router toàn cầu.</td></tr><tr><td><strong>2. Data Link</strong></td><td>2. Data Link</td><td><strong>Frame</strong></td><td>Chuyển gói tin giữa hai thiết bị cắm kề nhau bằng địa chỉ <strong>MAC</strong>, kiểm lỗi FCS.</td></tr><tr><td><strong>1. Physical</strong></td><td>1. Physical</td><td><strong>Bits</strong></td><td>Biến số 0 và 1 thành xung điện trong dây đồng, ánh sáng trong cáp quang, hoặc sóng Wi-Fi.</td></tr></tbody></table></div>',
            keyTakeaway: '5 tầng từ dưới lên nhớ theo tên gói tin: Bits (T1) → Frame (T2) → Packet (T3) → Segment (T4) → Data (T5).'
          },
          {
            id: 'sec-2',
            heading: '2. Tuyệt chiêu không bao giờ nhầm giữa MAC, IP và Port',
            sourceQuote: {
              citation: 'Stanford CS144 & UCLouvain CNP3 — Addressing Across Layers',
              original: '"Link-layer (MAC) addresses identify interfaces on the local wire and change at every router hop. Network-layer (IP) addresses identify endpoints globally, while Transport ports multiplex processes inside a single host."',
              translation: 'Địa chỉ tầng liên kết (MAC) chỉ định danh cổng mạng trên đoạn dây cục bộ và thay đổi qua từng trạm Router. Địa chỉ tầng mạng (IP) định danh máy trên toàn hệ thống, còn Port tầng giao vận phân tách các chương trình đang chạy bên trong cùng một máy tính.'
            },
            html: '<p>Đây là chỗ người mới dễ rối nhất. Hãy đối chiếu trực tiếp 3 loại địa chỉ:</p><ul><li><strong>MAC Address (48-bit, viết kiểu <code>00:1A:2B:3C:4D:5E</code>):</strong> Chỉ dùng để nói chuyện với <em>người hàng xóm cắm cùng mạng LAN với mình</em>. Khi bạn gửi gói tin ra Internet, MAC đích trên Frame không phải MAC của Google, mà là <strong>MAC của Router Default Gateway</strong> ngay tại nhà bạn!</li><li><strong>IP Address (32-bit, viết kiểu <code>192.168.1.10</code>):</strong> Địa chỉ bưu chính từ máy gửi đến máy đích, đi qua 15 Router dọc đường vẫn giữ nguyên đích đến (trừ khi đi qua NAT ở biên mạng sẽ học ở Module 3).</li><li><strong>Port Number (số từ 0 đến 65535):</strong> Cùng lúc máy tính bạn dùng 1 IP duy nhất để vừa xem YouTube, vừa nhắn tin Discord, vừa tải file. Làm sao máy tính biết gói nào trả về cho tab YouTube, gói nào trả về cho Discord? Nhờ số <strong>Port</strong> đi kèm mỗi kết nối!</li></ul>',
            keyTakeaway: 'Qua mỗi Router: địa chỉ MAC thay đổi theo từng chặng ngắn; địa chỉ IP & Port giữ nguyên mục tiêu đầu-cuối.'
          },
          {
            id: 'sec-3',
            heading: '3. Cách card mạng & Wireshark giải mã đúng từng lớp vỏ (Demultiplexing)',
            sourceQuote: {
              citation: 'IETF RFC 1122 — Host Requirements & Protocol Multiplexing',
              original: '"The EtherType field in the Ethernet frame identifies which network-layer protocol is encapsulated (0x0800 IPv4, 0x0806 ARP, 0x86DD IPv6); similarly, the IP Protocol field demultiplexes to Transport protocols."',
              translation: 'Trường EtherType trong khung Ethernet cho biết giao thức tầng mạng nào nằm bên trong (0x0800 là IPv4, 0x0806 là ARP, 0x86DD là IPv6); tương tự, trường Protocol trong gói IP chỉ đường lên tầng Giao vận (6 là TCP, 17 là UDP, 1 là ICMP).'
            },
            html: '<p>Khi một chuỗi byte thô chạy vào dây cáp, làm sao phần mềm máy tính biết đoạn byte nào là IPv4, TCP hay HTTPS? Nó nhìn đúng 3 con số chỉ đường nằm sẵn trong Header:</p><ul><li><strong>Tầng 2 nhìn lên Tầng 3 (<code>EtherType</code>):</strong> <code>0x0800</code> = IPv4, <code>0x0806</code> = ARP (hỏi MAC), <code>0x86DD</code> = IPv6.</li><li><strong>Tầng 3 nhìn lên Tầng 4 (<code>IP Protocol</code>):</strong> <code>1</code> = ICMP (lệnh Ping), <code>6</code> = TCP, <code>17</code> = UDP, <code>89</code> = OSPF.</li><li><strong>Tầng 4 nhìn lên Tầng 5 (<code>Port Đích</code>):</strong> <code>22</code> = SSH, <code>53</code> = DNS, <code>80</code> = HTTP, <code>443</code> = HTTPS.</li></ul>',
            keyTakeaway: 'Muốn bắt bệnh gói tin bằng Wireshark, hãy đọc 3 khóa chỉ đường: EtherType → IP Protocol → Port.'
          }
        ],
        cliPreview: [
          { cmd: 'Switch# show mac address-table', desc: 'Xem Switch đang nhớ địa chỉ MAC nào ở từng lỗ cắm (Tầng 2)' },
          { cmd: 'Router# show ip route', desc: 'Xem bản đồ các dải mạng IP mà Router dùng để chuyển gói tin (Tầng 3)' }
        ],
        commonMistakes: [
          'Tưởng máy tính gửi gói tới Google là đặt MAC đích thành MAC của máy chủ Google (sai — MAC đích luôn là Router Gateway gần nhất!).',
          'Nhầm tên gọi PDU: gọi khung Tầng 2 là Packet hoặc gọi gói Tầng 3 là Frame.',
          'Đếm ngược thứ tự 7 tầng OSI (Tầng 1 Vật lý nằm DƯỚI CÙNG, Tầng 7 Ứng dụng nằm TRÊN CÙNG).'
        ],
        linkedLabIds: ['lab-01'],
        quiz: [
          {
            question: 'Khi PC của bạn (192.168.1.10) mở trang web Google (142.250.199.14) qua Switch và Router Gateway nhà bạn, địa chỉ MAC ĐÍCH của khung Ethernet khi vừa rời khỏi dây cáp của PC là của ai?',
            options: [
              'MAC của máy chủ Google ở nước ngoài',
              'MAC của cổng LAN Switch',
              'MAC của cổng Router Gateway nhà bạn (192.168.1.1)',
              'MAC toàn số F (FF:FF:FF:FF:FF:FF)'
            ],
            correctIndex: 2,
            explanation: 'Địa chỉ MAC chỉ có giá trị trong đoạn mạng LAN hiện tại; để ra ngoài Internet, PC đặt MAC Đích là Router Default Gateway.'
          },
          {
            question: 'Khi gói tin đi xuyên qua 4 con Router liên tiếp trên Internet (không có NAT), cặp thông số nào thay đổi liên tục qua mỗi trạm, còn cặp nào giữ nguyên tới máy đích?',
            options: [
              'IP giữ nguyên; MAC đổi qua từng trạm (và TTL giảm đi 1)',
              'MAC giữ nguyên; IP đổi qua từng trạm',
              'Port ứng dụng đổi qua từng trạm',
              'Tất cả đều đổi'
            ],
            correctIndex: 0,
            explanation: 'Router tháo vỏ Frame L2 cũ, giảm TTL của IP đi 1, rồi bọc vỏ Frame với cặp MAC mới của chặng kế tiếp.'
          },
          {
            question: 'Con số EtherType = 0x0800 trong tiêu đề Ethernet Frame báo cho máy nhận biết phần dữ liệu bên trong là gì?',
            options: ['Gói tin IPv6', 'Bản tin hỏi MAC (ARP)', 'Gói tin IPv4', 'Dữ liệu âm thanh VoIP'],
            correctIndex: 2,
            explanation: '0x0800 là mã chuẩn IEEE cho IPv4; 0x0806 là ARP và 0x86DD là IPv6.'
          }
        ]
      },
      {
        id: 'p1-l3',
        phaseId: 'phase-1',
        order: 3,
        title: 'Giải mã Địa chỉ IPv4, Hệ Nhị phân từ A–Z & IP Nội bộ vs IP Công cộng',
        subtitle: 'Học đọc nhị phân 8-bit trong 2 phút, hiểu phép AND nhận diện "cùng xóm" hay "khác xóm", trường TTL trong IPv4 Header và dải IP Private',
        estimatedMinutes: 25,
        uetLink: 'Cốt lõi Chương 4 UET.CN2042, Stanford CS144 & Chuẩn IETF RFC 791 / 1918',
        objectives: [
          'Đổi dễ dàng mọi số từ 0–255 sang nhị phân 8-bit và ngược lại bằng bảng trọng số 128–64–32–16–8–4–2–1.',
          'Hiểu bản chất câu hỏi quan trọng nhất của máy tính: "IP kia có ở CÙNG mạng LAN với mình không?" thông qua Subnet Mask & phép AND.',
          'Đọc hiểu các trường chính trong tiêu đề IPv4 (RFC 791), đặc biệt là TTL (lệnh traceroute) và phân loại Private / Loopback / APIPA 169.254.'
        ],
        academicSources: [
          { label: 'Stanford CS144 — IPv4 Datagram & IP Addressing', url: 'https://cs144.github.io/' },
          { label: 'Loyola IntroNetworks — Ch. 9 IPv4 & Binary Operations', url: 'https://intronetworks.cs.luc.edu/current2/html/ipv4.html' },
          { label: 'IETF RFC 791 (IPv4) & RFC 1918 (Private IP Space)', url: 'https://www.rfc-editor.org/rfc/rfc1918' }
        ],
        quickTerms: [
          { term: 'Octet (Cụm 8 bit)', short: 'Địa chỉ IPv4 dài 32 bit, chia làm 4 cụm chấm nhau (vd 192.168.1.10). Mỗi cụm gồm 8 bit (giá trị 0–255) gọi là 1 Octet.' },
          { term: 'Subnet Mask', short: 'Mặt nạ đi kèm IP (vd 255.255.255.0) giúp máy tính biết phần nào của địa chỉ IP là "Tên đường" (Network), phần nào là "Số nhà" (Host).' },
          { term: 'TTL (Time To Live)', short: 'Số bước nhảy tối đa của gói tin (vd 64 hoặc 128). Qua mỗi Router trừ 1; về 0 là bị hủy ngay để tránh gói tin chạy vòng vèo mãi mãi.' },
          { term: 'Private vs Public IP', short: 'Private IP (192.168.x.x, 10.x.x.x, 172.16–31.x.x) dùng miễn phí nội bộ; Public IP là địa chỉ duy nhất toàn cầu do nhà mạng cấp.' }
        ],
        analogy: {
          title: 'Ví dụ đời thường: Tên đường + Số nhà & Chiếc vé đếm ngược TTL',
          text: 'Hãy nhìn địa chỉ IP <code>192.168.1.10</code> đi kèm Subnet Mask <code>255.255.255.0</code>. Giống như địa chỉ nhà "Đường Xuân Thủy, Số 10": phần bị Mask che bằng số <code>255</code> (<code>192.168.1</code>) chính là <strong>Tên Đường (Network ID)</strong>; phần ứng với số <code>0</code> (<code>.10</code>) là <strong>Số Nhà (Host ID)</strong>. Còn trường <strong>TTL</strong> giống như vé giới hạn số trạm xe buýt: đi qua 1 Router bị bấm lỗ trừ 1, hết vé (TTL=0) phải xuống xe ngay để không bao giờ kẹt vòng tròn trên mạng!'
        },
        walkthrough: {
          title: 'Cách máy tính tự hỏi "Bạn kia cùng đường với mình hay phải gửi qua Router?"',
          steps: [
            { label: 'Bước 1', title: 'Đổi Subnet Mask ra bit 1 và bit 0', detail: 'Với Subnet Mask 255.255.255.0 (/24): đổi sang nhị phân sẽ là 24 số 1 đứng trước (phần Tên Đường) và 8 số 0 đứng sau (phần Số Nhà).', highlight: 'Mask: 11111111 . 11111111 . 11111111 . 00000000' },
            { label: 'Bước 2', title: 'Thực hiện phép toán AND cho chính mình', detail: 'Lấy IP của mình (192.168.1.10) AND từng bit với Mask (bit nào AND với 1 thì giữ nguyên, AND với 0 thì thành 0) → ra Tên Đường của mình là 192.168.1.0.', highlight: '192.168.1.10 & 255.255.255.0 = 192.168.1.0' },
            { label: 'Bước 3', title: 'Thực hiện phép toán AND cho máy đích', detail: 'Muốn gửi tới 192.168.1.50? Làm phép AND với Mask → cũng ra 192.168.1.0! Giống hệt Tên Đường của mình => CÙNG MẠNG LAN! Gửi thẳng qua Switch (dùng ARP tìm MAC của .50).', highlight: '192.168.1.50 -> Cùng đường 192.168.1.0 -> Gửi thẳng!' },
            { label: 'Bước 4', title: 'Nếu khác Tên Đường -> Đẩy sang Gateway', detail: 'Nếu muốn gửi tới 8.8.8.8? Làm phép AND ra 8.8.8.0 (khác hoàn toàn 192.168.1.0) => KHÁC MẠNG! Máy tính không hỏi ARP 8.8.8.8 nữa mà gửi thẳng sang MAC của Router Default Gateway.', highlight: '8.8.8.8 -> Khác đường -> Đẩy tới Default Gateway' }
          ]
        },
        diagram: {
          width: 720,
          height: 195,
          caption: 'Cấu trúc 4 Octet của một địa chỉ IPv4 (192.168.1.10 với Mask /24): 3 Octet đầu là phần Mạng, Octet cuối là phần Máy.',
          nodes: [
            { id: 'o1', type: 'router', label: 'Octet 1: 192', sub: '11000000 (Mạng)', x: 105, y: 95 },
            { id: 'o2', type: 'router', label: 'Octet 2: 168', sub: '10101000 (Mạng)', x: 275, y: 95 },
            { id: 'o3', type: 'router', label: 'Octet 3: 1', sub: '00000001 (Mạng)', x: 445, y: 95 },
            { id: 'o4', type: 'pc', label: 'Octet 4: 10', sub: '00001010 (Số nhà)', x: 615, y: 95 }
          ],
          links: [
            { from: 'o1', to: 'o2', label: 'Mask 255' },
            { from: 'o2', to: 'o3', label: 'Mask 255' },
            { from: 'o3', to: 'o4', label: 'Ranh giới /24', style: 'dashed' }
          ]
        },
        packetHeader: {
          title: 'Bên trong Tiêu đề IPv4 (20 Bytes chuẩn RFC 791)',
          subtitle: 'Mỗi gói tin IPv4 mang theo 20 byte vỏ thông tin quan trọng nhất như sau:',
          fields: [
            { name: 'Version (4b) + IHL (4b)', size: '1 Byte', tone: 'blue', desc: 'Version = 4 báo hiệu IPv4. IHL = 5 cho biết phần vỏ dài đúng 5 hàng × 4B = 20 Bytes.' },
            { name: 'DSCP + Total Length', size: '3 Bytes', tone: 'neutral', desc: 'Mức ưu tiên QoS (cho gọi thoại/video) và tổng chiều dài cả gói (tối đa 1500B trên Ethernet).' },
            { name: 'ID + Flags + Frag Offset', size: '4 Bytes', tone: 'amber', desc: 'Dùng để cắt nhỏ (phân mảnh) gói tin nếu đi qua đường dây có giới hạn MTU nhỏ hơn.' },
            { name: 'TTL (Time To Live)', size: '1 Byte', tone: 'emerald', desc: 'Đếm số Router tối đa được đi qua (giảm 1 mỗi chặng). Cơ chế giúp lệnh tracert dò đường!' },
            { name: 'Protocol', size: '1 Byte', tone: 'indigo', desc: 'Báo phần ruột bên trong là giao thức nào: 1=ICMP (Ping), 6=TCP, 17=UDP.' },
            { name: 'Header Checksum', size: '2 Bytes', tone: 'neutral', desc: 'Kiểm lỗi riêng phần IP Header; Router phải tính lại ở mỗi chặng vì vừa trừ TTL đi 1.' },
            { name: 'Source & Dest IPv4', size: '8 Bytes', tone: 'blue', desc: 'IP 32-bit của người gửi (4 Byte) và IP 32-bit của người nhận (4 Byte).' }
          ]
        },
        sections: [
          {
            id: 'sec-1',
            heading: '1. Tự học Đổi Nhị phân 8-bit trong 2 phút (Không cần máy tính!)',
            sourceQuote: {
              citation: 'Loyola IntroNetworks, Ch. 9 — IPv4 Binary Representation',
              original: '"Each of the four dotted-decimal octets represents an 8-bit unsigned integer ranging from 0 (00000000) to 255 (11111111) using positional powers of 2: 128, 64, 32, 16, 8, 4, 2, 1."',
              translation: 'Mỗi số trong 4 cụm thập phân của IP đại diện cho một số nguyên 8-bit từ 0 (00000000) đến 255 (11111111) theo 8 trọng số lũy thừa của 2: 128, 64, 32, 16, 8, 4, 2, 1.'
            },
            html: '<p>Máy tính không hề hiểu số thập phân <code>192</code> hay <code>168</code> — nó chỉ nhìn thấy bit <code>0</code> và <code>1</code>. Để đổi bất kỳ số nào từ 0–255 sang nhị phân, bạn chỉ cần viết sẵn 8 ô trọng số giảm dần một nửa từ trái sang phải: <code>128 | 64 | 32 | 16 | 8 | 4 | 2 | 1</code>, rồi nhặt các ô cộng lại cho vừa đúng số đó (ô nào nhặt ghi <code>1</code>, không nhặt ghi <code>0</code>)!</p><div class="data-table-wrap"><table class="data-table"><thead><tr><th>Số cần đổi</th><th>128</th><th>64</th><th>32</th><th>16</th><th>8</th><th>4</th><th>2</th><th>1</th><th>Chuỗi Nhị phân</th></tr></thead><tbody><tr><td><strong>192</strong> (= 128 + 64)</td><td>1</td><td>1</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td><code>11000000</code></td></tr><tr><td><strong>168</strong> (= 128 + 32 + 8)</td><td>1</td><td>0</td><td>1</td><td>0</td><td>1</td><td>0</td><td>0</td><td>0</td><td><code>10101000</code></td></tr><tr><td><strong>75</strong> (= 64 + 8 + 2 + 1)</td><td>0</td><td>1</td><td>0</td><td>0</td><td>1</td><td>0</td><td>1</td><td>1</td><td><code>01001011</code></td></tr><tr><td><strong>240</strong> (= 128+64+32+16)</td><td>1</td><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td><td>0</td><td>0</td><td><code>11110000</code></td></tr></tbody></table></div><p><strong>Thực hành thử:</strong> Đổi <code>192</code>: <code>192 >= 128</code> nên bật bit 128 (còn 64); <code>64 >= 64</code> bật bit 64 (còn 0) → 6 bit còn lại bằng 0 → ngay lập tức ra <code>11000000</code>!</p>',
            keyTakeaway: 'Thuộc dãy 8 số 128-64-32-16-8-4-2-1 là bạn giải mã được mọi Subnet Mask và IP trên đời.'
          },
          {
            id: 'sec-2',
            heading: '2. Trường TTL trong IPv4 & Cách lệnh traceroute dò ra đường đi Internet',
            sourceQuote: {
              citation: 'IETF RFC 791 — Section 3.1 (Time to Live)',
              original: '"Time to Live: 8 bits. If this field contains the value zero, then the datagram must be destroyed. Each module that handles a datagram must decrease the TTL by at least one."',
              translation: 'Time to Live (8 bit): Nếu trường này về 0, gói tin bắt buộc phải bị hủy bỏ. Mỗi Router xử lý gói tin phải giảm TTL đi ít nhất 1.'
            },
            html: '<p><strong>Tại sao cần TTL?</strong> Giả sử hai con Router bị cấu hình sai trỏ đường vào nhau (A đẩy sang B, B đẩy lại A). Không có TTL, gói tin sẽ bay đi bay lại mãi mãi làm nghẽn chết mạng! Nhờ TTL (Windows mặc định <code>128</code>, Linux/macOS <code>64</code>), chỉ cần bay qua tối đa 64–128 chặng mà chưa tới đích là Router sẽ tự tiêu hủy nó.</p><p><strong>Mẹo thú vị của lệnh <code>tracert / traceroute</code>:</strong> Khi bạn chạy <code>tracert 8.8.8.8</code>, máy tính cố tình gửi gói thứ 1 với <code>TTL = 1</code> → chạm Router đầu tiên bị trừ về 0, Router hủy gói và gửi trả thông báo "Hết hạn rồi!" (<em>ICMP Time Exceeded</em>) kèm địa chỉ IP của chính nó! Tiếp đó máy gửi gói thứ 2 với <code>TTL = 2</code> → lộ mặt Router thứ 2... Cứ thế vẽ ra trọn vẹn từng trạm đường dây nối sang Google!</p>',
            keyTakeaway: 'TTL vừa chặn vòng lặp vô tận Tầng 3, vừa là mẹo giúp lệnh traceroute khám phá từng chặng Router.'
          },
          {
            id: 'sec-3',
            heading: '3. Phân biệt 3 dải IP Nội bộ (Private) & Dấu hiệu lỗi 169.254.x.x',
            sourceQuote: {
              citation: 'IETF RFC 1918 — Address Allocation for Private Internets',
              original: '"IANA has reserved three blocks of IP address space for private internets: 10.0.0.0/8, 172.16.0.0/12 (172.16.0.0 - 172.31.255.255), and 192.168.0.0/16."',
              translation: 'Tổ chức IANA dành riêng 3 khối địa chỉ IPv4 để dùng miễn phí trong các mạng nội bộ (không đi thẳng ra Internet công cộng nếu chưa qua NAT): 10.0.0.0/8, 172.16.0.0/12 và 192.168.0.0/16.'
            },
            html: '<p>Thế giới chỉ có khoảng 4.3 tỷ địa chỉ IPv4 cho hàng chục tỷ thiết bị, nên bạn không thể tự ý lấy IP của Google gắn cho máy nhà mình. Thay vào đó, mọi mạng LAN nội bộ đều dùng miễn phí một trong 3 dải <strong>Private IP</strong> sau:</p><ul><li><strong>Dải A (<code>10.0.0.0 – 10.255.255.255</code>, tức <code>10.0.0.0/8</code>):</strong> Rất rộng (~16 triệu IP), hay dùng ở tập đoàn lớn, Data Center, Cloud VPC.</li><li><strong>Dải B (<code>172.16.0.0 – 172.31.255.255</code>, tức <code>172.16.0.0/12</code>):</strong> Hay dùng ở trường đại học và mạng ảo Docker. <em>Chú ý bẫy thi:</em> từ <code>172.32.0.0</code> trở đi là IP Public, KHÔNG còn là Private!</li><li><strong>Dải C (<code>192.168.0.0 – 192.168.255.255</code>, tức <code>192.168.0.0/16</code>):</strong> Quen thuộc nhất ở modem gia đình và phòng lab.</li><li><strong>Hai địa chỉ đặc biệt cần nhớ:</strong> <code>127.0.0.1</code> (<strong>Loopback</strong> — luôn tự gọi lại chính máy mình để test card mạng) và <code>169.254.x.x</code> (<strong>APIPA</strong> — khi máy bật xin IP tự động mà mất liên lạc với Router/DHCP Server, Windows tự bịa ra IP này; thấy nó nghĩa là mạng đang lỗi!).</li></ul>',
            keyTakeaway: 'Ghi nhớ 3 dải Private (10.x, 172.16–31.x, 192.168.x) và dấu hiệu hỏng mạng APIPA 169.254.x.x.'
          }
        ],
        cliPreview: [
          { cmd: 'ping 127.0.0.1', desc: 'Tự kiểm tra card mạng máy mình có hoạt động bình thường không' },
          { cmd: 'tracert 8.8.8.8', desc: '[Windows] Xem máy bạn đi qua bao nhiêu trạm Router để tới Google' },
          { cmd: 'Router(config-if)# ip address 172.16.10.1 255.255.255.0', desc: 'Đặt IPv4 Private dải B lên cổng của Router Cisco' }
        ],
        commonMistakes: [
          'Nhầm 172.32.0.1 là địa chỉ nội bộ (Dải Private lớp B chỉ dừng ở 172.31.255.255).',
          'Thấy máy hiện IP 169.254.x.x tưởng máy đã vào được mạng (thực ra đó là APIPA báo lỗi không xin được IP từ Router!).',
          'Gán IP đầu tiên (Network ID) hoặc IP cuối cùng (Broadcast) làm IP cho máy tính cá nhân.'
        ],
        linkedLabIds: ['lab-01'],
        quiz: [
          {
            question: 'Số thập phân 192 đổi sang nhị phân 8-bit bằng bao nhiêu?',
            options: ['10101000', '11000000', '11100000', '10000001'],
            correctIndex: 1,
            explanation: '192 = 128 + 64, tức bật bit đầu tiên (128) và bit thứ hai (64), các bit còn lại = 0 -> 11000000.'
          },
          {
            question: 'Một ngày đẹp trời máy tính của bạn mất mạng, chạy ipconfig thấy hiện địa chỉ 169.254.45.12. Đây là dấu hiệu của hiện tượng gì?',
            options: [
              'Máy đã kết nối thành công với Google',
              'IP nội bộ Private bình thường của nhà mạng',
              'APIPA: Máy không liên lạc được với DHCP Server nên tự gán địa chỉ tạm',
              'Máy đã chuyển sang dùng IPv6'
            ],
            correctIndex: 2,
            explanation: '169.254.0.0/16 là dải APIPA (RFC 3927) được hệ điều hành tự gán khi gửi yêu cầu xin IP (DHCP Discover) mà không ai trả lời.'
          },
          {
            question: 'Địa chỉ nào dưới đây là Private IP hợp lệ theo chuẩn RFC 1918?',
            options: ['172.15.10.5', '172.20.10.5', '172.35.10.5', '192.169.1.5'],
            correctIndex: 1,
            explanation: 'Dải Private B từ 172.16.0.0 đến 172.31.255.255; do đó 172.20.10.5 nằm đúng trong dải.'
          }
        ]
      },
      {
        id: 'p1-l4',
        phaseId: 'phase-1',
        order: 4,
        title: 'Chia mạng con (Subnetting & VLSM) dễ như đếm bước & Làm quen IPv6',
        subtitle: 'Cách tính mạng con từ /24 đến /30 trong 15 giây bằng phương pháp "Bước nhảy" không cần đổi nhị phân dài dòng + hiểu IPv6 128-bit',
        estimatedMinutes: 30,
        uetLink: 'Kỹ năng bắt buộc của UET.CN2042, UC Berkeley CS168 (CIDR) & Kỳ thi CCNA',
        objectives: [
          'Hiểu TẠI SAO phải chia mạng con (chia một khu chung cư lớn thành từng tầng phòng ban riêng để khỏi nghẽn và bảo mật).',
          'Tính chuẩn 4 thông số (Network ID, Broadcast, IP đầu, IP cuối) cho bất kỳ CIDR nào bằng công thức Bước nhảy = 256 - Mask.',
          'Hiểu quy tắc vàng khi chia VLSM nhiều phòng ban (luôn xếp phòng ĐÔNG người nhất lên chia trước!) và quy tắc rút gọn IPv6.'
        ],
        academicSources: [
          { label: 'UC Berkeley CS168 — CIDR Addressing & Aggregation', url: 'https://textbook.cs168.io/routing/addressing.html' },
          { label: 'Loyola IntroNetworks — Ch. 9.4 Subnets & Ch. 8 IPv6', url: 'https://intronetworks.cs.luc.edu/current2/html/ipv6.html' },
          { label: 'IETF RFC 4632 (CIDR) & RFC 8200 (IPv6)', url: 'https://www.rfc-editor.org/rfc/rfc8200' }
        ],
        quickTerms: [
          { term: 'CIDR (/24, /26...)', short: 'Cách viết gọn thay cho Subnet Mask dài dòng. Số sau dấu gạch chéo (ví dụ /26) cho biết có đúng 26 bit đầu là bit Mạng (còn 32 - 26 = 6 bit cho máy).' },
          { term: 'Broadcast IP', short: 'Địa chỉ CUỐI CÙNG của mỗi mạng con (bit máy toàn số 1). Gửi tới IP này là loa phát thanh tới tất cả mọi máy trong mạng — không bao giờ gán cho PC!' },
          { term: 'VLSM', short: 'Kỹ thuật chia một dải mạng lớn thành nhiều mạng con kích thước KHÁC NHAU (phòng 50 máy nhận lô to, đường 2 Router nhận lô siêu nhỏ) để tiết kiệm IP.' },
          { term: 'IPv6 (128-bit)', short: 'Phiên bản IP thế hệ mới dài 128 bit viết bằng chữ Hexa (vd 2001:db8::1), giải quyết triệt để vấn đề hết IPv4 và không còn địa chỉ Broadcast.' }
        ],
        analogy: {
          title: 'Ví dụ đời thường: Chia bánh Pizza vừa miệng từng người (VLSM)',
          text: 'Công ty bạn có một dải IP <code>192.168.10.0/24</code> (256 địa chỉ). Nếu chia mỗi phòng 1 mạng <code>/24</code> thì nối hai con Router với nhau (chỉ cần đúng 2 IP!) lại tốn mất cả 254 IP bỏ không! Thay vào đó, kỹ thuật <strong>VLSM</strong> cắt dải IP thành từng khúc vừa vặn: phòng Kỹ thuật đông 55 người cắt miếng <strong>64 IP (<code>/26</code>)</strong>, phòng Hành chính 12 người cắt miếng <strong>16 IP (<code>/28</code>)</strong>, còn dây nối 2 Router cắt miếng tí hon chỉ <strong>4 IP (<code>/30</code>)</strong>!'
        },
        walkthrough: {
          title: 'Tính nhẩm 192.168.1.75/26 trong 4 bước (Ai cũng làm được!)',
          steps: [
            { label: 'Bước 1', title: 'Đổi /26 ra số ở Octet cuối', detail: '24 bit đầu là 255.255.255. Còn thừa 26 - 24 = 2 bit ở Octet thứ 4. Lấy 2 trọng số đầu tiên cộng lại: 128 + 64 = 192 → Mask = 255.255.255.192.', highlight: 'Octet thứ 4 của Mask = 192' },
            { label: 'Bước 2', title: 'Tìm "Bước nhảy" (Block Size)', detail: 'Lấy 256 trừ đi con số vừa tìm được: Bước nhảy = 256 - 192 = 64. Điều này nghĩa là cứ mỗi 64 số lại cắt thành một mạng con mới!', highlight: 'Bước nhảy = 64 -> Các mạng bắt đầu ở: .0, .64, .128, .192' },
            { label: 'Bước 3', title: 'Xem số 75 rơi vào khúc nào?', detail: 'Ta thấy 75 nằm gọn trong khúc từ 64 đến 127 (ngay trước mạng kế tiếp .128). Vậy số đầu khúc là 64, số cuối khúc là 127!', highlight: 'Network ID = 192.168.1.64 | Broadcast = 192.168.1.127' },
            { label: 'Bước 4', title: 'Đọc dải IP gán được cho máy tính', detail: 'Luôn bỏ số đầu (.64 = tên mạng) và số cuối (.127 = loa broadcast). Tất cả ở giữa (từ .65 đến .126, tổng 62 IP) gán thoải mái cho PC và Router!', highlight: 'Host dùng được: 192.168.1.65 → 192.168.1.126 (62 máy)' }
          ]
        },
        diagram: {
          width: 740,
          height: 210,
          caption: 'Quy hoạch VLSM từ 192.168.10.0/24: luôn xếp phòng ĐÔNG nhất chia trước để không bị hổng dải địa chỉ.',
          nodes: [
            { id: 'base', type: 'cloud', label: 'Mạng gốc /24', sub: '192.168.10.0 – .255', x: 110, y: 105 },
            { id: 's1', type: 'switch', label: '1. Kỹ thuật (/26)', sub: '.0 – .63 (62 máy)', x: 375, y: 40 },
            { id: 's2', type: 'switch', label: '2. Kế toán (/27)', sub: '.64 – .95 (30 máy)', x: 375, y: 108 },
            { id: 's3', type: 'router', label: '3. Link WAN (/30)', sub: '.96 – .99 (2 IP Router)', x: 375, y: 175 },
            { id: 'free', type: 'server', label: 'Phần dư để dành', sub: '.100 – .255 (156 IP)', x: 625, y: 108 }
          ],
          links: [
            { from: 'base', to: 's1', label: '64 IP' },
            { from: 'base', to: 's2', label: '32 IP' },
            { from: 'base', to: 's3', label: '4 IP' },
            { from: 's2', to: 'free', label: 'Liền mạch', style: 'dashed' }
          ]
        },
        packetHeader: {
          title: 'Tiêu đề IPv6 40 Bytes cố định (RFC 8200 — Tối giản để mạng chạy nhanh hơn IPv4)',
          subtitle: 'IPv6 bỏ hẳn phân mảnh dọc đường và bỏ Header Checksum giúp phần cứng Router xử lý gói tin nhanh gấp nhiều lần.',
          fields: [
            { name: 'Version (6) + Traffic Class', size: '1.5 Bytes', tone: 'blue', desc: 'Đánh số phiên bản 6 và độ ưu tiên gói tin QoS.' },
            { name: 'Flow Label', size: '2.5 Bytes', tone: 'indigo', desc: 'Nhận diện cùng một luồng video/âm thanh để Router không đánh lạc gói tin.' },
            { name: 'Payload Length', size: '2 Bytes', tone: 'neutral', desc: 'Kích thước phần dữ liệu phía sau 40 Byte tiêu đề.' },
            { name: 'Next Header + Hop Limit', size: '2 Bytes', tone: 'emerald', desc: 'Next Header = Protocol (TCP/UDP); Hop Limit chính là TTL mới.' },
            { name: 'Source IPv6 Address', size: '16 Bytes (128-bit)', tone: 'blue', desc: 'Địa chỉ 128-bit người gửi (gồm 8 cụm 4 ký tự Hexa).' },
            { name: 'Dest IPv6 Address', size: '16 Bytes (128-bit)', tone: 'blue', desc: 'Địa chỉ 128-bit người nhận.' }
          ]
        },
        sections: [
          {
            id: 'sec-1',
            heading: '1. Bảng vàng 7 CIDR bạn chỉ cần liếc mắt là chia xong Subnetting',
            sourceQuote: {
              citation: 'Loyola IntroNetworks, Ch. 9.4 — Classless IP Delivery & Subnets',
              original: '"If a subnet mask has k host bits (prefix length 32 - k), the block size is 2^k addresses; subtracting the network and broadcast addresses leaves 2^k - 2 usable host addresses."',
              translation: 'Nếu phần Host có k bit (tức CIDR = 32 - k), kích thước cả khối mạng là 2^k địa chỉ; trừ 2 địa chỉ đầu/cuối sẽ còn 2^k - 2 IP gán được cho thiết bị.'
            },
            html: '<p>Dưới đây là toàn bộ các mức CIDR hay dùng nhất trên mạng LAN văn phòng (từ /24 đến /30). Đừng học vẹt — hãy để ý quy luật: <strong>Mỗi lần tăng CIDR lên 1 (mượn thêm 1 bit), Bước nhảy và Số máy bị chia đôi!</strong></p><div class="data-table-wrap"><table class="data-table"><thead><tr><th>CIDR</th><th>Số bit Host (h)</th><th>Subnet Mask đuôi</th><th>Bước nhảy</th><th>Số máy dùng được (2^h - 2)</th><th>Thường dùng cho</th></tr></thead><tbody><tr><td><code>/24</code></td><td>8 bit</td><td>255.255.255.0</td><td>256</td><td><strong>254</strong></td><td>1 mạng văn phòng cỡ vừa</td></tr><tr><td><code>/25</code></td><td>7 bit</td><td>255.255.255.128</td><td>128</td><td><strong>126</strong></td><td>Chia đôi 1 mạng /24 thành 2 phòng</td></tr><tr><td><code>/26</code></td><td>6 bit</td><td>255.255.255.192</td><td>64</td><td><strong>62</strong></td><td>Phòng ban ~50 người</td></tr><tr><td><code>/27</code></td><td>5 bit</td><td>255.255.255.224</td><td>32</td><td><strong>30</strong></td><td>Phòng nhỏ ~20 người</td></tr><tr><td><code>/28</code></td><td>4 bit</td><td>255.255.255.240</td><td>16</td><td><strong>14</strong></td><td>Cụm Server nhỏ</td></tr><tr><td><code>/29</code></td><td>3 bit</td><td>255.255.255.248</td><td>8</td><td><strong>6</strong></td><td>Dải Public IP thuê từ nhà mạng</td></tr><tr><td><code>/30</code></td><td>2 bit</td><td>255.255.255.252</td><td>4</td><td><strong>2</strong></td><td>Dây nối thẳng 2 cổng Router</td></tr></tbody></table></div><p><strong>Ví dụ nâng cao với mạng to hơn (/22 — như <code>172.16.19.50/22</code>):</strong> Ở đây <code>/22</code> nằm ở <strong>Octet thứ 3</strong> (<code>8 + 8 + 6 = 22</code>). 6 bit đầu của Octet 3 = <code>128+64+32+16+8+4 = 252</code>. Vậy Bước nhảy ở Octet 3 là <code>256 - 252 = 4</code> (<code>.16, .20, .24...</code>). Số <code>19</code> nằm trong khối <code>.16 – .19</code>! Do đó Network = <code>172.16.16.0</code> và Broadcast = <code>172.16.19.255</code>!</p>',
            keyTakeaway: 'Tăng CIDR lên 1 thì số lượng IP giảm một nửa. Dùng ngay Công cụ Subnetting ở menu "Công cụ & CLI" để tự kiểm tra!'
          },
          {
            id: 'sec-2',
            heading: '2. Tại sao chia VLSM luôn phải chia từ phòng ĐÔNG nhất đến phòng ÍT nhất?',
            sourceQuote: {
              citation: 'IETF RFC 4632 — Section 3 (CIDR Block Alignment)',
              original: '"Every CIDR block of size 2^k must begin at an address that is an exact multiple of 2^k; otherwise the prefix cannot be represented by a contiguous bitmask."',
              translation: 'Mọi khối mạng con kích thước 2^k bắt buộc phải bắt đầu tại một con số chia hết cho 2^k; nếu không sẽ không thể biểu diễn bằng mặt nạ bit chuẩn.'
            },
            html: '<p>Hãy hình dung thực tế: Một khối kích thước <strong>64</strong> chỉ được phép bắt đầu ở các bội số của 64 (<code>.0, .64, .128, .192</code>). Nếu bạn lỡ cắt khối <strong>4</strong> (<code>.0 – .3</code>) cho 2 Router trước, thì phòng Kỹ thuật cần 64 IP không thể bắt đầu ở <code>.4</code> (vì 4 không chia hết cho 64!) mà buộc phải nhảy sang tận <code>.64</code> — làm vứt bỏ vô ích cả khúc 60 số từ <code>.4</code> đến <code>.63</code>! Sắp xếp phòng cần nhiều máy nhất lên trước giúp mọi mảnh ghép tự khớp khít hoàn toàn không bao giờ bỏ trống.</p>',
            keyTakeaway: 'Quy tắc VLSM không bao giờ sai: Xếp nhu cầu số máy GIẢM DẦN từ lớn xuống bé trước khi chia.'
          },
          {
            id: 'sec-3',
            heading: '3. Làm quen IPv6: Viết gọn sao cho đúng & 3 loại địa chỉ hay gặp',
            sourceQuote: {
              citation: 'IETF RFC 8200 & RFC 5952 — IPv6 Representation',
              original: '"IPv6 expands address length to 128 bits and removes broadcast addresses, relying instead on multicast (ff00::/8) and Neighbor Discovery."',
              translation: 'IPv6 mở rộng độ dài địa chỉ lên 128 bit và xóa bỏ hoàn toàn khái niệm địa chỉ Broadcast, thay bằng Multicast (ff00::/8).'
            },
            html: '<p>IPv6 dài 128 bit nên dùng hệ thập lục phân (<code>0–9, a–f</code>) chia làm 8 nhóm ngăn cách bởi dấu hai chấm <code>:</code>, ví dụ <code>2001:0db8:0000:0000:0000:0000:0000:0001</code>. Để dễ đọc, chuẩn RFC 5952 cho phép 2 quy tắc rút gọn cực đơn giản:</p><ul><li><strong>Quy tắc 1 (Xóa số 0 đứng đầu mỗi cụm):</strong> <code>0db8</code> thành <code>db8</code>; <code>0001</code> thành <code>1</code>.</li><li><strong>Quy tắc 2 (Gộp dãy số 0 liên tiếp bằng <code>::</code>):</strong> Toàn bộ các cụm toàn số 0 đứng liền nhau được thay bằng một cặp dấu <code>::</code> — <strong>nhưng chỉ được dùng 1 lần duy nhất</strong> trong cả địa chỉ (để máy tính còn suy ngược ra thiếu mấy cụm!). Kết quả địa chỉ trên gọn còn: <code>2001:db8::1</code>!</li><li><strong>3 đầu địa chỉ IPv6 hay gặp:</strong> <code>2000::/3</code> (Global Unicast — IP Public đi Internet), <code>fe80::/10</code> (Link-Local — tự sinh ở mỗi cổng để chạy nội bộ dây), và <code>::1</code> (Loopback tương đương 127.0.0.1).</li></ul>',
            keyTakeaway: 'Trong IPv6, dấu :: chỉ được xuất hiện tối đa 1 lần trong mỗi địa chỉ.'
          }
        ],
        cliPreview: [
          { cmd: 'R1(config-if)# ip address 192.168.10.1 255.255.255.192', desc: 'Đặt Gateway cho mạng /26 (62 máy sử dụng)' },
          { cmd: 'R1(config)# ipv6 unicast-routing', desc: 'Bật chế độ định tuyến IPv6 trên Router Cisco' },
          { cmd: 'R1(config-if)# ipv6 address 2001:db8:acad:1::1/64', desc: 'Gán địa chỉ IPv6 chuẩn /64 lên cổng Router' }
        ],
        commonMistakes: [
          'Đem phòng nhỏ đi chia VLSM trước phòng lớn dẫn tới không đủ chỗ hoặc lãng phí IP.',
          'Chia mạng /22 hay /21 nhưng lại cộng Bước nhảy nhầm vào Octet thứ 4 thay vì Octet thứ 3.',
          'Rút gọn IPv6 mà viết tới hai dấu :: trong cùng một địa chỉ.'
        ],
        linkedLabIds: ['lab-01', 'lab-07'],
        quiz: [
          {
            question: 'Một phòng ban cần cấp IP cho tối đa 28 máy tính. Ta nên chọn mặt nạ mạng con CIDR nào để vừa đủ dùng mà ít lãng phí IP nhất?',
            options: ['/26 (tối đa 62 máy)', '/27 (tối đa 30 máy)', '/28 (tối đa 14 máy)', '/29 (tối đa 6 máy)'],
            correctIndex: 1,
            explanation: '/28 chỉ đủ 14 máy (thiếu); /27 cho 2^5 - 2 = 30 máy dùng được (vừa đẹp cho 28 máy!).'
          },
          {
            question: 'Cho địa chỉ 192.168.1.140/27 (Mask 255.255.255.224). Network ID của mạng chứa IP này là gì?',
            options: ['192.168.1.0', '192.168.1.96', '192.168.1.128', '192.168.1.160'],
            correctIndex: 2,
            explanation: 'Bước nhảy = 256 - 224 = 32. Các mạng: .0, .32, .64, .96, .128, .160. Số 140 nằm giữa 128 và 159 -> Network = 192.168.1.128.'
          },
          {
            question: 'Cách rút gọn nào sau đây là SAI chuẩn RFC 5952 cho một địa chỉ IPv6?',
            options: ['2001:db8::1', 'fe80::20c:29ff:fe1a:2b3c', '2001::db8::1', '::1'],
            correctIndex: 2,
            explanation: '2001::db8::1 chứa hai lần dấu "::" là không hợp lệ vì máy tính không thể suy ra mỗi chỗ "::" thiếu bao nhiêu cụm số 0.'
          }
        ]
      }
    ]
  };
})();
