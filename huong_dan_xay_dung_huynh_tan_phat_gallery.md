# HƯỚNG DẪN CÁC BƯỚC XÂY DỰNG WEBSITE Gallery

*Tài liệu hướng dẫn theo cấu trúc và mã nguồn thực tế của dự án. Có thể
sử dụng để giới thiệu quy trình xây dựng website với giáo viên.*

------------------------------------------------------------------------

## 1. Giới thiệu dự án

**Ms Dung Gallery** là website trưng bày tác phẩm mỹ thuật học
đường, đồng thời cung cấp khu vực quản trị để giáo viên quản lý tác
phẩm, chủ đề và học liệu.

Website gồm hai phần:

-   **Frontend:** phần giao diện mà người dùng nhìn thấy và thao tác.
-   **Backend:** phần xử lý yêu cầu, xác thực tài khoản và làm việc với
    dữ liệu.

### Công nghệ sử dụng

  Công nghệ        Vai trò trong dự án
  ---------------- ----------------------------------------------------
  React            Xây dựng giao diện theo các thành phần (component)
  Vite             Tạo và chạy môi trường phát triển frontend
  JavaScript       Xử lý hoạt động và tương tác của website
  CSS              Thiết kế màu sắc, bố cục và giao diện
  React Router     Điều hướng giữa các trang
  Node.js          Môi trường chạy JavaScript phía máy chủ
  Express          Xây dựng backend và các API
  SQLite           Lưu trữ dữ liệu
  better-sqlite3   Kết nối và thao tác với SQLite
  Multer           Tiếp nhận tệp được tải lên
  bcryptjs         Kiểm tra mật khẩu đã được mã hóa

------------------------------------------------------------------------

## 2. Bước 1 -- Khởi tạo và chuẩn bị dự án

Trước tiên, chuẩn bị môi trường lập trình:

1.  Cài đặt Visual Studio Code để viết mã nguồn.
2.  Cài đặt Node.js và npm để chạy dự án.
3.  Tạo thư mục dự án.
4.  Khởi tạo frontend bằng Vite và React.
5.  Tạo thư mục backend riêng để xử lý dữ liệu phía máy chủ.
6.  Cài đặt các thư viện cần thiết.

Cấu trúc tổng quát:

``` text
projectlonnhat/
├── frontend/
│   ├── public/
│   └── src/
└── backend/
    ├── src/
    ├── data/
    └── uploads/
```

**Mục đích:** Tách riêng phần giao diện và phần xử lý dữ liệu để dự án
dễ quản lý, sửa chữa và phát triển.

------------------------------------------------------------------------

## 3. Bước 2 -- Xây dựng cấu trúc trang và điều hướng

Mở tệp:

`frontend/src/App.jsx`

Đây là nơi khai báo các đường dẫn chính của website bằng React Router.

Các đường dẫn hiện có:

  Đường dẫn        Nội dung
  ---------------- ------------------
  `/`              Trang chủ
  `/gallery`       Phòng tranh
  `/themes`        Chủ đề
  `/login`         Đăng nhập
  `/register`      Trang đăng ký
  `/dashboard/*`   Khu vực quản trị

Trong `App.jsx`, các trang và thành phần giao diện được kết hợp để tạo
nên website hoàn chỉnh. Navbar và Footer được hiển thị ở các trang thông
thường và ẩn trong khu vực Dashboard.

**Cách giới thiệu:** "Sau khi khởi tạo dự án, em thiết lập các đường dẫn
để người dùng có thể chuyển đổi giữa trang chủ, phòng tranh, chủ đề,
đăng nhập và khu vực quản trị."

------------------------------------------------------------------------

## 4. Bước 3 -- Xây dựng các thành phần giao diện trang chủ

Mở thư mục:

`frontend/src/components/layout/`

Các tệp thành phần chính:

  Tệp                      Nhiệm vụ
  ------------------------ ------------------------------
  `Navbar.jsx`             Thanh điều hướng
  `Hero.jsx`               Khu vực giới thiệu đầu trang
  `FeaturedArtworks.jsx`   Hiển thị tác phẩm nổi bật
  `ExploreGallery.jsx`     Khu vực dẫn đến phòng tranh
  `FeaturedThemes.jsx`     Hiển thị các chủ đề nổi bật
  `Footer.jsx`             Chân trang

