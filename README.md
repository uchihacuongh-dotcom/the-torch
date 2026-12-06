# The Torch – Phòng Game của CLB

Game nhiều người chơi cho CLB, thiết kế theo các ban: Leader, Vận hành, Tài chính, Design, Content.

**Chơi thử:** https://uchihacuongh-dotcom.github.io/the-torch/

- Mèo Nổ (Leader), Poker Texas Hold'em (Tài chính), Vẽ & Đoán (Design), Nối Từ (Content), Cờ Caro (Vận hành), Ma Sói (cả CLB)
- Nhân vật 3D dựng bằng three.js, sảnh là một thị trấn đi bộ được

## Chơi chung qua internet

Trang là web tĩnh, nên cần một server relay nhỏ (thư mục `server/`, khoảng 200 KB, một thư viện `ws`) để chuyển tin giữa các máy.

1. Đưa `server/` lên Render (miễn phí): New → Blueprint → chọn repo này (đã có `render.yaml`).
2. Chép địa chỉ dịch vụ, đổi `https://` thành `wss://`, rồi dán vào `config.js`:
   `window.TORCH_WS = 'wss://ten-dich-vu.onrender.com';`
3. Commit. Ai mở link GitHub Pages cũng thấy nhau và chơi chung.

Chưa cấu hình server thì chỉ các tab cùng trình duyệt thấy nhau. Thử nhanh bằng `?ws=wss://...` trên URL, tách phòng bằng `&room=ten-phong`.

Gói miễn phí của Render ngủ sau khoảng 15 phút không ai dùng, lần mở đầu có thể chậm 30–60 giây.

## Chạy trên máy

Server: `cd server && npm install && node server.js` (cổng 8080, đổi bằng biến `PORT`).
Trang: mở `index.html` bằng một web server tĩnh bất kỳ, ví dụ `npx serve`. Cần internet để tải three.js và phông chữ.
Biến `ORIGINS` (cách nhau bằng dấu phẩy) giới hạn trang nào được kết nối vào server.
