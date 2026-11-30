// Lộ trình: thứ tự trong LESSONS = thứ tự học. File nội dung: src/lessons/<slug>.html
export const PHASES = [
  { id: 0, name: 'Khởi động', color: '#64748b', desc: 'Serverless là gì, kiến trúc Amplify + Cognito + API Gateway + Lambda + RDS, chuẩn bị tài khoản AWS và công cụ trên Windows.' },
  { id: 1, name: 'Python cho Lambda', color: '#3776ab', desc: 'Đủ Python để viết backend: cú pháp, venv, kiểu dữ liệu, typing, pydantic, xử lý lỗi, logging.' },
  { id: 2, name: 'Lambda và API', color: '#ec7211', desc: 'Lambda chạy thế nào, hàm đầu tiên, API Gateway, tổ chức code một API thật, Powertools.' },
  { id: 3, name: 'Dữ liệu với RDS', color: '#059669', desc: 'VPC, security group, RDS Proxy, Secrets Manager, viết SQL từ Python, kết nối RDS từ máy Windows, migration.' },
  { id: 4, name: 'Cognito và Angular', color: '#dc2626', desc: 'Đăng nhập bằng Cognito, bảo vệ API bằng token, phân quyền theo nhóm, Angular gọi API qua Amplify.' },
  { id: 5, name: 'Đóng gói, deploy, vận hành', color: '#7c3aed', desc: 'Đóng gói thư viện trên Windows, SAM, Amplify Gen 1 / Gen 2, test, CI/CD, giám sát, hiệu năng, bảo mật.' },
  { id: 6, name: 'Dự án thật', color: '#0f766e', desc: 'Xây trọn một hệ thống từ A đến Z và cách bắt nhịp nhanh với dự án Amplify có sẵn.' },
];