Mỗi thành phần có thể có tệp CSS riêng để định dạng giao diện.

Các thành phần được ghép lại trong `App.jsx` theo thứ tự:

``` text
Navbar
  ↓
Hero
  ↓
FeaturedArtworks
  ↓
ExploreGallery
  ↓
FeaturedThemes
  ↓
Footer
```

**Mục đích:** Chia giao diện thành các phần nhỏ, dễ viết, dễ kiểm tra và
tái sử dụng.

------------------------------------------------------------------------

## 5. Bước 4 -- Xây dựng trang Phòng tranh

Mở tệp:

`frontend/src/pages/GalleryPage.jsx`

Trang Phòng tranh thực hiện các công việc:

1.  Gửi yêu cầu đến API để lấy danh sách tác phẩm.
2.  Nhận dữ liệu tác phẩm từ backend.
3.  Hiển thị hình ảnh và thông tin tác phẩm.
4.  Cho phép lọc tác phẩm theo chủ đề.
5.  Cho phép mở ảnh lớn bằng component `ArtworkLightbox`.

Tệp giao diện:

`frontend/src/pages/GalleryPage.css`

Ảnh tác phẩm được lưu trong hệ thống upload của backend và được cung cấp
cho frontend thông qua đường dẫn máy chủ.

**Cách giới thiệu:** "Trang Phòng tranh lấy dữ liệu từ API, hiển thị các
tác phẩm và hỗ trợ lọc theo chủ đề. Người xem có thể mở ảnh lớn để quan
sát tác phẩm rõ hơn."

------------------------------------------------------------------------

## 6. Bước 5 -- Xây dựng trang Chủ đề

Mở tệp:

`frontend/src/pages/ThemesPage.jsx`

Trang này lấy danh sách chủ đề và tác phẩm từ API, sau đó hiển thị theo
dạng accordion.

Bốn chủ đề hiện có:

1.  Thiết kế thời trang.
2.  Thiết kế bìa sách.
3.  Vẽ tĩnh vật chì.
4.  Tranh vẽ chủ đề tự do.

Khi người dùng mở một chủ đề, website hiển thị thông tin và tác phẩm
thuộc chủ đề đó.

**Mục đích:** Giúp người xem tìm kiếm và khám phá tác phẩm theo từng
nhóm nội dung.

------------------------------------------------------------------------

## 7. Bước 6 -- Xây dựng chức năng đăng nhập

Frontend:

`frontend/src/pages/LoginPage.jsx`

Backend:

`backend/src/routes/auth.js`

Quy trình đăng nhập:

1.  Giáo viên nhập thông tin vào biểu mẫu.
2.  Frontend gửi yêu cầu `POST /api/auth/login`.
3.  Backend tìm tài khoản trong database.
4.  Backend kiểm tra mật khẩu bằng bcryptjs.
5.  Nếu thông tin hợp lệ và tài khoản có quyền giáo viên, backend tạo
    phiên đăng nhập.
6.  Frontend nhận kết quả và cho phép giáo viên truy cập khu vực phù
    hợp.

Trong phiên bản hiện tại, đăng ký công khai đã bị tắt; API đăng ký trả
về trạng thái từ chối.

**Mục đích:** Bảo vệ khu vực quản trị và chỉ cho phép tài khoản giáo
viên được cấp quyền sử dụng.

------------------------------------------------------------------------

## 8. Bước 7 -- Xây dựng Backend và các API

Mở tệp:

`backend/src/server.js`

Tệp này khởi tạo máy chủ Express, cấu hình CORS, session và kết nối các
nhóm API.

Các tệp route chính:

  -----------------------------------------------------------------------
  Tệp                                 Chức năng
  ----------------------------------- -----------------------------------
  `backend/src/routes/auth.js`        Đăng nhập, đăng xuất và kiểm tra
                                      phiên

  `backend/src/routes/artworks.js`    Lấy, thêm, sửa và xóa tác phẩm

  `backend/src/routes/themes.js`      Lấy, thêm, sửa và xóa chủ đề

  `backend/src/routes/resources.js`   Lấy danh sách, tải lên, xem, tải
                                      xuống và xóa học liệu
  -----------------------------------------------------------------------

