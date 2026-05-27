# PHỎNG VẤN KỸ THUẬT - NODEJS & REACTJS
> Tài liệu ôn tập Q&A

---

## 1. Microservice Node.js

**Q: Microservice là gì?**

A: Microservice là kiến trúc chia ứng dụng thành các service nhỏ, độc lập, mỗi service chịu trách nhiệm một nghiệp vụ cụ thể (vd: user-service, order-service, payment-service). Mỗi service có database riêng, deploy độc lập, và giao tiếp qua network.

---

**Q: Các service giao tiếp với nhau như thế nào?**

A: Có 2 hướng chính:

- **Synchronous** – REST API (HTTP/HTTPS) hoặc gRPC. Phù hợp khi cần kết quả ngay lập tức.
- **Asynchronous** – Message Queue như RabbitMQ, Kafka. Service gửi message vào queue, service khác consume. Phù hợp cho tác vụ nặng, không cần response ngay.

Trong Node.js thường dùng `axios`/`fetch` cho REST, `amqplib` cho RabbitMQ, `kafkajs` cho Kafka.

---

**Q: Điểm mạnh và điểm yếu của Microservice?**

| ✅ Điểm Mạnh | ❌ Điểm Yếu |
|---|---|
| Scale từng service riêng lẻ | Phức tạp hơn monolith |
| Team làm việc độc lập | Khó debug (cần distributed tracing) |
| Fault isolation (1 lỗi không kéo cả hệ thống) | Latency tăng do network call giữa services |
| Dễ deploy từng phần | Cần quản lý service discovery, tốn infra hơn |

---

## 2. Non-blocking I/O trong Node.js

**Q: Non-blocking I/O là gì và Node.js xử lý như thế nào?**

A: Node.js chạy single-thread với Event Loop. Khi gặp tác vụ I/O (đọc file, gọi DB, HTTP request), Node.js **không chờ** – nó đẩy tác vụ đó ra cho libuv (C++ layer) xử lý ở background, trong khi Event Loop tiếp tục xử lý các request khác. Khi I/O xong, callback/Promise được đưa vào queue và Event Loop pick up để xử lý tiếp.

```js
// ❌ Blocking (tránh dùng trong production)
const data = fs.readFileSync('file.txt');

// ✅ Non-blocking
fs.readFile('file.txt', (err, data) => {
  console.log(data);
});
// Code bên dưới chạy ngay, không chờ readFile xong
```

---

**Q: Tại sao Node.js phù hợp cho I/O-intensive nhưng không phù hợp cho CPU-intensive?**

A: Vì Event Loop single-thread – nếu có tác vụ tính toán nặng (mã hóa lớn, xử lý ảnh), nó sẽ **block Event Loop**, khiến mọi request khác phải chờ. Giải pháp: dùng `Worker Threads` hoặc tách ra service riêng.

---

## 3. Frontend React – Kiến trúc cho project lớn

**Q: Kiến trúc React như thế nào cho project lớn, tối ưu hiệu suất, dễ mở rộng?**

### Cấu trúc thư mục theo Feature (Feature-based)

```
src/
  features/
    auth/
      components/
      hooks/
      store/
      api/
    orders/
      components/
      hooks/
      store/
      api/
  shared/
    components/   # Button, Input, Modal dùng chung
    hooks/
    utils/
```

### State Management

- **Server state** → React Query / TanStack Query (cache, refetch, loading state tự động)
- **Client state** → Zustand hoặc Redux Toolkit (tránh prop drilling)

### Code Splitting & Lazy Loading

```js
const OrderPage = React.lazy(() => import('./features/orders/OrderPage'));
```

→ Chỉ load bundle khi user vào trang đó, giảm initial load time.

### Performance Optimization

- `React.memo`, `useMemo`, `useCallback` để tránh re-render không cần thiết
- Virtualize list dài với `react-virtual` hoặc `react-window`
- Image lazy loading và code splitting theo route

---

## 4. Trình bày kiến trúc hệ thống

**Q: Kiến trúc hệ thống của em trông như thế nào?**

A (gợi ý trả lời theo dự án thực tế):

> *"Hệ thống em làm gồm Frontend React, giao tiếp với Backend qua REST API. Backend chia thành các module theo domain. Database dùng [PostgreSQL/MongoDB]. Deploy trên [AWS/GCP/VPS]. Em có áp dụng [JWT auth / Redis cache / message queue nếu có]."*

---

## 5. Thiết kế FE → BE khi import file data lớn

**Q: Nếu user upload 1 file CSV/Excel lớn (vài trăm MB, hàng triệu dòng), thiết kế như thế nào?**

A: Không xử lý đồng bộ – cần thiết kế **async pipeline**:

```
FE  -->  upload file lên S3/storage  -->  gọi API trigger job
BE  -->  nhận request  -->  đẩy job vào Queue (BullMQ/Kafka)
Worker  -->  consume job  -->  xử lý từng batch (chunk)  -->  lưu DB
FE  -->  polling hoặc WebSocket  -->  hiển thị trạng thái tiến độ
```

### Chi tiết từng bước

- **FE** dùng multipart upload hoặc upload thẳng lên S3 (presigned URL) để không tốn bandwidth qua BE
- **BE** không đọc toàn bộ file vào RAM – dùng stream (`fs.createReadStream` + `csv-parser`)
- Xử lý theo **batch** (vd: 1000 rows/lần) để tránh timeout và memory overflow
- Trả về `jobId` ngay lập tức, FE poll `/job/:id/status` hoặc dùng WebSocket để hiển thị progress bar

---

*Chúc bạn phỏng vấn thành công! 🚀*
