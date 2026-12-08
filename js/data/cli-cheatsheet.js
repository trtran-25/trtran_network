(function () {
  'use strict';
  window.NetEng = window.NetEng || {};

  window.NetEng.CLICheatsheet = [
    // 1. Làm quen & Bảo mật IOS
    { category: 'Làm quen & Bảo mật IOS', cmd: 'enable', mode: 'User EXEC (>)', desc: 'Chuyển từ chế độ xem cơ bản (>) sang chế độ Đặc quyền (#).', example: 'Switch> enable' },
    { category: 'Làm quen & Bảo mật IOS', cmd: 'configure terminal', mode: 'Privileged (#)', desc: 'Vào chế độ Cấu hình toàn cục (conf t).', example: 'Router# configure terminal' },
    { category: 'Làm quen & Bảo mật IOS', cmd: 'hostname <tên>', mode: 'Global (config)#', desc: 'Đặt tên cho thiết bị Cisco.', example: 'Router(config)# hostname R1-UET' },
    { category: 'Làm quen & Bảo mật IOS', cmd: 'no ip domain-lookup', mode: 'Global (config)#', desc: 'Tắt tính năng tự tra DNS khi gõ nhầm lệnh gây treo terminal.', example: 'R1(config)# no ip domain-lookup' },
    { category: 'Làm quen & Bảo mật IOS', cmd: 'enable secret <mật_khẩu>', mode: 'Global (config)#', desc: 'Đặt mật khẩu mã hóa bảo vệ chế độ Đặc quyền (#).', example: 'R1(config)# enable secret UetPass@2025' },
    { category: 'Làm quen & Bảo mật IOS', cmd: 'service password-encryption', mode: 'Global (config)#', desc: 'Mã hóa mọi mật khẩu chữ thường trong file running-config.', example: 'R1(config)# service password-encryption' },
    { category: 'Làm quen & Bảo mật IOS', cmd: 'crypto key generate rsa modulus 2048', mode: 'Global (config)#', desc: 'Sinh cặp khóa RSA 2048-bit để bật SSH.', example: 'SW1(config)# crypto key generate rsa modulus 2048' },
    { category: 'Làm quen & Bảo mật IOS', cmd: 'copy running-config startup-config', mode: 'Privileged (#)', desc: 'Lưu cấu hình từ RAM sang NVRAM để mất điện không mất (viết tắt: wr).', example: 'R1# copy running-config startup-config' },

    // 2. Switch, VLAN, Trunk & STP
    { category: 'Switch, VLAN, Trunk & STP', cmd: 'vlan <id> / name <tên>', mode: 'Global (config)#', desc: 'Khởi tạo VLAN mới và đặt tên dễ nhớ.', example: 'SW1(config)# vlan 10\nSW1(config-vlan)# name KETOAN' },
    { category: 'Switch, VLAN, Trunk & STP', cmd: 'switchport mode access', mode: 'Interface (config-if)#', desc: 'Ép cổng Switch làm cổng Access cắm PC/Server.', example: 'SW1(config-if)# switchport mode access' },
    { category: 'Switch, VLAN, Trunk & STP', cmd: 'switchport access vlan <id>', mode: 'Interface (config-if)#', desc: 'Đưa cổng Access vào VLAN chỉ định.', example: 'SW1(config-if)# switchport access vlan 10' },
    { category: 'Switch, VLAN, Trunk & STP', cmd: 'switchport mode trunk', mode: 'Interface (config-if)#', desc: 'Bật đường Trunk 802.1Q chở nhiều VLAN qua 1 dây cáp.', example: 'SW1(config-if)# switchport mode trunk' },
    { category: 'Switch, VLAN, Trunk & STP', cmd: 'switchport trunk native vlan <id>', mode: 'Interface (config-if)#', desc: 'Đổi Native VLAN tránh lỗ hổng VLAN 1 mặc định.', example: 'SW1(config-if)# switchport trunk native vlan 99' },
    { category: 'Switch, VLAN, Trunk & STP', cmd: 'spanning-tree mode rapid-pvst', mode: 'Global (config)#', desc: 'Chuyển sang Rapid-PVST+ hội tụ siêu nhanh.', example: 'SW1(config)# spanning-tree mode rapid-pvst' },
    { category: 'Switch, VLAN, Trunk & STP', cmd: 'spanning-tree portfast', mode: 'Interface (config-if)#', desc: 'Cho cổng PC sáng đèn xanh ngay lập tức (không chờ 30s).', example: 'SW1(config-if)# spanning-tree portfast' },
    { category: 'Switch, VLAN, Trunk & STP', cmd: 'channel-group <1> mode active', mode: 'Interface range', desc: 'Gộp nhiều cổng thành 1 kênh EtherChannel chạy LACP.', example: 'SW1(config-if-range)# channel-group 1 mode active' },

    // 3. Định tuyến Static & OSPF
    { category: 'Định tuyến Static & OSPF', cmd: 'encapsulation dot1Q <vlan_id>', mode: 'Sub-interface', desc: 'Gắn khớp thẻ VLAN trên cổng con Router-on-a-Stick.', example: 'R1(config-subif)# encapsulation dot1Q 10' },
    { category: 'Định tuyến Static & OSPF', cmd: 'ip routing', mode: 'Global (L3 Switch)', desc: 'Kích hoạt định tuyến Layer 3 trên Switch 3560/3650.', example: 'CORE-L3(config)# ip routing' },
    { category: 'Định tuyến Static & OSPF', cmd: 'ip route <net> <mask> <next-hop> [AD]', mode: 'Global (config)#', desc: 'Cấu hình Static Route (thêm AD > 1 để làm Floating Static).', example: 'R1(config)# ip route 0.0.0.0 0.0.0.0 203.0.113.2' },
    { category: 'Định tuyến Static & OSPF', cmd: 'router ospf <pid>', mode: 'Global (config)#', desc: 'Khởi chạy định tuyến động OSPF.', example: 'R1(config)# router ospf 1' },
    { category: 'Định tuyến Static & OSPF', cmd: 'network <net> <wildcard> area <id>', mode: 'Router OSPF', desc: 'Quảng bá dải mạng vào OSPF dùng Wildcard Mask.', example: 'R1(config-router)# network 192.168.10.0 0.0.0.255 area 0' },
    { category: 'Định tuyến Static & OSPF', cmd: 'passive-interface <int>', mode: 'Router OSPF', desc: 'Chặn gửi gói OSPF Hello xuống phía cổng LAN cắm PC.', example: 'R1(config-router)# passive-interface g0/0' },

    // 4. Dịch vụ DHCP, NAT & ACL
    { category: 'Dịch vụ DHCP, NAT & ACL', cmd: 'ip helper-address <dhcp_ip>', mode: 'Interface (config-if)#', desc: 'Chuyển tiếp gói xin IP DHCP xuyên VLAN/Router.', example: 'R1(config-subif)# ip helper-address 10.0.99.10' },
    { category: 'Dịch vụ DHCP, NAT & ACL', cmd: 'ip nat inside / ip nat outside', mode: 'Interface (config-if)#', desc: 'Đánh dấu cổng phía LAN nội bộ và cổng quay ra ISP.', example: 'Edge(config-if)# ip nat outside' },
    { category: 'Dịch vụ DHCP, NAT & ACL', cmd: 'ip nat inside source list <acl> interface <out> overload', mode: 'Global (config)#', desc: 'Bật PAT cho toàn mạng LAN dùng chung 1 IP Public.', example: 'Edge(config)# ip nat inside source list 1 interface g0/1 overload' },
    { category: 'Dịch vụ DHCP, NAT & ACL', cmd: 'ip access-list extended <NAME>', mode: 'Global (config)#', desc: 'Tạo Extended Named ACL lọc chi tiết Giao thức/IP/Port.', example: 'R1(config)# ip access-list extended GUEST_FILTER' },
    { category: 'Dịch vụ DHCP, NAT & ACL', cmd: 'ip access-group <NAME> in|out', mode: 'Interface (config-if)#', desc: 'Gắn ACL lên cổng Router theo chiều IN hoặc OUT.', example: 'R1(config-subif)# ip access-group GUEST_FILTER in' },
    { category: 'Dịch vụ DHCP, NAT & ACL', cmd: 'switchport port-security mac-address sticky', mode: 'Interface (config-if)#', desc: 'Khóa MAC thiết bị cắm vào cổng Access chống cắm máy lạ.', example: 'SW1(config-if)# switchport port-security mac-address sticky' },

    // 5. Lệnh kiểm tra (Show & Debug)
    { category: 'Lệnh kiểm tra (Show)', cmd: 'show ip interface brief', mode: 'Privileged (#)', desc: 'Xem nhanh toàn bộ cổng, IP và trạng thái Up/Down.', example: 'R1# show ip interface brief' },
    { category: 'Lệnh kiểm tra (Show)', cmd: 'show running-config', mode: 'Privileged (#)', desc: 'Xem toàn bộ file cấu hình đang chạy trên RAM.', example: 'R1# show running-config' },
    { category: 'Lệnh kiểm tra (Show)', cmd: 'show mac address-table', mode: 'Privileged (#)', desc: 'Xem bảng địa chỉ MAC mà Switch đã học được.', example: 'SW1# show mac address-table' },
    { category: 'Lệnh kiểm tra (Show)', cmd: 'show vlan brief', mode: 'Privileged (#)', desc: 'Xem nhanh danh sách VLAN và cổng thuộc từng VLAN.', example: 'SW1# show vlan brief' },
    { category: 'Lệnh kiểm tra (Show)', cmd: 'show interfaces trunk', mode: 'Privileged (#)', desc: 'Kiểm tra các cổng đang chạy Trunk, Native VLAN và Allowed VLAN.', example: 'SW1# show interfaces trunk' },
    { category: 'Lệnh kiểm tra (Show)', cmd: 'show ip route', mode: 'Privileged (#)', desc: 'Xem bảng định tuyến (C, S, O, S*...).', example: 'R1# show ip route' },
    { category: 'Lệnh kiểm tra (Show)', cmd: 'show ip ospf neighbor', mode: 'Privileged (#)', desc: 'Kiểm tra trạng thái kết bạn OSPF (cần đạt FULL).', example: 'R1# show ip ospf neighbor' },
    { category: 'Lệnh kiểm tra (Show)', cmd: 'show ip nat translations', mode: 'Privileged (#)', desc: 'Xem bảng ánh xạ dịch địa chỉ NAT/PAT đang hoạt động.', example: 'Edge# show ip nat translations' },
    { category: 'Lệnh kiểm tra (Show)', cmd: 'show access-lists', mode: 'Privileged (#)', desc: 'Xem luật ACL và số lượng gói tin khớp (matches).', example: 'R1# show access-lists' },

    // 6. Lệnh mạng Windows & Linux thực chiến
    { category: 'Windows & Linux thực chiến', cmd: 'ipconfig /all (Win) | ip a (Linux)', mode: 'OS Terminal', desc: 'Xem địa chỉ IP, Subnet Mask, Gateway, DNS và MAC.', example: 'C:\\> ipconfig /all' },
    { category: 'Windows & Linux thực chiến', cmd: 'arp -a (Win) | ip neigh (Linux)', mode: 'OS Terminal', desc: 'Xem bảng ánh xạ IP -> MAC đang lưu trong bộ nhớ đệm.', example: 'C:\\> arp -a' },
    { category: 'Windows & Linux thực chiến', cmd: 'tracert <ip> (Win) | traceroute / mtr <ip> (Linux)', mode: 'OS Terminal', desc: 'Dò từng chặng Router gói tin đi qua để tìm điểm nghẽn.', example: '$ mtr 8.8.8.8' },
    { category: 'Windows & Linux thực chiến', cmd: 'ss -tulnp', mode: 'Linux Shell', desc: 'Xem mọi cổng TCP/UDP đang lắng nghe và tiến trình sở hữu.', example: '$ ss -tulnp' },
    { category: 'Windows & Linux thực chiến', cmd: 'dig <domain> / nslookup <domain>', mode: 'OS Terminal', desc: 'Kiểm tra phân giải tên miền DNS trả về IP nào.', example: '$ dig uet.vnu.edu.vn' },
    { category: 'Windows & Linux thực chiến', cmd: 'sudo tcpdump -nn -i eth0 port 80', mode: 'Linux Shell', desc: 'Bắt và phân tích gói tin trực tiếp trên giao diện mạng Linux.', example: '$ sudo tcpdump -nn -i eth0 icmp' }
  ];

  window.NetEng.Glossary = [
    { term: 'Địa chỉ IP (IPv4 / IPv6)', def: 'Địa chỉ logic ở Tầng 3 dùng để định danh thiết bị và dẫn đường gói tin qua nhiều mạng khác nhau. IPv4 dài 32-bit (vd 192.168.1.10); IPv6 dài 128-bit.' },
    { term: 'Địa chỉ MAC', def: 'Địa chỉ vật lý 48-bit (6 cặp Hexa, vd AA:BB:CC:11:22:33) gắn cứng trên card mạng NIC, chỉ có ý nghĩa trong phạm vi một mạng LAN (Tầng 2).' },
    { term: 'Subnet Mask & CIDR', def: 'Mặt nạ mạng cho biết trong 32 bit IPv4, bao nhiêu bit đầu là phần Mạng (Network ID) và bao nhiêu bit sau là phần Máy (Host ID). Ví dụ 255.255.255.0 tương ứng /24.' },
    { term: 'Default Gateway', def: 'Địa chỉ IP của cổng Router (hoặc SVI L3 Switch) đóng vai trò "cửa ngõ ra ngoài". Khi PC gửi tin tới IP khác mạng LAN của mình, nó luôn đẩy về Default Gateway.' },
    { term: 'ARP (Address Resolution Protocol)', def: 'Giao thức giúp máy tính hỏi địa chỉ MAC tương ứng với một địa chỉ IP đang biết trong cùng mạng LAN.' },
    { term: 'VLAN (Virtual LAN)', def: 'Chia một Switch vật lý thành nhiều mạng LAN ảo độc lập ở Tầng 2 để tăng bảo mật, cô lập phòng ban và giảm rác Broadcast.' },
    { term: '802.1Q Trunk', def: 'Đường kết nối giữa các Switch (hoặc Switch-Router) cho phép truyền dữ liệu của nhiều VLAN cùng lúc bằng cách gắn thêm thẻ Tag 4-byte.' },
    { term: 'SVI (Switch Virtual Interface)', def: 'Cổng logic ảo trên Switch (ví dụ interface vlan 10) dùng để đặt IP quản trị từ xa hoặc làm Gateway định tuyến trên Switch Layer 3.' },
    { term: 'STP (Spanning Tree Protocol)', def: 'Giao thức Tầng 2 tự động khóa cổng dự phòng khi có vòng lặp dây nối giữa các Switch, giúp ngăn thảm họa bão Broadcast (Broadcast Storm).' },
    { term: 'EtherChannel (LACP)', def: 'Kỹ thuật bó từ 2 đến 8 sợi cáp mạng song song thành 1 đường truyền logic duy nhất (Port-Channel) để nhân đôi băng thông và dự phòng tức thì.' },
    { term: 'Administrative Distance (AD)', def: 'Chỉ số đo mức độ "đáng tin cậy" của nguồn đường đi trên Router (C=0, Static=1, OSPF=110, RIP=120). AD càng nhỏ càng được ưu tiên.' },
    { term: 'OSPF', def: 'Giao thức định tuyến động trạng thái liên kết (Link-State) dùng thuật toán Dijkstra tìm đường đi ngắn nhất dựa trên băng thông (Cost).' },
    { term: 'HSRP', def: 'Giao thức dự phòng Gateway đầu tiên của Cisco: hai Router dùng chung một địa chỉ IP ảo để tự động thế chỗ nếu một Router bị sập.' },
    { term: 'DHCP & ip helper-address', def: 'Giao thức cấp phát IP tự động (Discover-Offer-Request-Ack). Lệnh ip helper-address giúp Router chuyển tiếp yêu cầu DHCP xuyên VLAN.' },
    { term: 'DNS', def: 'Hệ thống phân giải tên miền (Port 53) dịch tên miền dễ đọc (uet.vnu.edu.vn) sang địa chỉ IP.' },
    { term: 'NAT / PAT (NAT Overload)', def: 'Cơ chế dịch địa chỉ Private nội bộ sang Public IP tại Router biên để đi Internet. PAT dùng kèm số Port để hàng nghìn máy dùng chung 1 Public IP.' },
    { term: 'ACL (Access Control List)', def: 'Danh sách luật lọc gói tin gắn trên cổng Router đọc từ trên xuống dưới, kết thúc bằng dòng ẩn implicit deny any.' },
    { term: 'Port Security', def: 'Tính năng trên Switch giới hạn số lượng hoặc địa chỉ MAC cụ thể được phép cắm vào từng cổng Access.' },
    { term: 'Wildcard Mask', def: 'Mặt nạ ngược dùng trong cấu hình OSPF và ACL của Cisco (Wildcard = 255.255.255.255 - Subnet Mask).' },
    { term: 'CAPWAP & WLC', def: 'Kiến trúc Wi-Fi doanh nghiệp gồm các Lightweight AP kết nối về bộ điều khiển trung tâm WLC qua hầm UDP CAPWAP.' },
    { term: 'VPC (Virtual Private Cloud)', def: 'Mạng ảo riêng biệt trên nền tảng Cloud (AWS/GCP), mô phỏng hoàn toàn cấu trúc Subnet, Route Table, NAT Gateway và Firewall.' },
    { term: 'NetDevOps', def: 'Phương pháp kết hợp kỹ năng Mạng máy tính truyền thống với Lập trình (Python/Ansible/Git/API) để tự động hóa vận hành hạ tầng mạng.' }
  ];
})();
