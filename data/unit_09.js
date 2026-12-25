/* Unit 9: Cities of the World — Global Success 6 (Học kỳ 2) — Nội dung tự biên soạn 100% */
window.TA6_UNITS = window.TA6_UNITS || [];
window.TA6_UNITS.push({
  id: 9,
  term: 2,
  code: "Unit 9",
  title: "Cities of the World",
  titleVi: "Các thành phố trên thế giới",
  svgHero: "u9_eiffel_tower",
  summary: "Thành phố, địa danh & thời tiết; âm /əʊ/ – /aʊ/; Tính từ sở hữu & Đại từ sở hữu.",

  vocab: [
    { word: "landmark", pos: "n", ipa: "/ˈlændmɑːk/", vi: "địa danh nổi tiếng", exampleEn: "Big Ben is London's most famous landmark.", exampleVi: "Tháp Big Ben là địa danh nổi tiếng nhất London.", tip: "land (đất) + mark (dấu mốc)", svg: "u9_big_ben" },
    { word: "tower", pos: "n", ipa: "/ˈtaʊər/", vi: "tòa tháp", exampleEn: "We took photos under the Eiffel Tower in Paris.", exampleVi: "Tụi mình chụp ảnh dưới tháp Eiffel ở Paris.", tip: "Đọc /ˈtaʊ-ər/ âm /aʊ/", svg: "u9_eiffel_tower" },
    { word: "palace", pos: "n", ipa: "/ˈpæləs/", vi: "cung điện", exampleEn: "The royal palace has huge golden gates.", exampleVi: "Cung điện hoàng gia có cổng vàng đồ sộ.", tip: "Buckingham Palace ở London!", svg: "u9_big_ben" },
    { word: "bridge", pos: "n", ipa: "/brɪdʒ/", vi: "cây cầu", exampleEn: "Sydney Harbour Bridge shines brightly at night.", exampleVi: "Cầu cảng Sydney sáng rực rỡ vào ban đêm.", tip: "Âm cuối /dʒ/", svg: "u9_sydney_opera" },
    { word: "opera house", pos: "n", ipa: "/ˈɒpərə haʊs/", vi: "nhà hát opera", exampleEn: "Sydney Opera House looks like white sails.", exampleVi: "Nhà hát Con Sò Sydney trông như cánh buồm trắng.", tip: "Biểu tượng nổi tiếng của Úc", svg: "u9_sydney_opera" },
    { word: "postcard", pos: "n", ipa: "/ˈpəʊstkɑːd/", vi: "bưu thiếp du lịch", exampleEn: "I sent a postcard from Tokyo to my cousin.", exampleVi: "Mình gửi tấm bưu thiếp từ Tokyo cho anh họ.", tip: "post (bưu điện) + card (tấm thẻ)", svg: "u9_travel_postcard" },
    { word: "floating market", pos: "n", ipa: "/ˈfləʊtɪŋ ˈmɑːkɪt/", vi: "chợ nổi", exampleEn: "Boats sell fresh fruit at the floating market.", exampleVi: "Thuyền bán trái cây tươi ở chợ nổi.", tip: "float (nổi trên nước)", svg: "u5_halong_bay" },
    { word: "street food", pos: "n", ipa: "/ˈstriːt fuːd/", vi: "ẩm thực đường phố", exampleEn: "Ha Noi is famous for tasty street food.", exampleVi: "Hà Nội nổi tiếng với ẩm thực đường phố ngon.", tip: "Món ngon ngay trên phố!", svg: "u9_travel_postcard" },
    { word: "stall", pos: "n", ipa: "/stɔːl/", vi: "gian hàng nhỏ", exampleEn: "We stopped at a noodle stall near the river.", exampleVi: "Tụi mình ghé quầy mì gần sông.", tip: "Quầy hàng nhỏ ngoài chợ", svg: "u9_travel_postcard" },
    { word: "helmet", pos: "n", ipa: "/ˈhelmɪt/", vi: "mũ bảo hiểm", exampleEn: "Wear a helmet when riding a bike in the city.", exampleVi: "Đội mũ bảo hiểm khi đạp xe trong thành phố.", tip: "Bảo vệ đầu an toàn!", svg: "u8_racing_bike" },
    { word: "rainy", pos: "adj", ipa: "/ˈreɪni/", vi: "có mưa", exampleEn: "London is often cool and rainy in autumn.", exampleVi: "London thường mát và có mưa vào mùa thu.", tip: "rain → rainy", svg: "u9_world_weather" },
    { word: "sunny", pos: "adj", ipa: "/ˈsʌni/", vi: "nhiều nắng", exampleEn: "Sydney is warm and sunny in December.", exampleVi: "Sydney ấm áp và nhiều nắng vào tháng 12.", tip: "sun → sunny (2 chữ n)", svg: "u9_world_weather" },
    { word: "exciting", pos: "adj", ipa: "/ɪkˈsaɪtɪŋ/", vi: "sôi động, hứng thú", exampleEn: "New York is an exciting city that never sleeps.", exampleVi: "New York là thành phố sôi động không ngủ.", tip: "Tả sự vật/thành phố dùng -ing!", svg: "u9_eiffel_tower" },
    { word: "friendly", pos: "adj", ipa: "/ˈfrendli/", vi: "thân thiện", exampleEn: "Local people in Da Nang are super friendly.", exampleVi: "Người dân địa phương Đà Nẵng siêu thân thiện.", tip: "Trạng từ không phải friendlyly!", svg: "u9_sydney_opera" },
    { word: "tasty", pos: "adj", ipa: "/ˈteɪsti/", vi: "thơm ngon", exampleEn: "We tried tasty pastries at a Paris bakery.", exampleVi: "Tụi mình thử bánh ngọt ngon ở tiệm Paris.", tip: "Gần nghĩa với delicious", svg: "u9_travel_postcard" },
    { word: "continent", pos: "n", ipa: "/ˈkɒntɪnənt/", vi: "châu lục", exampleEn: "Viet Nam is in Asia, the largest continent.", exampleVi: "Việt Nam nằm ở châu Á, châu lục lớn nhất.", tip: "Asia, Europe, Africa...", svg: "u11_green_earth" },
    { word: "capital", pos: "n", ipa: "/ˈkæpɪtl/", vi: "thủ đô", exampleEn: "Ha Noi is the capital of Viet Nam.", exampleVi: "Hà Nội là thủ đô của Việt Nam.", tip: "capital city = thành phố thủ đô", svg: "u9_big_ben" }
  ],

  pronunciation: {
    title: "Phân biệt âm đôi /əʊ/ và /aʊ/",
    guide: "Âm /əʊ/ bắt đầu ở 'ơ' rồi tròn môi về 'u' (như 'âu/ôu'). Âm /aʊ/ mở rộng miệng ở 'a' rồi tròn môi về 'u' (như 'ao').",
    pairs: [
      { soundA: "/əʊ/", wordA: "cold", ipaA: "/kəʊld/", viA: "lạnh", soundB: "/aʊ/", wordB: "town", ipaB: "/taʊn/", viB: "thị trấn" },
      { soundA: "/əʊ/", wordA: "postcard", ipaA: "/ˈpəʊstkɑːd/", viA: "bưu thiếp", soundB: "/aʊ/", wordB: "tower", ipaB: "/ˈtaʊər/", viB: "tòa tháp" },
      { soundA: "/əʊ/", wordA: "boat", ipaA: "/bəʊt/", viA: "con thuyền", soundB: "/aʊ/", wordB: "house", ipaB: "/haʊs/", viB: "ngôi nhà" },
      { soundA: "/əʊ/", wordA: "snow", ipaA: "/snəʊ/", viA: "tuyết", soundB: "/aʊ/", wordB: "crowded", ipaB: "/ˈkraʊdɪd/", viB: "đông đúc" }
    ],
    tip: "Chữ 'oa', 'o_e' hay đọc /əʊ/ (boat, coat, home). Chữ 'ou', 'ow' hay đọc /aʊ/ (house, tower, town, crowded)."
  },

  grammar: [
    {
      title: "Tính từ sở hữu (my, your, his, her, its, our, their)",
      quick10s: "Tính từ sở hữu LUÔN đứng trước một danh từ để chỉ chủ sở hữu ('của ai').",
      formula: "Tính từ sở hữu + Danh từ\n(my map, your postcard, his hat, her bag, our city, their photos)",
      examples: [
        { en: "My postcard shows the Eiffel Tower.", vi: "Tấm bưu thiếp của mình in hình tháp Eiffel." },
        { en: "Their city has a famous floating market.", vi: "Thành phố của họ có khu chợ nổi nổi tiếng." },
        { en: "Paris is known for its tasty street food.", vi: "Paris nổi tiếng với đồ ăn đường phố ngon của nó." }
      ],
      traps: [
        "Đừng nhầm 'its' (của nó) với 'it's' (= it is)!"
      ]
    },
    {
      title: "Đại từ sở hữu (mine, yours, his, hers, ours, theirs)",
      quick10s: "Đại từ sở hữu ĐỨNG MỘT MÌNH (không có danh từ theo sau!) để tránh lặp lại danh từ đã nói.",
      formula: "mine = my + N | yours = your + N | his = his + N\nhers = her + N | ours = our + N | theirs = their + N",
      examples: [
        { en: "This is my helmet, and that one is yours.", vi: "Đây là mũ của mình, còn cái kia là của cậu." },
        { en: "Her map is torn, so she uses mine.", vi: "Bản đồ của bạn ấy rách nên bạn dùng bản của mình." },
        { en: "Our city is sunny; theirs is rainy today.", vi: "Thành phố của tụi mình nắng; của họ hôm nay mưa." }
      ],
      traps: [
        "KHÔNG viết 'mine bike' hay 'yours bag'! Đã có danh từ phía sau thì phải dùng my / your."
      ]
    }
  ],

  compareTable: {
    title: "Đối chiếu nhanh Tính từ sở hữu vs Đại từ sở hữu",
    headers: ["Ngôi", "Tính từ sở hữu (+ N)", "Đại từ sở hữu (đứng 1 mình)"],
    rows: [
      ["I / you", "my / your", "mine / yours"],
      ["he / she", "his / her", "his / hers"],
      ["we / they", "our / their", "ours / theirs"],
      ["it", "its", "(không dùng)"]
    ]
  },

  workedExamples: [
    {
      question: "Chọn 'their' hay 'theirs': Our hotel is small, but ______ is huge and modern!",
      steps: [
        "Bước 1: Nhìn phía sau chỗ trống → là động từ 'is', KHÔNG có danh từ đi kèm.",
        "Bước 2: Phải dùng đại từ sở hữu thay cho 'their hotel'.",
        "Bước 3: Đáp án chuẩn là 'theirs'."
      ],
      answer: "theirs"
    },
    {
      question: "Điền 'my' hay 'mine': Is this ______ postcard from Sydney? — No, it isn't ______.",
      steps: [
        "Bước 1: Chỗ trống 1 đứng trước danh từ 'postcard' → tính từ sở hữu 'my'.",
        "Bước 2: Chỗ trống 2 đứng cuối câu (không có N) → đại từ sở hữu 'mine'.",
        "Bước 3: Ghép câu tự nhiên."
      ],
      answer: "my ... mine"
    }
  ],

  dialogue: {
    context: "Khoa gửi tặng Huy tấm bưu thiếp du lịch và khoe ảnh chụp từ London.",
    svg: "u9_travel_postcard",
    lines: [
      { speaker: "Huy", avatar: "mascot_footballer", en: "Whoa! Look at these postcards! Whose is the Big Ben one?", vi: "Chà! Xem mấy tấm bưu thiếp này đi! Tấm Big Ben là của ai thế?" },
      { speaker: "Khoa", avatar: "mascot_explorer", en: "It's mine! My uncle brought it back from London.", vi: "Của mình đấy! Chú mình mang về từ London." },
      { speaker: "Huy", avatar: "mascot_footballer", en: "And this Eiffel Tower postcard — is it yours too?", vi: "Thế còn tấm tháp Eiffel này — cũng của cậu à?" },
      { speaker: "Khoa", avatar: "mascot_explorer", en: "No, that's my sister's. Hers is from Paris!", vi: "Không, cái đó của chị mình. Của chị ấy từ Paris!" },
      { speaker: "Huy", avatar: "mascot_footballer", en: "What was the weather like in London?", vi: "Thời tiết ở London thế nào?" },
      { speaker: "Khoa", avatar: "mascot_explorer", en: "It was cool and rainy, but London's landmarks are amazing!", vi: "Trời mát và hơi mưa, nhưng các địa danh ở London đẹp tuyệt!" }
    ],
    everydayEnglish: {
      title: "Câu cảm thán với WHAT (What a / an + adj + N!)",
      phrases: [
        { en: "What a great city!", vi: "Quả là một thành phố tuyệt vời!", note: "Danh từ đếm được số ít" },
        { en: "What an exciting trip!", vi: "Một chuyến đi thật hào hứng!", note: "Trước tính từ bắt đầu nguyên âm" },
        { en: "What friendly people!", vi: "Con người thật thân thiện!", note: "Danh từ số nhiều (không có a/an)" },
        { en: "What tasty street food!", vi: "Đồ ăn đường phố ngon quá!", note: "Danh từ không đếm được" }
      ]
    }
  },

  reading: {
    title: "Postcard Adventures from Three World Capitals",
    svg: "u9_sydney_opera",
    keywords: [
      { word: "harbour", ipa: "/ˈhɑːbər/", vi: "bến cảng" },
      { word: "subway", ipa: "/ˈsʌbweɪ/", vi: "tàu điện ngầm" },
      { word: "museum", ipa: "/mjuˈziːəm/", vi: "bảo tàng" },
      { word: "bakery", ipa: "/ˈbeɪkəri/", vi: "tiệm bánh" },
      { word: "souvenir", ipa: "/ˌsuːvəˈnɪər/", vi: "quà lưu niệm" },
      { word: "sails", ipa: "/seɪlz/", vi: "những cánh buồm" }
    ],
    paragraphs: [
      {
        en: "Dear Team 6A, greetings from Sydney! This sunny city sits beside a sparkling blue harbour. Yesterday we visited the Sydney Opera House, and its white roof truly looks like giant sails. People here love outdoor sports, and the beaches are super clean. Our photos are colourful, and I hope yours from home are fun too!",
        vi: "Chào Đội 6A, lời chào từ Sydney! Thành phố ngập nắng này nằm bên bến cảng xanh lấp lánh. Hôm qua nhà mình ghé Nhà hát Con Sò Sydney, mái trắng của nó đúng giống những cánh buồm khổng lồ. Người dân nơi đây thích thể thao ngoài trời và bãi biển siêu sạch. Ảnh tụi mình rất rực rỡ, mong ảnh của các cậu ở nhà cũng vui nhé!"
      },
      {
        en: "Next week, my cousin is flying to Paris to see the tall Eiffel Tower and buy tasty bread at a local bakery. Meanwhile, my dream city is Tokyo because of its fast subway, science museums, and clever robots. Every city has its own magic, so exploring the world teaches us something new every day!",
        vi: "Tuần tới anh họ mình bay sang Paris thăm tháp Eiffel cao vút và mua bánh mì thơm ngon ở tiệm địa phương. Còn thành phố mơ ước của mình là Tokyo vì tàu điện ngầm nhanh, bảo tàng khoa học và robot thông minh. Mỗi thành phố có nét kỳ diệu riêng, nên khám phá thế giới giúp ta học điều mới mỗi ngày!"
      }
    ],
    questions: [
      { q: "What does the roof of Sydney Opera House look like?", opts: ["Big rockets", "Giant white sails", "Red tents", "Tall trees"], ans: 1, evidence: "its white roof truly looks like giant sails.", explain: "Trông giống những cánh buồm trắng khổng lồ." },
      { q: "What is the weather like in Sydney in the postcard?", opts: ["Snowy", "Stormy", "Sunny", "Freezing"], ans: 2, evidence: "This sunny city sits beside a sparkling blue harbour.", explain: "Thành phố ngập nắng (sunny)." },
      { q: "Where is the writer's cousin flying next week?", opts: ["London", "Paris", "Tokyo", "Ha Noi"], ans: 1, evidence: "Next week, my cousin is flying to Paris", explain: "Anh họ sẽ bay sang Paris." },
      { q: "What is the writer's dream city?", opts: ["Tokyo", "Sydney", "Paris", "New York"], ans: 0, evidence: "Meanwhile, my dream city is Tokyo", explain: "Thành phố mơ ước là Tokyo." },
      { q: "Why does the writer love Tokyo?", opts: ["Because of its snow", "Fast subway, science museums, and clever robots", "Old farms", "Small boats"], ans: 1, evidence: "because of its fast subway, science museums, and clever robots.", explain: "Tàu điện ngầm nhanh, bảo tàng khoa học và robot thông minh." }
    ]
  },

  listening: {
    title: "Audio Nhiệm Vụ: Dự Báo Thời Tiết & Địa Danh Thế Giới",
    intro: "Nghe bản tin du lịch ngắn về 3 thành phố nổi tiếng và trả lời câu hỏi.",
    transcript: [
      { en: "Hello young travellers! Here is today's world city report.", vi: "Chào các lữ khách nhí! Đây là bản tin thành phố thế giới hôm nay." },
      { en: "In London, it is cool and rainy, so don't forget your umbrella near Big Ben.", vi: "Ở London trời mát và mưa, nên đừng quên ô gần tháp Big Ben." },
      { en: "In Sydney, it is warm and sunny — perfect for visiting the harbour!", vi: "Ở Sydney trời ấm và nắng — hoàn hảo để thăm bến cảng!" },
      { en: "In Ha Noi, visitors love walking around the lake and eating tasty pho.", vi: "Ở Hà Nội, du khách thích đi dạo quanh hồ và ăn phở ngon." },
      { en: "All three cities have friendly people and unforgettable landmarks.", vi: "Cả ba thành phố đều có con người thân thiện và địa danh khó quên." },
      { en: "Which city will you explore first?", vi: "Cậu sẽ khám phá thành phố nào đầu tiên?" }
    ],
    fillBlanks: [
      { before: "In London, it is cool and", after: ".", answers: ["rainy"], hint: "Có mưa.", explain: "'cool and rainy'." },
      { before: "Don't forget your", after: "near Big Ben.", answers: ["umbrella"], hint: "Cái ô che mưa.", explain: "'don't forget your umbrella'." },
      { before: "In Sydney, it is warm and", after: ".", answers: ["sunny"], hint: "Có nắng.", explain: "'warm and sunny'." },
      { before: "In Ha Noi, visitors love eating tasty", after: ".", answers: ["pho"], hint: "Món đặc sản Việt Nam.", explain: "'eating tasty pho'." }
    ],
    mcq: [
      { q: "What landmark is mentioned in London?", opts: ["Eiffel Tower", "Big Ben", "Opera House", "Fansipan"], ans: 1, explain: "Tháp Big Ben." },
      { q: "What is great to visit in sunny Sydney?", opts: ["The desert", "The harbour", "The cave", "The mountain"], ans: 1, explain: "'visiting the harbour'." },
      { q: "What do all three cities share?", opts: ["Cold snow", "Friendly people and landmarks", "Big zoos", "Quiet boats"], ans: 1, explain: "Người dân thân thiện và địa danh đáng nhớ." }
    ]
  },

  writing: {
    taskTitle: "Viết tấm bưu thiếp du lịch ngắn (50–60 từ) từ một thành phố con yêu thích",
    steps: [
      { step: 1, title: "Lời chào & tên thành phố", prompt: "Hi + tên bạn! Con đang ở thành phố nào?" },
      { step: 2, title: "Thời tiết & địa danh", prompt: "Thời tiết ra sao (sunny/rainy/cool)? Con vừa thăm địa danh gì?" },
      { step: 3, title: "Ẩm thực & con người", prompt: "Đồ ăn ngon không? Người dân thân thiện thế nào?" },
      { step: 4, title: "Lời kết bưu thiếp", prompt: "Wish you were here! + ký tên con." }
    ],
    sentenceFrames: [
      "Dear ___, greetings from ___!",
      "The weather here is ___ and ___.",
      "Yesterday, I visited ___. It is an amazing landmark!",
      "The street food is super ___, and local people are ___.",
      "I bought a cool souvenir for you. Wish you were here!",
      "See you soon! Love, ___."
    ],
    sampleEn: "Dear Khoa, greetings from Da Nang! We are having a wonderful holiday here. The weather is warm and sunny. Yesterday, we crossed the famous Dragon Bridge and saw a colourful water show at night! The street food is tasty, and the people are friendly. My postcard has a picture of the golden beach. Wish you were here! See you soon, Minh.",
    sampleVi: "Chào Khoa, lời chào từ Đà Nẵng! Nhà mình đang có kỳ nghỉ tuyệt vời ở đây. Thời tiết ấm áp và nhiều nắng. Hôm qua nhà mình đi qua Cầu Rồng nổi tiếng và xem màn phun nước rực rỡ buổi tối! Đồ ăn đường phố rất ngon và người dân thân thiện. Bưu thiếp của mình in hình bãi biển vàng. Ước gì cậu cũng ở đây! Hẹn sớm gặp lại, Minh."
  },

  lookingBack: {
    questions: [
      { type: "mcq", tag: "Phát âm", q: "Chọn từ chứa âm đôi /aʊ/:", opts: ["c<u>o</u>ld", "b<u>oa</u>t", "t<u>ow</u>er", "sn<u>ow</u>"], ans: 2, explain: "tower /ˈtaʊər/ chứa âm đôi /aʊ/." },
      { type: "mcq", tag: "Phát âm", q: "Chọn từ có âm gạch chân khác loại:", opts: ["p<u>o</u>stcard", "h<u>ou</u>se", "t<u>ow</u>n", "cr<u>ow</u>ded"], ans: 0, explain: "postcard đọc /əʊ/; house/town/crowded đọc /aʊ/." },
      { type: "mcq", tag: "Từ vựng", q: "Sydney Opera House is a famous ______ in Australia.", opts: ["landmark", "uniform", "racket", "plaster"], ans: 0, explain: "Địa danh nổi tiếng = landmark." },
      { type: "mcq", tag: "Từ vựng", q: "Always wear a ______ when riding a bike in busy cities.", opts: ["postcard", "helmet", "stall", "map"], ans: 1, explain: "Mũ bảo hiểm = helmet." },
      { type: "mcq", tag: "Sở hữu", q: "This is my suitcase, and that blue one is ______.", opts: ["your", "you", "yours", "my"], ans: 2, explain: "Đứng một mình cuối câu → đại từ sở hữu 'yours'." },
      { type: "mcq", tag: "Sở hữu", q: "Ha Noi is famous for ______ delicious street food.", opts: ["it's", "its", "their", "his"], ans: 1, explain: "Tính từ sở hữu của thành phố (vật) → 'its' (không có dấu nháy)." },
      { type: "mcq", tag: "Sở hữu", q: "Our postcard is from Paris. ______ is from Tokyo.", opts: ["Her", "She", "Hers", "Him"], ans: 2, explain: "Làm chủ ngữ đứng một mình thay 'her postcard' → 'Hers'." },
      { type: "mcq", tag: "Cảm thán", q: "______ an exciting city!", opts: ["How", "What", "Who", "Where"], ans: 1, explain: "Câu cảm thán: 'What a/an + adj + N!'." },
      { type: "mcq", tag: "Từ vựng", q: "You can buy fresh fruit from boats at a ______.", opts: ["floating market", "subway", "palace", "wardrobe"], ans: 0, explain: "Chợ nổi = floating market." },
      { type: "input", tag: "Đại từ sở hữu", q: "Điền đại từ sở hữu tương ứng với 'their': Their city is rainy, but ______ (của họ) is sunny → Theirs. Còn 'của chúng tôi' là:", answers: ["ours"], hint: "our + s.", explain: "ours." },
      { type: "input", tag: "Đại từ sở hữu", q: "Điền 'my' hoặc 'mine': That backpack isn't yours. It is ______!", answers: ["mine"], hint: "Đứng một mình cuối câu.", explain: "mine." },
      { type: "input", tag: "Từ vựng", q: "Từ tiếng Anh nghĩa là 'thủ đô' (7 chữ cái):", answers: ["capital"], hint: "Ha Noi is the ___ of Viet Nam.", explain: "capital." }
    ],
    miniProject: {
      title: "Thử thách sáng tạo: Tấm Bưu Thiếp Vòng Quanh Thế Giới",
      mission: "Thiết kế 1 tấm bưu thiếp khổ A5 từ thành phố mơ ước của con (Tokyo, London, Paris, Sydney...).",
      steps: [
        "Mặt trước: vẽ địa danh nổi tiếng (Big Ben, Eiffel Tower, Opera House...).",
        "Mặt sau: kẻ đôi — bên trái viết 4 câu bưu thiếp tiếng Anh, bên phải vẽ tem.",
        "Dùng ít nhất 1 cặp tính từ sở hữu & đại từ sở hữu (my/mine, our/ours...)."
      ],
      bonusTip: "Lưu bộ sưu tập bưu thiếp vào góc học tập để mơ ước đi khắp thế giới nhé!"
    }
  },

  workbook: {
    partA: [
      { q: "Chọn từ có âm /əʊ/:", opts: ["t<u>ow</u>n", "c<u>oa</u>t", "h<u>ou</u>se", "t<u>ow</u>er"], ans: 1, explain: "coat đọc /əʊ/." },
      { q: "Chọn từ có âm /aʊ/:", opts: ["sn<u>ow</u>", "b<u>oa</u>t", "c<u>o</u>ld", "cl<u>ou</u>d"], ans: 3, explain: "cloud đọc /aʊ/." },
      { q: "Chọn từ khác loại âm gạch chân:", opts: ["l<u>ow</u>", "h<u>o</u>me", "<u>o</u>pen", "c<u>ow</u>"], ans: 3, explain: "cow đọc /aʊ/, ba từ kia đọc /əʊ/." }
    ],
    partB: [
      { q: "We bought yummy noodles from a small street food ______.", opts: ["stall", "tower", "continent", "palace"], ans: 0, explain: "Quầy hàng nhỏ = stall." },
      { q: "Tom has a new camera. That camera is ______.", opts: ["he", "him", "his", "hers"], ans: 2, explain: "Đại từ sở hữu của Tom = his." },
      { q: "Tìm lỗi sai: 'This isn't mine helmet. Mine is red.'", opts: ["This isn't", "mine helmet", "Mine", "red"], ans: 1, explain: "Đứng trước danh từ 'helmet' phải dùng tính từ sở hữu → 'my helmet'." },
      { q: "Asia and Europe are two large ______.", opts: ["continents", "postcards", "helmets", "bridges"], ans: 0, explain: "Châu lục = continents." }
    ],
    partC: [
      { q: "Ben: 'What a nice postcard!' — Duy: '______'", opts: ["Thank you! My uncle sent it from Paris.", "Yes, I am.", "It's rainy.", "Two bridges."], ans: 0, explain: "Đáp lại lời khen." },
      { q: "Hoa: 'Whose map is this?' — Minh: '______'", opts: ["It's ours.", "Go straight.", "It's sunny.", "Last week."], ans: 0, explain: "'Whose' (của ai) → trả lời 'It's ours'." }
    ],
    partD: {
      title: "Hoàn thành bưu thiếp gửi từ London",
      passage: "Hi Nam! I'm writing this __(1)__ from London. The weather is cool and __(2)__, so I wear my warm coat. Yesterday, we saw the famous clock __(3)__, Big Ben. The red buses are super cool, and the people are __(4)__. My brother bought a tiny bus model; this blue one is __(5)__!",
      blanks: [
        { num: 1, opts: ["postcard", "helmet", "stall", "bridge"], ans: 0, explain: "Viết bưu thiếp = writing this postcard." },
        { num: 2, opts: ["rainy", "noisy", "narrow", "sweet"], ans: 0, explain: "Trời mát và mưa → rainy." },
        { num: 3, opts: ["tower", "lake", "river", "stall"], ans: 0, explain: "Tháp đồng hồ = clock tower." },
        { num: 4, opts: ["friendly", "boring", "rainy", "crowded"], ans: 0, explain: "Con người thân thiện → friendly." },
        { num: 5, opts: ["he", "him", "his", "my"], ans: 2, explain: "Đại từ sở hữu đứng một mình của 'My brother' → his." }
      ]
    },
    partE: [
      { mode: "reorder", prompt: "Sắp xếp câu cảm thán:", words: ["exciting", "What", "city!", "an"], answers: ["what an exciting city!", "what an exciting city"], hint: "What an + adj + N!", explain: "What an exciting city!" },
      { mode: "reorder", prompt: "Sắp xếp câu sở hữu:", words: ["bigger", "is", "Ours", "theirs.", "than"], answers: ["ours is bigger than theirs.", "ours is bigger than theirs"], hint: "Ours is bigger...", explain: "Ours is bigger than theirs." },
      { mode: "rewrite", prompt: "Viết lại dùng đại từ sở hữu: That bike is my bike. → That bike is ______", answers: ["that bike is mine.", "that bike is mine"], hint: "my bike → mine.", explain: "That bike is mine." }
    ]
  }
});
