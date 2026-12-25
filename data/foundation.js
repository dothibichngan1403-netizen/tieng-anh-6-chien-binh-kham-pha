/* Phần 0: Lấy lại gốc cấp tốc Tiếng Anh lớp 6 (100% tự biên soạn) */
window.TA6_FOUNDATION = {
  title: "Phần 0: Lấy Lại Gốc Cấp Tốc Lớp 6",
  subtitle: "Củng cố nền tảng vững như khiên thép trước khi bước vào 12 chiến dịch Global Success.",
  svg: "mascot_explorer",

  toBe: {
    title: "1. Động từ To Be (am / is / are / was / were)",
    quick: "To Be dùng để giới thiệu tên, tuổi, nghề nghiệp, cảm xúc, vị trí và miêu tả người/vật. Không cần thêm trợ động từ do/does khi phủ định hay hỏi!",
    table: [
      { subject: "I", present: "am ('m)", past: "was", neg: "am not / wasn't", exampleEn: "I am a Grade 6 student.", exampleVi: "Mình là học sinh lớp 6." },
      { subject: "He / She / It / Số ít", present: "is ('s)", past: "was", neg: "isn't / wasn't", exampleEn: "He is ready for the match.", exampleVi: "Cậu ấy sẵn sàng cho trận đấu." },
      { subject: "You / We / They / Số nhiều", present: "are ('re)", past: "were", neg: "aren't / weren't", exampleEn: "We were at the stadium yesterday.", exampleVi: "Hôm qua tụi mình ở sân vận động." }
    ],
    formulas: {
      pos: "S + am/is/are (hiện tại) hoặc was/were (quá khứ) + N / Adj / Nơi chốn",
      neg: "S + am/is/are/was/were + not + ...",
      q: "Am/Is/Are/Was/Were + S + ...?"
    },
    examples: [
      { en: "My new backpack is blue and yellow.", vi: "Chiếc ba lô mới của mình có màu xanh dương và vàng." },
      { en: "Are your friends in the schoolyard?", vi: "Các bạn của cậu có đang ở sân trường không?" },
      { en: "I wasn't late for school yesterday.", vi: "Hôm qua mình không bị đi học muộn." },
      { en: "They were excited about the robot club.", vi: "Họ đã rất hào hứng về câu lạc bộ robot." }
    ],
    traps: [
      "Không bao giờ viết 'I am go to school' — đã có động từ thường (go) thì KHÔNG chen am/is/are ở Hiện tại đơn.",
      "Chủ ngữ 'Minh and Nam' là số nhiều → dùng are / were, không dùng is / was."
    ]
  },

  tenses: [
    {
      id: "present_simple",
      name: "Hiện tại đơn",
      nameEn: "Present Simple",
      badge: "Thói quen & Sự thật",
      usage: "Diễn tả thói quen hằng ngày, lịch học, sở thích hoặc sự thật hiển nhiên.",
      formulaPos: "I/You/We/They + V | He/She/It + V-s/es",
      formulaNeg: "S + don't / doesn't + V (nguyên mẫu)",
      formulaQ: "Do / Does + S + V (nguyên mẫu)?",
      signals: "every day, usually, often, sometimes, always, never, on Mondays",
      examples: [
        { en: "Nam plays football after school every Tuesday.", vi: "Nam chơi bóng đá sau giờ học vào mỗi thứ Ba." },
        { en: "She doesn't ride her bike when it rains.", vi: "Bạn ấy không đạp xe khi trời mưa." },
        { en: "Do you have science on Friday?", vi: "Cậu có môn Khoa học vào thứ Sáu không?" }
      ],
      trap: "Sau doesn't và trong câu hỏi với Does, động từ chính BỎ đuôi -s/-es (viết 'Does he play?', không viết 'Does he plays?')."
    },
    {
      id: "present_continuous",
      name: "Hiện tại tiếp diễn",
      nameEn: "Present Continuous",
      badge: "Đang diễn ra ngay lúc này",
      usage: "Diễn tả hành động đang xảy ra ngay thời điểm nói hoặc quanh thời điểm hiện tại.",
      formulaPos: "S + am / is / are + V-ing",
      formulaNeg: "S + am / is / are + not + V-ing",
      formulaQ: "Am / Is / Are + S + V-ing?",
      signals: "now, right now, at the moment, Look!, Listen!, Keep quiet!",
      examples: [
        { en: "Look! The robot is lifting a heavy box.", vi: "Nhìn kìa! Chú robot đang nâng một chiếc hộp nặng." },
        { en: "We aren't watching TV right now.", vi: "Bây giờ tụi mình không đang xem TV." },
        { en: "Is your brother doing his homework?", vi: "Anh trai cậu đang làm bài tập về nhà phải không?" }
      ],
      trap: "Đừng quên am/is/are trước V-ing! Viết 'He is running' (nhân đôi n), không viết 'He running'."
    },
    {
      id: "past_simple",
      name: "Quá khứ đơn",
      nameEn: "Past Simple",
      badge: "Đã kết thúc trong quá khứ",
      usage: "Diễn tả hành động đã xảy ra và chấm dứt hoàn toàn tại một mốc thời gian trong quá khứ.",
      formulaPos: "S + V2 (bất quy tắc) / V-ed (có quy tắc)",
      formulaNeg: "S + didn't + V (nguyên mẫu)",
      formulaQ: "Did + S + V (nguyên mẫu)?",
      signals: "yesterday, last week, last Sunday, ago, in 2024",
      examples: [
        { en: "My team won the school chess match yesterday.", vi: "Đội của mình đã thắng trận cờ vua của trường hôm qua." },
        { en: "I didn't go camping last weekend.", vi: "Cuối tuần trước mình không đi cắm trại." },
        { en: "Did you visit Ha Long Bay last summer?", vi: "Hè năm ngoái cậu có đi thăm vịnh Hạ Long không?" }
      ],
      trap: "Sau didn't và Did luôn trả động từ về nguyên mẫu V1 (viết 'didn't go', KHÔNG viết 'didn't went')."
    },
    {
      id: "future_simple",
      name: "Tương lai đơn",
      nameEn: "Future Simple (will)",
      badge: "Dự đoán & Quyết định tương lai",
      usage: "Diễn tả dự đoán, kế hoạch hoặc lời hứa về tương lai (hay dùng với Unit 10 Nhà tương lai).",
      formulaPos: "S + will ('ll) + V (nguyên mẫu)",
      formulaNeg: "S + will not (won't) + V (nguyên mẫu)",
      formulaQ: "Will + S + V (nguyên mẫu)?",
      signals: "tomorrow, next week, next year, in the future, in 2050, I think",
      examples: [
        { en: "In 2050, robots will help us clean our rooms.", vi: "Năm 2050, robot sẽ giúp chúng ta dọn phòng." },
        { en: "Our future house won't use dirty energy.", vi: "Ngôi nhà tương lai sẽ không dùng năng lượng bẩn." },
        { en: "Will you join the coding club next term?", vi: "Học kỳ tới cậu sẽ tham gia câu lạc bộ lập trình chứ?" }
      ],
      trap: "Mọi chủ ngữ (I, he, she, they...) đều đi với 'will + V nguyên mẫu', không thêm -s hay to."
    }
  ],

  pronouns: {
    title: "3. Bảng Đại Từ Nhân Xưng – Tính Từ Sở Hữu – Đại Từ Sở Hữu",
    note: "Mẹo vàng lớp 6: Tính từ sở hữu (my, your, his...) LUÔN đứng trước danh từ. Đại từ sở hữu (mine, yours, his...) ĐỨNG MỘT MÌNH vì đã thay cho cả danh từ!",
    rows: [
      { subject: "I", object: "me", possAdj: "my", possPro: "mine", vi: "Tôi / mình", exampleEn: "This is my bike. It is mine.", exampleVi: "Đây là xe đạp của mình. Nó là của mình." },
      { subject: "You", object: "you", possAdj: "your", possPro: "yours", vi: "Bạn / cậu", exampleEn: "Is that your helmet? Yes, it is yours.", exampleVi: "Kia có phải mũ của cậu? Ừ, của cậu đấy." },
      { subject: "He", object: "him", possAdj: "his", possPro: "his", vi: "Anh ấy / cậu ấy", exampleEn: "That is his robot. It is his.", exampleVi: "Đó là robot của cậu ấy. Nó là của cậu ấy." },
      { subject: "She", object: "her", possAdj: "her", possPro: "hers", vi: "Cô ấy / bạn ấy", exampleEn: "Her bag is green. Hers is new.", exampleVi: "Cặp của bạn ấy màu xanh. Cái của bạn ấy mới." },
      { subject: "It", object: "it", possAdj: "its", possPro: "—", vi: "Nó (vật/con vật)", exampleEn: "The robodog wags its tail.", exampleVi: "Chú chó robot vẫy cái đuôi của nó." },
      { subject: "We", object: "us", possAdj: "our", possPro: "ours", vi: "Chúng tôi / tụi mình", exampleEn: "Our class won! The cup is ours.", exampleVi: "Lớp mình thắng rồi! Chiếc cúp là của tụi mình." },
      { subject: "They", object: "them", possAdj: "their", possPro: "theirs", vi: "Họ / chúng nó", exampleEn: "Their tent is blue. Ours is bigger than theirs.", exampleVi: "Lều của họ màu xanh. Lều mình to hơn của họ." }
    ]
  },

  nouns: {
    title: "4. Danh Từ Số Ít / Số Nhiều & Đếm Được / Không Đếm Được",
    pluralRules: [
      { rule: "Quy tắc chung: thêm -s", examples: "book → books, robot → robots, pen → pens" },
      { rule: "Tận cùng s, ss, sh, ch, x, o: thêm -es", examples: "bus → buses, watch → watches, box → boxes, tomato → tomatoes" },
      { rule: "Phụ âm + y: đổi y → ies", examples: "city → cities, diary → diaries, hobby → hobbies" },
      { rule: "Tận cùng f / fe: thường đổi → ves", examples: "leaf → leaves, shelf → shelves, knife → knives" },
      { rule: "Số nhiều bất quy tắc hay gặp", examples: "child → children, tooth → teeth, foot → feet, man → men, woman → women, mouse → mice" }
    ],
    countableVsUncountable: [
      { type: "Danh từ đếm được (Countable)", desc: "Đếm được 1, 2, 3... Có dạng số ít và số nhiều.", markers: "a / an, many, a few, several, some, any", examples: "an apple, three books, many islands, a few compasses" },
      { type: "Danh từ không đếm được (Uncountable)", desc: "Chất lỏng, bột, khí, khái niệm chung; KHÔNG thêm -s/-es và KHÔNG dùng a/an.", markers: "much, a little, some, any, a lot of", examples: "water, milk, rice, money, sugar, suncream, luggage" }
    ]
  },

  irregularVerbs: [
    { v1: "be", v2: "was / were", v3: "been", vi: "thì, là, ở", exampleEn: "I was at home last night.", exampleVi: "Tối qua mình ở nhà." },
    { v1: "become", v2: "became", v3: "become", vi: "trở thành", exampleEn: "He became the team captain.", exampleVi: "Cậu ấy trở thành đội trưởng." },
    { v1: "begin", v2: "began", v3: "begun", vi: "bắt đầu", exampleEn: "The match began at 3 p.m.", exampleVi: "Trận đấu bắt đầu lúc 3 giờ chiều." },
    { v1: "break", v2: "broke", v3: "broken", vi: "làm vỡ, gãy", exampleEn: "He broke his old ruler.", exampleVi: "Cậu ấy làm gãy thước kẻ cũ." },
    { v1: "bring", v2: "brought", v3: "brought", vi: "mang theo", exampleEn: "She brought a flashlight.", exampleVi: "Bạn ấy mang theo đèn pin." },
    { v1: "build", v2: "built", v3: "built", vi: "xây dựng", exampleEn: "They built a model rocket.", exampleVi: "Họ đã lắp một tên lửa mô hình." },
    { v1: "buy", v2: "bought", v3: "bought", vi: "mua", exampleEn: "Dad bought me a new bike.", exampleVi: "Bố mua cho mình xe đạp mới." },
    { v1: "catch", v2: "caught", v3: "caught", vi: "bắt lấy, đón", exampleEn: "The goalkeeper caught the ball.", exampleVi: "Thủ môn bắt gọn quả bóng." },
    { v1: "choose", v2: "chose", v3: "chosen", vi: "chọn", exampleEn: "We chose the blue jersey.", exampleVi: "Tụi mình chọn áo đấu màu xanh." },
    { v1: "come", v2: "came", v3: "come", vi: "đến", exampleEn: "My uncle came for Tet.", exampleVi: "Chú mình về quê ăn Tết." },
    { v1: "cut", v2: "cut", v3: "cut", vi: "cắt", exampleEn: "I cut cardboard for the robot.", exampleVi: "Mình cắt bìa cứng làm robot." },
    { v1: "do", v2: "did", v3: "done", vi: "làm", exampleEn: "We did judo on Saturday.", exampleVi: "Tụi mình tập judo vào thứ Bảy." },
    { v1: "draw", v2: "drew", v3: "drawn", vi: "vẽ", exampleEn: "Minh drew a cool spaceship.", exampleVi: "Minh vẽ một phi thuyền cực ngầu." },
    { v1: "drink", v2: "drank", v3: "drunk", vi: "uống", exampleEn: "He drank cold water after running.", exampleVi: "Cậu ấy uống nước mát sau khi chạy." },
    { v1: "drive", v2: "drove", v3: "driven", vi: "lái xe", exampleEn: "My dad drove us to Ha Long.", exampleVi: "Bố chở tụi mình đi Hạ Long." },
    { v1: "eat", v2: "ate", v3: "eaten", vi: "ăn", exampleEn: "We ate banh chung at Tet.", exampleVi: "Nhà mình ăn bánh chưng dịp Tết." },
    { v1: "fall", v2: "fell", v3: "fallen", vi: "ngã, rơi", exampleEn: "Leaves fell in the yard.", exampleVi: "Lá rơi đầy sân trường." },
    { v1: "feel", v2: "felt", v3: "felt", vi: "cảm thấy", exampleEn: "I felt proud of my score.", exampleVi: "Mình thấy tự hào về điểm số." },
    { v1: "find", v2: "found", v3: "found", vi: "tìm thấy", exampleEn: "She found the lost compass.", exampleVi: "Bạn ấy tìm thấy la bàn bị lạc." },
    { v1: "fly", v2: "flew", v3: "flown", vi: "bay, thả diều", exampleEn: "We flew kites in the park.", exampleVi: "Tụi mình thả diều trong công viên." },
    { v1: "forget", v2: "forgot", v3: "forgotten", vi: "quên", exampleEn: "Oops, I forgot my hat!", exampleVi: "Ôi, mình quên mũ rồi!" },
    { v1: "get", v2: "got", v3: "gotten", vi: "nhận được, dậy", exampleEn: "I got ten points in English.", exampleVi: "Mình được điểm 10 môn Tiếng Anh." },
    { v1: "give", v2: "gave", v3: "given", vi: "cho, tặng", exampleEn: "Grandma gave me lucky money.", exampleVi: "Bà lì xì cho mình." },
    { v1: "go", v2: "went", v3: "gone", vi: "đi", exampleEn: "We went to the stadium.", exampleVi: "Tụi mình đã đến sân vận động." },
    { v1: "grow", v2: "grew", v3: "grown", vi: "trồng, lớn lên", exampleEn: "They grew green trees at school.", exampleVi: "Họ trồng cây xanh ở trường." },
    { v1: "have", v2: "had", v3: "had", vi: "có, ăn", exampleEn: "I had a great holiday.", exampleVi: "Mình đã có một kỳ nghỉ tuyệt vời." },
    { v1: "hear", v2: "heard", v3: "heard", vi: "nghe thấy", exampleEn: "I heard the cheering crowd.", exampleVi: "Mình nghe tiếng khán giả cổ vũ." },
    { v1: "keep", v2: "kept", v3: "kept", vi: "giữ", exampleEn: "He kept his desk tidy.", exampleVi: "Cậu ấy giữ bàn học ngăn nắp." },
    { v1: "know", v2: "knew", v3: "known", vi: "biết", exampleEn: "She knew the right answer.", exampleVi: "Bạn ấy biết đáp án đúng." },
    { v1: "leave", v2: "left", v3: "left", vi: "rời đi, để quên", exampleEn: "The train left at 8 a.m.", exampleVi: "Chuyến tàu rời ga lúc 8 giờ sáng." },
    { v1: "make", v2: "made", v3: "made", vi: "làm ra, tạo ra", exampleEn: "We made a reusable bag.", exampleVi: "Tụi mình làm một túi tái sử dụng." },
    { v1: "meet", v2: "met", v3: "met", vi: "gặp gỡ", exampleEn: "I met my new coach yesterday.", exampleVi: "Hôm qua mình gặp huấn luyện viên mới." },
    { v1: "read", v2: "read", v3: "read", vi: "đọc (V2/V3 đọc /red/)", exampleEn: "He read a science comic.", exampleVi: "Cậu ấy đọc truyện khoa học." },
    { v1: "ride", v2: "rode", v3: "ridden", vi: "đạp xe, cưỡi", exampleEn: "I rode my racing bike fast.", exampleVi: "Mình đạp chiếc xe đua thật nhanh." },
    { v1: "run", v2: "ran", v3: "run", vi: "chạy", exampleEn: "He ran 400 metres easily.", exampleVi: "Cậu ấy chạy 400 mét dễ dàng." },
    { v1: "see", v2: "saw", v3: "seen", vi: "nhìn thấy", exampleEn: "We saw Big Ben in London.", exampleVi: "Tụi mình đã thấy tháp Big Ben ở London." },
    { v1: "sleep", v2: "slept", v3: "slept", vi: "ngủ", exampleEn: "I slept inside a warm tent.", exampleVi: "Mình ngủ trong chiếc lều ấm áp." },
    { v1: "swim", v2: "swam", v3: "swum", vi: "bơi", exampleEn: "He swam three laps yesterday.", exampleVi: "Hôm qua cậu ấy bơi 3 vòng hồ." },
    { v1: "take", v2: "took", v3: "taken", vi: "chụp ảnh, mang, lấy", exampleEn: "We took many photos on the trip.", exampleVi: "Tụi mình chụp rất nhiều ảnh chuyến đi." },
    { v1: "win", v2: "won", v3: "won", vi: "chiến thắng", exampleEn: "Our class won the gold medal!", exampleVi: "Lớp mình đã giành huy chương vàng!" }
  ],

  pronunciationRules: [
    {
      title: "Mẹo phát âm đuôi -s / -es (Cực dễ nhớ!)",
      groups: [
        { sound: "/s/", rule: "Sau âm vô thanh: p, k, t, f, θ — Câu thần chú: 'Thời Phong Kiến Phương Tây'", words: ["books", "lamps", "robots", "roofs"] },
        { sound: "/ɪz/", rule: "Sau s, ss, sh, ch, x, z, ge, ce — Câu thần chú: 'Sóng Gió Chẳng Sợ Zó'", words: ["buses", "watches", "dishes", "boxes"] },
        { sound: "/z/", rule: "Tất cả các âm còn lại (nguyên âm và phụ âm hữu thanh: b, d, g, l, m, n, r, v...)", words: ["rooms", "pens", "beds", "plays"] }
      ]
    },
    {
      title: "Mẹo phát âm đuôi -ed (Thi học kỳ rất hay ra!)",
      groups: [
        { sound: "/ɪd/", rule: "Sau âm tận cùng t, d — Câu thần chú: 'Tiền Đô'", words: ["wanted", "visited", "needed", "decided"] },
        { sound: "/t/", rule: "Sau ch, p, f, s, k, sh, x — Câu thần chú: 'Chính Phủ Phát Sách Không Thèm Xem'", words: ["watched", "helped", "worked", "washed"] },
        { sound: "/d/", rule: "Tất cả các âm còn lại (b, g, l, m, n, r, v, y, nguyên âm...)", words: ["played", "cleaned", "opened", "lived"] }
      ]
    }
  ],

  quickDrill: [
    { id: "f1", tag: "To Be", q: "Nam and I ___ in the same robot club this year.", opts: ["am", "is", "are", "was"], ans: 2, explain: "Chủ ngữ 'Nam and I' là số nhiều (tương đương 'We') ở hiện tại ('this year') → dùng 'are'." },
    { id: "f2", tag: "Hiện tại đơn", q: "My brother ___ judo every Wednesday afternoon.", opts: ["do", "does", "doing", "did"], ans: 1, explain: "'My brother' là ngôi thứ 3 số ít + 'every Wednesday' (thói quen) → chia 'does'." },
    { id: "f3", tag: "Hiện tại tiếp diễn", q: "Listen! The students ___ an English song in Room 6A.", opts: ["sing", "sang", "are singing", "will sing"], ans: 2, explain: "Dấu hiệu 'Listen!' báo hành động đang xảy ra ngay lúc nói → dùng 'are singing'." },
    { id: "f4", tag: "Quá khứ đơn", q: "Did you ___ to Ha Long Bay last summer?", opts: ["go", "went", "gone", "going"], ans: 0, explain: "Sau trợ động từ 'Did', động từ chính luôn trở về nguyên mẫu 'go'." },
    { id: "f5", tag: "Tương lai đơn", q: "In 2040, smart houses ___ solar energy to save electricity.", opts: ["use", "used", "will use", "using"], ans: 2, explain: "Mốc tương lai 'In 2040' diễn tả dự đoán → dùng 'will + V nguyên mẫu' ('will use')." },
    { id: "f6", tag: "Đại từ sở hữu", q: "That blue helmet is not my helmet. ___ is orange.", opts: ["My", "Me", "Mine", "I"], ans: 2, explain: "Đứng một mình làm chủ ngữ thay cho 'my helmet' → dùng đại từ sở hữu 'Mine'." },
    { id: "f7", tag: "Danh từ số nhiều", q: "How many ___ are there in the schoolyard?", opts: ["child", "childs", "children", "childes"], ans: 2, explain: "'child' là danh từ số nhiều bất quy tắc → 'children' (không thêm -s)." },
    { id: "f8", tag: "Động từ BQT", q: "Our football team ___ the final match yesterday!", opts: ["win", "winned", "won", "wins"], ans: 2, explain: "Quá khứ V2 của 'win' là 'won' (không phải winned)." },
    { id: "f9", tag: "Phát âm -s/-es", q: "Chọn từ có đuôi -s/-es phát âm khác các từ còn lại:", opts: ["book<u>s</u>", "lamp<u>s</u>", "robot<u>s</u>", "pen<u>s</u>"], ans: 3, explain: "books, lamps, robots có đuôi /s/ (sau k, p, t). Riêng 'pens' sau âm hữu thanh /n/ → đọc /z/." },
    { id: "f10", tag: "Phát âm -ed", q: "Chọn từ có đuôi -ed phát âm là /ɪd/:", opts: ["watch<u>ed</u>", "play<u>ed</u>", "visit<u>ed</u>", "help<u>ed</u>"], ans: 2, explain: "'visit' tận cùng bằng âm /t/ ('Tiền Đô') nên 'visited' phát âm đuôi /ɪd/." }
  ]
};