Các API nhận yêu cầu từ frontend, xử lý dữ liệu và trả kết quả về.

**Mục đích:** Tách phần xử lý dữ liệu khỏi giao diện, giúp nhiều trang
có thể sử dụng chung nguồn dữ liệu.

------------------------------------------------------------------------

## 9. Bước 8 -- Xây dựng cơ sở dữ liệu SQLite

Tệp khởi tạo database:

`backend/src/config/database.js`

Database chính:

`backend/data/gallery.db`

Các bảng dữ liệu quan trọng:

  Bảng          Dữ liệu lưu trữ
  ------------- ------------------------------------------------------
  `users`       Tài khoản và quyền người dùng
  `themes`      Tên và thông tin chủ đề
  `artworks`    Tên tác phẩm, tác giả, chủ đề và đường dẫn ảnh
  `resources`   Tên tệp, loại tệp, dung lượng và vị trí lưu học liệu

Bảng `artworks` liên kết với bảng `themes` thông qua `theme_id`. Nhờ
vậy, mỗi tác phẩm có thể được gắn với một chủ đề.

**Mục đích:** Lưu trữ dữ liệu có tổ chức và giúp website truy xuất, cập
nhật thông tin khi cần.

**Lưu ý:** Không tự ý xóa hoặc khởi tạo lại database trong quá trình
giới thiệu hay thử nghiệm, vì có thể làm mất dữ liệu hiện có.

------------------------------------------------------------------------

## 10. Bước 9 -- Xây dựng Dashboard quản trị

Dashboard là khu vực dành cho giáo viên sau khi đăng nhập.

Các nhóm chức năng chính:

-   **Quản lý tác phẩm:** xem danh sách, thêm, chỉnh sửa và xóa tác
    phẩm.
-   **Quản lý chủ đề:** thêm, chỉnh sửa và xóa chủ đề theo quy tắc dữ
    liệu.
-   **Học liệu giáo viên:** xem danh sách học liệu, tải lên, xem hoặc
    tải xuống và xóa tài liệu.

Khi giáo viên thực hiện thao tác quản lý, frontend gửi yêu cầu đến API
tương ứng. Backend kiểm tra quyền giáo viên, xử lý yêu cầu và cập nhật
dữ liệu.

Middleware kiểm tra quyền:

`backend/src/middleware/requireTeacher.js`

**Mục đích:** Giúp giáo viên quản lý nội dung website mà không cần thao
tác trực tiếp với database.

------------------------------------------------------------------------

## 11. Bước 10 -- Tích hợp học liệu giáo viên

Các tệp học liệu được lưu trong khu vực upload của backend.

Thư mục học liệu đã nhập:

`backend/uploads/resources/import/kho học liệu bài học/`

Hệ thống sử dụng API `/api/resources` để quản lý metadata và truy cập
tệp.

Các thao tác chính:

1.  Tải tệp lên máy chủ.
2.  Lưu thông tin tệp vào bảng `resources`.
3.  Hiển thị danh sách học liệu trong Dashboard.
4.  Cho phép xem trực tiếp các định dạng được hỗ trợ như PDF và hình
    ảnh.
5.  Cho phép tải xuống các tài liệu.
6.  Xóa tài liệu khi có quyền và xác nhận thao tác.

Theo bản kiểm tra dự án, kho học liệu đã nhập có 47 tệp. Các tệp gốc và
cấu trúc thư mục được giữ lại.

**Mục đích:** Tập trung tài liệu phục vụ giảng dạy tại một khu vực để
giáo viên thuận tiện quản lý và sử dụng.

------------------------------------------------------------------------

## 12. Bước 11 -- Kết nối Frontend, Backend và Database

Luồng hoạt động chung:

``` text
Người dùng thao tác trên website
             ↓
      Frontend (React)
             ↓
       Gửi yêu cầu API
             ↓
      Backend (Express)
             ↓
       Xử lý dữ liệu
             ↓
       Database (SQLite)
             ↓
      Trả kết quả về API
             ↓
    Frontend cập nhật giao diện
```

Ví dụ: Khi giáo viên thêm một tác phẩm:

