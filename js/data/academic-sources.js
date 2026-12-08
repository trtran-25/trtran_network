(function () {
  'use strict';
  window.NetEng = window.NetEng || {};

  window.NetEng.AcademicCatalog = {
    intro: 'Toàn bộ lý thuyết cốt lõi trong ứng dụng này được đối chiếu và trích dẫn trực tiếp từ các giáo trình Đại học Mở (Open Textbooks), bài giảng miễn phí của Giáo sư đại học và chuẩn kỹ thuật gốc IETF RFC / IEEE 802. Phần tự viết chỉ đóng vai trò "cầu nối" giải thích dễ hiểu, trực quan hóa sơ đồ và gắn vào thực hành Cisco Packet Tracer cho sinh viên UET-VNU CN8.',
    sources: [
      {
        id: 'kurose-ross',
        title: 'Computer Networking: A Top-Down Approach (Companion Site & Wireshark Labs)',
        author: 'GS. Jim Kurose (UMass Amherst) & GS. Keith Ross (NYU)',
        license: 'Miễn phí toàn bộ Video Lectures & Wireshark Labs',
        url: 'https://gaia.cs.umass.edu/kurose_ross/',
        uetNote: 'Giáo trình chuẩn mà môn UET.CN2042 (Mạng máy tính) tại ĐH Công nghệ – ĐHQGHN dùng làm khung tham chiếu chính. Các bài lab Wireshark giúp soi từng bit gói tin HTTP, DNS, TCP, IP, 802.11.',
        usedIn: ['Phase 1 (Bài 1.1)', 'Phase 3 (Bài 3.2, 3.3, 3.4)', 'Phase 4 (Bài 4.2)']
      },
      {
        id: 'systems-approach',
        title: 'Computer Networks: A Systems Approach (Open Textbook)',
        author: 'Larry L. Peterson & Bruce S. Davie',
        license: 'CC BY 4.0 (Mã nguồn mở trên GitHub & Web)',
        url: 'https://book.systemsapproach.org/',
        uetNote: 'Giáo trình kinh điển dạy kiến trúc hệ thống mạng từ nguyên lý thiết kế tầng liên kết (Direct Links), Internetworking, Định tuyến, Giao vận tới Bảo mật.',
        usedIn: ['Phase 1 (Bài 1.1, 1.2)', 'Phase 2 (Bài 2.1, 2.4)', 'Phase 3 (Bài 3.1)', 'Phase 4 (Bài 4.2)']
      },
      {
        id: 'intronetworks',
        title: 'An Introduction to Computer Networks (Open Textbook)',
        author: 'GS. Peter L. Dordal — Loyola University Chicago',
        license: 'Creative Commons Open Textbook (HTML & PDF miễn phí)',
        url: 'https://intronetworks.cs.luc.edu/current2/html/',
        uetNote: 'Cuốn sách có phần giải thích cực kỳ chi tiết và trực quan về Ethernet, Switching, Spanning Tree, VLAN 802.1Q, IPv4/Subnetting, OSPF/BGP và TCP.',
        usedIn: ['Phase 1 (Bài 1.3, 1.4)', 'Phase 2 (Bài 2.1–2.4)', 'Phase 3 (Bài 3.1–3.3)', 'Phase 4 (Bài 4.1)']
      },
      {
        id: 'cnp3',
        title: 'Computer Networking: Principles, Protocols and Practice (CNP3)',
        author: 'GS. Olivier Bonaventure — UCLouvain (Bỉ)',
        license: 'CC BY-SA 3.0 (Open Book)',
        url: 'https://www.computer-networking.info/',
        uetNote: 'Mạnh về mô hình dịch vụ tầng, cơ chế truyền tin tin cậy, định tuyến và cấu trúc khung/gói tin chuẩn xác.',
        usedIn: ['Phase 1 (Bài 1.2)', 'Phase 3 (Bài 3.2, 3.3)']
      },
      {
        id: 'beej',
        title: "Beej's Guide to Network Programming & Network Concepts",
        author: 'Brian "Beej" Hall',
        license: 'CC0 Public Domain (Miễn phí hoàn toàn)',
        url: 'https://beej.us/guide/bgnet/',
        uetNote: 'Tài liệu gối đầu giường cho sinh viên CN8 học môn Nguyên lý Hệ điều hành (UET.IS2100) và Lập trình hệ thống (UET.CE2020) để hiểu POSIX Sockets từ code xuống gói tin.',
        usedIn: ['Phase 4 (Bài 4.3)']
      },
      {
        id: 'ietf-rfc',
        title: 'IETF Official RFC Repository & IEEE 802 LAN/MAN Standards',
        author: 'Internet Engineering Task Force (IETF) & IEEE 802 Committee',
        license: 'Tài liệu chuẩn mở toàn cầu',
        url: 'https://www.rfc-editor.org/',
        uetNote: 'Chuẩn gốc định nghĩa toàn bộ Internet: RFC 791 (IPv4), RFC 826 (ARP), RFC 1918 (Private IP), RFC 2131 (DHCP), RFC 2328 (OSPFv2), RFC 3022 (NAT/PAT), RFC 8200 (IPv6), RFC 9293 (TCP).',
        usedIn: ['Tất cả 16 bài lý thuyết']
      },
      {
        id: 'netacad',
        title: 'Cisco Networking Academy — Skills For All (Free Networking Track)',
        author: 'Cisco Networking Academy',
        license: 'Khóa học & Phần mềm Packet Tracer miễn phí',
        url: 'https://www.netacad.com/catalogs/learn/networking',
        uetNote: 'Nguồn chính chủ để tải Cisco Packet Tracer 8.2+ và học các bài thực hành cấu hình Switch/Router Cisco IOS.',
        usedIn: ['Toàn bộ 13 bài Lab Packet Tracer']
      },
      {
        id: 'jeremys-it-lab',
        title: "Jeremy's IT Lab — Complete Free CCNA 200-301 Video Course & Labs",
        author: 'Jeremy McDowell',
        license: 'Miễn phí 100% trên YouTube & Web (kèm Anki flashcards)',
        url: 'https://www.jeremysitlab.com/',
        uetNote: 'Bộ bài giảng ôn thi chứng chỉ quốc tế Cisco CCNA 200-301 được cộng đồng kỹ sư mạng toàn cầu đánh giá hay nhất để luyện đề sau khi học xong App này.',
        usedIn: ['Phase 2–4 & Luyện thi CCNA (Bài 4.4)']
      }
    ]
  };
})();
