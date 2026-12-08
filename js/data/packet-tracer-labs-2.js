(function () {
  'use strict';
  window.NetEng = window.NetEng || {};

  window.NetEng.LabsPart2 = [
    {
      id: 'lab-07',
      order: 7,
      phaseId: 'phase-3',
      difficulty: 'Trung bình',
      estimatedMinutes: 35,
      title: 'Lab 7: Định tuyến tĩnh liên chi nhánh (Static Route, Default Route & Floating Static)',
      subtitle: 'Kết nối 3 Router HN - DN - HCM, tự cấu hình đường đi 2 chiều và làm đường dự phòng tự chuyển mạch khi đứt cáp chính',
      objectives: [
        'Chia IP quy hoạch các đoạn mạng LAN và WAN (/30) giữa 3 Router 2911.',
        'Cấu hình Static Route đủ cả chiều đi lẫn chiều về và Default Route.',
        'Tạo Floating Static Route (AD = 5) và rút thử dây cáp chính để kiểm chứng cơ chế dự phòng tự động.'
      ],
      devices: [
        { model: 'Router 2911', qty: 3, note: 'HN-R1, DN-R2, HCM-R3' },
        { model: 'PC-PT', qty: 2, note: 'PC-HN (192.168.1.10) và PC-HCM (192.168.3.10)' }
      ],
      cabling: [
        { from: 'PC-HN Fa0', to: 'HN-R1 G0/0', cableType: 'Cross-Over (PC nối thẳng Router)' },
        { from: 'HN-R1 G0/1', to: 'DN-R2 G0/0', cableType: 'Cross-Over (Đường chính HN-DN)' },
        { from: 'DN-R2 G0/1', to: 'HCM-R3 G0/0', cableType: 'Cross-Over (DN-HCM)' },
        { from: 'HN-R1 G0/2', to: 'HCM-R3 G0/2', cableType: 'Cross-Over (Đường dự phòng nối thẳng HN-HCM)' },
        { from: 'HCM-R3 G0/1', to: 'PC-HCM Fa0', cableType: 'Cross-Over (Router nối thẳng PC)' }
      ],
      ipTable: [
        { device: 'PC-HN', iface: 'Fa0', ip: '192.168.1.10', mask: '255.255.255.0', gateway: '192.168.1.1' },
        { device: 'HN-R1', iface: 'G0/0 (LAN HN)', ip: '192.168.1.1', mask: '255.255.255.0', gateway: '-' },
        { device: 'HN-R1', iface: 'G0/1 (tới DN)', ip: '10.0.12.1', mask: '255.255.255.252', gateway: '-' },
        { device: 'HN-R1', iface: 'G0/2 (Backup HCM)', ip: '10.0.13.1', mask: '255.255.255.252', gateway: '-' },
        { device: 'DN-R2', iface: 'G0/0 (tới HN)', ip: '10.0.12.2', mask: '255.255.255.252', gateway: '-' },
        { device: 'DN-R2', iface: 'G0/1 (tới HCM)', ip: '10.0.23.1', mask: '255.255.255.252', gateway: '-' },
        { device: 'HCM-R3', iface: 'G0/0 (tới DN)', ip: '10.0.23.2', mask: '255.255.255.252', gateway: '-' },
        { device: 'HCM-R3', iface: 'G0/2 (Backup HN)', ip: '10.0.13.2', mask: '255.255.255.252', gateway: '-' },
        { device: 'HCM-R3', iface: 'G0/1 (LAN HCM)', ip: '192.168.3.1', mask: '255.255.255.0', gateway: '-' },
        { device: 'PC-HCM', iface: 'Fa0', ip: '192.168.3.10', mask: '255.255.255.0', gateway: '192.168.3.1' }
      ],
      topology: {
        width: 720,
        height: 225,
        caption: 'Mạng 3 chi nhánh: Đường chính đi qua HN-R1 -> DN-R2 -> HCM-R3 (AD=1). Đường dự phòng chạy thẳng G0/2 (Floating Static AD=5).',
        nodes: [
          { id: 'pc1', type: 'pc', label: 'PC-HN', sub: '192.168.1.10/24', x: 85, y: 120 },
          { id: 'r1', type: 'router', label: 'HN-R1', sub: 'G0/0 .1.1 | G0/1 .12.1', x: 235, y: 120 },
          { id: 'r2', type: 'router', label: 'DN-R2', sub: '.12.2 <-> .23.1', x: 375, y: 50 },
          { id: 'r3', type: 'router', label: 'HCM-R3', sub: 'G0/1 .3.1 | G0/0 .23.2', x: 515, y: 120 },
          { id: 'pc2', type: 'pc', label: 'PC-HCM', sub: '192.168.3.10/24', x: 650, y: 120 }
        ],
        links: [
          { from: 'pc1', to: 'r1', label: 'LAN 1' },
          { from: 'r1', to: 'r2', label: '10.0.12.0/30' },
          { from: 'r2', to: 'r3', label: '10.0.23.0/30' },
          { from: 'r1', to: 'r3', label: 'Backup 10.0.13.0/30 (AD=5)', style: 'dashed' },
          { from: 'r3', to: 'pc2', label: 'LAN 3' }
        ]
      },
      steps: [
        {
          id: 'l7-s1',
          title: 'Bước 1: Nối cáp, gán IP cho 2 PC và đặt IP + no shutdown toàn bộ cổng trên 3 Router',
          instructions: 'Lưu ý Router 2911 có sẵn 3 cổng G0/0, G0/1, G0/2. Hãy đặt IP đúng như bảng trên (đặt xong nhớ gõ no shutdown ở từng cổng!):',
          commands: [
            { cmd: 'HN-R1(config)# int g0/0', desc: 'Cổng LAN HN' },
            { cmd: 'HN-R1(config-if)# ip address 192.168.1.1 255.255.255.0', desc: 'IP Gateway LAN HN' },
            { cmd: 'HN-R1(config-if)# no shutdown', desc: 'Bật cổng' },
            { cmd: 'HN-R1(config-if)# int g0/1', desc: 'Link chính đi Đà Nẵng' },
            { cmd: 'HN-R1(config-if)# ip address 10.0.12.1 255.255.255.252', desc: 'IP /30' },
            { cmd: 'HN-R1(config-if)# no shutdown', desc: 'Bật cổng' },
            { cmd: 'HN-R1(config-if)# int g0/2', desc: 'Link dự phòng thẳng tới HCM' },
            { cmd: 'HN-R1(config-if)# ip address 10.0.13.1 255.255.255.252', desc: 'IP /30' },
            { cmd: 'HN-R1(config-if)# no shutdown', desc: 'Bật cổng (Làm tương tự trên DN-R2 và HCM-R3 theo bảng IP)' }
          ],
          tip: 'Mỗi cặp cổng nối trực tiếp giữa 2 Router phải ping được nhau trước khi chuyển sang bước định tuyến!'
        },
        {
          id: 'l7-s2',
          title: 'Bước 2: Cấu hình Static Route đi qua Đà Nẵng (Đường chính AD=1)',
          instructions: 'Khai báo đường tới mạng 192.168.3.0/24 trên HN-R1, cả hai mạng 1.0 & 3.0 trên DN-R2, và đường quay về 192.168.1.0/24 trên HCM-R3:',
          commands: [
            { cmd: 'HN-R1(config)# ip route 192.168.3.0 255.255.255.0 10.0.12.2', desc: '[Trên HN-R1] Đi tới HCM qua DN-R2 (AD=1)' },
            { cmd: 'DN-R2(config)# ip route 192.168.1.0 255.255.255.0 10.0.12.1', desc: '[Trên DN-R2] Trả gói về HN' },
            { cmd: 'DN-R2(config)# ip route 192.168.3.0 255.255.255.0 10.0.23.2', desc: '[Trên DN-R2] Đẩy gói tới HCM' },
            { cmd: 'HCM-R3(config)# ip route 192.168.1.0 255.255.255.0 10.0.23.1', desc: '[Trên HCM-R3] Quay về HN qua DN-R2 (AD=1)' }
          ],
          tip: 'Chạy "show ip route" trên HN-R1 sẽ thấy dòng "S 192.168.3.0/24 [1/0] via 10.0.12.2".'
        },
        {
          id: 'l7-s3',
          title: 'Bước 3: Thêm đường dự phòng Floating Static (AD = 5) trên đường G0/2',
          instructions: 'Khai báo thêm tuyến đường thẳng nối trực tiếp giữa HN-R1 và HCM-R3 với giá trị AD = 5 (lớn hơn 1 nên bình thường sẽ ẩn mình):',
          commands: [
            { cmd: 'HN-R1(config)# ip route 192.168.3.0 255.255.255.0 10.0.13.2 5', desc: '[Trên HN-R1] Đường dự phòng AD=5 tới HCM' },
            { cmd: 'HCM-R3(config)# ip route 192.168.1.0 255.255.255.0 10.0.13.1 5', desc: '[Trên HCM-R3] Đường dự phòng AD=5 về HN' }
          ],
          tip: 'Chú ý: Lúc này trên HN-R1 gõ "show ip route" vẫn CHỈ THẤY đường qua 10.0.12.2 vì AD=1 thắng AD=5!'
        },
        {
          id: 'l7-s4',
          title: 'Bước 4: Thử nghiệm ngắt cáp đường chính xem đường dự phòng tự chuyển mạch!',
          instructions: 'Trên PC-HN chạy "tracert 192.168.3.10" -> thấy đi qua 3 hop (192.168.1.1 -> 10.0.12.2 -> 10.0.23.2 -> .3.10). Bây giờ vào HN-R1 gõ "interface g0/1" -> "shutdown" (giả lập đứt cáp tới Đà Nẵng). Chạy lại "tracert 192.168.3.10" và "show ip route" trên HN-R1!',
          commands: [
            { cmd: 'HN-R1(config-if)# shutdown', desc: '[Tại g0/1 của HN-R1] Giả lập đứt cáp chính đi Đà Nẵng' },
            { cmd: 'HN-R1# show ip route', desc: 'Lập tức thấy tuyến dự phòng [5/0] via 10.0.13.2 tự động nổi lên thay thế!' },
            { cmd: 'C:\\> tracert 192.168.3.10', desc: '[Trên PC-HN] Đường đi tự chuyển thẳng qua 10.0.13.2 chỉ sau 1 giây!' }
          ],
          tip: 'Nhớ gõ lại no shutdown trên G0/1 sau khi thử xong để khôi phục đường chính.'
        }
      ],
      verification: [
        'PC-HN ping thông PC-HCM khi đường chính đang bật (đi qua 10.0.12.2).',
        'Khi tắt đường G0/1 của HN-R1, PC-HN vẫn ping thông PC-HCM đi qua 10.0.13.2.'
      ],
      troubleshooting: [
        { symptom: 'Gõ shutdown trên cổng G0/1 của HN-R1 nhưng đường dự phòng không chạy chiều về', cause: 'HCM-R3 vẫn đang thấy cổng nối tới DN-R2 (G0/0) sáng xanh nên HCM-R3 vẫn cố đẩy gói trả lời về đường AD=1 qua Đà Nẵng!', fix: 'Thực tế hoặc tắt nốt link hướng Đà Nẵng ở HCM hoặc dùng Default/OSPF. Với bài Lab này khi test chuyển sang Backup trên Packet Tracer, hãy thử xóa dây giữa DN-R2 và HCM-R3 hoặc shutdown cả G0/0 của DN-R2 & G0/1 của HN-R1 để thấy hai chiều đều dùng AD=5!' }
      ]
    },

    {
      id: 'lab-08',
      order: 8,
      phaseId: 'phase-3',
      difficulty: 'Trung bình',
      estimatedMinutes: 35,
      title: 'Lab 8: Định tuyến động OSPF Single-Area (Area 0) cho mạng Doanh nghiệp',
      subtitle: 'Tự động hóa học bảng định tuyến cho 3 Router, đặt Router-ID, tính Wildcard Mask, Passive-Interface và xem trạng thái FULL',
      objectives: [
        'Triển khai giao thức định tuyến động OSPF Area 0 trên toàn bộ mạng 3 Router.',
        'Đặt Router-ID tường minh và cấu hình passive-interface phía mạng LAN cắm PC.',
        'Kiểm tra bảng neighbor (FULL) và bảng định tuyến tự học (ký hiệu O).'
      ],
      devices: [
        { model: 'Router 2911', qty: 3, note: 'R1, R2, R3' },
        { model: 'Switch 2960-24TT', qty: 2, note: 'SW1 (LAN R1), SW3 (LAN R3)' },
        { model: 'PC-PT', qty: 2, note: 'PC1 (LAN 1), PC3 (LAN 3)' }
      ],
      cabling: [
        { from: 'PC1 Fa0', to: 'SW1 Fa0/1', cableType: 'Straight-Through' },
        { from: 'SW1 G0/1', to: 'R1 G0/0', cableType: 'Straight-Through' },
        { from: 'R1 G0/1', to: 'R2 G0/0', cableType: 'Cross-Over' },
        { from: 'R2 G0/1', to: 'R3 G0/0', cableType: 'Cross-Over' },
        { from: 'R1 G0/2', to: 'R3 G0/2', cableType: 'Cross-Over' },
        { from: 'R3 G0/1', to: 'SW3 G0/1', cableType: 'Straight-Through' },
        { from: 'SW3 Fa0/1', to: 'PC3 Fa0', cableType: 'Straight-Through' }
      ],
      ipTable: [
        { device: 'PC1', iface: 'Fa0', ip: '192.168.10.10', mask: '255.255.255.0', gateway: '192.168.10.1' },
        { device: 'R1', iface: 'G0/0 (LAN)', ip: '192.168.10.1', mask: '255.255.255.0', gateway: '-' },
        { device: 'R1', iface: 'G0/1 (tới R2)', ip: '10.0.12.1', mask: '255.255.255.252', gateway: '-' },
        { device: 'R1', iface: 'G0/2 (tới R3)', ip: '10.0.13.1', mask: '255.255.255.252', gateway: '-' },
        { device: 'R2', iface: 'G0/0 (tới R1)', ip: '10.0.12.2', mask: '255.255.255.252', gateway: '-' },
        { device: 'R2', iface: 'G0/1 (tới R3)', ip: '10.0.23.1', mask: '255.255.255.252', gateway: '-' },
        { device: 'R3', iface: 'G0/0 (tới R2)', ip: '10.0.23.2', mask: '255.255.255.252', gateway: '-' },
        { device: 'R3', iface: 'G0/2 (tới R1)', ip: '10.0.13.2', mask: '255.255.255.252', gateway: '-' },
        { device: 'R3', iface: 'G0/1 (LAN)', ip: '192.168.30.1', mask: '255.255.255.0', gateway: '-' },
        { device: 'PC3', iface: 'Fa0', ip: '192.168.30.10', mask: '255.255.255.0', gateway: '192.168.30.1' }
      ],
      topology: {
        width: 720,
        height: 225,
        caption: 'Vòng tam giác 3 Router chạy OSPF Area 0: tự động tính toán Cost ngắn nhất và tự chuyển đường khi đứt bất kỳ dây nào.',
        nodes: [
          { id: 'pc1', type: 'pc', label: 'PC1', sub: '192.168.10.10/24', x: 85, y: 120 },
          { id: 'r1', type: 'router', label: 'R1 (RID 1.1.1.1)', sub: 'LAN .10.0/24', x: 240, y: 120 },
          { id: 'r2', type: 'router', label: 'R2 (RID 2.2.2.2)', sub: 'Trung chuyển', x: 380, y: 50 },
          { id: 'r3', type: 'router', label: 'R3 (RID 3.3.3.3)', sub: 'LAN .30.0/24', x: 520, y: 120 },
          { id: 'pc3', type: 'pc', label: 'PC3', sub: '192.168.30.10/24', x: 655, y: 120 }
        ],
        links: [
          { from: 'pc1', to: 'r1', label: 'Passive' },
          { from: 'r1', to: 'r2', label: 'Area 0' },
          { from: 'r2', to: 'r3', label: 'Area 0' },
          { from: 'r1', to: 'r3', label: 'Area 0' },
          { from: 'r3', to: 'pc3', label: 'Passive' }
        ]
      },
      steps: [
        {
          id: 'l8-s1',
          title: 'Bước 1: Đặt IP cho PC1, PC3 và toàn bộ các cổng trên R1, R2, R3',
          instructions: 'Hoàn tất cấu hình IP và no shutdown cho tất cả các cổng của 3 Router theo bảng IP ở trên. Kiểm tra ping giữa các cổng nối trực tiếp phải thông nhau.',
          commands: [],
          tip: 'Tuyệt đối KHÔNG cấu hình thêm bất kỳ lệnh ip route tĩnh nào ở bài Lab này để xem OSPF tự học 100%!'
        },
        {
          id: 'l8-s2',
          title: 'Bước 2: Bật OSPF Area 0 trên Router R1',
          instructions: 'Quảng bá các mạng cắm trực tiếp trên R1 bằng Wildcard Mask (/24 -> 0.0.0.255; /30 -> 0.0.0.3) và chặn gửi Hello xuống cổng LAN G0/0:',
          commands: [
            { cmd: 'R1(config)# router ospf 1', desc: 'Khởi chạy tiến trình OSPF 1' },
            { cmd: 'R1(config-router)# router-id 1.1.1.1', desc: 'Đặt Router-ID cho R1' },
            { cmd: 'R1(config-router)# network 192.168.10.0 0.0.0.255 area 0', desc: 'Quảng bá LAN 10' },
            { cmd: 'R1(config-router)# network 10.0.12.0 0.0.0.3 area 0', desc: 'Quảng bá đoạn WAN nối R2' },
            { cmd: 'R1(config-router)# network 10.0.13.0 0.0.0.3 area 0', desc: 'Quảng bá đoạn WAN nối R3' },
            { cmd: 'R1(config-router)# passive-interface g0/0', desc: 'Tắt gửi OSPF Hello xuống phía Switch LAN' }
          ],
          tip: 'Wildcard của /30 (255.255.255.252) là 0.0.0.3.'
        },
        {
          id: 'l8-s3',
          title: 'Bước 3: Bật OSPF Area 0 trên Router R2 và R3',
          instructions: 'Thực hiện tương tự trên R2 (RID 2.2.2.2) và R3 (RID 3.3.3.3):',
          commands: [
            { cmd: 'R2(config)# router ospf 1', desc: '[Trên R2]' },
            { cmd: 'R2(config-router)# router-id 2.2.2.2', desc: 'RID của R2' },
            { cmd: 'R2(config-router)# network 10.0.12.0 0.0.0.3 area 0', desc: 'Quảng bá link R1-R2' },
            { cmd: 'R2(config-router)# network 10.0.23.0 0.0.0.3 area 0', desc: 'Quảng bá link R2-R3' },
            { cmd: 'R3(config)# router ospf 1', desc: '[Trên R3]' },
            { cmd: 'R3(config-router)# router-id 3.3.3.3', desc: 'RID của R3' },
            { cmd: 'R3(config-router)# network 192.168.30.0 0.0.0.255 area 0', desc: 'Quảng bá LAN 30' },
            { cmd: 'R3(config-router)# network 10.0.23.0 0.0.0.3 area 0', desc: 'Quảng bá link R2-R3' },
            { cmd: 'R3(config-router)# network 10.0.13.0 0.0.0.3 area 0', desc: 'Quảng bá link R1-R3' },
            { cmd: 'R3(config-router)# passive-interface g0/1', desc: 'Tắt gửi OSPF Hello xuống LAN R3' }
          ],
          tip: 'Chờ 5-10 giây hoặc bấm Fast Forward (>>) sẽ thấy thông báo hệ thống "%OSPF-5-ADJCHG: Process 1, Nbr ... from LOADING to FULL"!'
        },
        {
          id: 'l8-s4',
          title: 'Bước 4: Kiểm tra bảng Neighbor FULL, định tuyến O và thử rút dây tự phục hồi',
          instructions: 'Chạy show ip ospf neighbor và show ip route trên R1. Ping từ PC1 tới PC3 -> thành công ngay! Thử shutdown cổng G0/2 của R1 (cắt đường đi thẳng tới R3): bạn sẽ thấy OSPF tự động đổi đường vòng qua R2 (10.0.12.2 -> 10.0.23.2) mà không cần cấu hình thêm bất kỳ câu lệnh nào!',
          commands: [
            { cmd: 'R1# show ip ospf neighbor', desc: 'Kiểm tra kết nối với R2 (2.2.2.2) và R3 (3.3.3.3) ở trạng thái FULL' },
            { cmd: 'R1# show ip route ospf', desc: 'Xem các mạng được OSPF học tự động (ký hiệu chữ O, AD = 110)' },
            { cmd: 'C:\\> tracert 192.168.30.10', desc: '[Từ PC1] Thử trước và sau khi tắt link R1-R3 để thấy OSPF tự đổi đường vòng qua R2!' }
          ],
          tip: 'Mẹo nhớ: Mỗi cổng mạng muốn tham gia OSPF cũng có thể cấu hình thẳng bên trong interface bằng lệnh "ip ospf 1 area 0"!'
        }
      ],
      verification: [
        'Trên R1, "show ip ospf neighbor" hiển thị 2 hàng xóm ở trạng thái FULL.',
        'PC1 ping thành công tới PC3 kể cả khi 1 đường liên kết giữa R1-R3 bị tắt.'
      ],
      troubleshooting: [
        { symptom: 'Không thấy xuất hiện Neighbor', cause: 'Gõ sai Wildcard Mask hoặc sai Area ID hoặc quên no shutdown trên cổng', fix: 'Kiểm tra lại các lệnh dưới mục router ospf 1 bằng lệnh "show running-config | section ospf".' }
      ]
    },

    {
      id: 'lab-09',
      order: 9,
      phaseId: 'phase-3',
      difficulty: 'Trung bình',
      estimatedMinutes: 35,
      title: 'Lab 9: Triển khai DHCP Server tập trung, DHCP Relay (ip helper-address), DNS & Web Server',
      subtitle: 'Cấp IP tự động xuyên VLAN từ Server tập trung, phân giải tên miền uet-portal.local và mở trang web nội bộ trên trình duyệt PC',
      objectives: [
        'Cấu hình DHCP Server với nhiều Pool riêng biệt cho VLAN 10 và VLAN 20.',
        'Sử dụng lệnh ip helper-address trên cổng Gateway Router để chuyển tiếp gói DHCP Broadcast xuyên VLAN.',
        'Cấu hình DNS + HTTP Server nội bộ và truy cập trang web bằng tên miền trên Web Browser của Packet Tracer.'
      ],
      devices: [
        { model: 'Router 2911', qty: 1, note: 'R1 làm Router-on-a-Stick + DHCP Relay' },
        { model: 'Switch 2960-24TT', qty: 1, note: 'SW1 (chia VLAN 10, 20, 99)' },
        { model: 'Server-PT', qty: 1, note: 'SRV-MAIN (chạy đồng thời DHCP + DNS + HTTP)' },
        { model: 'PC-PT', qty: 2, note: 'PC1 (VLAN 10) và PC2 (VLAN 20) — đều để chế độ xin IP DHCP!' }
      ],
      cabling: [
        { from: 'SW1 G0/1', to: 'R1 G0/0', cableType: 'Straight-Through (Trunk)' },
        { from: 'PC1 Fa0', to: 'SW1 Fa0/1', cableType: 'Straight-Through (VLAN 10)' },
        { from: 'PC2 Fa0', to: 'SW1 Fa0/2', cableType: 'Straight-Through (VLAN 20)' },
        { from: 'SRV-MAIN Fa0', to: 'SW1 Fa0/10', cableType: 'Straight-Through (VLAN 99 Server Farm)' }
      ],
      ipTable: [
        { device: 'R1', iface: 'g0/0.10 (VLAN 10)', ip: '192.168.10.1', mask: '255.255.255.0', gateway: '-' },
        { device: 'R1', iface: 'g0/0.20 (VLAN 20)', ip: '192.168.20.1', mask: '255.255.255.0', gateway: '-' },
        { device: 'R1', iface: 'g0/0.99 (VLAN 99)', ip: '10.0.99.1', mask: '255.255.255.0', gateway: '-' },
        { device: 'SRV-MAIN', iface: 'Fa0 (Tĩnh)', ip: '10.0.99.10', mask: '255.255.255.0', gateway: '10.0.99.1' },
        { device: 'PC1 (VLAN 10)', iface: 'Fa0', ip: 'DHCP tự cấp (.10.x)', mask: '255.255.255.0', gateway: '192.168.10.1' },
        { device: 'PC2 (VLAN 20)', iface: 'Fa0', ip: 'DHCP tự cấp (.20.x)', mask: '255.255.255.0', gateway: '192.168.20.1' }
      ],
      topology: {
        width: 720,
        height: 225,
        caption: 'PC1/PC2 xin IP động từ SRV-MAIN (VLAN 99) nhờ ip helper-address 10.0.99.10 trên R1, sau đó duyệt web http://uet-portal.local.',
        nodes: [
          { id: 'pc1', type: 'pc', label: 'PC1 (VLAN 10)', sub: 'DHCP Client', x: 100, y: 55 },
          { id: 'pc2', type: 'pc', label: 'PC2 (VLAN 20)', sub: 'DHCP Client', x: 100, y: 170 },
          { id: 'sw1', type: 'switch', label: 'SW1 (2960)', sub: 'VLAN 10, 20, 99', x: 300, y: 112 },
          { id: 'r1', type: 'router', label: 'R1 (2911)', sub: 'ip helper-address 10.0.99.10', x: 510, y: 65 },
          { id: 'srv', type: 'server', label: 'SRV-MAIN (V99)', sub: '10.0.99.10 (DHCP/DNS/Web)', x: 590, y: 175 }
        ],
        links: [
          { from: 'pc1', to: 'sw1', label: 'V10' },
          { from: 'pc2', to: 'sw1', label: 'V20' },
          { from: 'sw1', to: 'r1', label: 'Trunk', style: 'trunk' },
          { from: 'sw1', to: 'srv', label: 'Access V99' }
        ]
      },
      steps: [
        {
          id: 'l9-s1',
          title: 'Bước 1: Cấu hình VLAN 10, 20, 99 trên SW1 và Sub-interface + ip helper-address trên R1',
          instructions: 'Đưa Fa0/1 vào VLAN 10, Fa0/2 vào VLAN 20, Fa0/10 (cắm Server) vào VLAN 99, bật Trunk trên G0/1. Trên R1 cấu hình 3 cổng con (.10, .20, .99) và đặc biệt thêm ip helper-address 10.0.99.10 ở g0/0.10 và g0/0.20:',
          commands: [
            { cmd: 'R1(config)# interface g0/0', desc: 'Mở cổng cha' },
            { cmd: 'R1(config-if)# no shutdown', desc: 'Bắt buộc!' },
            { cmd: 'R1(config)# interface g0/0.10', desc: 'Gateway VLAN 10' },
            { cmd: 'R1(config-subif)# encapsulation dot1Q 10', desc: 'Gắn thẻ 10' },
            { cmd: 'R1(config-subif)# ip address 192.168.10.1 255.255.255.0', desc: 'IP GW' },
            { cmd: 'R1(config-subif)# ip helper-address 10.0.99.10', desc: 'Chuyển tiếp gói xin IP DHCP từ VLAN 10 sang Server 10.0.99.10' },
            { cmd: 'R1(config)# interface g0/0.20', desc: 'Gateway VLAN 20' },
            { cmd: 'R1(config-subif)# encapsulation dot1Q 20', desc: 'Gắn thẻ 20' },
            { cmd: 'R1(config-subif)# ip address 192.168.20.1 255.255.255.0', desc: 'IP GW' },
            { cmd: 'R1(config-subif)# ip helper-address 10.0.99.10', desc: 'Chuyển tiếp gói xin IP DHCP từ VLAN 20 sang Server' },
            { cmd: 'R1(config)# interface g0/0.99', desc: 'Gateway VLAN 99 (Server Farm)' },
            { cmd: 'R1(config-subif)# encapsulation dot1Q 99', desc: 'Gắn thẻ 99' },
            { cmd: 'R1(config-subif)# ip address 10.0.99.1 255.255.255.0', desc: 'IP GW cho Server' }
          ],
          tip: 'Mọi Server luôn phải đặt IP tĩnh (Static IP), tuyệt đối không để Server chạy DHCP client!'
        },
        {
          id: 'l9-s2',
          title: 'Bước 2: Đặt IP tĩnh và tạo 2 kho DHCP Pool trên SRV-MAIN',
          instructions: 'Mở SRV-MAIN -> Desktop -> IP Configuration: đặt IP 10.0.99.10, Mask 255.255.255.0, Gateway 10.0.99.1, DNS Server 10.0.99.10. Sau đó chuyển sang tab Services -> mục DHCP -> gạt nút Service sang "On". Tạo 2 Pool mới (gõ tên Pool khác nhau rồi bấm Add, KHÔNG bấm đè Save vào serverPool mặc định!): (1) Pool "POOL_V10": Default Gateway 192.168.10.1, DNS 10.0.99.10, Start IP 192.168.10.20, Mask 255.255.255.0, Max Users 50 -> bấm ADD. (2) Pool "POOL_V20": Gateway 192.168.20.1, DNS 10.0.99.10, Start IP 192.168.20.20, Mask 255.255.255.0, Max Users 50 -> bấm ADD.',
          commands: [],
          tip: 'Nhớ kiểm tra nút Service của DHCP đã chuyển sang ON và phải nhấn ADD để tạo 2 pool riêng biệt.'
        },
        {
          id: 'l9-s3',
          title: 'Bước 3: Bật dịch vụ DNS và Web HTTP trên SRV-MAIN',
          instructions: 'Vẫn trong tab Services của SRV-MAIN: vào mục HTTP đảm bảo HTTP/HTTPS đang ON (có thể bấm Edit vào file index.html sửa thành "Chao mung sinh vien UET-VNU CN8!"). Tiếp theo vào mục DNS -> bật Service ON -> nhập Name: "uet-portal.local", Type: "A Record", Address: "10.0.99.10" -> bấm Add.',
          commands: [],
          tip: 'Bạn vừa dựng thành công hệ thống DNS + Web nội bộ giống y hệt cổng thông tin sinh viên trong trường học!'
        },
        {
          id: 'l9-s4',
          title: 'Bước 4: Xin IP tự động trên PC1, PC2 và mở trình duyệt web',
          instructions: 'Mở PC1 -> Desktop -> IP Configuration -> chuyển từ Static sang "DHCP". Chờ 2 giây sẽ thấy dòng "DHCP request successful" và PC1 tự động nhận IP 192.168.10.20, Gateway .10.1, DNS 10.0.99.10! Làm tương tự cho PC2 nhận 192.168.20.20. Cuối cùng mở icon "Web Browser" trên PC1, gõ URL: http://uet-portal.local -> nhấn Go!',
          commands: [
            { cmd: 'C:\\> ipconfig /renew', desc: '[Nếu muốn ép xin lại IP mới từ Command Prompt]' },
            { cmd: 'C:\\> nslookup uet-portal.local', desc: 'Kiểm tra DNS phân giải tên miền uet-portal.local ra 10.0.99.10' }
          ],
          tip: 'Nếu thấy trang Web hiện dòng chữ bạn vừa sửa trên trình duyệt PC1/PC2, bài Lab đã thành công mỹ mãn!'
        }
      ],
      verification: [
        'PC1 tự động nhận IP 192.168.10.x và PC2 tự động nhận IP 192.168.20.x từ DHCP Server ở VLAN 99.',
        'Web Browser trên PC1 và PC2 mở được trang web tại địa chỉ http://uet-portal.local.'
      ],
      troubleshooting: [
        { symptom: 'PC hiện "DHCP failed. APIPA is being used" (169.254.x.x)', cause: 'Thiếu ip helper-address trên cổng Gateway của VLAN đó, hoặc SRV-MAIN quên điền Default Gateway 10.0.99.1 nên không biết đường trả gói Offer về!', fix: 'Kiểm tra SRV-MAIN đã điền Gateway 10.0.99.1 chưa và ping thử từ R1 tới 10.0.99.10.' }
      ]
    },

    {
      id: 'lab-10',
      order: 10,
      phaseId: 'phase-4',
      difficulty: 'Nâng cao',
      estimatedMinutes: 35,
      title: 'Lab 10: Bảo mật mạng thực chiến: Extended Named ACL & Switch Port Security',
      subtitle: 'Ngăn VLAN Khách SSH vào Server nhưng vẫn cho truy cập Web; khóa cứng cổng Switch chống nhân viên mang thiết bị lạ cắm trộm vào mạng',
      objectives: [
        'Viết được Extended Named ACL phân quyền chi tiết theo Giao thức + Nguồn + Đích + Số Port.',
        'Áp đặt ACL đúng chiều (IN/OUT) và đúng vị trí (gần nguồn) mà không quên dòng permit ip any any.',
        'Cấu hình Switch Port Security (maximum 1, mac-address sticky) và kiểm chứng cổng tự tắt khi thay PC lạ.'
      ],
      devices: [
        { model: 'Router 2911', qty: 1, note: 'R1 (gắn ACL)' },
        { model: 'Switch 2960-24TT', qty: 1, note: 'SW1 (bật Port Security)' },
        { model: 'Server-PT', qty: 1, note: 'SRV-FINANCE (10.0.99.50, bật Web HTTP)' },
        { model: 'PC-PT', qty: 3, note: 'PC-TECH (VLAN 20), PC-GUEST (VLAN 30), và PC-ATTACKER (để test thay máy)' }
      ],
      cabling: [
        { from: 'SW1 G0/1', to: 'R1 G0/0', cableType: 'Straight-Through (Trunk)' },
        { from: 'PC-TECH Fa0', to: 'SW1 Fa0/1', cableType: 'Straight-Through (VLAN 20)' },
        { from: 'PC-GUEST Fa0', to: 'SW1 Fa0/2', cableType: 'Straight-Through (VLAN 30)' },
        { from: 'SRV-FINANCE Fa0', to: 'SW1 Fa0/10', cableType: 'Straight-Through (VLAN 99)' }
      ],
      ipTable: [
        { device: 'R1', iface: 'g0/0.20 (VLAN 20)', ip: '192.168.20.1', mask: '255.255.255.0', gateway: '-' },
        { device: 'R1', iface: 'g0/0.30 (VLAN 30)', ip: '192.168.30.1', mask: '255.255.255.0', gateway: '-' },
        { device: 'R1', iface: 'g0/0.99 (VLAN 99)', ip: '10.0.99.1', mask: '255.255.255.0', gateway: '-' },
        { device: 'PC-TECH (V20)', iface: 'Fa0', ip: '192.168.20.10', mask: '255.255.255.0', gateway: '192.168.20.1' },
        { device: 'PC-GUEST (V30)', iface: 'Fa0', ip: '192.168.30.10', mask: '255.255.255.0', gateway: '192.168.30.1' },
        { device: 'SRV-FINANCE (V99)', iface: 'Fa0', ip: '10.0.99.50', mask: '255.255.255.0', gateway: '10.0.99.1' }
      ],
      topology: {
        width: 720,
        height: 215,
        caption: 'R1 lọc Extended ACL tại cổng vào VLAN 30: Cấm Khách ping/SSH vào Server nhưng cho phép mở trang Web Port 80.',
        nodes: [
          { id: 'tech', type: 'pc', label: 'PC-TECH (V20)', sub: '.20.10 (Full quyền)', x: 100, y: 55 },
          { id: 'guest', type: 'pc', label: 'PC-GUEST (V30)', sub: '.30.10 (Chỉ được Web :80)', x: 100, y: 165 },
          { id: 'sw1', type: 'switch', label: 'SW1 (Port Security)', sub: 'Fa0/1 Sticky MAC=1', x: 315, y: 110 },
          { id: 'r1', type: 'router', label: 'R1 (Extended ACL)', sub: 'Áp ACL tại g0/0.30 IN', x: 505, y: 110 },
          { id: 'srv', type: 'server', label: 'SRV-FINANCE (V99)', sub: '10.0.99.50 (HTTP :80)', x: 655, y: 110 }
        ],
        links: [
          { from: 'tech', to: 'sw1', label: 'Fa0/1 Sticky' },
          { from: 'guest', to: 'sw1', label: 'Fa0/2' },
          { from: 'sw1', to: 'r1', label: 'Trunk', style: 'trunk' },
          { from: 'r1', to: 'srv', label: 'V99' }
        ]
      },
      steps: [
        {
          id: 'l10-s1',
          title: 'Bước 1: Dựng nền Inter-VLAN (VLAN 20, 30, 99) và đảm bảo cả 2 PC đều ping tới Server trước',
          instructions: 'Thực hiện cấu hình VLAN, Trunk trên SW1 và Sub-interface g0/0.20, .30, .99 trên R1 (giống Lab 5). Trước khi gắn ACL, hãy xác nhận cả PC-TECH và PC-GUEST đều ping và mở Web http://10.0.99.50 thành công.',
          commands: [],
          tip: 'Nguyên tắc làm lab ACL chuẩn: Luôn test thông mạng HOÀN HẢO trước, rồi mới gắn luật chặn ACL sau!'
        },
        {
          id: 'l10-s2',
          title: 'Bước 2: Viết Extended Named ACL "GUEST_FILTER" và áp lên cổng g0/0.30 chiều IN',
          instructions: 'Yêu cầu bảo mật: Cho phép VLAN Khách (192.168.30.0/24) mở trang Web (TCP Port 80) trên Server 10.0.99.50, nhưng CẤM tuyệt đối Ping (ICMP) và mọi kết nối khác vào mạng Server 10.0.99.0/24, còn đi ra các mạng khác thì cho phép:',
          commands: [
            { cmd: 'R1(config)# ip access-list extended GUEST_FILTER', desc: 'Tạo Extended Named ACL' },
            { cmd: 'R1(config-ext-nacl)# permit tcp 192.168.30.0 0.0.0.255 host 10.0.99.50 eq 80', desc: 'Dòng 1: Cho phép Web Port 80 tới Server (Đặt lên trên cùng!)' },
            { cmd: 'R1(config-ext-nacl)# deny ip 192.168.30.0 0.0.0.255 10.0.99.0 0.0.0.255', desc: 'Dòng 2: Chặn toàn bộ gói tin khác từ Khách vào Server Farm (gồm Ping/SSH/Telnet)' },
            { cmd: 'R1(config-ext-nacl)# permit ip any any', desc: 'Dòng 3: Cho phép đi qua các mạng khác (tránh implicit deny any!)' },
            { cmd: 'R1(config-ext-nacl)# exit', desc: 'Thoát chế độ ACL' },
            { cmd: 'R1(config)# interface g0/0.30', desc: 'Chọn cổng Gateway của VLAN Khách (gần nguồn nhất!)' },
            { cmd: 'R1(config-subif)# ip access-group GUEST_FILTER in', desc: 'Áp ACL theo chiều IN (khi gói tin từ Khách đi VÀO R1)' },
            { cmd: 'R1# show access-lists', desc: 'Xem số lượng gói tin khớp (matches) từng dòng ACL' }
          ],
          tip: 'Kiểm chứng: Từ PC-GUEST mở Web Browser vào http://10.0.99.50 -> MỞ ĐƯỢC! Mở Command Prompt gõ ping 10.0.99.50 -> BÁO "Destination host unreachable" (đã chặn thành công!). Trong khi PC-TECH vẫn ping & vào bình thường!'
        },
        {
          id: 'l10-s3',
          title: 'Bước 3: Bật Switch Port Security chống cắm máy tính lạ trên cổng Fa0/1 của SW1',
          instructions: 'Bảo vệ cổng Fa0/1 (chỉ cho phép duy nhất chiếc PC-TECH được phép cắm, rút ra cắm máy khác là sập cổng ngay):',
          commands: [
            { cmd: 'SW1(config)# interface fa0/1', desc: 'Vào cổng đang cắm PC-TECH' },
            { cmd: 'SW1(config-if)# switchport mode access', desc: 'Bắt buộc ở chế độ Access' },
            { cmd: 'SW1(config-if)# switchport port-security', desc: 'Kích hoạt Port Security' },
            { cmd: 'SW1(config-if)# switchport port-security maximum 1', desc: 'Giới hạn tối đa 1 địa chỉ MAC' },
            { cmd: 'SW1(config-if)# switchport port-security mac-address sticky', desc: 'Tự học và lưu dính MAC của PC-TECH' },
            { cmd: 'SW1(config-if)# switchport port-security violation shutdown', desc: 'Tắt cổng (err-disabled) nếu phát hiện MAC lạ' }
          ],
          tip: 'Thử gửi 1 lệnh ping từ PC-TECH để SW1 học MAC (gõ "show port-security interface fa0/1" kiểm tra). Sau đó xóa dây nối PC-TECH và cắm sang PC-ATTACKER rồi ping thử -> Cổng Fa0/1 lập tức chuyển đèn ĐỎ (shutdown)!'
        }
      ],
      verification: [
        'PC-GUEST mở được Web http://10.0.99.50 nhưng ping 10.0.99.50 bị chặn; PC-TECH vẫn ping bình thường.',
        'Lệnh "show access-lists" hiển thị bộ đếm (matches) tăng lên ở cả dòng permit tcp eq 80 và deny ip.',
        'Khi cắm máy lạ vào Fa0/1 sau khi đã học MAC của PC-TECH, cổng lập tức tắt đèn đỏ (err-disabled).'
      ],
      troubleshooting: [
        { symptom: 'Sau khi thử cắm máy lạ làm cổng Fa0/1 đỏ (err-disabled), cắm lại PC-TECH cổng vẫn đỏ', cause: 'Chế độ violation shutdown giữ cổng ở trạng thái khóa cho tới khi Admin vào mở lại bằng tay', fix: 'Vào interface fa0/1 trên SW1 gõ "shutdown" rồi gõ "no shutdown" để khôi phục cổng.' }
      ]
    },

    {
      id: 'lab-11',
      order: 11,
      phaseId: 'phase-3',
      difficulty: 'Nâng cao',
      estimatedMinutes: 35,
      title: 'Lab 11: Kết nối Internet với NAT Overload (PAT) & Mở Port Web Server bằng Static NAT',
      subtitle: 'Dịch toàn bộ mạng Private LAN ra 1 IP Public đi Internet 8.8.8.8 và cấu hình Port Forwarding cho người ngoài vào Web Server nội bộ',
      objectives: [
        'Phân biệt cổng ip nat inside (quay vào LAN) và ip nat outside (quay ra ISP).',
        'Cấu hình PAT (NAT Overload) cho toàn bộ mạng LAN truy cập giả lập Internet 8.8.8.8.',
        'Cấu hình Static NAT (Port Forwarding TCP 80) mở dịch vụ Web nội bộ ra ngoài và đọc bảng show ip nat translations.'
      ],
      devices: [
        { model: 'Router 2911', qty: 2, note: 'Edge-R1 (Router công ty chạy NAT) và ISP-R2 (Giả lập nhà mạng)' },
        { model: 'Switch 2960-24TT', qty: 1, note: 'SW1' },
        { model: 'PC-PT', qty: 2, note: 'PC1, PC2 (Mạng nội bộ)' },
        { model: 'Server-PT', qty: 2, note: 'SRV-LOCAL (Web công ty 192.168.1.100) và SRV-INTERNET (Giả lập 8.8.8.8 bên ngoài ISP)' }
      ],
      cabling: [
        { from: 'PC1 Fa0', to: 'SW1 Fa0/1', cableType: 'Straight-Through' },
        { from: 'PC2 Fa0', to: 'SW1 Fa0/2', cableType: 'Straight-Through' },
        { from: 'SRV-LOCAL Fa0', to: 'SW1 Fa0/3', cableType: 'Straight-Through' },
        { from: 'SW1 G0/1', to: 'Edge-R1 G0/0', cableType: 'Straight-Through (Inside)' },
        { from: 'Edge-R1 G0/1', to: 'ISP-R2 G0/0', cableType: 'Cross-Over (Outside WAN Public)' },
        { from: 'ISP-R2 G0/1', to: 'SRV-INTERNET Fa0', cableType: 'Cross-Over' }
      ],
      ipTable: [
        { device: 'PC1 / PC2', iface: 'Fa0', ip: '192.168.1.10 / .20', mask: '255.255.255.0', gateway: '192.168.1.1' },
        { device: 'SRV-LOCAL', iface: 'Fa0', ip: '192.168.1.100', mask: '255.255.255.0', gateway: '192.168.1.1' },
        { device: 'Edge-R1', iface: 'G0/0 (Inside)', ip: '192.168.1.1', mask: '255.255.255.0', gateway: '-' },
        { device: 'Edge-R1', iface: 'G0/1 (Outside Public)', ip: '203.0.113.1', mask: '255.255.255.252', gateway: '-' },
        { device: 'ISP-R2', iface: 'G0/0 (tới Edge)', ip: '203.0.113.2', mask: '255.255.255.252', gateway: '-' },
        { device: 'ISP-R2', iface: 'G0/1 (tới 8.8.8.8)', ip: '8.8.8.1', mask: '255.255.255.0', gateway: '-' },
        { device: 'SRV-INTERNET', iface: 'Fa0 (Google giả lập)', ip: '8.8.8.8', mask: '255.255.255.0', gateway: '8.8.8.1' }
      ],
      topology: {
        width: 740,
        height: 215,
        caption: 'ISP-R2 KHÔNG HỀ CÓ tuyến đường về 192.168.1.0/24 — PC1 chỉ ra được 8.8.8.8 nhờ PAT trên Edge-R1 đổi thành IP Public 203.0.113.1!',
        nodes: [
          { id: 'pc1', type: 'pc', label: 'LAN: PC1 & Web nội bộ', sub: '192.168.1.10 & .100', x: 105, y: 108 },
          { id: 'sw1', type: 'switch', label: 'SW1', sub: 'LAN', x: 245, y: 108 },
          { id: 'r1', type: 'router', label: 'Edge-R1 (NAT/PAT)', sub: 'In: .1.1 | Out: 203.0.113.1', x: 405, y: 108 },
          { id: 'isp', type: 'cloud', label: 'ISP-R2 (Nhà mạng)', sub: '203.0.113.2 <-> 8.8.8.1', x: 565, y: 108 },
          { id: 'web', type: 'server', label: 'Internet 8.8.8.8', sub: 'Mạng ngoài', x: 685, y: 108 }
        ],
        links: [
          { from: 'pc1', to: 'sw1', label: '' },
          { from: 'sw1', to: 'r1', label: 'inside' },
          { from: 'r1', to: 'isp', label: 'outside (PAT)', style: 'trunk' },
          { from: 'isp', to: 'web', label: '' }
        ]
      },
      steps: [
        {
          id: 'l11-s1',
          title: 'Bước 1: Đặt IP cho các máy và các cổng trên Edge-R1, ISP-R2',
          instructions: 'Thiết lập toàn bộ IP theo bảng. QUAN TRỌNG: Trên Router ISP-R2 tuyệt đối KHÔNG gõ bất kỳ lệnh định tuyến nào về mạng 192.168.1.0/24 (vì ngoài đời thực nhà mạng không bao giờ định tuyến Private IP)! Chỉ cấu hình Default Route trên Edge-R1 đẩy ra ISP 203.0.113.2.',
          commands: [
            { cmd: 'Edge-R1(config)# ip route 0.0.0.0 0.0.0.0 203.0.113.2', desc: '[Trên Edge-R1] Đẩy mọi gói ra nhà mạng ISP-R2' }
          ],
          tip: 'Nếu lúc này thử ping từ PC1 ra 8.8.8.8 sẽ bị thất bại vì ISP-R2 nhận được IP nguồn 192.168.1.10 không biết trả về đâu — đây là lý do ta cần PAT ở bước 2!'
        },
        {
          id: 'l11-s2',
          title: 'Bước 2: Cấu hình PAT (NAT Overload) trên Edge-R1',
          instructions: 'Đánh dấu cổng inside/outside, tạo ACL nhận diện dải Private LAN và bật PAT:',
          commands: [
            { cmd: 'Edge-R1(config)# interface g0/0', desc: 'Cổng quay vào mạng công ty' },
            { cmd: 'Edge-R1(config-if)# ip nat inside', desc: 'Đánh dấu phía TRONG' },
            { cmd: 'Edge-R1(config)# interface g0/1', desc: 'Cổng quay ra ISP' },
            { cmd: 'Edge-R1(config-if)# ip nat outside', desc: 'Đánh dấu phía NGOÀI' },
            { cmd: 'Edge-R1(config)# access-list 1 permit 192.168.1.0 0.0.0.255', desc: 'Cho phép mạng 192.168.1.0/24 được NAT' },
            { cmd: 'Edge-R1(config)# ip nat inside source list 1 interface g0/1 overload', desc: 'Kích hoạt PAT dùng chung IP 203.0.113.1 cho mọi máy LAN!' }
          ],
          tip: 'Bây giờ thử từ PC1 và PC2 ping ra 8.8.8.8 -> CẢ HAI ĐỀU PING THÀNH CÔNG RỰC RỠ!'
        },
        {
          id: 'l11-s3',
          title: 'Bước 3: Cấu hình Static NAT (Port Forwarding TCP 80) mở Web Server nội bộ ra ngoài',
          instructions: 'Yêu cầu mở thêm quyền để một máy từ ngoài Internet (hoặc ngay trên trình duyệt của SRV-INTERNET) gõ http://203.0.113.1 sẽ truy cập được vào SRV-LOCAL (192.168.1.100):',
          commands: [
            { cmd: 'Edge-R1(config)# ip nat inside source static tcp 192.168.1.100 80 203.0.113.1 80', desc: 'Ánh xạ cổng 80 của IP Public 203.0.113.1 vào thẳng Web Server nội bộ 192.168.1.100:80' },
            { cmd: 'Edge-R1# show ip nat translations', desc: 'Xem bảng dịch địa chỉ (Inside Local vs Inside Global)' },
            { cmd: 'Edge-R1# show ip nat statistics', desc: 'Xem thống kê số lượng gói tin đã được dịch (Hits)' }
          ],
          tip: 'Mở Web Browser trên SRV-INTERNET (8.8.8.8), truy cập http://203.0.113.1 -> mở được trang Web của SRV-LOCAL!'
        }
      ],
      verification: [
        'PC1 và PC2 ping thành công tới 8.8.8.8 trong khi ISP-R2 hoàn toàn không có route nào về 192.168.1.0/24.',
        'Lệnh "show ip nat translations" trên Edge-R1 hiển thị rõ các ánh xạ TCP/ICMP từ 192.168.1.x sang 203.0.113.1 với các Port khác nhau.'
      ],
      troubleshooting: [
        { symptom: 'Không có dòng nào hiện ra khi gõ show ip nat translations', cause: 'Thiếu ip nat inside/outside trên 2 cổng hoặc quên từ khóa overload hoặc PC chưa từng gửi gói tin nào đi ra ngoài', fix: 'Kiểm tra show running-config xem 2 cổng G0/0 và G0/1 có chữ ip nat inside/outside chưa, rồi đứng từ PC1 ping 8.8.8.8 để kích hoạt phiên dịch.' }
      ]
    },

    {
      id: 'lab-12',
      order: 12,
      phaseId: 'phase-4',
      difficulty: 'Capstone',
      estimatedMinutes: 60,
      title: 'Lab 12 (ĐỒ ÁN TỔNG HỢP): Xây dựng Mạng Campus Doanh nghiệp UET-NetTech Hoàn Chỉnh',
      subtitle: 'Tích hợp 100% kiến thức từ đầu đến cuối: VLAN, Trunking/EtherChannel, Layer 3 Switch SVI, OSPF, DHCP Relay, DNS/Web, ACL, Port Security & PAT ra Internet!',
      objectives: [
        'Thiết kế và triển khai mô hình mạng Campus 3 tầng chuẩn công nghiệp (Access - Core L3 - Edge Router - ISP).',
        'Vận hành đồng thời LACP EtherChannel, Rapid-PVST+, Layer 3 Switch SVI + DHCP Relay.',
        'Chạy OSPF nối Core Switch lên Edge Router, bảo mật bằng Port Security + Extended ACL và chạy PAT ra Internet.'
      ],
      devices: [
        { model: 'Router 2911', qty: 2, note: 'EDGE-R1 (Biên công ty) và ISP-CLOUD (Giả lập Internet 8.8.8.8)' },
        { model: 'Switch 3560-24PS', qty: 1, note: 'CORE-L3 (Switch Layer 3 trung tâm)' },
        { model: 'Switch 2960-24TT', qty: 2, note: 'SW-ACC1 (Tầng 1) và SW-ACC2 (Tầng 2)' },
        { model: 'Wireless Router / AP-PT', qty: 1, note: 'AP-WIFI cắm vào SW-ACC2 (VLAN 30 Wi-Fi Khách)' },
        { model: 'Server-PT', qty: 2, note: 'SRV-CORP (DHCP/DNS/Web VLAN 99) và SRV-WEB-EXT (8.8.8.8 ngoài ISP)' },
        { model: 'PC-PT / Laptop-PT', qty: 3, note: 'PC-NV (VLAN 10), PC-IT (VLAN 20), Laptop-WiFi (VLAN 30)' }
      ],
      cabling: [
        { from: 'SW-ACC1 Fa0/23-24', to: 'CORE-L3 Fa0/23-24', cableType: 'Cross-Over x2 (LACP EtherChannel Trunk)' },
        { from: 'SW-ACC2 G0/1', to: 'CORE-L3 G0/1', cableType: 'Cross-Over (Trunk)' },
        { from: 'CORE-L3 G0/2 (no switchport)', to: 'EDGE-R1 G0/0', cableType: 'Straight-Through (Link L3 P2P /30)' },
        { from: 'EDGE-R1 G0/1', to: 'ISP-CLOUD G0/0', cableType: 'Cross-Over (WAN Public /30)' },
        { from: 'ISP-CLOUD G0/1', to: 'SRV-WEB-EXT Fa0', cableType: 'Cross-Over' },
        { from: 'PC-NV (Fa0/1 SW-ACC1)', to: 'SRV-CORP (Fa0/10 CORE-L3)', cableType: 'Straight-Through' }
      ],
      ipTable: [
        { device: 'CORE-L3', iface: 'Vlan 10 / 20 / 30 / 99', ip: '10.10.10.1 / .20.1 / .30.1 / .99.1', mask: '255.255.255.0', gateway: '-' },
        { device: 'CORE-L3', iface: 'G0/2 (Routed Port)', ip: '172.16.0.1', mask: '255.255.255.252', gateway: '-' },
        { device: 'EDGE-R1', iface: 'G0/0 (tới CORE-L3)', ip: '172.16.0.2', mask: '255.255.255.252', gateway: '-' },
        { device: 'EDGE-R1', iface: 'G0/1 (WAN ISP)', ip: '203.0.113.1', mask: '255.255.255.252', gateway: '-' },
        { device: 'ISP-CLOUD', iface: 'G0/0 / G0/1', ip: '203.0.113.2 / 8.8.8.1', mask: '/30 và /24', gateway: '-' },
        { device: 'SRV-CORP (V99)', iface: 'Fa0 (Tĩnh)', ip: '10.10.99.10', mask: '255.255.255.0', gateway: '10.10.99.1' },
        { device: 'PC-NV / PC-IT / WiFi', iface: 'DHCP Client', ip: 'Tự động .10.x / .20.x / .30.x', mask: '255.255.255.0', gateway: 'Tương ứng SVI' }
      ],
      topology: {
        width: 740,
        height: 245,
        caption: 'Kiến trúc Mạng Campus UET-NetTech hoàn chỉnh (Access -> Core Layer 3 -> Edge NAT Router -> Internet).',
        nodes: [
          { id: 'acc1', type: 'switch', label: 'SW-ACC1 (V10/V20)', sub: 'Port Security + PortFast', x: 110, y: 60 },
          { id: 'acc2', type: 'ap', label: 'SW-ACC2 + Wi-Fi AP', sub: 'VLAN 30 Khách', x: 110, y: 185 },
          { id: 'core', type: 'switch', label: 'CORE-L3 (3560)', sub: 'SVI + OSPF + DHCP Relay', x: 325, y: 120 },
          { id: 'srv', type: 'server', label: 'SRV-CORP (V99)', sub: '10.10.99.10 (DHCP/DNS)', x: 325, y: 220 },
          { id: 'edge', type: 'router', label: 'EDGE-R1 (2911)', sub: 'OSPF + PAT + ACL', x: 525, y: 120 },
          { id: 'isp', type: 'cloud', label: 'ISP & 8.8.8.8', sub: 'Internet Bên ngoài', x: 675, y: 120 }
        ],
        links: [
          { from: 'acc1', to: 'core', label: 'LACP Po1', style: 'trunk' },
          { from: 'acc2', to: 'core', label: 'Trunk', style: 'trunk' },
          { from: 'core', to: 'srv', label: 'V99' },
          { from: 'core', to: 'edge', label: 'OSPF /30' },
          { from: 'edge', to: 'isp', label: 'PAT Internet', style: 'dashed' }
        ]
      },
      steps: [
        {
          id: 'l12-s1',
          title: 'Bước 1: Cấu hình Tầng Access (VLAN 10, 20, 30, 99 + Rapid-PVST+ + Port Security + LACP)',
          instructions: 'Tạo đủ 4 VLAN trên SW-ACC1, SW-ACC2 và CORE-L3. Bật LACP EtherChannel (mode active) nối SW-ACC1 lên CORE-L3 và biến thành Trunk. Trên cổng PC-NV (Fa0/1) bật PortFast, BPDU Guard và Port Security maximum 1 sticky.',
          commands: [
            { cmd: 'SW-ACC1(config)# spanning-tree mode rapid-pvst', desc: 'Bật RSTP trên toàn bộ Switch' },
            { cmd: 'SW-ACC1(config)# interface range fa0/23 - 24', desc: 'Gộp 2 uplink lên CORE-L3' },
            { cmd: 'SW-ACC1(config-if-range)# channel-group 1 mode active', desc: 'LACP active (làm giống trên Fa0/23-24 của CORE-L3)' },
            { cmd: 'SW-ACC1(config-if-range)# interface port-channel 1', desc: 'Vào kênh logic' },
            { cmd: 'SW-ACC1(config-if)# switchport mode trunk', desc: 'Bật Trunk (trên Switch 3560 nhớ gõ trước: switchport trunk encapsulation dot1q!)' }
          ],
          tip: 'MẸO QUAN TRỌNG TRÊN SWITCH 3560 (CORE-L3): Trước lệnh "switchport mode trunk", Switch 3560 BẮT BUỘC phải gõ "switchport trunk encapsulation dot1q"!'
        },
        {
          id: 'l12-s2',
          title: 'Bước 2: Cấu hình Switch Core Layer 3 (SVI + DHCP Relay + Routed Port + OSPF)',
          instructions: 'Biến CORE-L3 thành bộ não trung tâm: tạo các cổng Gateway SVI kèm ip helper-address, biến cổng G0/2 thành cổng định tuyến thuần (no switchport) nối lên EDGE-R1 và chạy OSPF:',
          commands: [
            { cmd: 'CORE-L3(config)# ip routing', desc: 'Kích hoạt định tuyến L3 trên 3560' },
            { cmd: 'CORE-L3(config)# interface vlan 10', desc: 'Tạo SVI cho các VLAN 10, 20, 30, 99 tương tự' },
            { cmd: 'CORE-L3(config-if)# ip address 10.10.10.1 255.255.255.0', desc: 'IP Gateway VLAN 10' },
            { cmd: 'CORE-L3(config-if)# ip helper-address 10.10.99.10', desc: 'Chuyển tiếp DHCP tới SRV-CORP (đặt ở V10, V20, V30)' },
            { cmd: 'CORE-L3(config)# interface g0/2', desc: 'Cổng nối lên EDGE-R1' },
            { cmd: 'CORE-L3(config-if)# no switchport', desc: 'Biến cổng Switch thành cổng Router đặt được IP!' },
            { cmd: 'CORE-L3(config-if)# ip address 172.16.0.1 255.255.255.252', desc: 'IP P2P nối Edge' },
            { cmd: 'CORE-L3(config)# router ospf 1', desc: 'Chạy OSPF trao đổi route với EDGE-R1' },
            { cmd: 'CORE-L3(config-router)# network 10.10.0.0 0.0.255.255 area 0', desc: 'Quảng bá toàn bộ các VLAN nội bộ' },
            { cmd: 'CORE-L3(config-router)# network 172.16.0.0 0.0.0.3 area 0', desc: 'Quảng bá link lên Edge' }
          ],
          tip: 'Kiểm tra "show ip route" trên CORE-L3 sẽ thấy cả dải mạng nội bộ lẫn tuyến O*E2 0.0.0.0/0 do EDGE-R1 quảng bá xuống!'
        },
        {
          id: 'l12-s3',
          title: 'Bước 3: Cấu hình EDGE-R1 (OSPF + Default-Information Originate + PAT + ACL)',
          instructions: 'Trên EDGE-R1: chạy OSPF nhận toàn bộ mạng 10.10.x.x từ CORE-L3 và quảng bá Default Route ra Internet xuống cho CORE-L3; bật PAT cho dải 10.10.0.0/16 đi Internet; và gắn ACL bảo vệ chặn VLAN 30 Khách không được vào VLAN 99 Server:',
          commands: [
            { cmd: 'EDGE-R1(config)# ip route 0.0.0.0 0.0.0.0 203.0.113.2', desc: 'Default Route ra ISP' },
            { cmd: 'EDGE-R1(config)# router ospf 1', desc: 'Chạy OSPF cùng AREA 0 với CORE-L3' },
            { cmd: 'EDGE-R1(config-router)# network 172.16.0.0 0.0.0.3 area 0', desc: 'Link nối CORE-L3' },
            { cmd: 'EDGE-R1(config-router)# default-information originate', desc: 'Tự động phát Default Route (0.0.0.0/0) xuống cho CORE-L3!' },
            { cmd: 'EDGE-R1(config)# interface g0/0', desc: 'Cổng quay vào công ty' },
            { cmd: 'EDGE-R1(config-if)# ip nat inside', desc: 'NAT Inside' },
            { cmd: 'EDGE-R1(config)# interface g0/1', desc: 'Cổng quay ra ISP' },
            { cmd: 'EDGE-R1(config-if)# ip nat outside', desc: 'NAT Outside' },
            { cmd: 'EDGE-R1(config)# access-list 10 permit 10.10.0.0 0.0.255.255', desc: 'Cho phép toàn bộ VLAN công ty đi PAT' },
            { cmd: 'EDGE-R1(config)# ip nat inside source list 10 interface g0/1 overload', desc: 'Bật PAT ra Internet!' }
          ],
          tip: 'Bật thêm Extended ACL trên CORE-L3 (interface vlan 30 in) để chặn 10.10.30.0/24 truy cập vào 10.10.99.0/24 (trừ cổng DNS UDP 53 của SRV-CORP).'
        },
        {
          id: 'l12-s4',
          title: 'Bước 4: Nghiệm thu toàn hệ thống Campus UET-NetTech!',
          instructions: 'Bật DHCP trên toàn bộ PC-NV, PC-IT và Laptop-WiFi. Kiểm tra 4 tiêu chí vàng dưới đây để chốt hoàn thành Đồ án Capstone:',
          commands: [
            { cmd: 'C:\\> ipconfig /all', desc: 'Mọi PC và Laptop Wi-Fi tự động nhận đúng dải IP theo VLAN' },
            { cmd: 'C:\\> ping 8.8.8.8', desc: 'Mọi máy tính và Wi-Fi đều ping thông suốt ra Internet qua PAT' }
          ],
          tip: 'Lưu file .pkt dự án này lại và đưa vào CV/Portfolio GitHub của bạn — bạn đã đủ tự tin thực hành bài Lab tương đương trình độ CCNA doanh nghiệp rồi!'
        }
      ],
      verification: [
        'Tất cả PC/Laptop tự động nhận IP từ SRV-CORP.',
        'PC-NV (VLAN 10) và PC-IT (VLAN 20) ping được nhau, mở được Web nội bộ và ping ra 8.8.8.8.',
        'Laptop-WiFi (VLAN 30 Khách) đi được Internet 8.8.8.8 nhưng bị ACL chặn không vào được vùng quản trị nội bộ.'
      ],
      troubleshooting: [
        { symptom: 'CORE-L3 (3560) từ chối lệnh switchport mode trunk', cause: 'Switch 3560 hỗ trợ cả ISL và 802.1Q nên bắt buộc chọn chuẩn đóng gói trước', fix: 'Gõ "switchport trunk encapsulation dot1q" rồi mới gõ "switchport mode trunk".' },
        { symptom: 'Từ CORE-L3 ping được 8.8.8.8 nhưng PC lại không ping được', cause: 'ACL NAT trên EDGE-R1 (access-list 10) gõ thiếu mạng con hoặc chưa trỏ Default Route ngược từ CORE-L3 lên EDGE-R1', fix: 'Kiểm tra "show ip route" trên CORE-L3 phải có tuyến "O*E2 0.0.0.0/0" và kiểm tra "show ip nat translations" trên EDGE-R1.' }
      ]
    }
  ];
})();
