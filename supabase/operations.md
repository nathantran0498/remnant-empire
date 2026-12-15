# Vận hành máy chủ ROTE

## Phát hành

- Cài mới theo thứ tự `setup.sql`, `time.sql`, `arena.sql`, `friends.sql`, `party.sql`, `release.sql`, `session.sql`, `rename.sql`, `operations.sql`. Chạy `setup.sql` đúng một lần.
- Máy chủ đã có đủ SQL trước bản này chỉ cần `operations.sql` rồi `publish.sql`. Sao lưu database trước khi cập nhật. Chỉ kích hoạt khi cả hai địa chỉ web đã trả đúng mã `data-release` trong HTML. Chuyển phiên bản theo quy tắc hoàn cọc và hủy trận cũ của `publish_build`.
- Khi thay đổi dữ liệu phần thưởng, quái, trang bị hoặc giá, chạy `node scripts/economy-rules.mjs` từ thư mục gốc. Kiểm tra bằng `node scripts/economy-rules.mjs --check` và cập nhật lại `operations.sql`. Nếu chạy lại `release.sql`, chạy lại `operations.sql` sau cùng để giữ thông báo.
- Điểm danh, quà ngẫu nhiên, tiến độ nhiệm vụ, giá bán, giới hạn thưởng giao chiến, đồ trấn phái và lệnh bài được kiểm tra theo từng lần lưu. Máy chủ giữ lần rút quà chưa nhận và đánh dấu chốt, rương của từng thành viên. Game vẫn xử lý diễn biến chiến đấu, nhặt nguyên liệu và một phần quay đồ trên thiết bị. Các kiểm tra giới hạn chưa xác minh được toàn bộ diễn biến trận.
- Bản thử nghiệm vẫn dùng dữ liệu riêng. Nhân vật mới trên máy chủ chính khởi tạo Lv1 với 100 Relz. Việc đưa bản lưu cũ từ máy lên cần quản trị viên kiểm tra.

## Thông báo

Trong Supabase SQL Editor, chọn một lệnh phù hợp bên dưới. Giờ hiển thị dựa trên máy chủ. Thông báo bảo trì được ưu tiên, rồi tới tin mới nhất. Người chơi có thể ẩn thông báo. Tin không khóa game. Khi sửa nội dung, tạo tin mới để người đã ẩn tin cũ vẫn nhận được.

```sql
insert into rote_private.notices(kind,message,ends)
values ('update','Bản cập nhật đã sẵn sàng. Chúc bạn chơi vui!',now()+interval '2 hours')
returning id;
```

```sql
insert into rote_private.notices(kind,message,starts,ends)
values ('maintenance','Máy chủ bảo trì từ 04:00 đến 04:30 ngày 20/01/2027.',
        '2027-01-19 20:00+07','2027-01-20 04:30+07')
returning id;
```

Kết thúc sớm một tin đang hiển thị bằng mã vừa nhận.

```sql
update rote_private.notices set ends=now()
where id='<UUID thông báo>' and starts<now() and ends>now();
```

## Sao lưu và khôi phục

Chỉ thao tác từ SQL Editor với quyền quản trị. Bản sao nằm cùng database trong schema riêng và sẽ bị xóa khi tài khoản bị xóa. Để phòng mất cả database, cần thêm bản sao lưu bên ngoài.

Có bản đầu khi cài đặt và bản trước lần ghi đầu tiên khi bản sao trước đã đủ 6 giờ. Khi bật extension pg_cron, tác vụ chạy vào 03, 09, 15 và 21 giờ UTC, bỏ qua bản không đổi, giữ các bản trong 14 ngày và bản mới nhất. Nếu chưa bật, bật Cron trong Supabase rồi chạy lại operations.sql. Khi thiếu Cron, việc chụp và dọn bản cũ dựa vào lượt lưu. Kiểm tra bằng hai lệnh sau, lệnh thứ hai chỉ dùng khi đã bật Cron.

