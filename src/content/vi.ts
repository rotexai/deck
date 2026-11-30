import type { Content } from './types'

// Vietnamese deck copy. Same shape as en.ts; translated from it.
export const vi: Content = {
  deck: {
    title: 'Bộ thuyết trình RotexAI · Phần mềm vừa vặn với từng cửa hàng',
    of: '/',
    locale: 'vi-VN',
    slideLabel: 'Trang {n} / {total}',
    switchTo: 'Chuyển sang tiếng Anh',
    nav: 'Trang',
    prev: 'Trước',
    next: 'Tiếp theo',
    // The PDF button next to Script downloads the handout in the language on screen.
    download: 'Tải bài thuyết trình dưới dạng PDF',
    narrator: {
      listen: 'Nghe · khoảng {min} phút',
      play: 'Phát bài thuyết trình bằng giọng AI',
      resume: 'Tiếp tục bài thuyết trình bằng giọng AI',
      pause: 'Tạm dừng phần thuyết minh',
      replay: 'Phát lại bài thuyết trình bằng giọng AI từ đầu',
      script: 'Kịch bản',
      showScript: 'Hiện kịch bản',
      hideScript: 'Ẩn kịch bản',
      aiVoice: 'Được thuyết minh bằng giọng AI',
      close: 'Đóng kịch bản',
      coach: 'Nghe bài thuyết trình {min} phút với giọng đọc AI, hoặc mở Kịch bản để đọc theo.',
    },
  },

  title: {
    wordmark: { a: 'Rotex', b: 'AI' },
    kicker: 'Tóm tắt cho nhà đầu tư · Vòng pre-seed · 2026',
    headline: 'Phần mềm *vừa vặn* với từng cửa hàng.',
    body: 'Hãy mô tả cửa hàng bằng lời thường. RotexAI xây ứng dụng của cửa hàng và thay đổi nó khi cửa hàng thay đổi.',
    scan: {
      label: 'Quét để truy cập',
      links: [
        { href: 'https://www.rotexai.com', title: 'Sản phẩm', cta: 'Dùng thử sản phẩm', text: 'rotexai.com' },
        { href: 'https://investor.rotexai.com', title: 'Nhà đầu tư', cta: 'Dành cho nhà đầu tư', text: 'investor.rotexai.com' },
      ],
    },
    // Narration (spec 261117): one line per step, read by the AI voice and shown in the script sidebar.
    narration: [
      'Đây là [[focus:brand+headline]]RotexAI: phần mềm vừa vặn với từng cửa hàng. [[focus:lead]]Chủ cửa hàng mô tả cách cửa hàng vận hành, bằng lời thường. RotexAI xây dựng ứng dụng, và thay đổi ứng dụng khi cửa hàng thay đổi. [[focus:none]]Bạn đang nghe giọng AI. [[mark:script]]Nút Kịch bản ở đầu trang hiển thị toàn bộ lời thuyết minh.',
    ],
    source: 'investor.rotexai.com',
  },

  shop: {
    kicker: 'Cửa hàng',
    headline: 'Cửa hàng nhỏ chạy bằng điện thoại, chat và trí nhớ.',
    quote:
      '“Chúng tôi có hai cửa hàng bánh. Mỗi tối, nhân viên kiểm kho trên điện thoại. Khi bột hoặc bơ sắp hết, họ xin nhập thêm, và quản lý duyệt.”',
    clockLabel: 'Tối nay',
    clock: ['18:00', '18:40', '19:20', '20:10', '20:50', '21:30'],
    receipt: {
      head: ['QUY TRÌNH BUỔI TỐI', '2 CỬA HÀNG'],
      lines: [
        ['Cửa hàng 1 · kiểm kho', 'điện thoại'],
        ['Cửa hàng 2 · kiểm kho', 'điện thoại'],
        ['Bột sắp hết → xin nhập', 'chat'],
        ['Bơ sắp hết → xin nhập', 'chat'],
        ['Quản lý duyệt', 'trí nhớ'],
      ],
      total: ['BƯỚC ĐÃ NỐI', '0'],
      note: 'Mỗi tối làm bằng tay. Không có gì chuyển sang ngày mai.',
    },
    // Narration (spec 261117): one line per step, read by the AI voice and shown in the script sidebar.
    narration: [
      '[[focus:quote]]Các cửa hàng nhỏ vận hành bằng điện thoại, nhắn tin và trí nhớ. Hãy lấy một tiệm bánh có hai cửa hàng làm ví dụ. Mỗi tối, nhân viên ở cửa hàng thứ nhất [[focus:rc0+clock]]kiểm kê hàng tồn trên điện thoại.',
      '[[focus:rc1+clock]]Cửa hàng thứ hai làm y như vậy, trên một chiếc điện thoại khác.',
      'Khi bột mì sắp hết, [[focus:rc2+clock]]có người nhắn tin yêu cầu nhập hàng.',
      'Bơ sắp hết: [[focus:rc3+clock]]thêm một tin nhắn nữa.',
      'Rồi [[focus:rc4+clock]]quản lý phê duyệt, dựa trên trí nhớ.',
      '[[focus:total]]Năm bước, và không bước nào liên kết với nhau. Việc này được làm thủ công mỗi đêm, [[focus:note]]và không có gì được giữ lại cho ngày hôm sau.',
    ],
    source: 'Kịch bản từ bản hướng dẫn sản phẩm RotexAI (minh họa)',
  },

  problem: {
    kicker: 'Vấn đề',
    headline: 'ERP đóng gói *không vừa* doanh nghiệp nhỏ.',
    chartLabel:
      'Theo 9 doanh nghiệp nhỏ và vừa (DNNVV): yếu tố quan trọng nhất trong dự án ERP (điểm, tối đa 36)',
    max: 36,
    bars: [
      { label: 'Đào tạo người dùng', value: 33 },
      { label: 'Kiểm thử hệ thống ERP', value: 32 },
      { label: 'Phù hợp với tổ chức', value: 31, fit: true },
      { label: 'Mục tiêu rõ ràng', value: 30 },
      { label: 'Cấu hình ERP', value: 28 },
      { label: 'Ban lãnh đạo cấp cao', value: 27 },
      { label: 'Lãnh đạo nhóm', value: 26 },
    ],
    chip: { from: 'Hạng 9 trong 320 bài báo', to: 'Hạng 3 với DNNVV' },
    cards: [
      {
        title: 'Không khớp là nguyên nhân chính khiến ERP thất bại',
        body: 'Quy trình có sẵn trong hệ thống không khớp với cách doanh nghiệp làm việc.',
      },
      {
        title: 'Làm cho khớp tốn kém nhất',
        body: 'Chi phí nhà cung cấp, kể cả tùy biến, xếp cao nhất trong 10 yếu tố chi phí.',
      },
    ],
    // Narration (spec 261117): one line per step, read by the AI voice and shown in the script sidebar.
    narration: [
      'ERP đóng gói không giải quyết được việc này, vì nó không vừa vặn với doanh nghiệp nhỏ. Trong một nghiên cứu, [[focus:chart]]chín doanh nghiệp nhỏ và vừa đã đánh giá điều gì quan trọng nhất trong dự án ERP của họ.',
      '[[focus:fit+chip]]Mức độ phù hợp với tổ chức xếp thứ chín trong 320 bài nghiên cứu, nhưng xếp thứ ba đối với chính các doanh nghiệp nhỏ và vừa.',
      '[[focus:card0]]Sự không phù hợp là một nguyên nhân chính khiến ERP thất bại: các quy trình tích hợp sẵn trong hệ thống không khớp với cách doanh nghiệp vận hành. Và [[focus:card1]]chi phí nhà cung cấp, kể cả phần tùy biến, xếp cao nhất trong mười yếu tố chi phí.',
    ],
    source:
      'Leyh (2014), FedCSIS, Bảng 2 và Hình 1 · Jegorova & Grabis (2025), CSIMQ · Haddara & Elragal (2013), IJISPM, Bảng 2',
  },

  market: {
    kicker: 'Thị trường',
    headline: 'Đa số DNNVV đã dùng phần mềm. Ít nơi vận hành cả doanh nghiệp trên đó.',
    dots: { total: 817, columns: 43, rows: 19, paying: 718, erp: 122 },
    steps: [
      { figure: 817000, tone: 'ink', caption: 'DNNVV tại Việt Nam, 2024. 93,6% là doanh nghiệp siêu nhỏ hoặc nhỏ.' },
      { figure: 718000, tone: 'blue', caption: 'đã dùng phần mềm kế toán (88% doanh nghiệp được khảo sát).' },
      {
        figure: 122000,
        tone: 'warn',
        caption: 'dùng ERP cho phần việc còn lại của doanh nghiệp (15%). 596.000 doanh nghiệp kia là cơ hội đầu tiên của chúng tôi.',
      },
    ],
    aside: 'Bên cạnh đó: 5,17 triệu cơ sở kinh doanh cá thể, không thể hiện trong hình.',
    gridLabel: 'Lưới 817 chấm, mỗi chấm là 1.000 DNNVV: {figure} được tô sáng.',
    // Narration (spec 261117): one line per step, read by the AI voice and shown in the script sidebar.
    narration: [
      'Việt Nam có khoảng [[focus:figure+dots]]817.000 doanh nghiệp nhỏ và vừa vào năm 2024. Trong số đó, [[mark:caption]]93,6 phần trăm là doanh nghiệp siêu nhỏ hoặc nhỏ.',
      'Theo ước tính của chúng tôi, [[focus:figure+dots]]718.000 doanh nghiệp đã dùng phần mềm kế toán. Con số này tương ứng [[mark:caption]]88 phần trăm các doanh nghiệp được khảo sát.',
      'Nhưng chỉ khoảng [[focus:figure+dots]]122.000 doanh nghiệp dùng ERP cho phần còn lại của hoạt động kinh doanh. Còn lại 596.000 doanh nghiệp, đó là điểm khởi đầu của chúng tôi. Bên cạnh đó là [[focus:aside]]5,17 triệu cơ sở kinh doanh cá thể, không được tính trong các con số này.',
    ],
    source:
      'Một chấm = 1.000 DNNVV · Cục Thống kê, Sách trắng 2025 & Tóm tắt thống kê 2025 · Sách trắng Thương mại điện tử 2022 (Bộ Công Thương; khảo sát 2021: 88% và 15% doanh nghiệp được khảo sát) · 718 nghìn và 122 nghìn là ước tính của chúng tôi',
  },

  solution: {
    kicker: 'Giải pháp',
    headline: 'Mô tả cửa hàng. *Có ngay ứng dụng.*',
    says: {
      label: '1 · Chủ cửa hàng nói',
      text: 'Hai cửa hàng bánh. Nhân viên kiểm kho mỗi tối. Khi bột hoặc bơ sắp hết, họ xin nhập thêm và quản lý duyệt.',
    },
    builds: {
      label: '2 · RotexAI xây dựng quy trình',
      nodes: ['Kiểm kho buổi tối', 'Dưới ngưỡng?', 'Yêu cầu nhập hàng', 'Quản lý duyệt'],
    },
    approves: {
      label: '3 · Chủ cửa hàng duyệt từng thay đổi',
      version: 'v3 · Thêm bơ vào danh sách nhập hàng',
      diff: [
        { kind: 'add', text: '+ mặt hàng: bơ' },
        { kind: 'add', text: '+ ngưỡng: do quản lý đặt' },
        { kind: 'same', text: '  bột, đường: không đổi' },
      ],
      button: 'Duyệt v3',
    },
    // Narration (spec 261117): one line per step, read by the AI voice and shown in the script sidebar.
    narration: [
      'Vậy thì: hãy mô tả cửa hàng, và nhận ngay ứng dụng dành cho cửa hàng đó. Trong cảnh minh họa đơn giản này, lấy từ cổng thông tin đang hoạt động, [[focus:says]]chủ cửa hàng nói bằng lời thường: hai cửa hàng bánh, kiểm kê hàng mỗi tối, yêu cầu nhập hàng khi bột mì hoặc bơ sắp hết, và quản lý phê duyệt.',
      '[[focus:builds]]RotexAI biến điều đó thành một quy trình: [[focus:node0]]kiểm kê hàng buổi tối, [[focus:node1]]kiểm tra theo ngưỡng tồn kho, [[focus:node2]]yêu cầu nhập hàng, và [[focus:node3]]việc quản lý phê duyệt.',
      '[[focus:approves]]Mỗi thay đổi là một phiên bản mới mà chủ cửa hàng phê duyệt. Ở đây, [[mark:version]]phiên bản thứ ba thêm bơ vào danh sách nhập hàng.',
    ],
    source: 'Cảnh sản phẩm, đơn giản hóa từ cổng RotexAI đang chạy',
  },

  demo: {
    kicker: 'Trình diễn',
    headline: 'Từ lời thường đến *ứng dụng chạy được*.',
    label: 'Mô phỏng: cổng RotexAI được dựng lại từ mã nguồn, không phải bản ghi màn hình',
    video: {
      src: '/media/walkthrough.vi.mp4',
      poster: '/media/walkthrough.vi.jpg',
      captions: '/media/walkthrough.vi.vtt',
      captionsLabel: 'Tiếng Việt',
    },
    chaptersTitle: 'Trong bản hướng dẫn',
    chapters: [
      { at: '0:08', text: 'Bắt đầu một dự án' },
      { at: '0:20', text: 'Mô tả cách doanh nghiệp của bạn vận hành' },
      { at: '0:38', text: 'Xem lại kế hoạch' },
      { at: '0:55', text: 'Xây dựng' },
      { at: '1:15', text: 'Dùng cùng nhóm của bạn' },
      { at: '1:33', text: 'Quyết định ai được làm gì' },
      { at: '1:48', text: 'Thay đổi bất cứ lúc nào' },
      { at: '2:04', text: 'Hoặc bắt đầu từ kho mẫu' },
    ],
    // Narration (spec 261117): one line per step, read by the AI voice and shown in the script sidebar.
    narration: [
      'Dưới đây là phần trình diễn, từ lời thường đến một ứng dụng hoạt động thực tế. [[mark:label]]Đây là một bản mô phỏng: cổng thông tin được dựng lại từ mã nguồn, chứ không phải một đoạn ghi màn hình.',
    ],
    source: 'Bản hướng dẫn sản phẩm RotexAI, cổng mô phỏng (cũng có tại investor.rotexai.com)',
  },

  how: {
    kicker: 'Cách hoạt động',
    headline: 'Mỗi hành động là *quy trình* kiểm tra được.',
    describe: { title: 'Chủ cửa hàng mô tả', body: 'Lời thường về cách cửa hàng vận hành.' },
    workflows: {
      title: 'Quy trình',
      body: 'Mỗi hành động là một bước quy trình: ai làm, kiểm tra gì, ghi lại gì. Mỗi thay đổi là một phiên bản mới để chủ cửa hàng duyệt.',
    },
    app: {
      title: 'Một dự án, một ứng dụng',
      body: 'Mỗi cửa hàng một ứng dụng, với nhiều màn hình. Mọi thao tác đọc và ghi đều đi qua quy trình, không bao giờ truy cập thẳng vào cơ sở dữ liệu.',
    },
    mcp: {
      title: 'Trợ lý lập trình AI qua MCP',
      body: 'Trợ lý AI xây và đăng ứng dụng qua cùng quy trình, có chủ cửa hàng xác nhận.',
    },
    // Narration (spec 261117): one line per step, read by the AI voice and shown in the script sidebar.
    narration: [
      'Ở bên trong, [[focus:workflows]]mỗi hành động là một quy trình mà bạn có thể kiểm tra: ai thực hiện, kiểm tra điều gì và ghi lại điều gì. [[focus:app]]Mỗi cửa hàng có một ứng dụng với nhiều màn hình. [[focus:workflows+app]]Mọi thao tác đọc và ghi đều đi qua quy trình, không bao giờ truy cập trực tiếp vào cơ sở dữ liệu. [[focus:mcp]]Các tác nhân lập trình AI có thể xây dựng và xuất bản ứng dụng qua MCP, cũng thông qua các quy trình đó, khi chủ cửa hàng xác nhận.',
    ],
    source: 'Kiến trúc nền tảng RotexAI đang chạy',
  },

  whyNow: {
    kicker: 'Vì sao là bây giờ',
    headline: 'Ba điều đã thay đổi trong *2026*.',
    cards: [
      {
        chip: 'Công nghệ',
        tone: 'violet',
        title: 'AI xây phần mềm theo từng cửa hàng',
        body: 'ERP đóng gói thất bại ở doanh nghiệp nhỏ chủ yếu vì không vừa. Phần mềm xây từ mô tả của chính cửa hàng sẽ xóa bỏ sự không khớp đó.',
        source: 'Jegorova & Grabis (2025) · Leyh (2014)',
      },
      {
        chip: '16/3/2026',
        tone: 'cyan',
        title: 'Nhà nước hỗ trợ chi phí áp dụng',
        body: 'Ít nhất 300.000 DNNVV áp dụng giải pháp số vào năm 2030, có phiếu hỗ trợ và “dùng trước, trả sau”.',
        source: 'Quyết định 433/QĐ-TTg',
      },
      {
        chip: '1/1/2026',
        tone: 'orange',
        title: 'Thuế đẩy hộ kinh doanh sang sổ sách điện tử',
        body: 'Thuế khoán đã bỏ. Hộ có doanh thu trên 1 tỷ đồng phải xuất hóa đơn điện tử.',
        source: 'Nghị quyết 198/2025/QH15 · Nghị định 141/2026',
      },
    ],
    // Narration (spec 261117): one line per step, read by the AI voice and shown in the script sidebar.
    narration: [
      'Vì sao lại là bây giờ? Ba điều đã thay đổi trong năm 2026. Thứ nhất [[focus:card0]]là công nghệ: AI giờ đây có thể xây dựng phần mềm xoay quanh từng cửa hàng, và điều đó loại bỏ sự không phù hợp khiến ERP đóng gói thất bại.',
      'Thứ hai, [[focus:card1]][[mark:chip1]]ngày 16 tháng 3 năm 2026, Nhà nước đặt mục tiêu có ít nhất 300.000 doanh nghiệp nhỏ và vừa ứng dụng giải pháp số vào năm 2030, kèm theo voucher và cơ chế “dùng trước, trả sau”.',
      'Thứ ba, [[focus:card2]][[mark:chip2]]từ ngày 1 tháng 1 năm 2026, chế độ thuế khoán đã chấm dứt đối với hộ kinh doanh. Những hộ có doanh thu trên một tỷ đồng phải xuất hóa đơn điện tử. Điều này buộc họ chuyển sang sổ sách số.',
    ],
    source: 'Nguồn ghi trên từng thẻ',
  },

  competition: {
    kicker: 'Cạnh tranh',
    headline: 'Không đối thủ nào vừa với Việt Nam *và* để chủ cửa hàng tự thay đổi.',
    axes: {
      up: 'Vừa với kinh doanh Việt Nam',
      down: 'Ít vừa với Việt Nam',
      left: 'Thay đổi cần đối tác',
      right: 'Chủ cửa hàng tự thay đổi',
    },
    others: [
      {
        quadrant: 'tl',
        name: 'ERP đóng gói và ứng dụng bán hàng',
        note: 'Khớp với thuế và hóa đơn điện tử Việt Nam; mỗi thay đổi là một dự án với đối tác, hoặc không thể thay đổi',
        names: 'MISA AMIS · Base.vn · Odoo · KiotViet · Sapo',
      },
      {
        quadrant: 'br',
        name: 'Công cụ tạo app bằng AI và low-code',
        note: 'Chủ cửa hàng tự thay đổi được, nhưng chúng không biết gì về kinh doanh Việt Nam',
        names: 'Lovable · Replit · Airtable · Lark Base',
      },
    ],
    us: {
      quadrant: 'tr',
      name: 'RotexAI',
      note: 'Vừa với cửa hàng, và chủ cửa hàng thay đổi bằng cách mô tả điều cần đổi',
    },
    // Narration (spec 261117): one line per step, read by the AI voice and shown in the script sidebar.
    narration: [
      'Chúng tôi đã xem xét 38 đối thủ cạnh tranh. [[focus:tl]]ERP đóng gói và ứng dụng bán hàng, như MISA AMIS, Odoo và KiotViet, [[mark:up]]khớp với thuế và hóa đơn điện tử Việt Nam, nhưng mỗi thay đổi đều là [[mark:left]]một dự án với đối tác. [[focus:br]]Các công cụ tạo app bằng AI và low-code, như Lovable và Airtable, [[mark:right]]cho phép chủ cửa hàng thay đổi ứng dụng, nhưng chúng không biết gì về [[mark:down]]kinh doanh Việt Nam.',
      'Trong 26 sản phẩm chúng tôi có thể thử, [[mark:up+right]]không sản phẩm nào vừa với Việt Nam và cho phép chủ cửa hàng tự thay đổi. [[land:us]][[focus:us]]Vị trí đó thuộc về chúng tôi: RotexAI vừa với cửa hàng, và chủ cửa hàng thay đổi bằng cách mô tả điều cần đổi.',
    ],
    // No source line on this slide (owner 2026-11-17); the research is wiki Pillar 7.
    source: '',
  },

  business: {
    kicker: 'Mô hình kinh doanh',
    headline: 'Mỗi cửa hàng trả cho *ứng dụng riêng*.',
    cards: [
      {
        title: 'Giá mỗi cửa hàng',
        value: '299.000 đến 1.199.000 ₫ mỗi tháng',
        body: 'Có gói miễn phí để dùng thử; gói Plus, Gold và Diamond thêm dự án, số thành viên nhóm và lượt yêu cầu AI.',
      },
      {
        title: 'Thanh toán',
        value: 'Hàng tháng, bằng VND',
        body: 'Gói được thanh toán trên cổng; gói bắt đầu khi hóa đơn đầu tiên được trả.',
      },
      {
        title: 'Kho mẫu',
        value: 'Miễn phí trong giai đoạn đầu',
        body: 'Chủ cửa hàng bắt đầu từ một dự án đã đăng rồi điều chỉnh. Mẫu trả phí và tỷ lệ chia doanh thu sẽ đến sau.',
      },
    ],
    // Narration (spec 261117): one line per step, read by the AI voice and shown in the script sidebar.
    narration: [
      'Mô hình này đơn giản: [[focus:card0]]mỗi cửa hàng trả tiền cho ứng dụng của riêng mình, từ 299 nghìn đến 1 triệu 199 nghìn đồng mỗi tháng, và có gói miễn phí để dùng thử. [[focus:card1]]Các gói dịch vụ được thanh toán hàng tháng trên cổng thông tin, và một gói chỉ bắt đầu sau khi hóa đơn đầu tiên được thanh toán. [[focus:card2]]Chủ cửa hàng cũng có thể bắt đầu từ một dự án đã xuất bản trên chợ dự án, rồi điều chỉnh cho hợp với cửa hàng của mình. Mẫu hiện miễn phí; mẫu trả phí sẽ đến sau.',
    ],
    source: 'Giá theo danh mục gói RotexAI đang hoạt động: Miễn phí, Plus, Gold và Diamond, thanh toán hàng tháng bằng VND',
  },

  traction: {
    kicker: 'Kết quả đạt được',
    headline: 'Đang vận hành thật *hôm nay*.',
    milestones: [
      { date: '05/2026', title: 'Cổng ứng dụng', body: 'Mô tả, xem lại kế hoạch, xây và chạy ứng dụng' },
      { date: '19/10/2026', title: 'Quyền truy cập nhóm', body: 'Quyền đọc, ghi, chạy và xóa theo từng đối tượng' },
      { date: '26/10/2026', title: 'Kho mẫu', body: 'Bắt đầu từ một dự án đã đăng' },
      { date: '14/11/2026', title: 'Đăng qua MCP', body: 'Trợ lý lập trình AI đăng một ứng dụng; chủ cửa hàng xác nhận' },
    ],
    metrics: [
      { label: 'Giai đoạn', value: 'MVP, đang vận hành' },
      { label: 'Cửa hàng trả phí', value: 'Trước ra mắt' },
      { label: 'Doanh thu hàng tháng', value: 'Chưa có doanh thu' },
    ],
    // Narration (spec 261117): one line per step, read by the AI voice and shown in the script sidebar.
    narration: [
      'RotexAI đã được đưa vào vận hành thực tế ngay hôm nay. [[focus:m0]]Từ tháng 5 năm 2026, trên cổng thông tin, chủ cửa hàng mô tả cửa hàng, kiểm tra gói dịch vụ, rồi xây dựng và chạy ứng dụng. [[focus:m1]]Quyền truy cập theo nhóm, với quyền đọc, ghi, chạy và xóa trên từng đối tượng, ra mắt ngày 19 tháng 10 năm 2026. [[focus:m2]]Chợ dự án ra mắt sau đó, vào ngày 26 tháng 10. [[focus:m3]]Và từ ngày 14 tháng 11, một tác nhân lập trình AI có thể xuất bản ứng dụng qua MCP, với sự xác nhận của chủ cửa hàng. Sản phẩm hiện là một MVP, chưa có cửa hàng trả phí nào: vòng gọi vốn này tài trợ cho những cửa hàng trả phí đầu tiên.',
    ],
    source: 'Nhật ký phát hành RotexAI · trước ra mắt, chưa có cửa hàng trả phí',
  },

  team: {
    kicker: 'Đội ngũ',
    headline: 'Người sáng lập bắt đầu từ *cửa hàng gia đình và bạn bè*.',
    portrait: { src: '/media/founder.jpg', alt: 'Chân dung qvanle, người sáng lập RotexAI' },
    name: 'qvanle',
    role: 'Người sáng lập',
    origin:
      'RotexAI bắt đầu như một cách gỡ bỏ công việc thủ công trong việc kinh doanh của gia đình và bạn bè: trước hết hiểu công việc của họ, rồi để phần mềm làm.',
    background:
      'Kỹ sư. Tự xây RotexAI từ đầu đến cuối và dùng mọi công cụ vào công việc thật trước khi có khách hàng nào dùng.',
    link: { href: 'https://qvanle.rotexai.com', text: 'qvanle.rotexai.com' },
    // Narration (spec 261117): one line per step, read by the AI voice and shown in the script sidebar.
    narration: [
      '[[focus:portrait+person]]RotexAI do chính người sáng lập xây dựng. [[focus:origin]]Ban đầu, RotexAI là một cách để gỡ bỏ công việc thủ công khỏi việc kinh doanh của gia đình và bạn bè: trước hết hiểu công việc của họ, rồi để phần mềm đảm nhận. [[focus:background]]Người sáng lập là một kỹ sư, tự xây dựng RotexAI từ đầu đến cuối, và dùng mọi công cụ vào công việc thực tế trước khi khách hàng nào dùng đến.',
    ],
    source: 'qvanle.rotexai.com',
  },

  ask: {
    kicker: 'Gọi vốn · Vòng pre-seed',
    headline: '*500 triệu*, mười hai tháng để chứng minh.',
    barLabel:
      'Sử dụng vốn: chi phí sinh hoạt nhà sáng lập 144 triệu, thu hút khách hàng 162 triệu, hạ tầng 108 triệu, pháp lý và dự phòng 86 triệu đồng',
    totalLabel: 'Tổng',
    unit: ' triệu đồng',
    amountUnit: ' tr',
    funds: [
      { amount: 144, label: 'Sinh hoạt nhà sáng lập, 12 triệu mỗi tháng' },
      { amount: 162, label: 'Thu hút khách hàng: quảng cáo, hướng dẫn, bán hàng' },
      { amount: 108, label: 'Máy chủ, AI và công cụ, 9 triệu mỗi tháng' },
      { amount: 86, label: 'Pháp lý và dự phòng' },
    ],
    milestones: [
      { when: 'ĐẾN THÁNG 2', what: '5 cửa hàng thí điểm tự vận hành ứng dụng riêng' },
      { when: 'ĐẾN THÁNG 6', what: '20 cửa hàng trả phí' },
      { when: 'ĐẾN THÁNG 12', what: '60 cửa hàng trả phí, sẵn sàng cho vòng seed' },
    ],
    // Narration (spec 261117): one line per step, read by the AI voice and shown in the script sidebar.
    narration: [
      'Chúng tôi đang gọi vốn [[focus:total]]500 triệu đồng. Đó là mười hai tháng để chứng minh điều này. [[focus:f0]]144 triệu đồng là quỹ duy trì cho người sáng lập, với mức 12 triệu đồng mỗi tháng.',
      '[[focus:f1]]162 triệu đồng dành để thu hút khách hàng: quảng cáo, hướng dẫn các cửa hàng thí điểm, và nhân viên bán hàng bán thời gian từ tháng thứ tư.',
      '[[focus:f2]]108 triệu đồng chi cho máy chủ, AI và công cụ, với mức khoảng 9 triệu đồng mỗi tháng.',
      '[[focus:f3]]Và 86 triệu đồng chi cho pháp lý và kế toán, trong đó 61 triệu đồng được giữ lại làm dự phòng. [[focus:none]]Mục tiêu: năm cửa hàng thí điểm đến tháng thứ hai, hai mươi cửa hàng trả phí đến tháng thứ sáu, và sáu mươi cửa hàng đến tháng thứ mười hai, sẵn sàng cho vòng seed. Để trao đổi thêm, quý vị có thể gửi email đến contact@rotexai.com, hoặc truy cập investor.rotexai.com. Xin cảm ơn quý vị đã lắng nghe.',
    ],
    source: 'contact@rotexai.com · investor.rotexai.com',
  },
}