export const LESSONS = [
  {
    slug: 'lo-trinh', phase: 0, mins: 30,
    title: 'Serverless và kiến trúc dự án của bạn',
    desc: 'Một request từ Angular đi qua Amplify, Cognito, API Gateway, Lambda tới RDS ra sao, mỗi mảnh làm gì, và lộ trình học này dẫn bạn đi thế nào.',
    goals: ['Vẽ lại được kiến trúc Amplify + Cognito + API Gateway + Lambda + RDS', 'Biết mỗi dịch vụ chịu trách nhiệm gì và lỗi thường nằm ở đâu', 'Biết serverless khác server truyền thống ở những điểm nào'],
  },
  {
    slug: 'aws-nen-tang', phase: 0, mins: 45,
    title: 'Tài khoản AWS, IAM và AWS CLI trên Windows',
    desc: 'Region, IAM user / role / policy, đăng nhập bằng IAM Identity Center (SSO), cài AWS CLI, profile, kiểm tra quyền, những thứ cần xin quyền khi vào dự án.',
    goals: ['Cài và cấu hình AWS CLI trên Windows với nhiều profile', 'Đọc hiểu một IAM policy', 'Biết cần xin team những quyền gì'],
  },
  {
    slug: 'python-co-ban', phase: 1, mins: 60,
    title: 'Python nhanh cho người đã biết TypeScript',
    desc: 'Cài Python trên Windows, venv, pip, cú pháp, list / dict, hàm, class, module, đối chiếu từng thứ với TypeScript.',
    goals: ['Cài Python và tạo venv trên Windows', 'Viết được hàm, class, xử lý list / dict thành thạo', 'Hiểu import và cấu trúc package Python'],
  },
  {
    slug: 'python-backend', phase: 1, mins: 60,
    title: 'Python viết backend: typing, pydantic, lỗi, logging',
    desc: 'Type hints, dataclass, pydantic để kiểm tra dữ liệu vào, JSON, datetime và múi giờ, Decimal cho tiền, exception, logging, decorator, context manager.',
    goals: ['Kiểm tra body request bằng pydantic', 'Xử lý ngày giờ, tiền, JSON không sai', 'Hiểu decorator để đọc code Powertools'],
  },
  {
    slug: 'lambda-hoat-dong', phase: 2, mins: 45,
    title: 'Lambda chạy thế nào',
    desc: 'Handler, event, context, môi trường thực thi, cold start và warm start, giới hạn, concurrency, cách tính tiền, những thứ dùng lại được giữa các lần gọi.',
    goals: ['Giải thích cold start và cách giảm nó', 'Biết code nào nên đặt ngoài handler', 'Nhớ các giới hạn quan trọng của Lambda'],
  },
  {
    slug: 'ham-dau-tien', phase: 2, mins: 45,
    title: 'Hàm Lambda đầu tiên: Console, CLI và log',
    desc: 'Tạo hàm trên Console, test event, xem log CloudWatch, biến môi trường, rồi làm lại toàn bộ bằng AWS CLI từ PowerShell.',
    goals: ['Tạo, chạy, sửa một hàm Lambda Python', 'Deploy bằng AWS CLI từ Windows', 'Đọc log CloudWatch để gỡ lỗi'],
  },
  {
    slug: 'api-gateway', phase: 2, mins: 60,
    title: 'API Gateway + Lambda: từ request tới response',
    desc: 'REST API và HTTP API, proxy integration, cấu trúc event, trả response đúng định dạng, path / query / body, CORS, mã lỗi, giới hạn 29 giây.',
    goals: ['Đọc mọi thông tin request từ event', 'Trả response và CORS đúng để Angular gọi được', 'Biết khác nhau giữa REST API và HTTP API'],
  },
  {
    slug: 'to-chuc-code', phase: 2, mins: 60,
    title: 'Tổ chức code một API Lambda thật',
    desc: 'Một hàm mỗi route hay một hàm cho cả API, router, tách handler / service / repository, kiểm tra dữ liệu, xử lý lỗi thống nhất, cấu trúc thư mục.',
    goals: ['Chọn được cách chia hàm phù hợp', 'Viết API CRUD có router, validation, lỗi chuẩn', 'Tổ chức code dễ test, dễ đọc'],
  },
  {
    slug: 'powertools', phase: 2, mins: 50,
    title: 'Powertools for AWS Lambda (Python)',
    desc: 'Logger có cấu trúc, Tracer, Metrics, Event Handler, Parameters / Secrets, Idempotency, Batch, Validation. Bộ công cụ mà gần như mọi dự án Lambda Python dùng.',
    goals: ['Dùng APIGatewayRestResolver thay router tự viết', 'Log có correlation id, đo metrics', 'Đọc secret có cache, chống xử lý trùng'],
  },
  {
    slug: 'vpc-rds', phase: 3, mins: 60,
    title: 'Mạng cho RDS: VPC, security group, Lambda trong VPC',
    desc: 'VPC, subnet public / private, security group, vì sao Lambda phải vào VPC để gặp RDS, NAT và VPC endpoint, RDS Proxy, Secrets Manager.',
    goals: ['Đọc được sơ đồ mạng của dự án', 'Cấu hình Lambda vào VPC và nối được RDS', 'Gỡ lỗi timeout khi kết nối database'],
  },
  {
    slug: 'python-postgres', phase: 3, mins: 60,
    title: 'Lambda nói chuyện với RDS: kết nối, truy vấn, transaction',
    desc: 'Chọn driver (psycopg, pg8000, PyMySQL), mở kết nối ngoài handler, truy vấn có tham số, transaction, phân trang, xử lý mất kết nối, SQLAlchemy.',
    goals: ['Viết repository truy vấn RDS an toàn', 'Quản lý kết nối đúng kiểu Lambda', 'Dùng transaction cho thao tác nhiều bước'],
  },
  {
    slug: 'rds-tu-windows', phase: 3, mins: 50,
    title: 'Kết nối RDS từ máy Windows',
    desc: 'Vì sao không kết nối thẳng được, SSM port forwarding, SSH tunnel qua bastion, DBeaver / pgAdmin / psql trên Windows, chạy code Lambda ở máy với database thật.',
    goals: ['Mở đường hầm từ Windows tới RDS private', 'Kết nối DBeaver và psql vào RDS', 'Chạy thử handler ở máy với database dev'],
  },
  {
    slug: 'migration-du-lieu', phase: 3, mins: 50,
    title: 'Migration, dữ liệu mẫu và tối ưu truy vấn',
    desc: 'Quản lý thay đổi schema bằng Alembic hoặc file SQL đánh số, chạy migration ở đâu khi dùng Lambda, seed dữ liệu, index, EXPLAIN, N+1.',
    goals: ['Viết và chạy migration an toàn', 'Thêm index đúng chỗ', 'Không làm sập database khi deploy'],
  },
  {
    slug: 'cognito', phase: 4, mins: 55,
    title: 'Cognito: user pool, token và nhóm',
    desc: 'User pool, app client, ID token / access token / refresh token, JWT bên trong có gì, nhóm, thuộc tính tuỳ chỉnh, Lambda trigger, Identity pool khác gì user pool.',
    goals: ['Đọc được JWT của Cognito', 'Biết khi nào dùng ID token, khi nào access token', 'Viết Lambda trigger sau khi đăng ký'],
  },
  {
    slug: 'phan-quyen-api', phase: 4, mins: 55,
    title: 'Bảo vệ API: authorizer, claims và phân quyền',
    desc: 'Cognito authorizer, JWT authorizer, IAM authorization của Amplify, đọc user trong Lambda, phân quyền theo nhóm và theo dữ liệu, đồng bộ user vào RDS.',
    goals: ['Lấy được user hiện tại trong mọi kiểu authorizer', 'Chặn người dùng xem dữ liệu của người khác', 'Đồng bộ user Cognito với bảng users'],
  },
  {
    slug: 'angular-amplify', phase: 4, mins: 55,
    title: 'Angular gọi API Lambda qua Amplify',
    desc: 'Cấu hình Amplify trong Angular, đăng nhập, lấy token, HttpInterceptor gắn Authorization, gọi API bằng Amplify REST, xử lý 401 / 403 / CORS.',
    goals: ['Gọi API có xác thực từ Angular', 'Hiểu lỗi CORS và sửa ở đúng phía', 'Đọc được code FE của dự án'],
  },
  {
    slug: 'dong-goi', phase: 5, mins: 55,
    title: 'Đóng gói thư viện trên Windows: zip, layer, container',
    desc: 'Vì sao pip install trên Windows làm Lambda lỗi, cài wheel Linux, tạo zip đúng, Lambda layer, container image, x86_64 và arm64.',
    goals: ['Đóng gói hàm có thư viện C (psycopg) từ Windows', 'Tạo và dùng layer', 'Biết khi nào dùng container image'],
  },
  {
    slug: 'sam', phase: 5, mins: 60,
    title: 'Hạ tầng dạng code với AWS SAM',
    desc: 'template.yaml, sam build, sam local trên Windows, sam deploy, nhiều môi trường, tham số, output. So sánh nhanh với CDK, Serverless Framework, Terraform.',
    goals: ['Mô tả API + Lambda + quyền bằng SAM', 'Chạy API ở máy bằng sam local', 'Deploy nhiều môi trường an toàn'],
  },
  {
    slug: 'amplify-backend', phase: 5, mins: 60,
    title: 'Lambda Python trong dự án Amplify (Gen 1 và Gen 2)',
    desc: 'Nhận biết Gen 1 hay Gen 2, thêm hàm Python, REST API, môi trường, amplify push / sandbox, cho Lambda Amplify vào VPC để gặp RDS, Amplify Hosting cho Angular.',
    goals: ['Biết dự án của mình dùng Amplify thế hệ nào', 'Thêm và deploy một Lambda Python trong Amplify', 'Không phá môi trường của đồng đội'],
  },
  {
    slug: 'test', phase: 5, mins: 55,
    title: 'Test Lambda: pytest, moto, database thật, debug',
    desc: 'Test handler bằng event mẫu, fixture, mock AWS bằng moto, test với Postgres thật trong Docker, sam local invoke, debug từng dòng trong VS Code.',
    goals: ['Viết unit test và integration test cho handler', 'Mock dịch vụ AWS', 'Debug Lambda ở máy'],
  },
  {
    slug: 'ci-cd', phase: 5, mins: 50,
    title: 'Nhiều môi trường và CI/CD',
    desc: 'dev / staging / prod, cấu hình theo môi trường, GitHub Actions với OIDC (không lưu access key), version và alias, triển khai dần, rollback.',
    goals: ['Dựng pipeline test và deploy tự động', 'Deploy không cần access key lưu trong CI', 'Rollback nhanh khi có sự cố'],
  },
  {
    slug: 'giam-sat', phase: 5, mins: 55,
    title: 'Giám sát và gỡ lỗi production',
    desc: 'CloudWatch Logs Insights, metrics và alarm quan trọng, X-Ray, đọc một sự cố từ đầu đến cuối, bảng lỗi hay gặp và cách xử lý.',
    goals: ['Tìm ra request lỗi trong vài phút', 'Đặt alarm có ý nghĩa', 'Gỡ được các lỗi Lambda phổ biến'],
  },
  {
    slug: 'hieu-nang-chi-phi', phase: 5, mins: 45,
    title: 'Hiệu năng và chi phí',
    desc: 'Đo và giảm cold start, chọn memory, provisioned concurrency, SnapStart, giới hạn kết nối RDS, ước tính hoá đơn, những cái bẫy làm tiền tăng vọt.',
    goals: ['Giảm độ trễ API', 'Chọn cấu hình memory theo số đo', 'Ước tính chi phí hằng tháng'],
  },
  {
    slug: 'bat-dong-bo', phase: 5, mins: 55,
    title: 'Việc chạy nền: SQS, EventBridge, S3, Step Functions',
    desc: 'Đưa việc chậm ra khỏi API, SQS + DLQ, xử lý theo lô, việc chạy theo lịch, upload file lên S3 bằng presigned URL, xử lý file sau upload.',
    goals: ['Biết khi nào cần hàng đợi', 'Xử lý lỗi một phần trong lô SQS', 'Cho Angular upload file thẳng lên S3'],
  },
  {
    slug: 'bao-mat', phase: 5, mins: 45,
    title: 'Bảo mật cho API serverless',
    desc: 'IAM quyền tối thiểu, secret, SQL injection, kiểm tra quyền theo dữ liệu, CORS, giới hạn tốc độ, WAF, log không lộ dữ liệu, checklist trước khi lên production.',
    goals: ['Tránh các lỗ hổng phổ biến nhất', 'Viết IAM policy tối thiểu', 'Có checklist bảo mật trước khi release'],
  },
  {
    slug: 'du-an', phase: 6, mins: 300,
    title: 'Dự án: hệ thống "Quản lý công việc" từ A đến Z',
    desc: 'Angular + Cognito + API Gateway + Lambda Python + RDS PostgreSQL. Dựng mạng, database, API, phân quyền, migration, test, deploy, CI/CD, giám sát.',
    goals: ['Tự dựng trọn một hệ thống serverless', 'Ghép mọi kiến thức vào một dự án chạy thật', 'Có mẫu để áp vào dự án ở công ty'],
  },
  {
    slug: 'vao-du-an', phase: 6, mins: 40,
    title: 'Ngày đầu vào dự án Amplify có sẵn',
    desc: 'Checklist bắt nhịp: xin quyền, clone, nhận biết cấu trúc, tìm Lambda và database, chạy ở máy, sửa một API đầu tiên, deploy an toàn, hỏi đúng câu.',
    goals: ['Đọc hiểu một dự án Amplify lạ trong một buổi', 'Làm task đầu tiên không phá gì', 'Biết hỏi team những câu nào'],
  },
];

export const EXTRA = [
  { slug: 'lenh-hay-dung', title: 'Lệnh hay dùng hằng ngày', desc: 'Các lệnh PowerShell, AWS CLI, SAM, Amplify, Python, psql dùng hằng ngày trong dự án, gom một chỗ để chép.' },
  { slug: 'loi-thuong-gap', title: 'Lỗi thường gặp và cách sửa', desc: 'Thông báo lỗi thật bạn sẽ gặp khi làm Lambda Python, API Gateway, Cognito, RDS, Amplify, kèm nguyên nhân và cách sửa.' },
  { slug: 'thuat-ngu', title: 'Từ điển thuật ngữ serverless', desc: 'Các từ bạn sẽ nghe hằng ngày trong dự án serverless trên AWS, giải thích ngắn gọn bằng tiếng Việt.' },
];