1.  Giáo viên nhập thông tin và chọn ảnh trong Dashboard.
2.  Frontend gửi dữ liệu đến API tác phẩm.
3.  Backend kiểm tra phiên đăng nhập và dữ liệu.
4.  Backend lưu thông tin vào SQLite và xử lý tệp ảnh.
5.  API trả kết quả.
6.  Frontend cập nhật danh sách tác phẩm.

------------------------------------------------------------------------

## 13. Bước 12 -- Kiểm thử và hoàn thiện

Sau khi xây dựng các chức năng, tiến hành kiểm tra:

-   Trang chủ hiển thị đầy đủ các khu vực.
-   Các đường dẫn chuyển trang chính xác.
-   Phòng tranh lấy đúng dữ liệu và lọc được theo chủ đề.
-   Trang Chủ đề hiển thị đúng nội dung.
-   Đăng nhập giáo viên hoạt động.
-   Người chưa có quyền không thể sử dụng API quản trị.
-   Dashboard quản lý tác phẩm và chủ đề.
-   Học liệu có thể xem hoặc tải xuống theo định dạng hỗ trợ.
-   Ảnh và tài liệu không bị lỗi đường dẫn.
-   Giao diện hoạt động trên các kích thước màn hình khác nhau.

Khi phát hiện lỗi, xác định lỗi nằm ở frontend, backend hay database rồi
sửa đúng phần liên quan.

------------------------------------------------------------------------

## 14. Bước 13 -- Khởi động website để trình diễn

Cần mở hai cửa sổ Terminal riêng.

### Terminal 1 -- Khởi động Backend

``` powershell
Set-Location 'C:\Users\HUY KHANH\Desktop\projectlonnhat\backend'
npm.cmd run dev
```

Backend sử dụng cổng `5000`.

Có thể kiểm tra bằng đường dẫn:

`http://localhost:5000/api/health`

### Terminal 2 -- Khởi động Frontend

``` powershell
Set-Location 'C:\Users\HUY KHANH\Desktop\projectlonnhat\frontend'
npm.cmd run dev
```

Mở website tại:

`http://localhost:5173`

Giữ cả hai cửa sổ Terminal hoạt động trong lúc trình diễn.

------------------------------------------------------------------------

## 15. Tổng kết quy trình

Quy trình xây dựng Huỳnh Tấn Phát Gallery có thể tóm tắt thành các bước:

1.  Chuẩn bị môi trường và khởi tạo dự án.
2.  Thiết lập cấu trúc trang và điều hướng.
3.  Xây dựng giao diện trang chủ.
4.  Xây dựng Phòng tranh.
5.  Xây dựng trang Chủ đề.
6.  Xây dựng chức năng đăng nhập.
7.  Xây dựng Backend và API.
8.  Thiết kế cơ sở dữ liệu.
9.  Xây dựng Dashboard quản trị.
10. Tích hợp học liệu giáo viên.
11. Kết nối Frontend, Backend và Database.
12. Kiểm thử và hoàn thiện.
13. Khởi chạy website để sử dụng và trình diễn.

### Đoạn giới thiệu khi trình bày

"Website Huỳnh Tấn Phát Gallery được xây dựng theo từng giai đoạn. Đầu
tiên, em chuẩn bị môi trường lập trình và tạo cấu trúc dự án. Tiếp theo,
em xây dựng giao diện bằng React, thiết lập các trang và chức năng điều
hướng. Sau đó, em phát triển backend bằng Node.js và Express, sử dụng
SQLite để lưu trữ dữ liệu. Khi hai phần được kết nối thông qua API, em
tiếp tục xây dựng Dashboard để giáo viên quản lý tác phẩm, chủ đề và học
liệu. Cuối cùng, em kiểm thử các chức năng, sửa lỗi và khởi chạy
website."

------------------------------------------------------------------------

## Ghi chú khi sử dụng tài liệu

-   Tài liệu này mô tả quy trình theo cấu trúc dự án và bản tổng kết mã
    nguồn được cung cấp.
-   Tên tệp và đường dẫn được ghi để người trình bày có thể mở code minh
    họa trực tiếp.
-   Một số chi tiết giao diện hoặc trạng thái chức năng có thể thay đổi
    nếu mã nguồn tiếp tục được cập nhật.
-   Khi trình bày, nên mở website và minh họa từng chức năng tương ứng
    với bước đang giới thiệu.
