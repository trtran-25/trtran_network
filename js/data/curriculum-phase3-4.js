(function () {
  'use strict';
  window.NetEng = window.NetEng || {};

  window.NetEng.PhasesPart2 = [
    {
      id: 'phase-3',
      order: 3,
      title: 'Phase 3: Định Tuyến Liên Mạng (Routing) & Dịch Vụ Mạng Cốt Lõi',
      uetTag: 'Song hành HK4 UET — Trọng tâm môn UET.CN2042 (Mạng máy tính)',
      description: 'Điều khiển đường đi gói tin qua hàng loạt Router (Static Route, OSPF, HSRP), hiểu sâu TCP/UDP, triển khai DHCP, DNS, NAT/PAT kết nối Internet thực tế.',
      lessons: [
        {
          id: 'p3-l1',
          phaseId: 'phase-3',
          order: 9,
          title: 'Bảng định tuyến (Routing Table), Static Route & Floating Static dự phòng',
          subtitle: 'Cách Router đọc bảng chỉ đường, Longest Prefix Match và chỉ số tin cậy Administrative Distance (AD)',
          estimatedMinutes: 25,
          uetLink: 'Trọng tâm Chương Network Layer (Control Plane) của môn UET.CN2042',
          analogy: {
            title: 'Ví dụ đời thường: Biển chỉ đường ở ngã tư & Tuyến xe dự phòng',
            text: 'Khi gói tin đến ngã tư Router, Router mở sổ tay "Bảng định tuyến" (<code>show ip route</code>) ra tra. Quy tắc cực kỳ gắt gao: nếu trong sổ không ghi đường tới địa chỉ đích, Router lập tức VỨT BỎ gói tin (chứ không phát Broadcast hỏi khắp nơi như Switch!). Nếu có 2 tấm biển cùng chỉ tới một vùng nhưng một tấm ghi cụ thể tới "Phố Xuân Thủy (/26)" còn một tấm ghi chung chung "Quận Cầu Giấy (/24)", Router luôn chọn đường cụ thể nhất (Longest Prefix Match). Và nếu đường chính (AD = 1) bị sập, ta chuẩn bị sẵn một đường dự phòng có điểm uy tín thấp hơn (Floating Static AD = 5) để tự động thế chỗ!'
          },
          diagram: {
            width: 740,
            height: 210,
            caption: 'HN-R1 nối ra 2 hướng tới mạng Server HCM: Đường chính (AD=1) qua cáp quang chính; đường dự phòng (AD=5) qua link phụ.',
            nodes: [
              { id: 'lan1', type: 'pc', label: 'LAN Hà Nội', sub: '192.168.10.0/24', x: 85, y: 105 },
              { id: 'r1', type: 'router', label: 'HN-R1', sub: 'G0/0 & G0/1', x: 255, y: 105 },
              { id: 'r2', type: 'router', label: 'HCM-R2', sub: 'Đích .20.0/24', x: 495, y: 105 },
              { id: 'lan2', type: 'server', label: 'Server HCM', sub: '192.168.20.0/24', x: 655, y: 105 }
            ],
            links: [
              { from: 'lan1', to: 'r1', label: 'C (Connected)' },
              { from: 'r1', to: 'r2', label: 'Đường chính (AD=1)' },
              { from: 'r1', to: 'r2', label: 'Floating Static (AD=5)', style: 'dashed' },
              { from: 'r2', to: 'lan2', label: 'C (Connected)' }
            ]
          },
          sections: [
            {
              heading: '1. Ba nguồn tạo nên Bảng định tuyến & Độ tin cậy AD (Administrative Distance)',
              html: '<p>Trong lệnh <code>show ip route</code>, bên trái mỗi dòng có các chữ cái chỉ nguồn gốc đường đi:</p><div class="data-table-wrap"><table class="data-table"><thead><tr><th>Ký hiệu</th><th>Nguồn tuyến đường</th><th>AD mặc định (Càng nhỏ càng tin cậy!)</th><th>Ý nghĩa</th></tr></thead><tbody><tr><td><code>C</code> / <code>L</code></td><td>Directly Connected / Local</td><td><strong>0</strong></td><td>Mạng cắm trực tiếp vào cổng đang UP của chính Router này.</td></tr><tr><td><code>S</code></td><td>Static Route (Định tuyến tĩnh)</td><td><strong>1</strong></td><td>Kỹ sư gõ tay bằng lệnh <code>ip route</code>.</td></tr><tr><td><code>D</code></td><td>EIGRP</td><td><strong>90</strong></td><td>Giao thức định tuyến của riêng hãng Cisco.</td></tr><tr><td><code>O</code></td><td>OSPF</td><td><strong>110</strong></td><td>Giao thức định tuyến động chuẩn mở phổ biến nhất.</td></tr><tr><td><code>R</code></td><td>RIP</td><td><strong>120</strong></td><td>Giao thức cổ dựa vào số bước nhảy (tối đa 15 hop).</td></tr></tbody></table></div><p><strong>Longest Prefix Match:</strong> Khi tra bảng định tuyến, Router LUÔN chọn dòng có Subnet Mask dài nhất (cụ thể nhất) khớp với IP đích (ví dụ <code>/28</code> luôn thắng <code>/24</code> và thắng <code>/0</code>), bất kể AD hay Metric là bao nhiêu!</p>',
              keyTakeaway: 'Thứ tự ưu tiên khớp của Router: (1) Longest Prefix Match (Mask dài nhất) -> (2) Administrative Distance (AD nhỏ nhất) -> (3) Metric.'
            },
            {
              heading: '2. Static Route, Default Route (0.0.0.0/0) & Floating Static',
              html: '<p>Cú pháp chuẩn gõ định tuyến tĩnh trên Cisco IOS:</p><ul><li><strong>Static Route (Chỉ đường cụ thể):</strong> <code>ip route [Mạng đích] [Mask đích] [IP Next-Hop]</code>. Lưu ý phải cấu hình đủ <strong>cả chiều đi lẫn chiều về</strong> (gói tin đi được tới Server nhưng Router đầu kia không biết đường trả về thì lệnh ping vẫn Timeout!).</li><li><strong>Default Route (Tuyến mặc định ra Internet):</strong> <code>ip route 0.0.0.0 0.0.0.0 [IP Next-Hop ISP]</code> — nghĩa là "mọi địa chỉ trên thế giới không có trong bảng LAN thì cứ đẩy hết ra cổng nhà mạng". Hiển thị là <code>S*</code>.</li><li><strong>Floating Static Route (Đường dự phòng):</strong> Thêm một số AD lớn hơn 1 ở cuối lệnh (hoặc lớn hơn OSPF 110 nếu làm backup cho OSPF), ví dụ: <code>ip route 192.168.20.0 255.255.255.0 10.0.2.2 5</code>. Khi đường chính (AD 1) còn sống, đường AD 5 ẩn mình không xuất hiện; hễ đường chính đứt dây, đường AD 5 lập tức "nổi" lên bảng định tuyến!</li></ul>',
              keyTakeaway: 'Định tuyến luôn có 2 chiều! Nếu Ping thất bại, hãy kiểm tra bảng định tuyến ở CẢ Router đi VÀ Router về.'
            }
          ],
          cliPreview: [
            { cmd: 'R1(config)# ip route 192.168.20.0 255.255.255.0 10.0.1.2', desc: 'Cấu hình Static Route tới mạng 20.0/24 qua IP cổng kế tiếp 10.0.1.2' },
            { cmd: 'R1(config)# ip route 192.168.20.0 255.255.255.0 10.0.2.2 5', desc: 'Cấu hình đường dự phòng Floating Static với AD = 5' },
            { cmd: 'R1(config)# ip route 0.0.0.0 0.0.0.0 203.0.113.2', desc: 'Cấu hình Default Route đẩy mọi lưu lượng lạ ra ISP' },
            { cmd: 'R1# show ip route', desc: 'Xem toàn bộ bảng định tuyến của Router' }
          ],
          commonMistakes: [
            'Chỉ cấu hình Static Route ở Router gửi đi mà quên cấu hình đường quay về ở Router đích.',
            'Gõ sai địa chỉ Next-Hop thành IP cổng của chính mình thay vì IP cổng đối diện của Router hàng xóm.',
            'Quên thêm thông số AD lớn hơn 1 ở cuối lệnh khi làm Floating Static.'
          ],
          linkedLabIds: ['lab-07'],
          quiz: [
            {
              question: 'Bảng định tuyến có 3 tuyến đều khớp với IP đích 10.1.5.20: (A) 10.1.5.0/24 qua OSPF (AD 110), (B) 10.1.5.16/28 qua Static (AD 1), (C) 0.0.0.0/0 qua Static (AD 1). Router sẽ chọn tuyến nào?',
              options: ['Tuyến A (/24)', 'Tuyến B (/28)', 'Tuyến C (/0)', 'Chia tải đều cả 3 tuyến'],
              correctIndex: 1,
              explanation: 'Quy tắc Longest Prefix Match chọn Subnet Mask dài nhất (cụ thể nhất) khớp với IP đích: /28 > /24 > /0.'
            },
            {
              question: 'Để tạo một đường Floating Static đóng vai trò dự phòng cho giao thức định tuyến động OSPF (AD = 110), giá trị AD đặt cho lệnh ip route đó phải là bao nhiêu?',
              options: ['AD = 1', 'AD = 90', 'AD = 110', 'AD >= 111 (ví dụ 120 hoặc 150)'],
              correctIndex: 3,
              explanation: 'Để đường dự phòng chỉ nổi lên khi OSPF sập, giá trị AD của nó phải LỚN HƠN AD của OSPF (110).'
            }
          ]
        },
        {
          id: 'p3-l2',
          phaseId: 'phase-3',
          order: 10,
          title: 'Định tuyến động OSPF & Dự phòng Gateway với HSRP',
          subtitle: 'Từ thuật toán Dijkstra ở UET tới OSPF Area 0 thực tế: Wildcard Mask, Neighbor Full & Gateway ảo HSRP',
          estimatedMinutes: 30,
          uetLink: 'Ứng dụng trực tiếp thuật toán Đường đi ngắn nhất Dijkstra học trong UET.MAT1057 & UET.CS1058!',
          analogy: {
            title: 'Ví dụ đời thường: Google Maps cập nhật kẹt xe theo thời gian thực (OSPF)',
            text: 'Static Route giống như tự viết giấy chỉ đường cố định — hễ một con đường sạt lở bạn phải chạy ra sửa lại từng tờ giấy trên mọi ngã tư. Còn <strong>OSPF</strong> giống như tất cả Router cùng cài chung ứng dụng bản đồ: mỗi Router báo cáo các đoạn đường nối quanh mình (LSA) cho cả khu vực biết. Sau đó từng Router dùng thuật toán <strong>Dijkstra</strong> tự tính cây đường đi ngắn nhất dựa vào tốc độ dây cáp (Cost). Đường nào đứt, toàn mạng tự tìm đường vòng mới chỉ trong vài giây!'
          },
          diagram: {
            width: 740,
            height: 220,
            caption: '3 Router chạy OSPF Area 0 tự học đường đi tới nhau; HSRP tạo Virtual Gateway .1 chung giữa R1 (Active) và R2 (Standby).',
            nodes: [
              { id: 'r1', type: 'router', label: 'R1 (Active)', sub: 'OSPF ID 1.1.1.1', x: 185, y: 75 },
              { id: 'r2', type: 'router', label: 'R2 (Standby)', sub: 'OSPF ID 2.2.2.2', x: 185, y: 170 },
              { id: 'r3', type: 'router', label: 'R3 (Core)', sub: 'OSPF ID 3.3.3.3', x: 460, y: 120 },
              { id: 'srv', type: 'server', label: 'Server Farm', sub: '10.10.10.0/24', x: 645, y: 120 }
            ],
            links: [
              { from: 'r1', to: 'r3', label: 'OSPF Area 0' },
              { from: 'r2', to: 'r3', label: 'OSPF Area 0' },
              { from: 'r1', to: 'r2', label: 'HSRP Virtual GW', style: 'dashed' },
              { from: 'r3', to: 'srv', label: 'Quảng bá vào OSPF' }
            ]
          },
          sections: [
            {
              heading: '1. Nguyên lý hoạt động OSPF (Open Shortest Path First)',
              html: '<p>OSPF là giao thức định tuyến trạng thái liên kết (<strong>Link-State</strong>) chuẩn công nghiệp:</p><ul><li><strong>Gửi gói Hello (Multicast 224.0.0.5):</strong> Mỗi 10 giây các Router gửi lời chào thăm dò hàng xóm. Để kết bạn (<strong>Neighbor</strong>) thành công, 2 đầu dây bắt buộc phải khớp: <em>Area ID, Subnet Mask, Hello/Dead Timer</em>.</li><li><strong>7 trạng thái bắt tay đến <code>FULL</code>:</strong> <code>Down → Init → 2-Way → ExStart → Exchange → Loading → FULL</code>. Thấy chữ <code>FULL</code> trong lệnh <code>show ip ospf neighbor</code> là hai Router đã đồng bộ xong toàn bộ bản đồ (LSDB)!</li><li><strong>Router ID (RID):</strong> Tên định danh 32-bit dạng IP (nên đặt tay bằng <code>router-id 1.1.1.1</code> để ổn định).</li><li><strong>Tính Cost (Chi phí đường đi):</strong> <code>Cost = Reference Bandwidth (100 Mbps) / Bandwidth thực tế</code>. Đường 100 Mbps có Cost = 1; đường 10 Mbps có Cost = 10. OSPF luôn chọn tổng Cost nhỏ nhất. (Trong mạng 1 Gbps/10 Gbps cần tăng Reference Bandwidth bằng <code>auto-cost reference-bandwidth 10000</code> để phân biệt được 1G và 10G!).</li><li><strong>Passive-Interface:</strong> Chặn không cho gói OSPF Hello gửi vô ích xuống cổng mạng LAN cắm PC (tăng bảo mật, tránh hacker cắm Router giả vào LAN).</li></ul>',
              keyTakeaway: 'Lệnh quan trọng nhất để kiểm tra OSPF: show ip ospf neighbor (phải thấy trạng thái FULL) và show ip route ospf.'
            },
            {
              heading: '2. Cách tính Wildcard Mask cho OSPF & ACL trong 3 giây',
              html: '<p>Trong câu lệnh <code>network</code> của OSPF, Cisco dùng <strong>Wildcard Mask</strong> (ngược hoàn toàn với Subnet Mask): bit <code>0</code> nghĩa là "phải khớp chính xác", bit <code>255</code> hoặc <code>1</code> nghĩa là "không cần khớp".</p><p><strong>Công thức tính siêu dễ:</strong> Lấy <code>255.255.255.255</code> TRỪ đi <code>Subnet Mask</code>:</p><ul><li><code>/24</code> (255.255.255.0) → Wildcard = <strong>0.0.0.255</strong></li><li><code>/26</code> (255.255.255.192) → Wildcard = <strong>0.0.0.63</strong></li><li><code>/30</code> (255.255.255.252) → Wildcard = <strong>0.0.0.3</strong></li><li>Một IP đơn lẻ (/32) → Wildcard = <strong>0.0.0.0</strong></li></ul>',
              keyTakeaway: 'Wildcard Mask = 255.255.255.255 - Subnet Mask.'
            },
            {
              heading: '3. Dự phòng Default Gateway với HSRP (First Hop Redundancy)',
              html: '<p>Mỗi PC chỉ điền được duy nhất 1 địa chỉ Default Gateway. Nếu có 2 Router ra Internet (R1 và R2) mà R1 bỗng nhiên cháy nguồn, toàn bộ nhân viên công ty sẽ mất mạng dù R2 vẫn sống!</p><p><strong>HSRP (Hot Standby Router Protocol)</strong> giải quyết bằng cách để R1 và R2 cùng đóng giả làm một chiếc Router ảo ở giữa mang địa chỉ IP chung (ví dụ <code>192.168.10.1</code>):</p><ul><li>R1 (Priority cao hơn, vd 110) giữ vai trò <strong>Active</strong> xử lý toàn bộ gói tin thực tế; R2 ở chế độ <strong>Standby</strong> ngồi canh.</li><li>Hễ R1 chết sau 10 giây mất Hello, R2 lập tức nhận IP ảo <code>.1</code> tiếp quản toàn bộ lưu lượng mà nhân viên không phải sửa bất cứ cấu hình nào trên máy tính!</li></ul>',
              keyTakeaway: 'HSRP tách biệt Router vật lý với IP Default Gateway ảo để tránh điểm chết đơn lẻ (Single Point of Failure).'
            }
          ],
          cliPreview: [
            { cmd: 'R1(config)# router ospf 1', desc: 'Khởi chạy tiến trình OSPF số 1 trên Router' },
            { cmd: 'R1(config-router)# router-id 1.1.1.1', desc: 'Đặt tên định danh ổn định cho Router trong OSPF' },
            { cmd: 'R1(config-router)# network 192.168.10.0 0.0.0.255 area 0', desc: 'Quảng bá mạng LAN 10.0/24 vào vùng xương sống Area 0' },
            { cmd: 'R1(config-router)# passive-interface g0/0', desc: 'Không gửi gói OSPF Hello xuống phía cổng LAN cắm PC' },
            { cmd: 'R1(config-if)# standby 1 ip 192.168.10.1', desc: '[HSRP] Bật IP Gateway ảo dùng chung trên nhóm 1' },
            { cmd: 'R1(config-if)# standby 1 priority 110', desc: '[HSRP] Đặt độ ưu tiên cao hơn mặc định 100 để làm Active Router' },
            { cmd: 'R1(config-if)# standby 1 preempt', desc: '[HSRP] Cho phép R1 giành lại quyền Active sau khi sửa xong và bật lại' },
            { cmd: 'R1# show ip ospf neighbor', desc: 'Kiểm tra kết bạn hàng xóm OSPF (cần thấy FULL)' }
          ],
          commonMistakes: [
            'Gõ nhầm Subnet Mask (255.255.255.0) vào câu lệnh network của OSPF thay vì Wildcard Mask (0.0.0.255).',
            'Cấu hình nhầm Area ID (một đầu area 0, đầu kia area 1) khiến hai Router mãi không kết bạn Neighbor.',
            'Quên cấu hình passive-interface phía LAN hoặc quên standby 1 preempt khi muốn Router chính tự nhận lại vai trò Active.'
          ],
          linkedLabIds: ['lab-08'],
          quiz: [
            {
              question: 'Wildcard Mask tương ứng với Subnet Mask /26 (255.255.255.192) khi cấu hình OSPF là gì?',
              options: ['0.0.0.255', '0.0.0.192', '0.0.0.63', '0.0.0.31'],
              correctIndex: 2,
              explanation: '255.255.255.255 - 255.255.255.192 = 0.0.0.63.'
            },
            {
              question: 'Để hai Router OSPF kết bạn thành công ở trạng thái FULL, tham số nào sau đây KHÔNG BẮT BUỘC phải giống nhau?',
              options: ['Area ID', 'Hello và Dead Timer', 'OSPF Process ID (ví dụ router ospf 1 vs router ospf 10)', 'Subnet Mask trên đoạn dây nối chung'],
              correctIndex: 2,
              explanation: 'OSPF Process ID chỉ có ý nghĩa cục bộ bên trong từng Router; R1 chạy process 1 vẫn kết bạn bình thường với R2 chạy process 99.'
            },
            {
              question: 'Trong HSRP, lệnh nào giúp Router chính (Priority 110) tự động giành lại quyền Active sau khi bị cúp điện và khởi động lại?',
              options: ['standby 1 track', 'standby 1 preempt', 'passive-interface', 'no shutdown'],
              correctIndex: 1,
              explanation: 'Mặc định HSRP không cướp quyền Active đang chạy; phải thêm lệnh standby <group> preempt.'
            }
          ]
        },
        {
          id: 'p3-l3',
          phaseId: 'phase-3',
          order: 11,
          title: 'TCP vs UDP & Bộ tứ dịch vụ sống còn: DHCP, DNS, NTP, Syslog',
          subtitle: 'Bắt tay 3 bước TCP, quy trình DHCP DORA, DHCP Relay (ip helper-address), phân giải tên miền DNS & đồng bộ giám sát',
          estimatedMinutes: 25,
          uetLink: 'Trọng tâm phần Transport Layer & Application Layer của UET.CN2042',
          analogy: {
            title: 'Ví dụ đời thường: Gọi điện xác nhận (TCP) vs Gửi phát thanh (UDP) và Lễ tân cấp thẻ phòng (DHCP)',
            text: 'TCP giống như gửi thư bảo đảm có ký nhận từng trang: "Alo nghe rõ không? (SYN)" -> "Rõ, sẵn sàng nhận! (SYN-ACK)" -> "Ok bắt đầu gửi nhé! (ACK)". Mất trang nào gửi lại trang đó. Còn UDP giống như phát thanh trực tiếp trận bóng đá: nhanh nhất có thể, rớt 1 chữ kệ luôn không quay lại đọc! Khi bạn vừa bước vào quán cà phê kết nối Wi-Fi, dịch vụ DHCP giống lễ tân cấp phát ngay cho bạn 4 thông số: Địa chỉ IP, Subnet Mask, Default Gateway và DNS Server trong vòng 1 nốt nhạc!'
          },
          diagram: {
            width: 740,
            height: 215,
            caption: 'PC ở VLAN 10 gửi Broadcast DHCP Discover; Router R1 chặn Broadcast nhưng chuyển tiếp (Unicast) tới DHCP Server nhờ ip helper-address.',
            nodes: [
              { id: 'pc1', type: 'pc', label: 'PC Mới (VLAN 10)', sub: 'Chưa có IP -> Gửi Discover', x: 95, y: 105 },
              { id: 'sw1', type: 'switch', label: 'Switch SW1', sub: 'Chuyển tiếp Broadcast', x: 265, y: 105 },
              { id: 'r1', type: 'router', label: 'Router R1', sub: 'ip helper-address 10.0.99.10', x: 455, y: 105 },
              { id: 'srv', type: 'server', label: 'DHCP & DNS Server', sub: '10.0.99.10 (Mạng Server)', x: 645, y: 105 }
            ],
            links: [
              { from: 'pc1', to: 'sw1', label: 'Broadcast' },
              { from: 'sw1', to: 'r1', label: 'Discover' },
              { from: 'r1', to: 'srv', label: 'DHCP Relay (Unicast)', style: 'trunk' }
            ]
          },
          sections: [
            {
              heading: '1. Giao thức tầng Giao vận: TCP vs UDP & Các số Port phải thuộc lòng',
              html: '<p><strong>TCP (Transmission Control Protocol):</strong> Tin cậy 100%, bắt tay 3 bước (SYN → SYN-ACK → ACK), đánh số thứ tự, tự gửi lại gói mất và điều chỉnh tốc độ (Flow Control). Dùng cho Web (HTTP 80, HTTPS 443), SSH (22), FTP (20/21), Email (SMTP 25).</p><p><strong>UDP (User Datagram Protocol):</strong> Không thiết lập kết nối, tiêu đề chỉ 8 byte siêu nhẹ, độ trễ cực thấp. Dùng cho DNS (53), DHCP (67/68), NTP (123), SNMP (161), gọi thoại VoIP/Zoom và chơi game online!</p>',
              keyTakeaway: 'Port nổi tiếng hay hỏi thi: FTP (20/21), SSH (22), Telnet (23), DNS (53), DHCP (67/68), HTTP (80), NTP (123), HTTPS (443).'
            },
            {
              heading: '2. Tiến trình DHCP (D-O-R-A) & Lệnh vàng ip helper-address',
              html: '<p>Quy trình PC xin IP tự động gồm 4 bước viết tắt là <strong>DORA</strong>: <strong>D</strong>iscover (PC phát Broadcast tìm DHCP) → <strong>O</strong>ffer (Server chào mời 1 IP) → <strong>R</strong>equest (PC xác nhận xin IP đó) → <strong>A</strong>cknowledge (Server chốt cấp phát kèm thời hạn Lease Time).</p><p><strong>Vấn đề kinh điển ở doanh nghiệp:</strong> DHCP Server thường nằm tập trung ở phòng Server (VLAN 99), trong khi nhân viên ngồi ở VLAN 10, VLAN 20. Vì gói Discover đầu tiên là <strong>Broadcast</strong> mà Router mặc định CHẶN Broadcast nên PC không bao giờ tới được Server! Giải pháp: vào cổng Gateway (<code>g0/0.10</code> hoặc <code>interface vlan 10</code>) gõ lệnh <code>ip helper-address &lt;IP_DHCP_Server&gt;</code> — Router sẽ đổi gói Broadcast đó thành Unicast gửi thẳng tới DHCP Server!</p>',
              keyTakeaway: 'Nếu DHCP Server nằm khác mạng/VLAN với PC, bắt buộc phải cấu hình ip helper-address trên cổng Gateway của VLAN chứa PC!'
            },
            {
              heading: '3. DNS, NTP và Syslog / SNMP — Vận hành hệ thống chuyên nghiệp',
              html: '<ul><li><strong>DNS (Domain Name System - Port 53):</strong> "Danh bạ điện thoại của Internet" — dịch tên miền dễ nhớ (<code>uet.vnu.edu.vn</code>) sang địa chỉ IP (<code>A</code> cho IPv4, <code>AAAA</code> cho IPv6, <code>CNAME</code> cho bí danh).</li><li><strong>NTP (Network Time Protocol - Port 123):</strong> Đồng bộ đồng hồ mọi Router/Switch/Server chính xác tới từng mili-giây. Nếu giờ trên các máy lệch nhau, khi xảy ra tấn công mạng bạn sẽ không thể đối chiếu log!</li><li><strong>Syslog (UDP 514) & SNMP:</strong> Syslog đẩy nhật ký sự kiện (cổng nào vừa tắt, ai vừa đăng nhập sai mật khẩu) về máy chủ trung tâm; SNMP giúp vẽ biểu đồ băng thông CPU/RAM thiết bị theo thời gian thực.</li></ul>',
              keyTakeaway: 'Luôn cấu hình NTP đồng bộ thời gian chuẩn trước khi thu thập log Syslog từ các thiết bị mạng.'
            }
          ],
          cliPreview: [
            { cmd: 'R1(config)# ip dhcp excluded-address 192.168.10.1 192.168.10.10', desc: 'Chừa lại 10 IP đầu tiên để đặt tĩnh cho Router, Switch, Máy in' },
            { cmd: 'R1(config)# ip dhcp pool VLAN10_POOL', desc: 'Tạo kho cấp phát IP trên chính Router Cisco' },
            { cmd: 'R1(dhcp-config)# network 192.168.10.0 255.255.255.0', desc: 'Khai báo dải mạng cần cấp' },
            { cmd: 'R1(dhcp-config)# default-router 192.168.10.1', desc: 'Cấp kèm Default Gateway cho PC' },
            { cmd: 'R1(dhcp-config)# dns-server 8.8.8.8', desc: 'Cấp kèm địa chỉ DNS Server' },
            { cmd: 'R1(config-subif)# ip helper-address 10.0.99.10', desc: 'Chuyển tiếp yêu cầu xin IP sang DHCP Server tập trung đặt ở VLAN khác' },
            { cmd: 'R1# show ip dhcp binding', desc: 'Xem danh sách máy đang thuê IP từ Router' }
          ],
          commonMistakes: [
            'Quên lệnh ip dhcp excluded-address khiến Router cấp nhầm chính IP Gateway .1 cho một PC gây xung đột IP toàn VLAN!',
            'Đặt DHCP Server khác VLAN nhưng quên gõ ip helper-address trên cổng Gateway.',
            'Quên khai báo dns-server trong DHCP pool nên PC ping được 8.8.8.8 nhưng vào trình duyệt gõ google.com lại không mở được.'
          ],
          linkedLabIds: ['lab-09'],
          quiz: [
            {
              question: 'Thứ tự 4 bước trao đổi bản tin trong quá trình một máy tính xin cấp địa chỉ IP động qua DHCP là gì?',
              options: [
                'Discover → Request → Offer → Ack',
                'Discover → Offer → Request → Ack',
                'SYN → SYN-ACK → ACK → Discover',
                'Offer → Discover → Ack → Request'
              ],
              correctIndex: 1,
              explanation: 'Viết tắt dễ nhớ: DORA (Discover -> Offer -> Request -> Acknowledge).'
            },
            {
              question: 'Tại sao khi đặt DHCP Server ở VLAN 99 còn các PC nằm ở VLAN 10, bạn phải cấu hình lệnh ip helper-address trên cổng Gateway của VLAN 10?',
              options: [
                'Vì DHCP Discover sử dụng gói tin Broadcast mà Router mặc định chặn không cho đi sang mạng khác',
                'Vì DHCP chạy trên tầng 1',
                'Để tăng tốc độ dây cáp lên 10 Gbps',
                'Để mã hóa mật khẩu quản trị'
              ],
              correctIndex: 0,
              explanation: 'Router chặn Broadcast ở ranh giới các VLAN/Subnet. ip helper-address chuyển gói Broadcast DHCP thành Unicast chuyển tiếp tới DHCP Server.'
            },
            {
              question: 'Nếu PC ping được tới 8.8.8.8 (thành công), nhưng gõ google.com trên trình duyệt lại báo không tìm thấy trang, nhiều khả năng dịch vụ nào đang gặp lỗi?',
              options: ['STP', 'ARP', 'DNS', 'Switch Port Security'],
              correctIndex: 2,
              explanation: 'Ping IP thành công chứng tỏ kết nối mạng IP bình thường; không vào được bằng tên miền chứng tỏ lỗi phân giải tên miền DNS.'
            }
          ]
        },
        {
          id: 'p3-l4',
          phaseId: 'phase-3',
          order: 12,
          title: 'NAT & PAT (NAT Overload) — Kết nối mạng nội bộ ra Internet',
          subtitle: 'Giải mã 4 thuật ngữ Inside/Outside Local/Global và cấu hình Static NAT + PAT trên Router biên',
          estimatedMinutes: 25,
          uetLink: 'Giải thích cơ chế cốt lõi giúp hàng nghìn sinh viên tại KTX/UET dùng chung vài IP Public ra Internet!',
          analogy: {
            title: 'Ví dụ đời thường: Tổng đài số máy nhánh của một Tập đoàn',
            text: 'Công ty có 500 nhân viên dùng các số nội bộ riêng (Private IP <code>192.168.1.x</code>), nhưng nhà mạng VNPT chỉ cấp cho công ty đúng 1 số điện thoại đường dây nóng công khai (Public IP, vd <code>203.0.113.1</code>). Khi nhân viên A gọi ra ngoài, lễ tân tổng đài (Router chạy <strong>PAT</strong>) thay số gọi đi thành <code>203.0.113.1</code> nhưng gắn thêm một "mã số phiên phụ" (Số Port, vd <code>:50001</code>). Khi đầu dây ngoài gọi trả lời về cổng <code>:50001</code>, lễ tân tra sổ đưa chính xác về cho máy nhân viên A!'
          },
          diagram: {
            width: 740,
            height: 205,
            caption: 'PAT (NAT Overload) dịch hàng loạt IP Private (Inside) sang chung 1 IP Public trên cổng ngoài của Edge Router kèm Port duy nhất.',
            nodes: [
              { id: 'pc1', type: 'pc', label: 'PC1 (Inside)', sub: '192.168.1.10:49152', x: 100, y: 60 },
              { id: 'pc2', type: 'pc', label: 'PC2 (Inside)', sub: '192.168.1.20:49153', x: 100, y: 155 },
              { id: 'r1', type: 'router', label: 'Edge Router (NAT)', sub: 'ip nat inside -> outside', x: 355, y: 108 },
              { id: 'isp', type: 'cloud', label: 'ISP / Internet', sub: 'IP Public: 203.0.113.1', x: 540, y: 108 },
              { id: 'web', type: 'server', label: 'Web 8.8.8.8', sub: 'Nhìn thấy 203.0.113.1', x: 675, y: 108 }
            ],
            links: [
              { from: 'pc1', to: 'r1', label: 'ip nat inside' },
              { from: 'pc2', to: 'r1', label: 'ip nat inside' },
              { from: 'r1', to: 'isp', label: 'ip nat outside (PAT)', style: 'trunk' },
              { from: 'isp', to: 'web', label: ':80/:443' }
            ]
          },
          sections: [
            {
              heading: '1. Bốn thuật ngữ địa chỉ trong NAT (Inside / Outside, Local / Global)',
              html: '<p>Đây là phần hay hỏi thi nhất của CCNA — hãy nhớ theo quy tắc cặp đôi từ khóa:</p><ul><li><strong>Inside Local:</strong> Địa chỉ Private thật của máy bạn bên trong LAN (vd: <code>192.168.1.10</code>).</li><li><strong>Inside Global:</strong> Địa chỉ Public đại diện cho máy bạn sau khi đi qua Router NAT ra Internet (vd: <code>203.0.113.1</code>).</li><li><strong>Outside Global:</strong> Địa chỉ Public thật của máy chủ ngoài Internet (vd: <code>8.8.8.8</code>).</li><li><strong>Outside Local:</strong> Địa chỉ của máy chủ ngoài dưới góc nhìn của mạng nội bộ (thường trùng Outside Global).</li></ul>',
              keyTakeaway: 'Mẹo nhớ: "Inside" = máy bên trong công ty mình. "Local" = nhìn từ trong LAN. "Global" = nhìn từ ngoài Internet.'
            },
            {
              heading: '2. Ba kiểu NAT thường dùng: Static NAT, Dynamic NAT & PAT',
              html: '<div class="data-table-wrap"><table class="data-table"><thead><tr><th>Loại NAT</th><th>Cơ chế ánh xạ</th><th>Khi nào sử dụng?</th></tr></thead><tbody><tr><td><strong>Static NAT</strong> (1-to-1)</td><td>Gắn chết 1 Private IP ↔ 1 Public IP (hoặc kèm Port cụ thể gọi là Port Forwarding).</td><td>Công bố Web Server / Mail Server nội bộ cho người ngoài Internet truy cập vào được.</td></tr><tr><td><strong>Dynamic NAT</strong> (Nhiều-to-Nhiều)</td><td>Thuê một nhóm nhiều IP Public (Pool), ai dùng trước cấp trước (hết IP là người sau nhịn).</td><td>Ít dùng ngày nay vì tốn kém IP Public.</td></tr><tr><td><strong>PAT / NAT Overload</strong> (Nhiều-to-1)</td><td>Hàng nghìn máy Private dùng chung <strong>1 IP Public duy nhất</strong> nhờ phân biệt theo <strong>Số Port nguồn</strong>.</td><td><strong>99% mạng gia đình và doanh nghiệp</strong> dùng cách này để đi Internet!</td></tr></tbody></table></div>',
              keyTakeaway: 'Chữ "overload" ở cuối lệnh ip nat inside source list 1 interface g0/1 overload chính là thứ kích hoạt chế độ PAT!'
            }
          ],
          cliPreview: [
            { cmd: 'Edge(config)# interface g0/0', desc: 'Cổng quay vào mạng LAN nội bộ' },
            { cmd: 'Edge(config-if)# ip nat inside', desc: 'Đánh dấu cổng phía TRONG' },
            { cmd: 'Edge(config)# interface g0/1', desc: 'Cổng nối ra nhà mạng ISP' },
            { cmd: 'Edge(config-if)# ip nat outside', desc: 'Đánh dấu cổng phía NGOÀI' },
            { cmd: 'Edge(config)# access-list 1 permit 192.168.0.0 0.0.255.255', desc: 'Chỉ định dải IP nội bộ nào được phép dịch ra ngoài' },
            { cmd: 'Edge(config)# ip nat inside source list 1 interface g0/1 overload', desc: 'Bật PAT dùng chung IP trên cổng g0/1 cho toàn bộ danh sách ACL 1' },
            { cmd: 'Edge(config)# ip nat inside source static tcp 192.168.10.100 80 203.0.113.1 80', desc: '[Static Port Forwarding] Mở cổng 80 Web Server nội bộ ra ngoài' },
            { cmd: 'Edge# show ip nat translations', desc: 'Kiểm tra bảng ánh xạ các kết nối đang dịch địa chỉ' }
          ],
          commonMistakes: [
            'Quên từ khóa overload ở cuối câu lệnh PAT -> chỉ đúng 1 máy đầu tiên ra được mạng, máy thứ 2 bị chặn!',
            'Quên gán ip nat inside và ip nat outside đúng chiều cổng -> NAT hoàn toàn không chạy.',
            'Quên cấu hình Default Route (ip route 0.0.0.0 0.0.0.0 ...) ra ISP song song với NAT.'
          ],
          linkedLabIds: ['lab-11'],
          quiz: [
            {
              question: 'Khi chạy lệnh "show ip nat translations", cột "Inside Global" thể hiện địa chỉ nào?',
              options: [
                'Địa chỉ IP thật của máy chủ Google (8.8.8.8)',
                'Địa chỉ Private của PC trong mạng nội bộ (192.168.1.10)',
                'Địa chỉ Public mà Router NAT dùng để đại diện cho máy LAN khi đi ra Internet',
                'Địa chỉ MAC của Router biên'
              ],
              correctIndex: 2,
              explanation: 'Inside = máy bên trong mạng mình; Global = địa chỉ công khai nhìn từ Internet sau khi đã được Router dịch qua NAT.'
            },
            {
              question: 'Để hàng trăm máy tính trong ký túc xá UET có thể truy cập Internet đồng thời thông qua DUY NHẤT 1 địa chỉ IP Public của cổng Router biên, bạn dùng kỹ thuật nào?',
              options: ['Static NAT', 'PAT (NAT Overload)', 'DHCP Snooping', 'Spanning Tree'],
              correctIndex: 1,
              explanation: 'PAT (Port Address Translation) sử dụng Port nguồn khác nhau để ánh xạ hàng nghìn kết nối Private vào cùng 1 IP Public.'
            }
          ]
        }
      ]
    },
    {
      id: 'phase-4',
      order: 4,
      title: 'Phase 4: Bảo Mật Hạ Tầng, Không Dây, NetDevOps (CN8 Advantage) & Sự Nghiệp',
      uetTag: 'Song hành HK5 – HK8 UET (UET.CS3145, UET.CE2020, UET.CN3124, UET.CS4022)',
      description: 'Hoàn thiện năng lực kỹ sư mạng hiện đại: lọc gói ACL, bảo mật L2, Firewall/VPN/Wi-Fi, làm chủ Linux Networking & Python tự động hóa cấu hình mạng, Cloud VPC và chinh phục CCNA.',
      lessons: [
        {
          id: 'p4-l1',
          phaseId: 'phase-4',
          order: 13,
          title: 'Bảo mật Tầng 2 & Tầng 3: ACLs (Standard/Extended) & Switch Port Security',
          subtitle: 'Cách viết Access Control List không bao giờ bóp nhầm người nhà, Wildcard Mask và chống cắm thiết bị lạ',
          estimatedMinutes: 28,
          uetLink: 'Chuẩn bị nền tảng cho môn Tự chọn UET.CN3124 (An toàn và an ninh mạng)',
          analogy: {
            title: 'Ví dụ đời thường: Anh bảo vệ cầm danh sách khách mời kiểm tra từ trên xuống dưới',
            text: '<strong>ACL (Access Control List)</strong> là một tờ danh sách các luật Cho phép (Permit) hoặc Chặn (Deny) gắn lên cổng Router. Anh bảo vệ đọc từng dòng <strong>từ trên xuống dưới</strong>: hễ khớp dòng nào thì thực thi ngay lập tức và NGỪNG đọc các dòng sau! Đặc biệt ở dưới cùng tờ giấy luôn có một dòng vô hình gọi là <strong>implicit deny any</strong> ("Cấm tất cả những gì không được nhắc tên ở trên"). Vì vậy nếu chỉ viết 1 dòng <code>deny</code> mà quên thêm <code>permit ip any any</code> bên dưới, bạn sẽ tự khóa chết toàn bộ mạng công ty!'
          },
          diagram: {
            width: 740,
            height: 210,
            caption: 'Quy tắc vàng đặt ACL: Extended ACL (chi tiết theo IP + Port) đặt gần NGUỒN (G0/0 IN); Standard ACL đặt gần ĐÍCH (G0/1 OUT).',
            nodes: [
              { id: 'guest', type: 'pc', label: 'VLAN Khách', sub: '192.168.30.10', x: 95, y: 65 },
              { id: 'tech', type: 'pc', label: 'VLAN Kỹ thuật', sub: '192.168.20.10', x: 95, y: 155 },
              { id: 'sw1', type: 'switch', label: 'SW1 (Port Security)', sub: 'Chống cắm MAC lạ', x: 290, y: 110 },
              { id: 'r1', type: 'router', label: 'Router R1 (ACL)', sub: 'Lọc Extended ACL tại G0/0 IN', x: 485, y: 110 },
              { id: 'srv', type: 'server', label: 'Server Tài chính', sub: '10.0.99.50 (SSH/HTTP)', x: 655, y: 110 }
            ],
            links: [
              { from: 'guest', to: 'sw1', label: 'Cấm SSH' },
              { from: 'tech', to: 'sw1', label: 'Cho SSH/HTTP' },
              { from: 'sw1', to: 'r1', label: 'Trunk' },
              { from: 'r1', to: 'srv', label: 'Cho phép hợp lệ' }
            ]
          },
          sections: [
            {
              heading: '1. So sánh Standard ACL vs Extended ACL & Vị trí đặt chuẩn',
              html: '<div class="data-table-wrap"><table class="data-table"><thead><tr><th>Đặc điểm</th><th>Standard ACL (Số 1–99)</th><th>Extended ACL (Số 100–199 hoặc Named)</th></tr></thead><tbody><tr><td><strong>Kiểm tra được gì?</strong></td><td>Chỉ xem duy nhất <strong>IP Nguồn</strong>.</td><td>Xem đủ: <strong>Giao thức (TCP/UDP/ICMP) + IP Nguồn + IP Đích + Số Port đích</strong>.</td></tr><tr><td><strong>Ví dụ sử dụng</strong></td><td>Cho phép toàn bộ dải LAN vào NAT (hoặc giới hạn chỉ IP Admin được SSH vào Router).</td><td>"Cho phép VLAN Kỹ thuật vào Web (Port 80), cấm VLAN Khách SSH (Port 22) vào Server".</td></tr><tr><td><strong>Vị trí đặt tối ưu</strong></td><td>Đặt <strong>GẦN ĐÍCH</strong> nhất có thể (vì không phân biệt được đích nên đặt gần nguồn sẽ chặn nhầm sạch đường đi chỗ khác!).</td><td>Đặt <strong>GẦN NGUỒN</strong> nhất có thể (chặn ngay từ cửa ngõ trước khi gói tin tốn băng thông đi vòng vèo!).</td></tr></tbody></table></div>',
              keyTakeaway: 'Quy tắc vàng: Standard đặt gần ĐÍCH — Extended đặt gần NGUỒN! Mỗi cổng chỉ gắn được tối đa 1 ACL cho chiều IN và 1 ACL cho chiều OUT.'
            },
            {
              heading: '2. Bảo vệ Switch Tầng 2: Port Security, DHCP Snooping & Dynamic ARP Inspection',
              html: '<p>Trong văn phòng, ai đó có thể rút dây máy in ra cắm Laptop riêng hoặc cắm bộ phát Wi-Fi lậu gây sập mạng. Bộ 3 khiên phòng thủ Switch gồm:</p><ul><li><strong>Port Security:</strong> Giới hạn số lượng địa chỉ MAC tối đa trên 1 cổng Access (thường là <code>maximum 1</code> hoặc <code>2</code>), tự học địa chỉ máy nhân viên đầu tiên (<code>mac-address sticky</code>) và khóa cổng hoặc vứt gói (<code>violation shutdown / restrict</code>) nếu có MAC lạ cắm vào.</li><li><strong>DHCP Snooping:</strong> Đánh dấu cổng nối DHCP Server thật là <code>trusted</code>, còn mọi cổng PC là <code>untrusted</code> -> ngăn chặn kẻ xấu giả làm DHCP Server phát IP độc hại (Rogue DHCP).</li><li><strong>Dynamic ARP Inspection (DAI):</strong> Dựa vào bảng của DHCP Snooping để chống tấn công nghe lén ARP Spoofing / Man-in-the-Middle trong LAN.</li></ul>',
              keyTakeaway: 'Cấu hình Port Security bắt buộc cổng đó phải đang ở switchport mode access (không chạy trên cổng mode dynamic/trunk).'
            }
          ],
          cliPreview: [
            { cmd: 'R1(config)# ip access-list extended PROTECT_SERVER', desc: 'Tạo Extended Named ACL dễ đọc và dễ sửa dòng' },
            { cmd: 'R1(config-ext-nacl)# deny tcp 192.168.30.0 0.0.0.255 host 10.0.99.50 eq 22', desc: 'Cấm VLAN Khách (30.0/24) dùng SSH (22) vào Server' },
            { cmd: 'R1(config-ext-nacl)# permit ip any any', desc: 'CỰC QUAN TRỌNG: Cho phép mọi lưu lượng khác (tránh dính implicit deny any!)' },
            { cmd: 'R1(config-subif)# ip access-group PROTECT_SERVER in', desc: 'Áp ACL lên chiều ĐI VÀO của cổng phụ thuộc VLAN Khách' },
            { cmd: 'SW1(config-if)# switchport port-security', desc: 'Bật bảo mật cổng trên cổng Access' },
            { cmd: 'SW1(config-if)# switchport port-security maximum 1', desc: 'Chỉ cho phép tối đa 1 thiết bị cắm vào cổng này' },
            { cmd: 'SW1(config-if)# switchport port-security mac-address sticky', desc: 'Tự động học và khóa dính MAC của thiết bị đầu tiên' }
          ],
          commonMistakes: [
            'Viết lệnh deny ở dòng 1 mà quên viết permit ip any any ở dòng cuối -> chặn đứng toàn bộ mạng!',
            'Quên gắn ACL vào cổng bằng lệnh ip access-group <tên> in/out (tạo xong vứt đó chưa áp lên cổng nào).',
            'Nhầm chiều IN (gói tin đi từ dây cáp VÀO trong Router) với chiều OUT (gói tin từ trong Router đi RA dây cáp).'
          ],
          linkedLabIds: ['lab-10'],
          quiz: [
            {
              question: 'Bạn viết một Extended ACL chỉ gồm đúng 2 dòng từ chối (deny) quyền truy cập tới Server Kế toán, sau đó áp lên cổng G0/0 chiều IN. Điều gì sẽ xảy ra với người dùng muốn lướt web Google?',
              options: [
                'Lướt Google bình thường vì Google không bị cấm',
                'Mất hoàn toàn kết nối tới Google và mọi nơi khác do dính Implicit Deny Any ở cuối ACL',
                'Router tự động bỏ qua ACL',
                'Chỉ bị chậm hơn một nửa'
              ],
              correctIndex: 1,
              explanation: 'Cuối mọi ACL luôn tồn tại một dòng "deny ip any any" ngầm định. Nếu không viết "permit ip any any" ở cuối, mọi gói không khớp 2 dòng trên đều bị hủy!'
            },
            {
              question: 'Theo khuyến nghị thiết kế chuẩn của Cisco, một Extended ACL nên được đặt ở đâu?',
              options: [
                'Càng gần nguồn (Source) gửi gói tin càng tốt',
                'Càng gần đích (Destination) càng tốt',
                'Trên Switch Layer 2',
                'Ở bất kỳ đâu trên Internet'
              ],
              correctIndex: 0,
              explanation: 'Extended ACL lọc chính xác cả nguồn, đích và Port nên đặt càng gần nguồn càng tốt để hủy gói tin rác ngay lập tức, tiết kiệm băng thông mạng.'
            }
          ]
        },
        {
          id: 'p4-l2',
          phaseId: 'phase-4',
          order: 14,
          title: 'Firewall, VPN IPsec, Wi-Fi Doanh nghiệp & WAN/QoS',
          subtitle: 'Từ Stateful Firewall, đường hầm VPN bảo mật, kiến trúc Wi-Fi WLC-AP (CAPWAP) tới BGP và SD-WAN',
          estimatedMinutes: 25,
          uetLink: 'Mở rộng kiến thức An toàn mạng UET.CN3124 & Truyền thông đa phương tiện UET.CS3153',
          analogy: {
            title: 'Ví dụ đời thường: Hải quan thông minh (Firewall) & Đường hầm bí mật dưới lòng đất (VPN)',
            text: 'ACL giống tờ giấy quy định cứng nhắc, còn <strong>Stateful Firewall</strong> thông minh biết ghi nhớ ngữ cảnh: "À, máy nhân viên bên trong vừa gửi yêu cầu mở trang web ra ngoài, vậy lát nữa gói tin trả lời từ ngoài quay về thì mở cửa tự động cho nó vào, còn ai tự dưng từ ngoài Internet gõ cửa đòi vào thì chặn!". Còn <strong>VPN IPsec</strong> giống như bạn đào một đường hầm bọc thép bí mật xuyên bên dưới lòng đại lộ Internet công cộng — kết nối an toàn chi nhánh Hà Nội và Sài Gòn như thể cắm chung một sợi dây LAN.'
          },
          diagram: {
            width: 740,
            height: 215,
            caption: 'Kết nối trụ sở chính qua Firewall + VPN IPsec tới chi nhánh; hệ thống Wi-Fi doanh nghiệp quản lý tập trung qua WLC.',
            nodes: [
              { id: 'wlc', type: 'switch', label: 'WLC (Bộ điều khiển)', sub: 'Quản lý tập trung AP', x: 95, y: 65 },
              { id: 'ap', type: 'ap', label: 'Lightweight AP', sub: 'Hầm CAPWAP tới WLC', x: 95, y: 165 },
              { id: 'fw', type: 'firewall', label: 'Stateful Firewall', sub: 'Kiểm soát vùng DMZ/LAN', x: 300, y: 115 },
              { id: 'isp', type: 'cloud', label: 'Internet Công cộng', sub: 'Đường hầm VPN IPsec mã hóa', x: 500, y: 115 },
              { id: 'br', type: 'router', label: 'Chi nhánh HCM', sub: '10.20.0.0/16', x: 660, y: 115 }
            ],
            links: [
              { from: 'wlc', to: 'ap', label: 'CAPWAP' },
              { from: 'wlc', to: 'fw', label: 'LAN/DMZ' },
              { from: 'fw', to: 'isp', label: 'IPsec Tunnel', style: 'trunk' },
              { from: 'isp', to: 'br', label: 'Mã hóa AES', style: 'trunk' }
            ]
          },
          sections: [
            {
              heading: '1. An toàn thông tin (CIA Triad), Stateful Firewall & VPN IPsec',
              html: '<ul><li><strong>Tam giác bảo mật CIA:</strong> <strong>Confidentiality</strong> (Bí mật — mã hóa AES), <strong>Integrity</strong> (Toàn vẹn — hàm băm SHA-256 kiểm tra dữ liệu không bị sửa giữa đường), <strong>Availability</strong> (Sẵn sàng — chống DDoS, dự phòng HSRP).</li><li><strong>Stateful Firewall:</strong> Lưu bảng trạng thái phiên kết nối (State Table), hỗ trợ chia vùng an toàn: <em>Inside (Tin cậy) → DMZ (Chứa Web Server công khai) → Outside (Internet nguy hiểm)</em>.</li><li><strong>VPN IPsec:</strong> Xây dựng kênh truyền bảo mật qua Internet công cộng (Site-to-Site nối 2 văn phòng hoặc Remote Access cho nhân viên làm việc từ xa).</li></ul>',
              keyTakeaway: 'Firewall khác Router ACL ở chỗ Stateful Firewall theo dõi trạng thái phiên (tự mở đường về cho kết nối hợp lệ khởi phát từ bên trong).'
            },
            {
              heading: '2. Wi-Fi Doanh nghiệp: 2.4GHz vs 5GHz, WPA2/3 & WLC-AP (CAPWAP)',
              html: '<p><strong>Băng tần:</strong> <code>2.4 GHz</code> xuyên tường tốt, tầm xa nhưng chỉ có 3 kênh không chồng lấn (1, 6, 11) và dễ nhiễu. <code>5 GHz</code> / <code>6 GHz</code> ít nhiễu, rất nhiều kênh rộng cho tốc độ cao nhưng xuyên tường yếu hơn.</p><p><strong>Kiến trúc doanh nghiệp (Trường UET / Tòa văn phòng):</strong> Với 100 cục phát Wi-Fi, không thể cấu hình tay từng cục! Doanh nghiệp dùng mô hình <strong>Split-MAC</strong>: hàng trăm <strong>Lightweight AP</strong> nối về một bộ não trung tâm gọi là <strong>WLC (Wireless LAN Controller)</strong> qua đường hầm <strong>CAPWAP (UDP 5246/5247)</strong>. Khi cập nhật mật khẩu Wi-Fi hoặc chính sách xác thực doanh nghiệp <strong>WPA2/WPA3-Enterprise (802.1X + RADIUS Server — đăng nhập bằng tài khoản sinh viên VNU riêng từng người)</strong>, chỉ cần bấm 1 lần trên WLC là 100 AP cập nhật đồng bộ!</p>',
              keyTakeaway: 'Ở gia đình dùng WPA2/3-Personal (chung 1 mật khẩu); ở trường học/công ty dùng WPA2/3-Enterprise (802.1X RADIUS — mỗi người 1 tài khoản).'
            },
            {
              heading: '3. Khái niệm WAN hiện đại: BGP, MPLS, SD-WAN & QoS',
              html: '<ul><li><strong>BGP (Border Gateway Protocol):</strong> Giao thức định tuyến "xương sống của cả Internet", nối các Hệ tự trị (AS — nhà mạng Viettel, VNPT, Google, Cloudflare) lại với nhau (khác với OSPF chỉ chạy bên trong nội bộ 1 công ty).</li><li><strong>SD-WAN (Software-Defined WAN):</strong> Công nghệ hiện đại cho phép doanh nghiệp gộp cả cáp quang đắt tiền (MPLS) lẫn đường Internet FTTH giá rẻ lại, tự động đo độ trễ để chuyển cuộc gọi Zoom/Teams sang đường mượt nhất!</li><li><strong>QoS (Quality of Service):</strong> Gắn nhãn ưu tiên vào gói tin để cuộc gọi thoại/video (cực nhạy cảm độ trễ) luôn được Router cho đi "làn ưu tiên" trước file tải torrent/backup dữ liệu.</li></ul>',
              keyTakeaway: 'OSPF dùng trong nội bộ doanh nghiệp (IGP); BGP dùng để kết nối giữa các nhà mạng/tổ chức lớn với Internet (EGP).'
            }
          ],
          cliPreview: [
            { cmd: 'R1(config)# crypto isakmp policy 10', desc: 'Khởi tạo chính sách bắt tay giai đoạn 1 cho hầm VPN IPsec' },
            { cmd: 'R1(config-if)# crypto map VPN_MAP', desc: 'Áp chính sách mã hóa hầm VPN lên cổng WAN quay ra Internet' },
            { cmd: 'SW1(config)# dot11 / wireless ... (hoặc cấu hình trên giao diện Web WLC)', desc: 'Cấu hình xác thực 802.1X / SSID qua WLC trong mạng Wi-Fi doanh nghiệp' }
          ],
          commonMistakes: [
            'Đặt tất cả Access Point ở băng tần 2.4GHz trên các kênh đè lên nhau (ví dụ kênh 2, 3, 4) gây tự nhiễu nặng — luôn dùng bộ 3 kênh 1, 6, 11!',
            'Nhầm lẫn giữa OSPF (định tuyến nội bộ công ty) và BGP (định tuyến liên nhà mạng/Internet).'
          ],
          linkedLabIds: ['lab-10', 'lab-12'],
          quiz: [
            {
              question: 'Trong mạng Wi-Fi doanh nghiệp sử dụng bộ điều khiển trung tâm WLC, giao thức đường hầm nào kết nối giữa các Lightweight AP và WLC?',
              options: ['OSPF', 'CAPWAP', 'STP', 'ARP'],
              correctIndex: 1,
              explanation: 'CAPWAP (Control and Provisioning of Wireless Access Points) là đường hầm truyền dữ liệu quản lý (UDP 5246) và dữ liệu người dùng (UDP 5247) giữa AP và WLC.'
            },
            {
              question: 'Giao thức định tuyến nào chịu trách nhiệm kết nối các nhà mạng (ISP) và các hệ tự trị (AS) tạo thành mạng Internet toàn cầu?',
              options: ['RIP', 'OSPF', 'BGP', 'HSRP'],
              correctIndex: 2,
              explanation: 'BGP (Border Gateway Protocol) là giao thức định tuyến ngoài (EGP) duy nhất chạy xương sống của Internet toàn cầu.'
            }
          ]
        },
        {
          id: 'p4-l3',
          phaseId: 'phase-4',
          order: 15,
          title: 'Siêu lợi thế SV CN8 UET: Linux Networking, Python NetDevOps & Cloud VPC',
          subtitle: 'Kết nối thẳng môn UET.COM1050 (Python) & UET.IS2100 (Hệ điều hành) sang kỹ năng Kỹ sư Mạng lương cao',
          estimatedMinutes: 30,
          uetLink: 'Liên kết trực tiếp UET.COM1050, UET.IS2100, UET.CS3145 & UET.CN3134!',
          analogy: {
            title: 'Ví dụ đời thường: Thợ thủ công bấm từng nút vs Kỹ sư lập trình dây chuyền tự động',
            text: 'Công ty có 200 chiếc Switch cần đổi mật khẩu và bật thêm VLAN 50. Người chỉ biết bấm tay sẽ phải SSH vào từng con gõ lại 200 lần (rất dễ gõ nhầm làm sập mạng lúc nửa đêm!). Nhưng sinh viên CN8 UET biết lập trình Python chỉ viết 20 dòng code dùng thư viện <code>Netmiko</code> đọc danh sách IP từ file và chạy 1 nút bấm — 200 con Switch cấu hình chính xác 100% trong vòng 30 giây! Trên Cloud (AWS/GCP), khái niệm mạng cũng y hệt vật lý chỉ đổi tên gọi sang VPC!'
          },
          diagram: {
            width: 740,
            height: 215,
            caption: 'Luồng NetDevOps hiện đại: Máy điều khiển Linux/Python (Netmiko/Ansible/REST API) cấu hình đồng loạt Switch & Cloud VPC.',
            nodes: [
              { id: 'ctrl', type: 'pc', label: 'Linux / Python Host', sub: 'Netmiko / Ansible / Git', x: 110, y: 108 },
              { id: 'sw1', type: 'switch', label: '200x Switch Cisco', sub: 'SSH / NETCONF API', x: 380, y: 55 },
              { id: 'vpc', type: 'cloud', label: 'Cloud AWS VPC', sub: 'Subnet / IGW / Security Group', x: 380, y: 165 },
              { id: 'git', type: 'server', label: 'Git Backup Repo', sub: 'Lưu cấu hình tự động', x: 625, y: 108 }
            ],
            links: [
              { from: 'ctrl', to: 'sw1', label: 'Python SSH Automation' },
              { from: 'ctrl', to: 'vpc', label: 'Terraform / API' },
              { from: 'sw1', to: 'git', label: 'Auto-backup config', style: 'dashed' }
            ]
          },
          sections: [
            {
              heading: '1. Bộ 8 lệnh Linux Networking thực chiến (Môn UET.IS2100 + UET.CS3145)',
              html: '<p>Server doanh nghiệp 95% chạy trên Linux (Ubuntu/RHEL). Nắm chắc 8 lệnh sau giúp bạn gỡ lỗi mạng server nhanh gấp 5 lần:</p><ul><li><code>ip a</code> (hoặc <code>ip addr</code>): Xem toàn bộ card mạng và địa chỉ IP trên máy Linux.</li><li><code>ip r</code> (hoặc <code>ip route</code>): Xem bảng định tuyến & Default Gateway của Linux.</li><li><code>ss -tulnp</code>: Liệt kê toàn bộ các cổng TCP/UDP đang mở lắng nghe (Listening) và tiến trình nào đang chiếm cổng (thay thế netstat cũ).</li><li><code>dig uet.vnu.edu.vn</code> / <code>nslookup</code>: Kiểm tra chi tiết bản ghi DNS trả về.</li><li><code>traceroute</code> / <code>mtr 8.8.8.8</code>: Dò từng bước nhảy Router trên đường tới đích và xem tỷ lệ rớt gói theo thời gian thực.</li><li><code>curl -Iv https://uet.vnu.edu.vn</code>: Kiểm tra kết nối HTTP/TLS, chứng chỉ số và mã phản hồi Web.</li><li><code>sudo tcpdump -i eth0 port 80</code>: Bắt gói tin trực tiếp trên terminal Linux (giống Wireshark dòng lệnh).</li><li><code>sudo ufw status</code> / <code>iptables -L</code>: Kiểm tra tường lửa tích hợp trong nhân Linux.</li></ul>',
              keyTakeaway: 'Trên Linux hiện đại, hãy ưu tiên bộ lệnh iproute2 (ip a, ip r) và ss thay cho ifconfig / netstat đời cũ.'
            },
            {
              heading: '2. Python NetDevOps — Kết nối môn UET.COM1050 với thiết bị Cisco',
              html: '<p>Dưới đây là một đoạn script Python <code>Netmiko</code> kinh điển mà bất kỳ sinh viên CN8 nào học qua <code>UET.COM1050</code> đều đọc hiểu ngay lập tức — dùng để tự động SSH vào hàng loạt Switch, chạy lệnh kiểm tra hoặc cấu hình VLAN và lưu file backup cấu hình:</p><pre style="background:#0b1120;color:#e2e8f0;padding:14px;border-radius:10px;overflow-x:auto;font-size:13px;"><code>from netmiko import ConnectHandler\n\nswitches = ["192.168.99.11", "192.168.99.12"]\nfor ip in switches:\n    device = {"device_type": "cisco_ios", "host": ip, "username": "admin", "password": "UetPassword!"}\n    with ConnectHandler(**device) as conn:\n        output = conn.send_config_set(["vlan 50", "name NETDEVOPS"])\n        backup = conn.send_command("show running-config")\n        with open(f"backup_{ip}.txt", "w") as f:\n            f.write(backup)</code></pre><p>Ngoài SSH CLI, thiết bị mạng thế hệ mới còn giao tiếp qua <strong>RESTCONF / NETCONF</strong> trả dữ liệu JSON chuẩn hóa (giống hệt gọi API Web!), và sử dụng <strong>Ansible / Terraform</strong> để quản lý hạ tầng bằng code (Infrastructure as Code).</p>',
              keyTakeaway: 'Biết kết hợp Cisco/Mạng + Python (Netmiko/REST API) + Linux sẽ đưa CV của bạn vào top 10% ứng viên Network Engineer mới ra trường!'
            },
            {
              heading: '3. Bảng đối chiếu Mạng Vật Lý → Mạng Đám Mây (AWS/GCP Cloud VPC)',
              html: '<p>Nếu bạn đăng ký học tự chọn <code>UET.CN3134 (Điện toán đám mây)</code> hoặc thi chứng chỉ AWS, mọi kiến thức vừa học ở App này chuyển hóa sang Cloud hoàn toàn tự nhiên:</p><div class="data-table-wrap"><table class="data-table"><thead><tr><th>Khái niệm Mạng Vật Lý (App này)</th><th>Tương ứng trên Cloud (AWS VPC)</th></tr></thead><tbody><tr><td>Tòa nhà mạng LAN riêng công ty (vd <code>10.0.0.0/16</code>)</td><td><strong>VPC (Virtual Private Cloud)</strong></td></tr><tr><td>Các VLAN nội bộ (<code>10.0.1.0/24</code>, <code>10.0.2.0/24</code>)</td><td><strong>Public Subnet / Private Subnet</strong></td></tr><tr><td>Router nối ra ngoài Internet</td><td><strong>Internet Gateway (IGW)</strong></td></tr><tr><td>Router chạy PAT cho Private Subnet ra tải bản vá</td><td><strong>NAT Gateway</strong></td></tr><tr><td>Bảng định tuyến <code>show ip route</code></td><td><strong>Route Table</strong></td></tr><tr><td>Stateful Firewall vs Stateless ACL</td><td><strong>Security Group (Stateful)</strong> vs <strong>Network ACL (Stateless)</strong></td></tr></tbody></table></div>',
              keyTakeaway: 'Học giỏi mạng vật lý ở Phase 1–3 đồng nghĩa bạn đã nắm sẵn 80% kiến trúc hạ tầng Cloud Networking (AWS VPC / Kubernetes CNI)!'
            }
          ],
          cliPreview: [
            { cmd: 'ip a && ip r', desc: '[Linux] Kiểm tra nhanh IP và Default Gateway của máy chủ Ubuntu/Debian' },
            { cmd: 'ss -tulnp', desc: '[Linux] Kiểm tra cổng TCP/UDP nào đang mở dịch vụ trên máy chủ' },
            { cmd: 'sudo tcpdump -nn -i eth0 icmp or port 53', desc: '[Linux] Bắt trực tiếp các gói Ping (ICMP) và DNS trên card mạng' }
          ],
          commonMistakes: [
            'Nghĩ rằng học làm Network Engineer nghĩa là bỏ lập trình — thực tế kỹ sư NetDevOps và Cloud Network dùng Python, Git, Linux hàng ngày.',
            'Nhầm lẫn trên Cloud AWS: Security Group có tính chất Stateful (giống Firewall), còn NACL có tính chất Stateless đọc từ trên xuống giống Cisco ACL.'
          ],
          linkedLabIds: ['lab-02', 'lab-12'],
          quiz: [
            {
              question: 'Trên hệ điều hành Linux hiện đại, lệnh nào hiển thị các cổng TCP/UDP đang mở lắng nghe kết nối cùng tên tiến trình sở hữu cổng đó?',
              options: ['show ip interface brief', 'ss -tulnp', 'mkdir -p', 'chmod 777'],
              correctIndex: 1,
              explanation: 'ss -tulnp (Socket Statistics) liệt kê TCP (-t), UDP (-u), Listening (-l), hiển thị số cổng (-n) và tên tiến trình (-p).'
            },
            {
              question: 'Khi chuyển từ hạ tầng mạng vật lý sang AWS Cloud VPC, thành phần nào trên AWS hoạt động tương ứng với PAT (NAT Overload) cho phép các máy chủ ở Private Subnet đi ra Internet tải bản cập nhật mà Internet không kết nối ngược vào được?',
              options: ['Security Group', 'NAT Gateway', 'Internet Gateway', 'VPC Peering'],
              correctIndex: 1,
              explanation: 'NAT Gateway thực hiện chức năng PAT tương tự Router biên, cho phép máy trong Private Subnet gọi ra ngoài nhưng chặn kết nối khởi phát từ Internet.'
            }
          ]
        },
        {
          id: 'p4-l4',
          phaseId: 'phase-4',
          order: 16,
          title: 'Bắt bệnh mạng 7 bước, Lộ trình thi CCNA 200-301 & Sự nghiệp Network Engineer cho SV CN8',
          subtitle: 'Quy trình xử lý sự cố chuyên nghiệp (Bottom-Up), chiến lược thi CCNA và gợi ý đề tài NCKH / Khóa luận tại UET',
          estimatedMinutes: 25,
          uetLink: 'Định hướng cho UET.CS3138 (Thực hành nghiên cứu), UET.CS4022 (Thực tập) & UET.CS4023 (Khóa luận)',
          analogy: {
            title: 'Ví dụ đời thường: Bác sĩ khám bệnh theo quy trình chứ không đoán mò',
            text: 'Khi nhân viên kêu "Em không vào được mạng!", người nghiệp dư sẽ vội vàng khởi động lại Router hoặc xóa sạch ACL. Người kỹ sư chuyên nghiệp khám bệnh bài bản từ Tầng 1 lên Tầng 7 (Bottom-Up): (1) Dây cáp cắm chưa, đèn cổng xanh không? -> (2) PC có nhận đúng IP/Mask/Gateway từ DHCP chưa? -> (3) Ping được Gateway chưa? -> (4) Ping được IP ngoài 8.8.8.8 chưa? -> (5) Phân giải tên miền DNS được chưa? Chỉ 60 giây là khoanh trúng phóc căn bệnh!'
          },
          diagram: {
            width: 740,
            height: 205,
            caption: 'Quy trình bắt bệnh mạng chuẩn 5 chặng từ PC tới Internet (Bottom-Up Troubleshooting).',
            nodes: [
              { id: 's1', type: 'pc', label: '1. Check Vật lý & IP', sub: 'Đèn cáp & ipconfig', x: 95, y: 105 },
              { id: 's2', type: 'switch', label: '2. Ping Loopback & GW', sub: '127.0.0.1 & Gateway', x: 255, y: 105 },
              { id: 's3', type: 'router', label: '3. Check Route & NAT', sub: 'Ping 8.8.8.8 / tracert', x: 425, y: 105 },
              { id: 's4', type: 'server', label: '4. Check DNS & Port', sub: 'nslookup / curl / ACL', x: 590, y: 105 },
              { id: 'ok', type: 'cloud', label: '5. Cô lập & Sửa lỗi', sub: 'show / lưu config', x: 700, y: 105 }
            ],
            links: [
              { from: 's1', to: 's2', label: 'L1-L2 OK' },
              { from: 's2', to: 's3', label: 'L3 LAN OK' },
              { from: 's3', to: 's4', label: 'WAN/NAT OK' },
              { from: 's4', to: 'ok', label: 'L7 OK' }
            ]
          },
          sections: [
            {
              heading: '1. Bộ câu hỏi Bắt bệnh mạng trong 60 giây (Từ Tầng 1 lên Tầng 7)',
              html: '<ol><li><strong>Kiểm tra Tầng 1 (Vật lý):</strong> Đèn cổng Switch/PC có sáng xanh không? Gõ <code>show ip interface brief</code> xem trạng thái có phải <code>up / up</code> không? Nếu thấy <code>administratively down</code> -> quên gõ <code>no shutdown</code>! Nếu thấy <code>down / down</code> -> chưa cắm dây hoặc hỏng dây.</li><li><strong>Kiểm tra IP trên PC (<code>ipconfig</code>):</strong> Có bị <code>169.254.x.x</code> (lỗi DHCP) không? Subnet Mask và Default Gateway có khớp với cổng Router chưa?</li><li><strong>Kiểm tra Tầng 2–3 nội bộ:</strong> Ping thử <strong>Default Gateway</strong>. Nếu không được -> kiểm tra gán nhầm VLAN trên Switch, thiếu đường Trunk, hoặc lỗi Port Security.</li><li><strong>Kiểm tra Định tuyến & NAT:</strong> Ping thử IP Server từ xa hoặc <code>8.8.8.8</code>. Nếu đứt ở giữa -> chạy <code>traceroute</code> xem gói tin dừng lại ở con Router nào, rồi kiểm tra <code>show ip route</code> & <code>show ip nat translations</code>.</li><li><strong>Kiểm tra Tầng 4–7:</strong> Ping <code>8.8.8.8</code> được nhưng không mở web được -> lỗi <strong>DNS</strong> hoặc <strong>ACL/Firewall</strong> chặn Port 80/443!</li></ol>',
              keyTakeaway: 'Khi xử lý sự cố mạng: luôn kiểm tra show ip interface brief (up/up chưa?) -> Ping Gateway -> Ping IP đích -> Kiểm tra DNS & ACL!'
            },
            {
              heading: '2. Lộ trình thi chứng chỉ CCNA 200-301 & Chứng chỉ nâng cao',
              html: '<ul><li><strong>CCNA 200-301 (Cisco Certified Network Associate):</strong> "Tấm vé vàng" uy tín nhất để ứng tuyển Thực tập/Fresher Network Engineer tại Việt Nam. Nội dung thi bám sát 100% 4 Phase bạn đang học trong App này (Network Fundamentals 20%, Network Access 20%, IP Connectivity 25%, IP Services 10%, Security Fundamentals 15%, Automation & Programmability 10%).</li><li><strong>Chiến lược ôn thi (khoảng 2-3 tháng sau khi xong 13 Labs):</strong> Hoàn thành toàn bộ 13 bài Lab Packet Tracer trong App → Luyện thành thạo công cụ Subnetting dưới 30 giây/câu → Ôn bộ câu hỏi thực hành Jeremy\'s IT Lab / Boson ExSim → Đặt lịch thi tại trung tâm Pearson VUE ở Hà Nội vào cuối HK5 hoặc HK6.</li><li><strong>Bước tiếp theo sau CCNA:</strong> Tùy hướng chọn: <strong>CCNP Enterprise (ENCOR + ENARSI)</strong> cho Core Network/ISP, <strong>AWS Solutions Architect Associate</strong> cho Cloud Network, hoặc <strong>CompTIA Security+ / NSE4</strong> cho An ninh mạng.</li></ul>',
              keyTakeaway: 'Toàn bộ kiến thức 16 bài lý thuyết + 13 bài Lab Packet Tracer trong App này bao phủ trọn vẹn khung sườn thi Cisco CCNA 200-301!'
            },
            {
              heading: '3. Gợi ý Đề tài NCKH (UET.CS3138) & Khóa luận Tốt nghiệp (UET.CS4023) cho SV CN8 hướng Mạng',
              html: '<p>Là sinh viên ngành Khoa học máy tính (CN8), bạn đừng ngại khi làm khóa luận về Mạng — các thầy cô tại Khoa CNTT & Lab Mạng UET cực kỳ chuộng các đề tài kết hợp được <strong>Mạng + Hệ thống + Tự động hóa/AI</strong>:</p><ul><li><em>Đề tài 1 (NetDevOps):</em> Xây dựng hệ thống tự động hóa cấu hình, kiểm thử và giám sát mạng đa nhà cung cấp bằng Python / Ansible / Telemetry (Prometheus + Grafana).</li><li><em>Đề tài 2 (AI + Security):</em> Ứng dụng Học máy / Deep Learning hoặc eBPF phân tích luồng mạng theo thời gian thực để phát hiện tấn công DDoS hoặc lưu lượng bất thường.</li><li><em>Đề tài 3 (Cloud & SDN):</em> Tối ưu định tuyến động và cân bằng tải trong mạng điều khiển bằng phần mềm (SDN - Mininet/Ryu) hoặc mạng Kubernetes Multi-Cluster.</li></ul>',
              keyTakeaway: 'Hãy chủ động xin vào các Lab nghiên cứu về Mạng & An toàn thông tin tại nhà E3 UET từ cuối năm 2 hoặc đầu năm 3!'
            }
          ],
          cliPreview: [
            { cmd: 'Router# show ip interface brief', desc: 'Bước 1 bắt bệnh: Kiểm tra tất cả cổng có đạt trạng thái Status UP / Protocol UP chưa' },
            { cmd: 'Router# show interfaces status', desc: '[Switch] Xem nhanh trạng thái, VLAN, tốc độ và kết nối của từng cổng' },
            { cmd: 'Router# show running-config', desc: 'Rà soát toàn bộ cấu hình hiện tại đang chạy trên thiết bị' },
            { cmd: 'PC> tracert 8.8.8.8', desc: 'Dò từng chặng nhảy Router để phát hiện chính xác vị trí gói tin bị rớt' }
          ],
          commonMistakes: [
            'Nhảy thẳng vào sửa cấu hình phức tạp (OSPF, NAT, ACL) trước khi kiểm tra xem dây đã cắm hay cổng đã no shutdown chưa!',
            'Thấy status "up" nhưng protocol "down" mà không biết nguyên nhân (thường do lệch đóng gói, dây hỏng hoặc mất đồng bộ Trunk/tốc độ ở đầu kia).'
          ],
          linkedLabIds: ['lab-12'],
          quiz: [
            {
              question: 'Khi chạy lệnh "show ip interface brief", bạn thấy cổng GigabitEthernet0/0 hiển thị Status = "administratively down", Protocol = "down". Điều này có nghĩa là gì?',
              options: [
                'Cổng bị hỏng phần cứng',
                'Cổng đang bị tắt bằng lệnh shutdown (cần vào cổng gõ no shutdown)',
                'Cáp mạng cắm sai cổng',
                'Cổng đang bị STP khóa'
              ],
              correctIndex: 1,
              explanation: '"administratively down" luôn có nghĩa là người quản trị (hoặc mặc định trên Router Cisco) đang đặt lệnh shutdown trên cổng đó.'
            },
            {
              question: 'Thứ tự kiểm tra khắc phục sự cố mạng theo phương pháp Bottom-Up (từ dưới lên) là bắt đầu từ đâu?',
              options: [
                'Kiểm tra trình duyệt web (Tầng 7) trước',
                'Kiểm tra lại file code Python',
                'Kiểm tra dây cáp, đèn tín hiệu vật lý (Tầng 1) rồi lên MAC/VLAN (Tầng 2), IP/Gateway/Route (Tầng 3)...',
                'Xóa hết cấu hình Router làm lại từ đầu'
              ],
              correctIndex: 2,
              explanation: 'Phương pháp Bottom-Up bắt đầu từ Tầng 1 (Physical) kiểm tra cáp/đèn, sau đó tiến dần lên Tầng 2, Tầng 3, Tầng 4 và Tầng 7.'
            }
          ]
        }
      ]
    }
  ];
})();
