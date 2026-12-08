(function () {
  'use strict';
  window.NetEng = window.NetEng || {};

  window.NetEng.LabsPart1 = [
    {
      id: 'lab-00',
      order: 0,
      phaseId: 'phase-1',
      difficulty: 'Cơ bản',
      estimatedMinutes: 20,
      title: 'Lab 0: Hướng dẫn Cài đặt & Làm quen Cisco Packet Tracer từ A–Z',
      subtitle: 'Tải phần mềm miễn phí chính chủ, nắm giao diện Realtime vs Simulation, chọn thiết bị & dây cáp chuẩn không sai',
      objectives: [
        'Tải và đăng nhập Cisco Packet Tracer miễn phí (không cần crack) qua cổng Cisco SkillsForAll / NetAcad.',
        'Biết lấy đúng các thiết bị kinh điển: Router 2911, Switch 2960, Layer 3 Switch 3560, PC-PT, Server-PT.',
        'Phân biệt chính xác dây cáp Straight-Through (nét liền) và Cross-Over (nét đứt) khi nối mạch.',
        'Biết dùng chế độ Simulation để nhìn tận mắt từng gói tin chạy và biết 4 phím tắt CLI sống còn.'
      ],
      devices: [
        { model: 'Switch 2960-24TT', qty: 1, note: 'Switch Layer 2 tiêu chuẩn (mục Network Devices -> Switches)' },
        { model: 'Router 2911', qty: 1, note: 'Router chuẩn có sẵn 3 cổng GigabitEthernet (Network Devices -> Routers)' },
        { model: 'PC-PT', qty: 1, note: 'Máy tính giả lập Windows (mục End Devices)' }
      ],
      cabling: [
        { from: 'PC0 FastEthernet0', to: 'Switch0 FastEthernet0/1', cableType: 'Copper Straight-Through (Dây đen nét liền)' },
        { from: 'Switch0 GigabitEthernet0/1', to: 'Router0 GigabitEthernet0/0', cableType: 'Copper Straight-Through (Dây đen nét liền)' }
      ],
      ipTable: [
        { device: 'PC0', iface: 'FastEthernet0', ip: 'Chưa cần gán', mask: '-', gateway: '-' },
        { device: 'Router0', iface: 'GigabitEthernet0/0', ip: 'Mở cổng thử nghiệm', mask: '-', gateway: '-' }
      ],
      topology: {
        width: 680,
        height: 185,
        caption: 'Sơ đồ làm quen đầu tiên: PC0 <-> Switch 2960 <-> Router 2911.',
        nodes: [
          { id: 'pc0', type: 'pc', label: 'PC0 (PC-PT)', sub: 'Fa0', x: 110, y: 92 },
          { id: 'sw0', type: 'switch', label: 'Switch0 (2960)', sub: 'Fa0/1 & G0/1', x: 340, y: 92 },
          { id: 'r0', type: 'router', label: 'Router0 (2911)', sub: 'G0/0', x: 570, y: 92 }
        ],
        links: [
          { from: 'pc0', to: 'sw0', label: 'Straight-Through' },
          { from: 'sw0', to: 'r0', label: 'Straight-Through' }
        ]
      },
      steps: [
        {
          id: 'l0-s1',
          title: 'Bước 1: Tải và cài đặt Cisco Packet Tracer 8.2+ miễn phí',
          instructions: 'Truy cập trang chính thức netacad.com hoặc skillsforall.com, tạo một tài khoản miễn phí bằng email cá nhân hoặc email @vnu.edu.vn. Vào khóa học miễn phí "Getting Started with Cisco Packet Tracer" để tải bản cài đặt phù hợp Windows 64-bit / macOS. Khi mở app lên lần đầu, chọn nút xanh "Skills For All" (hoặc Cisco Networking Academy) để đăng nhập một lần là dùng vĩnh viễn.',
          commands: [],
          tip: 'Nếu dùng Windows, nhớ tích chọn "Keep me logged in" khi đăng nhập để lần sau mở không phải nhập lại tài khoản.'
        },
        {
          id: 'l0-s2',
          title: 'Bước 2: Bật hiện tên cổng (Show Port Labels) để không bao giờ cắm nhầm dây',
          instructions: 'Trên thanh menu trên cùng của Packet Tracer, bấm vào Options -> Preferences (hoặc nhấn Ctrl + R). Ở tab Interface, ĐÁNH DẤU TÍCH vào ô "Always Show Port Labels in Logical Workspace" và "Show Device Model Labels". Đóng cửa sổ lại. Từ giờ mọi đầu dây đều hiện rõ Fa0/1, G0/0 giúp bạn cấu hình cực nhanh!',
          commands: [],
          tip: 'Đây là mẹo số 1 mà dân chuyên nghiệp luôn bật đầu tiên khi mở Packet Tracer.'
        },
        {
          id: 'l0-s3',
          title: 'Bước 3: Kéo thả thiết bị và đi dây đúng quy tắc',
          instructions: 'Ở góc dưới bên trái màn hình: chọn [Network Devices] -> [Routers] kéo con "2911" ra màn hình trắng. Chọn [Switches] kéo con "2960-24TT" ra. Chọn [End Devices] kéo "PC-PT" ra. Sau đó bấm vào biểu tượng Tia sét màu cam (Connections) chọn dây "Copper Straight-Through" (đường gạch đen liền) nối PC0 (Fa0) -> Switch0 (Fa0/1), và dây thứ 2 nối Switch0 (G0/1) -> Router0 (G0/0).',
          commands: [],
          tip: 'Mẹo nhanh: Giữ phím Ctrl khi bấm chọn loại dây sẽ giúp bạn nối nhiều dây liên tiếp mà không cần bấm lại biểu tượng dây!'
        },
        {
          id: 'l0-s4',
          title: 'Bước 4: Vào tab CLI của Router0 và học các lệnh mở màn',
          instructions: 'Bấm đúp chuột vào hình Router0 -> chọn tab CLI ở trên cùng. Nếu hệ thống hỏi "Would you like to enter the initial configuration dialog? [yes/no]:", LUÔN GÕ "no" rồi nhấn Enter. Sau đó gõ các lệnh dưới đây để xem thiết bị hoạt động và bật sáng đèn cổng G0/0.',
          commands: [
            { cmd: 'Router> enable', desc: 'Vào chế độ Đặc quyền (#)' },
            { cmd: 'Router# configure terminal', desc: 'Vào chế độ Cấu hình (config)#' },
            { cmd: 'Router(config)# hostname R0-UET', desc: 'Đổi tên Router thành R0-UET' },
            { cmd: 'R0-UET(config)# no ip domain-lookup', desc: 'Tắt tính năng tra DNS gây treo máy khi gõ nhầm lệnh' },
            { cmd: 'R0-UET(config)# interface g0/0', desc: 'Chọn cổng GigabitEthernet0/0 nối xuống Switch0' },
            { cmd: 'R0-UET(config-if)# no shutdown', desc: 'Bật cổng từ đèn đỏ sang đèn xanh!' },
            { cmd: 'R0-UET(config-if)# end', desc: 'Thoát nhanh về chế độ #' },
            { cmd: 'R0-UET# copy running-config startup-config', desc: 'Lưu cấu hình (nhấn Enter khi được hỏi xác nhận)' }
          ],
          tip: 'Thấy đèn trên dây nối chuyển từ ĐỎ -> CAM -> XANH LÁ? Bấm nút tua nhanh thời gian (Fast Forward Time - biểu tượng mũi tên >> màu xanh góc dưới trái) để bỏ qua 30 giây chờ STP của Switch!'
        }
      ],
      verification: [
        'Tất cả các đèn tam giác trên dây nối giữa PC0 - Switch0 - R0-UET đều sáng màu xanh lá cây.',
        'Gõ lệnh "show ip interface brief" trên R0-UET thấy cổng GigabitEthernet0/0 báo Status = up, Protocol = up.'
      ],
      troubleshooting: [
        { symptom: 'Gõ sai 1 chữ tại dấu nhắc Router# bị treo màn hình "Translating ... domain server (255.255.255.255)"', cause: 'Cisco IOS tưởng chữ gõ sai là tên miền cần kết nối', fix: 'Nhấn tổ hợp phím Ctrl + Shift + 6 để ngắt ngay lập tức, sau đó vào conf t gõ "no ip domain-lookup".' },
        { symptom: 'Không thấy hiện tab CLI khi bấm vào Router', cause: 'Một số bài lab khóa CLI', fix: 'Trong file tự tạo mới luôn có tab CLI; nếu đang ở giao diện Physical, chờ thanh tiến trình dưới đáy khởi động xong 100%.' }
      ]
    },

    {
      id: 'lab-01',
      order: 1,
      phaseId: 'phase-1',
      difficulty: 'Cơ bản',
      estimatedMinutes: 25,
      title: 'Lab 1: Xây dựng mạng LAN đầu tiên & Quan sát gói tin ARP + Ping trong Simulation Mode',
      subtitle: 'Nối 2 PC qua Switch 2960, đặt IP tĩnh, dùng kính lúp Simulation xem tận mắt ARP tìm MAC và Switch học CAM Table',
      objectives: [
        'Biết gán IP tĩnh (Static IP) và Subnet Mask cho PC trên Packet Tracer.',
        'Dùng Simulation Mode quan sát sự khác biệt giữa gói ARP (Broadcast) và ICMP Ping (Unicast).',
        'Kiểm tra bảng ARP Cache trên PC và bảng MAC Address Table trên Switch 2960.'
      ],
      devices: [
        { model: 'Switch 2960-24TT', qty: 1, note: 'Đặt tên SW1' },
        { model: 'PC-PT', qty: 3, note: 'Đặt tên PC1, PC2, PC3' }
      ],
      cabling: [
        { from: 'PC1 Fa0', to: 'SW1 Fa0/1', cableType: 'Straight-Through' },
        { from: 'PC2 Fa0', to: 'SW1 Fa0/2', cableType: 'Straight-Through' },
        { from: 'PC3 Fa0', to: 'SW1 Fa0/3', cableType: 'Straight-Through' }
      ],
      ipTable: [
        { device: 'PC1', iface: 'FastEthernet0', ip: '192.168.1.10', mask: '255.255.255.0', gateway: 'Để trống (cùng LAN)' },
        { device: 'PC2', iface: 'FastEthernet0', ip: '192.168.1.20', mask: '255.255.255.0', gateway: 'Để trống' },
        { device: 'PC3', iface: 'FastEthernet0', ip: '192.168.1.30', mask: '255.255.255.0', gateway: 'Để trống' }
      ],
      topology: {
        width: 680,
        height: 205,
        caption: 'Mạng LAN cơ bản: 3 PC cùng mạng 192.168.1.0/24 nối vào Switch 2960.',
        nodes: [
          { id: 'pc1', type: 'pc', label: 'PC1 (.10)', sub: 'Fa0/1', x: 120, y: 50 },
          { id: 'pc2', type: 'pc', label: 'PC2 (.20)', sub: 'Fa0/2', x: 120, y: 155 },
          { id: 'sw1', type: 'switch', label: 'SW1 (2960)', sub: 'Học MAC tại cổng 1, 2, 3', x: 350, y: 102 },
          { id: 'pc3', type: 'pc', label: 'PC3 (.30)', sub: 'Fa0/3 (Quan sát không bị phiền)', x: 575, y: 102 }
        ],
        links: [
          { from: 'pc1', to: 'sw1', label: 'Fa0/1' },
          { from: 'pc2', to: 'sw1', label: 'Fa0/2' },
          { from: 'sw1', to: 'pc3', label: 'Fa0/3' }
        ]
      },
      steps: [
        {
          id: 'l1-s1',
          title: 'Bước 1: Kéo thả 1 Switch 2960 + 3 PC và nối cáp thẳng vào Fa0/1, Fa0/2, Fa0/3',
          instructions: 'Kéo thiết bị ra màn hình làm việc, nối PC1 vào Fa0/1, PC2 vào Fa0/2, PC3 vào Fa0/3. Bấm Fast Forward (>>) 1 lần để các cổng Switch chuyển xanh.',
          commands: [],
          tip: 'Switch Cisco bật sẵn mặc định mọi cổng, không cần gõ no shutdown như Router.'
        },
        {
          id: 'l1-s2',
          title: 'Bước 2: Đặt IP tĩnh cho PC1, PC2, PC3',
          instructions: 'Bấm vào PC1 -> chọn tab Desktop -> bấm IP Configuration -> chọn Static -> nhập IPv4 Address "192.168.1.10", Subnet Mask "255.255.255.0". Làm tương tự cho PC2 (.20) và PC3 (.30).',
          commands: [],
          tip: 'Mẹo nhanh: Khi gõ IP lớp C rồi bấm phím Tab, Packet Tracer tự điền sẵn 255.255.255.0.'
        },
        {
          id: 'l1-s3',
          title: 'Bước 3: Bật Simulation Mode lọc ARP & ICMP để xem cách Switch và ARP hoạt động',
          instructions: 'Ở góc dưới bên phải màn hình, bấm chuyển từ "Realtime" sang "Simulation". Bấm nút "Edit Filters" ở bảng bên phải, bỏ tích hết rồi CHỈ TÍCH 2 ô là "ARP" và "ICMP". Sau đó mở PC1 -> Desktop -> Command Prompt và gõ lệnh ping 192.168.1.20. Tiếp tục bấm nút "Capture / Forward" (mũi tên >|) từng nhịp một để xem gói tin di chuyển!',
          commands: [
            { cmd: 'C:\\> ping 192.168.1.20', desc: 'Gõ trong Command Prompt của PC1 để bắt đầu quá trình tạo gói ARP và ICMP' }
          ],
          tip: 'Bạn sẽ thấy đầu tiên một gói màu xanh lá (ARP Broadcast) đi tới CẢ PC2 lẫn PC3! PC3 đánh dấu X đỏ bỏ qua, chỉ PC2 trả lời. Sau đó gói ICMP (Ping) đi THẲNG giữa PC1 và PC2 mà PC3 không hề nhận được bản sao nào!'
        },
        {
          id: 'l1-s4',
          title: 'Bước 4: Kiểm tra bảng ARP trên PC1 và bảng MAC trên SW1',
          instructions: 'Chuyển lại về chế độ "Realtime" góc dưới phải. Trên Command Prompt của PC1 gõ "arp -a". Mở tab CLI của SW1 và gõ lệnh xem bảng MAC.',
          commands: [
            { cmd: 'C:\\> arp -a', desc: '[Trên PC1] Xem địa chỉ IP 192.168.1.20 đã ánh xạ thành địa chỉ MAC nào' },
            { cmd: 'Switch> enable', desc: '[Trên SW1] Vào chế độ Đặc quyền' },
            { cmd: 'Switch# show mac address-table', desc: '[Trên SW1] Xem MAC của PC1 và PC2 đã được học tại Fa0/1 và Fa0/2' }
          ],
          tip: 'Chú ý MAC của PC3 chưa xuất hiện trong bảng MAC của SW1 cho tới khi PC3 gửi ít nhất 1 gói tin đi qua Switch!'
        }
      ],
      verification: [
        'PC1 ping thành công (Reply from 192.168.1.20: bytes=32 time<1ms TTL=128) tới cả PC2 và PC3.',
        'Lệnh show mac address-table trên SW1 hiển thị đúng cổng Fa0/1, Fa0/2, Fa0/3 với loại DYNAMIC.'
      ],
      troubleshooting: [
        { symptom: 'Ping báo Request timed out', cause: 'Gõ sai Subnet Mask hoặc đặt nhầm dải mạng (vd PC1 là 192.168.1.10, PC2 là 192.168.2.20)', fix: 'Kiểm tra lại Desktop -> IP Configuration đảm bảo cả 3 máy cùng có 192.168.1.x và mask 255.255.255.0.' }
      ]
    },

    {
      id: 'lab-02',
      order: 2,
      phaseId: 'phase-2',
      difficulty: 'Cơ bản',
      estimatedMinutes: 30,
      title: 'Lab 2: Bảo mật cơ bản Cisco IOS & Cấu hình quản trị từ xa an toàn qua SSH',
      subtitle: 'Không bao giờ dùng Telnet không mã hóa! Cấu hình enable secret, banner cảnh báo, mã hóa RSA 2048-bit và đăng nhập SSH từ PC Admin',
      objectives: [
        'Cài đặt các cấu hình bảo mật chuẩn doanh nghiệp trên Switch/Router (enable secret, service password-encryption, banner motd).',
        'Tạo cặp khóa mã hóa RSA 2048-bit và kích hoạt SSHv2 trên cổng ảo VTY.',
        'Thử nghiệm đứng từ PC của kỹ sư mạng SSH vào điều khiển Switch từ xa mà không cần dây Console.'
      ],
      devices: [
        { model: 'Switch 2960-24TT', qty: 1, note: 'SW-CORE (đặt IP quản trị trên VLAN 1)' },
        { model: 'PC-PT', qty: 1, note: 'PC-Admin' }
      ],
      cabling: [
        { from: 'PC-Admin Fa0', to: 'SW-CORE Fa0/1', cableType: 'Straight-Through' }
      ],
      ipTable: [
        { device: 'SW-CORE', iface: 'Interface Vlan 1 (SVI quản trị)', ip: '192.168.1.2', mask: '255.255.255.0', gateway: '-' },
        { device: 'PC-Admin', iface: 'FastEthernet0', ip: '192.168.1.10', mask: '255.255.255.0', gateway: '-' }
      ],
      topology: {
        width: 660,
        height: 185,
        caption: 'PC-Admin kết nối SSH (TCP Port 22) tới địa chỉ IP quản trị 192.168.1.2 của SW-CORE.',
        nodes: [
          { id: 'admin', type: 'pc', label: 'PC-Admin', sub: '192.168.1.10/24', x: 150, y: 92 },
          { id: 'sw', type: 'switch', label: 'SW-CORE (2960)', sub: 'SVI VLAN 1: 192.168.1.2 (SSHv2)', x: 490, y: 92 }
        ],
        links: [
          { from: 'admin', to: 'sw', label: 'SSH Port 22 (Mã hóa)' }
        ]
      },
      steps: [
        {
          id: 'l2-s1',
          title: 'Bước 1: Nối dây và đặt IP cho PC-Admin',
          instructions: 'Nối PC-Admin (Fa0) tới SW-CORE (Fa0/1). Trên PC-Admin -> Desktop -> IP Configuration, đặt IP 192.168.1.10, Subnet Mask 255.255.255.0.',
          commands: [],
          tip: 'Mọi Switch Layer 2 đều có thể đặt 1 địa chỉ IP trên cổng ảo SVI (interface vlan 1) để làm IP quản trị từ xa!'
        },
        {
          id: 'l2-s2',
          title: 'Bước 2: Bảo mật cơ bản & Đặt IP quản trị cho Switch',
          instructions: 'Mở tab CLI của SW-CORE và nhập các lệnh thiết lập tên, bảo mật mật khẩu và đặt IP quản trị:',
          commands: [
            { cmd: 'Switch> enable', desc: 'Vào chế độ Đặc quyền' },
            { cmd: 'Switch# configure terminal', desc: 'Vào chế độ Cấu hình' },
            { cmd: 'Switch(config)# hostname SW-CORE', desc: 'Đặt tên Switch' },
            { cmd: 'SW-CORE(config)# no ip domain-lookup', desc: 'Tắt tra DNS nhầm lệnh' },
            { cmd: 'SW-CORE(config)# enable secret UetEnable@123', desc: 'Đặt mật khẩu băm SHA/MD5 khi vào chế độ enable' },
            { cmd: 'SW-CORE(config)# service password-encryption', desc: 'Mã hóa mọi mật khẩu dạng chữ thường trong file config' },
            { cmd: 'SW-CORE(config)# banner motd # CANH BAO: He thong noi bo UET, cam truy cap trai phep! #', desc: 'Biểu ngữ cảnh báo pháp lý khi có người đăng nhập' },
            { cmd: 'SW-CORE(config)# interface vlan 1', desc: 'Vào cổng quản trị ảo VLAN 1 của Switch' },
            { cmd: 'SW-CORE(config-if)# ip address 192.168.1.2 255.255.255.0', desc: 'Đặt IP quản trị cho Switch' },
            { cmd: 'SW-CORE(config-if)# no shutdown', desc: 'Bật cổng quản trị hoạt động' },
            { cmd: 'SW-CORE(config-if)# exit', desc: 'Quay lại (config)#' }
          ],
          tip: 'Luôn dùng "enable secret" thay vì "enable password" vì secret được băm mã hóa an toàn hơn.'
        },
        {
          id: 'l2-s3',
          title: 'Bước 3: Tạo khóa RSA và kích hoạt SSHv2 trên đường VTY',
          instructions: 'Để bật được SSH bắt buộc phải có: (1) Hostname khác mặc định, (2) Domain name, (3) Khóa RSA, (4) Tài khoản username/secret và (5) Bật transport input ssh trên line vty:',
          commands: [
            { cmd: 'SW-CORE(config)# ip domain-name uet.vnu.edu.vn', desc: 'Khai báo tên miền (bắt buộc để sinh khóa RSA)' },
            { cmd: 'SW-CORE(config)# username admin secret Admin@2025', desc: 'Tạo tài khoản đăng nhập SSH' },
            { cmd: 'SW-CORE(config)# crypto key generate rsa modulus 2048', desc: 'Sinh cặp khóa RSA 2048-bit siêu an toàn' },
            { cmd: 'SW-CORE(config)# ip ssh version 2', desc: 'Ép sử dụng SSH phiên bản 2 bảo mật hơn' },
            { cmd: 'SW-CORE(config)# line vty 0 15', desc: 'Chọn 16 phiên điều khiển từ xa đồng thời' },
            { cmd: 'SW-CORE(config-line)# login local', desc: 'Yêu cầu xác thực bằng username/password đã tạo ở trên' },
            { cmd: 'SW-CORE(config-line)# transport input ssh', desc: 'CHỈ cho phép SSH, CHẶN hoàn toàn Telnet!' },
            { cmd: 'SW-CORE(config-line)# end', desc: 'Thoát về chế độ #' },
            { cmd: 'SW-CORE# copy running-config startup-config', desc: 'Lưu cấu hình vào NVRAM' }
          ],
          tip: 'Nếu lệnh crypto key báo lỗi chưa có domain name, kiểm tra lại bạn đã đổi hostname và nhập ip domain-name chưa.'
        },
        {
          id: 'l2-s4',
          title: 'Bước 4: Đăng nhập SSH từ PC-Admin và kiểm tra',
          instructions: 'Mở PC-Admin -> tab Desktop -> Command Prompt (hoặc icon Telnet/SSH Client). Gõ lệnh SSH kết nối tới 192.168.1.2, nhập mật khẩu Admin@2025. Thử gõ telnet để xác nhận Telnet đã bị chặn an toàn!',
          commands: [
            { cmd: 'C:\\> ssh -l admin 192.168.1.2', desc: '[Trên PC-Admin] Đăng nhập từ xa vào SW-CORE qua SSH' },
            { cmd: 'SW-CORE# show ip ssh', desc: 'Kiểm tra phiên bản SSH đang chạy' }
          ],
          tip: 'Sau khi vào được SW-CORE bằng SSH, gõ "enable" và nhập mật khẩu UetEnable@123 là bạn có toàn quyền cấu hình Switch từ bất kỳ đâu trong mạng!'
        }
      ],
      verification: [
        'Lệnh "ssh -l admin 192.168.1.2" từ PC-Admin hiện Banner cảnh báo và đăng nhập thành công.',
        'Lệnh "telnet 192.168.1.2" bị từ chối (Connection refused) vì ta đã khóa Telnet.'
      ],
      troubleshooting: [
        { symptom: 'SSH báo Connection timed out', cause: 'Quên gõ no shutdown ở interface vlan 1 hoặc sai IP', fix: 'Trên SW-CORE chạy show ip int brief kiểm tra Vlan1 đã up/up chưa và ping từ PC-Admin tới 192.168.1.2.' },
        { symptom: 'Gõ "crypto key generate rsa" bị từ chối', cause: 'Tên Switch vẫn đang để mặc định là "Switch" hoặc thiếu ip domain-name', fix: 'Đổi hostname khác "Switch" và khai báo ip domain-name.' }
      ]
    },

    {
      id: 'lab-03',
      order: 3,
      phaseId: 'phase-2',
      difficulty: 'Cơ bản',
      estimatedMinutes: 25,
      title: 'Lab 3: Chia phòng ban với VLAN & Access Ports trên Switch 2960',
      subtitle: 'Cô lập mạng Kế toán (VLAN 10) và Kỹ thuật (VLAN 20) trên cùng một Switch và kiểm chứng gói Broadcast không lọt sang nhau',
      objectives: [
        'Tạo được các VLAN có tên gọi rõ ràng trên Switch Cisco 2960.',
        'Gán dải cổng bằng lệnh interface range vào từng VLAN ở chế độ Access.',
        'Kiểm chứng 2 máy cùng VLAN ping được nhau, 2 máy khác VLAN bị cô lập hoàn toàn ở tầng 2.'
      ],
      devices: [
        { model: 'Switch 2960-24TT', qty: 1, note: 'SW1' },
        { model: 'PC-PT', qty: 4, note: 'KT1, KT2 (Kế toán) và DEV1, DEV2 (Kỹ thuật)' }
      ],
      cabling: [
        { from: 'KT1 Fa0', to: 'SW1 Fa0/1', cableType: 'Straight-Through' },
        { from: 'KT2 Fa0', to: 'SW1 Fa0/2', cableType: 'Straight-Through' },
        { from: 'DEV1 Fa0', to: 'SW1 Fa0/11', cableType: 'Straight-Through' },
        { from: 'DEV2 Fa0', to: 'SW1 Fa0/12', cableType: 'Straight-Through' }
      ],
      ipTable: [
        { device: 'KT1 (VLAN 10)', iface: 'Fa0', ip: '192.168.10.10', mask: '255.255.255.0', gateway: '-' },
        { device: 'KT2 (VLAN 10)', iface: 'Fa0', ip: '192.168.10.11', mask: '255.255.255.0', gateway: '-' },
        { device: 'DEV1 (VLAN 20)', iface: 'Fa0', ip: '192.168.20.10', mask: '255.255.255.0', gateway: '-' },
        { device: 'DEV2 (VLAN 20)', iface: 'Fa0', ip: '192.168.20.11', mask: '255.255.255.0', gateway: '-' }
      ],
      topology: {
        width: 680,
        height: 215,
        caption: 'Phòng Kế toán (VLAN 10: Fa0/1-10) và Kỹ thuật (VLAN 20: Fa0/11-20) cùng cắm chung SW1 nhưng bị cô lập như 2 Switch rời.',
        nodes: [
          { id: 'kt1', type: 'pc', label: 'KT1 (VLAN 10)', sub: '192.168.10.10 (Fa0/1)', x: 115, y: 55 },
          { id: 'kt2', type: 'pc', label: 'KT2 (VLAN 10)', sub: '192.168.10.11 (Fa0/2)', x: 115, y: 165 },
          { id: 'sw1', type: 'switch', label: 'SW1 (2960)', sub: 'VLAN 10 & VLAN 20', x: 340, y: 110 },
          { id: 'dev1', type: 'pc', label: 'DEV1 (VLAN 20)', sub: '192.168.20.10 (Fa0/11)', x: 565, y: 55 },
          { id: 'dev2', type: 'pc', label: 'DEV2 (VLAN 20)', sub: '192.168.20.11 (Fa0/12)', x: 565, y: 165 }
        ],
        links: [
          { from: 'kt1', to: 'sw1', label: 'Fa0/1' },
          { from: 'kt2', to: 'sw1', label: 'Fa0/2' },
          { from: 'sw1', to: 'dev1', label: 'Fa0/11' },
          { from: 'sw1', to: 'dev2', label: 'Fa0/12' }
        ]
      },
      steps: [
        {
          id: 'l3-s1',
          title: 'Bước 1: Nối cáp và đặt IP cho cả 4 máy theo Bảng IP',
          instructions: 'Lắp đặt 4 PC vào đúng các cổng Fa0/1, Fa0/2, Fa0/11, Fa0/12 của SW1. Gán IP tĩnh theo bảng IP bên trên.',
          commands: [],
          tip: 'Nếu vẽ thêm hình chữ nhật tô màu (nút Draw Rectangle trên thanh công cụ) quanh 2 nhóm PC, sơ đồ của bạn nhìn sẽ cực kỳ chuyên nghiệp!'
        },
        {
          id: 'l3-s2',
          title: 'Bước 2: Tạo VLAN 10, VLAN 20 và gán các cổng vào VLAN',
          instructions: 'Mở CLI trên SW1 và thực hiện tạo VLAN cùng tên rồi dùng interface range gán hàng loạt cổng:',
          commands: [
            { cmd: 'Switch> enable', desc: 'Vào chế độ Đặc quyền' },
            { cmd: 'Switch# configure terminal', desc: 'Vào chế độ Cấu hình' },
            { cmd: 'Switch(config)# hostname SW1', desc: 'Đổi tên SW1' },
            { cmd: 'SW1(config)# vlan 10', desc: 'Tạo VLAN 10' },
            { cmd: 'SW1(config-vlan)# name KETOAN', desc: 'Đặt tên VLAN 10' },
            { cmd: 'SW1(config-vlan)# vlan 20', desc: 'Tạo VLAN 20' },
            { cmd: 'SW1(config-vlan)# name KYTHUAT', desc: 'Đặt tên VLAN 20' },
            { cmd: 'SW1(config-vlan)# exit', desc: 'Quay về (config)#' },
            { cmd: 'SW1(config)# interface range fa0/1 - 10', desc: 'Chọn nhóm cổng từ 1 đến 10' },
            { cmd: 'SW1(config-if-range)# switchport mode access', desc: 'Đặt chế độ Access cho cổng PC' },
            { cmd: 'SW1(config-if-range)# switchport access vlan 10', desc: 'Đưa nhóm cổng 1-10 vào VLAN 10' },
            { cmd: 'SW1(config-if-range)# interface range fa0/11 - 20', desc: 'Chọn nhóm cổng từ 11 đến 20' },
            { cmd: 'SW1(config-if-range)# switchport mode access', desc: 'Đặt chế độ Access' },
            { cmd: 'SW1(config-if-range)# switchport access vlan 20', desc: 'Đưa nhóm cổng 11-20 vào VLAN 20' },
            { cmd: 'SW1(config-if-range)# end', desc: 'Thoát về chế độ #' },
            { cmd: 'SW1# show vlan brief', desc: 'Kiểm tra bảng phân chia VLAN' }
          ],
          tip: 'Mẹo: Luôn gõ lệnh switchport mode access trước khi gán VLAN để đảm bảo cổng không chạy đàm phán DTP.'
        },
        {
          id: 'l3-s3',
          title: 'Bước 3: Kiểm chứng cô lập giữa hai VLAN',
          instructions: 'Mở Command Prompt trên KT1: (1) Ping sang KT2 (192.168.10.11) -> PHẢI THÀNH CÔNG. (2) Ping sang DEV1 (192.168.20.10) -> PHẢI THẤT BẠI (Timeout). Thử bật Simulation Mode gửi gói Broadcast hoặc Ping thử để thấy Switch chặn hoàn toàn không cho lọt sang cổng VLAN khác.',
          commands: [
            { cmd: 'C:\\> ping 192.168.10.11', desc: '[Từ KT1] Ping cùng VLAN 10 -> Thành công!' },
            { cmd: 'C:\\> ping 192.168.20.10', desc: '[Từ KT1] Ping sang VLAN 20 -> Bị cô lập (Chưa có Router nên Timeout là ĐÚNG!)' }
          ],
          tip: 'Muốn VLAN 10 và VLAN 20 nói chuyện được với nhau, ta sẽ dùng đến kỹ thuật Inter-VLAN Routing ở Lab 5!'
        }
      ],
      verification: [
        'Lệnh "show vlan brief" hiển thị VLAN 10 (KETOAN) có Fa0/1 - Fa0/10 và VLAN 20 (KYTHUAT) có Fa0/11 - Fa0/20.',
        'KT1 ping thông KT2; DEV1 ping thông DEV2; KT1 KHÔNG ping được DEV1.'
      ],
      troubleshooting: [
        { symptom: 'Cắm nhầm dây sang cổng Fa0/11 nhưng đặt IP 192.168.10.x', cause: 'Cổng Fa0/11 thuộc VLAN 20', fix: 'Kiểm tra bảng "show vlan brief" xem cổng đang cắm dây thuộc đúng VLAN chưa.' }
      ]
    },

    {
      id: 'lab-04',
      order: 4,
      phaseId: 'phase-2',
      difficulty: 'Cơ bản',
      estimatedMinutes: 30,
      title: 'Lab 4: Cấu hình 802.1Q Trunking nối mạng VLAN xuyên 2 Switch (2 Tầng tòa nhà)',
      subtitle: 'Nối 2 Switch ở tầng 1 và tầng 2 chỉ bằng 1 sợi cáp Trunk duy nhất, đổi Native VLAN sang VLAN 99 bảo mật',
      objectives: [
        'Cấu hình cổng Trunk chuẩn 802.1Q giữa 2 Switch (Gig0/1 <-> Gig0/1).',
        'Đổi Native VLAN từ 1 sang VLAN 99 và giới hạn danh sách VLAN được phép đi qua (allowed vlan).',
        'Kiểm chứng PC1 ở Tầng 1 (VLAN 10) ping thông PC3 ở Tầng 2 (VLAN 10) mà không chạm vào VLAN 20.'
      ],
      devices: [
        { model: 'Switch 2960-24TT', qty: 2, note: 'SW1 (Tầng 1) và SW2 (Tầng 2)' },
        { model: 'PC-PT', qty: 4, note: 'Mỗi tầng có 1 PC VLAN 10 và 1 PC VLAN 20' }
      ],
      cabling: [
        { from: 'SW1 G0/1', to: 'SW2 G0/1', cableType: 'Copper Cross-Over (Nét đứt, nối 2 Switch)' },
        { from: 'PC-T1-V10 Fa0', to: 'SW1 Fa0/1', cableType: 'Straight-Through' },
        { from: 'PC-T1-V20 Fa0', to: 'SW1 Fa0/2', cableType: 'Straight-Through' },
        { from: 'PC-T2-V10 Fa0', to: 'SW2 Fa0/1', cableType: 'Straight-Through' },
        { from: 'PC-T2-V20 Fa0', to: 'SW2 Fa0/2', cableType: 'Straight-Through' }
      ],
      ipTable: [
        { device: 'PC-T1-V10', iface: 'Fa0', ip: '192.168.10.10', mask: '255.255.255.0', gateway: '-' },
        { device: 'PC-T2-V10', iface: 'Fa0', ip: '192.168.10.11', mask: '255.255.255.0', gateway: '-' },
        { device: 'PC-T1-V20', iface: 'Fa0', ip: '192.168.20.10', mask: '255.255.255.0', gateway: '-' },
        { device: 'PC-T2-V20', iface: 'Fa0', ip: '192.168.20.11', mask: '255.255.255.0', gateway: '-' }
      ],
      topology: {
        width: 720,
        height: 220,
        caption: 'Đường dây Trunk G0/1 giữa SW1 và SW2 chở cả VLAN 10, VLAN 20 và dùng Native VLAN 99.',
        nodes: [
          { id: 'p1', type: 'pc', label: 'Tầng 1 (V10)', sub: '.10.10 (Fa0/1)', x: 100, y: 55 },
          { id: 'p2', type: 'pc', label: 'Tầng 1 (V20)', sub: '.20.10 (Fa0/2)', x: 100, y: 165 },
          { id: 'sw1', type: 'switch', label: 'SW1 (Tầng 1)', sub: 'G0/1 Trunk', x: 280, y: 110 },
          { id: 'sw2', type: 'switch', label: 'SW2 (Tầng 2)', sub: 'G0/1 Trunk', x: 450, y: 110 },
          { id: 'p3', type: 'pc', label: 'Tầng 2 (V10)', sub: '.10.11 (Fa0/1)', x: 620, y: 55 },
          { id: 'p4', type: 'pc', label: 'Tầng 2 (V20)', sub: '.20.11 (Fa0/2)', x: 620, y: 165 }
        ],
        links: [
          { from: 'p1', to: 'sw1', label: 'V10' },
          { from: 'p2', to: 'sw1', label: 'V20' },
          { from: 'sw1', to: 'sw2', label: 'Trunk (Native 99)', style: 'trunk' },
          { from: 'sw2', to: 'p3', label: 'V10' },
          { from: 'sw2', to: 'p4', label: 'V20' }
        ]
      },
      steps: [
        {
          id: 'l4-s1',
          title: 'Bước 1: Tạo đầy đủ VLAN 10, 20 và 99 trên CẢ HAI Switch (SW1 & SW2)',
          instructions: 'Rất quan trọng: nếu SW2 thiếu VLAN 10 thì gói tin VLAN 10 từ SW1 đi sang sẽ bị vứt bỏ! Nhập giống nhau trên cả SW1 và SW2 (đổi hostname tương ứng):',
          commands: [
            { cmd: 'Switch> enable', desc: 'Vào chế độ Đặc quyền' },
            { cmd: 'Switch# configure terminal', desc: 'Vào Global Config' },
            { cmd: 'Switch(config)# hostname SW1', desc: 'Đổi thành SW1 (trên con còn lại đổi thành SW2)' },
            { cmd: 'SW1(config)# vlan 10', desc: 'Tạo VLAN 10' },
            { cmd: 'SW1(config-vlan)# name KETOAN', desc: 'Tên VLAN 10' },
            { cmd: 'SW1(config-vlan)# vlan 20', desc: 'Tạo VLAN 20' },
            { cmd: 'SW1(config-vlan)# name KYTHUAT', desc: 'Tên VLAN 20' },
            { cmd: 'SW1(config-vlan)# vlan 99', desc: 'Tạo VLAN 99 dùng làm Native VLAN' },
            { cmd: 'SW1(config-vlan)# name NATIVE_UNUSED', desc: 'Đặt tên dễ phân biệt' },
            { cmd: 'SW1(config-vlan)# exit', desc: 'Thoát cấu hình VLAN' }
          ],
          tip: 'Mọi Switch nằm trên đường truyền Trunk đều phải biết sự tồn tại của các VLAN đi qua nó.'
        },
        {
          id: 'l4-s2',
          title: 'Bước 2: Gán cổng Access cho PC trên cả SW1 và SW2',
          instructions: 'Trên cả SW1 và SW2, đưa Fa0/1 vào VLAN 10 và Fa0/2 vào VLAN 20:',
          commands: [
            { cmd: 'SW1(config)# interface fa0/1', desc: 'Chọn cổng 1' },
            { cmd: 'SW1(config-if)# switchport mode access', desc: 'Chế độ Access' },
            { cmd: 'SW1(config-if)# switchport access vlan 10', desc: 'Gán VLAN 10' },
            { cmd: 'SW1(config-if)# interface fa0/2', desc: 'Chọn cổng 2' },
            { cmd: 'SW1(config-if)# switchport mode access', desc: 'Chế độ Access' },
            { cmd: 'SW1(config-if)# switchport access vlan 20', desc: 'Gán VLAN 20' }
          ],
          tip: 'Đặt IP cho 4 PC theo đúng bảng IP ở trên.'
        },
        {
          id: 'l4-s3',
          title: 'Bước 3: Cấu hình cổng Trunk G0/1 trên CẢ HAI Switch',
          instructions: 'Chạy các lệnh sau trên cổng GigabitEthernet0/1 của CẢ SW1 và SW2:',
          commands: [
            { cmd: 'SW1(config)# interface g0/1', desc: 'Vào cổng nối liên Switch' },
            { cmd: 'SW1(config-if)# switchport mode trunk', desc: 'Bật chế độ Trunking 802.1Q' },
            { cmd: 'SW1(config-if)# switchport trunk native vlan 99', desc: 'Đổi Native VLAN sang 99 (bắt buộc giống nhau 2 đầu!)' },
            { cmd: 'SW1(config-if)# switchport trunk allowed vlan 10,20,99', desc: 'Chỉ cho phép VLAN 10, 20 và 99 đi qua đường Trunk' },
            { cmd: 'SW1(config-if)# end', desc: 'Thoát về #' },
            { cmd: 'SW1# show interfaces trunk', desc: 'Kiểm tra trạng thái Trunking' }
          ],
          tip: 'Nếu quên cấu hình đầu SW2 hoặc gõ sai Native VLAN, CDP trên Packet Tracer sẽ in ra cảnh báo "%CDP-4-NATIVE_VLAN_MISMATCH"!'
        },
        {
          id: 'l4-s4',
          title: 'Bước 4: Kiểm chứng kết nối xuyên tầng',
          instructions: 'Từ PC-T1-V10 (192.168.10.10), ping tới PC-T2-V10 (192.168.10.11) -> Thành công! Từ PC-T1-V20 ping tới PC-T2-V20 -> Thành công! Thử ping chéo từ V10 sang V20 -> Vẫn Timeout (cô lập chuẩn!).',
          commands: [
            { cmd: 'C:\\> ping 192.168.10.11', desc: '[Từ Tầng 1 VLAN 10] Ping xuyên Trunk sang Tầng 2 VLAN 10 -> OK!' },
            { cmd: 'SW1# show interfaces g0/1 switchport', desc: 'Kiểm tra chi tiết chế độ hoạt động Trunk của cổng G0/1' }
          ],
          tip: 'Nhớ gõ "write" hoặc "copy run start" trên cả 2 Switch để lưu lại!'
        }
      ],
      verification: [
        'Lệnh "show interfaces trunk" trên cả SW1 và SW2 đều hiện Port G0/1 mode "on", Status "trunking", Native vlan "99", Vlans allowed "10,20,99".',
        'Cùng VLAN khác Switch ping thông nhau; khác VLAN vẫn bị chặn.'
      ],
      troubleshooting: [
        { symptom: 'Báo lỗi đỏ CDP Native VLAN mismatch', cause: 'Một đầu đã đổi native vlan 99 nhưng đầu kia vẫn để mặc định vlan 1', fix: 'Cấu hình switchport trunk native vlan 99 đồng bộ trên cả SW1 và SW2.' },
        { symptom: 'Cùng VLAN nhưng ping qua Switch khác không thông', cause: 'Quên tạo VLAN trên SW2 hoặc thiếu số VLAN đó trong danh sách allowed vlan', fix: 'Chạy show vlan brief và show interfaces trunk trên cả 2 Switch để đối chiếu.' }
      ]
    },

    {
      id: 'lab-05',
      order: 5,
      phaseId: 'phase-2',
      difficulty: 'Trung bình',
      estimatedMinutes: 35,
      title: 'Lab 5: Định tuyến giữa các VLAN (Inter-VLAN Routing: Router-on-a-Stick & L3 SVI)',
      subtitle: 'Cho phép VLAN 10 và VLAN 20 giao tiếp qua Router 2911 (Sub-interface) — Kèm hướng dẫn mở rộng Switch Layer 3 (3560)',
      objectives: [
        'Cấu hình Router-on-a-Stick trên Router 2911 bằng Sub-interface (g0/0.10, g0/0.20) và chuẩn dot1Q.',
        'Hiểu cách điền Default Gateway trên PC để đẩy gói tin khác mạng lên Router.',
        'Thực hành thêm biến thể nâng cao: thay Router bằng Switch Layer 3 (3560-24PS) dùng ip routing & SVI.'
      ],
      devices: [
        { model: 'Router 2911', qty: 1, note: 'R1 làm Router-on-a-Stick' },
        { model: 'Switch 2960-24TT', qty: 1, note: 'SW1' },
        { model: 'PC-PT', qty: 2, note: 'PC1 (VLAN 10) và PC2 (VLAN 20)' }
      ],
      cabling: [
        { from: 'SW1 G0/1', to: 'R1 G0/0', cableType: 'Straight-Through' },
        { from: 'PC1 Fa0', to: 'SW1 Fa0/1', cableType: 'Straight-Through' },
        { from: 'PC2 Fa0', to: 'SW1 Fa0/2', cableType: 'Straight-Through' }
      ],
      ipTable: [
        { device: 'R1', iface: 'g0/0 (Cổng cha)', ip: 'Không đặt IP (chỉ no shut)', mask: '-', gateway: '-' },
        { device: 'R1', iface: 'g0/0.10 (VLAN 10)', ip: '192.168.10.1', mask: '255.255.255.0', gateway: '-' },
        { device: 'R1', iface: 'g0/0.20 (VLAN 20)', ip: '192.168.20.1', mask: '255.255.255.0', gateway: '-' },
        { device: 'PC1 (VLAN 10)', iface: 'Fa0', ip: '192.168.10.10', mask: '255.255.255.0', gateway: '192.168.10.1' },
        { device: 'PC2 (VLAN 20)', iface: 'Fa0', ip: '192.168.20.10', mask: '255.255.255.0', gateway: '192.168.20.1' }
      ],
      topology: {
        width: 700,
        height: 215,
        caption: 'Mô hình Router-on-a-Stick: 1 dây Trunk nối SW1 (G0/1) lên R1 (G0/0) định tuyến cho VLAN 10 và VLAN 20.',
        nodes: [
          { id: 'pc1', type: 'pc', label: 'PC1 (VLAN 10)', sub: '.10.10 | GW .10.1', x: 110, y: 55 },
          { id: 'pc2', type: 'pc', label: 'PC2 (VLAN 20)', sub: '.20.10 | GW .20.1', x: 110, y: 165 },
          { id: 'sw1', type: 'switch', label: 'SW1 (2960)', sub: 'G0/1 Mode Trunk', x: 350, y: 110 },
          { id: 'r1', type: 'router', label: 'R1 (2911)', sub: 'g0/0.10 & g0/0.20', x: 585, y: 110 }
        ],
        links: [
          { from: 'pc1', to: 'sw1', label: 'Access VLAN 10' },
          { from: 'pc2', to: 'sw1', label: 'Access VLAN 20' },
          { from: 'sw1', to: 'r1', label: '802.1Q Trunk', style: 'trunk' }
        ]
      },
      steps: [
        {
          id: 'l5-s1',
          title: 'Bước 1: Đặt IP kèm Default Gateway đầy đủ trên PC1 và PC2',
          instructions: 'Trên PC1 -> IP Configuration: IP 192.168.10.10, Mask 255.255.255.0, Default Gateway 192.168.10.1. Trên PC2: IP 192.168.20.10, Mask 255.255.255.0, Default Gateway 192.168.20.1.',
          commands: [],
          tip: 'Rất nhiều bạn làm Lab 5 bị lỗi chỉ vì quên điền ô Default Gateway trên PC!'
        },
        {
          id: 'l5-s2',
          title: 'Bước 2: Cấu hình VLAN, cổng Access và cổng Trunk nối lên Router trên SW1',
          instructions: 'Mở CLI của SW1 và cấu hình cổng Fa0/1 (VLAN 10), Fa0/2 (VLAN 20) và bật Trunk ở G0/1:',
          commands: [
            { cmd: 'Switch> enable', desc: 'Vào #' },
            { cmd: 'Switch# configure terminal', desc: 'Vào (config)#' },
            { cmd: 'Switch(config)# hostname SW1', desc: 'Đặt tên SW1' },
            { cmd: 'SW1(config)# vlan 10', desc: 'Tạo VLAN 10' },
            { cmd: 'SW1(config-vlan)# vlan 20', desc: 'Tạo VLAN 20' },
            { cmd: 'SW1(config-vlan)# interface fa0/1', desc: 'Cổng PC1' },
            { cmd: 'SW1(config-if)# switchport mode access', desc: 'Access' },
            { cmd: 'SW1(config-if)# switchport access vlan 10', desc: 'Gán VLAN 10' },
            { cmd: 'SW1(config-if)# interface fa0/2', desc: 'Cổng PC2' },
            { cmd: 'SW1(config-if)# switchport mode access', desc: 'Access' },
            { cmd: 'SW1(config-if)# switchport access vlan 20', desc: 'Gán VLAN 20' },
            { cmd: 'SW1(config-if)# interface g0/1', desc: 'Cổng nối lên Router R1' },
            { cmd: 'SW1(config-if)# switchport mode trunk', desc: 'Bắt buộc phải để Trunk để Router nhận biết thẻ VLAN 10 và 20!' }
          ],
          tip: 'Không bật Trunk trên cổng G0/1 của SW1 thì Router sẽ không phân biệt được gói tin nào từ VLAN 10, gói nào từ VLAN 20.'
        },
        {
          id: 'l5-s3',
          title: 'Bước 3: Cấu hình Sub-interface (Router-on-a-Stick) trên Router R1',
          instructions: 'Mở CLI của R1 (nhớ gõ "no" nếu hỏi dialog ban đầu) và nhập lần lượt:',
          commands: [
            { cmd: 'Router> enable', desc: 'Vào #' },
            { cmd: 'Router# configure terminal', desc: 'Vào (config)#' },
            { cmd: 'Router(config)# hostname R1', desc: 'Đặt tên R1' },
            { cmd: 'R1(config)# interface g0/0', desc: 'Vào cổng vật lý cha' },
            { cmd: 'R1(config-if)# no shutdown', desc: 'MỞ CỔNG CHA! (Tuyệt đối không quên bước này)' },
            { cmd: 'R1(config-if)# interface g0/0.10', desc: 'Tạo cổng con ảo .10 cho VLAN 10' },
            { cmd: 'R1(config-subif)# encapsulation dot1Q 10', desc: 'Bắt buộc gõ trước ip address để gắn khớp VLAN 10' },
            { cmd: 'R1(config-subif)# ip address 192.168.10.1 255.255.255.0', desc: 'IP Gateway cho VLAN 10' },
            { cmd: 'R1(config-subif)# interface g0/0.20', desc: 'Tạo cổng con ảo .20 cho VLAN 20' },
            { cmd: 'R1(config-subif)# encapsulation dot1Q 20', desc: 'Gắn khớp VLAN 20' },
            { cmd: 'R1(config-subif)# ip address 192.168.20.1 255.255.255.0', desc: 'IP Gateway cho VLAN 20' },
            { cmd: 'R1(config-subif)# end', desc: 'Thoát' },
            { cmd: 'R1# show ip route', desc: 'Kiểm tra bảng định tuyến: phải thấy đủ 2 mạng .10.0/24 và .20.0/24 (chữ C)' }
          ],
          tip: 'Mở rộng thực hành: Nếu thay cả SW1 và R1 bằng 1 chiếc Switch Layer 3 (3560-24PS), chỉ cần 3 lệnh: ip routing -> interface vlan 10 (ip 192.168.10.1) -> interface vlan 20 (ip 192.168.20.1)!'
        },
        {
          id: 'l5-s4',
          title: 'Bước 4: Ping kiểm tra thông suốt giữa VLAN 10 và VLAN 20',
          instructions: 'Từ PC1, mở Command Prompt ping sang 192.168.20.10. (Gói đầu tiên có thể Timeout do ARP đang phân giải, 3 gói sau phải Reply thành công!). Gõ tracert 192.168.20.10 để thấy gói tin đi qua 192.168.10.1 (R1) trước khi tới PC2.',
          commands: [
            { cmd: 'C:\\> ping 192.168.20.10', desc: '[Từ PC1] Ping sang VLAN 20 thành công!' },
            { cmd: 'C:\\> tracert 192.168.20.10', desc: 'Xác nhận gói tin nhảy qua Gateway 192.168.10.1 của R1' }
          ],
          tip: 'Chúc mừng bạn! Bạn đã hoàn thành bài Lab bản lề quan trọng nhất của mảng Chuyển mạch & Định tuyến LAN.'
        }
      ],
      verification: [
        'Trên R1, lệnh "show ip interface brief" hiển thị g0/0, g0/0.10, g0/0.20 đều up/up.',
        'PC1 (VLAN 10) ping thành công tới PC2 (VLAN 20) và ngược lại.'
      ],
      troubleshooting: [
        { symptom: 'Ping báo Request timed out hoàn toàn', cause: 'Quên gõ no shutdown ở cổng vật lý g0/0, hoặc quên bật switchport mode trunk trên G0/1 của SW1', fix: 'Kiểm tra show ip int brief trên R1 và show interfaces trunk trên SW1.' },
        { symptom: 'Ping tới Gateway .10.1 được nhưng không sang được .20.10', cause: 'PC2 quên điền Default Gateway 192.168.20.1 nên gói tin không biết đường trả về!', fix: 'Kiểm tra ô Default Gateway trên cả PC1 và PC2.' }
      ]
    },

    {
      id: 'lab-06',
      order: 6,
      phaseId: 'phase-2',
      difficulty: 'Trung bình',
      estimatedMinutes: 30,
      title: 'Lab 6: Dự phòng chống lặp với Rapid-PVST+ & Gộp cáp LACP EtherChannel',
      subtitle: 'Quan sát STP chặn cổng cam khi nối vòng 2 dây, tối ưu hội tụ nhanh, bật PortFast/BPDU Guard và bó 2 sợi cáp thành 1 kênh 200Mbps/2Gbps',
      objectives: [
        'Quan sát thực tế hành vi khóa cổng chống lặp của STP khi nối 2 dây song song giữa 2 Switch.',
        'Nâng cấp lên Rapid-PVST+, chủ động chọn Root Bridge và bảo vệ cổng PC bằng PortFast + BPDU Guard.',
        'Gộp 2 cổng FastEthernet/Gigabit thành 1 kênh logic Port-Channel 1 bằng LACP.'
      ],
      devices: [
        { model: 'Switch 2960-24TT', qty: 2, note: 'SW-CORE (Root Bridge) và SW-ACCESS' },
        { model: 'PC-PT', qty: 2, note: 'PC1 (nối SW-CORE), PC2 (nối SW-ACCESS)' }
      ],
      cabling: [
        { from: 'SW-CORE Fa0/23', to: 'SW-ACCESS Fa0/23', cableType: 'Cross-Over (Dây 1)' },
        { from: 'SW-CORE Fa0/24', to: 'SW-ACCESS Fa0/24', cableType: 'Cross-Over (Dây 2 song song)' },
        { from: 'PC1 Fa0', to: 'SW-CORE Fa0/1', cableType: 'Straight-Through' },
        { from: 'PC2 Fa0', to: 'SW-ACCESS Fa0/1', cableType: 'Straight-Through' }
      ],
      ipTable: [
        { device: 'PC1', iface: 'Fa0', ip: '192.168.1.10', mask: '255.255.255.0', gateway: '-' },
        { device: 'PC2', iface: 'Fa0', ip: '192.168.1.20', mask: '255.255.255.0', gateway: '-' }
      ],
      topology: {
        width: 700,
        height: 205,
        caption: 'Hai sợi dây Fa0/23 & Fa0/24 nối giữa SW-CORE và SW-ACCESS: ban đầu bị STP khóa 1 sợi cam -> sau khi gộp LACP Port-channel 1, CẢ HAI ĐỀU XANH!',
        nodes: [
          { id: 'pc1', type: 'pc', label: 'PC1 (.10)', sub: 'PortFast + BPDU Guard', x: 105, y: 102 },
          { id: 'sw1', type: 'switch', label: 'SW-CORE (Root)', sub: 'Priority 24576 | Po1', x: 280, y: 102 },
          { id: 'sw2', type: 'switch', label: 'SW-ACCESS', sub: 'Priority 32768 | Po1', x: 470, y: 102 },
          { id: 'pc2', type: 'pc', label: 'PC2 (.20)', sub: 'PortFast + BPDU Guard', x: 630, y: 102 }
        ],
        links: [
          { from: 'pc1', to: 'sw1', label: 'Fa0/1' },
          { from: 'sw1', to: 'sw2', label: 'Po1 (Fa0/23-24 LACP)', style: 'trunk' },
          { from: 'sw2', to: 'pc2', label: 'Fa0/1' }
        ]
      },
      steps: [
        {
          id: 'l6-s1',
          title: 'Bước 1: Nối 2 dây song song Fa0/23 và Fa0/24 giữa 2 Switch để quan sát STP khóa cổng',
          instructions: 'Cắm cả 2 sợi cáp chéo nối Fa0/23 <-> Fa0/23 và Fa0/24 <-> Fa0/24. Bấm Fast Forward (>>). Bạn sẽ thấy 1 trong 2 dây có một đầu sáng đèn CAM (Blocked) do STP đang ngăn vòng lặp! Chạy show spanning-tree trên cả 2 Switch để xem con nào đang làm Root Bridge.',
          commands: [
            { cmd: 'Switch# show spanning-tree', desc: 'Xem ai đang làm Root Bridge và cổng nào đang bị trạng thái BLK (Blocked)' }
          ],
          tip: 'Mặc định 2 Switch có cùng Priority 32768 nên con nào MAC nhỏ hơn sẽ làm Root một cách ngẫu nhiên — ta sắp sửa lại điều này!'
        },
        {
          id: 'l6-s2',
          title: 'Bước 2: Bật Rapid-PVST+, chọn SW-CORE làm Root & bật PortFast/BPDU Guard cho PC',
          instructions: 'Thực hiện nâng cấp STP trên cả 2 Switch (lưu ý chỉ ép Root Primary trên SW-CORE):',
          commands: [
            { cmd: 'SW-CORE(config)# spanning-tree mode rapid-pvst', desc: 'Nâng cấp lên chuẩn Rapid-PVST+ (chạy trên cả 2 Switch)' },
            { cmd: 'SW-CORE(config)# spanning-tree vlan 1 root primary', desc: '[Chỉ gõ trên SW-CORE] Ép Priority xuống 24576 để chắc chắn làm Root Bridge' },
            { cmd: 'SW-CORE(config)# interface fa0/1', desc: 'Vào cổng cắm PC (làm tương tự trên Fa0/1 của SW-ACCESS)' },
            { cmd: 'SW-CORE(config-if)# spanning-tree portfast', desc: 'Bỏ qua 30s chờ khi PC cắm dây' },
            { cmd: 'SW-CORE(config-if)# spanning-tree bpduguard enable', desc: 'Tự khóa cổng nếu có Switch lậu cắm vào cổng PC' }
          ],
          tip: 'Kiểm tra lại "show spanning-tree" trên SW-CORE lúc này phải hiện dòng "This bridge is the root".'
        },
        {
          id: 'l6-s3',
          title: 'Bước 3: Gộp 2 sợi cáp Fa0/23-24 thành 1 kênh LACP EtherChannel (Port-channel 1)',
          instructions: 'Bây giờ ta sẽ gộp cả 2 sợi cáp chạy song song để tận dụng 100% băng thông! Nhập y hệt trên CẢ HAI Switch (SW-CORE và SW-ACCESS):',
          commands: [
            { cmd: 'SW-CORE(config)# interface range fa0/23 - 24', desc: 'Chọn đồng thời 2 cổng cần gộp' },
            { cmd: 'SW-CORE(config-if-range)# shutdown', desc: 'Tạm tắt 2 cổng khi cấu hình để tránh báo lỗi sai lệch giữa chừng' },
            { cmd: 'SW-CORE(config-if-range)# channel-group 1 mode active', desc: 'Gộp thành nhóm 1 dùng chuẩn mở LACP (active)' },
            { cmd: 'SW-CORE(config-if-range)# no shutdown', desc: 'Bật lại đồng thời cả nhóm' },
            { cmd: 'SW-CORE(config-if-range)# interface port-channel 1', desc: 'Vào cổng logic Port-channel 1 vừa sinh ra' },
            { cmd: 'SW-CORE(config-if)# switchport mode trunk', desc: 'Chuyển cả nhóm thành đường Trunk (nếu cần chở nhiều VLAN)' },
            { cmd: 'SW-CORE(config-if)# end', desc: 'Thoát' },
            { cmd: 'SW-CORE# show etherchannel summary', desc: 'Kiểm tra phải thấy Po1(SU) và các cổng Fa0/23(P) Fa0/24(P)' }
          ],
          tip: 'Bấm Fast Forward (>>) 1 cái! Điều kỳ diệu xảy ra: chiếc đèn CAM trước đó nay đã chuyển sang XANH LÁ CÂY CẢ 2 SỢI DÂY!'
        }
      ],
      verification: [
        'Trên SW-CORE, "show etherchannel summary" báo "Po1(SU)" với ký hiệu "(P)" (bundled in port-channel) ở cả Fa0/23 và Fa0/24.',
        'Xóa thử 1 sợi dây (vd Fa0/23) trong lúc PC1 đang ping -t PC2 -> mạng vẫn thông suốt không rớt gói!'
      ],
      troubleshooting: [
        { symptom: 'Port-channel báo (SD) thay vì (SU)', cause: 'Một đầu để shutdown hoặc 2 đầu cấu hình mode không khớp (vd 1 bên dùng LACP active, 1 bên dùng PAgP desirable)', fix: 'Đảm bảo cả 2 Switch đều gõ channel-group 1 mode active và no shutdown.' }
      ]
    }
  ];
})();
