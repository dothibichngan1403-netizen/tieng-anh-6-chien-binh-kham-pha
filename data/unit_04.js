/* Unit 4: My Neighbourhood — Global Success 6 (Học kỳ 1) — Nội dung tự biên soạn 100% */
window.TA6_UNITS = window.TA6_UNITS || [];
window.TA6_UNITS.push({
  id: 4,
  term: 1,
  code: "Unit 4",
  title: "My Neighbourhood",
  titleVi: "Khu phố của mình",
  svgHero: "u4_city_map",
  summary: "Địa điểm quanh phố & chỉ đường, âm /ɪ/ – /iː/, Tính từ so sánh hơn (Comparative adjectives).",

  vocab: [
    { word: "neighbourhood", pos: "n", ipa: "/ˈneɪbəhʊd/", vi: "khu phố, vùng lân cận", exampleEn: "My neighbourhood is peaceful and clean.", exampleVi: "Khu phố của mình rất yên bình và sạch sẽ.", tip: "neighbour (hàng xóm) + hood", svg: "u4_city_map" },
    { word: "square", pos: "n", ipa: "/skweər/", vi: "quảng trường", exampleEn: "Children ride bikes around the town square.", exampleVi: "Trẻ em đạp xe quanh quảng trường thị trấn.", tip: "Cũng có nghĩa là hình vuông!", svg: "u4_park_bench" },
    { word: "railway station", pos: "n", ipa: "/ˈreɪlweɪ ˈsteɪʃn/", vi: "nhà ga xe lửa", exampleEn: "The railway station is five minutes from here.", exampleVi: "Nhà ga xe lửa cách đây năm phút.", tip: "rail (đường ray) + station (ga)", svg: "u4_railway_station" },
    { word: "cathedral", pos: "n", ipa: "/kəˈθiːdrəl/", vi: "nhà thờ lớn", exampleEn: "The old cathedral is a famous landmark.", exampleVi: "Nhà thờ lớn cổ là địa danh nổi tiếng.", tip: "Nhấn âm 2: ca-THE-dral", svg: "u4_city_map" },
    { word: "art gallery", pos: "n", ipa: "/ˈɑːt ɡæləri/", vi: "phòng trưng bày nghệ thuật", exampleEn: "We saw robot paintings at the art gallery.", exampleVi: "Tụi mình xem tranh vẽ robot ở phòng trưng bày.", tip: "gallery = khu trưng bày", svg: "u4_city_map" },
    { word: "memorial", pos: "n", ipa: "/məˈmɔːriəl/", vi: "đài tưởng niệm", exampleEn: "There is a stone memorial in the park.", exampleVi: "Có một đài tưởng niệm bằng đá trong công viên.", tip: "memory (ký ức) → memorial", svg: "u4_park_bench" },
    { word: "temple", pos: "n", ipa: "/ˈtempl/", vi: "ngôi đền", exampleEn: "Our family visits the temple near the lake.", exampleVi: "Nhà mình thăm ngôi đền gần hồ.", tip: "Ngắn gọn, dễ nhớ!", svg: "u4_city_map" },
    { word: "suburb", pos: "n", ipa: "/ˈsʌbɜːb/", vi: "vùng ngoại ô", exampleEn: "Life in the suburb is quieter than the centre.", exampleVi: "Cuộc sống ở ngoại ô yên tĩnh hơn trung tâm.", tip: "sub (phía ngoài) + urb (đô thị)", svg: "u4_park_bench" },
    { word: "modern", pos: "adj", ipa: "/ˈmɒdn/", vi: "hiện đại", exampleEn: "The new sports centre looks very modern.", exampleVi: "Trung tâm thể thao mới trông rất hiện đại.", tip: "Trái nghĩa với historic / old", svg: "u4_railway_station" },
    { word: "peaceful", pos: "adj", ipa: "/ˈpiːsfl/", vi: "yên bình", exampleEn: "The park is peaceful early in the morning.", exampleVi: "Công viên rất yên bình vào sáng sớm.", tip: "peace (hòa bình) + ful", svg: "u4_park_bench" },
    { word: "crowded", pos: "adj", ipa: "/ˈkraʊdɪd/", vi: "đông đúc", exampleEn: "The market is crowded on Sunday mornings.", exampleVi: "Chợ rất đông đúc vào sáng Chủ nhật.", tip: "crowd (đám đông) → crowded", svg: "u4_railway_station" },
    { word: "noisy", pos: "adj", ipa: "/ˈnɔɪzi/", vi: "ồn ào", exampleEn: "Main Street is noisier than Green Lane.", exampleVi: "Đường Chính ồn ào hơn ngõ Xanh.", tip: "So sánh hơn: noisier (y → ier)", svg: "u4_crossroads_sign" },
    { word: "convenient", pos: "adj", ipa: "/kənˈviːniənt/", vi: "tiện lợi", exampleEn: "Living near school is super convenient.", exampleVi: "Sống gần trường siêu tiện lợi luôn.", tip: "So sánh hơn: more convenient", svg: "u4_city_map" },
    { word: "narrow", pos: "adj", ipa: "/ˈnærəʊ/", vi: "hẹp", exampleEn: "That alley is too narrow for big buses.", exampleVi: "Con hẻm đó quá hẹp cho xe buýt lớn.", tip: "Trái nghĩa với wide (rộng)", svg: "u4_crossroads_sign" },
    { word: "turn right", pos: "v", ipa: "/tɜːn raɪt/", vi: "rẽ phải", exampleEn: "Go straight, then turn right at the lights.", exampleVi: "Đi thẳng, sau đó rẽ phải ở đèn giao thông.", tip: "Ngược lại: turn left (rẽ trái)", svg: "u4_crossroads_sign" },
    { word: "go straight", pos: "v", ipa: "/ɡəʊ streɪt/", vi: "đi thẳng", exampleEn: "Go straight ahead for two hundred metres.", exampleVi: "Đi thẳng phía trước hai trăm mét.", tip: "straight có 'gh' câm!", svg: "u4_crossroads_sign" },
    { word: "cross the road", pos: "v", ipa: "/krɒs ðə rəʊd/", vi: "băng qua đường", exampleEn: "Always look both ways before you cross the road.", exampleVi: "Luôn nhìn cả hai hướng trước khi sang đường.", tip: "cross = đi ngang qua", svg: "u4_crossroads_sign" }
  ],

  pronunciation: {
    title: "Phân biệt âm /ɪ/ (i ngắn) và /iː/ (i dài)",
    guide: "Âm /ɪ/ thả lỏng miệng, đọc ngắn nhanh dứt khoát. Âm /iː/ kéo nhẹ khóe miệng như đang cười mỉm và ngân hơi dài hơn!",
    pairs: [
      { soundA: "/ɪ/", wordA: "noisy", ipaA: "/ˈnɔɪzi/", viA: "ồn ào", soundB: "/iː/", wordB: "peaceful", ipaB: "/ˈpiːsfl/", viB: "yên bình" },
      { soundA: "/ɪ/", wordA: "historic", ipaA: "/hɪˈstɒrɪk/", viA: "lịch sử", soundB: "/iː/", wordB: "cheap", ipaB: "/tʃiːp/", viB: "rẻ" },
      { soundA: "/ɪ/", wordA: "live", ipaA: "/lɪv/", viA: "sinh sống", soundB: "/iː/", wordB: "leave", ipaB: "/liːv/", viB: "rời đi" },
      { soundA: "/ɪ/", wordA: "ship", ipaA: "/ʃɪp/", viA: "con tàu", soundB: "/iː/", wordB: "sheep", ipaB: "/ʃiːp/", viB: "con cừu" }
    ],
    tip: "Chữ 'ea', 'ee' thường là /iː/ dài (cheap, peaceful, street, sheep). Chữ 'i' đứng một mình thường là /ɪ/ ngắn (big, city, live, ship)."
  },

  grammar: [
    {
      title: "So sánh hơn với Tính từ ngắn (1 âm tiết)",
      quick10s: "Tính từ ngắn (big, fast, tall, old, cheap) chỉ cần thêm đuôi -er + than!",
      formula: "S1 + be + adj-er + than + S2\n(vd: A train is faster than a bike.)",
      examples: [
        { en: "My street is wider than your lane.", vi: "Đường của mình rộng hơn ngõ của cậu." },
        { en: "This park is bigger than the old one.", vi: "Công viên này lớn hơn công viên cũ." },
        { en: "The suburb is quieter than the city centre.", vi: "Ngoại ô yên tĩnh hơn trung tâm thành phố." }
      ],
      traps: [
        "1 nguyên âm giữa 2 phụ âm → nhân đôi phụ âm cuối: big → bigger, hot → hotter.",
        "Tính từ 2 âm tiết tận cùng -y → đổi y thành -ier: noisy → noisier, happy → happier."
      ]
    },
    {
      title: "So sánh hơn với Tính từ dài (2+ âm tiết) & Bất quy tắc",
      quick10s: "Tính từ dài (modern, peaceful, convenient, exciting) KHÔNG thêm -er mà đặt 'more' phía trước!",
      formula: "S1 + be + more + adj + than + S2\nBất quy tắc: good → better | bad → worse | far → farther/further",
      examples: [
        { en: "Living near a park is more peaceful than living on a highway.", vi: "Sống gần công viên yên bình hơn gần xa lộ." },
        { en: "This metro station is more modern than the old bus stop.", vi: "Ga tàu điện này hiện đại hơn bến xe cũ." },
        { en: "The new football pitch is better than the old one.", vi: "Sân bóng mới tốt hơn sân cũ." }
      ],
      traps: [
        "Tuyệt đối không viết 'more bigger' hay 'moderner'!",
        "Đừng quên chữ 'than' khi so sánh 2 đối tượng."
      ]
    }
  ],

  compareTable: {
    title: "Tóm tắt công thức So sánh hơn lớp 6",
    headers: ["Nhóm tính từ", "Cách biến đổi", "Ví dụ chuẩn"],
    rows: [
      ["Ngắn (1 âm tiết)", "+ er", "tall → taller, cheap → cheaper, big → bigger"],
      ["Tận cùng -y (2 âm tiết)", "y → ier", "noisy → noisier, busy → busier, dry → drier"],
      ["Dài (2–3+ âm tiết)", "more + adj", "modern → more modern, convenient → more convenient"],
      ["Bất quy tắc", "Học thuộc lòng", "good → better, bad → worse, far → farther"]
    ]
  },

  workedExamples: [
    {
      question: "Chia dạng so sánh hơn: The railway station is (crowded) ______ than the library.",
      steps: [
        "Bước 1: Đếm âm tiết của 'crowded' → 2 âm tiết (crowd-ed), không tận cùng -y.",
        "Bước 2: Đây là tính từ dài → thêm 'more' trước tính từ.",
        "Bước 3: Ghép vào câu có sẵn 'than'."
      ],
      answer: "more crowded"
    },
    {
      question: "Chia dạng so sánh hơn: Morning streets are (noisy) ______ than midnight streets.",
      steps: [
        "Bước 1: Xét từ 'noisy' (2 âm tiết nhưng tận cùng chữ -y).",
        "Bước 2: Áp dụng quy tắc đổi y → ier.",
        "Bước 3: Kiểm tra lại chính tả."
      ],
      answer: "noisier"
    }
  ],

  dialogue: {
    context: "Một du khách nước ngoài hỏi đường Khoa để đến nhà ga xe lửa.",
    svg: "u4_crossroads_sign",
    lines: [
      { speaker: "Tourist", avatar: "mascot_explorer", en: "Excuse me, can you tell me the way to the railway station?", vi: "Xin lỗi cháu, cháu chỉ đường đến nhà ga xe lửa giúp chú nhé?" },
      { speaker: "Khoa", avatar: "mascot_robot", en: "Sure! Go straight along this street for two blocks.", vi: "Dạ được ạ! Chú đi thẳng theo đường này qua hai dãy nhà." },
      { speaker: "Tourist", avatar: "mascot_explorer", en: "Then do I turn left at the square?", vi: "Rồi chú rẽ trái ở quảng trường hả?" },
      { speaker: "Khoa", avatar: "mascot_robot", en: "No, turn right at the traffic lights, next to the park.", vi: "Dạ không, chú rẽ phải ở đèn giao thông, cạnh công viên ấy ạ." },
      { speaker: "Tourist", avatar: "mascot_explorer", en: "Is it far from here?", vi: "Chỗ đó có xa đây không cháu?" },
      { speaker: "Khoa", avatar: "mascot_robot", en: "Not far! It's faster than taking the crowded bus.", vi: "Không xa đâu ạ! Đi bộ nhanh hơn đi xe buýt đông đúc nữa đó." }
    ],
    everydayEnglish: {
      title: "Mẫu câu hỏi và chỉ đường lịch sự",
      phrases: [
        { en: "Excuse me, where's the nearest park?", vi: "Xin lỗi, công viên gần nhất ở đâu ạ?", note: "Bắt đầu hỏi đường lịch sự" },
        { en: "Go straight ahead.", vi: "Đi thẳng về phía trước.", note: "Hướng dẫn đi thẳng" },
        { en: "Take the first turning on the left.", vi: "Rẽ trái ở ngã rẽ đầu tiên.", note: "Chỉ chỗ rẽ rõ ràng" },
        { en: "It's on your right.", vi: "Nó nằm bên tay phải của bạn.", note: "Chỉ đích đến" }
      ]
    }
  },

  reading: {
    title: "Two Sides of My Neighbourhood",
    svg: "u4_park_bench",
    keywords: [
      { word: "bakery", ipa: "/ˈbeɪkəri/", vi: "tiệm bánh mì" },
      { word: "traffic", ipa: "/ˈtræfɪk/", vi: "giao thông, xe cộ" },
      { word: "fresh air", ipa: "/freʃ eər/", vi: "không khí trong lành" },
      { word: "highway", ipa: "/ˈhaɪweɪ/", vi: "đường lớn, xa lộ" },
      { word: "dislike", ipa: "/dɪsˈlaɪk/", vi: "không thích" },
      { word: "lane", ipa: "/leɪn/", vi: "con ngõ nhỏ" }
    ],
    paragraphs: [
      {
        en: "I live in a lively neighbourhood near the river. There are many great things here. My school, a cool sports park, and a yummy bakery are all within walking distance, so life is super convenient. In the late afternoon, my friends and I play football near the square where the air feels fresher and cleaner than on the main road.",
        vi: "Mình sống trong một khu phố sôi động gần bờ sông. Có rất nhiều điều tuyệt vời ở đây. Trường học, công viên thể thao và tiệm bánh ngon đều ở gần đi bộ được, nên cuộc sống cực kỳ tiện lợi. Chiều muộn, tụi mình hay đá bóng gần quảng trường nơi không khí trong lành và sạch hơn đường lớn."
      },
      {
        en: "However, I dislike one thing: the traffic near the railway station is getting busier and noisier every year. The lanes behind the old market are also narrower than before. Still, I love my neighbourhood because the people are friendlier and the new library is much better than the old one!",
        vi: "Tuy nhiên, mình không thích một điều: giao thông gần nhà ga xe lửa càng ngày càng đông đúc và ồn ào hơn. Các con ngõ sau chợ cũ cũng hẹp hơn trước. Dù vậy, mình vẫn yêu khu phố của mình vì mọi người thân thiện hơn và thư viện mới tốt hơn nhiều so với thư viện cũ!"
      }
    ],
    questions: [
      { q: "Where is the writer's neighbourhood?", opts: ["High on a mountain", "Near the river", "In a desert", "Inside a forest"], ans: 1, evidence: "I live in a lively neighbourhood near the river.", explain: "Khu phố nằm gần bờ sông." },
      { q: "Why does the writer say life is convenient?", opts: ["There are no people", "School, park, and bakery are within walking distance", "He drives a race car", "Everything is free"], ans: 1, evidence: "My school, a cool sports park, and a yummy bakery are all within walking distance, so life is super convenient.", explain: "Vì trường, công viên và tiệm bánh đều đi bộ tới được." },
      { q: "What is the problem near the railway station?", opts: ["Too cold", "Busier and noisier traffic", "No bakery", "Dark lights"], ans: 1, evidence: "the traffic near the railway station is getting busier and noisier every year.", explain: "Giao thông ngày càng đông và ồn hơn." },
      { q: "What are the lanes behind the old market like?", opts: ["Wider", "Narrower than before", "Longer", "Newer"], ans: 1, evidence: "The lanes behind the old market are also narrower than before.", explain: "Hẹp hơn trước (narrower than before)." },
      { q: "Why does the writer still love the neighbourhood?", opts: ["Because of friendlier people and a better new library", "Because the buses are slow", "Because there is loud traffic", "Because he never goes out"], ans: 0, evidence: "because the people are friendlier and the new library is much better than the old one!", explain: "Mọi người thân thiện hơn và thư viện mới tốt hơn." }
    ]
  },

  listening: {
    title: "Audio Nhiệm Vụ: Chỉ Đường Đến Công Viên Robot",
    intro: "Nghe hướng dẫn từ nhà ga xe lửa đến công viên trung tâm và điền đúng thông tin.",
    transcript: [
      { en: "Start at the modern railway station on Oak Street.", vi: "Bắt đầu tại nhà ga xe lửa hiện đại trên đường Oak." },
      { en: "Walk straight past the old bakery and the art gallery.", vi: "Đi thẳng qua tiệm bánh cũ và phòng trưng bày nghệ thuật." },
      { en: "When you reach the crossroads, turn left into Green Lane.", vi: "Khi đến ngã tư, rẽ trái vào ngõ Green." },
      { en: "Green Lane is quieter and wider than Oak Street.", vi: "Ngõ Green yên tĩnh và rộng hơn đường Oak." },
      { en: "You will see the big town square on your right.", vi: "Bạn sẽ thấy quảng trường lớn bên tay phải." },
      { en: "The Robot Park is right opposite the square!", vi: "Công viên Robot nằm ngay đối diện quảng trường!" }
    ],
    fillBlanks: [
      { before: "Start at the modern railway station on", after: "Street.", answers: ["oak", "Oak"], hint: "Tên con đường 3 chữ cái.", explain: "'on Oak Street'." },
      { before: "Walk straight past the old bakery and the", after: ".", answers: ["art gallery"], hint: "Phòng trưng bày nghệ thuật.", explain: "'and the art gallery'." },
      { before: "At the crossroads, turn", after: "into Green Lane.", answers: ["left"], hint: "Rẽ trái.", explain: "'turn left into Green Lane'." },
      { before: "The Robot Park is", after: "the square.", answers: ["opposite"], hint: "Đối diện.", explain: "'opposite the square'." }
    ],
    mcq: [
      { q: "What is Green Lane like compared to Oak Street?", opts: ["Noisier and narrower", "Quieter and wider", "Hotter", "Smaller"], ans: 1, explain: "Yên tĩnh hơn và rộng hơn." },
      { q: "Where is the big town square?", opts: ["On your left", "On your right", "Behind the station", "Under the street"], ans: 1, explain: "'on your right'." },
      { q: "What landmark do you pass first?", opts: ["The old bakery", "The zoo", "The airport", "The school"], ans: 0, explain: "'past the old bakery and the art gallery'." }
    ]
  },

  writing: {
    taskTitle: "Viết đoạn văn (50–70 từ) miêu tả điểm thích và không thích về khu phố của con",
    steps: [
      { step: 1, title: "Giới thiệu khu phố", prompt: "Khu phố ở đâu? Thành phố hay ngoại ô?" },
      { step: 2, title: "3 điều con thích", prompt: "Có công viên, trường học, tiệm bánh hay bạn bè gần không?" },
      { step: 3, title: "1 điều chưa thích", prompt: "Đường hẹp, ồn hay đông xe vào giờ tan tầm?" },
      { step: 4, title: "Kết câu so sánh", prompt: "Dùng ít nhất 1 câu so sánh hơn (cleaner/quieter/better/more convenient)." }
    ],
    sentenceFrames: [
      "I live in a neighbourhood in ___.",
      "There are many things I like about it, such as ___ and ___.",
      "It is more convenient than ___ because ___.",
      "However, there is one thing I dislike: ___.",
      "The streets are sometimes noisier / narrower than ___.",
      "Still, I think my neighbourhood is a great place to live!"
    ],
    sampleEn: "I live in a nice neighbourhood in the suburbs of Ha Noi. There are many things I like about it. It is greener and more peaceful than the city centre. There is a big park, a swimming pool, and a library near my house. However, the bus stop is a bit far and the road is narrower near the market. Still, it is much better for cycling and playing sports with my friends!",
    sampleVi: "Mình sống ở một khu phố dễ thương tại vùng ngoại ô Hà Nội. Có nhiều điều mình rất thích ở đây. Khu phố xanh hơn và yên bình hơn trung tâm thành phố. Có công viên lớn, hồ bơi và thư viện gần nhà mình. Tuy nhiên, bến xe buýt hơi xa và con đường gần chợ hơi hẹp. Dù vậy, nơi đây tuyệt hơn nhiều để đạp xe và chơi thể thao cùng bạn bè!"
  },

  lookingBack: {
    questions: [
      { type: "mcq", tag: "Phát âm", q: "Chọn từ có âm gạch chân phát âm là /iː/:", opts: ["b<u>i</u>g", "l<u>i</u>ve", "p<u>ea</u>ceful", "sh<u>i</u>p"], ans: 2, explain: "peaceful /ˈpiːsfl/ chứa âm /iː/ dài." },
      { type: "mcq", tag: "Phát âm", q: "Chọn từ có âm gạch chân khác loại:", opts: ["ch<u>ea</u>p", "sh<u>ee</u>p", "str<u>ee</u>t", "c<u>i</u>ty"], ans: 3, explain: "city chứa âm /ɪ/ ngắn; ba từ còn lại chứa /iː/ dài." },
      { type: "mcq", tag: "Từ vựng", q: "The market is very ______ on Sunday; hundreds of people shop there.", opts: ["peaceful", "crowded", "empty", "quiet"], ans: 1, explain: "Hàng trăm người đi mua → crowded (đông đúc)." },
      { type: "mcq", tag: "Từ vựng", q: "This road is too ______ for two trucks to pass.", opts: ["wide", "modern", "narrow", "clean"], ans: 2, explain: "Quá hẹp → narrow." },
      { type: "mcq", tag: "So sánh hơn", q: "A town is usually ______ than a big city.", opts: ["quieter", "more quiet", "quietter", "most quiet"], ans: 0, explain: "quiet trong lớp 6 dùng 'quieter'." },
      { type: "mcq", tag: "So sánh hơn", q: "Living next to the metro is ______ than living far away.", opts: ["convenienter", "more convenient", "most convenient", "convenient"], ans: 1, explain: "Tính từ dài (convenient) → more convenient." },
      { type: "mcq", tag: "So sánh hơn", q: "His new bike is ______ than his old one.", opts: ["gooder", "more good", "better", "best"], ans: 2, explain: "Bất quy tắc: good → better." },
      { type: "mcq", tag: "Chỉ đường", q: "Go straight and ______ left at the square.", opts: ["turn", "walk up", "get", "sit"], ans: 0, explain: "Rẽ trái = turn left." },
      { type: "mcq", tag: "Giao tiếp", q: "Tourist: 'Excuse me, is there a post office near here?' — Nam: '______'", opts: ["Yes, turn right at the lights.", "I like football.", "It is noisy.", "Mine is blue."], ans: 0, explain: "Chỉ đường đúng trọng tâm câu hỏi." },
      { type: "input", tag: "So sánh hơn", q: "Chia dạng đúng: Ho Chi Minh City is (big) ______ than Da Nang.", answers: ["bigger"], hint: "Nhớ nhân đôi chữ g.", explain: "big → bigger." },
      { type: "input", tag: "So sánh hơn", q: "Chia dạng đúng: Main Street is (noisy) ______ than my lane.", answers: ["noisier"], hint: "Đổi y → ier.", explain: "noisy → noisier." },
      { type: "input", tag: "So sánh hơn", q: "Chia dạng đúng: This robot game is (bad) ______ than the old one.", answers: ["worse"], hint: "Bất quy tắc của 'bad'.", explain: "bad → worse." }
    ],
    miniProject: {
      title: "Thử thách sáng tạo: Bản đồ Hướng Dẫn Viên Nhí",
      mission: "Vẽ bản đồ khu phố từ nhà con đến trường hoặc công viên gần nhất.",
      steps: [
        "Vẽ 3 con đường và đánh dấu 4 địa điểm bằng tiếng Anh (park, bakery, square, library...).",
        "Vẽ mũi tên chỉ đường đi ngắn nhất từ nhà đến trường.",
        "Đọc to đoạn chỉ đường 4 câu sử dụng Go straight, Turn left, Turn right, Opposite."
      ],
      bonusTip: "Dùng so sánh hơn để khoe đường nào 'safer' hoặc 'faster'!"
    }
  },

  workbook: {
    partA: [
      { q: "Chọn từ có âm /ɪ/ ngắn:", opts: ["l<u>ea</u>ve", "h<u>i</u>storic", "sl<u>ee</u>p", "ch<u>ea</u>p"], ans: 1, explain: "historic chứa /ɪ/ ngắn." },
      { q: "Chọn từ có âm /iː/ dài:", opts: ["b<u>i</u>g", "sh<u>i</u>p", "s<u>i</u>t", "m<u>e</u>"], ans: 3, explain: "me /miː/ chứa âm /iː/ dài." },
      { q: "Chọn từ có âm gạch chân khác loại:", opts: ["n<u>oi</u>sy", "f<u>i</u>lm", "p<u>ea</u>ce", "l<u>i</u>ve"], ans: 2, explain: "peace đọc /iː/, noisy/film/live chứa /ɪ/." }
    ],
    partB: [
      { q: "The suburb is much ______ than the busy city centre.", opts: ["more peaceful", "peacefuler", "most peaceful", "peaceful"], ans: 0, explain: "peaceful là tính từ dài → more peaceful." },
      { q: "You can catch a fast train at the ______.", opts: ["bakery", "railway station", "art gallery", "temple"], ans: 1, explain: "Nhà ga xe lửa = railway station." },
      { q: "Tìm lỗi sai: 'This alley is more narrower than Oak Street.'", opts: ["This alley", "is", "more narrower", "than"], ans: 2, explain: "Không ghép cả 'more' và '-er' → bỏ 'more', giữ 'narrower'." },
      { q: "Excuse me, could you tell me the ______ to the square?", opts: ["road", "street", "way", "map"], ans: 2, explain: "Cấu trúc chuẩn: 'the way to...'." }
    ],
    partC: [
      { q: "Visitor: 'Thank you so much for helping me!' — Bao: '______'", opts: ["You're welcome!", "Turn left.", "It's narrower.", "Go straight."], ans: 0, explain: "Đáp lại lời cảm ơn: 'You're welcome!'." },
      { q: "Linh: 'Shall we walk to the library?' — Minh: '______'", opts: ["Sure, it's not far.", "Yes, it is bigger.", "No, I live here.", "On Oak Street."], ans: 0, explain: "Đồng ý rủ đi bộ đến thư viện." }
    ],
    partD: {
      title: "Hoàn thành bài giới thiệu thị trấn ven biển",
      passage: "Welcome to Sunny Town! It is __(1)__ and cleaner than many crowded cities. There is a wide __(2)__ in front of the beach where kids ride bikes. The seafood market is __(3)__ exciting than the small shop. To reach the art gallery, go __(4)__ along Sea Road and __(5)__ right at the bridge.",
      blanks: [
        { num: 1, opts: ["quiet", "quieter", "more quiet", "quietest"], ans: 1, explain: "Đi cùng 'and cleaner than' → quieter." },
        { num: 2, opts: ["square", "wardrobe", "fridge", "suburb"], ans: 0, explain: "Quảng trường rộng trước biển → square." },
        { num: 3, opts: ["more", "much", "very", "most"], ans: 0, explain: "exciting là tính từ dài → more exciting than." },
        { num: 4, opts: ["left", "straight", "turn", "next"], ans: 1, explain: "go straight = đi thẳng." },
        { num: 5, opts: ["go", "cross", "turn", "walk"], ans: 2, explain: "turn right = rẽ phải." }
      ]
    },
    partE: [
      { mode: "reorder", prompt: "Sắp xếp thành câu so sánh đúng:", words: ["than", "The", "bus.", "metro", "faster", "is", "the"], answers: ["the metro is faster than the bus.", "the metro is faster than the bus"], hint: "The metro is faster...", explain: "The metro is faster than the bus." },
      { mode: "reorder", prompt: "Sắp xếp câu chỉ đường:", words: ["at", "Turn", "the", "lights.", "traffic", "right"], answers: ["turn right at the traffic lights.", "turn right at the traffic lights"], hint: "Turn right...", explain: "Turn right at the traffic lights." },
      { mode: "rewrite", prompt: "Viết lại giữ nguyên nghĩa: The old library is worse than the new one. → The new library is ______", answers: ["the new library is better than the old one.", "the new library is better than the old one"], hint: "Trái nghĩa với worse là better.", explain: "The new library is better than the old one." }
    ]
  }
});
