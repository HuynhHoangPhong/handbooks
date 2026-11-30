# Lab Booking Handbook

## Tích hợp vào project Handbooks

Phần này dành cho AI lập trình. Nội dung hiển thị bắt đầu từ mục **Giới thiệu**.

- Làm việc trong `C:\code\CNPM\V2\Handbooks`. Tích hợp vào ứng dụng React + TypeScript + Vite đang có. Lab Booking nằm ở `src/handbooks/lab-booking/` và mở qua `#/lab-booking/gioi-thieu`. Giữ hành vi hiện có của Nearby Stories và bản build chung.
- Dùng file này làm nội dung gốc. Mỗi mục **Hình 01–42** có ID, nguồn ảnh, đích đóng gói, chú thích và phần **Nội dung bên phải**. Dùng ID làm khóa nội dung hoặc tuyến con. Trên desktop hiển thị hình bên trái và phần thuyết minh bên phải. Trên điện thoại xếp hình trước và thuyết minh sau. Giữ tiếng Việt có dấu, bảng use case dưới dạng bảng HTML và hỗ trợ phóng to ảnh.
- Đưa liên kết [GitHub](https://github.com/n1giahuy/lab-booking) lên thanh đầu trang của Lab Booking Handbook và giữ mục **Mã nguồn** để dẫn tới từng tệp. Đây là repo của hệ thống nghiệp vụ. Handbook dùng chung website với Nearby Stories và bản thân handbook chạy tĩnh.
- Giữ file Markdown này cạnh thư mục `lab-booking-handbook-images/` để xem ảnh trực tiếp. Khi tích hợp vào Vite, chép hai thư mục con `diagrams/` và `screenshots/` vào `public/lab-booking/` theo đường dẫn đích ghi dưới mỗi hình. Tạo URL web từ `import.meta.env.BASE_URL` và phần đường dẫn sau `public/`, ví dụ `lab-booking/diagrams/use-case-overview.png`.
- Mục lục nên có Giới thiệu, Yêu cầu, UC1–UC6, Phân tích, Thiết kế, Giao diện và Mã nguồn. Khi đọc một UC, nhóm các hình use case, hoạt động, tuần tự hoặc cộng tác của UC đó. Các hình chung và hình giao diện vẫn có mục riêng để tra cứu.
- Sau khi tích hợp, kiểm tra build, tìm kiếm, mở trực tiếp một mục, phóng to, đường dẫn ảnh trên desktop/mobile và việc chuyển qua lại với Nearby Stories.

## Giới thiệu

Lab Booking hỗ trợ đặt lịch mượn **thiết bị** của phòng thực hành. Sinh viên và giảng viên xem danh mục, tra khung giờ còn thiết bị, gửi yêu cầu và theo dõi kết quả. Cán bộ phòng thực hành xét duyệt, gán thiết bị theo mã tài sản, bàn giao, tiếp nhận thiết bị trả và lập lịch bảo trì. Quản trị viên quản lý tài khoản và vai trò.

Một lượt mượn bắt đầu từ **loại thiết bị, số lượng và khoảng thời gian**. Chẳng hạn, người mượn yêu cầu hai đồng hồ vạn năng trong một buổi thực hành. Khi cán bộ duyệt, hệ thống mới giữ lịch cho hai máy cụ thể. Nếu một máy hỏng trước giờ nhận, cán bộ có thể thay bằng máy cùng loại còn khả dụng. Khi trả, cán bộ đối chiếu lại đúng các mã đã bàn giao và ghi nhận từng máy đã trả, hư hỏng hay còn thiếu.

## Yêu cầu và quy tắc nghiệp vụ

Hai khoảng thời gian nửa mở tiếp giáp, chẳng hạn 08:00–09:00 và 09:00–10:00, không chồng lấn. Khi kiểm tra khả dụng, hệ thống xét cả tình trạng vật lý, lượt mượn đã giữ chỗ và lịch bảo trì. Một thiết bị hoạt động vẫn có thể không khả dụng trong giờ người dùng chọn.

Cấu hình ở phiên bản mã nguồn dẫn bên dưới đặt thời lượng mượn tối đa 4 giờ, thời gian gửi trước ít nhất 24 giờ và thời hạn chờ nhận sau giờ bắt đầu 30 phút. Đây là giá trị cấu hình của phiên bản tham chiếu.

## Sáu use case trọng tâm

Các bảng sau mô tả **đặc tả PRD**. Ghi chú cạnh bảng đối chiếu những chỗ cần đọc cùng mã nguồn.

### Đặc tả UC1 — Tạo yêu cầu mượn

| Mục | Nội dung đặc tả |
| --- | --- |
| Mã use case | UC1 |
| Tên use case | Tạo yêu cầu mượn (`Create Borrow Request`) |
| Tác nhân | Người mượn (sinh viên, giảng viên) |
| Mức độ hoàn thiện | `Focused` |
| Tóm tắt | Người mượn gửi yêu cầu theo loại thiết bị, số lượng và khoảng thời gian. Hệ thống kiểm tra và tạo yêu cầu chờ duyệt. |
| Bước 1 · Tác nhân | Thực hiện `Authenticate User`. |
| Bước 2 · Tác nhân | Người mượn chọn tạo yêu cầu mượn. |
| Bước 3 · Tác nhân | Người mượn nhập khoảng thời gian, mục đích, các loại thiết bị và số lượng. |
| Bước 4 · Hệ thống | Hệ thống thực hiện `Validate Borrowing Rules`. E1 |
| Bước 5 · Hệ thống | Hệ thống thực hiện `Check Equipment Availability` cho từng loại thiết bị. A1 |
| Bước 6 · Hệ thống | Hệ thống tạo yêu cầu ở trạng thái `Pending`. |
| Bước 7 · Hệ thống | Hệ thống hiển thị yêu cầu trong danh sách của người mượn. Use case kết thúc. |
| Luồng thay thế | A1. Nếu có loại thiết bị không đủ số lượng, hệ thống thực hiện `Suggest Alternative Time Slots` và hiển thị các khung giờ còn đủ thiết bị. Người mượn chọn một khung giờ gợi ý thì quay lại bước 4. Không chọn thì use case kết thúc và không có yêu cầu nào được tạo. |
| Luồng ngoại lệ | E1. Nếu vi phạm quy tắc mượn, hệ thống hiển thị quy tắc bị vi phạm. Quay lại bước 3. |
| Điểm mở rộng | Availability conflict (thuộc Check Equipment Availability) — tại bước 5, nếu không đủ thiết bị (`hasConflict = true`), thực hiện Suggest Alternative Time Slots. |
| Sự kiện kích hoạt | Người mượn cần thiết bị cho một buổi thực hành. |
| Giả định | Danh mục và lịch thiết bị đã được cập nhật. |
| Tiền điều kiện | Người mượn có tài khoản với vai trò Student hoặc Lecturer. |
| Hậu điều kiện | Yêu cầu mới ở trạng thái `Pending`, chưa được gán thiết bị cụ thể. |
| Quy tắc nghiệp vụ | 1.1, 1.2, 1.3, 1.4, 1.5 |
| Tác giả đặc tả (theo PRD) | Trương Huy Bảo |
| Ngày ghi trong PRD | 18/10/2026 |
| Sơ đồ hoạt động | Hình 8 |

**Ghi chú đối chiếu.** Mã nguồn ghim bên dưới kiểm tra khả dụng trước khi lưu Pending. Gợi ý giờ khác là nội dung thiết kế của PRD. Chỉ ghi nhận gợi ý là tính năng của bản chạy sau khi xác minh luồng đó.

### Đặc tả UC2 — Gia hạn yêu cầu mượn

| Mục | Nội dung đặc tả |
| --- | --- |
| Mã use case | UC2 |
| Tên use case | Gia hạn yêu cầu mượn (`Extend Borrow Request`) |
| Tác nhân | Người mượn (sinh viên, giảng viên) |
| Mức độ hoàn thiện | `Focused` |
| Tóm tắt | Người mượn kéo dài giờ kết thúc của yêu cầu đã duyệt hoặc đang sử dụng, nếu phần thời gian kéo dài không chồng lấn lịch khác. |
| Bước 1 · Tác nhân | Thực hiện `Authenticate User`. |
| Bước 2 · Tác nhân | Người mượn mở một yêu cầu ở trạng thái `Approved` hoặc `InUse` và chọn gia hạn. |
| Bước 3 · Tác nhân | Người mượn nhập giờ kết thúc mới. |
| Bước 4 · Hệ thống | Hệ thống thực hiện `Validate Borrowing Rules` với giờ kết thúc mới. E1 |
| Bước 5 · Hệ thống | Hệ thống thực hiện `Check Equipment Availability` cho các thiết bị đã gán trong phần thời gian kéo dài. E2 |
| Bước 6 · Hệ thống | Hệ thống cập nhật giờ kết thúc của yêu cầu. |
| Bước 7 · Hệ thống | Hệ thống hiển thị yêu cầu với giờ kết thúc mới. Use case kết thúc. |
| Luồng thay thế | Không có. |
| Luồng ngoại lệ | E1. Nếu giờ kết thúc mới không hợp lệ (không sau giờ cũ hoặc vượt thời lượng tối đa), hệ thống hiển thị lý do. Quay lại bước 3. |
| Luồng ngoại lệ | E2. Nếu có thiết bị đã được đặt hoặc bảo trì trong phần thời gian kéo dài, hệ thống từ chối gia hạn và giữ nguyên giờ kết thúc cũ. Use case kết thúc. |
| Điểm mở rộng | Không có. Khi gia hạn bị xung đột, hệ thống không gợi ý khung giờ khác. |
| Sự kiện kích hoạt | Người mượn cần dùng thiết bị lâu hơn dự kiến. |
| Giả định | Không có. |
| Tiền điều kiện | Yêu cầu thuộc về người mượn và đang ở trạng thái `Approved` hoặc `InUse`. |
| Hậu điều kiện | Giờ kết thúc được cập nhật, hoặc giữ nguyên nếu bị từ chối. |
| Quy tắc nghiệp vụ | 1.1, 1.2, 1.4, 1.8 |
| Tác giả đặc tả (theo PRD) | Trương Huy Bảo |
| Ngày ghi trong PRD | 18/10/2026 |
| Sơ đồ hoạt động | Hình 9 |

**Ghi chú đối chiếu.** Mã nguồn kiểm tra quyền sở hữu, tổng thời lượng và thời hạn của từng trạng thái. Gia hạn kiểm tra chính các tài sản đã gán.

### Đặc tả UC3 — Xét duyệt yêu cầu mượn

| Mục | Nội dung đặc tả |
| --- | --- |
| Mã use case | UC3 |
| Tên use case | Xét duyệt yêu cầu mượn (`Review Borrow Request`) |
| Tác nhân | Cán bộ phòng thực hành |
| Mức độ hoàn thiện | `Focused` |
| Tóm tắt | Cán bộ xem yêu cầu đang chờ, duyệt và gán thiết bị cụ thể, hoặc từ chối kèm lý do. |
| Bước 1 · Tác nhân | Thực hiện `Authenticate User`. |
| Bước 2 · Tác nhân | Cán bộ mở danh sách yêu cầu chờ duyệt và chọn một yêu cầu. |
| Bước 3 · Hệ thống | Hệ thống hiển thị chi tiết yêu cầu. |
| Bước 4 · Hệ thống | Hệ thống thực hiện `Check Equipment Availability` để kiểm tra lại lịch tại thời điểm duyệt. E1 |
| Bước 5 · Hệ thống | Hệ thống thực hiện `Assign Specific Devices`, đề xuất thiết bị cụ thể cho từng loại. |
| Bước 6 · Tác nhân | Cán bộ xem đề xuất, có thể đổi sang thiết bị khác cùng loại, rồi chọn duyệt. A1 |
| Bước 7 · Hệ thống | Hệ thống gán thiết bị, chuyển yêu cầu sang `Approved` và thông báo cho người mượn. Use case kết thúc. |
| Luồng thay thế | A1. Cán bộ chọn từ chối và nhập lý do. Hệ thống chuyển yêu cầu sang `Rejected` và thông báo cho người mượn. Use case kết thúc. |
| Luồng ngoại lệ | E1. Nếu không còn đủ thiết bị do lịch đã thay đổi, hệ thống cảnh báo và cán bộ chỉ có thể từ chối. Chuyển sang A1. |
| Điểm mở rộng | Không có. |
| Sự kiện kích hoạt | Có yêu cầu mới ở trạng thái `Pending`. |
| Giả định | Cán bộ nắm tình trạng thực tế của thiết bị. |
| Tiền điều kiện | Tác nhân có vai trò Lab Staff. Yêu cầu ở trạng thái `Pending`. |
| Hậu điều kiện | Yêu cầu ở trạng thái `Approved` với thiết bị cụ thể đã gán, hoặc `Rejected` kèm lý do. |
| Quy tắc nghiệp vụ | 1.2, 1.3, 1.6, 1.14 |
| Tác giả đặc tả (theo PRD) | Nguyễn Lâm Gia Huy |
| Ngày ghi trong PRD | 18/10/2026 |
| Sơ đồ hoạt động | Hình 10 |

**Ghi chú đối chiếu.** Nếu lần xác nhận duyệt thất bại do lựa chọn mất khả dụng, yêu cầu vẫn Pending. Từ chối là thao tác riêng có lý do.

### Đặc tả UC4 — Bàn giao thiết bị

| Mục | Nội dung đặc tả |
| --- | --- |
| Mã use case | UC4 |
| Tên use case | Bàn giao thiết bị (`Hand Over Devices`) |
| Tác nhân | Cán bộ phòng thực hành |
| Mức độ hoàn thiện | `Focused` |
| Tóm tắt | Cán bộ giao thiết bị theo yêu cầu đã duyệt, đổi máy nếu máy đã gán đang hỏng, và lập phiếu bàn giao. |
| Bước 1 · Tác nhân | Thực hiện `Authenticate User`. |
| Bước 2 · Tác nhân | Cán bộ chọn một yêu cầu `Approved` đã đến giờ nhận. |
| Bước 3 · Hệ thống | Hệ thống hiển thị các thiết bị đã gán kèm tình trạng. |
| Bước 4 · Tác nhân | Cán bộ kiểm tra từng thiết bị và xác nhận tình trạng. A1 |
| Bước 5 · Hệ thống | Hệ thống lập phiếu bàn giao (`HandoverRecord`), ghi từng mã tài sản và tình trạng lúc giao. |
| Bước 6 · Hệ thống | Hệ thống chuyển yêu cầu sang `InUse`. Use case kết thúc. |
| Luồng thay thế | A1. Nếu có thiết bị đã gán đang `Broken`, hệ thống thực hiện `Reassign Device` để thay bằng thiết bị cùng loại còn phục vụ được. Quay lại bước 4. E1 |
| Luồng ngoại lệ | E1. Nếu không còn thiết bị thay thế, hệ thống chuyển yêu cầu sang `NeedsAttention` và báo cho cán bộ. Use case kết thúc. |
| Điểm mở rộng | Assigned Device `Broken` — tại bước 4, nếu thiết bị đã gán có trạng thái `Broken`, thực hiện Reassign Device. |
| Sự kiện kích hoạt | Người mượn đến phòng thực hành nhận thiết bị. |
| Giả định | Người mượn xuất trình được thông tin yêu cầu. |
| Tiền điều kiện | Tác nhân có vai trò Lab Staff. Yêu cầu ở trạng thái `Approved`. |
| Hậu điều kiện | Phiếu bàn giao được lưu và yêu cầu ở trạng thái `InUse`, hoặc yêu cầu ở trạng thái `NeedsAttention`. |
| Quy tắc nghiệp vụ | 1.3, 1.10, 1.14 |
| Tác giả đặc tả (theo PRD) | Đỗ Ngọc Thành Nhân |
| Ngày ghi trong PRD | 18/10/2026 |
| Sơ đồ hoạt động | Hình 11 |

**Ghi chú đối chiếu.** Phiếu bàn giao ghi mã của tài sản thực tế được giao sau khi đổi máy.

### Đặc tả UC5 — Tiếp nhận thiết bị trả

| Mục | Nội dung đặc tả |
| --- | --- |
| Mã use case | UC5 |
| Tên use case | Tiếp nhận thiết bị trả (`Receive Returned Devices`) |
| Tác nhân | Cán bộ phòng thực hành |
| Mức độ hoàn thiện | `Focused` |
| Tóm tắt | Cán bộ nhận lại thiết bị, đối chiếu từng mã tài sản, ghi nhận thiếu hoặc hư hỏng và lập biên bản trả. |
| Bước 1 · Tác nhân | Thực hiện `Authenticate User`. |
| Bước 2 · Tác nhân | Cán bộ chọn yêu cầu `InUse` hoặc `Overdue` mà người mượn đến trả. |
| Bước 3 · Hệ thống | Hệ thống liệt kê các thiết bị theo phiếu bàn giao. |
| Bước 4 · Tác nhân | Cán bộ đối chiếu từng mã tài sản và đánh dấu Tốt, Hư hỏng hoặc Thiếu. A1, A2 |
| Bước 5 · Hệ thống | Hệ thống lập biên bản trả (`ReturnRecord`). |
| Bước 6 · Hệ thống | Hệ thống chuyển yêu cầu sang `Returned`. Use case kết thúc. |
| Luồng thay thế | A1. Nếu có thiết bị hư hỏng, hệ thống thực hiện `Record Damage` — lưu ghi chú và chuyển thiết bị sang `Broken`. Tiếp tục bước 5. |
| Luồng thay thế | A2. Nếu có thiết bị thiếu, hệ thống thực hiện `Record Missing Device`. Sau bước 5, yêu cầu chuyển sang `PartiallyReturned` thay vì `Returned`. Use case kết thúc. |
| Luồng ngoại lệ | Không có. |
| Điểm mở rộng | Device Damaged — tại bước 4, nếu có thiết bị được đánh dấu Hư hỏng, thực hiện Record Damage. |
| Điểm mở rộng | Device Missing — tại bước 4, nếu có thiết bị được đánh dấu Thiếu, thực hiện Record Missing Device. |
| Sự kiện kích hoạt | Người mượn mang thiết bị đến trả. |
| Giả định | Không có. |
| Tiền điều kiện | Tác nhân có vai trò Lab Staff. Yêu cầu ở trạng thái `InUse` hoặc `Overdue`. |
| Hậu điều kiện | Biên bản trả được lưu. Yêu cầu ở trạng thái `Returned` hoặc `PartiallyReturned`. Thiết bị hư hỏng ở trạng thái `Broken`. |
| Quy tắc nghiệp vụ | 1.11, 1.12, 1.14 |
| Tác giả đặc tả (theo PRD) | Đỗ Ngọc Thành Nhân |
| Ngày ghi trong PRD | 18/10/2026 |
| Sơ đồ hoạt động | Hình 12 |

**Ghi chú đối chiếu.** Bảng mô tả lần nhận trả đầu. PartiallyReturnedState cho phép tiếp nhận bổ sung các thiết bị còn thiếu.

### Đặc tả UC6 — Lập lịch bảo trì

| Mục | Nội dung đặc tả |
| --- | --- |
| Mã use case | UC6 |
| Tên use case | Lập lịch bảo trì (`Schedule Maintenance`) |
| Tác nhân | Cán bộ phòng thực hành |
| Mức độ hoàn thiện | `Focused` |
| Tóm tắt | Cán bộ tạo khoảng thời gian bảo trì cho một thiết bị. Hệ thống từ chối nếu trùng yêu cầu đã duyệt. |
| Bước 1 · Tác nhân | Thực hiện `Authenticate User`. |
| Bước 2 · Tác nhân | Cán bộ chọn một thiết bị và chọn lập lịch bảo trì. |
| Bước 3 · Tác nhân | Cán bộ nhập khoảng thời gian và lý do bảo trì. |
| Bước 4 · Hệ thống | Hệ thống kiểm tra khoảng thời gian hợp lệ. E1 |
| Bước 5 · Hệ thống | Hệ thống thực hiện `Check Equipment Availability` cho thiết bị trong khoảng thời gian đó. A1 |
| Bước 6 · Hệ thống | Hệ thống lưu lịch bảo trì (`MaintenanceWindow`). |
| Bước 7 · Hệ thống | Hệ thống hiển thị lịch bảo trì trên lịch thiết bị. Use case kết thúc. |
| Luồng thay thế | A1. Nếu trùng yêu cầu đã duyệt, hệ thống thực hiện `List Affected Requests` và hiển thị các yêu cầu bị ảnh hưởng. Cán bộ chọn khoảng thời gian khác thì quay lại bước 3. Không chọn thì use case kết thúc. |
| Luồng ngoại lệ | E1. Nếu thời điểm bắt đầu không trước thời điểm kết thúc, hệ thống hiển thị lỗi. Quay lại bước 3. |
| Điểm mở rộng | Conflict With `Approved` Requests — tại bước 5, nếu trùng yêu cầu đã duyệt (`hasConflict = true`), thực hiện List Affected Requests. |
| Sự kiện kích hoạt | Thiết bị cần bảo dưỡng định kỳ hoặc sửa chữa. |
| Giả định | Thời gian bảo trì đã được thống nhất với bộ phận kỹ thuật. |
| Tiền điều kiện | Tác nhân có vai trò Lab Staff. Thiết bị không ở trạng thái `Retired`. |
| Hậu điều kiện | Lịch bảo trì được lưu. Thiết bị không nhận đặt mượn trong khoảng thời gian đó. |
| Quy tắc nghiệp vụ | 1.1, 1.2, 1.13, 1.14 |
| Tác giả đặc tả (theo PRD) | Huỳnh Hoàng Phong |
| Ngày ghi trong PRD | 18/10/2026 |
| Sơ đồ hoạt động | Hình 13 |

**Ghi chú đối chiếu.** Dịch vụ kiểm tra cả thời điểm kết thúc và khung bảo trì trùng. Lập lịch và bắt đầu bảo trì là hai thao tác riêng.

## Danh mục use case và phạm vi đặc tả

Danh mục tổng quan và bảng đối chiếu theo sơ đồ PRD phục vụ tra cứu. Có thể đặt bảng đối chiếu trong vùng mở rộng.

### Danh mục use case của hệ thống

| STT | Use case | Tác nhân hoặc quan hệ | Mô tả |
| --- | --- | --- | --- |
| 1 | `Search & View Device Catalog` | Người mượn | Tìm và lọc thiết bị theo loại, xem số máy và trạng thái vật lý của từng máy. |
| 2 | `View Equipment Calendar` | Người mượn | Xem lịch theo tuần của một loại thiết bị, mỗi khung giờ hiện số máy còn trống. |
| 3 | `Create Borrow Request` ★ | Người mượn | Xin mượn theo loại thiết bị, số lượng và khoảng thời gian. Tạo yêu cầu chờ duyệt. |
| 4 | `Extend Borrow Request` ★ | Người mượn | Kéo dài giờ kết thúc của yêu cầu đã duyệt hoặc đang sử dụng, nếu không trùng lịch người khác. |
| 5 | `Cancel Borrow Request` | Người mượn | Huỷ yêu cầu khi đang chờ duyệt hoặc đã duyệt mà chưa tới giờ. Giải phóng lịch. |
| 6 | `View My Borrow Requests` | Người mượn | Xem danh sách yêu cầu của mình, trạng thái, máy được gán và biên bản liên quan. |
| 7 | `Review Borrow Request` ★ | Cán bộ phòng thực hành | Duyệt (gán máy cụ thể) hoặc từ chối kèm lý do một yêu cầu đang chờ. |
| 8 | `Hand Over Devices` ★ | Cán bộ phòng thực hành | Kiểm tra từng máy, đổi máy nếu hỏng, lập phiếu bàn giao. Yêu cầu chuyển sang đang sử dụng. |
| 9 | `Receive Returned Devices` ★ | Cán bộ phòng thực hành | Đối chiếu từng mã tài sản khi trả, ghi nhận thiếu hoặc hư hỏng, lập biên bản trả. |
| 10 | `Manage Devices` | Cán bộ phòng thực hành | Thêm, sửa thiết bị và loại thiết bị. Cập nhật trạng thái vật lý của máy. |
| 11 | `Schedule Maintenance` ★ | Cán bộ phòng thực hành | Tạo khung thời gian bảo trì cho một máy, cảnh báo nếu trùng yêu cầu đã duyệt. |
| 12 | `Manage Accounts & Roles` | Quản trị viên | Tạo tài khoản người dùng và gán vai trò. |
| 13 | `Authenticate User` | Hành vi dùng chung (`«include»`) | Xác thực đăng nhập, xác định vai trò để hiện đúng chức năng. |
| 14 | `Check Equipment Availability` | Hành vi dùng chung (`«include»`) | Tính xem khoảng thời gian yêu cầu có đủ máy, không chồng lấn lịch đã duyệt và lịch bảo trì. |
| 15 | `Suggest Alternative Time Slots` | Hành vi mở rộng (`«extend»`) | Khi trùng lịch, gợi ý các khung giờ còn đủ máy. |

### Căn cứ lựa chọn sáu use case chính

| Mã | Use case | Căn cứ lựa chọn |
| --- | --- | --- |
| UC1 | Tạo yêu cầu mượn (`Create Borrow Request`) | Mở đầu quy trình mượn và minh họa cách kiểm tra đặt lịch chồng lấn theo câu hỏi bảo vệ số 1. |
| UC2 | Gia hạn yêu cầu mượn (`Extend Borrow Request`) | Ứng với tình huống kiểm thử “gia hạn gây xung đột”. |
| UC3 | Xét duyệt yêu cầu mượn (`Review Borrow Request`) | Thể hiện việc gán thiết bị cụ thể khi xét duyệt theo câu hỏi bảo vệ số 2. |
| UC4 | Bàn giao thiết bị (`Hand Over Devices`) | Thể hiện cách xử lý khi thiết bị bị hỏng trước giờ bàn giao. |
| UC5 | Tiếp nhận thiết bị trả (`Receive Returned Devices`) | Thể hiện cách nhận trả, đối chiếu thiết bị còn thiếu và ghi nhận hư hỏng. |
| UC6 | Lập lịch bảo trì (`Schedule Maintenance`) | Làm rõ khoảng thời gian thiết bị ngừng phục vụ để bảo trì theo yêu cầu đề tài. |

### Danh mục use case theo sơ đồ tổng quan trong PRD

| STT | Use case | Tác nhân hoặc quan hệ | Mô tả |
| --- | --- | --- | --- |
| 1 | `Search & View Device Catalog` | Người mượn | Tìm và lọc thiết bị theo loại, xem số máy và trạng thái vật lý. |
| 2 | `View Equipment Calendar` | Người mượn | Xem lịch theo tuần của một loại thiết bị và số máy còn trống mỗi khung giờ. |
| 3 | `Create Borrow Request` ★ | Người mượn | Xin mượn theo loại, số lượng và khoảng thời gian. Tạo yêu cầu chờ duyệt. |
| 4 | `Extend Borrow Request` ★ | Người mượn | Kéo dài giờ kết thúc nếu không trùng lịch người khác. |
| 5 | `Cancel Borrow Request` | Người mượn | Huỷ yêu cầu chưa tới giờ bắt đầu, giải phóng lịch. |
| 6 | `View My Borrow Requests` | Người mượn | Xem yêu cầu của mình, trạng thái và thiết bị được gán. |
| 7 | `Review Borrow Request` ★ | Cán bộ phòng thực hành | Duyệt và gán thiết bị cụ thể, hoặc từ chối kèm lý do. |
| 8 | `Hand Over Devices` ★ | Cán bộ phòng thực hành | Kiểm tra từng máy, đổi máy nếu hỏng, lập phiếu bàn giao. |
| 9 | `Receive Returned Devices` ★ | Cán bộ phòng thực hành | Đối chiếu từng mã tài sản, ghi nhận thiếu hoặc hư hỏng, lập biên bản trả. |
| 10 | `Manage Devices` | Cán bộ phòng thực hành | Thêm, sửa thiết bị và loại thiết bị. Cập nhật trạng thái vật lý. |
| 11 | `Schedule Maintenance` ★ | Cán bộ phòng thực hành | Tạo khung bảo trì, cảnh báo nếu trùng yêu cầu đã duyệt. |
| 12 | `Manage Accounts & Roles` | Quản trị viên | Tạo tài khoản và gán vai trò. |
| 13 | `Authenticate User` | Hành vi dùng chung (`«include»`) | Xác thực đăng nhập, xác định vai trò. |
| 14 | `Check Equipment Availability` | Hành vi dùng chung (`«include»`) | Kiểm tra đủ máy, không chồng lấn lịch đã duyệt và lịch bảo trì. |
| 15 | `Suggest Alternative Time Slots` | Hành vi mở rộng (`«extend»`) | Gợi ý các khung giờ còn đủ máy khi trùng lịch. |

## Nội dung bên phải theo từng hình

Số hình theo bản báo cáo DOCX được đối chiếu. Dùng chú thích ngắn dưới ảnh và đoạn thuyết minh trong vùng đọc.

### Mô hình hóa yêu cầu

#### Hình 01 · Sơ đồ use case tổng quan của hệ thống

- ID: `hinh-01`
- Nguồn ảnh: `assets/prd/use-case-overview.png`
- Đích đóng gói: `public/lab-booking/diagrams/use-case-overview.png`
- Chú thích ảnh: Sơ đồ use case tổng quan của hệ thống.

![Sơ đồ use case tổng quan của hệ thống](./lab-booking-handbook-images/diagrams/use-case-overview.png)

**Nội dung bên phải**

Đọc từ ba nhóm tác nhân ở ngoài biên hệ thống. Người mượn tìm thiết bị, xem lịch và theo dõi yêu cầu. Cán bộ xử lý từ xét duyệt đến bảo trì. Quản trị viên quản lý tài khoản và vai trò. Các mũi tên «include» chỉ bước dùng chung trong luồng, chẳng hạn xác thực và kiểm tra khả dụng. «extend» đánh dấu hành vi phát sinh khi có điều kiện, chẳng hạn gợi ý khung giờ khi thiếu thiết bị.

#### Hình 02 · Sơ đồ use case UC1 — Tạo yêu cầu mượn

- ID: `hinh-02`
- Nguồn ảnh: `assets/prd/uc1-create-use-case.png`
- Đích đóng gói: `public/lab-booking/diagrams/uc1-create-use-case.png`
- Chú thích ảnh: Sơ đồ use case UC1 — Tạo yêu cầu mượn.

![Sơ đồ use case UC1 — Tạo yêu cầu mượn](./lab-booking-handbook-images/diagrams/uc1-create-use-case.png)

**Nội dung bên phải**

Bắt đầu từ người mượn và use case tạo yêu cầu. Theo các liên kết sang xác thực, kiểm tra quy định mượn và kiểm tra khả dụng. Nếu số lượng không đủ, nhánh gợi ý khung giờ cho phép thử một khoảng khác. Kết quả hợp lệ là yêu cầu chờ duyệt theo loại và số lượng, chưa có mã tài sản được gán.

#### Hình 03 · Sơ đồ use case UC2 — Gia hạn yêu cầu mượn

- ID: `hinh-03`
- Nguồn ảnh: `assets/prd/uc2-extend-use-case.png`
- Đích đóng gói: `public/lab-booking/diagrams/uc2-extend-use-case.png`
- Chú thích ảnh: Sơ đồ use case UC2 — Gia hạn yêu cầu mượn.

![Sơ đồ use case UC2 — Gia hạn yêu cầu mượn](./lab-booking-handbook-images/diagrams/uc2-extend-use-case.png)

**Nội dung bên phải**

Bắt đầu từ yêu cầu của chính người mượn ở trạng thái đã duyệt hoặc đang sử dụng. Theo nhánh kiểm tra giờ kết thúc và khả dụng của các thiết bị đã gán. Phần cần kiểm tra thêm là từ giờ kết thúc cũ đến giờ kết thúc mới. Nếu có xung đột, hệ thống giữ giờ cũ.

#### Hình 04 · Sơ đồ use case UC3 — Xét duyệt yêu cầu mượn

- ID: `hinh-04`
- Nguồn ảnh: `assets/prd/uc3-review-use-case.png`
- Đích đóng gói: `public/lab-booking/diagrams/uc3-review-use-case.png`
- Chú thích ảnh: Sơ đồ use case UC3 — Xét duyệt yêu cầu mượn.

![Sơ đồ use case UC3 — Xét duyệt yêu cầu mượn](./lab-booking-handbook-images/diagrams/uc3-review-use-case.png)

**Nội dung bên phải**

Theo tác nhân cán bộ vào thao tác xét duyệt. Khi duyệt, hệ thống kiểm tra lại lịch và gán mã tài sản đúng loại, đúng số lượng. Khi từ chối, cán bộ nhập lý do. Việc còn máy ở thời điểm gửi yêu cầu không bảo đảm vẫn còn máy lúc duyệt.

#### Hình 05 · Sơ đồ use case UC4 — Bàn giao thiết bị

- ID: `hinh-05`
- Nguồn ảnh: `assets/prd/uc4-handover-use-case.png`
- Đích đóng gói: `public/lab-booking/diagrams/uc4-handover-use-case.png`
- Chú thích ảnh: Sơ đồ use case UC4 — Bàn giao thiết bị.

![Sơ đồ use case UC4 — Bàn giao thiết bị](./lab-booking-handbook-images/diagrams/uc4-handover-use-case.png)

**Nội dung bên phải**

Xuất phát từ yêu cầu đã duyệt và danh sách thiết bị đã gán. Cán bộ xác nhận tình trạng trước khi giao. Nhánh mở rộng gán lại thiết bị chỉ kích hoạt khi phát hiện thiết bị hỏng. Phiếu bàn giao phản ánh mã tài sản thực tế đã giao.

#### Hình 06 · Sơ đồ use case UC5 — Tiếp nhận thiết bị trả

- ID: `hinh-06`
- Nguồn ảnh: `assets/prd/uc5-return-use-case.png`
- Đích đóng gói: `public/lab-booking/diagrams/uc5-return-use-case.png`
- Chú thích ảnh: Sơ đồ use case UC5 — Tiếp nhận thiết bị trả.

![Sơ đồ use case UC5 — Tiếp nhận thiết bị trả](./lab-booking-handbook-images/diagrams/uc5-return-use-case.png)

**Nội dung bên phải**

Theo cán bộ đến thao tác đối chiếu với phiếu bàn giao. Hai nhánh ghi nhận hư hỏng và ghi nhận thiếu có thể cùng xuất hiện trên những tài sản khác nhau. Máy trả về bị hỏng ảnh hưởng đến tình trạng vật lý, còn máy chưa trả ảnh hưởng đến trạng thái của lượt mượn.

#### Hình 07 · Sơ đồ use case UC6 — Lập lịch bảo trì

- ID: `hinh-07`
- Nguồn ảnh: `assets/prd/uc6-maintenance-use-case.png`
- Đích đóng gói: `public/lab-booking/diagrams/uc6-maintenance-use-case.png`
- Chú thích ảnh: Sơ đồ use case UC6 — Lập lịch bảo trì.

![Sơ đồ use case UC6 — Lập lịch bảo trì](./lab-booking-handbook-images/diagrams/uc6-maintenance-use-case.png)

**Nội dung bên phải**

Bắt đầu từ thiết bị cần bảo trì, khoảng thời gian và lý do. Hệ thống kiểm tra lịch liên quan trước khi lưu. Khi có xung đột, nhánh liệt kê yêu cầu bị ảnh hưởng giúp cán bộ biết cần đổi khung giờ nào.

#### Hình 08 · Sơ đồ hoạt động UC1 — Tạo yêu cầu mượn

- ID: `hinh-08`
- Nguồn ảnh: `assets/prd/uc1-create-activity.png`
- Đích đóng gói: `public/lab-booking/diagrams/uc1-create-activity.png`
- Chú thích ảnh: Sơ đồ hoạt động UC1 — Tạo yêu cầu mượn.

![Sơ đồ hoạt động UC1 — Tạo yêu cầu mượn](./lab-booking-handbook-images/diagrams/uc1-create-activity.png)

**Nội dung bên phải**

Theo luồng từ nhập yêu cầu đến kiểm tra quy định rồi kiểm tra số lượng theo từng loại. Lỗi quy định đưa người mượn về bước sửa thông tin. Thiếu thiết bị dẫn đến nhánh thử giờ khác hoặc kết thúc. Nhánh đủ điều kiện mới lưu yêu cầu Pending.

#### Hình 09 · Sơ đồ hoạt động UC2 — Gia hạn yêu cầu mượn

- ID: `hinh-09`
- Nguồn ảnh: `assets/prd/uc2-extend-activity.png`
- Đích đóng gói: `public/lab-booking/diagrams/uc2-extend-activity.png`
- Chú thích ảnh: Sơ đồ hoạt động UC2 — Gia hạn yêu cầu mượn.

![Sơ đồ hoạt động UC2 — Gia hạn yêu cầu mượn](./lab-booking-handbook-images/diagrams/uc2-extend-activity.png)

**Nội dung bên phải**

Đọc hai điểm quyết định theo thứ tự. Giờ mới phải muộn hơn giờ cũ và tổng thời lượng phải trong giới hạn. Sau đó hệ thống kiểm tra toàn bộ mã tài sản đã gán trong phần thời gian tăng thêm. Nếu một mã bị chặn, không cập nhật giờ kết thúc.

#### Hình 10 · Sơ đồ hoạt động UC3 — Xét duyệt yêu cầu mượn

- ID: `hinh-10`
- Nguồn ảnh: `assets/prd/uc3-review-activity.png`
- Đích đóng gói: `public/lab-booking/diagrams/uc3-review-activity.png`
- Chú thích ảnh: Sơ đồ hoạt động UC3 — Xét duyệt yêu cầu mượn.

![Sơ đồ hoạt động UC3 — Xét duyệt yêu cầu mượn](./lab-booking-handbook-images/diagrams/uc3-review-activity.png)

**Nội dung bên phải**

Theo luồng từ mở hàng chờ đến kiểm tra lại lịch và xem các mã đề xuất. Cán bộ có thể thay lựa chọn bằng tài sản đủ điều kiện rồi xác nhận duyệt. Nhánh từ chối cần lý do. Xem Hình 15 để phân biệt chọn từ chối với lỗi kiểm tra ở lần xác nhận duyệt.

#### Hình 11 · Sơ đồ hoạt động UC4 — Bàn giao thiết bị

- ID: `hinh-11`
- Nguồn ảnh: `assets/prd/uc4-handover-activity.png`
- Đích đóng gói: `public/lab-booking/diagrams/uc4-handover-activity.png`
- Chú thích ảnh: Sơ đồ hoạt động UC4 — Bàn giao thiết bị.

![Sơ đồ hoạt động UC4 — Bàn giao thiết bị](./lab-booking-handbook-images/diagrams/uc4-handover-activity.png)

**Nội dung bên phải**

Theo cán bộ kiểm tra từng thiết bị. Khi gặp máy hỏng, luồng quay lại bước kiểm tra sau khi chọn được máy thay. Nếu không tìm được máy cùng loại khả dụng, yêu cầu chuyển NeedsAttention. Luồng giao thành công lưu phiếu và chuyển InUse.

#### Hình 12 · Sơ đồ hoạt động UC5 — Tiếp nhận thiết bị trả

- ID: `hinh-12`
- Nguồn ảnh: `assets/prd/uc5-return-activity.png`
- Đích đóng gói: `public/lab-booking/diagrams/uc5-return-activity.png`
- Chú thích ảnh: Sơ đồ hoạt động UC5 — Tiếp nhận thiết bị trả.

![Sơ đồ hoạt động UC5 — Tiếp nhận thiết bị trả](./lab-booking-handbook-images/diagrams/uc5-return-activity.png)

**Nội dung bên phải**

Bắt đầu từ phiếu bàn giao rồi đối chiếu theo mã tài sản. Mỗi mã được ghi Tốt, Hư hỏng hoặc Thiếu. Sau khi lưu biên bản, chỉ khi đã nhận đủ mới chuyển Returned. Trả một máy bị hỏng vẫn được tính là đã nhận lại máy đó.

#### Hình 13 · Sơ đồ hoạt động UC6 — Lập lịch bảo trì

- ID: `hinh-13`
- Nguồn ảnh: `assets/prd/uc6-maintenance-activity.png`
- Đích đóng gói: `public/lab-booking/diagrams/uc6-maintenance-activity.png`
- Chú thích ảnh: Sơ đồ hoạt động UC6 — Lập lịch bảo trì.

![Sơ đồ hoạt động UC6 — Lập lịch bảo trì](./lab-booking-handbook-images/diagrams/uc6-maintenance-activity.png)

**Nội dung bên phải**

Theo luồng chọn tài sản, nhập khung giờ rồi kiểm tra tính hợp lệ. Nếu xung đột với lượt mượn, đọc danh sách bị ảnh hưởng và quay lại chọn giờ khác nếu muốn tiếp tục. Nếu hợp lệ, khung bảo trì được lưu và dành riêng khoảng thời gian đó.

#### Hình 14 · Sơ đồ tuần tự UC1 — Tạo yêu cầu mượn

- ID: `hinh-14`
- Nguồn ảnh: `assets/prd/uc1-create-sequence.png`
- Đích đóng gói: `public/lab-booking/diagrams/uc1-create-sequence.png`
- Chú thích ảnh: Sơ đồ tuần tự UC1 — Tạo yêu cầu mượn.

![Sơ đồ tuần tự UC1 — Tạo yêu cầu mượn](./lab-booking-handbook-images/diagrams/uc1-create-sequence.png)

**Nội dung bên phải**

Đọc các thông điệp từ trên xuống, bắt đầu ở biểu mẫu và BookingService trong mô hình. Dịch vụ kiểm tra quy định và dùng dữ liệu thiết bị, giữ lịch, bảo trì để tính khả dụng. Nhánh thành công lưu Pending. Nhánh thiếu thiết bị trả thông tin để người mượn điều chỉnh yêu cầu.

#### Hình 15 · Sơ đồ tuần tự UC3 — Xét duyệt yêu cầu mượn

- ID: `hinh-15`
- Nguồn ảnh: `assets/prd/uc3-review-sequence.png`
- Đích đóng gói: `public/lab-booking/diagrams/uc3-review-sequence.png`
- Chú thích ảnh: Sơ đồ tuần tự UC3 — Xét duyệt yêu cầu mượn.

![Sơ đồ tuần tự UC3 — Xét duyệt yêu cầu mượn](./lab-booking-handbook-images/diagrams/uc3-review-sequence.png)

**Nội dung bên phải**

Đọc hai thời điểm khác nhau: lúc lấy danh sách gợi ý và lúc gửi quyết định. Strategy đề xuất phương án gán. Khi xác nhận duyệt, hệ thống kiểm tra lại lựa chọn trước khi thay đổi trạng thái. Nếu lựa chọn vừa mất khả dụng, yêu cầu vẫn Pending. Từ chối là thao tác riêng có lý do.

#### Hình 16 · Sơ đồ tuần tự UC4 — Bàn giao thiết bị

- ID: `hinh-16`
- Nguồn ảnh: `assets/prd/uc4-handover-sequence.png`
- Đích đóng gói: `public/lab-booking/diagrams/uc4-handover-sequence.png`
- Chú thích ảnh: Sơ đồ tuần tự UC4 — Bàn giao thiết bị.

![Sơ đồ tuần tự UC4 — Bàn giao thiết bị](./lab-booking-handbook-images/diagrams/uc4-handover-sequence.png)

**Nội dung bên phải**

Đọc từ màn hình bàn giao đến xử lý gán lại và lưu chứng từ. Nhánh máy hỏng thử tìm tài sản thay thế, nhánh thiếu máy đưa yêu cầu sang NeedsAttention. Khi xác nhận thành công, phiếu bàn giao và trạng thái InUse được lưu trong cùng giao dịch.

#### Hình 17 · Sơ đồ tuần tự UC5 — Tiếp nhận thiết bị trả

- ID: `hinh-17`
- Nguồn ảnh: `assets/prd/uc5-return-sequence.png`
- Đích đóng gói: `public/lab-booking/diagrams/uc5-return-sequence.png`
- Chú thích ảnh: Sơ đồ tuần tự UC5 — Tiếp nhận thiết bị trả.

![Sơ đồ tuần tự UC5 — Tiếp nhận thiết bị trả](./lab-booking-handbook-images/diagrams/uc5-return-sequence.png)

**Nội dung bên phải**

Theo thông điệp lấy danh sách từ phiếu bàn giao, kiểm tra kết quả theo từng mã rồi lưu biên bản trả. Hệ thống cập nhật tình trạng của máy hỏng và tính xem còn mã nào chưa trả. Các lần nhận bổ sung được đọc cùng sơ đồ trạng thái và sơ đồ State.

#### Hình 18 · Sơ đồ tuần tự UC6 — Lập lịch bảo trì

- ID: `hinh-18`
- Nguồn ảnh: `assets/prd/uc6-maintenance-sequence.png`
- Đích đóng gói: `public/lab-booking/diagrams/uc6-maintenance-sequence.png`
- Chú thích ảnh: Sơ đồ tuần tự UC6 — Lập lịch bảo trì.

![Sơ đồ tuần tự UC6 — Lập lịch bảo trì](./lab-booking-handbook-images/diagrams/uc6-maintenance-sequence.png)

**Nội dung bên phải**

Đọc từ biểu mẫu đến API và MaintenanceService. Dịch vụ lấy tài sản, đối chiếu các lượt giữ lịch và các khung bảo trì đã có. Nhánh xung đột trả thông tin để cán bộ chọn giờ khác. Nhánh thành công lưu Scheduled. Bắt đầu bảo trì là thao tác tiếp theo.

### Phân tích

#### Hình 19 · Sơ đồ lớp mức phân tích

- ID: `hinh-19`
- Nguồn ảnh: `assets/prd/analysis-class-diagram.png`
- Đích đóng gói: `public/lab-booking/diagrams/analysis-class-diagram.png`
- Chú thích ảnh: Sơ đồ lớp mức phân tích.

![Sơ đồ lớp mức phân tích](./lab-booking-handbook-images/diagrams/analysis-class-diagram.png)

**Nội dung bên phải**

Đọc từ User sang BorrowRequest và các BorrowRequestLine. Mỗi dòng nói cần loại gì và bao nhiêu. DeviceAssignment nối dòng đó với từng Device cụ thể. Theo tiếp sang phiếu bàn giao, biên bản trả và MaintenanceWindow để hiểu lịch và chứng từ gắn với lượt mượn như thế nào.

#### Hình 20 · Sơ đồ trạng thái của yêu cầu mượn

- ID: `hinh-20`
- Nguồn ảnh: `assets/prd/borrow-request-state-machine.png`
- Đích đóng gói: `public/lab-booking/diagrams/borrow-request-state-machine.png`
- Chú thích ảnh: Sơ đồ trạng thái của yêu cầu mượn.

![Sơ đồ trạng thái của yêu cầu mượn](./lab-booking-handbook-images/diagrams/borrow-request-state-machine.png)

**Nội dung bên phải**

Bắt đầu tại Pending. Từ đây yêu cầu có thể được duyệt, bị từ chối hoặc bị hủy. Sau Approved, bàn giao thành công đưa yêu cầu sang InUse. Đọc các nhánh NoShow, NeedsAttention, Overdue và PartiallyReturned theo sự kiện trên mũi tên. Returned là kết quả đã nhận đủ thiết bị.

#### Hình 21 · Sơ đồ trạng thái của thiết bị

- ID: `hinh-21`
- Nguồn ảnh: `assets/prd/device-state-machine.png`
- Đích đóng gói: `public/lab-booking/diagrams/device-state-machine.png`
- Chú thích ảnh: Sơ đồ trạng thái của thiết bị.

![Sơ đồ trạng thái của thiết bị](./lab-booking-handbook-images/diagrams/device-state-machine.png)

**Nội dung bên phải**

Đọc trạng thái vật lý từ Operational sang UnderMaintenance, Broken hoặc Retired theo thao tác tương ứng. Máy hoạt động vẫn có thể đã được giữ lịch. Lưu khung bảo trì chặn khoảng giờ đã đặt, còn thao tác bắt đầu mới chuyển tình trạng vật lý sang UnderMaintenance.

### Thiết kế và triển khai

#### Hình 22 · Sơ đồ thực thể – liên kết của cơ sở dữ liệu

- ID: `hinh-22`
- Nguồn ảnh: `assets/prd/relational-erd.png`
- Đích đóng gói: `public/lab-booking/diagrams/relational-erd.png`
- Chú thích ảnh: Sơ đồ thực thể – liên kết của cơ sở dữ liệu.

![Sơ đồ thực thể – liên kết của cơ sở dữ liệu](./lab-booking-handbook-images/diagrams/relational-erd.png)

**Nội dung bên phải**

Lần theo khóa ngoại từ yêu cầu đến dòng yêu cầu, bản gán và thiết bị. Phiếu bàn giao và biên bản trả có các dòng chi tiết giúp đối chiếu theo mã tài sản. Ví dụ, để biết máy nào còn thiếu, bắt đầu từ danh sách đã giao và đối chiếu các lần nhận trả của cùng lượt mượn.

#### Hình 23 · Kiến trúc tổng thể của hệ thống

- ID: `hinh-23`
- Nguồn ảnh: `assets/prd/system-architecture.png`
- Đích đóng gói: `public/lab-booking/diagrams/system-architecture.png`
- Chú thích ảnh: Kiến trúc tổng thể của hệ thống.

![Kiến trúc tổng thể của hệ thống](./lab-booking-handbook-images/diagrams/system-architecture.png)

**Nội dung bên phải**

Đọc theo luồng trình duyệt → nginx → ASP.NET Core API → SQL Server. nginx phục vụ bản dựng React và chuyển tiếp /api. Trong backend, API tiếp nhận yêu cầu, Application điều phối, Domain xử lý nghiệp vụ và Infrastructure triển khai truy cập dữ liệu.

#### Hình 24 · Sơ đồ thành phần

- ID: `hinh-24`
- Nguồn ảnh: `assets/prd/component-diagram.png`
- Đích đóng gói: `public/lab-booking/diagrams/component-diagram.png`
- Chú thích ảnh: Sơ đồ thành phần.

![Sơ đồ thành phần](./lab-booking-handbook-images/diagrams/component-diagram.png)

**Nội dung bên phải**

Bắt đầu ở ứng dụng web và API rồi theo từng nhóm khả năng, gồm đặt lịch, xét duyệt, bàn giao, nhận trả, thiết bị, bảo trì và tài khoản. Các đường nối cho biết thành phần nào phối hợp, chẳng hạn bàn giao cần tra khả dụng khi đổi máy.

#### Hình 25 · Sơ đồ lớp thiết kế xử lý use case và lưu trữ dữ liệu

- ID: `hinh-25`
- Nguồn ảnh: `assets/prd/design-use-cases-and-persistence.png`
- Đích đóng gói: `public/lab-booking/diagrams/design-use-cases-and-persistence.png`
- Chú thích ảnh: Sơ đồ lớp thiết kế xử lý use case và lưu trữ dữ liệu.

![Sơ đồ lớp thiết kế xử lý use case và lưu trữ dữ liệu](./lab-booking-handbook-images/diagrams/design-use-cases-and-persistence.png)

**Nội dung bên phải**

Đọc từ handler ở Application sang các giao diện kho dữ liệu và triển khai EF Core ở Infrastructure. IBookingUnitOfWork bao bọc các thay đổi cần ghi cùng nhau. Ví dụ, khi bàn giao, phiếu giao và trạng thái của yêu cầu phải cùng được ghi nhận.

#### Hình 26 · Sơ đồ lớp thiết kế kiểm tra khả dụng và gán thiết bị

- ID: `hinh-26`
- Nguồn ảnh: `assets/prd/design-availability-and-assignment.png`
- Đích đóng gói: `public/lab-booking/diagrams/design-availability-and-assignment.png`
- Chú thích ảnh: Sơ đồ lớp thiết kế kiểm tra khả dụng và gán thiết bị.

![Sơ đồ lớp thiết kế kiểm tra khả dụng và gán thiết bị](./lab-booking-handbook-images/diagrams/design-availability-and-assignment.png)

**Nội dung bên phải**

Theo thứ tự kiểm tra tình trạng vật lý, lịch mượn, bảo trì và số lượng. Chain of Responsibility lọc hoặc kiểm tra ứng viên. Strategy chọn tài sản từ tập đã đủ điều kiện. Một lựa chọn do cán bộ chỉ định vẫn phải qua bước kiểm tra.

#### Hình 27 · Sơ đồ lớp thiết kế mẫu State cho yêu cầu mượn

- ID: `hinh-27`
- Nguồn ảnh: `assets/prd/design-borrow-request-state.png`
- Đích đóng gói: `public/lab-booking/diagrams/design-borrow-request-state.png`
- Chú thích ảnh: Sơ đồ lớp thiết kế mẫu State cho yêu cầu mượn.

![Sơ đồ lớp thiết kế mẫu State cho yêu cầu mượn](./lab-booking-handbook-images/diagrams/design-borrow-request-state.png)

**Nội dung bên phải**

BorrowRequest chuyển thao tác cho đối tượng State hiện tại. Quan sát PendingState khi xét duyệt, NeedsAttentionState khi xử lý gán lại và PartiallyReturnedState khi nhận bổ sung. Sơ đồ thiết kế từng thể hiện Extend ở OverdueState. Luồng gia hạn của phiên bản mã được dẫn áp dụng cho Approved hoặc InUse và còn trong hạn tương ứng.

#### Hình 28 · Sơ đồ lớp thiết kế sự kiện xét duyệt và thông báo

- ID: `hinh-28`
- Nguồn ảnh: `assets/prd/design-events-and-notifications.png`
- Đích đóng gói: `public/lab-booking/diagrams/design-events-and-notifications.png`
- Chú thích ảnh: Sơ đồ lớp thiết kế sự kiện xét duyệt và thông báo.

![Sơ đồ lớp thiết kế sự kiện xét duyệt và thông báo](./lab-booking-handbook-images/diagrams/design-events-and-notifications.png)

**Nội dung bên phải**

Theo quyết định xét duyệt đến BorrowRequestReviewed, rồi phân biệt hai việc: lưu sự kiện và thông báo trong ứng dụng theo thay đổi dữ liệu, và chuyển domain event tới bộ xử lý đã đăng ký sau khi commit. Có thể đọc bộ xử lý ghi nhật ký để thấy ví dụ của Observer.

#### Hình 29 · Sơ đồ cộng tác UC1 — Tạo yêu cầu mượn

- ID: `hinh-29`
- Nguồn ảnh: `assets/prd/uc1-create-communication.png`
- Đích đóng gói: `public/lab-booking/diagrams/uc1-create-communication.png`
- Chú thích ảnh: Sơ đồ cộng tác UC1 — Tạo yêu cầu mượn.

![Sơ đồ cộng tác UC1 — Tạo yêu cầu mượn](./lab-booking-handbook-images/diagrams/uc1-create-communication.png)

**Nội dung bên phải**

Đọc theo số thứ tự thông điệp, bắt đầu từ biểu mẫu. Các đối tượng phối hợp lấy ứng viên, lịch giữ chỗ và lịch bảo trì trước khi quyết định có thể tạo yêu cầu hay không. Hình này nhấn mạnh liên kết giữa các đối tượng khi xử lý cùng một lượt gửi.

#### Hình 30 · Sơ đồ cộng tác UC3 — Xét duyệt yêu cầu mượn

- ID: `hinh-30`
- Nguồn ảnh: `assets/prd/uc3-review-communication.png`
- Đích đóng gói: `public/lab-booking/diagrams/uc3-review-communication.png`
- Chú thích ảnh: Sơ đồ cộng tác UC3 — Xét duyệt yêu cầu mượn.

![Sơ đồ cộng tác UC3 — Xét duyệt yêu cầu mượn](./lab-booking-handbook-images/diagrams/uc3-review-communication.png)

**Nội dung bên phải**

Đọc theo số thứ tự từ màn hình xét duyệt sang dịch vụ, yêu cầu và kho lưu trữ. Nhánh duyệt kiểm tra và ghi mã tài sản, nhánh từ chối ghi lý do. Sau khi quyết định được lưu, phần sự kiện và thông báo chuyển kết quả về người mượn.

#### Hình 31 · Sơ đồ triển khai hệ thống

- ID: `hinh-31`
- Nguồn ảnh: `assets/prd/deployment-diagram.png`
- Đích đóng gói: `public/lab-booking/diagrams/deployment-diagram.png`
- Chú thích ảnh: Sơ đồ triển khai hệ thống.

![Sơ đồ triển khai hệ thống](./lab-booking-handbook-images/diagrams/deployment-diagram.png)

**Nội dung bên phải**

Đọc theo các container web, API, SQL Server và thành phần khởi tạo. Báo cáo minh họa HTTPS và db-init. Cấu hình demo trong repo dùng dịch vụ migrate và công bố web theo WEB_PORT mặc định 3000. Đây là cách triển khai hệ thống nghiệp vụ. Website handbook là bản build tĩnh riêng.

### Giao diện hệ thống

#### Hình 32 · Màn hình đăng nhập Lab Booking

- ID: `hinh-32`
- Nguồn ảnh: `Group 2_DCT124C7_PTTKHDT.docx` → `word/media/image33.png`
- Đích đóng gói: `public/lab-booking/screenshots/dang-nhap.png`
- Chú thích ảnh: Màn hình đăng nhập Lab Booking.

![Màn hình đăng nhập Lab Booking](./lab-booking-handbook-images/screenshots/dang-nhap.png)

**Nội dung bên phải**

Người dùng đăng nhập để vào khu vực phù hợp với vai trò. Sinh viên và giảng viên vào luồng mượn. Cán bộ có các màn hình xử lý thiết bị, còn quản trị viên có khu vực tài khoản và vai trò.

#### Hình 33 · Màn hình tra cứu thiết bị của người mượn

- ID: `hinh-33`
- Nguồn ảnh: `Group 2_DCT124C7_PTTKHDT.docx` → `word/media/image34.png`
- Đích đóng gói: `public/lab-booking/screenshots/danh-muc-thiet-bi.png`
- Chú thích ảnh: Màn hình tra cứu thiết bị của người mượn.

![Màn hình tra cứu thiết bị của người mượn](./lab-booking-handbook-images/screenshots/danh-muc-thiet-bi.png)

**Nội dung bên phải**

Người mượn tra cứu theo loại thiết bị trước khi lập yêu cầu. Dùng danh mục để biết cần chọn loại nào, sau đó mở lịch để xem khả dụng theo giờ. Liên quan UC1.

#### Hình 34 · Lịch thiết bị theo tuần của người mượn

- ID: `hinh-34`
- Nguồn ảnh: `Group 2_DCT124C7_PTTKHDT.docx` → `word/media/image35.png`
- Đích đóng gói: `public/lab-booking/screenshots/lich-thiet-bi.png`
- Chú thích ảnh: Lịch thiết bị theo tuần của người mượn.

![Lịch thiết bị theo tuần của người mượn](./lab-booking-handbook-images/screenshots/lich-thiet-bi.png)

**Nội dung bên phải**

Lịch tuần cho biết số thiết bị có thể phục vụ theo khung giờ. Đọc theo ngày và khoảng thời gian cần mượn, rồi dùng kết quả để chọn khung phù hợp. Liên quan UC1 và kiểm tra khả dụng khi gia hạn ở UC2.

#### Hình 35 · Màn hình Yêu cầu của tôi

- ID: `hinh-35`
- Nguồn ảnh: `Group 2_DCT124C7_PTTKHDT.docx` → `word/media/image36.png`
- Đích đóng gói: `public/lab-booking/screenshots/yeu-cau-cua-toi.png`
- Chú thích ảnh: Màn hình Yêu cầu của tôi.

![Màn hình Yêu cầu của tôi](./lab-booking-handbook-images/screenshots/yeu-cau-cua-toi.png)

**Nội dung bên phải**

Người mượn theo dõi yêu cầu đã gửi và mở chi tiết để xem thời gian, trạng thái và thao tác phù hợp. Gắn màn hình này với UC1 và UC2, cùng thao tác hủy khi yêu cầu đủ điều kiện.

#### Hình 36 · Hàng chờ duyệt của cán bộ quản lý thiết bị

- ID: `hinh-36`
- Nguồn ảnh: `Group 2_DCT124C7_PTTKHDT.docx` → `word/media/image37.png`
- Đích đóng gói: `public/lab-booking/screenshots/hang-cho-duyet.png`
- Chú thích ảnh: Hàng chờ duyệt của cán bộ quản lý thiết bị.

![Hàng chờ duyệt của cán bộ quản lý thiết bị](./lab-booking-handbook-images/screenshots/hang-cho-duyet.png)

**Nội dung bên phải**

Cán bộ mở các yêu cầu đang chờ, xem thời gian, loại và số lượng. Từ đây cán bộ vào chi tiết để kiểm tra lựa chọn thiết bị hoặc ghi lý do từ chối. Liên quan UC3.

#### Hình 37 · Màn hình bàn giao thiết bị

- ID: `hinh-37`
- Nguồn ảnh: `Group 2_DCT124C7_PTTKHDT.docx` → `word/media/image38.png`
- Đích đóng gói: `public/lab-booking/screenshots/ban-giao.png`
- Chú thích ảnh: Màn hình bàn giao thiết bị.

![Màn hình bàn giao thiết bị](./lab-booking-handbook-images/screenshots/ban-giao.png)

**Nội dung bên phải**

Cán bộ xem các lượt đến hạn bàn giao rồi mở yêu cầu để kiểm tra mã tài sản. Ảnh minh họa trạng thái danh sách trống. Phần thao tác giao hoặc đổi máy được giải thích bằng sơ đồ UC4.

#### Hình 38 · Màn hình nhận trả thiết bị

- ID: `hinh-38`
- Nguồn ảnh: `Group 2_DCT124C7_PTTKHDT.docx` → `word/media/image39.png`
- Đích đóng gói: `public/lab-booking/screenshots/nhan-tra.png`
- Chú thích ảnh: Màn hình nhận trả thiết bị.

![Màn hình nhận trả thiết bị](./lab-booking-handbook-images/screenshots/nhan-tra.png)

**Nội dung bên phải**

Cán bộ tìm lượt đang cần nhận trả hoặc tra theo mã tài sản, đối chiếu phiếu giao rồi ghi kết quả cho từng máy. Liên quan UC5 và các lần trả bổ sung.

#### Hình 39 · Danh sách thiết bị theo mã tài sản

- ID: `hinh-39`
- Nguồn ảnh: `Group 2_DCT124C7_PTTKHDT.docx` → `word/media/image40.png`
- Đích đóng gói: `public/lab-booking/screenshots/quan-ly-thiet-bi.png`
- Chú thích ảnh: Danh sách thiết bị theo mã tài sản.

![Danh sách thiết bị theo mã tài sản](./lab-booking-handbook-images/screenshots/quan-ly-thiet-bi.png)

**Nội dung bên phải**

Cán bộ tra danh mục từng tài sản theo mã, loại và tình trạng vật lý. Màn hình này giúp tìm đúng máy cần theo dõi hoặc chọn để lập lịch bảo trì.

#### Hình 40 · Màn hình lập lịch bảo trì

- ID: `hinh-40`
- Nguồn ảnh: `Group 2_DCT124C7_PTTKHDT.docx` → `word/media/image41.png`
- Đích đóng gói: `public/lab-booking/screenshots/bao-tri.png`
- Chú thích ảnh: Màn hình lập lịch bảo trì.

![Màn hình lập lịch bảo trì](./lab-booking-handbook-images/screenshots/bao-tri.png)

**Nội dung bên phải**

Cán bộ chọn tài sản, nhập khoảng thời gian và lý do rồi xem các lịch đã tạo. Nếu máy đã có lượt mượn hoặc lịch bảo trì xung đột trong thời gian đó, cần chọn lại khung giờ. Liên quan UC6.

#### Hình 41 · Danh sách tài khoản của quản trị viên

- ID: `hinh-41`
- Nguồn ảnh: `Group 2_DCT124C7_PTTKHDT.docx` → `word/media/image42.png`
- Đích đóng gói: `public/lab-booking/screenshots/tai-khoan.png`
- Chú thích ảnh: Danh sách tài khoản của quản trị viên.

![Danh sách tài khoản của quản trị viên](./lab-booking-handbook-images/screenshots/tai-khoan.png)

**Nội dung bên phải**

Quản trị viên tra cứu tài khoản theo bộ lọc, xem tình trạng và thao tác gán vai trò trong phạm vi được cấp. Vai trò quyết định khu vực và thao tác mà tài khoản có thể sử dụng.

#### Hình 42 · Danh sách vai trò trong hệ thống

- ID: `hinh-42`
- Nguồn ảnh: `Group 2_DCT124C7_PTTKHDT.docx` → `word/media/image43.png`
- Đích đóng gói: `public/lab-booking/screenshots/vai-tro.png`
- Chú thích ảnh: Danh sách vai trò trong hệ thống.

![Danh sách vai trò trong hệ thống](./lab-booking-handbook-images/screenshots/vai-tro.png)

**Nội dung bên phải**

Màn hình giúp quản trị viên tra nhóm quyền Student, Lecturer, Lab Staff và Admin. Student và Lecturer đều thực hiện các thao tác của người mượn, còn Lab Staff và Admin phục vụ hai nhóm công việc khác nhau.

## Mã nguồn và tài liệu kỹ thuật

Repository chính thức của đồ án: [n1giahuy/lab-booking trên GitHub](https://github.com/n1giahuy/lab-booking).

Các liên kết dưới đây ghim vào commit `df096636c36c7883ddce8117383ae825c4d8b1d1`, trùng với `origin/main` được lưu trong checkout khi soạn nội dung. Đường dẫn đã đối chiếu trên Git cục bộ. Thay đổi chưa commit trong workspace có thể khác phiên bản này.

| Chủ đề | Điểm bắt đầu đọc code |
| --- | --- |
| Kiến trúc và cách chạy hệ thống | [README.md](https://github.com/n1giahuy/lab-booking/blob/df096636c36c7883ddce8117383ae825c4d8b1d1/README.md) · [docker-compose.yml](https://github.com/n1giahuy/lab-booking/blob/df096636c36c7883ddce8117383ae825c4d8b1d1/docker-compose.yml) |
| Quy định nghiệp vụ và giới hạn | [glossary.md](https://github.com/n1giahuy/lab-booking/blob/df096636c36c7883ddce8117383ae825c4d8b1d1/docs/glossary.md) · [appsettings.json](https://github.com/n1giahuy/lab-booking/blob/df096636c36c7883ddce8117383ae825c4d8b1d1/backend/src/LabBooking.Api/appsettings.json) · [TimeRange.cs](https://github.com/n1giahuy/lab-booking/blob/df096636c36c7883ddce8117383ae825c4d8b1d1/backend/src/LabBooking.Domain/Scheduling/TimeRange.cs) |
| Màn hình, gọi API và đăng ký endpoint | [CreateRequestPage.tsx](https://github.com/n1giahuy/lab-booking/blob/df096636c36c7883ddce8117383ae825c4d8b1d1/frontend/src/features/booking/pages/CreateRequestPage.tsx) · [borrow-requests.ts](https://github.com/n1giahuy/lab-booking/blob/df096636c36c7883ddce8117383ae825c4d8b1d1/frontend/src/api/borrow-requests.ts) · [BookingEndpointExtensions.cs](https://github.com/n1giahuy/lab-booking/blob/df096636c36c7883ddce8117383ae825c4d8b1d1/backend/src/LabBooking.Api/Booking/BookingEndpointExtensions.cs) |
| UC1 · Tạo yêu cầu | [CreateBorrowRequestHandler.cs](https://github.com/n1giahuy/lab-booking/blob/df096636c36c7883ddce8117383ae825c4d8b1d1/backend/src/LabBooking.Application/Booking/CreateBorrowRequest/CreateBorrowRequestHandler.cs) |
| UC2 · Gia hạn và thao tác hủy | [ExtendBorrowRequestHandler.cs](https://github.com/n1giahuy/lab-booking/blob/df096636c36c7883ddce8117383ae825c4d8b1d1/backend/src/LabBooking.Application/Booking/ExtendBorrowRequest/ExtendBorrowRequestHandler.cs) · [CancelBorrowRequestHandler.cs](https://github.com/n1giahuy/lab-booking/blob/df096636c36c7883ddce8117383ae825c4d8b1d1/backend/src/LabBooking.Application/Booking/CancelBorrowRequest/CancelBorrowRequestHandler.cs) |
| UC3 · Duyệt và từ chối | [ApproveBorrowRequestHandler.cs](https://github.com/n1giahuy/lab-booking/blob/df096636c36c7883ddce8117383ae825c4d8b1d1/backend/src/LabBooking.Application/Approval/ApproveBorrowRequest/ApproveBorrowRequestHandler.cs) · [RejectBorrowRequestHandler.cs](https://github.com/n1giahuy/lab-booking/blob/df096636c36c7883ddce8117383ae825c4d8b1d1/backend/src/LabBooking.Application/Approval/RejectBorrowRequest/RejectBorrowRequestHandler.cs) |
| UC4 · Bàn giao và gán lại | [HandOverDevicesHandler.cs](https://github.com/n1giahuy/lab-booking/blob/df096636c36c7883ddce8117383ae825c4d8b1d1/backend/src/LabBooking.Application/Handover/HandOverDevices/HandOverDevicesHandler.cs) · [ReassignDeviceHandler.cs](https://github.com/n1giahuy/lab-booking/blob/df096636c36c7883ddce8117383ae825c4d8b1d1/backend/src/LabBooking.Application/Handover/ReassignDevice/ReassignDeviceHandler.cs) |
| UC5 · Nhận trả | [ReceiveReturnHandler.cs](https://github.com/n1giahuy/lab-booking/blob/df096636c36c7883ddce8117383ae825c4d8b1d1/backend/src/LabBooking.Application/Returns/ReceiveReturn/ReceiveReturnHandler.cs) |
| UC6 · Bảo trì | [MaintenanceEndpoints.cs](https://github.com/n1giahuy/lab-booking/blob/df096636c36c7883ddce8117383ae825c4d8b1d1/backend/src/LabBooking.Api/Maintenance/MaintenanceEndpoints.cs) · [MaintenanceService.cs](https://github.com/n1giahuy/lab-booking/blob/df096636c36c7883ddce8117383ae825c4d8b1d1/backend/src/LabBooking.Application/Maintenance/MaintenanceService.cs) |
| Kiểm tra khả dụng và chọn tài sản | [BookingAvailabilityService.cs](https://github.com/n1giahuy/lab-booking/blob/df096636c36c7883ddce8117383ae825c4d8b1d1/backend/src/LabBooking.Application/Booking/Availability/BookingAvailabilityService.cs) · [LeastUsedDeviceAssignmentStrategy.cs](https://github.com/n1giahuy/lab-booking/blob/df096636c36c7883ddce8117383ae825c4d8b1d1/backend/src/LabBooking.Domain/BorrowRequests/Assignment/LeastUsedDeviceAssignmentStrategy.cs) |
| Trạng thái yêu cầu và thiết bị | [BorrowRequest.cs](https://github.com/n1giahuy/lab-booking/blob/df096636c36c7883ddce8117383ae825c4d8b1d1/backend/src/LabBooking.Domain/BorrowRequests/BorrowRequest.cs) · [BorrowRequestStatus.cs](https://github.com/n1giahuy/lab-booking/blob/df096636c36c7883ddce8117383ae825c4d8b1d1/backend/src/LabBooking.Domain/BorrowRequests/BorrowRequestStatus.cs) · [DeviceStatus.cs](https://github.com/n1giahuy/lab-booking/blob/df096636c36c7883ddce8117383ae825c4d8b1d1/backend/src/LabBooking.Domain/Devices/DeviceStatus.cs) |
| Lưu trữ và ERD | [LabBookingDbContext.cs](https://github.com/n1giahuy/lab-booking/blob/df096636c36c7883ddce8117383ae825c4d8b1d1/backend/src/LabBooking.Infrastructure/Booking/Persistence/LabBookingDbContext.cs) · [AuthDbContext.cs](https://github.com/n1giahuy/lab-booking/blob/df096636c36c7883ddce8117383ae825c4d8b1d1/backend/src/LabBooking.Infrastructure/Identity/Persistence/AuthDbContext.cs) · [lab-booking-erd.drawio](https://github.com/n1giahuy/lab-booking/blob/df096636c36c7883ddce8117383ae825c4d8b1d1/docs/erd/lab-booking-erd.drawio) |
| Sự kiện xét duyệt và thông báo | [BorrowRequestReviewLogHandler.cs](https://github.com/n1giahuy/lab-booking/blob/df096636c36c7883ddce8117383ae825c4d8b1d1/backend/src/LabBooking.Infrastructure/Approval/Events/BorrowRequestReviewLogHandler.cs) · [RequestChangeNotifications.cs](https://github.com/n1giahuy/lab-booking/blob/df096636c36c7883ddce8117383ae825c4d8b1d1/backend/src/LabBooking.Infrastructure/Booking/Persistence/RequestChangeNotifications.cs) |

### Phạm vi minh họa

- UC2 có hình use case và hoạt động trong tài liệu đã kiểm tra. Khi hiển thị nhóm sơ đồ UC2, dùng đúng hai hình này.
- Bản báo cáo được đối chiếu có ảnh Chương 6 cho các màn hình ở Hình 32–42. Các mục tạo yêu cầu và thao tác gia hạn được trình bày theo use case và mã nguồn. Khi có ảnh riêng đã xác minh, có thể bổ sung vào trang tương ứng.
- Bốn tình huống nên đọc cùng ca kiểm thử của repo gồm đặt lịch chồng lấn, trả thiếu rồi trả bổ sung, thiết bị hỏng trước bàn giao, và gia hạn gặp xung đột. Handbook mô tả tình huống để người đọc đối chiếu và không ghi nhận kết quả chạy kiểm thử của hệ thống.