```sql
select exists(select from pg_extension where extname='pg_cron') as cron_enabled;
select jobname, schedule, active from cron.job where jobname='rote-character-backup';
```

Để xem các bản đã lưu, thay mã nhân vật đầy đủ gồm cả 4 chữ số.

```sql
select p.player, p.handle, s.revision as current_revision, b.revision as backup_revision,
 b.captured at time zone 'Asia/Ho_Chi_Minh' as vietnam_time,
 b.data#>>'{character,level}' as level, b.data#>>'{character,relz}' as relz
from rote_private.players p join public.rote_saves s on s.user_id=p.player
join rote_private.backups b on b.player=p.player
where p.handle='<Tên#1234>' order by b.captured desc;
```

Chỉ khôi phục khi đã xác nhận đúng nhân vật, bản sao và phần tiến trình sẽ mất. Yêu cầu người chơi rời tổ đội và đăng xuất. Nếu mất mạng, chờ tối thiểu 90 giây. Chọn bản ngoài trận và tổ đội. Thay UUID, 123 và 456 lần lượt bằng `player`, `backup_revision`, `current_revision`. Hàm tự giữ lại bản hiện tại và trả về mã phiên bản mới. Tên, bảng đấu trường, mốc thưởng mùa, lịch điểm danh và nhiệm vụ ngày giữ theo dữ liệu hiện tại để hạn chế nhận lại. Số dư và túi đồ trở về thời điểm bản sao, nên kiểm tra riêng những quà nhận sau thời điểm đó.

```sql
select rote_private.restore_character('<UUID người chơi>',123,456);
```

## Dashboard Developer

- Sau khi đã có hệ thống tổ đội và vận hành, chạy lại `party.sql`, kế tiếp `developer.sql`, rồi `balance-fields.sql`. Gói cài đặt chia danh mục này thành ba phần Class, Đồng hành, Quái vật để dán lần lượt trên SQL Editor. Các lệnh này giữ nguyên các bản chỉnh đã lưu.
- Chạy tệp kích hoạt riêng lần đầu. Tệp này chứa mã kiểm tra bcrypt, cần giữ riêng và không đưa lên Git hoặc host. Tài khoản Developer dùng form đăng nhập chung và phiên riêng dài 4 giờ. Đăng nhập lại sẽ đóng quyền ghi của phiên cũ. Khi cần thu hồi, người quản trị SQL có thể chạy `update rote_private.dev_access set token_hash=null,expires=null where singleton is true;`. Để đổi mật khẩu, thay cột `verifier` bằng mã bcrypt mới tương thích pgcrypto và thu hồi phiên cùng lúc.
- Khi cập nhật kỹ năng trong mã nguồn, chạy `node scripts/balance-rules.mjs`, kiểm tra `node scripts/balance-rules.mjs --check` và cập nhật danh mục SQL trước khi phát hành. Thay đổi chỉ số từ Dashboard chỉ cần xác nhận lưu. Dùng **Về mặc định** rồi xác nhận để gỡ các chỉnh sửa của mục đang mở.
- Chơi thử dùng kho và nhân vật thử trên trình duyệt. **Xác nhận lưu** trong Dev Tool thay đổi thông số dùng chung. Bản xem trước chưa tính đồ và nội tại đã học. Quái cùng mã ở nhiều khu vực dùng chung thông số. Mức tăng tự đặt cho quái áp dụng đều từ cấp thấp nhất, để mặc định giữ đường cong gốc. Các ô năng lượng và sát thương áp dụng cho đúng bậc đang chỉnh.
- Game kiểm tra thay đổi mỗi 10 giây khi tab đang mở, khi quay lại tab, kết nối lại và lúc kết thúc giao chiến. Tổ đội lấy cùng phiên bản tại lúc bắt đầu mỗi trận. Giữ lịch sử trong `rote_private.tuning` để có thể tải lại đúng dữ liệu của trận chưa kết thúc. Không chạy `publish.sql` cho một lần sửa thông số trong Dashboard.
