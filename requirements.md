# GitHub Tracker Application - Product Requirements Document (PRD)

## 1. Project Overview
Ứng dụng **GitHub Tracker** là một công cụ quản lý dự án nội bộ đa nền tảng (Desktop App xây dựng bằng **Electron.js**) hỗ trợ các kỹ sư phần mềm theo dõi, phân tích Pull Request, và tự động hóa quy trình cập nhật/tạo mới tài liệu đặc tả (Documentation Specification) cho repository bằng trí tuệ nhân tạo (AI Agents).

Ứng dụng hướng tới trải nghiệm người dùng (UX) hiện đại, tập trung vào giao diện Dark Mode thanh lịch kế thừa phong cách **macOS Glassmorphism UI**.

## 2. Core Features & Capabilities

### 2.1. Initial Application Setup
- **Mục tiêu:** Kiểm tra cấu trúc ban đầu của người dùng khi mới khởi chạy ứng dụng lần đầu.
- **Tính năng:**
  - Lựa chọn **AI Agent Engine** chính để xử lý: Trình khởi tạo mặc định là **Claude** (được khuyến nghị) hoặc có thể chọn **Codex**.
  - Hiển thị Setup Modal cưỡng chế (forced modal) nếu ứng dụng phát hiện người dùng chưa thiết lập hệ thống. 
  - Lưu và thay đổi cấu hình gốc (Global Settings) bất cứ lúc nào qua nút "Settings" ở Sidebar Dashboard.

### 2.2. Repository Dashboard (Quản lý dự án)
- **Mục tiêu:** Cung cấp nơi tập trung hiển thị các Repositories đang được theo dõi dưới dạng các thẻ (Cards) trực quan.
- **Tính năng:**
  - **Add Repository to Watchlist:** Khả năng kết nối API GitHub để list ra các kho lưu trữ từ Organization và cấp quyền theo dõi thông qua "Add Repo Modal".
  - **Repository Cards:** Thể hiện trực tiếp tên Repo (VD: `frontend-core`), mô tả dự án ngắn gọn, công nghệ cốt lõi dưới dạng Tag/Badge và trạng thái cập nhật mới nhất (VD: *Updated 2h ago*).
  - Tích hợp các nút thao tác nhanh: **Analyze PR** (Chính), **Edit** và **Remove**.

### 2.3. Repository Settings (Chỉnh sửa/Xóa cấu hình)
Quản trị chi tiết từng repo độc lập từ Dashboard thông qua nút "Edit" hoặc "Remove".
- **Tính năng Edit Repository:**
  - Cấu hình chỉ định **Documentation Repository (Target)** – đây là dự án kho trung tâm dùng để lưu trữ toàn bộ file tài liệu và spec sinh ra cho repo đang được theo dõi.
  - Cấu hình tùy chọn thiết lập **Notification Channel** riêng biệt: Bật/tắt thông báo qua qua **MCP (Local Context)**, đẩy dữ liệu qua **Slack Proxy Integration** hoặc vô hiệu hóa.
- **Tính năng Remove Repository:**
  - Một Custom Warning Modal với cảnh báo nguy hiểm bằng hình ảnh trực quan sinh động đảm bảo việc ngăn ngừa ấn click nhầm. Nhấn mạnh rằng hành động tháo Watchlist trong UI không bao giờ xóa dữ liệu gốc của GitHub.

### 2.4. Phân tích thông minh với AI (PR Document Synthesizer)
- **Mục tiêu:** Thông qua việc cung cấp PR Link và nguồn tài liệu Specs, AI sẽ tổng hợp, đối chiếu và review lại tính năng.
- **Tính năng Document Input (Đa nguồn):**
  - Cung cấp giao diện tích hợp **Multiple Document Sources**. Người dùng có thể đính kèm song song và quản lý dạng Tab thông qua Nút Thả xuống:
    - **Confluence Link / URL:** Đường dẫn trực tiếp đến specs.
    - **Markdown Text:** Paste đoạn text Business/Acceptance Criteria trực tiếp.
  - Cho phép đính kèm nhiều document cùng lúc để cung cấp ngữ cảnh đầy đủ vào form AI nhận dạng.
- **Quy trình Tổng hợp & Phân tích (Generation Process):**
  - Trạng thái phân tích thể hiện minh hoạ Loader sống động, mang lại cảm giác ứng dụng đang suy luận dữ liệu.
  - Sau khi gen hoàn thiện, dữ liệu trả về và phân bổ vô **Segmented Controls** (Tabs phong cách MacOS) với 4 module đánh giá sâu gốc rễ:
    1. **Overview (Tổng quan):** Giao diện đọc nhanh mục tiêu cốt lõi và ID Requirement của PR.
    2. **Tasks Status (Trạng thái Nhiệm vụ):** Checklist Tracker trực quan báo cáo phần trăm % hoàn thành, bốc tách các line code thiếu sót bằng tick màu (Vàng/ Xanh) sinh động.
    3. **Business Review (Đánh giá Đặc tả):** Cover 100% Use Cases, rà soát Edge Cases bị thiếu hụt/lỗi, và phân tích Security Rating của Logic Code.
    4. **Technical (Thay đổi Kỹ thuật):** Danh sách trực tiếp File Modification, và kiểm định Dependencies mới nhất.
  - Nút tuỳ chọn copy kết quả AI vào bộ nhớ đệm hoặc clipboard (Copy to Clipboard) để báo cáo.

## 3. Technical Requirements & User Interface (UI) Specs
- **Ngôn ngữ thiết kế (Design Language):**
  - Khung màu chủ đạo ban đêm (Dark Mode): `Background #0d1117`, `Border #30363d`.
  - Hiệu ứng **Mờ thuỷ tinh - Glassmorphism UI** (`backdrop-filter: blur(16px)`).
  - Phím bấm, Toggle Tabs, Layout dùng đường cong (Bo góc mềm `radius-md: 12px`, `radius-sm: 8px`).
- **Ứng dụng công nghệ:** 
  - Vanilla HTML5 / CSS3 / JavaScript cho Prototype UI front-end nhẹ, tối ưu hoá tối đa sức mạnh tốc độ phản hồi DOM (Document Object Model).
  - Khung kết nối hệ điều hành qua **Electron.js** (Backend/IPC).
  - Quản lý phiên bản Git, call Rest API/ GraphQL của hệ thống của GitHub (thông qua Token/Auth OAuth2.0).
