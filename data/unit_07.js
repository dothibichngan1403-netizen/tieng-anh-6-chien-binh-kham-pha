/* Unit 7: Television — Global Success 6 (Học kỳ 2) — Nội dung tự biên soạn 100% */
window.TA6_UNITS = window.TA6_UNITS || [];
window.TA6_UNITS.push({
  id: 7,
  term: 2,
  code: "Unit 7",
  title: "Television",
  titleVi: "Truyền hình & các chương trình hay",
  svgHero: "u7_smart_tv",
  summary: "Chương trình TV & tính từ nhận xét; âm /θ/ – /ð/; Câu hỏi Wh-questions & Liên từ and / but / so.",

  vocab: [
    { word: "animated film", pos: "n", ipa: "/ˈænɪmeɪtɪd fɪlm/", vi: "phim hoạt hình", exampleEn: "My brother loves watching animated films about robots.", exampleVi: "Em trai mình mê xem phim hoạt hình về robot.", tip: "Cũng hay gọi là cartoon", svg: "u7_smart_tv" },
    { word: "cartoon", pos: "n", ipa: "/kɑːˈtuːn/", vi: "hoạt hình ngắn", exampleEn: "This funny cartoon makes me laugh hard.", exampleVi: "Phim hoạt hình vui này làm mình cười ngặt nghẽo.", tip: "Nhấn âm 2: car-TOON", svg: "u7_smart_tv" },
    { word: "channel", pos: "n", ipa: "/ˈtʃænl/", vi: "kênh truyền hình", exampleEn: "Switch to the science channel at seven o'clock!", exampleVi: "Chuyển sang kênh khoa học lúc 7 giờ đi!", tip: "channel 7 = kênh số 7", svg: "u7_remote_control" },
    { word: "character", pos: "n", ipa: "/ˈkærəktər/", vi: "nhân vật", exampleEn: "The brave explorer is my favourite character.", exampleVi: "Nhà thám hiểm dũng cảm là nhân vật mình thích nhất.", tip: "Chữ ch đọc /k/!", svg: "mascot_explorer" },
    { word: "comedy", pos: "n", ipa: "/ˈkɒmədi/", vi: "phim hài", exampleEn: "We watch a family comedy on Saturday night.", exampleVi: "Nhà mình xem phim hài gia đình tối thứ Bảy.", tip: "Tính từ liên quan: funny", svg: "u7_smart_tv" },
    { word: "documentary", pos: "n", ipa: "/ˌdɒkjuˈmentri/", vi: "phim tài liệu", exampleEn: "The wildlife documentary shows clever dolphins.", exampleVi: "Phim tài liệu động vật chiếu những chú cá heo thông minh.", tip: "Cung cấp kiến thức thật", svg: "u7_wildlife_doc" },
    { word: "game show", pos: "n", ipa: "/ˈɡeɪm ʃəʊ/", vi: "trò chơi truyền hình", exampleEn: "My dad answers quiz questions on the game show.", exampleVi: "Bố mình trả lời câu đố trên trò chơi truyền hình.", tip: "game (trò chơi) + show (chương trình)", svg: "u7_smart_tv" },
    { word: "talent show", pos: "n", ipa: "/ˈtælənt ʃəʊ/", vi: "chương trình tìm kiếm tài năng", exampleEn: "A young drummer won the talent show last night.", exampleVi: "Một tay trống nhí đã thắng chương trình tài năng tối qua.", tip: "talent = tài năng", svg: "u7_news_reporter" },
    { word: "news", pos: "n", ipa: "/njuːz/", vi: "bản tin thời sự", exampleEn: "My parents watch the evening news at seven.", exampleVi: "Bố mẹ mình xem bản tin tối lúc 7 giờ.", tip: "Có chữ -s nhưng là SỐ ÍT (The news is...)", svg: "u7_news_reporter" },
    { word: "remote control", pos: "n", ipa: "/rɪˌməʊt kənˈtrəʊl/", vi: "điều khiển từ xa", exampleEn: "Who left the remote control under the sofa?", exampleVi: "Ai để quên cái điều khiển dưới ghế sofa thế?", tip: "remote = ở xa", svg: "u7_remote_control" },
    { word: "viewer", pos: "n", ipa: "/ˈvjuːər/", vi: "khán giả xem truyền hình", exampleEn: "Millions of viewers watched the final match.", exampleVi: "Hàng triệu khán giả đã xem trận chung kết.", tip: "view (xem) + er (người)", svg: "u7_smart_tv" },
    { word: "programme", pos: "n", ipa: "/ˈprəʊɡræm/", vi: "chương trình (Anh-Anh)", exampleEn: "What is your favourite TV programme?", exampleVi: "Chương trình TV yêu thích của cậu là gì?", tip: "Anh-Mỹ viết là program", svg: "u7_smart_tv" },
    { word: "educational", pos: "adj", ipa: "/ˌedʒuˈkeɪʃənl/", vi: "mang tính giáo dục", exampleEn: "Science shows are fun and educational.", exampleVi: "Chương trình khoa học vừa vui vừa bổ ích.", tip: "education → educational", svg: "u7_wildlife_doc" },
    { word: "entertaining", pos: "adj", ipa: "/ˌentəˈteɪnɪŋ/", vi: "giải trí, thú vị", exampleEn: "That magic show was super entertaining!", exampleVi: "Chương trình ảo thuật đó siêu giải trí luôn!", tip: "Làm khán giả vui vẻ", svg: "u7_smart_tv" },
    { word: "clever", pos: "adj", ipa: "/ˈklevər/", vi: "thông minh, lanh trí", exampleEn: "The clever fox saved his whole team.", exampleVi: "Chú cáo thông minh cứu cả đội.", tip: "Cũng học ở Unit 3!", svg: "u7_wildlife_doc" },
    { word: "boring", pos: "adj", ipa: "/ˈbɔːrɪŋ/", vi: "nhàm chán", exampleEn: "I changed the channel because the show was boring.", exampleVi: "Mình đổi kênh vì chương trình chán quá.", tip: "Trái nghĩa với exciting / interesting", svg: "u7_remote_control" },
    { word: "compete", pos: "v", ipa: "/kəmˈpiːt/", vi: "thi đấu, tranh tài", exampleEn: "Ten teams compete in the science quiz show.", exampleVi: "Mười đội tranh tài trong cuộc thi đố khoa học.", tip: "competition (n) = cuộc thi", svg: "u7_news_reporter" }
  ],

  pronunciation: {
    title: "Phân biệt âm /θ/ (thổi gió) và /ð/ (rung cổ)",
    guide: "Đặt nhẹ đầu lưỡi giữa hai hàm răng. Âm /θ/ chỉ thổi hơi nhẹ (không rung cổ họng). Âm /ð/ làm rung rõ cổ họng!",
    pairs: [
      { soundA: "/θ/", wordA: "theatre", ipaA: "/ˈθɪətər/", viA: "nhà hát", soundB: "/ð/", wordB: "there", ipaB: "/ðeər/", viB: "ở đó" },
      { soundA: "/θ/", wordA: "think", ipaA: "/θɪŋk/", viA: "suy nghĩ", soundB: "/ð/", wordB: "this", ipaB: "/ðɪs/", viB: "cái này" },
      { soundA: "/θ/", wordA: "earth", ipaA: "/ɜːθ/", viA: "Trái Đất", soundB: "/ð/", wordB: "weather", ipaB: "/ˈweðər/", viB: "thời tiết" },
      { soundA: "/θ/", wordA: "thanks", ipaA: "/θæŋks/", viA: "cảm ơn", soundB: "/ð/", wordB: "brother", ipaB: "/ˈbrʌðər/", viB: "anh/em trai" }
    ],
    tip: "Các từ chỉ trỏ ngắn (this, that, these, those, the, they, there) và từ gia đình (father, mother, brother) hầu hết đọc /ð/!"
  },

  grammar: [
    {
      title: "Câu hỏi có từ để hỏi (Wh-questions)",
      quick10s: "Dùng để hỏi thông tin cụ thể: What (gì), Where (ở đâu), When (khi nào), Who (ai), Why (tại sao), How often (bao lâu một lần), What time (mấy giờ).",
      formula: "Wh-word + trợ động từ (do/does/is/are/did/will) + S + (V)...?",
      examples: [
        { en: "What channel is the football match on?", vi: "Trận bóng đá chiếu trên kênh nào thế?" },
        { en: "How often do you watch documentaries?", vi: "Cậu có thường xem phim tài liệu không?" },
        { en: "Why do you like that animated film?", vi: "Tại sao cậu thích bộ phim hoạt hình đó?" },
        { en: "Who is your favourite TV character?", vi: "Nhân vật TV yêu thích của cậu là ai?" }
      ],
      traps: [
        "Đừng quên trợ động từ 'do/does' khi có động từ thường! Viết 'What time DOES it start?', không viết 'What time it starts?'."
      ]
    },
    {
      title: "Liên từ trong câu ghép: AND – BUT – SO",
      quick10s: "AND nối ý tương đồng ('và'). BUT nối ý trái ngược ('nhưng'). SO chỉ kết quả ('vì vậy, nên').",
      formula: "Mệnh đề 1, and / but / so + mệnh đề 2\n(Luôn đặt dấu phẩy trước but và so!)",
      examples: [
        { en: "The show is funny, and it teaches us science.", vi: "Chương trình vừa vui, lại vừa dạy khoa học." },
        { en: "I like that game show, but it starts too late.", vi: "Mình thích trò chơi truyền hình đó, nhưng chiếu muộn quá." },
        { en: "It is raining outside, so we stay home and watch TV.", vi: "Ngoài trời đang mưa, nên tụi mình ở nhà xem TV." }
      ],
      traps: [
        "Không dùng cả 'Because' và 'so' trong cùng 1 câu! (Viết 'It rains, so I stay home' HOẶC 'Because it rains, I stay home')."
      ]
    }
  ],

  compareTable: {
    title: "Bí kíp chọn nhanh AND / BUT / SO",
    headers: ["Liên từ", "Vai trò", "Mẹo nối câu nhanh"],
    rows: [
      ["and", "Thêm thông tin cùng chiều", "Vui + bổ ích → funny and educational"],
      ["but", "Đối lập, trái ngược", "Hay + chiếu trễ → exciting, but late"],
      ["so", "Kết quả của việc phía trước", "Hết bài → bật TV (finished, so watched)"]
    ]
  },

  workedExamples: [
    {
      question: "Chọn liên từ: I want to watch the match, ______ I must finish my Maths homework first.",
      steps: [
        "Bước 1: Ý 1 là 'muốn xem bóng đá', ý 2 là 'phải làm xong bài Toán trước' → hai ý trái ngược/cản nhau.",
        "Bước 2: Chọn liên từ đối lập 'but'.",
        "Bước 3: Đọc lại cả câu cho tự nhiên."
      ],
      answer: "but"
    },
    {
      question: "Điền từ để hỏi: ______ do you watch the sports channel? — Twice a week.",
      steps: [
        "Bước 1: Nhìn câu trả lời 'Twice a week' (hai lần một tuần) → chỉ tần suất.",
        "Bước 2: Từ để hỏi tần suất là 'How often'.",
        "Bước 3: Đọc kiểm tra ngữ pháp câu hỏi."
      ],
      answer: "How often"
    }
  ],

  dialogue: {
    context: "Tối thứ Sáu, Minh và anh trai chọn chương trình TV để cả nhà cùng xem.",
    svg: "u7_remote_control",
    lines: [
      { speaker: "Brother", avatar: "mascot_explorer", en: "Hey Minh, pass me the remote control! What's on tonight?", vi: "Minh ơi, đưa anh cái điều khiển nào! Tối nay có gì hay?" },
      { speaker: "Minh", avatar: "mascot_robot", en: "There's a wildlife documentary on Channel 4, and a comedy on Channel 7.", vi: "Có phim tài liệu động vật trên kênh 4, và phim hài trên kênh 7." },
      { speaker: "Brother", avatar: "mascot_explorer", en: "What time does the documentary start?", vi: "Phim tài liệu chiếu lúc mấy giờ thế?" },
      { speaker: "Minh", avatar: "mascot_robot", en: "At 7:30 p.m.! It's about deep-sea robots and whales.", vi: "Lúc 7 giờ 30 tối! Nó nói về robot biển sâu và cá voi đấy." },
      { speaker: "Brother", avatar: "mascot_explorer", en: "Sounds awesome! I like comedies, but science documentaries are cooler.", vi: "Nghe đỉnh đấy! Anh thích phim hài, nhưng phim tài liệu khoa học ngầu hơn." },
      { speaker: "Minh", avatar: "mascot_robot", en: "Great, so let's watch Channel 4 together after dinner!", vi: "Tuyệt, vậy tụi mình cùng xem kênh 4 sau bữa tối nhé!" }
    ],
    everydayEnglish: {
      title: "Mẫu câu hỏi và gợi ý chương trình TV",
      phrases: [
        { en: "What's on Channel 7 tonight?", vi: "Tối nay kênh 7 chiếu gì thế?", note: "Hỏi lịch phát sóng" },
        { en: "I love it because it's educational.", vi: "Mình thích nó vì nó rất bổ ích.", note: "Nêu lý do" },
        { en: "Don't watch too much TV!", vi: "Đừng xem TV nhiều quá nhé!", note: "Nhắc giữ gìn mắt" },
        { en: "Let's turn it off after this show.", vi: "Xem xong chương trình này tắt nhé.", note: "Thỏa thuận giờ xem" }
      ]
    }
  },

  reading: {
    title: "How One Science Show Inspired a Young Inventor",
    svg: "u7_wildlife_doc",
    keywords: [
      { word: "inventor", ipa: "/ɪnˈventər/", vi: "nhà phát minh" },
      { word: "ocean", ipa: "/ˈəʊʃn/", vi: "đại dương" },
      { word: "broadcast", ipa: "/ˈbrɔːdkɑːst/", vi: "phát sóng" },
      { word: "schedule", ipa: "/ˈʃedjuːl/", vi: "lịch trình" },
      { word: "screen time", ipa: "/ˈskriːn taɪm/", vi: "thời gian nhìn màn hình" },
      { word: "quiz", ipa: "/kwɪz/", vi: "cuộc thi đố vui" }
    ],
    paragraphs: [
      {
        en: "Most boys in class 6C love football, and Phong does too. However, his favourite evening activity is watching a science TV programme called 'Future Makers'. It broadcasts every Wednesday at 7:00 p.m. The show is exciting and educational because young hosts test clever robots and explore ocean secrets.",
        vi: "Hầu hết con trai lớp 6C đều mê bóng đá, và Phong cũng vậy. Tuy nhiên, hoạt động buổi tối cậu thích nhất là xem chương trình khoa học 'Future Makers'. Chương trình phát sóng mỗi tối thứ Tư lúc 7 giờ. Nó rất sôi động và bổ ích vì các bạn dẫn trẻ thử nghiệm robot thông minh và khám phá bí mật đại dương."
      },
      {
        en: "Phong's parents keep a strict TV schedule, so he only watches one hour a day. Last month, he tried a quiz from the show and built a mini solar fan from old cardboard. He loves TV, but he always remembers to rest his eyes and play outside every afternoon!",
        vi: "Bố mẹ Phong giữ lịch xem TV chặt chẽ nên cậu chỉ xem một giờ mỗi ngày. Tháng trước, cậu thử làm câu đố trên chương trình và lắp chiếc quạt năng lượng mặt trời mini từ bìa cũ. Cậu thích TV, nhưng luôn nhớ cho mắt nghỉ ngơi và chạy nhảy ngoài trời mỗi chiều!"
      }
    ],
    questions: [
      { q: "What is the name of Phong's favourite TV show?", opts: ["Super Football", "Future Makers", "Robot Wars", "Ocean Kids"], ans: 1, evidence: "watching a science TV programme called 'Future Makers'.", explain: "Tên chương trình là 'Future Makers'." },
      { q: "When does the show broadcast?", opts: ["Every Monday at 8 p.m.", "Every Wednesday at 7 p.m.", "Every Sunday morning", "Every Friday night"], ans: 1, evidence: "It broadcasts every Wednesday at 7:00 p.m.", explain: "Phát sóng mỗi thứ Tư lúc 7 giờ tối." },
      { q: "How long does Phong watch TV each day?", opts: ["One hour", "Three hours", "Five hours", "All day"], ans: 0, evidence: "so he only watches one hour a day.", explain: "Phong chỉ xem 1 giờ mỗi ngày." },
      { q: "What did Phong build last month?", opts: ["A real boat", "A mini solar fan", "A big TV", "A guitar"], ans: 1, evidence: "built a mini solar fan from old cardboard.", explain: "Chiếc quạt năng lượng mặt trời mini từ bìa cứng cũ." },
      { q: "What healthy habit does Phong keep?", opts: ["Never goes outside", "Rests his eyes and plays outside every afternoon", "Watches TV at midnight", "Skips homework"], ans: 1, evidence: "he always remembers to rest his eyes and play outside every afternoon!", explain: "Nghỉ mắt và chơi ngoài trời mỗi chiều." }
    ]
  },

  listening: {
    title: "Audio Nhiệm Vụ: Khảo Sát Thói Quen Xem TV",
    intro: "Nghe phóng viên nhỏ phỏng vấn bạn An về chương trình yêu thích.",
    transcript: [
      { en: "Hi An! What is your favourite TV programme?", vi: "Chào An! Chương trình TV yêu thích của cậu là gì?" },
      { en: "I love 'Animal Rescue' on the Discovery Channel.", vi: "Mình mê 'Cứu hộ động vật' trên kênh Discovery." },
      { en: "When is it on TV?", vi: "Chương trình đó chiếu khi nào?" },
      { en: "Every Friday evening at six thirty.", vi: "Mỗi tối thứ Sáu lúc 6 giờ 30." },
      { en: "I like comedies too, but documentaries teach me real facts.", vi: "Mình cũng thích phim hài, nhưng phim tài liệu dạy mình nhiều điều thực tế." },
      { en: "And how often do you watch TV? — Only forty-five minutes a day!", vi: "Cậu có hay xem TV không? — Chỉ 45 phút mỗi ngày thôi!" }
    ],
    fillBlanks: [
      { before: "An loves 'Animal", after: "' on TV.", answers: ["rescue", "Rescue"], hint: "Cứu hộ (bắt đầu bằng R).", explain: "'Animal Rescue'." },
      { before: "It is on every", after: "evening at 6:30.", answers: ["friday", "Friday"], hint: "Thứ Sáu.", explain: "'Every Friday evening'." },
      { before: "Documentaries teach An real", after: ".", answers: ["facts"], hint: "Sự thật / kiến thức thực tế.", explain: "'teach me real facts'." },
      { before: "An watches TV for", after: "minutes a day.", answers: ["45", "forty-five"], hint: "Con số dưới 60.", explain: "'forty-five minutes a day'." }
    ],
    mcq: [
      { q: "Which channel shows 'Animal Rescue'?", opts: ["Sports 2", "Discovery Channel", "Music Box", "Kids News"], ans: 1, explain: "'on the Discovery Channel'." },
      { q: "What other programme type does An like?", opts: ["Comedies", "News only", "Weather", "Ads"], ans: 0, explain: "'I like comedies too'." },
      { q: "Why does An prefer documentaries?", opts: ["They are noisy", "They teach real facts", "They are boring", "They are very short"], ans: 1, explain: "Vì nó dạy kiến thức thực tế." }
    ]
  },

  writing: {
    taskTitle: "Viết đoạn văn (50–70 từ) về thói quen xem TV của con",
    steps: [
      { step: 1, title: "Thời lượng xem", prompt: "Mỗi ngày con xem TV khoảng bao lâu? Mấy giờ?" },
      { step: 2, title: "Chương trình thích", prompt: "Con thích phim hoạt hình, thể thao hay phim tài liệu?" },
      { step: 3, title: "Nối câu and / but / so", prompt: "Dùng ít nhất 2 trong 3 liên từ and, but, so." },
      { step: 4, title: "Lời cam kết tốt", prompt: "Nói cách con giữ mắt khỏe và ưu tiên việc học." }
    ],
    sentenceFrames: [
      "I usually watch TV for about ___ minutes / one hour a day.",
      "My favourite programme is ___ on ___ Channel.",
      "It is very ___ and ___.",
      "I also like ___, but I never watch TV too late.",
      "I finish my homework first, so my parents are happy.",
      "Watching smart shows helps me relax and learn new things!"
    ],
    sampleEn: "I usually watch TV for about 45 minutes a day after dinner. My favourite TV programme is a wildlife documentary on Channel 4. It is exciting and educational, so I learn many facts about sea animals and robots. I also enjoy animated films, but I never stay up late to watch them. I always finish my homework first, so I keep both good grades and healthy eyes!",
    sampleVi: "Mình thường xem TV khoảng 45 phút mỗi ngày sau bữa tối. Chương trình yêu thích của mình là phim tài liệu động vật trên kênh 4. Nó vừa hấp dẫn vừa bổ ích, nên mình học được nhiều điều về sinh vật biển và robot. Mình cũng thích phim hoạt hình, nhưng không bao giờ thức khuya xem. Mình luôn làm xong bài trước, nên vừa giữ điểm tốt vừa bảo vệ mắt!"
  },

  lookingBack: {
    questions: [
      { type: "mcq", tag: "Phát âm", q: "Chọn từ bắt đầu bằng âm /θ/ (thổi gió):", opts: ["<u>th</u>is", "<u>th</u>ere", "<u>th</u>ink", "<u>th</u>ey"], ans: 2, explain: "think đọc /θ/; this, there, they đọc /ð/." },
      { type: "mcq", tag: "Phát âm", q: "Chọn từ chứa âm /ð/:", opts: ["ear<u>th</u>", "<u>th</u>anks", "<u>th</u>eatre", "wea<u>th</u>er"], ans: 3, explain: "weather /ˈweðər/ chứa âm /ð/." },
      { type: "mcq", tag: "Từ vựng", q: "Use the ______ to switch from Channel 2 to Channel 7.", opts: ["remote control", "compass", "plaster", "sleeping bag"], ans: 0, explain: "Điều khiển TV = remote control." },
      { type: "mcq", tag: "Từ vựng", q: "That wildlife ______ taught us how sharks swim.", opts: ["comedy", "documentary", "talent show", "cartoon"], ans: 1, explain: "Phim tài liệu = documentary." },
      { type: "mcq", tag: "Wh-questions", q: "______ do you watch TV? — Every weekend.", opts: ["Where", "Who", "How often", "What"], ans: 2, explain: "Trả lời tần suất 'Every weekend' → How often." },
      { type: "mcq", tag: "Wh-questions", q: "______ does the game show start? — At 8 p.m.", opts: ["What time", "Why", "Who", "Where"], ans: 0, explain: "Hỏi giờ cụ thể → What time." },
      { type: "mcq", tag: "Liên từ", q: "The cartoon is funny, ______ it is a bit too long.", opts: ["and", "but", "so", "or"], ans: 1, explain: "Vui đối lập với hơi dài → but." },
      { type: "mcq", tag: "Liên từ", q: "I finished my homework early, ______ I watched the match.", opts: ["but", "so", "because", "although"], ans: 1, explain: "Chỉ kết quả → so." },
      { type: "mcq", tag: "Từ vựng", q: "A show where singers and dancers compete is a ______.", opts: ["weather forecast", "talent show", "news", "cartoon"], ans: 1, explain: "Chương trình tài năng = talent show." },
      { type: "input", tag: "Liên từ", q: "Điền and / but / so: It was hot, ______ we turned on the fan.", answers: ["so"], hint: "Mệnh đề sau là kết quả.", explain: "so." },
      { type: "input", tag: "Wh-questions", q: "Điền từ để hỏi: ______ is your favourite character? — Spider-Man!", answers: ["who"], hint: "Hỏi người / nhân vật.", explain: "Who." },
      { type: "input", tag: "Từ vựng", q: "Điền từ tiếng Anh chỉ 'khán giả xem TV' (6 chữ cái):", answers: ["viewer"], hint: "view + er.", explain: "viewer." }
    ],
    miniProject: {
      title: "Thử thách sáng tạo: Lập Lịch TV Thông Minh Trong Tuần",
      mission: "Thiết kế bảng thời khóa biểu TV 3 ngày (thứ Sáu, Bảy, Chủ nhật) lành mạnh cho cả nhà.",
      steps: [
        "Chọn 3 chương trình bổ ích (educational, science, sports).",
        "Ghi rõ Channel, Time và lý do chọn bằng tiếng Anh.",
        "Giới hạn tổng thời gian xem <= 60 phút/ngày!"
      ],
      bonusTip: "Dùng liên từ 'and', 'but', 'so' trong phần ghi chú nhỏ bên dưới bảng!"
    }
  },

  workbook: {
    partA: [
      { q: "Chọn từ có âm gạch chân khác loại:", opts: ["<u>th</u>ree", "<u>th</u>in", "<u>th</u>anks", "<u>th</u>ese"], ans: 3, explain: "these đọc /ð/, ba từ còn lại đọc /θ/." },
      { q: "Chọn từ có âm /θ/:", opts: ["<u>th</u>at", "mo<u>th</u>er", "ear<u>th</u>", "<u>th</u>ey"], ans: 2, explain: "earth tận cùng /θ/." },
      { q: "Chọn từ có chữ 'ch' đọc /k/:", opts: ["<u>ch</u>annel", "<u>ch</u>aracter", "<u>ch</u>ess", "<u>ch</u>eap"], ans: 1, explain: "character đọc /ˈkærəktər/." }
    ],
    partB: [
      { q: "The evening news ______ very interesting tonight.", opts: ["are", "is", "were", "do"], ans: 1, explain: "'news' luôn là danh từ không đếm được số ít → 'is'." },
      { q: "It started to rain heavily, ______ they cancelled the outdoor match.", opts: ["and", "but", "so", "or"], ans: 2, explain: "Kết quả → so." },
      { q: "Tìm lỗi sai: 'Because I was tired, so I went to bed early.'", opts: ["Because", "was tired", "so", "early"], ans: 2, explain: "Không dùng cả 'Because' và 'so' trong cùng 1 câu → bỏ 'so'." },
      { q: "My favourite TV ______ is a clever robot named Spark.", opts: ["channel", "viewer", "character", "remote"], ans: 2, explain: "Nhân vật TV = character." }
    ],
    partC: [
      { q: "Nam: 'Why do you watch the science show?' — Khoa: '______'", opts: ["At 7 p.m.", "Because it's fun and educational.", "Channel 4.", "Yes, I do."], ans: 1, explain: "Câu hỏi 'Why' → trả lời bắt đầu bằng 'Because'." },
      { q: "Dad: 'Turn off the TV, it's late!' — Huy: '______'", opts: ["OK, Dad. Good night!", "It is a comedy.", "Where is the remote?", "Two viewers."], ans: 0, explain: "Vâng lời bố lịch sự." }
    ],
    partD: {
      title: "Hoàn thành đoạn văn về chương trình trò chơi truyền hình",
      passage: "Every Saturday evening, my family watches a fun __(1)__ called 'Brain Boost'. Ten clever students __(2)__ in exciting science and history rounds. I love the show __(3)__ the questions are challenging, __(4)__ the host is super funny. __(5)__ do we watch it together? Because we love shouting out the answers!",
      blanks: [
        { num: 1, opts: ["game show", "pillow", "tent", "compass"], ans: 0, explain: "Trò chơi truyền hình = game show." },
        { num: 2, opts: ["compete", "sweep", "decorate", "litter"], ans: 0, explain: "Tranh tài = compete." },
        { num: 3, opts: ["but", "because", "so", "or"], ans: 1, explain: "Giải thích lý do → because." },
        { num: 4, opts: ["and", "but", "yet", "nor"], ans: 0, explain: "Thêm ý cùng chiều (thú vị + MC vui) → and." },
        { num: 5, opts: ["Where", "Why", "When", "Who"], ans: 1, explain: "Câu trả lời bắt đầu bằng 'Because...' → Why." }
      ]
    },
    partE: [
      { mode: "reorder", prompt: "Sắp xếp thành câu ghép đúng:", words: ["funny,", "but", "is", "too", "It", "is", "long.", "it"], answers: ["it is funny, but it is too long.", "it is funny, but it is too long"], hint: "It is funny, but...", explain: "It is funny, but it is too long." },
      { mode: "reorder", prompt: "Sắp xếp câu hỏi Wh-:", words: ["channel", "What", "the", "is", "match", "on?"], answers: ["what channel is the match on?", "what channel is the match on"], hint: "What channel is...", explain: "What channel is the match on?" },
      { mode: "rewrite", prompt: "Nối câu dùng 'so': I was hungry. I made a sandwich. → I was hungry, ______", answers: ["i was hungry, so i made a sandwich.", "i was hungry, so i made a sandwich"], hint: "Dùng dấu phẩy rồi 'so'.", explain: "I was hungry, so I made a sandwich." }
    ]
  }
});
