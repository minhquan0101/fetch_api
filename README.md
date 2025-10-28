### 1. Sự khác nhau về thời điểm dữ liệu xuất hiện:

- **/carts/static (Static Rendering with ISR 60s)**:

  - Dữ liệu xuất hiện gần như ngay lập tức sau khi trang được tải.
  - Dữ liệu được fetch tại thời điểm build hoặc lần truy cập đầu tiên. Sau đó, nó được lưu trong cache và được phân phát dưới dạng HTML tĩnh.
  - Quá trình `revalidate` diễn ra ở background sau 60 giây, cập nhật dữ liệu mà không làm gián đoạn trải nghiệm người dùng ngay lập tức.

- **/carts/dynamic (Dynamic Rendering - SSR)**:

  - Dữ liệu xuất hiện sau một khoảng thời gian chờ ngắn, vì mỗi request đều kích hoạt server fetch dữ liệu và render trang.
  - Người dùng sẽ thấy một trang HTML đầy đủ với dữ liệu mới nhất được tạo ra trên server cho mỗi lần tải.

- **/carts/client (Client-side Rendering - CSR)**:
  - Ban đầu, trang tải rất nhanh nhưng không có dữ liệu (chỉ hiển thị "Loading carts...").
  - Dữ liệu chỉ xuất hiện sau khi JavaScript được tải, component mount trên client, và hàm `fetchCarts` được gọi và hoàn tất.

### 2. Ảnh hưởng của ISR 60s đến `/carts/static`:

- **Refresh trong <60s**: Khi refresh trang liên tục trong khoảng thời gian nhỏ hơn 60 giây, dữ liệu hiển thị sẽ **không đổi**. Điều này là do Next.js phục vụ phiên bản đã được cache của trang.
- **Refresh sau >60s**: Nếu refresh trang sau hơn 60 giây kể từ lần cuối cùng dữ liệu được cập nhật, Next.js sẽ phục vụ phiên bản cũ trong cache ngay lập tức. Sau đó, nó sẽ render lại trang ở background với dữ liệu mới (nếu API có thay đổi) và cập nhật cache. Lần truy cập tiếp theo sẽ nhận được dữ liệu mới.

### 3. Tác động của `cache/no-store` và lý do `/carts/dynamic` luôn thấy dữ liệu mới:

- Trong `/carts/dynamic`, chúng ta sử dụng `fetchCarts(false, 'no-store')` và `export const dynamic = 'force-dynamic'`.
- Tùy chọn `cache: 'no-store'` (trong `fetchCarts`) chỉ thị cho trình duyệt và các proxy không lưu trữ phản hồi của yêu cầu này. Điều này đảm bảo rằng mỗi lần `fetch` được gọi, nó sẽ gửi một yêu cầu mới đến API `dummyjson.com/carts` thay vì sử dụng một phản hồi đã được cache.
- `export const dynamic = 'force-dynamic'` đảm bảo rằng toàn bộ trang sẽ được render động trên server cho mỗi yêu cầu, ngăn chặn bất kỳ sự tối ưu hóa tĩnh nào từ Next.js.
- Kết quả là, `/carts/dynamic` luôn thực hiện một yêu cầu fetch dữ liệu mới trên server cho mỗi lần tải trang, do đó luôn hiển thị dữ liệu mới nhất từ API DummyJSON.

### 4. Trải nghiệm người dùng khi `loading` ở `/carts/client` so với server render (SSG/SSR):

- **`/carts/client` (CSR)**:
  - **Initial Load**: Người dùng thấy một "loading placeholder" (`Loading carts...`) ngay lập tức. Sau đó, dữ liệu xuất hiện.
  - **Pros**: Cảm giác tương tác nhanh hơn sau khi dữ liệu đã tải (ví dụ: tìm kiếm, sắp xếp).
  - **Cons**: Thời gian "time-to-content" ban đầu chậm hơn, có thể ảnh hưởng đến SEO và trải nghiệm người dùng ban đầu.
- **Server Render (SSG/SSR)**:
  - **Initial Load**: Người dùng thấy nội dung đầy đủ (hoặc gần đầy đủ) ngay lập tức. Dữ liệu đã có sẵn trong HTML được gửi từ server.
  - **Pros**: Tốt cho SEO, "time-to-content" nhanh, trải nghiệm người dùng tốt hơn cho lần tải đầu tiên.
  - **Cons**: SSR có thể có độ trễ nhỏ hơn SSG do server phải render cho mỗi request.

## Kiểm thử thủ công (Manual Test)

- **Refresh test**:
  - **/carts/static**: Refresh trong <60s, dữ liệu không đổi. Refresh sau >60s, dữ liệu có thể đổi nếu API thay đổi.
  - **/carts/dynamic**: Mỗi lần refresh đều là request mới, luôn thấy dữ liệu mới nhất.
  - **/carts/client**: Ban đầu thấy "Loading carts...", sau đó dữ liệu xuất hiện.
- **Search**: Gõ từ khóa vào ô tìm kiếm (ví dụ: `16` cho cart ID, `Chicken` cho product title), kết quả được lọc chính xác. Phân trang được reset về trang 1.
- **Sort**: Thử sắp xếp `desc/asc` theo `total`, `discountedTotal`, `totalProducts`. Kết quả được sắp xếp chính xác.
- **Pagination**: Chuyển trang qua lại bằng nút Prev/Next. Đảm bảo trạng thái tìm kiếm/sắp xếp được giữ nguyên.
- **Responsive**: Thu nhỏ viewport của trình duyệt. Bảng sản phẩm sẽ hiển thị thanh cuộn ngang, giúp hiển thị đầy đủ thông tin trên màn hình nhỏ.
