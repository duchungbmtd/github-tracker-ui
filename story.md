Tôi mô tả lại nổi đau, khó khăn và giải pháp mà tôi đang hướng đến, sau đó bạn verify lại tài liệu này xem có đúng như những gì tôi mô tả không nhé.

Ngữ cảnh ban đầu xuất phát từ việc sử dụng AI, khi dùng AI Agent để sync code, tôi luôn phải nhờ AI thực hiện phân tích toàn bộ source code để cung cấp ngữ cảnh trước khi thực hiện các yêu cầu.
Công việc này được lặp đi lặp lại mỗi khi mở conversation mới, do đó tôi đã thực hiện nhờ AI output document của dự án dựa trên source code.

Tuy nhiên, vấn đề phát sinh tiếp theo là source code luôn thay đổi bởi vì trên cùng 1 source code, team Việt Nam và Nhật Bản (LY) cùng thực hiện maintain và phát triển tính năng nên document mà tôi sinh ra luôn bị outdate. Do đó, sơ khai ban đầu của ứng dụng này chỉ là thực hiện sync tài liệu khi có commit mới, để làm context cho AI Agent.

Ngoài việc sync code, vì có phía bên JP cũng thực hiện việc phát triển song song, một số xử lý phía JP thực hiện, team Vietnam không nắm bắt được, do đó tôi nảy sinh ra ý tưởng với mỗi commit phát sinh cho default branch, thì thực hiện sử dụng Github CLI lấy file change và nội dung change, kết hợp với document đã đồng bộ từ source code để tổng hợp lại toàn bộ thay đổi của PR đó dưới dạng business, sau đó gửi lên Slack để các team phát triển có thể nắm bắt được thay đổi.

Tiếp theo, sau khi nắm bắt được các thay đổi từ các commit, tôi suy nghĩ sâu hơn về việc tổng hợp các thay đổi từ PR, tuy nhiên, output tổng hợp này phục vụ cho điều gì, tôi đã suy nghĩ khá nhiều, sau đó 1 ý tưởng chợt lóe ra, sử dụng thêm phần document của dự án, các thay đổi từ PR và requirement yêu cầu phát sinh để đánh giá xem tiến độ và chất lượng công việc, từ đó đưa ra các đánh giá, nhận xét.

Điều này hỗ trợ khá nhiều trong giai đoạn phát triển, ví dụ như Leader có thể theo dõi trạng thái hoàn thành task của các member.
Các member có thể xác định được mình có đang đối ứng theo requirement không.