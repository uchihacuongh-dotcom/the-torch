# The Torch – Phòng Game của CLB

Game nhiều người chơi cho CLB, thiết kế theo các ban: Leader, Vận hành, Tài chính, Design, Content.

**Chơi thử:** https://uchihacuongh-dotcom.github.io/the-torch/

- Mèo Nổ (Leader), Poker Texas Hold'em (Tài chính), Vẽ & Đoán (Design), Nối Từ (Content), Cờ Caro (Vận hành), Ma Sói (cả CLB)
- Nhân vật 3D dựng bằng three.js, sảnh là một thị trấn đi bộ được

## Lưu ý về chơi chung

Trang này là web tĩnh trên GitHub Pages, không có server. Phần "phòng chung" dùng `shim.js` (BroadcastChannel), nên **chỉ các tab trong cùng một trình duyệt, cùng một máy** thấy nhau. Người ở máy khác vào link sẽ chơi một mình.

Bản chơi chung qua mạng chạy trên claude.ai (cần capability `room`). Muốn chơi chung qua internet ngoài claude.ai thì cần thêm một server WebSocket thay cho `shim.js`.

## Chạy trên máy

Mở `index.html` bằng một web server tĩnh bất kỳ, ví dụ `npx serve`. Cần internet để tải three.js và phông chữ.
