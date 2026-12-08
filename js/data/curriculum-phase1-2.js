(function () {
  'use strict';
  window.NetEng = window.NetEng || {};

  window.NetEng.PhasesPart1 = [
    {
      id: 'phase-1',
      order: 1,
      title: 'Phase 1: Nhập Môn Mạng Từ Con Số 0 & Quy Hoạch Địa Chỉ IP',
      uetTag: 'Song hành HK1 – HK2 UET (UET.COM1050, UET.MAT1057)',
      description: 'Dành cho người chưa biết gì: hiểu bản chất thiết bị mạng, mô hình OSI/TCP-IP qua ví dụ đời thường, đọc nhị phân trong 30 giây và làm chủ kỹ năng chia mạng con (Subnetting / VLSM).',
      lessons: [
        {
          id: 'p1-l1',
          phaseId: 'phase-1',
          order: 1,
          title: 'Mạng máy tính là gì? Thiết bị mạng & Cáp truyền dẫn',
          subtitle: 'Phân biệt Hub, Switch, Router, Access Point, Firewall và chọn đúng dây cáp LAN/Quang',
          estimatedMinutes: 20,
          uetLink: 'Nền tảng mở đầu cho môn UET.CN2042 (Mạng máy tính) và Vật lý đại cương 2 (UET.PHY1096)',
          analogy: {
            title: 'Ví dụ đời thường: Hệ thống giao thông & Bưu điện thành phố',
            text: 'Hãy tưởng tượng máy tính của bạn là một ngôi nhà, dữ liệu (ảnh, tin nhắn) là các bưu phẩm. Dây cáp mạng chính là con đường nhựa. Switch giống như bưu cục nội khu phố — nhìn đúng số nhà (địa chỉ MAC) để đưa thư trực tiếp tới đúng phòng, không gửi nhầm hàng xóm. Còn Router giống như trạm kiểm soát cửa ngõ giữa các thành phố — đọc tên Tỉnh/Thành phố (địa chỉ IP) để dẫn đường sang mạng khác hoặc ra Internet!'
          },
          diagram: {
            width: 720,
            height: 220,
            caption: 'Mô hình mạng cơ bản: PC nối Switch (nội bộ LAN) -> Router (ra liên mạng/Internet) -> Server từ xa.',
            nodes: [
              { id: 'pc1', type: 'pc', label: 'PC Sinh viên', sub: '192.168.1.10', x: 80, y: 65 },
              { id: 'pc2', type: 'pc', label: 'Laptop', sub: '192.168.1.11', x: 80, y: 155 },
              { id: 'sw1', type: 'switch', label: 'Switch 2960', sub: 'Chia cổng LAN', x: 250, y: 110 },
              { id: 'r1', type: 'router', label: 'Router 2911', sub: 'Cổng ra Internet', x: 420, y: 110 },
              { id: 'isp', type: 'cloud', label: 'Internet / ISP', sub: 'Mạng toàn cầu', x: 590, y: 110 }
            ],
            links: [
              { from: 'pc1', to: 'sw1', label: 'Cáp thẳng' },
              { from: 'pc2', to: 'sw1', label: 'Cáp thẳng' },
              { from: 'sw1', to: 'r1', label: 'Cáp thẳng' },
              { from: 'r1', to: 'isp', label: 'Cáp quang WAN', style: 'dashed' }
            ]
          },
          sections: [
            {
              heading: '1. Mạng máy tính (Computer Network) & Lịch sử thiết bị',
              html: '<p><strong>Mạng máy tính</strong> đơn giản là từ 2 thiết bị trở lên được kết nối với nhau (bằng dây hoặc sóng Wi-Fi) để chia sẻ dữ liệu, máy in và truy cập Internet.</p><ul><li><strong>NIC (Network Interface Card):</strong> Card mạng gắn trên máy tính/điện thoại. Mỗi NIC khi xuất xưởng được gắn cứng một mã định danh duy nhất toàn cầu gọi là <strong>địa chỉ MAC</strong> (giống số CCCD gắn chip).</li><li><strong>Hub (Thiết bị cổ đại, đã bỏ):</strong> Rất "ngây thơ" — nhận dữ liệu từ 1 cổng sẽ hét toáng lên phát bản sao cho TẤT CẢ các cổng khác, gây tắc nghẽn và mất bảo mật.</li><li><strong>Switch (Bộ chuyển mạch - Tầng 2):</strong> Rất thông minh — học thuộc địa chỉ MAC của từng máy cắm vào cổng nào, rồi chỉ gửi dữ liệu tới ĐÚNG cổng đích. Tạo nên mạng cục bộ <strong>LAN</strong> (Local Area Network).</li><li><strong>Router (Bộ định tuyến - Tầng 3):</strong> Đọc địa chỉ <strong>IP</strong> để nối các mạng LAN khác nhau lại (ví dụ: nối mạng trường UET sang mạng Google), tìm đường đi tối ưu nhất trên Internet.</li><li><strong>Access Point (AP):</strong> Điểm phát Wi-Fi, đóng vai trò cầu nối chuyển đổi tín hiệu không dây sang có dây đi vào Switch.</li><li><strong>Firewall (Tường lửa):</strong> Anh bảo vệ đứng gác ở cổng, kiểm tra gói tin nào hợp lệ mới cho vào mạng nội bộ.</li></ul>',
              keyTakeaway: 'Ghi nhớ nhanh: Switch kết nối các máy TRONG cùng một mạng LAN (dùng MAC). Router kết nối NHIỀU mạng khác nhau lại với nhau (dùng IP).'
            },
            {
              heading: '2. Phân biệt các loại dây cáp & Đơn vị tốc độ mạng (Mbps vs MB/s)',
              html: '<p>Người mới hay bị nhầm hai khái niệm cực cơ bản khi mua cáp hoặc xem gói cước nhà mạng:</p><div class="data-table-wrap"><table class="data-table"><thead><tr><th>Loại cáp</th><th>Đặc điểm & Khoảng cách</th><th>Ứng dụng thực tế</th></tr></thead><tbody><tr><td><strong>Cáp xoắn đôi UTP (Cat5e / Cat6 / Cat6a)</strong></td><td>8 lõi đồng xoắn thành 4 cặp, đầu bấm RJ45. Tối đa <strong>100 mét</strong>. Cat5e/Cat6 chạy 1 Gbps; Cat6a chạy 10 Gbps.</td><td>Nối PC vào Switch, Switch vào Router trong cùng tòa nhà.</td></tr><tr><td><strong>Cáp thẳng (Straight-Through) vs Cáp chéo (Crossover)</strong></td><td>Cáp thẳng nối 2 thiết bị <em>khác loại</em> (PC ↔ Switch, Switch ↔ Router). Cáp chéo nối 2 thiết bị <em>cùng loại</em> (PC ↔ PC, Switch ↔ Switch, Router ↔ Router). Thiết bị hiện đại có Auto-MDIX tự đảo, nhưng trong Packet Tracer vẫn cần nhớ!</td><td>Bài thi thực hành Cisco Packet Tracer & CCNA.</td></tr><tr><td><strong>Cáp Console (Xanh da trời)</strong></td><td>Đầu RJ45 nối vào cổng Console của Switch/Router, đầu kia USB nối vào Laptop.</td><td>Dùng để cắm trực tiếp cấu hình thiết bị Cisco mới bóc hộp chưa có IP.</td></tr><tr><td><strong>Cáp quang (Fiber Optic: SMF & MMF)</strong></td><td>Truyền bằng xung ánh sáng, không nhiễu điện từ. <strong>Multi-mode (MMF)</strong> màu cam/xanh ngọc đi vài trăm mét trong Data Center; <strong>Single-mode (SMF)</strong> màu vàng đi hàng chục km giữa các tỉnh.</td><td>Nối giữa các tòa nhà UET, mạng trục nhà mạng ISP.</td></tr></tbody></table></div><p><strong>Cẩn thận bẫy tốc độ mạng:</strong> Băng thông mạng tính bằng <strong>bit/giây (bps, Mbps, Gbps)</strong>, còn dung lượng file trên Windows tính bằng <strong>Byte (B, MB, GB)</strong>. Vì <code>1 Byte = 8 bits</code>, nên gói Internet <code>100 Mbps</code> thực tế tải file tối đa khoảng <code>100 / 8 = 12.5 MB/s</code>!</p>',
              keyTakeaway: '1 Byte = 8 bits. Luôn chia cho 8 khi quy đổi từ tốc độ mạng (Mbps) sang tốc độ tải file (MB/s).'
            },
            {
              heading: '3. Phân loại quy mô mạng: LAN, MAN, WAN & Client-Server',
              html: '<p>Dựa vào phạm vi địa lý, người ta chia mạng thành:</p><ul><li><strong>LAN (Local Area Network):</strong> Mạng nội bộ trong 1 phòng lab, 1 ngôi nhà hoặc 1 tòa nhà (tốc độ cao 1–10 Gbps, bạn tự quản lý).</li><li><strong>WAN (Wide Area Network):</strong> Mạng diện rộng kết nối nhiều mạng LAN ở các thành phố/quốc gia khác nhau qua hạ tầng nhà mạng (Viettel, VNPT, FPT).</li><li><strong>Mô hình Client – Server:</strong> Máy khách (Trình duyệt Chrome trên PC) gửi yêu cầu (Request) tới Máy chủ (Server UET đặt ở phòng máy), Server xử lý rồi trả trang web về (Response).</li></ul>',
              keyTakeaway: 'LAN là mạng nội bộ bạn làm chủ; WAN là mạng liên kết các khu vực xa nhau qua hạ tầng thuê từ nhà mạng (ISP).'
            }
          ],
          cliPreview: [
            { cmd: 'ipconfig /all', desc: 'Xem địa chỉ IP và địa chỉ MAC (Physical Address) của máy Windows' },
            { cmd: 'ping 8.8.8.8', desc: 'Kiểm tra máy của bạn có đi xuyên mạng ra được máy chủ DNS Google hay không' }
          ],
          commonMistakes: [
            'Nhầm lẫn giữa Hub (ngu ngốc phát tán mọi cổng) và Switch (thông minh gửi đúng cổng dựa vào MAC).',
            'Nhầm 100 Mbps với 100 MB/s khi tải file (quên chia cho 8).',
            'Cắm nhầm dây Console (dây cấu hình) vào cổng mạng LAN (FastEthernet/GigabitEthernet).'
          ],
          linkedLabIds: ['lab-00', 'lab-01'],
          quiz: [
            {
              question: 'Thiết bị nào đọc địa chỉ MAC để chuyển tiếp dữ liệu ĐÚNG cổng đích trong mạng LAN nội bộ?',
              options: ['Hub', 'Repeater', 'Switch', 'Dây cáp RJ45'],
              correctIndex: 2,
              explanation: 'Switch hoạt động ở tầng 2, học bảng địa chỉ MAC để gửi khung tin đúng tới cổng của máy đích thay vì phát cho tất cả như Hub.'
            },
            {
              question: 'Nhà bạn lắp gói cước Internet 160 Mbps. Tốc độ tải file lý thuyết tối đa hiển thị trên trình duyệt (tính bằng MB/s) là bao nhiêu?',
              options: ['160 MB/s', '80 MB/s', '20 MB/s', '16 MB/s'],
              correctIndex: 2,
              explanation: '1 Byte = 8 bits, do đó 160 Mbps / 8 = 20 MB/s.'
            },
            {
              question: 'Trên phần mềm Cisco Packet Tracer đời cũ (chưa bật Auto-MDIX), để nối trực tiếp hai Switch với nhau bạn cần chọn loại dây nào?',
              options: ['Cáp thẳng (Copper Straight-Through)', 'Cáp chéo (Copper Cross-Over)', 'Cáp Console', 'Cáp điện thoại'],
              correctIndex: 1,
              explanation: 'Quy tắc truyền thống: hai thiết bị cùng nhóm chức năng (Switch-Switch, Router-Router, PC-PC, Router-PC) dùng cáp chéo Cross-Over.'
            }
          ]
        },
        {
          id: 'p1-l2',
          phaseId: 'phase-1',
          order: 2,
          title: 'Mô hình OSI 7 tầng & TCP/IP 4 tầng: Quy trình đóng gói dữ liệu',
          subtitle: 'Hiểu bản chất giao thức mạng dễ như quy trình đặt hàng và đóng hộp giao hàng',
          estimatedMinutes: 25,
          uetLink: 'Trọng tâm Chương 1 của môn Mạng máy tính UET.CN2042 — câu hỏi thi cuối kỳ chắc chắn có!',
          analogy: {
            title: 'Ví dụ đời thường: Đặt một chiếc bàn phím cơ từ Hà Nội vào TP.HCM',
            text: 'Bạn viết thư tay kèm món quà (Tầng 7 Application). Bạn bỏ quà vào hộp xốp chống sốc có đánh số thứ tự "Hộp 1/2, Hộp 2/2" để người nhận kiểm đủ hàng (Tầng 4 Transport - TCP). Tiếp theo bạn bỏ vào thùng carton lớn dán nhãn "Người gửi: 144 Xuân Thủy -> Người nhận: Quận 1" (Tầng 3 Network - IP). Sau đó xe tải bưu cục địa phương đóng thêm mã vận đơn chuyến xe hiện tại (Tầng 2 Data Link - MAC) rồi lăn bánh trên đường cao tốc (Tầng 1 Physical - Bits). Khi tới nơi, người nhận bóc từng lớp vỏ theo chiều ngược lại!'
          },
          diagram: {
            width: 740,
            height: 230,
            caption: 'Quá trình Đóng gói (Encapsulation) từ trên xuống dưới ở máy gửi và Mở gói (Decapsulation) từ dưới lên ở máy nhận.',
            nodes: [
              { id: 'app', type: 'server', label: 'Tầng 7-5: Data', sub: 'HTTP, DNS, SSH', x: 100, y: 110 },
              { id: 'trans', type: 'pc', label: 'Tầng 4: Segment', sub: 'TCP/UDP + Port', x: 250, y: 110 },
              { id: 'net', type: 'router', label: 'Tầng 3: Packet', sub: 'IP Nguồn -> IP Đích', x: 400, y: 110 },
              { id: 'dl', type: 'switch', label: 'Tầng 2: Frame', sub: 'MAC + FCS', x: 550, y: 110 },
              { id: 'phy', type: 'cloud', label: 'Tầng 1: Bits', sub: '010101 (Điện/Quang)', x: 675, y: 110 }
            ],
            links: [
              { from: 'app', to: 'trans', label: '+TCP Hdr' },
              { from: 'trans', to: 'net', label: '+IP Hdr' },
              { from: 'net', to: 'dl', label: '+MAC/FCS' },
              { from: 'dl', to: 'phy', label: 'Mã hóa bit' }
            ]
          },
          sections: [
            {
              heading: '1. Tại sao cần chia thành 7 tầng (OSI) và 4 tầng (TCP/IP)?',
              html: '<p>Để kỹ sư mạng và lập trình viên không phải viết lại toàn bộ công nghệ từ đầu. Người làm trình duyệt Chrome (tầng 7) không cần quan tâm dữ liệu chạy qua dây đồng hay sóng Wi-Fi (tầng 1). Khi mạng hỏng, ta chỉ cần kiểm tra từng tầng từ 1 lên 7 là bắt đúng bệnh!</p><div class="data-table-wrap"><table class="data-table"><thead><tr><th>Tầng OSI (7 tầng)</th><th>Tương ứng TCP/IP</th><th>Đơn vị (PDU)</th><th>Nhiệm vụ & Thiết bị / Giao thức tiêu biểu</th></tr></thead><tbody><tr><td><strong>7. Application</strong><br><strong>6. Presentation</strong><br><strong>5. Session</strong></td><td><strong>Application</strong> (Ứng dụng)</td><td><strong>Data</strong> (Dữ liệu)</td><td>Giao tiếp người dùng, mã hóa TLS/SSL, nén dữ liệu. Giao thức: HTTP/HTTPS, DNS, DHCP, SSH, FTP.</td></tr><tr><td><strong>4. Transport</strong> (Giao vận)</td><td><strong>Transport</strong></td><td><strong>Segment</strong> (TCP)<br><strong>Datagram</strong> (UDP)</td><td>Phân mảnh dữ liệu, đảm bảo độ tin cậy (TCP) hoặc tốc độ cao (UDP), đánh dấu <strong>Số Port</strong> (ví dụ Port 443 là HTTPS) để đưa đúng vào app Chrome hay Zalo.</td></tr><tr><td><strong>3. Network</strong> (Mạng)</td><td><strong>Internet</strong></td><td><strong>Packet</strong> (Gói tin)</td><td>Đánh địa chỉ logic <strong>IP</strong> (Nguồn & Đích), tìm đường đi tối ưu liên mạng. Thiết bị: <strong>Router</strong>. Giao thức: IP, ICMP (ping), OSPF.</td></tr><tr><td><strong>2. Data Link</strong> (Liên kết dữ liệu)</td><td rowspan="2"><strong>Network Access</strong></td><td><strong>Frame</strong> (Khung)</td><td>Đánh địa chỉ vật lý <strong>MAC</strong>, kiểm tra lỗi khung tin bằng đuôi <strong>FCS (CRC)</strong>. Thiết bị: <strong>Switch</strong>, Card mạng NIC.</td></tr><tr><td><strong>1. Physical</strong> (Vật lý)</td><td><strong>Bits</strong> (0 và 1)</td><td>Biến bit 0/1 thành xung điện, ánh sáng hoặc sóng vô tuyến. Thiết bị: Cáp đồng, cáp quang, Hub, Repeater.</td></tr></tbody></table></div>',
              keyTakeaway: 'Mẹo nhớ thứ tự PDU từ tầng 4 xuống 1: "S-P-F-B" (Segment → Packet → Frame → Bits) — đọc lái là "Sắp Phải Bay"!'
            },
            {
              heading: '2. Phân biệt rõ 3 loại địa chỉ: MAC vs IP vs Port (Rất hay nhầm!)',
              html: '<p>Mỗi gói tin di chuyển trên Internet đều cần cả 3 loại địa chỉ này, mỗi loại có một chức năng riêng biệt:</p><ul><li><strong>Địa chỉ MAC (Tầng 2 - 48 bit Hexa, vd: <code>AA:BB:CC:11:22:33</code>):</strong> Chỉ dùng cho <strong>1 bước nhảy (hop-by-hop)</strong> từ máy bạn tới Switch hoặc tới Router kế tiếp. Khi gói tin đi qua Router sang mạng khác, phần đầu MAC sẽ bị bóc ra và thay bằng MAC mới của chặng tiếp theo!</li><li><strong>Địa chỉ IP (Tầng 3 - 32 bit, vd: <code>192.168.1.10</code>):</strong> Không đổi từ điểm xuất phát đầu tiên đến đích cuối cùng (trừ khi qua NAT). Giống địa chỉ nhà ghi cố định trên phong bì thư.</li><li><strong>Số Port (Tầng 4 - số 0 đến 65535, vd: <code>443</code>, <code>22</code>):</strong> Giống tên người nhận hoặc số phòng trong chung cư. Cùng 1 địa chỉ IP trên máy bạn nhưng mở 10 tab Chrome, YouTube, Discord — số Port giúp máy tính biết gói tin nào trả về cho Discord, gói nào trả về cho tab Google!</li></ul>',
              keyTakeaway: 'Địa chỉ IP đi suốt hành trình từ đầu đến cuối; địa chỉ MAC thay đổi theo từng chặng nhảy qua mỗi Router; số Port phân biệt ứng dụng đang chạy.'
            },
            {
              heading: '3. Đóng gói (Encapsulation) và Mở gói (Decapsulation)',
              html: '<p>Khi máy gửi nhấn Send: dữ liệu đi từ tầng 7 xuống tầng 1, mỗi tầng gắn thêm một mảnh tiêu đề (Header) chứa thông tin điều khiển của tầng đó (riêng tầng 2 gắn thêm cả đuôi <strong>FCS Trailer</strong> ở cuối để kiểm lỗi). Khi đi qua một Router trung gian trên đường, Router chỉ mở lên tới tầng 3 để xem IP đích, tra bảng định tuyến, rồi đóng lại Header tầng 2 mới (MAC của chặng tiếp theo) và đẩy đi tiếp. Chỉ khi đến tận máy đích thì dữ liệu mới được mở toàn bộ lên tới tầng 7.</p>',
              keyTakeaway: 'Router là thiết bị tầng 3 nên chỉ xử lý đến lớp IP Packet, không đọc nội dung ứng dụng tầng 7 (trừ Next-Gen Firewall).'
            }
          ],
          cliPreview: [
            { cmd: 'Switch# show mac address-table', desc: 'Quan sát hoạt động tầng 2: Switch ghi nhớ MAC nào nằm ở cổng nào' },
            { cmd: 'Router# show ip route', desc: 'Quan sát hoạt động tầng 3: Router tra bảng IP để quyết định đường đi cho Packet' }
          ],
          commonMistakes: [
            'Nhầm đơn vị dữ liệu: gọi nhầm thứ đi vào Switch là Packet (đúng là Frame) hoặc gọi thứ Router đọc là Frame (Router đọc IP Packet).',
            'Nghĩ rằng địa chỉ MAC đi xuyên qua Internet từ nhà bạn tới tận máy chủ Facebook (sai — MAC bị thay ở ngay Router nhà mạng đầu tiên!).',
            'Nhầm số thứ tự tầng OSI (tầng 1 nằm DƯỚI CÙNG là Physical, tầng 7 nằm TRÊN CÙNG là Application).'
          ],
          linkedLabIds: ['lab-01'],
          quiz: [
            {
              question: 'Khi bạn truy cập một trang web, dữ liệu đi qua 7 tầng OSI tại máy gửi. Thứ tự đơn vị dữ liệu (PDU) từ Tầng 4 xuống Tầng 1 là gì?',
              options: [
                'Frame → Packet → Segment → Bits',
                'Segment → Packet → Frame → Bits',
                'Packet → Segment → Bits → Frame',
                'Data → Frame → Packet → Segment'
              ],
              correctIndex: 1,
              explanation: 'Tầng 4 (Transport) tạo Segment, Tầng 3 (Network) bọc thành Packet, Tầng 2 (Data Link) bọc thành Frame, Tầng 1 chuyển thành Bits.'
            },
            {
              question: 'Khi một gói tin đi từ PC ở Hà Nội qua 5 con Router để tới Server ở Singapore, thành phần nào trên gói tin bị thay đổi sau mỗi lần đi qua 1 Router?',
              options: [
                'Địa chỉ IP đích',
                'Port đích (ví dụ 443)',
                'Địa chỉ MAC nguồn và MAC đích ở Header tầng 2',
                'Nội dung dữ liệu HTTP bên trong'
              ],
              correctIndex: 2,
              explanation: 'Địa chỉ MAC chỉ có ý nghĩa cục bộ trong từng phân đoạn mạng LAN. Mỗi Router sẽ tháo Header tầng 2 cũ và đóng Header tầng 2 mới cho chặng kế tiếp.'
            },
            {
              question: 'Đuôi FCS (Frame Check Sequence) dùng để phát hiện lỗi truyền dẫn nằm ở tầng nào của mô hình OSI?',
              options: ['Tầng 1 (Physical)', 'Tầng 2 (Data Link)', 'Tầng 3 (Network)', 'Tầng 4 (Transport)'],
              correctIndex: 1,
              explanation: 'Tầng 2 (Data Link) là tầng duy nhất vừa thêm Header (địa chỉ MAC) ở đầu vừa thêm Trailer (FCS) ở cuối khung Frame.'
            }
          ]
        },
        {
          id: 'p1-l3',
          phaseId: 'phase-1',
          order: 3,
          title: 'Đổi Nhị phân trong 30 giây & Giải phẫu địa chỉ IPv4',
          subtitle: 'Làm chủ hệ nhị phân 8-bit, phân biệt Network ID vs Host ID, Private IP và các dải địa chỉ đặc biệt',
          estimatedMinutes: 25,
          uetLink: 'Nền tảng bắt buộc để chia mạng con ở UET.CN2042 và tính toán bitmask trong môn UET.COM1050 / UET.CE2021',
          analogy: {
            title: 'Ví dụ đời thường: Số nhà và Tên đường',
            text: 'Một địa chỉ như "Số 144, Đường Xuân Thủy" gồm 2 phần: Tên đường (Phần Mạng - Network ID) và Số nhà (Phần Máy - Host ID). Trong cùng một con đường, mọi nhà đều chung phần tên đường nhưng số nhà phải khác nhau! Subnet Mask chính là cây kéo cắt đôi 32 bit IPv4 để biết phần nào là Tên đường, phần nào là Số nhà.'
          },
          diagram: {
            width: 720,
            height: 190,
            caption: 'Cấu trúc 32-bit của IPv4 192.168.1.10/24: 24 bit đầu là Network ID (màu xanh), 8 bit cuối là Host ID.',
            nodes: [
              { id: 'o1', type: 'router', label: 'Octet 1: 192', sub: '11000000 (Net)', x: 110, y: 95 },
              { id: 'o2', type: 'router', label: 'Octet 2: 168', sub: '10101000 (Net)', x: 280, y: 95 },
              { id: 'o3', type: 'router', label: 'Octet 3: 1', sub: '00000001 (Net)', x: 450, y: 95 },
              { id: 'o4', type: 'pc', label: 'Octet 4: 10', sub: '00001010 (Host)', x: 615, y: 95 }
            ],
            links: [
              { from: 'o1', to: 'o2', label: '.' },
              { from: 'o2', to: 'o3', label: '.' },
              { from: 'o3', to: 'o4', label: '| Ranh giới /24', style: 'dashed' }
            ]
          },
          sections: [
            {
              heading: '1. Tuyệt chiêu đổi Thập phân ↔ Nhị phân 8-bit không cần máy tính',
              html: '<p>Mỗi địa chỉ IPv4 dài <strong>32 bit</strong>, chia thành 4 cụm (gọi là <strong>4 Octet</strong>), mỗi Octet dài đúng <strong>8 bit</strong> (giá trị từ <code>0</code> đến <code>255</code>). Để đổi nhị phân cực nhanh, bạn chỉ cần thuộc lòng dãy 8 "quả cân" lũy thừa của 2 từ trái sang phải:</p><div class="data-table-wrap"><table class="data-table"><thead><tr><th>Vị trí bit</th><th>128</th><th>64</th><th>32</th><th>16</th><th>8</th><th>4</th><th>2</th><th>1</th></tr></thead><tbody><tr><td>Ví dụ số <strong>192</strong></td><td><strong>1</strong></td><td><strong>1</strong></td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr><tr><td>Ví dụ số <strong>168</strong></td><td><strong>1</strong></td><td>0</td><td><strong>1</strong></td><td>0</td><td><strong>1</strong></td><td>0</td><td>0</td><td>0</td></tr><tr><td>Ví dụ số <strong>255</strong></td><td><strong>1</strong></td><td><strong>1</strong></td><td><strong>1</strong></td><td><strong>1</strong></td><td><strong>1</strong></td><td><strong>1</strong></td><td><strong>1</strong></td><td><strong>1</strong></td></tr></tbody></table></div><p>Kiểm tra thử: <code>192 = 128 + 64</code> → viết <code>11000000</code>. Còn <code>168 = 128 + 32 + 8</code> → viết <code>10101000</code>. Cứ số nào lấy thì bật bit <strong>1</strong>, không lấy thì để bit <strong>0</strong>. Tập 5 lần là đổi trong 10 giây!</p>',
              keyTakeaway: 'Thuộc lòng dãy cân: 128 - 64 - 32 - 16 - 8 - 4 - 2 - 1 (tổng cả 8 số bằng 255).'
            },
            {
              heading: '2. Subnet Mask & Ký hiệu CIDR (/24, /16, /8)',
              html: '<p>Đứng một mình thì IP <code>192.168.1.10</code> là vô nghĩa nếu không đi kèm <strong>Subnet Mask</strong> (Mặt nạ mạng). Quy tắc cực kỳ đơn giản:</p><ul><li>Bit <strong>1</strong> liên tiếp trong Subnet Mask đánh dấu phần <strong>Network ID (Tên mạng)</strong>.</li><li>Bit <strong>0</strong> liên tiếp trong Subnet Mask đánh dấu phần <strong>Host ID (Số máy)</strong>.</li></ul><p>Ví dụ: Subnet Mask <code>255.255.255.0</code> đổi sang nhị phân có 24 số 1 liên tiếp (<code>11111111.11111111.11111111.00000000</code>), nên người ta viết tắt bằng ký hiệu <strong>CIDR</strong> là <code>/24</code> (có 24 bit mạng, còn lại <code>32 - 24 = 8</code> bit host).</p>',
              keyTakeaway: 'Số đứng sau dấu gạch chéo (ví dụ /24, /26) chính là tổng số bit 1 trong Subnet Mask.'
            },
            {
              heading: '3. Public IP vs Private IP (RFC 1918) & Các địa chỉ đặc biệt',
              html: '<p>Vì thế giới có hàng chục tỷ thiết bị mà IPv4 chỉ có khoảng 4.3 tỷ địa chỉ, người ta quy định 3 dải <strong>Private IP (IP nội bộ)</strong> dùng miễn phí trong mọi mạng LAN (tất cả nhà đều có thể dùng trùng <code>192.168.1.x</code> nhưng không thể đi thẳng ra Internet nếu thiếu NAT):</p><div class="data-table-wrap"><table class="data-table"><thead><tr><th>Phân loại</th><th>Dải địa chỉ IP</th><th>Ý nghĩa & Ghi chú</th></tr></thead><tbody><tr><td><strong>Private Lớp A</strong></td><td><code>10.0.0.0 – 10.255.255.255</code> (<code>10.0.0.0/8</code>)</td><td>Tập đoàn lớn, Data Center, Cloud VPC.</td></tr><tr><td><strong>Private Lớp B</strong></td><td><code>172.16.0.0 – 172.31.255.255</code> (<code>172.16.0.0/12</code>)</td><td>Trường đại học, mạng Docker mặc định, doanh nghiệp vừa.</td></tr><tr><td><strong>Private Lớp C</strong></td><td><code>192.168.0.0 – 192.168.255.255</code> (<code>192.168.0.0/16</code>)</td><td>Wi-Fi gia đình, văn phòng nhỏ, bài lab cơ bản.</td></tr><tr><td><strong>Loopback</strong></td><td><code>127.0.0.0/8</code> (thường dùng <code>127.0.0.1</code>)</td><td>Tự kiểm tra card mạng của chính máy mình (<code>localhost</code>).</td></tr><tr><td><strong>APIPA</strong></td><td><code>169.254.0.0/16</code></td><td>Windows tự bịa ra khi xin IP từ DHCP thất bại (dấu hiệu lỗi mạng!).</td></tr></tbody></table></div><p><strong>3 kiểu truyền tin trong IPv4:</strong> <strong>Unicast</strong> (1 gửi 1 — phổ biến nhất), <strong>Broadcast</strong> (1 gửi cho TẤT CẢ máy trong mạng LAN — địa chỉ cuối cùng của dải mạng), và <strong>Multicast</strong> (1 gửi cho 1 nhóm đăng ký nghe, dải <code>224.0.0.0/4</code>).</p>',
              keyTakeaway: 'Nếu thấy PC có IP bắt đầu bằng 169.254.x.x (APIPA), hãy kiểm tra ngay dây mạng hoặc DHCP Server vì PC không xin được IP!'
            }
          ],
          cliPreview: [
            { cmd: 'ping 127.0.0.1', desc: 'Kiểm tra ngăn xếp TCP/IP trên chính máy tính của bạn có hoạt động tốt không' },
            { cmd: 'Router(config-if)# ip address 192.168.10.1 255.255.255.0', desc: 'Gán IP và Subnet Mask /24 cho một cổng giao tiếp của Router Cisco' }
          ],
          commonMistakes: [
            'Nhầm dải Private lớp B là 172.16.0.0 – 172.255.255.255 (thực tế chỉ đến 172.31.255.255!).',
            'Gán địa chỉ Network ID (ví dụ .0) hoặc Broadcast (ví dụ .255) cho máy tính trong Packet Tracer — Cisco sẽ báo lỗi "Bad mask" ngay lập tức.',
            'Không hiểu rằng 192.168.1.10/24 và 192.168.2.10/24 là HAI MẠNG KHÁC NHAU không thể tự nói chuyện trực tiếp qua Switch nếu thiếu Router.'
          ],
          linkedLabIds: ['lab-01'],
          quiz: [
            {
              question: 'Số thập phân 224 đổi sang nhị phân 8-bit là giá trị nào sau đây?',
              options: ['11000000', '11100000', '11110000', '10100000'],
              correctIndex: 1,
              explanation: '128 + 64 + 32 = 224. Bật 3 bit đầu tiên thành 1, 5 bit sau là 0 => 11100000.'
            },
            {
              question: 'Địa chỉ nào sau đây thuộc dải Private IP (RFC 1918) hợp lệ dùng trong mạng nội bộ?',
              options: ['172.32.10.5', '192.169.1.1', '172.20.5.10', '11.0.0.1'],
              correctIndex: 2,
              explanation: 'Private lớp B chạy từ 172.16.0.0 đến 172.31.255.255, nên 172.20.5.10 hợp lệ.'
            },
            {
              question: 'Khi mở cmd gõ ipconfig thấy máy tính nhận IP 169.254.12.88, điều này có ý nghĩa gì?',
              options: [
                'Máy đã ra được Internet tốc độ cao',
                'Máy đang dùng địa chỉ APIPA do không liên lạc được với DHCP Server',
                'Máy đang dùng địa chỉ Loopback nội bộ',
                'Đây là địa chỉ Public IP của nhà mạng VNPT'
              ],
              correctIndex: 1,
              explanation: '169.254.0.0/16 là dải APIPA (Automatic Private IP Addressing) báo hiệu PC không nhận được phản hồi từ DHCP Server.'
            }
          ]
        },
        {
          id: 'p1-l4',
          phaseId: 'phase-1',
          order: 4,
          title: 'Tuyệt chiêu Chia mạng con (Subnetting / VLSM) & Nhập môn IPv6',
          subtitle: 'Tính nhanh Network ID, Broadcast, First/Last Host bằng phương pháp "Bước nhảy" & hiểu IPv6 128-bit',
          estimatedMinutes: 30,
          uetLink: 'Kỹ năng "ăn điểm tối đa" trong đề thi UET.CN2042 và mọi bài thi CCNA / phỏng vấn Network Engineer',
          analogy: {
            title: 'Ví dụ đời thường: Cắt chiếc bánh Pizza theo số người ăn thực tế',
            text: 'Giả sử bạn có 1 mạng /24 (254 địa chỉ IP) nhưng lại có 3 phòng ban: Phòng Kỹ thuật cần 50 IP, Phòng Kế toán cần 20 IP, và đường nối giữa 2 Router chỉ cần đúng 2 IP. Nếu chia đều mỗi phòng 1 mạng /24 sẽ lãng phí khổng lồ! Thay vào đó, VLSM (Variable Length Subnet Mask) cho phép bạn cắt miếng lớn (/26 cho 62 IP) cho phòng đông người và cắt miếng nhỏ xíu (/30 chỉ 2 IP) cho hai con Router nối nhau.'
          },
          diagram: {
            width: 740,
            height: 205,
            caption: 'Minh họa chia nhỏ dải 192.168.10.0/24 bằng VLSM: Phòng lớn lấy /26 (64 IP), phòng vừa lấy /27 (32 IP), link Router lấy /30 (4 IP).',
            nodes: [
              { id: 'base', type: 'cloud', label: 'Mạng gốc /24', sub: '192.168.10.0/24 (256 IP)', x: 115, y: 105 },
              { id: 'sub1', type: 'switch', label: 'Kỹ thuật (/26)', sub: '.0 -> .63 (62 host)', x: 380, y: 42 },
              { id: 'sub2', type: 'switch', label: 'Kế toán (/27)', sub: '.64 -> .95 (30 host)', x: 380, y: 110 },
              { id: 'sub3', type: 'router', label: 'WAN P2P (/30)', sub: '.96 -> .99 (2 host)', x: 380, y: 175 },
              { id: 'free', type: 'server', label: 'Dự phòng tương lai', sub: '.100 -> .255', x: 620, y: 110 }
            ],
            links: [
              { from: 'base', to: 'sub1', label: '64 IP' },
              { from: 'base', to: 'sub2', label: '32 IP' },
              { from: 'base', to: 'sub3', label: '4 IP' },
              { from: 'sub2', to: 'free', label: 'Còn dư', style: 'dashed' }
            ]
          },
          sections: [
            {
              heading: '1. Công thức "Bước nhảy (Magic Number)" giải mọi bài Subnetting trong 20 giây',
              html: '<p>Cho địa chỉ <code>192.168.1.75/26</code>. Hãy tìm Network ID, Broadcast và dải máy dùng được:</p><ol><li><strong>Bước 1 — Đổi /26 ra Subnet Mask:</strong> 26 bit 1 = 8 + 8 + 8 + <strong>2</strong> bit ở Octet thứ 4. Giá trị Octet thứ 4 là <code>128 + 64 = 192</code> → Mask là <code>255.255.255.192</code>. (Octet thứ 4 là <em>Octet thú vị</em> vì nó khác 0 và khác 255).</li><li><strong>Bước 2 — Tính Bước nhảy (Block Size):</strong> Lấy <code>256 - giá trị Octet thú vị = 256 - 192 = 64</code>. Tức là các mạng con cách nhau đúng 64 đơn vị: <code>.0</code>, <code>.64</code>, <code>.128</code>, <code>.192</code>!</li><li><strong>Bước 3 — Xác định 192.168.1.75 rơi vào khoảng nào:</strong> 75 nằm giữa <code>64</code> và <code>128</code>!</li><li><strong>Bước 4 — Đọc kết quả:</strong><ul><li><strong>Network ID:</strong> <code>192.168.1.64</code> (đầu khoảng).</li><li><strong>Broadcast IP:</strong> <code>192.168.1.127</code> (ngay trước mạng kế tiếp là .128).</li><li><strong>Số Host dùng được:</strong> <code>2^(32-26) - 2 = 2^6 - 2 = 62</code> máy (trừ 1 IP mạng đầu và 1 IP broadcast cuối).</li><li><strong>Dải IP dùng được:</strong> từ <code>192.168.1.65</code> đến <code>192.168.1.126</code>.</li></ul></li></ol><div class="data-table-wrap"><table class="data-table"><thead><tr><th>CIDR</th><th>Octet Mask</th><th>Bước nhảy</th><th>Số Host dùng được (2^h - 2)</th><th>Thường dùng cho</th></tr></thead><tbody><tr><td><code>/24</code></td><td>255.255.255.<strong>0</strong></td><td>256</td><td>254</td><td>Mạng LAN chuẩn 1 phòng lớn</td></tr><tr><td><code>/25</code></td><td>255.255.255.<strong>128</strong></td><td>128</td><td>126</td><td>Chia đôi mạng /24</td></tr><tr><td><code>/26</code></td><td>255.255.255.<strong>192</strong></td><td>64</td><td>62</td><td>Phòng ban ~50-60 người</td></tr><tr><td><code>/27</code></td><td>255.255.255.<strong>224</strong></td><td>32</td><td>30</td><td>Phòng ban ~20-30 người</td></tr><tr><td><code>/28</code></td><td>255.255.255.<strong>240</strong></td><td>16</td><td>14</td><td>Nhóm nhỏ ~10 máy</td></tr><tr><td><code>/30</code></td><td>255.255.255.<strong>252</strong></td><td>4</td><td>2</td><td>Đường nối điểm-điểm giữa 2 Router</td></tr></tbody></table></div>',
              keyTakeaway: 'Công thức thần thánh: Bước nhảy = 256 - Octet khác 0/255. Luôn nhớ dùng công cụ Subnetting Trainer ngay trong App này để luyện phản xạ!'
            },
            {
              heading: '2. Quy tắc vàng khi chia VLSM (Variable Length Subnet Mask)',
              html: '<p>Khi đề bài yêu cầu chia mạng <code>192.168.10.0/24</code> cho nhiều phòng ban có kích thước khác nhau, bạn <strong>LUÔN PHẢI SẮP XẾP TỪ PHÒNG CẦN NHIỀU HOST NHẤT ĐẾN ÍT NHẤT</strong> rồi chia lần lượt, nếu chia phòng nhỏ trước sẽ làm vỡ các khối chẵn (rất dễ giẫm chân lên nhau!).</p><ul><li>Phòng A cần 55 máy → Cần <code>2^6 - 2 = 62 >= 55</code> → Chọn <strong>/26</strong> (bước nhảy 64): dùng <code>.0 – .63</code>.</li><li>Phòng B cần 25 máy → Cần <code>2^5 - 2 = 30 >= 25</code> → Chọn <strong>/27</strong> (bước nhảy 32): dùng nối tiếp từ <code>.64 – .95</code>.</li><li>Link WAN nối 2 Router cần 2 IP → Cần <code>2^2 - 2 = 2</code> → Chọn <strong>/30</strong> (bước nhảy 4): dùng nối tiếp từ <code>.96 – .99</code>.</li></ul>',
              keyTakeaway: 'VLSM luôn chia từ LỚN NHẤT xuống NHỎ NHẤT để không bị chồng lấn dải IP.'
            },
            {
              heading: '3. Nhập môn IPv6 (128-bit) — Chuẩn tương lai không cần NAT',
              html: '<p>Do IPv4 đã cạn kiệt, Internet hiện đại đang dùng song song <strong>IPv6</strong> dài tới <strong>128 bit</strong> (viết dưới dạng 8 nhóm 4 ký tự hệ Thập lục phân Hexa, ví dụ: <code>2001:0db8:0000:0000:0000:0000:0000:0001</code>). Hai quy tắc rút gọn IPv6 cực dễ:</p><ol><li><strong>Bỏ các số 0 đứng đầu mỗi nhóm:</strong> <code>0db8</code> thành <code>db8</code>, <code>0001</code> thành <code>1</code>.</li><li><strong>Thay một cụm liên tiếp toàn số 0 bằng dấu <code>::</code> (chỉ được dùng 1 lần duy nhất trong 1 địa chỉ!):</strong> địa chỉ trên rút gọn còn <code>2001:db8::1</code>.</li></ol><p><strong>2 loại IPv6 phổ biến nhất cần biết:</strong> <strong>Global Unicast (<code>2000::/3</code>)</strong> giống Public IPv4 đi thẳng Internet, và <strong>Link-Local (<code>fe80::/10</code>)</strong> tự động sinh trên mọi cổng thiết bị để nói chuyện trong nội bộ dây nối (giống hàng xóm gọi tên nhau).</p>',
              keyTakeaway: 'Trong IPv6, dấu :: chỉ được phép xuất hiện TỐI ĐA 1 LẦN trong một địa chỉ để tránh nhầm lẫn số nhóm bị lược bỏ.'
            }
          ],
          cliPreview: [
            { cmd: 'Router(config-if)# ip address 192.168.10.1 255.255.255.192', desc: 'Đặt IP đầu tiên cho gateway của mạng /26 (192.168.10.0/26)' },
            { cmd: 'Router(config-if)# ipv6 address 2001:db8:acad:1::1/64', desc: 'Gán địa chỉ IPv6 Global Unicast chuẩn /64 cho cổng Router' }
          ],
          commonMistakes: [
            'Quên trừ 2 khi tính số máy tối đa (2^h - 2) do quên mất địa chỉ Network và Broadcast không gắn được cho PC.',
            'Chia VLSM theo thứ tự xuất hiện trong đề bài mà không sắp xếp phòng đông máy nhất lên trước.',
            'Viết rút gọn IPv6 có hai dấu :: (ví dụ 2001::1::5) — đây là cú pháp SAI hoàn toàn.'
          ],
          linkedLabIds: ['lab-01', 'lab-07'],
          quiz: [
            {
              question: 'Địa chỉ 192.168.5.135/27 thuộc mạng con (Network ID) nào và có Broadcast là gì?',
              options: [
                'Network: 192.168.5.128 | Broadcast: 192.168.5.159',
                'Network: 192.168.5.128 | Broadcast: 192.168.5.255',
                'Network: 192.168.5.0 | Broadcast: 192.168.5.191',
                'Network: 192.168.5.96 | Broadcast: 192.168.5.159'
              ],
              correctIndex: 0,
              explanation: '/27 có Mask đuôi .224 => Bước nhảy = 256 - 224 = 32. Các mạng: .0, .32, .64, .96, .128, .160. Số 135 nằm giữa 128 và 160, nên Network = .128 và Broadcast = .159.'
            },
            {
              question: 'Một phòng ban có 28 máy tính và 1 cổng Gateway Router (tổng cần tối thiểu 29 IP usable). Subnet Mask nào tiết kiệm IP nhất cho phòng này?',
              options: ['/26 (255.255.255.192)', '/27 (255.255.255.224)', '/28 (255.255.255.240)', '/24 (255.255.255.0)'],
              correctIndex: 1,
              explanation: '/28 chỉ có 2^4 - 2 = 14 IP (thiếu). /27 có 2^5 - 2 = 30 IP usable >= 29 IP, là lựa chọn tiết kiệm vừa khít nhất.'
            },
            {
              question: 'Cách viết rút gọn chuẩn xác nhất của địa chỉ IPv6 2001:0db8:0000:0000:00a1:0000:0000:0001 là gì?',
              options: [
                '2001:db8::a1::1',
                '2001:db8::a1:0:0:1',
                '2001:db8:0:0:a1:0:0:1',
                '2001:0db8::a1:1'
              ],
              correctIndex: 1,
              explanation: 'Bỏ số 0 đầu mỗi nhóm thành 2001:db8:0:0:a1:0:0:1, sau đó chỉ thay ĐÚNG 1 cụm 0 liên tiếp bằng :: => 2001:db8::a1:0:0:1.'
            }
          ]
        }
      ]
    },
    {
      id: 'phase-2',
      order: 2,
      title: 'Phase 2: Chuyển Mạch Mạng LAN & Làm Chủ Switch Cisco',
      uetTag: 'Song hành HK2 – HK3 UET (Chuẩn bị trước cho UET.CN2042)',
      description: 'Đi sâu vào hoạt động tầng 2 của Switch Cisco: cơ chế học bảng MAC, giao thức ARP, chia VLAN, 802.1Q Trunking, định tuyến Inter-VLAN và chống sập mạng với STP / EtherChannel.',
      lessons: [
        {
          id: 'p2-l1',
          phaseId: 'phase-2',
          order: 5,
          title: 'Ethernet Frame, giao thức ARP & Cách Switch học bảng MAC + Cisco IOS CLI',
          subtitle: 'Bí mật bên trong 1 chiếc Switch 2960: CAM Table, Flood/Forward và 4 chế độ lệnh Cisco IOS',
          estimatedMinutes: 25,
          uetLink: 'Mở rộng thực chiến phần Data Link Layer của UET.CN2042',
          analogy: {
            title: 'Ví dụ đời thường: Anh bảo vệ Switch & Loa phát thanh ARP',
            text: 'Khi mới khởi động, anh bảo vệ Switch chưa hề biết ai ngồi phòng nào (bảng MAC trống trơn). Máy PC1 muốn gửi gói tin cho 192.168.1.20 nhưng chưa biết địa chỉ MAC của nó, bèn hét lên qua loa (ARP Broadcast): "Ai là 192.168.1.20 cho xin địa chỉ MAC với!". Chỉ đúng PC2 lên tiếng trả lời (ARP Unicast). Ngay lúc hai máy nói chuyện đi qua cổng, anh bảo vệ Switch nhanh tay ghi chép vào sổ tay: "Cổng Fa0/1 là MAC của PC1; cổng Fa0/2 là MAC của PC2". Từ lần sau trở đi, gửi thẳng không cần làm phiền ai nữa!'
          },
          diagram: {
            width: 720,
            height: 210,
            caption: 'Switch 2960 ghi nhớ địa chỉ MAC nguồn đi vào từng cổng (CAM Table) để chuyển tiếp khung Ethernet Frame chính xác.',
            nodes: [
              { id: 'pc1', type: 'pc', label: 'PC1 (Fa0/1)', sub: 'MAC: AAA1 | .10', x: 110, y: 55 },
              { id: 'pc2', type: 'pc', label: 'PC2 (Fa0/2)', sub: 'MAC: BBB2 | .20', x: 110, y: 155 },
              { id: 'sw1', type: 'switch', label: 'Switch SW1', sub: 'Bảng MAC: Fa0/1->AAA1, Fa0/2->BBB2', x: 360, y: 105 },
              { id: 'pc3', type: 'pc', label: 'PC3 (Fa0/3)', sub: 'MAC: CCC3 | .30', x: 600, y: 105 }
            ],
            links: [
              { from: 'pc1', to: 'sw1', label: '1. Học MAC AAA1' },
              { from: 'pc2', to: 'sw1', label: '2. Chuyển thẳng BBB2' },
              { from: 'sw1', to: 'pc3', label: 'Không bị làm phiền', style: 'dashed' }
            ]
          },
          sections: [
            {
              heading: '1. Nguyên lý hoạt động 4 bước của Switch (L-F-F-F)',
              html: '<p>Switch lưu bảng ánh xạ <code>MAC ↔ Cổng (Port)</code> trong bộ nhớ siêu nhanh <strong>CAM Table</strong> (mặc định giữ 300 giây nếu không có tín hiệu mới):</p><ol><li><strong>Learn (Học):</strong> Switch luôn nhìn vào <strong>MAC NGUỒN</strong> của khung tin vừa đi vào cổng X và ghi nhớ: "MAC này đang ở cổng X".</li><li><strong>Flood (Tràn ngập):</strong> Nếu tra bảng mà chưa thấy MAC ĐÍCH (hoặc đó là gói Broadcast <code>FF:FF:FF:FF:FF:FF</code>), Switch buộc phải nhân bản gửi ra TẤT CẢ các cổng khác trừ cổng vừa nhận.</li><li><strong>Forward (Chuyển tiếp):</strong> Nếu thấy MAC ĐÍCH nằm ở cổng Y khác cổng nhận X, Switch gửi thẳng ra duy nhất cổng Y.</li><li><strong>Filter (Lọc bỏ):</strong> Nếu MAC ĐÍCH nằm ngay trên chính cổng X vừa nhận (ví dụ có Hub nối ngoài), Switch hủy bỏ gói để tránh lặp.</li></ol><p><strong>Collision Domain vs Broadcast Domain:</strong> Trên Switch, <em>mỗi cổng</em> là một Miền đụng độ (Collision Domain) riêng biệt (chạy Full-Duplex vừa gửi vừa nhận đồng thời). Tuy nhiên, toàn bộ Switch mặc định nằm chung 1 <strong>Miền quảng bá (Broadcast Domain)</strong> — chỉ có Router (hoặc chia VLAN) mới chặn được gói Broadcast.</p>',
              keyTakeaway: 'Switch luôn học từ MAC NGUỒN, và ra quyết định gửi đi dựa vào MAC ĐÍCH!'
            },
            {
              heading: '2. Giao thức ARP (Address Resolution Protocol)',
              html: '<p>Tại sao biết IP đích rồi mà máy tính vẫn cần ARP? Vì Switch tầng 2 KHÔNG đọc được IP, nó bắt buộc phải có MAC đích để tạo Ethernet Frame. Tiến trình ARP diễn ra trong tích tắc:</p><ul><li><strong>ARP Request (Broadcast):</strong> Máy gửi phát đi câu hỏi cho cả LAN: <em>"Ai đang giữ IP X.X.X.X hãy trả lời MAC cho tôi"</em>.</li><li><strong>ARP Reply (Unicast):</strong> Chỉ duy nhất máy sở hữu IP đó trả lời lại MAC của mình, máy gửi lưu vào bộ nhớ đệm <strong>ARP Cache</strong> (xem bằng lệnh <code>arp -a</code>).</li></ul>',
              keyTakeaway: 'Mạng không gửi được gói tin đầu tiên nếu ARP không phân giải được IP đích (hoặc IP Default Gateway) ra địa chỉ MAC.'
            },
            {
              heading: '3. Làm quen 4 chế độ dòng lệnh Cisco IOS CLI',
              html: '<p>Toàn bộ thiết bị mạng Cisco (Switch/Router) đều dùng chung hệ điều hành <strong>IOS</strong> với 4 tầng quyền hạn phân biệt bằng dấu nhắc lệnh:</p><div class="data-table-wrap"><table class="data-table"><thead><tr><th>Chế độ (Mode)</th><th>Dấu nhắc</th><th>Lệnh đi vào</th><th>Mục đích sử dụng</th></tr></thead><tbody><tr><td>1. User EXEC</td><td><code>Switch&gt;</code></td><td>Mặc định khi mới mở</td><td>Chỉ xem thông tin cơ bản, ping, không sửa được gì.</td></tr><tr><td>2. Privileged EXEC</td><td><code>Switch#</code></td><td><code>enable</code> (viết tắt <code>en</code>)</td><td>Xem toàn bộ cấu hình (<code>show ...</code>), lưu cấu hình, xóa file.</td></tr><tr><td>3. Global Config</td><td><code>Switch(config)#</code></td><td><code>configure terminal</code> (<code>conf t</code>)</td><td>Thay đổi cấu hình toàn thiết bị (tên máy, mật khẩu, tạo VLAN).</td></tr><tr><td>4. Interface / Line Config</td><td><code>Switch(config-if)#</code></td><td><code>interface fa0/1</code></td><td>Cấu hình riêng cho 1 cổng mạng hoặc cổng điều khiển.</td></tr></tbody></table></div><p><strong>Mẹo sống còn trên Cisco:</strong> Nhấn phím <code>Tab</code> để tự điền nốt lệnh, gõ dấu <code>?</code> để xem gợi ý lệnh, nhấn <code>Ctrl + Z</code> hoặc gõ <code>end</code> để thoát thẳng về <code>#</code>, và luôn gõ <code>no ip domain-lookup</code> ở chế độ Global Config để tránh thiết bị bị treo 30 giây nếu bạn gõ sai chính tả lệnh!</p>',
              keyTakeaway: 'Thứ tự leo quyền Cisco IOS: Switch> (en) -> Switch# (conf t) -> Switch(config)# (int fa0/1) -> Switch(config-if)#. Luôn lưu cấu hình bằng lệnh write hoặc copy running-config startup-config!'
            }
          ],
          cliPreview: [
            { cmd: 'Switch> enable', desc: 'Vào chế độ Đặc quyền (#)' },
            { cmd: 'Switch# configure terminal', desc: 'Vào chế độ Cấu hình toàn cục (config)#' },
            { cmd: 'Switch(config)# hostname SW-Tang1', desc: 'Đặt tên thiết bị dễ quản lý' },
            { cmd: 'Switch(config)# no ip domain-lookup', desc: 'Chống treo máy khi gõ nhầm lệnh' },
            { cmd: 'SW-Tang1# show mac address-table', desc: 'Xem bảng địa chỉ MAC mà Switch đã học được' },
            { cmd: 'SW-Tang1# copy running-config startup-config', desc: 'Lưu cấu hình đang chạy vào NVRAM để mất điện không mất cấu hình' }
          ],
          commonMistakes: [
            'Quên chạy lệnh copy running-config startup-config (hoặc wr) sau khi cấu hình -> khởi động lại mất trắng!',
            'Gõ lệnh cấu hình ở sai chế độ (ví dụ gõ hostname ngay tại dấu nhắc # thay vì (config)#).',
            'Không tắt ip domain-lookup khiến mỗi lần gõ nhầm 1 chữ phải ngồi chờ 30 giây mới nhập tiếp được.'
          ],
          linkedLabIds: ['lab-01', 'lab-02'],
          quiz: [
            {
              question: 'Switch xây dựng bảng địa chỉ MAC (CAM Table) bằng cách đọc thành phần nào của khung tin đến?',
              options: ['Địa chỉ IP nguồn', 'Địa chỉ MAC đích', 'Địa chỉ MAC nguồn', 'Số Port TCP'],
              correctIndex: 2,
              explanation: 'Switch luôn đọc MAC nguồn của Frame đi vào cổng để học vị trí máy gửi, rồi mới tra MAC đích để quyết định chuyển tiếp.'
            },
            {
              question: 'Lệnh nào giúp bạn chuyển từ dấu nhắc Router# sang Router(config)#?',
              options: ['enable', 'configure terminal', 'exit', 'show running-config'],
              correctIndex: 1,
              explanation: 'enable đưa từ > lên #, còn configure terminal (viết tắt conf t) đưa từ # vào (config)#.'
            },
            {
              question: 'Sau khi hoàn tất cấu hình trên Switch Cisco, lệnh nào lưu cấu hình vĩnh viễn vào bộ nhớ NVRAM?',
              options: [
                'save config',
                'copy running-config startup-config',
                'reload',
                'show startup-config'
              ],
              correctIndex: 1,
              explanation: 'running-config nằm trên RAM (mất khi tắt điện); copy running-config startup-config (hoặc write memory) lưu nó sang NVRAM.'
            }
          ]
        },
        {
          id: 'p2-l2',
          phaseId: 'phase-2',
          order: 6,
          title: 'VLAN & 802.1Q Trunking: Cô lập phòng ban trên hạ tầng Switch',
          subtitle: 'Access Port vs Trunk Port, cơ chế gắn thẻ VLAN Tag 4-byte, Native VLAN và bảo mật tầng 2',
          estimatedMinutes: 25,
          uetLink: 'Kỹ thuật cốt lõi mọi doanh nghiệp sử dụng trong mạng LAN thực tế',
          analogy: {
            title: 'Ví dụ đời thường: Các làn xe riêng biệt trên cùng một cây cầu vượt',
            text: 'Công ty có phòng Kế toán và phòng Kỹ thuật ngồi xen kẽ nhau ở tầng 2 và tầng 3. Nếu mua 2 chiếc Switch riêng ở mỗi tầng rất tốn tiền. VLAN cho phép bạn "cắt" 1 chiếc Switch vật lý thành nhiều Switch ảo độc lập nhau (VLAN 10 cho Kế toán, VLAN 20 cho Kỹ thuật) để tăng bảo mật và chặn rác Broadcast. Còn đường dây Trunk nối giữa Switch tầng 2 lên tầng 3 giống như chiếc cầu vượt chung — trước khi xe đi lên cầu, Switch dán một miếng tem màu (thẻ 802.1Q: tem Đỏ = VLAN 10, tem Xanh = VLAN 20) để sang đầu bên kia Switch biết bóc tem và trả về đúng phòng ban!'
          },
          diagram: {
            width: 740,
            height: 225,
            caption: 'Hai Switch nối với nhau bằng 1 dây Trunk 802.1Q có thể chở đồng thời lưu lượng của cả VLAN 10 và VLAN 20 mà vẫn cô lập hoàn toàn.',
            nodes: [
              { id: 'pc1', type: 'pc', label: 'PC1 (VLAN 10)', sub: '192.168.10.10', x: 95, y: 55 },
              { id: 'pc2', type: 'pc', label: 'PC2 (VLAN 20)', sub: '192.168.20.10', x: 95, y: 170 },
              { id: 'sw1', type: 'switch', label: 'SW1 (Tầng 1)', sub: 'Access VLAN 10 & 20', x: 270, y: 112 },
              { id: 'sw2', type: 'switch', label: 'SW2 (Tầng 2)', sub: 'Access VLAN 10 & 20', x: 470, y: 112 },
              { id: 'pc3', type: 'pc', label: 'PC3 (VLAN 10)', sub: '192.168.10.11', x: 645, y: 55 },
              { id: 'pc4', type: 'pc', label: 'PC4 (VLAN 20)', sub: '192.168.20.11', x: 645, y: 170 }
            ],
            links: [
              { from: 'pc1', to: 'sw1', label: 'Access 10' },
              { from: 'pc2', to: 'sw1', label: 'Access 20' },
              { from: 'sw1', to: 'sw2', label: '802.1Q Trunk (G0/1)', style: 'trunk' },
              { from: 'sw2', to: 'pc3', label: 'Access 10' },
              { from: 'sw2', to: 'pc4', label: 'Access 20' }
            ]
          },
          sections: [
            {
              heading: '1. VLAN (Virtual LAN) là gì và 3 lợi ích to lớn',
              html: '<p>Mặc định tất cả 24 cổng của Switch mới mua đều nằm chung ở <strong>VLAN 1</strong> (cùng một miền Broadcast). Khi chia VLAN:</p><ul><li><strong>Bảo mật & Cô lập:</strong> Máy tính phòng Kế toán (VLAN 10) và phòng Khách (VLAN 30) tuy cắm chung 1 Switch nhưng không thể nghe lén gói Broadcast hay ping thẳng nhau ở tầng 2.</li><li><strong>Giảm nhiễu Broadcast & Tăng hiệu năng:</strong> Gói ARP/Broadcast trong VLAN 10 chỉ đi tới các máy thuộc VLAN 10.</li><li><strong>Linh hoạt sắp xếp nhân sự:</strong> Nhân viên chuyển chỗ ngồi sang tầng khác? Kỹ sư chỉ cần gõ lệnh đổi cổng cắm mới sang VLAN 10 mà không cần đi kéo lại dây cáp!</li></ul><p><em>Lưu ý:</em> Mỗi VLAN tương ứng với <strong>1 mạng con IP (Subnet) riêng</strong> (vd: VLAN 10 dùng <code>192.168.10.0/24</code>, VLAN 20 dùng <code>192.168.20.0/24</code>).</p>',
              keyTakeaway: '1 VLAN = 1 Broadcast Domain riêng = 1 dải Subnet IP riêng!'
            },
            {
              heading: '2. Phân biệt Access Port vs Trunk Port (Chuẩn IEEE 802.1Q)',
              html: '<div class="data-table-wrap"><table class="data-table"><thead><tr><th>Tiêu chí</th><th>Access Port</th><th>Trunk Port (IEEE 802.1Q)</th></tr></thead><tbody><tr><td><strong>Cắm vào đâu?</strong></td><td>PC, Laptop, Máy in, Server đơn giản.</td><td>Nối giữa <strong>Switch ↔ Switch</strong>, <strong>Switch ↔ Router</strong>, Switch ↔ AP Wi-Fi nhiều SSID.</td></tr><tr><td><strong>Số VLAN đi qua</strong></td><td>Chỉ thuộc về <strong>1 VLAN duy nhất</strong> (cộng thêm tối đa 1 Voice VLAN cho điện thoại IP).</td><td>Chở được <strong>nhiều VLAN cùng lúc</strong> trên 1 sợi dây.</td></tr><tr><td><strong>Thẻ 802.1Q (4 byte)</strong></td><td>KHÔNG gắn thẻ (PC không hiểu thẻ VLAN Tag!).</td><td>Chèn thêm thẻ <strong>4-byte VLAN ID</strong> vào Ethernet Frame khi đi trên dây Trunk để đầu bên kia nhận diện.</td></tr></tbody></table></div>',
              keyTakeaway: 'Cổng cắm PC phải để mode access; cổng nối giữa Switch với Switch hoặc Switch lên Router phải để mode trunk.'
            },
            {
              heading: '3. Native VLAN & Cách bảo mật dây Trunk chuẩn thực tế',
              html: '<p><strong>Native VLAN</strong> là VLAN duy nhất đi qua đường Trunk mà <strong>không bị gắn thẻ 802.1Q</strong>. Mặc định Cisco để Native VLAN là <code>VLAN 1</code> — đây là lỗ hổng bảo mật (tấn công VLAN Hopping)! Thực hành chuẩn luôn đổi Native VLAN sang một VLAN trống không có máy dùng (ví dụ <code>VLAN 99</code>) trên CẢ HAI ĐẦU dây Trunk (nếu hai đầu lệch Native VLAN, Switch sẽ liên tục báo lỗi <code>Native VLAN mismatch</code>) và giới hạn chỉ các VLAN cần thiết đi qua bằng lệnh <code>switchport trunk allowed vlan</code>.</p>',
              keyTakeaway: 'Luôn đặt Native VLAN giống nhau ở hai đầu dây Trunk và tránh dùng VLAN 1 mặc định.'
            }
          ],
          cliPreview: [
            { cmd: 'SW1(config)# vlan 10', desc: 'Tạo VLAN số 10' },
            { cmd: 'SW1(config-vlan)# name KETOAN', desc: 'Đặt tên gợi nhớ cho VLAN 10' },
            { cmd: 'SW1(config)# interface range fa0/1 - 10', desc: 'Chọn nhanh nhiều cổng cùng lúc' },
            { cmd: 'SW1(config-if-range)# switchport mode access', desc: 'Ép cổng về chế độ Access' },
            { cmd: 'SW1(config-if-range)# switchport access vlan 10', desc: 'Gán cổng vào VLAN 10' },
            { cmd: 'SW1(config-if)# switchport mode trunk', desc: 'Bật chế độ Trunk trên cổng nối liên Switch/Router' },
            { cmd: 'SW1(config-if)# switchport trunk native vlan 99', desc: 'Đổi Native VLAN sang 99 để bảo mật' },
            { cmd: 'SW1# show vlan brief', desc: 'Kiểm tra danh sách VLAN và cổng thành viên' },
            { cmd: 'SW1# show interfaces trunk', desc: 'Kiểm tra trạng thái cổng Trunk, Native VLAN và danh sách VLAN được phép' }
          ],
          commonMistakes: [
            'Quên tạo VLAN trước hoặc gán nhầm cổng sang VLAN chưa tồn tại (dù Cisco IOS tự tạo VLAN nhưng không có tên rõ ràng).',
            'Để lệch Native VLAN giữa hai đầu Switch khiến log đỏ báo Native VLAN mismatch liên tục.',
            'Cắm PC vào cổng đang cấu hình Trunk — PC sẽ không nhận được các gói tin có gắn thẻ VLAN.'
          ],
          linkedLabIds: ['lab-03', 'lab-04'],
          quiz: [
            {
              question: 'Khi cấu hình cổng FastEthernet0/1 cắm trực tiếp tới một máy tính nhân viên thuộc phòng Kỹ thuật (VLAN 20), chế độ cổng nào là đúng?',
              options: [
                'switchport mode trunk',
                'switchport mode access và switchport access vlan 20',
                'switchport mode dynamic auto',
                'switchport trunk native vlan 20'
              ],
              correctIndex: 1,
              explanation: 'Cổng nối thiết bị đầu cuối (PC) bắt buộc dùng mode access và chỉ định thuộc đúng 1 VLAN.'
            },
            {
              question: 'Chuẩn đóng gói đường Trunk phổ biến được sử dụng trên Switch hiện đại chèn thẻ VLAN ID 4-byte vào khung Ethernet là chuẩn nào?',
              options: ['IEEE 802.3', 'IEEE 802.11ax', 'IEEE 802.1Q', 'IEEE 802.1X'],
              correctIndex: 2,
              explanation: 'IEEE 802.1Q là chuẩn công nghiệp mở cho Trunking VLAN.'
            },
            {
              question: 'Lệnh nào hiển thị nhanh danh sách các VLAN đang có và cổng nào đang nằm trong VLAN đó?',
              options: ['show ip route', 'show vlan brief', 'show arp', 'show interfaces trunk'],
              correctIndex: 1,
              explanation: 'show vlan brief liệt kê tất cả VLAN ID, tên, trạng thái và các cổng Access thuộc VLAN đó.'
            }
          ]
        },
        {
          id: 'p2-l3',
          phaseId: 'phase-2',
          order: 7,
          title: 'Định tuyến giữa các VLAN (Inter-VLAN Routing): ROAS vs L3 Switch SVI',
          subtitle: 'Làm thế nào để VLAN 10 và VLAN 20 nói chuyện được với nhau? So sánh Router-on-a-Stick và Layer 3 Switch',
          estimatedMinutes: 25,
          uetLink: 'Kết nối cầu nối giữa chuyển mạch Tầng 2 và định tuyến Tầng 3 trong mạng doanh nghiệp',
          analogy: {
            title: 'Ví dụ đời thường: Phòng ban khác tầng gọi điện qua Tổng đài viên',
            text: 'Sau khi chia VLAN 10 và VLAN 20, hai phòng ban bị cô lập hoàn toàn như hai hòn đảo. Nhưng Giám đốc ở VLAN 10 vẫn cần truy cập vào Máy chủ File ở VLAN 20! Lúc này ta cần một Tổng đài viên Tầng 3 (Router hoặc Switch Layer 3) làm cầu nối ở giữa. Với Router-on-a-Stick, Switch đẩy gói tin VLAN 10 lên 1 sợi dây tới Router rồi Router đổi mũ VLAN 20 đẩy ngược lại qua chính sợi dây đó! Còn Switch Layer 3 thông minh tự xử lý ngay bên trong phần cứng mà không cần đi vòng lên Router.'
          },
          diagram: {
            width: 720,
            height: 225,
            caption: 'Mô hình Router-on-a-Stick: 1 dây Trunk nối Switch SW1 lên cổng G0/0 của Router R1 (chia cổng con ảo g0/0.10 và g0/0.20).',
            nodes: [
              { id: 'pc1', type: 'pc', label: 'VLAN 10 (PC1)', sub: '192.168.10.10 | GW .1', x: 110, y: 60 },
              { id: 'pc2', type: 'pc', label: 'VLAN 20 (PC2)', sub: '192.168.20.10 | GW .1', x: 110, y: 165 },
              { id: 'sw1', type: 'switch', label: 'Switch SW1', sub: 'G0/1 Mode Trunk', x: 350, y: 112 },
              { id: 'r1', type: 'router', label: 'Router R1', sub: 'g0/0.10 (.10.1) & g0/0.20 (.20.1)', x: 600, y: 112 }
            ],
            links: [
              { from: 'pc1', to: 'sw1', label: 'VLAN 10' },
              { from: 'pc2', to: 'sw1', label: 'VLAN 20' },
              { from: 'sw1', to: 'r1', label: '1 dây Trunk 802.1Q', style: 'trunk' }
            ]
          },
          sections: [
            {
              heading: '1. Phương pháp 1: Router-on-a-Stick (ROAS) — Tiết kiệm cho mạng vừa và nhỏ',
              html: '<p>Thay vì tốn 2 cổng Router vật lý và 2 dây cáp cho 2 VLAN, kỹ sư chỉ cắm <strong>1 dây cáp duy nhất</strong> từ cổng Router vào cổng Trunk của Switch, rồi chia cổng vật lý đó (ví dụ <code>g0/0</code>) thành nhiều <strong>cổng con ảo (Sub-interface)</strong>: <code>g0/0.10</code> cho VLAN 10 và <code>g0/0.20</code> cho VLAN 20.</p><ul><li><strong>Lưu ý cực kỳ hay quên:</strong> Cổng vật lý cha <code>g0/0</code> KHÔNG đặt IP, nhưng BẮT BUỘC phải gõ <code>no shutdown</code> thì tất cả cổng con <code>.10</code>, <code>.20</code> mới sáng đèn!</li><li>Trên từng cổng con, phải khai báo chuẩn đóng gói <code>encapsulation dot1Q &lt;vlan_id&gt;</code> TRƯỚC KHI đặt địa chỉ IP Default Gateway.</li></ul>',
              keyTakeaway: 'Trên Router-on-a-Stick: Bật cổng cha (no shutdown) -> Vào cổng con -> encapsulation dot1Q [ID] -> Đặt ip address (Gateway).'
            },
            {
              heading: '2. Phương pháp 2: Layer 3 Switch (SVI) — Chuẩn tốc độ cao cho doanh nghiệp',
              html: '<p>Nhược điểm của Router-on-a-Stick là gói tin phải đi lên rồi quay ngược xuống cùng 1 sợi dây (dễ nghẽn cổ chai nếu hàng trăm máy truy cập Server). Trong mạng công ty/trường học thực tế (như Cisco 3560/3650/9300), người ta dùng <strong>Switch Layer 3 (Multilayer Switch)</strong>:</p><ul><li>Bật tính năng định tuyến bằng đúng 1 lệnh: <code>ip routing</code>.</li><li>Tạo cổng ảo <strong>SVI (Switch Virtual Interface)</strong> cho mỗi VLAN bằng lệnh <code>interface vlan 10</code>, đặt IP Gateway cho nó và gõ <code>no shutdown</code>.</li><li>Switch L3 chuyển gói tin giữa các VLAN bằng chip phần cứng <strong>ASIC</strong> với tốc độ dây cáp (Wire-speed, độ trễ gần bằng 0)!</li></ul>',
              keyTakeaway: 'Mạng nhỏ/tiết kiệm chi phí dùng ROAS; mạng doanh nghiệp/trường học (Core Switch) dùng Layer 3 Switch với SVI và lệnh ip routing.'
            },
            {
              heading: '3. So sánh nhanh ROAS vs Layer 3 Switch SVI',
              html: '<div class="data-table-wrap"><table class="data-table"><thead><tr><th>Tiêu chí</th><th>Router-on-a-Stick (ROAS)</th><th>Layer 3 Switch (SVI)</th></tr></thead><tbody><tr><td><strong>Phần cứng</strong></td><td>Router 2911/4321 + Switch 2960 (L2)</td><td>Switch Layer 3 (3560/3650/Catalyst 9300)</td></tr><tr><td><strong>Tốc độ xử lý</strong></td><td>Giới hạn bởi 1 sợi Trunk chia đôi băng thông lên/xuống</td><td>Cực nhanh (chuyển mạch bằng chip ASIC nội tại)</td></tr><tr><td><strong>Số VLAN hỗ trợ</strong></td><td>Tối đa khoảng 10-50 VLAN nhỏ</td><td>Hàng trăm VLAN, lưu lượng hàng chục Gbps</td></tr></tbody></table></div>',
              keyTakeaway: 'Kiểm tra ngay PC đã điền đúng Default Gateway (trùng IP của Sub-interface hoặc SVI) chưa trước khi ping khác VLAN!'
            }
          ],
          cliPreview: [
            { cmd: 'R1(config)# interface g0/0', desc: 'Vào cổng vật lý cha trên Router' },
            { cmd: 'R1(config-if)# no shutdown', desc: 'Bắt buộc mở cổng cha (không đặt IP ở đây)' },
            { cmd: 'R1(config)# interface g0/0.10', desc: 'Tạo cổng con ảo cho VLAN 10' },
            { cmd: 'R1(config-subif)# encapsulation dot1Q 10', desc: 'Gắn khớp thẻ VLAN 10 chuẩn 802.1Q' },
            { cmd: 'R1(config-subif)# ip address 192.168.10.1 255.255.255.0', desc: 'Đặt IP làm Default Gateway cho VLAN 10' },
            { cmd: 'L3-SW(config)# ip routing', desc: '[Cách 2 - Switch L3] Kích hoạt chức năng định tuyến trên Switch 3560' },
            { cmd: 'L3-SW(config)# interface vlan 10', desc: '[Cách 2 - Switch L3] Tạo cổng ảo SVI làm Gateway cho VLAN 10' }
          ],
          commonMistakes: [
            'Đặt IP ở Sub-interface rồi nhưng quên vào cổng cha (g0/0) gõ no shutdown.',
            'Quên gõ encapsulation dot1Q 10 trước khi gõ ip address trên Router.',
            'Trên Switch Layer 3 (3560), cấu hình SVI xong hết nhưng quên lệnh ip routing khiến các VLAN vẫn không thấy nhau.'
          ],
          linkedLabIds: ['lab-05'],
          quiz: [
            {
              question: 'Trên Router cấu hình Router-on-a-Stick, bạn gặp thông báo lỗi "% Configuring IP routing on a LAN subinterface is only allowed if that subinterface is already configured as part of an IEEE 802.10, IEEE 802.1Q, or ISL vLAN". Nguyên nhân là gì?',
              options: [
                'Chưa gõ lệnh enable',
                'Bạn gõ lệnh ip address TRƯỚC lệnh encapsulation dot1Q',
                'Dây cáp bị đứt',
                'Router không hỗ trợ VLAN'
              ],
              correctIndex: 1,
              explanation: 'Cisco IOS yêu cầu phải định nghĩa thẻ VLAN bằng encapsulation dot1Q <id> trước khi cho phép đặt địa chỉ IP lên sub-interface.'
            },
            {
              question: 'Trên Switch Layer 3 (ví dụ Cisco 3560), sau khi tạo xong interface vlan 10 và interface vlan 20 có đầy đủ IP, lệnh tối quan trọng nào giúp Switch định tuyến được giữa hai VLAN?',
              options: ['switchport mode trunk', 'ip routing', 'spanning-tree mode rapid-pvst', 'ip helper-address'],
              correctIndex: 1,
              explanation: 'Mặc định Switch Layer 3 tắt tính năng định tuyến, bắt buộc phải bật bằng lệnh ip routing.'
            }
          ]
        },
        {
          id: 'p2-l4',
          phaseId: 'phase-2',
          order: 8,
          title: 'Chống sập mạng với Spanning Tree (STP) & Gộp băng thông EtherChannel',
          subtitle: 'Hiểu vòng lặp Broadcast Storm, cơ chế bầu Root Bridge (RSTP), PortFast/BPDU Guard và gộp cáp LACP',
          estimatedMinutes: 25,
          uetLink: 'Ứng dụng trực tiếp bài toán Cây khung nhỏ nhất (MST) từ môn Toán rời rạc UET.MAT1057!',
          analogy: {
            title: 'Ví dụ đời thường: Hai chiếc cầu dự phòng & Luật đi một chiều',
            text: 'Để tránh đứt cáp mất mạng toàn công ty, ta nối 2 Switch với nhau bằng 2 đường dây (hoặc nối 3 Switch thành hình tam giác). Nhưng ở tầng 2 không có bộ đếm TTL như IP, nên gói tin Broadcast sẽ chạy lòng vòng mãi mãi giữa 3 Switch và nhân đôi tốc độ cho đến khi CPU 100% làm sập toàn mạng (Broadcast Storm)! Giao thức STP (Spanning Tree) đóng vai trò cảnh sát: tạm khóa (Block) 1 đường phụ thành đèn cam dự phòng — chỉ mở ra ngay lập tức nếu đường chính bị đứt. Còn nếu muốn gộp cả 2 sợi dây chạy song song để tăng gấp đôi băng thông mà không bị STP khóa? Hãy dùng EtherChannel (LACP) bó 2 dây lại thành 1 ống logic duy nhất!'
          },
          diagram: {
            width: 720,
            height: 220,
            caption: 'Mạng 3 Switch nối tam giác dự phòng: STP bầu SW1 làm Root Bridge và tự khóa 1 đầu giữa SW2–SW3 (đèn cam) để triệt tiêu vòng lặp.',
            nodes: [
              { id: 'sw1', type: 'switch', label: 'SW1 (Root Bridge)', sub: 'Priority 24576 (Nhỏ nhất)', x: 360, y: 50 },
              { id: 'sw2', type: 'switch', label: 'SW2', sub: 'Priority 32768', x: 170, y: 170 },
              { id: 'sw3', type: 'switch', label: 'SW3', sub: 'Priority 32768', x: 550, y: 170 }
            ],
            links: [
              { from: 'sw1', to: 'sw2', label: 'Forwarding (Xanh)' },
              { from: 'sw1', to: 'sw3', label: 'Forwarding (Xanh)' },
              { from: 'sw2', to: 'sw3', label: 'STP Blocked (Đèn Cam)', style: 'dashed' }
            ]
          },
          sections: [
            {
              heading: '1. Thảm họa Layer 2 Loop & Cách bầu Root Bridge trong STP',
              html: '<p>Nếu cắm vòng tròn 3 Switch mà tắt STP, mạng sập trong vòng chưa đầy 1 giây vì 3 lý do: <strong>Broadcast Storm</strong> (bão quảng bá), <strong>MAC Table Instability</strong> (bảng MAC nhảy loạn cổng), và <strong>Multiple Frame Copies</strong>.</p><p><strong>Quy tắc bầu chọn của STP (802.1D / Rapid-PVST+ 802.1w):</strong></p><ul><li>Các Switch trao đổi gói tin <strong>BPDU</strong> (2 giây/lần) chứa <code>Bridge ID = Priority (mặc định 32768) + Địa chỉ MAC</code>.</li><li>Ai có <strong>Bridge ID NHỎ NHẤT</strong> thắng làm <strong>Root Bridge</strong> (Gốc cây khung). <em>Kỹ sư giỏi KHÔNG BAO GIỜ để mặc định 32768</em> (tránh con Switch cùi bắp nhất nhưng MAC nhỏ nhất thắng làm Root!), mà chủ động gán Priority thấp cho Core Switch bằng lệnh <code>spanning-tree vlan 1 root primary</code>.</li><li><strong>3 vai trò cổng:</strong> <strong>Root Port (RP)</strong> là cổng gần Root nhất trên Switch phụ; <strong>Designated Port (DP)</strong> là cổng gửi ra trên mỗi đoạn dây (mọi cổng của Root Bridge đều là DP); <strong>Alternate/Blocked Port</strong> bị khóa (màu cam trên Packet Tracer) để cắt vòng lặp.</li></ul>',
              keyTakeaway: 'Priority càng NHỎ thì càng được ưu tiên làm Root Bridge. Luôn bật mode rapid-pvst (chỉ mất 1-2 giây chuyển dự phòng thay vì 30-50 giây như STP cũ).'
            },
            {
              heading: '2. PortFast & BPDU Guard — Tăng tốc cắm dây PC & Bảo vệ STP',
              html: '<p>Mặc định khi cắm dây mạng vào một PC, STP bắt cổng chờ 30 giây (Listening + Learning) trước khi truyền được mạng khiến máy Windows không xin được IP DHCP kịp! Trên các cổng <strong>Access cắm xuống PC</strong> (chắc chắn không cắm vào Switch khác), hãy bật:</p><ul><li><code>spanning-tree portfast</code>: Chuyển cổng sang màu xanh truyền tin ngay lập tức (0 giây chờ).</li><li><code>spanning-tree bpduguard enable</code>: Nếu có ai cắm lén một chiếc Switch con vào ổ mạng văn phòng (gửi BPDU lên), cổng lập tức tự ngắt (<code>err-disabled</code>) để bảo vệ toàn mạng công ty khỏi vòng lặp!</li></ul>',
              keyTakeaway: 'Cặp đôi hoàn hảo cho mọi cổng cắm PC: PortFast (vào mạng tức thì) + BPDU Guard (chống cắm nhầm Switch lạ).'
            },
            {
              heading: '3. Gộp băng thông với EtherChannel (LACP IEEE 802.3ad)',
              html: '<p>Nếu cắm 2 dây 1 Gbps song song giữa 2 Switch, STP sẽ khóa mất 1 dây (lãng phí 50% băng thông). Công nghệ <strong>EtherChannel</strong> bó 2 đến 8 cổng vật lý lại thành <strong>1 cổng logic duy nhất gọi là Port-Channel (Po1)</strong>, vừa chạy song song đạt tốc độ 2 Gbps, vừa dự phòng tức thời nếu đứt 1 sợi!</p><p>Chuẩn công nghiệp khuyên dùng là <strong>LACP</strong> (cấu hình 2 đầu đều <code>channel-group 1 mode active</code> hoặc 1 đầu <code>active</code> – 1 đầu <code>passive</code>). Điều kiện bắt buộc: các cổng gom chung phải giống hệt nhau về Speed, Duplex, Mode (Access/Trunk) và Allowed VLAN!</p>',
              keyTakeaway: 'Dùng LACP (mode active) để gộp nhiều dây cáp thành 1 đường logic tăng gấp đôi băng thông mà không bị STP khóa.'
            }
          ],
          cliPreview: [
            { cmd: 'CoreSW(config)# spanning-tree mode rapid-pvst', desc: 'Chuyển sang Rapid-PVST+ hội tụ siêu nhanh' },
            { cmd: 'CoreSW(config)# spanning-tree vlan 1,10,20 root primary', desc: 'Ép Core Switch làm Root Bridge chính' },
            { cmd: 'SW1(config-if-range)# spanning-tree portfast', desc: 'Cho cổng PC xanh đèn ngay khi cắm dây (chỉ dùng cho cổng Access!)' },
            { cmd: 'SW1(config-if-range)# spanning-tree bpduguard enable', desc: 'Khóa cổng ngay nếu phát hiện có Switch lạ cắm vào' },
            { cmd: 'SW1(config-if-range)# channel-group 1 mode active', desc: 'Gộp các cổng đang chọn vào nhóm EtherChannel 1 chạy LACP' },
            { cmd: 'SW1# show etherchannel summary', desc: 'Kiểm tra trạng thái gộp kênh (phải thấy ký tự SU hoặc RU nghĩa là thành công)' }
          ],
          commonMistakes: [
            'Bật PortFast lên cổng đang nối sang Switch khác (rất dễ gây vòng lặp ngắn hạn!).',
            'Gộp EtherChannel nhưng 2 đầu chỉnh tốc độ hoặc allowed VLAN lệch nhau làm Port-Channel bị rớt (suspended).',
            'Cấu hình nhầm 1 đầu chạy PAgP (mode desirable) và 1 đầu chạy LACP (mode active) khiến hai bên không bắt tay được.'
          ],
          linkedLabIds: ['lab-06'],
          quiz: [
            {
              question: 'Trong bầu chọn Root Bridge của giao thức STP, Switch nào sẽ thắng cuộc?',
              options: [
                'Switch có địa chỉ IP lớn nhất',
                'Switch có số lượng cổng nhiều nhất',
                'Switch có Bridge ID (Priority + MAC) NHỎ NHẤT',
                'Switch khởi động sau cùng'
              ],
              correctIndex: 2,
              explanation: 'STP luôn chọn thiết bị có Bridge ID thấp nhất (Priority thấp nhất; nếu bằng nhau thì so MAC nhỏ nhất) làm Root Bridge.'
            },
            {
              question: 'Trên Cisco Packet Tracer, bạn thấy 1 cổng nối giữa hai Switch sáng đèn màu CAM trong khi đèn bên kia XANH. Điều đó biểu thị điều gì?',
              options: [
                'Dây cáp bị hỏng cần thay mới',
                'Cổng màu cam đang ở trạng thái Blocked (Alternate) do STP chủ động khóa để chống lặp',
                'Cổng bị tắt bằng lệnh shutdown',
                'Hai Switch đang chạy EtherChannel thành công'
              ],
              correctIndex: 1,
              explanation: 'Đèn cam trên liên kết dự phòng giữa các Switch là hành vi bình thường của STP khi khóa 1 cổng để cắt vòng lặp Layer 2.'
            },
            {
              question: 'Trong LACP EtherChannel, cặp chế độ nào sau đây KHÔNG THỂ hình thành kênh gộp được với nhau?',
              options: ['active ↔ active', 'active ↔ passive', 'passive ↔ passive', 'Cả active ↔ active và active ↔ passive đều chạy'],
              correctIndex: 2,
              explanation: 'Chế độ passive chỉ ngồi chờ đối phương khởi xướng. Nếu cả hai đầu đều để passive thì sẽ không bên nào gửi gói LACP để bắt tay.'
            }
          ]
        }
      ]
    }
  ];
})();
