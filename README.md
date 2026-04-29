# 🎮 Points Clicker Game

Dự án bài test tuyển dụng cho vị trí Intern Software Engineer tại **HAIBAZO**. Đây là một trò chơi tương tác đòi hỏi sự tập trung và tốc độ xử lý của người chơi.

🚀 **Live Demo:** [https://haibazo-test1-six.vercel.app/](https://haibazo-test1-six.vercel.app/)

---

## 📋 Giới thiệu về dự án
Trò chơi được xây dựng nhằm mô phỏng kỹ năng quản lý trạng thái (State Management) và xử lý sự kiện (Event Handling) trong React. Người chơi cần hoàn thành nhiệm vụ nhấp vào các điểm số theo đúng thứ tự tăng dần từ 1 đến N.

### 🕹 Cách chơi:
1. Nhập số lượng điểm (Points) bạn muốn thử thách.
2. Nhấn **Play** để bắt đầu.
3. Nhấp vào các vòng tròn số lần lượt từ **1, 2, 3...** đến hết.
4. Mỗi điểm được nhấp đúng sẽ có hiệu ứng mờ dần trong 3 giây trước khi biến mất.
5. Nếu nhấp sai thứ tự, trò chơi sẽ kết thúc (**Game Over**).

## ✨ Các tính năng nổi bật
- **Real-time Timer:** Đồng hồ tính thời gian chính xác đến 0.1 giây.
- **Dynamic Node Generation:** Các điểm được sinh ra ngẫu nhiên trên màn hình mà không bị chồng chéo quá nhiều.
- **Visual Feedback:** 
  - Màu cam và hiệu ứng đếm ngược khi điểm đang biến mất (fading).
  - Thông báo trạng thái chiến thắng hoặc thất bại rõ rệt.
- **Auto Play Mode:** Chế độ tự động chơi giúp kiểm tra tính logic của trò chơi.

## 🛠 Công nghệ sử dụng
- **ReactJS** (Hooks: `useState`, `useEffect`, `useRef`, `useCallback`, `memo`)
- **Vite**: Tối ưu tốc độ build và hot reload.
- **CSS-in-JS**: Quản lý giao diện linh hoạt, responsive.

## 🚀 Cài đặt môi trường phát triển

1. **Clone repository**:
   ```bash
   git clone https://github.com/vanhoa1412/HAIBAZO-Test1.git
   cd HAIBAZO-Test1
   ```

2. **Cài đặt dependencies**:
   ```bash
   npm install
   ```

3. **Chạy project**:
   ```bash
   npm run dev
   ```

---
Dự án được hoàn thành bởi **Văn Hòa** - Ứng viên Intern SE.
