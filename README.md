# The Torch – Phòng Game của CLB

Game nhiều người chơi cho CLB, thiết kế theo các ban: Leader, Vận hành, Tài chính, Design, Content.

**Chơi thử:** https://uchihacuongh-dotcom.github.io/the-torch/

- Mèo Nổ (Leader), Poker Texas Hold'em (Tài chính), Vẽ & Đoán (Design), Nối Từ (Content), Cờ Caro (Vận hành), Ma Sói (cả CLB)
- Nhân vật 3D dựng bằng three.js, sảnh là một thị trấn đi bộ được

## Chơi chung qua internet

Trang là web tĩnh, nên cần một server relay nhỏ (thư mục , chỉ ~200 KB, một thư viện ) để chuyển tin giữa các máy.

1. Đưa  lên Render (free): New → Blueprint → chọn repo này (đã có ).
2. Chép địa chỉ dịch vụ, đổi  thành , dán vào : 3. Commit. Ai mở link GitHub Pages cũng thấy nhau và chơi chung.

Chưa cấu hình server thì chỉ các tab cùng trình duyệt thấy nhau. Có thể thử nhanh bằng  trên URL, và tách phòng bằng .

Gói miễn phí của Render sẽ ngủ sau ~15 phút không ai dùng, lần mở đầu có thể chậm 30–60 giây.

## Chạy trên máy

Mở `index.html` bằng một web server tĩnh bất kỳ, ví dụ `npx serve`. Cần internet để tải three.js và phông chữ.
