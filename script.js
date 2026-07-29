const attractions = [
    {
        id: 'jiangwutang',
        name: '陆军讲武堂旧址',
        icon: '🎖️',
        category: 'culture',
        tag: '近代历史',
        location: '昆明市五华区翠湖西路22号',
        latlng: [25.05082, 102.69916],
        rating: 4.7,
        openingHours: '09:00 - 17:00（周一闭馆）',
        ticketPrice: '免费',
        bestTime: '全年皆宜',
        description: '云南陆军讲武堂始建于1909年，是中国近代史上一所著名的军事院校，与天津北洋讲武堂、东北奉天讲武堂并称为"三大讲武堂"。这里培养了朱德、叶剑英等一大批杰出的军事将领，被誉为"革命熔炉"、"将帅摇篮"。现存建筑为典型的明清风格走马转角楼，黄色外墙庄重典雅，院内设有展览馆，生动再现了讲武堂的辉煌历史和光辉岁月。',
        coverImage: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Yunnan%20Military%20Academy%20Kunming%20historic%20building%2C%20yellow%20walls%20traditional%20Chinese%20architecture%2C%20courtyard%2C%20military%20museum%2C%20sunny%20day%2C%20photorealistic&image_size=landscape_16_9',
        photos: [
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Yunnan%20Army%20College%20classic%20yellow%20building%20courtyard%20with%20patriotic%20exhibition%2C%20vintage%20military%20uniforms%2C%20historical%20photos%2C%20photorealistic&image_size=square_hd', caption: '百年军校 - 将帅摇篮', author: '历史爱好者王' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Military%20parade%20square%20at%20Jiangwutang%20with%20yellow%20gallery%20buildings%2C%20patriotic%20red%20flags%2C%20tourists%20visiting%2C%20photorealistic&image_size=square_hd', caption: '阅兵广场 - 戎马岁月', author: '建筑摄影李' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Exhibition%20hall%20inside%20Yunnan%20Military%20Academy%20with%20historical%20relics%2C%20old%20photos%2C%20maps%2C%20museum%20display%2C%20photorealistic&image_size=square_hd', caption: '历史展览 - 烽火记忆', author: '博物馆达人陈' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Traditional%20Chinese%20winding%20corridor%20at%20Jiangwutang%2C%20wooden%20pillars%2C%20yellow%20walls%2C%20red%20lanterns%2C%20serene%20courtyard%2C%20photorealistic&image_size=square_hd', caption: '走马转角楼 - 建筑之美', author: '古建探访张' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Statue%20of%20Zhu%20De%20and%20Ye%20Jianying%20at%20Military%20Academy%20courtyard%2C%20bronze%20sculptures%2C%20patriotic%20atmosphere%2C%20photorealistic&image_size=square_hd', caption: '元帅故居 - 伟人足迹', author: '红色旅游刘' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Changing%20of%20guard%20ceremony%20at%20Jiangwutang%20Kunming%2C%20guards%20in%20traditional%20military%20uniforms%2C%20spectators%2C%20photorealistic&image_size=square_hd', caption: '换岗仪式 - 庄重肃穆', author: '仪式记录周' }
        ]
    },
    {
        id: 'nanqiang',
        name: '南强街巷夜市',
        icon: '🌃',
        category: 'food',
        tag: '夜市美食',
        location: '昆明市五华区南强街巷',
        latlng: [25.03520, 102.71298],
        rating: 4.5,
        openingHours: '17:00 - 次日02:00',
        ticketPrice: '免费',
        bestTime: '傍晚 - 深夜',
        description: '南强街是昆明最具代表性的历史文化街区之一，白天是古朴的百年老街，夜晚则变身热闹非凡的网红夜市。青石板路两旁云集了上百家特色小吃摊和网红餐厅，从地道的过桥米线、汽锅鸡、烧饵块到烤乳扇、炸洋芋、木瓜水，云南各地美食应有尽有。街上还有复古酒馆、咖啡馆和文创小店，霓虹闪烁间弥漫着浓浓的市井烟火气，是夜游昆明的必打卡之地。',
        coverImage: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Nanqiang%20Street%20Night%20Market%20Kunming%20vibrant%20evening%20scene%2C%20street%20food%20stalls%20with%20colorful%20lights%2C%20crowds%20of%20people%20eating%2C%20traditional%20architecture%2C%20photorealistic&image_size=landscape_16_9',
        photos: [
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Nanqiang%20Street%20at%20night%20with%20colorful%20lanterns%2C%20neon%20signs%2C%20old%20wooden%20buildings%2C%20busy%20pedestrians%2C%20lively%20atmosphere%2C%20photorealistic&image_size=square_hd', caption: '夜市灯火 - 璀璨夜色', author: '夜游达人王' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Yunnan%20cross%20bridge%20rice%20noodles%20at%20street%20stall%2C%20steaming%20hot%20bowl%2C%20fresh%20ingredients%2C%20local%20delicacy%2C%20photorealistic&image_size=square_hd', caption: '过桥米线 - 云南味道', author: '吃货记者李' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Kunming%20street%20food%20stall%20selling%20grilled%20cheese%20rubing%2C%20fried%20potatoes%2C%20various%20skewers%2C%20customers%20ordering%2C%20photorealistic&image_size=square_hd', caption: '街边小吃 - 舌尖诱惑', author: '美食探店陈' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Nanqiang%20alley%20with%20vintage%20cafe%20and%20craft%20shops%2C%20warm%20yellow%20lights%2C%20wooden%20facades%2C%20artistic%20vibe%2C%20photorealistic&image_size=square_hd', caption: '文艺小店 - 复古情怀', author: '文艺青年张' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=BBQ%20stall%20at%20Kunming%20night%20market%20with%20skewers%20on%20grill%2C%20smoke%20rising%2C%20chef%20cooking%2C%20customers%20watching%2C%20photorealistic&image_size=square_hd', caption: '炭火烧烤 - 烟火气十足', author: '烧烤爱好者刘' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Tourists%20enjoying%20street%20food%20at%20Nanqiang%20Street%20night%2C%20group%20of%20friends%20laughing%2C%20steam%20from%20food%2C%20happy%20atmosphere%2C%20photorealistic&image_size=square_hd', caption: '欢聚时光 - 有滋有味', author: '生活记录周' }
        ]
    },
    {
        id: 'laojie',
        name: '昆明老街',
        icon: '🏚️',
        category: 'culture',
        tag: '明清古街',
        location: '昆明市五华区文明街、钱王街片区',
        latlng: [25.04364, 102.70762],
        rating: 4.4,
        openingHours: '全天开放',
        ticketPrice: '免费',
        bestTime: '上午 - 傍晚',
        description: '昆明老街是昆明城中最后一片保留完整的历史街区，以明清时期的建筑风貌为主，被誉为"活的昆明历史博物馆"。街区涵盖文明街、钱王街、景星街、甬道街等多条老街，青石板路蜿蜒曲折，两旁是白墙黛瓦的老式民居、老字号商铺和百年会馆。这里曾是老昆明的商业和金融中心，"钱王"王炽的"同庆丰"票号就坐落于此。如今街上古董店、茶庄、银楼、小吃铺林立，处处弥漫着老昆明的怀旧气息。',
        coverImage: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Kunming%20Old%20Street%20historic%20district%2C%20Ming%20Qing%20dynasty%20traditional%20buildings%2C%20stone%20paved%20street%2C%20old%20shops%2C%20red%20lanterns%2C%20sunny%2C%20photorealistic&image_size=landscape_16_9',
        photos: [
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Civilization%20Street%20Kunming%20Old%20Town%20with%20traditional%20Chinese%20wooden%20buildings%2C%20antique%20shops%2C%20stone%20path%2C%20few%20tourists%2C%20photorealistic&image_size=square_hd', caption: '文明老街 - 明清遗韵', author: '古街漫游王' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Traditional%20Chinese%20tea%20house%20in%20Kunming%20Old%20Street%2C%20wooden%20furniture%2C%20tea%20sets%2C%20old%20man%20drinking%20tea%2C%20relaxed%2C%20photorealistic&image_size=square_hd', caption: '百年茶庄 - 品茗闲聊', author: '茶文化爱好者李' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Antique%20shop%20on%20Kunming%20Old%20Street%20with%20porcelain%2C%20jade%2C%20old%20coins%2C%20calligraphy%20scrolls%2C%20browsing%20customers%2C%20photorealistic&image_size=square_hd', caption: '古玩奇珍 - 寻宝之地', author: '古董藏家陈' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Qianwang%20Street%20old%20bank%20building%20historic%20Kunming%2C%20magnificent%20facade%2C%20blend%20of%20Chinese%20western%20style%2C%20photorealistic&image_size=square_hd', caption: '钱王古街 - 票号辉煌', author: '建筑历史张' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Old%20silver%20jewelry%20workshop%20on%20Kunming%20Old%20Street%2C%20craftsman%20handmaking%20ornaments%2C%20traditional%20tools%2C%20photorealistic&image_size=square_hd', caption: '匠心银饰 - 非遗传承', author: '手工艺人刘' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Traditional%20rice%20noodle%20restaurant%20in%20old%20Kunming%20building%2C%20wooden%20tables%2C%20steaming%20bowls%2C%20customers%20eating%2C%20nostalgic%20decor%2C%20photorealistic&image_size=square_hd', caption: '老字号食肆 - 记忆滋味', author: '老饕寻味周' }
        ]
    },
    {
        id: 'yunda',
        name: '云南大学',
        icon: '🎓',
        category: 'culture',
        tag: '百年名校',
        location: '昆明市五华区翠湖北路2号',
        latlng: [25.05768, 102.70249],
        rating: 4.6,
        openingHours: '06:30 - 22:00（需预约）',
        ticketPrice: '免费',
        bestTime: '3月 - 5月（春樱）、10月 - 11月（秋银杏）',
        description: '云南大学创建于1922年，是中国西部边疆最早建立的综合性大学之一，校园毗邻翠湖，风景秀丽如画。著名的"龙门道"95级台阶直通会泽院，这座法式风格的红色主楼是云大的标志，登上楼顶可俯瞰翠湖全景。银杏道是云大最负盛名的景观，每到深秋，金黄的银杏叶漫天飞舞，恍如童话世界。校园内还有古老的贡院建筑、云南第一天文点、熊庆来李广田故居等历史遗迹，处处充满书卷气息与人文底蕴。',
        coverImage: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Yunnan%20University%20campus%20beautiful%20scene%2C%20Huizeyuan%20historic%20red%20building%20French%20style%2C%20stone%20stairs%2C%20green%20trees%2C%20sunny%20day%2C%20photorealistic&image_size=landscape_16_9',
        photos: [
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Ginkgo%20Avenue%20at%20Yunnan%20University%20autumn%2C%20golden%20yellow%20ginkgo%20leaves%20falling%2C%20students%20walking%2C%20picturesque%20path%2C%20photorealistic&image_size=square_hd', caption: '银杏大道 - 金色童话', author: '秋色摄影王' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Huizeyuan%20building%20Yunnan%20University%20grand%20red%20classical%20architecture%20with%20stone%20stairs%20Longmen%20Road%2C%20panoramic%20view%2C%20photorealistic&image_size=square_hd', caption: '会泽名楼 - 百年风华', author: '高校摄影李' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Cherry%20blossoms%20in%20Yunnan%20University%20spring%2C%20pink%20sakura%20trees%20in%20bloom%2C%20students%20sitting%20on%20grass%2C%20romantic%20campus%2C%20photorealistic&image_size=square_hd', caption: '春樱烂漫 - 校园花季', author: '花季少女陈' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Old%20Gongyuan%20imperial%20examination%20hall%20building%20Yunnan%20University%2C%20ancient%20Chinese%20architecture%2C%20historical%20site%2C%20tourists%2C%20photorealistic&image_size=square_hd', caption: '贡院旧址 - 科举遗风', author: '历史探访张' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Students%20reading%20books%20on%20lawn%20at%20Yunnan%20University%20sunny%20afternoon%2C%20peaceful%20academic%20atmosphere%2C%20green%20trees%2C%20photorealistic&image_size=square_hd', caption: '书声琅琅 - 青葱岁月', author: '校园纪实刘' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Astronomical%20point%20monument%20at%20Yunnan%20University%20historic%20stone%20mark%2C%20first%20in%20Yunnan%2C%20educational%20landmark%2C%20photorealistic&image_size=square_hd', caption: '云南第一天文点 - 科学印记', author: '地理爱好者周' }
        ]
    },
    {
        id: 'donghua',
        name: '东华新迎农贸市场',
        icon: '🥬',
        category: 'food',
        tag: '农贸集市',
        location: '昆明市盘龙区白龙路117号',
        latlng: [25.05172, 102.73574],
        rating: 4.3,
        openingHours: '06:00 - 19:00',
        ticketPrice: '免费',
        bestTime: '清晨 - 上午（新鲜食材）',
        description: '东华新迎农贸市场是昆明本地人最爱的老牌农贸市场，占地面积3万余平方米，拥有420间商铺、536个摊位，被誉为"昆明人的菜篮子"。市场内商品琳琅满目，各种新鲜的云南特色食材一应俱全：来自滇南的热带水果、香格里拉的牦牛肉、宣威的火腿、大理的乳扇、各种野生菌子（鸡枞、松茸、牛肝菌）、还有种类繁多的野菜野花。这里也是体验昆明市民生百态的最佳场所，吆喝声、讨价还价声此起彼伏，充满了浓浓的市井气息，是深度体验老昆明日常生活的绝佳去处。',
        coverImage: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Donghua%20Market%20Kunming%20bustling%20farmers%20market%2C%20fresh%20vegetables%20fruit%20stalls%2C%20colorful%20display%2C%20local%20people%20shopping%2C%20lively%20atmosphere%2C%20photorealistic&image_size=landscape_16_9',
        photos: [
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Yunnan%20wild%20mushroom%20stall%20at%20Donghua%20Market%2C%20various%20matsutake%20porcini%20morel%20mushrooms%20displayed%2C%20vendor%20selling%2C%20photorealistic&image_size=square_hd', caption: '野生菌王国 - 山珍荟萃', author: '菌子爱好者王' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Tropical%20fruit%20stall%20at%20Kunming%20market%20with%20mangoes%20passionfruit%20dragon%20fruit%20lychee%2C%20vibrant%20colors%2C%20customers%2C%20photorealistic&image_size=square_hd', caption: '热带水果 - 鲜甜诱人', author: '水果达人李' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Xuanwei%20ham%20and%20Yunnan%20sausage%20meat%20stall%2C%20cured%20meats%20hanging%2C%20vendor%20serving%20customer%2C%20traditional%20market%2C%20photorealistic&image_size=square_hd', caption: '宣威火腿 - 云南腊味', author: '肉食主义陈' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Local%20Kunming%20housewife%20buying%20fresh%20vegetables%20at%20farmers%20market%2C%20various%20green%20vegetables%2C%20daily%20life%2C%20photorealistic&image_size=square_hd', caption: '市井百态 - 日常烟火', author: '纪实摄影张' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Dali%20rubing%20cheese%20and%20dairy%20products%20stall%20at%20market%2C%20fried%20cheese%20on%20pan%2C%20local%20snacks%2C%20photorealistic&image_size=square_hd', caption: '乳扇乳饼 - 白族风味', author: '奶食爱好者刘' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Fresh%20cut%20flower%20stall%20at%20Kunming%20market%20with%20roses%20carnations%20lilies%2C%20fragrant%20colorful%20bouquets%2C%20vendor%20wrapping%2C%20photorealistic&image_size=square_hd', caption: '鲜花菜市 - 春城无处不飞花', author: '花市常客周' }
        ]
    },
    {
        id: 'huanggong',
        name: '黄公东街',
        icon: '📸',
        category: 'culture',
        tag: '文艺打卡',
        location: '昆明市五华区翠湖南路黄公东街',
        latlng: [25.04765, 102.70685],
        rating: 4.5,
        openingHours: '全天开放',
        ticketPrice: '免费',
        bestTime: '下午 - 傍晚',
        description: '黄公东街是昆明近年来最火的文艺打卡街区，短短几百米的街道上聚集了数十家风格各异的咖啡馆、独立书店、手作文创店和复古买手店。黄色的复古路牌、米白色的老墙、爬满藤蔓的街角花园，每一处都充满了法式浪漫和文艺气息。这里既有"老虎咖啡"等网红咖啡馆，也有藏在深巷里的独立书店，是昆明年轻人最爱消磨时光的地方。找家小店点一杯咖啡，坐在窗边看翠湖边人来人往，悠享春城的慢时光。',
        coverImage: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Huanggong%20East%20Street%20Kunming%20trendy%20artistic%20district%2C%20cute%20cafes%20with%20outdoor%20seating%2C%20yellow%20vintage%20signs%2C%20green%20vines%20on%20walls%2C%20young%20people%2C%20photorealistic&image_size=landscape_16_9',
        photos: [
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Charming%20cafe%20exterior%20at%20Huanggong%20Street%20with%20outdoor%20tables%2C%20potted%20plants%2C%20vintage%20decor%2C%20young%20woman%20drinking%20coffee%2C%20photorealistic&image_size=square_hd', caption: '街角咖啡 - 慢享时光', author: '咖啡探店王' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Vintage%20yellow%20road%20sign%20Huanggong%20East%20Street%20with%20historic%20old%20building%20background%2C%20Kunming%20retro%20aesthetic%2C%20photorealistic&image_size=square_hd', caption: '复古路牌 - 打卡地标', author: '街拍摄影李' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Independent%20bookstore%20interior%20cozy%20Huanggong%20Street%2C%20wooden%20bookshelves%20to%20ceiling%2C%20reading%20corner%2C%20warm%20lighting%2C%20photorealistic&image_size=square_hd', caption: '独立书店 - 书香满屋', author: '书虫少女陈' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Handmade%20craft%20shop%20with%20jewelry%20pottery%20artworks%2C%20artisan%20creating%20pottery%2C%20workshop%20vibe%2C%20photorealistic&image_size=square_hd', caption: '手作文艺 - 匠心之作', author: '手作达人张' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Kunming%20huanggong%20street%20corner%20with%20pink%20flowers%20climbing%20wall%2C%20romantic%20photo%20spot%2C%20girls%20taking%20photos%2C%20photorealistic&image_size=square_hd', caption: '花墙美照 - 网红打卡', author: '美拍博主刘' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Group%20of%20friends%20chilling%20outside%20cafe%20at%20Huanggong%20Street%20sunset%2C%20warm%20golden%20light%2C%20laughter%2C%20relaxed%20vibe%2C%20photorealistic&image_size=square_hd', caption: '悠闲下午 - 好友相聚', author: '生活记录周' }
        ]
    },
    {
        id: 'haigeng',
        name: '海埂大坝',
        icon: '🌊',
        category: 'nature',
        tag: '观鸥圣地',
        location: '昆明市西山区滇池北岸',
        latlng: [24.97389, 102.65056],
        rating: 4.7,
        openingHours: '全天开放',
        ticketPrice: '免费',
        bestTime: '11月 - 次年3月（观红嘴鸥）',
        description: '海埂大坝横亘于滇池北岸，全长2.4公里，是观赏滇池风光和冬季观赏红嘴鸥的绝佳地点。每年11月到次年3月，成千上万只从西伯利亚飞越万里而来的红嘴鸥栖息于此，游客可买鸥粮亲手喂食，成群的红嘴鸥上下翻飞，蔚为壮观。大坝西侧可眺望西山睡美人全景，东侧是辽阔的五百里滇池，漫步大坝，海风拂面，令人心旷神怡。傍晚时分，夕阳西下，滇池湖面金光闪闪，是昆明最美的日落观赏点之一。',
        coverImage: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Haigeng%20Dam%20Dianchi%20Lake%20Kunming%20with%20thousands%20of%20red%20billed%20gulls%20flying%2C%20tourists%20feeding%20birds%2C%20vast%20lake%2C%20mountains%20background%2C%20photorealistic&image_size=landscape_16_9',
        photos: [
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Red%20billed%20gulls%20at%20Haigeng%20Dam%20winter%20Kunming%2C%20hundreds%20of%20birds%20flying%20to%20catch%20food%2C%20tourist%20hand%20feeding%2C%20cheerful%2C%20photorealistic&image_size=square_hd', caption: '红嘴鸥飞舞 - 冬日精灵', author: '鸟类摄影师王' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Sunset%20at%20Haigeng%20Dam%20with%20Dianchi%20Lake%20golden%20light%2C%20couple%20walking%2C%20Xishan%20Sleeping%20Beauty%20silhouette%2C%20romantic%2C%20photorealistic&image_size=square_hd', caption: '大坝日落 - 金光万道', author: '夕阳捕手李' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=People%20cycling%20along%20Haigeng%20Dam%20bike%20lane%20on%20sunny%20day%2C%20wind%20in%20hair%2C%20Dianchi%20lake%20view%2C%20healthy%20lifestyle%2C%20photorealistic&image_size=square_hd', caption: '环湖骑行 - 清风徐来', author: '骑行爱好者陈' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Haigeng%20Dam%20panoramic%20walkway%20with%20Dianchi%20lake%20and%20West%20Hills%20background%2C%20willow%20trees%2C%20peaceful%2C%20photorealistic&image_size=square_hd', caption: '西山远眺 - 睡美人影', author: '风光摄影张' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Child%20laughing%20feeding%20seagulls%20at%20Haigeng%20Dam%20Kunming%2C%20happy%20family%20moment%2C%20birds%20flying%20around%2C%20photorealistic&image_size=square_hd', caption: '亲子时光 - 喂鸥之乐', author: '亲子摄影师刘' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Reed%20grass%20wetland%20at%20Haigeng%20Dam%20autumn%2C%20golden%20reeds%20swaying%20wind%2C%20calm%20water%20reflection%2C%20serene%20scene%2C%20photorealistic&image_size=square_hd', caption: '芦苇摇曳 - 诗意湿地', author: '诗意拍客周' }
        ]
    },
    {
        id: 'minzucun',
        name: '云南民族村',
        icon: '🏘️',
        category: 'culture',
        tag: '民族风情',
        location: '昆明市西山区滇池路1310号',
        latlng: [24.96585, 102.66057],
        rating: 4.4,
        openingHours: '08:30 - 18:00',
        ticketPrice: '90元/人',
        bestTime: '全年皆宜',
        description: '云南民族村坐落于滇池之畔，与西山森林公园隔水相望，是一座集中展示云南25个少数民族风情的大型主题公园。村内按照1:1的比例建造了各民族的村寨建筑，傣族的竹楼、白族的三坊一照壁、彝族的土掌房、纳西族的四合院、藏族的碉楼等各具特色。每天有多场民族歌舞表演和民俗活动，还可以亲身体验各民族的传统手工艺制作和节庆习俗。在这里，一天之内就能领略云南25个民族的文化魅力和风土人情。',
        coverImage: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Yunnan%20Nationalities%20Village%20Kunming%2C%20colorful%20traditional%20ethnic%20architecture%2C%20Dai%20bamboo%20tower%2C%20gardens%2C%20lakes%2C%20tourists%2C%20festive%20atmosphere%2C%20photorealistic&image_size=landscape_16_9',
        photos: [
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Dai%20ethnic%20village%20traditional%20bamboo%20buildings%20with%20golden%20pagoda%2C%20tropical%20plants%2C%20elephant%20sculpture%2C%20Yunnan%20style%2C%20photorealistic&image_size=square_hd', caption: '傣寨风情 - 竹楼金塔', author: '民族文化迷王' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Yunnan%20ethnic%20minority%20women%20in%20vibrant%20traditional%20costumes%20dancing%2C%20colorful%20silver%20ornaments%2C%20outdoor%20performance%2C%20photorealistic&image_size=square_hd', caption: '民族歌舞 - 绚烂多彩', author: '舞蹈摄影李' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Bai%20ethnic%20traditional%20architecture%20Sanfangyizhaobi%2C%20white%20walls%20with%20blue%20paintings%2C%20courtyard%2C%20flowers%2C%20Dali%20style%2C%20photorealistic&image_size=square_hd', caption: '白族民居 - 三坊一照壁', author: '建筑爱好者陈' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Torch%20Festival%20celebration%20at%20Yunnan%20Nationalities%20Village%2C%20Yi%20ethnic%20people%20with%20flaming%20torches%2C%20night%20scene%2C%20festive%2C%20photorealistic&image_size=square_hd', caption: '火把狂欢 - 彝族激情', author: '节日记录者张' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Naxi%20Dongba%20culture%20exhibition%2C%20hieroglyphs%20writing%2C%20traditional%20Naxi%20costume%2C%20musical%20instruments%2C%20Lijiang%20style%2C%20photorealistic&image_size=square_hd', caption: '东巴文化 - 象形文字', author: '古文化探索刘' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Tourists%20trying%20Yunnan%20ethnic%20traditional%20crafts%2C%20batik%20dyeing%2C%20silver%20jewelry%20making%2C%20hands%20on%20experience%2C%20photorealistic&image_size=square_hd', caption: '手工体验 - 匠心传承', author: '手作达人周' }
        ]
    },
    {
        id: 'haihong',
        name: '海洪湿地',
        icon: '🌲',
        category: 'nature',
        tag: '水上森林',
        location: '昆明市西山区湖滨路滇池北岸',
        latlng: [24.95440, 102.68340],
        rating: 4.7,
        openingHours: '08:00 - 18:00',
        ticketPrice: '免费',
        bestTime: '3月 - 10月',
        description: '海洪湿地是近年来昆明最火的网红湿地公园，最著名的是其独一无二的"水上森林"景观——大片水杉林生长在清澈的水面上，游客可以乘坐皮划艇穿梭其间，仿佛闯入了一片童话般的秘境。湿地内修建了亲水栈道和观景台，可徒步穿行于水杉林间，冬季红嘴鸥翔集，夏季绿意盎然，秋季水杉变红，四季皆有不同美景。这里远离喧嚣，空气清新，是昆明近郊休闲放松、拍森系美照的绝佳胜地。',
        coverImage: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Haihong%20Wetland%20Park%20Kunming%20water%20forest%20with%20metasequoia%20trees%20growing%20in%20water%2C%20kayaks%20rowing%20between%20trees%2C%20green%20reflections%2C%20magical%2C%20photorealistic&image_size=landscape_16_9',
        photos: [
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=People%20kayaking%20through%20water%20forest%20metasequoia%20trees%20Haihong%20Wetland%2C%20emerald%20green%20water%2C%20sunlight%20filtering%20through%20leaves%2C%20photorealistic&image_size=square_hd', caption: '皮划艇穿梭 - 水上秘境', author: '探险达人王' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Haihong%20Wetland%20in%20autumn%20with%20reddened%20metasequoia%20forest%2C%20orange%20red%20foliage%20reflected%20in%20calm%20water%2C%20breathtaking%2C%20photorealistic&image_size=square_hd', caption: '秋日红杉 - 层林尽染', author: '秋色摄影李' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Wooden%20boardwalk%20through%20wetland%20reeds%20and%20water%20at%20Haihong%20Park%2C%20peaceful%20scene%2C%20visitor%20strolling%2C%20photorealistic&image_size=square_hd', caption: '亲水栈道 - 悠悠漫步', author: '漫步达人陈' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Water%20lilies%20and%20lotus%20in%20Haihong%20Wetland%20summer%2C%20dragonflies%2C%20pink%20white%20flowers%2C%20lush%20green%20leaves%2C%20photorealistic&image_size=square_hd', caption: '荷花睡莲 - 夏日清韵', author: '花景摄影张' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Birds%20perching%20on%20water%20reeds%20at%20Haihong%20Wetland%20Kunming%2C%20various%20waterfowl%2C%20bird%20watching%20spot%2C%20nature%2C%20photorealistic&image_size=square_hd', caption: '观鸟胜地 - 生态乐园', author: '鸟类观察刘' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Girl%20taking%20aesthetic%20photos%20in%20water%20forest%20Haihong%20Wetland%2C%20dreamy%20sunlight%2C%20misty%20atmosphere%2C%20fairytale%20vibe%2C%20photorealistic&image_size=square_hd', caption: '森系美照 - 梦幻之境', author: '人像博主周' }
        ]
    },
    {
        id: 'guandu',
        name: '官渡古镇',
        icon: '🏯',
        category: 'culture',
        tag: '千年古镇',
        location: '昆明市官渡区官渡街道',
        latlng: [24.95510, 102.75561],
        rating: 4.2,
        openingHours: '全天开放',
        ticketPrice: '免费（个别景点收费）',
        bestTime: '全年皆宜',
        description: '官渡古镇是昆明著名的历史文化古镇，距今已有1000多年历史，曾是滇池边重要的渡口和商贸重镇。古镇内保存了众多明清时期的古建筑，其中以金刚塔最为著名，这是中国现存年代最久、保存最完好的金刚宝座式塔。古镇上香火鼎盛的妙湛寺、土主庙、法定寺等古刹林立，还有状元楼、云台宫等历史建筑。街上遍布各种传统小吃摊，官渡粑粑、凉鸡米线、豌豆粉等特色美食令人垂涎，是体验昆明传统文化和市井美食的好地方。',
        coverImage: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Guandu%20Ancient%20Town%20Kunming%20historic%20street%2C%20traditional%20Chinese%20architecture%2C%20stone%20pagoda%20Jinsha%20Temple%2C%20red%20lanterns%2C%20tourists%2C%20photorealistic&image_size=landscape_16_9',
        photos: [
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Kingkong%20Diamond%20Pagoda%20Guandu%20Ancient%20Town%20historic%20stone%20tower%20Ming%20dynasty%2C%20intricate%20carvings%2C%20cultural%20treasure%2C%20photorealistic&image_size=square_hd', caption: '金刚宝塔 - 千年瑰宝', author: '古塔探索王' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Guandu%20Old%20Street%20traditional%20shops%20and%20food%20stalls%2C%20wooden%20architecture%2C%20busy%20with%20visitors%2C%20local%20snacks%2C%20photorealistic&image_size=square_hd', caption: '古镇老街 - 岁月悠悠', author: '古镇漫游李' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Miaozhan%20Temple%20Guandu%20Kunming%20Buddhist%20temple%20with%20incense%20burning%2C%20worshippers%2C%20ancient%20trees%2C%20serene%20atmosphere%2C%20photorealistic&image_size=square_hd', caption: '妙湛古寺 - 香火鼎盛', author: '寺庙寻访陈' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Guandu%20baba%20sesame%20pastry%20local%20snack%20street%20stall%2C%20baking%20in%20oven%2C%20golden%20crispy%2C%20traditional%20food%2C%20photorealistic&image_size=square_hd', caption: '官渡粑粑 - 地道风味', author: '小吃侦探张' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Traditional%20Yunnan%20opera%20performance%20at%20Guandu%20Ancient%20Town%20stage%2C%20actors%20in%20elaborate%20costumes%2C%20audience%20watching%2C%20photorealistic&image_size=square_hd', caption: '滇韵古戏 - 非遗文化', author: '戏曲爱好者刘' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Zhuangyuan%20Zhuangyuanlou%20Scholar%20Tower%20at%20Guandu%20Old%20Town%2C%20traditional%20wooden%20tower%20with%20upturned%20eaves%2C%20heritage%20building%2C%20photorealistic&image_size=square_hd', caption: '状元高楼 - 文风蔚然', author: '人文摄影周' }
        ]
    },
    {
        id: 'yunnanshengbo',
        name: '云南省博物馆',
        icon: '🏛️',
        category: 'culture',
        tag: '省级博物馆',
        location: '昆明市官渡区广福路6393号',
        latlng: [24.95221, 102.75220],
        rating: 4.6,
        openingHours: '09:00 - 17:00（周一闭馆）',
        ticketPrice: '免费（需预约）',
        bestTime: '全年皆宜',
        description: '云南省博物馆是云南省最大的综合性博物馆，馆藏文物达23万余件，是了解云南历史文化的最佳窗口。新馆建筑外观设计独特，取意于云南著名的"石寨山型铜鼓"，气势恢宏。馆内设有"远古云南"、"文明之光"、"南中称雄"、"妙香佛国"、"开疆戍边"、"风云百年"六大基本陈列，从远古恐龙时代一直讲到近现代。镇馆之宝包括牛虎铜案、鎏金骑士铜贮贝器、大理国银鎏金镶珠金翅鸟等稀世珍品，还有大量展示云南26个民族风情的民俗文物。',
        coverImage: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Yunnan%20Provincial%20Museum%20modern%20grand%20building%20Kunming%2C%20unique%20bronze%20drum%20inspired%20architecture%2C%20large%20plaza%2C%20visitors%2C%20sunny%20day%2C%20photorealistic&image_size=landscape_16_9',
        photos: [
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Ox%20Tiger%20Bronze%20Table%20treasure%20of%20Yunnan%20Museum%2C%20ancient%20Dian%20Kingdom%20bronze%20artifact%2C%20museum%20lighting%2C%20masterpiece%2C%20photorealistic&image_size=square_hd', caption: '牛虎铜案 - 古滇瑰宝', author: '文博爱好者王' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Dali%20Kingdom%20golden%20garuda%20bird%20silver%20artifact%20in%20museum%20display%2C%20intricate%20jeweled%20workmanship%2C%20Buddhist%20treasure%2C%20photorealistic&image_size=square_hd', caption: '金翅妙鸟 - 大理佛韵', author: '珍宝鉴赏李' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Dian%20Kingdom%20bronze%20sculptures%20exhibition%20hall%2C%20various%20ancient%20bronze%20figures%20and%20vessels%2C%20museum%20cases%2C%20lighting%2C%20photorealistic&image_size=square_hd', caption: '古滇文明 - 青铜辉煌', author: '考古爱好者陈' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Yunnan%20ethnic%20minority%220costumes%20and%20textiles%20exhibition%20museum%2C%20colorful%20embroidered%20clothes%2C%20headdresses%2C%20displayed%2C%20photorealistic&image_size=square_hd', caption: '民族服饰 - 锦绣云裳', author: '民族文化张' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Dinosaur%20fossil%20skeleton%20Lufengosaurus%20at%20Yunnan%20Museum%20paleontology%20hall%2C%20giant%20bones%2C%20visitors%20looking%20up%2C%20photorealistic&image_size=square_hd', caption: '远古恐龙 - 禄丰龙影', author: '古生物迷刘' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Modern%20art%20gallery%20inside%20Yunnan%20Provincial%20Museum%2C%20contemporary%20Yunnan%20paintings%20on%20walls%2C%20visitors%20admiring%2C%20photorealistic&image_size=square_hd', caption: '云南丹青 - 翰墨流芳', author: '艺术观众周' }
        ]
    },
    {
        id: 'dounan',
        name: '斗南花卉市场',
        icon: '💐',
        category: 'food',
        tag: '亚洲花都',
        location: '昆明市呈贡区金桂街与花都路交叉口',
        latlng: [24.902681, 102.788004],
        rating: 4.7,
        openingHours: '09:00 - 21:00（晚市更热闹）',
        ticketPrice: '免费',
        bestTime: '全年（春节前后、情人节最盛）',
        description: '斗南花卉市场是亚洲最大的鲜切花交易市场，全国每10枝鲜花就有7枝来自斗南，被誉为"中国乃至亚洲的花卉之都"。市场内花的种类多得令人目不暇接，玫瑰、康乃馨、百合、洋桔梗、满天星、绣球花……应有尽有，价格更是便宜得超乎想象，几元钱就能买一大束。这里不仅有鲜切花交易区，还有多肉植物区、盆景区、花卉电商区等，入夜后的拍卖市场更是热闹非凡。置身于花的海洋，连空气都弥漫着甜甜的花香，是爱花人士必去的"鲜花朝圣地"。',
        coverImage: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Dounan%20Flower%20Market%20Kunming%20vast%20indoor%20market%20full%20of%20colorful%20fresh%20cut%20flowers%2C%20roses%20tulips%20carnations%2C%20vendors%20and%20buyers%2C%20vibrant%2C%20photorealistic&image_size=landscape_16_9',
        photos: [
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Rows%20of%20colorful%20roses%20for%20sale%20at%20Dounan%20Market%2C%20endless%20flower%20stalls%2C%20red%20pink%20yellow%2C%20vendors%20arranging%20bouquets%2C%20photorealistic&image_size=square_hd', caption: '玫瑰之约 - 花海如潮', author: '花艺师小王' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Flower%20auction%20hall%20at%20Dounan%20night%20market%2C%20large%20trading%20floor%2C%20buyers%20with%20handheld%20bidding%20devices%2C%20buckets%20of%20flowers%2C%20photorealistic&image_size=square_hd', caption: '花卉拍卖 - 夜市如火如荼', author: '市场观察李' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Customer%20holding%20big%20bouquet%20of%20fresh%20mixed%20flowers%20at%20Dounan%20market%2C%20smiling%2C%20affordable%20luxury%2C%20colorful%2C%20photorealistic&image_size=square_hd', caption: '抱花而归 - 幸福满满', author: '花痴少女陈' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Succulent%20and%20potted%20plant%20section%20Dounan%20Flower%20Market%2C%20hundreds%20of%20cute%20varieties%2C%20tiny%20pots%2C%20green%20oasis%2C%20photorealistic&image_size=square_hd', caption: '多肉萌宠 - 植物乐园', author: '多肉控张' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Bouquet%20arranging%20workshop%20at%20Dounan%20market%2C%20florist%20hands%20creating%20beautiful%20arrangement%2C%20professional%2C%20photorealistic&image_size=square_hd', caption: '花艺体验 - 匠心之作', author: '手作花艺刘' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Dounan%20Flower%20Theme%20Park%20with%20rainbow%20flower%20fields%20tulip%20rose%20gardens%2C%20windmill%2C%20tourists%20taking%20photos%2C%20spring%2C%20photorealistic&image_size=square_hd', caption: '花田美景 - 七彩田园', author: '花田摄影师周' }
        ]
    },
    {
        id: 'laoyuhe',
        name: '捞渔河湿地',
        icon: '🌻',
        category: 'nature',
        tag: '水上花海',
        location: '昆明市呈贡区环湖东路与七星路交叉口西侧',
        latlng: [24.82318, 102.76793],
        rating: 4.6,
        openingHours: '08:00 - 18:00',
        ticketPrice: '免费',
        bestTime: '5月 - 8月（郁金香、百合花季）',
        description: '捞渔河湿地公园是滇池东岸一颗亮丽的生态明珠，以壮观的水上郁金香花海闻名春城。公园由水体、林地、湿地组成，种植了上百万株郁金香、百合、美人蕉等花卉，花期时节，大片花海倒映在澄澈的水面上，美如仙境。园内修建了长达数公里的亲水木栈道，可漫步穿越柳树林、水杉林和芦苇荡，还能观赏到众多的水鸟和野生鱼类。夏季的向日葵花海、秋季的波斯菊花海，都让这里成为昆明人最爱的郊游胜地。',
        coverImage: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Laoyuhe%20Wetland%20Park%20Kunming%20colorful%20tulip%20fields%20on%20water%2C%20wooden%20boardwalk%2C%20reflections%2C%20blue%20sky%2C%20tourists%2C%20spectacular%2C%20photorealistic&image_size=landscape_16_9',
        photos: [
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Tulip%20fields%20floating%20on%20water%20Laoyuhe%20Wetland%20spring%2C%20red%20yellow%20pink%20purple%20tulips%2C%20reflection%2C%20boardwalk%2C%20photorealistic&image_size=square_hd', caption: '水上郁金香 - 梦幻花海', author: '花海摄影王' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Long%20wooden%20boardwalk%20through%20metasequoia%20forest%20Laoyuhe%20Park%2C%20dappled%20sunlight%2C%20peaceful%20walk%2C%20green%20canopy%2C%20photorealistic&image_size=square_hd', caption: '杉林栈道 - 翠影婆娑', author: '森林漫步李' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Sunflower%20field%20at%20Laoyuhe%20Wetland%20summer%2C%20golden%20yellow%20sunflowers%2C%20happy%20girl%20in%20middle%2C%20bright%20sun%2C%20photorealistic&image_size=square_hd', caption: '向日葵海 - 夏日向阳', author: '花季打卡陈' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Egrets%20and%20water%20birds%20in%20Laoyuhe%20Wetland%2C%20white%20egrets%20taking%20flight%20from%20reeds%2C%20lake%2C%20ecological%20paradise%2C%20photorealistic&image_size=square_hd', caption: '白鹭翩飞 - 生态天堂', author: '自然生态张' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Lily%20garden%20in%20bloom%20at%20Laoyuhe%20Wetland%20June%2C%20white%20pink%20orange%20lilies%2C%20bee%20collecting%20nectar%2C%20close%20up%2C%20photorealistic&image_size=square_hd', caption: '百合盛开 - 芬芳馥郁', author: '花卉微距刘' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Family%20cycling%20trip%20at%20Laoyuhe%20Wetland%20bike%20path%20along%20Dianchi%20Lake%2C%20parents%20and%20child%2C%20weekend%20outing%2C%20photorealistic&image_size=square_hd', caption: '亲子骑行 - 欢乐周末', author: '亲子记录周' }
        ]
    },
    {
        id: 'shilin',
        name: '石林风景区',
        icon: '🪨',
        category: 'nature',
        tag: '5A景区',
        location: '昆明市石林彝族自治县',
        latlng: [24.82183, 103.32083],
        rating: 4.8,
        openingHours: '07:30 - 18:00',
        ticketPrice: '130元/人',
        bestTime: '3月 - 10月',
        description: '石林风景区是世界自然遗产，被誉为"天下第一奇观"、"上帝的盆景"。这里拥有世界上最奇特的喀斯特地貌，亿万年的地质变迁造就了这片壮观的石头森林。景区分为大石林、小石林、步哨山、李子园箐和万年灵芝五个片区。漫步其间，仿佛置身于一个巨大的天然雕塑博物馆，奇峰异石千姿百态，令人叹为观止。阿诗玛的美丽传说更为这片神奇的土地增添了浪漫色彩。',
        coverImage: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Yunnan%20Stone%20Forest%20Scenic%20Area%20with%20tall%20limestone%20pillars%20rising%20from%20the%20ground%2C%20green%20vegetation%2C%20blue%20sky%2C%20tourists%20walking%20on%20paths%2C%20majestic%20natural%20landscape%2C%20photorealistic&image_size=landscape_16_9',
        photos: [
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Close%20up%20of%20unique%20limestone%20formations%20in%20Shilin%20Stone%20Forest%20with%20sunlight%20filtering%20through%2C%20green%20trees%2C%20tourist%20taking%20photos%2C%20photorealistic&image_size=square_hd', caption: '石林奇峰 - 大自然的鬼斧神工', author: '旅行者小王' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Ashima%20sculpture%20in%20Small%20Stone%20Forest%20Shilin%2C%20iconic%20Sani%20ethnic%20tale%20figure%2C%20beautiful%20stone%20formation%20with%20flowers%20around%2C%20photorealistic&image_size=square_hd', caption: '阿诗玛石像 - 永恒的传说', author: '摄影达人李' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Tourists%20walking%20through%20narrow%20passage%20between%20tall%20stone%20pillars%20in%20Shilin%2C%20lush%20greenery%2C%20sunlight%20casting%20shadows%2C%20photorealistic&image_size=square_hd', caption: '幽深小径 - 穿行石海', author: '背包客陈' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Panoramic%20view%20of%20Shilin%20Stone%20Forest%20at%20sunset%2C%20golden%20light%20on%20limestone%20formations%2C%20clouds%20in%20sky%2C%20breathtaking%20landscape%2C%20photorealistic&image_size=square_hd', caption: '日落石林 - 金色余晖', author: '风光摄影师张' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Sani%20ethnic%20people%20in%20traditional%20colorful%20costumes%20dancing%20in%20Shilin%2C%20stone%20formations%20background%2C%20cultural%20performance%2C%20photorealistic&image_size=square_hd', caption: '撒尼风情 - 民族歌舞', author: '文化探索者刘' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Reflection%20of%20stone%20formations%20in%20calm%20lake%20at%20Shilin%2C%20Jianshui%20style%20landscape%2C%20peaceful%20serene%20atmosphere%2C%20photorealistic&image_size=square_hd', caption: '碧水映石 - 湖光山色', author: '静心游人周' }
        ]
    },
    {
        id: 'dianchi',
        name: '滇池',
        icon: '🌊',
        category: 'nature',
        tag: '高原明珠',
        location: '昆明市西山区',
        latlng: [24.80056, 102.67139],
        rating: 4.6,
        openingHours: '全天开放',
        ticketPrice: '免费',
        bestTime: '11月 - 次年3月（观红嘴鸥）',
        description: '滇池，又称昆明湖，是云南省最大的淡水湖，素有"高原明珠"之美誉。湖面海拔1886米，面积330平方公里，是镶嵌在云贵高原上的一颗璀璨绿宝石。滇池周围群山环抱，风光秀丽，沿湖有西山森林公园、云南民族村、大观楼等众多著名景点。每年冬季，数万只来自西伯利亚的红嘴鸥飞越千山万水来到滇池越冬，成为昆明最动人的风景线之一。',
        coverImage: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Dianchi%20Lake%20Kunming%20panoramic%20view%2C%20vast%20blue%20water%2C%20mountains%20in%20background%2C%20green%20shoreline%2C%20clear%20blue%20sky%20with%20clouds%2C%20photorealistic&image_size=landscape_16_9',
        photos: [
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Thousands%20of%20red%20billed%20gulls%20flying%20over%20Dianchi%20Lake%2C%20tourists%20feeding%20them%20on%20lakefront%2C%20winter%20sunny%20day%2C%20photorealistic&image_size=square_hd', caption: '红嘴鸥翩跹 - 人鸥和谐', author: '爱鸟人士王' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Sunset%20over%20Dianchi%20Lake%20with%20orange%20and%20pink%20sky%2C%20silhouette%20of%20fishing%20boats%20on%20water%2C%20reflection%20on%20lake%2C%20photorealistic&image_size=square_hd', caption: '滇池落日 - 霞光万丈', author: '追光者李' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Dianchi%20Lake%20with%20Western%20Hills%20Xishan%20in%20background%2C%20sleeping%20beauty%20mountain%20silhouette%2C%20calm%20water%2C%20lush%20green%2C%20photorealistic&image_size=square_hd', caption: '西山睡美人 - 湖山相映', author: '风光爱好者陈' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Fishing%20boat%20on%20Dianchi%20Lake%20at%20dawn%2C%20mist%20rising%20from%20water%2C%20peaceful%20morning%2C%20fisherman%20silhouette%2C%20photorealistic&image_size=square_hd', caption: '渔舟唱晓 - 晨雾朦胧', author: '诗意摄影刘' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Dianchi%20Lake%20wetland%20park%20with%20lotus%20flowers%20blooming%2C%20wooden%20boardwalk%2C%20dragonflies%2C%20summer%20scene%2C%20photorealistic&image_size=square_hd', caption: '湿地荷花 - 夏日清韵', author: '自然探索者周' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Sailing%20boats%20on%20Dianchi%20Lake%20with%20white%20sails%20in%20wind%2C%20blue%20water%2C%20recreational%20activities%2C%20sunny%20day%2C%20photorealistic&image_size=square_hd', caption: '白帆点点 - 扬帆起航', author: '水上运动张' }
        ]
    },
    {
        id: 'cuihu',
        name: '翠湖公园',
        icon: '🦢',
        category: 'nature',
        tag: '城市绿肺',
        location: '昆明市五华区翠湖南路',
        latlng: [25.05042, 102.70228],
        rating: 4.5,
        openingHours: '06:30 - 22:00',
        ticketPrice: '免费',
        bestTime: '11月 - 次年3月（观鸥季）',
        description: '翠湖公园被誉为"昆明城的绿宝石"，是昆明市区最美丽的公园之一。公园以"翠堤春晓"闻名遐迩，湖中有长堤横贯南北，堤上垂柳依依、荷花亭亭。冬日的翠湖更是红嘴鸥的天堂，成群的海鸥在湖面上翩翩起舞，与喂食的游人形成一幅温馨和谐的画面。园内还有西南联大旧址、讲武堂等历史文化景点，是感受昆明历史与自然之美的绝佳去处。',
        coverImage: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Cuihu%20Park%20Green%20Lake%20Kunming%2C%20traditional%20Chinese%20pavilion%20on%20lake%2C%20willow%20trees%2C%20lotus%20flowers%2C%20stone%20bridge%2C%20sunny%20day%2C%20photorealistic&image_size=landscape_16_9',
        photos: [
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Black%20headed%20gulls%20at%20Cuihu%20Park%20winter%2C%20tourists%20feeding%20birds%2C%20traditional%20Chinese%20architecture%20background%2C%20lively%20scene%2C%20photorealistic&image_size=square_hd', caption: '翠湖观鸥 - 冬日精灵', author: '拍客小王' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Traditional%20Chinese%20style%20pavilion%20by%20the%20lake%20at%20Cuihu%20Park%2C%20reflection%20in%20water%2C%20cherry%20blossoms%2C%20spring%20season%2C%20photorealistic&image_size=square_hd', caption: '亭台水榭 - 春意盎然', author: '古典美学李' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Lotus%20flowers%20blooming%20on%20Cuihu%20Lake%20summer%2C%20pink%20lotus%20with%20green%20leaves%2C%20dragonfly%2C%20peaceful%20pond%2C%20photorealistic&image_size=square_hd', caption: '荷塘月色 - 夏日清荷', author: '荷花爱好者陈' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Stone%20bridge%20over%20Cuihu%20Lake%20with%20willow%20trees%20swaying%2C%20people%20walking%2C%20autumn%20leaves%2C%20golden%20light%2C%20photorealistic&image_size=square_hd', caption: '翠堤垂柳 - 秋意正浓', author: '散步达人张' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Elderly%20people%20practicing%20Tai%20Chi%20in%20Cuihu%20Park%20morning%2C%20traditional%20Chinese%20exercise%2C%20trees%20around%2C%20peaceful%2C%20photorealistic&image_size=square_hd', caption: '晨练时光 - 太极养生', author: '生活记录者刘' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Cuihu%20Park%20at%20night%20with%20lanterns%20lit%2C%20reflection%20on%20lake%20surface%2C%20peaceful%20evening%2C%20romantic%20atmosphere%2C%20photorealistic&image_size=square_hd', caption: '夜泊翠湖 - 灯影摇曳', author: '夜景摄影周' }
        ]
    },
    {
        id: 'xishan',
        name: '西山森林公园',
        icon: '⛰️',
        category: 'nature',
        tag: '睡美人山',
        location: '昆明市西山区西郊15公里',
        latlng: [24.95222, 102.63889],
        rating: 4.7,
        openingHours: '08:00 - 18:30',
        ticketPrice: '40元/人（龙门另收费）',
        bestTime: '3月 - 5月、9月 - 11月',
        description: '西山森林公园又称睡美人山，远眺恰似一位美丽的女子仰卧在滇池之畔，青丝飘逸散入湖中。山上森林茂密，植物种类繁多，是昆明的天然氧吧。最著名的景点是龙门石窟，在垂直的悬崖峭壁上人工开凿而成，历时72年完成，被誉为"滇中第一胜景"。登临龙门，五百里滇池尽收眼底，昆明城全景一览无余，令人心旷神怡。景区内拥有两条风格迥异的索道，既可空中跨越滇池俯瞰湖光山色，又可登临龙门感受惊险刺激，是体验西山必玩的重点项目！',
        cableCars: [
            {
                name: '滇池旅游索道（跨滇池索道）',
                type: '封闭式观光客箱',
                route: '海埂公园湖滨路16号（下站） ↔ 西山国家级风景名胜区（上站）',
                startCoords: [24.97100, 102.65550],
                endCoords: [24.95900, 102.64650],
                specs: '全长2000米，高差300米，1000米横跨滇池水面，法国波马索道设备，瑞士客厢，每厢载6人，80个客厢，国内唯一既跨水又越山的索道',
                priceOneWay: '40元/人',
                priceRound: '70元/人',
                openingHours: '08:40 - 17:00（售票截止16:30）',
                duration: '约20分钟',
                highlights: ['五百里滇池全景尽收眼底', '海埂大坝红嘴鸥群飞', '西山睡美人山全貌', '峭壁悬崖与湖光山色交相辉映'],
                tips: '推荐从民族村/海埂公园方向乘坐上山，先跨水再越山，体验感最强'
            },
            {
                name: '龙门索道（西山内部索道）',
                type: '敞开式吊椅索道',
                route: '太华山庄（下站） ↔ 龙门之上小石林（上站）',
                startCoords: [24.95600, 102.64200],
                endCoords: [24.95000, 102.63900],
                specs: '沿罗汉山临滇池一面运行，1993年建成运营，敞开式座椅，零距离亲近自然',
                priceOneWay: '25元/人',
                priceRound: '暂无',
                openingHours: '08:30 - 17:30',
                duration: '约8分钟',
                highlights: ['近距离观赏龙门石窟悬崖峭壁', '东揽滇池群峰山光水色', '西眺罗汉山美女峰高耸入云', '南观观音山蜿蜒湖岸，北望春城高楼林立'],
                tips: '敞开式索道，建议带好帽子防止物品坠落；恐高者可选择徒步登山'
            }
        ],
        coverImage: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Xishan%20Western%20Hills%20Forest%20Park%20Kunming%2C%20Longmen%20Grottoes%20on%20cliff%2C%20panoramic%20view%20of%20Dianchi%20Lake%20below%2C%20lush%20green%20mountains%2C%20photorealistic&image_size=landscape_16_9',
        photos: [
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Longmen%20Dragon%20Gate%20grottoes%20carved%20into%20cliff%20at%20Xishan%2C%20stone%20sculptures%2C%20Buddhist%20caves%2C%20viewing%20platform%20over%20lake%2C%20photorealistic&image_size=square_hd', caption: '龙门石窟 - 悬崖瑰宝', author: '古迹探幽王' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Sleeping%20Beauty%20Mountain%20silhouette%20from%20Dianchi%20Lake%20view%2C%20woman%20lying%20shape%2C%20sunset%20colors%20in%20sky%2C%20photorealistic&image_size=square_hd', caption: '睡美人影 - 天然奇观', author: '摄影达人李' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Panoramic%20view%20of%20Kunming%20city%20and%20Dianchi%20Lake%20from%20Xishan%20peak%2C%20hazy%20city%20skyline%2C%20vast%20waterscape%2C%20photorealistic&image_size=square_hd', caption: '龙门远眺 - 五百里滇池', author: '登高爱好者陈' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Huating%20Temple%20ancient%20Buddhist%20temple%20in%20Xishan%2C%20traditional%20Chinese%20architecture%2C%20incense%20burning%2C%20peaceful%2C%20photorealistic&image_size=square_hd', caption: '华亭古寺 - 禅意深深', author: '古刹寻访者张' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Hiking%20trail%20through%20dense%20forest%20in%20Xishan%20Park%2C%20stone%20steps%2C%20sunlight%20filtering%20through%20trees%2C%20hikers%2C%20photorealistic&image_size=square_hd', caption: '山林徒步 - 天然氧吧', author: '户外运动刘' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Sunrise%20from%20Xishan%20over%20Dianchi%20Lake%2C%20golden%20rays%20breaking%20through%20clouds%2C%20lake%20surface%20shimmering%2C%20photorealistic&image_size=square_hd', caption: '西山日出 - 金光破晓', author: '追光旅人周' }
        ]
    },
    {
        id: 'daguanlou',
        name: '大观公园',
        icon: '🏯',
        category: 'culture',
        tag: '4A级景区',
        location: '昆明市西山区大观路284号',
        latlng: [25.02729, 102.67253],
        rating: 4.5,
        openingHours: '07:00 - 19:00',
        ticketPrice: '免费预约（登大观楼另收费）',
        bestTime: '全年皆宜',
        description: '大观公园是国家4A级旅游景区，因园内著名的大观楼而闻名。大观楼建于清康熙年间，是中国十大名楼之一，更因清代名士孙髯翁撰写的180字"古今第一长联"而名扬天下。长联上写"五百里滇池，奔来眼底"，道尽了大观楼的万千气象。登楼远眺，烟波浩渺的滇池与秀美的西山尽收眼底。公园内还有三潭印月、近华浦、催耕馆等古建筑群，以及姹紫嫣红的花园。每年夏季的荷花节和秋季的菊花展更是盛况空前，是昆明赏景怀古的胜地。',
        coverImage: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Daguanlou%20Grand%20View%20Tower%20Park%20Kunming%2C%20ancient%20Chinese%20tower%20by%20lake%2C%20lotus%20pond%2C%20traditional%20gardens%2C%20bridge%2C%20beautiful%20landscape%2C%20photorealistic&image_size=landscape_16_9',
        photos: [
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Daguanlou%20Grand%20Tower%20traditional%20Chinese%20architecture%20with%20curved%20roofs%2C%20red%20pillars%2C%20golden%20details%2C%20reflecting%20on%20pond%2C%20photorealistic&image_size=square_hd', caption: '大观楼雄姿 - 百年名楼', author: '古建筑摄影王' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Famous%20180-character%20long%20couplet%20calligraphy%20at%20Daguanlou%2C%20Chinese%20characters%20on%20wooden%20tablet%2C%20golden%20letters%2C%20cultural%20heritage%2C%20photorealistic&image_size=square_hd', caption: '天下第一长联 - 文采斐然', author: '书法爱好者李' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Lotus%20festival%20at%20Daguanlou%20Park%2C%20hundreds%20of%20lotus%20flowers%20in%20bloom%2C%20pink%20white%20yellow%2C%20tourists%20viewing%2C%20summer%2C%20photorealistic&image_size=square_hd', caption: '荷花盛会 - 映日荷花', author: '花痴游客陈' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Moonlight%20viewing%20three%20pools%20mirroring%20the%20moon%20at%20Daguanlou%2C%20stone%20pagodas%20in%20water%2C%20night%20scene%2C%20peaceful%2C%20photorealistic&image_size=square_hd', caption: '三潭印月 - 月色朦胧', author: '夜色摄影师张' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Traditional%20Chinese%20garden%20at%20Daguanlou%2C%20rockery%2C%20bamboo%20grove%2C%20winding%20path%2C%20courtyard%2C%20serene%20atmosphere%2C%20photorealistic&image_size=square_hd', caption: '古典园林 - 曲径通幽', author: '园林美学刘' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Chrysanthemum%20exhibition%20at%20Daguanlou%20Park%20autumn%2C%20colorful%20chrysanthemum%20flowers%2C%20traditional%20displays%2C%20tourists%2C%20photorealistic&image_size=square_hd', caption: '金秋菊展 - 满园芬芳', author: '秋日赏菊人周' }
        ]
    },
    {
        id: 'shiboyuan',
        name: '昆明世博园',
        icon: '🌺',
        category: 'nature',
        tag: '园艺博览',
        location: '昆明市盘龙区世博路10号',
        latlng: [25.08028, 102.76528],
        rating: 4.2,
        openingHours: '08:30 - 17:00',
        ticketPrice: '70元/人',
        bestTime: '4月 - 10月',
        description: '昆明世界园艺博览园是1999年昆明世界园艺博览会的会址，占地218公顷，是世界上保存最完整的世博园之一。园内有五大展馆、七大专题园和34个国内展园、33个国际展园，集世界园艺精华于一处。这里四季花开不断，是名副其实的"花园之城"。漫步其中，既可领略世界各地的园林艺术，又可欣赏到无数珍稀奇花异草，是植物爱好者的天堂。',
        coverImage: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Kunming%20World%20Horticultural%20Exposition%20Garden%2C%20beautiful%20flower%20gardens%2C%20colorful%20flower%20beds%2C%20Chinese%20gate%2C%20green%20lawns%2C%20tourists%2C%20sunny%20day%2C%20photorealistic&image_size=landscape_16_9',
        photos: [
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Grand%20entrance%20gate%20of%20Kunming%20Expo%20Garden%2C%20traditional%20Chinese%20architecture%20with%20colorful%20flowers%2C%20welcome%20sign%2C%20festive%2C%20photorealistic&image_size=square_hd', caption: '世博园大门 - 气势恢宏', author: '游客小王' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=International%20garden%20exhibition%20area%20at%20Kunming%20Expo%2C%20Japanese%20style%20garden%20with%20zen%20elements%2C%20cherry%20trees%2C%20photorealistic&image_size=square_hd', caption: '国际展园 - 日式禅院', author: '园艺爱好者李' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Rare%20tropical%20greenhouse%20at%20Kunming%20Expo%2C%20exotic%20plants%2C%20orchids%2C%20tropical%20flowers%2C%20lush%20inside%2C%20photorealistic&image_size=square_hd', caption: '温室奇观 - 热带植物', author: '植物达人陈' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Rose%20garden%20in%20full%20bloom%20at%20Kunming%20Expo%20Garden%2C%20thousands%20of%20red%20pink%20yellow%20roses%2C%20arbor%2C%20romantic%2C%20photorealistic&image_size=square_hd', caption: '玫瑰之约 - 花海徜徉', author: '浪漫花痴张' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Chinese%20traditional%20garden%20at%20Expo%20Kunming%2C%20Suzhou%20style%20with%20pond%2C%20rockery%2C%20pine%20trees%2C%20elegant%20pavilion%2C%20photorealistic&image_size=square_hd', caption: '江南园林 - 雅致精巧', author: '园林专家刘' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Peacock%20with%20full%20display%20of%20feathers%20in%20Expo%20Garden%2C%20iridescent%20blue%20green%20plumage%2C%20garden%20background%2C%20photorealistic&image_size=square_hd', caption: '孔雀开屏 - 吉祥如意', author: '动物摄影周' }
        ]
    },
    {
        id: 'jinmabiji',
        name: '金马碧鸡坊',
        icon: '🏮',
        category: 'culture',
        tag: '城市地标',
        location: '昆明市五华区金碧路与三市街交叉口',
        latlng: [25.03626, 102.70864],
        rating: 4.1,
        openingHours: '全天开放',
        ticketPrice: '免费',
        bestTime: '傍晚 - 夜景最佳',
        description: '金马碧鸡坊是昆明的城市地标，始建于明朝宣德年间，至今已有近600年历史。东坊临金马山名金马坊，西坊临碧鸡山名碧鸡坊，两坊遥遥相对，雕梁画栋，精美绝伦。最神奇的是"金碧交辉"的奇景，据说在特定的年份里，太阳西下和月亮东升时，两坊的影子会交接在一起，象征着阴阳调和、国泰民安。如今这里是昆明最繁华的商业中心之一，夜晚灯火辉煌，热闹非凡。',
        coverImage: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Jinma%20Biji%20Archways%20Kunming%20night%20scene%2C%20two%20traditional%20Chinese%20paifang%20archways%20illuminated%20with%20colorful%20lights%2C%20busy%20street%2C%20crowds%2C%20photorealistic&image_size=landscape_16_9',
        photos: [
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Jinma%20Biji%20Paifang%20traditional%20Chinese%20archway%20with%20intricate%20carvings%2C%20red%20pillars%2C%20golden%20roof%2C%20daytime%20clear%20sky%2C%20photorealistic&image_size=square_hd', caption: '金碧交辉 - 古城地标', author: '地标摄影王' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Jinma%20Biji%20Square%20at%20night%20with%20colorful%20illuminated%20archways%2C%20neon%20signs%2C%20crowds%20shopping%20and%20eating%2C%20lively%2C%20photorealistic&image_size=square_hd', caption: '夜色倾城 - 流光溢彩', author: '夜景达人李' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Traditional%20Yunnan%20snack%20street%20near%20Jinma%20Biji%2C%20rice%20noodles%2C%20barbecue%2C%20steam%20pot%20chicken%2C%20food%20stalls%2C%20delicious%2C%20photorealistic&image_size=square_hd', caption: '舌尖昆明 - 地道美食', author: '吃货小陈' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Old%20Kunming%20street%20scene%20with%20traditional%20buildings%2C%20local%20people%2C%20tea%20houses%2C%20nostalgic%20atmosphere%20near%20Jinma%20Biji%2C%20photorealistic&image_size=square_hd', caption: '老街记忆 - 市井烟火', author: '记录生活张' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Yunnan%20ethnic%20silver%20jewelry%20shop%2C%20traditional%20handmade%20accessories%2C%20colorful%20scarves%2C%20tourist%20shopping%2C%20photorealistic&image_size=square_hd', caption: '特色购物 - 民族银饰', author: '淘宝达人刘' },
            { url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Sunset%20golden%20hour%20at%20Jinma%20Biji%20archway%2C%20warm%20light%20on%20ancient%20wooden%20structures%2C%20pigeons%20flying%2C%20serene%2C%20photorealistic&image_size=square_hd', caption: '落日余晖 - 古坊新颜', author: '追光者周' }
        ]
    }
];

let map = null;
let markers = {};
let currentFilter = 'all';

const state = {
    currentView: 'map',
    currentAttraction: null
};

function init() {
    initMap();
    renderLegend();
    renderAttractionList();
    bindEvents();
    updateCounts();
}

function initMap() {
    map = L.map('leaflet-map').setView([25.00, 102.71], 11);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19
    }).addTo(map);

    const allLatlngs = [];

    attractions.forEach(attraction => {
        const customIcon = L.divIcon({
            className: 'custom-marker',
            html: `
                <div class="custom-marker-inner">
                    <div class="custom-marker-label">${attraction.name}</div>
                    <div class="custom-marker-pin">
                        <div class="custom-marker-icon"><span>${attraction.icon}</span></div>
                    </div>
                </div>
            `,
            iconSize: [40, 56],
            iconAnchor: [20, 56]
        });

        const marker = L.marker(attraction.latlng, { icon: customIcon }).addTo(map);

        marker.bindTooltip(attraction.name, {
            permanent: false,
            direction: 'top',
            offset: [0, -50],
            className: 'marker-tooltip'
        });

        marker.on('click', () => showDetail(attraction.id));

        markers[attraction.id] = marker;
        allLatlngs.push(attraction.latlng);
    });

    setTimeout(() => {
        map.invalidateSize();
    }, 300);
}

function getFilteredAttractions() {
    if (currentFilter === 'all') return attractions;
    return attractions.filter(a => a.category === currentFilter);
}

function updateCounts() {
    const count = getFilteredAttractions().length;
    document.getElementById('legend-count').textContent = `(${count})`;
    document.getElementById('list-count').textContent = `${count}个景点`;
}

function renderLegend() {
    const legendContainer = document.getElementById('legend-items');
    legendContainer.innerHTML = '';

    const filtered = getFilteredAttractions();

    filtered.forEach(attraction => {
        const item = document.createElement('div');
        item.className = 'legend-item';
        item.innerHTML = `
            <div class="legend-icon">${attraction.icon}</div>
            <div class="legend-info">
                <div class="legend-name">${attraction.name}</div>
                <div class="legend-desc">${attraction.tag} · ⭐${attraction.rating}</div>
            </div>
            <div class="legend-coords">${attraction.latlng[0].toFixed(3)}, ${attraction.latlng[1].toFixed(3)}</div>
        `;
        item.addEventListener('click', () => {
            showDetail(attraction.id);
        });
        item.addEventListener('mouseenter', () => {
            if (markers[attraction.id]) {
                markers[attraction.id].openTooltip();
            }
        });
        item.addEventListener('mouseleave', () => {
            if (markers[attraction.id]) {
                markers[attraction.id].closeTooltip();
            }
        });
        legendContainer.appendChild(item);
    });
}

function renderAttractionList() {
    const grid = document.getElementById('attraction-grid');
    grid.innerHTML = '';

    const filtered = getFilteredAttractions();

    filtered.forEach(attraction => {
        const card = document.createElement('div');
        card.className = 'attraction-card';
        card.innerHTML = `
            <div class="card-image" style="background-image: url('${attraction.coverImage}')">
                <span class="card-tag">${attraction.tag}</span>
                <span class="card-coords">📍 ${attraction.latlng[0].toFixed(4)}°N<br> ${attraction.latlng[1].toFixed(4)}°E</span>
                <div class="card-overlay">
                    <h3 class="card-title">${attraction.icon} ${attraction.name}</h3>
                    <div class="card-location">📍 ${attraction.location}</div>
                </div>
            </div>
            <div class="card-body">
                <p class="card-desc">${attraction.description}</p>
                <div class="card-footer">
                    <div class="card-rating">
                        <span class="stars">⭐⭐⭐⭐⭐</span>
                        <span>${attraction.rating}</span>
                    </div>
                    <button class="card-btn">查看详情 →</button>
                </div>
            </div>
        `;
        card.addEventListener('click', () => showDetail(attraction.id));
        grid.appendChild(card);
    });
}

function showDetail(id) {
    const attraction = attractions.find(a => a.id === id);
    if (!attraction) return;

    state.currentAttraction = attraction;

    const container = document.getElementById('detail-container');
    container.innerHTML = `
        <div class="detail-header" style="background-image: url('${attraction.coverImage}')">
            <div class="detail-overlay"></div>
            <button class="detail-back" id="detail-back">← 返回</button>
            <div class="detail-title-section">
                <h1 class="detail-name">${attraction.icon} ${attraction.name}</h1>
                <div class="detail-meta">
                    <div class="detail-meta-item">📍 ${attraction.location}</div>
                    <div class="detail-meta-item">⭐ ${attraction.rating} / 5.0</div>
                    <div class="detail-meta-item">🏷️ ${attraction.tag}</div>
                    <div class="detail-meta-item">🌐 ${attraction.latlng[0].toFixed(5)}°N, ${attraction.latlng[1].toFixed(5)}°E</div>
                </div>
            </div>
        </div>
        <div class="detail-content">
            <div class="detail-section">
                <h2 class="detail-section-title">🗺 景点位置</h2>
                <div class="detail-mini-map" id="detail-mini-map"></div>
            </div>
            <div class="detail-section">
                <h2 class="detail-section-title">📖 景点介绍</h2>
                <p class="detail-description">${attraction.description}</p>
            </div>
            ${attraction.cableCars ? `
            <div class="detail-section cable-cars-section">
                <h2 class="detail-section-title">🚡 索道交通指南（重点推荐）</h2>
                <div class="cable-cars-grid">
                    ${attraction.cableCars.map((cc, i) => `
                        <div class="cable-car-card">
                            <div class="cable-car-header">
                                <span class="cable-car-number">#${i + 1}</span>
                                <h3 class="cable-car-name">${cc.name}</h3>
                                <span class="cable-car-type">${cc.type}</span>
                            </div>
                            <div class="cable-car-route">
                                <span class="route-label">🛣 线路</span>
                                <div class="route-text">${cc.route}</div>
                            </div>
                            <div class="cable-car-info">
                                <div class="cc-info-item">
                                    <span class="cc-info-label">💰 单程票价</span>
                                    <span class="cc-info-value price-highlight">${cc.priceOneWay}</span>
                                </div>
                                ${cc.priceRound !== '暂无' ? `
                                <div class="cc-info-item">
                                    <span class="cc-info-label">🎫 往返票价</span>
                                    <span class="cc-info-value price-round">${cc.priceRound}</span>
                                </div>
                                ` : `
                                <div class="cc-info-item">
                                    <span class="cc-info-label">🎫 往返票价</span>
                                    <span class="cc-info-value">单程运营</span>
                                </div>
                                `}
                                <div class="cc-info-item">
                                    <span class="cc-info-label">⏱ 运行时间</span>
                                    <span class="cc-info-value">${cc.duration}</span>
                                </div>
                                <div class="cc-info-item">
                                    <span class="cc-info-label">🕒 运营时段</span>
                                    <span class="cc-info-value">${cc.openingHours}</span>
                                </div>
                            </div>
                            <div class="cable-car-specs">
                                <span class="specs-label">📋 技术规格</span>
                                <div class="specs-text">${cc.specs}</div>
                            </div>
                            <div class="cable-car-highlights">
                                <span class="highlights-label">✨ 景观亮点</span>
                                <ul class="highlights-list">
                                    ${cc.highlights.map(h => `<li>${h}</li>`).join('')}
                                </ul>
                            </div>
                            <div class="cable-car-tips">
                                <span class="tips-label">💡 游玩贴士</span>
                                <div class="tips-text">${cc.tips}</div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
            ` : ''}
            <div class="detail-section">
                <h2 class="detail-section-title">ℹ️ 实用信息</h2>
                <div class="info-grid">
                    <div class="info-card">
                        <div class="info-label">🕒 开放时间</div>
                        <div class="info-value">${attraction.openingHours}</div>
                    </div>
                    <div class="info-card">
                        <div class="info-label">🎫 门票价格</div>
                        <div class="info-value">${attraction.ticketPrice}</div>
                    </div>
                    <div class="info-card">
                        <div class="info-label">📅 最佳时节</div>
                        <div class="info-value">${attraction.bestTime}</div>
                    </div>
                    <div class="info-card">
                        <div class="info-label">⭐ 游客评分</div>
                        <div class="info-value">${attraction.rating} 分</div>
                    </div>
                    <div class="info-card">
                        <div class="info-label">🌐 纬度</div>
                        <div class="info-value">${attraction.latlng[0].toFixed(6)}°N</div>
                    </div>
                    <div class="info-card">
                        <div class="info-label">🌐 经度</div>
                        <div class="info-value">${attraction.latlng[1].toFixed(6)}°E</div>
                    </div>
                </div>
            </div>
            <div class="detail-section">
                <h2 class="detail-section-title">📸 游客打卡照片</h2>
                <div class="photos-grid">
                    ${attraction.photos.map((photo, index) => `
                        <div class="photo-item" data-index="${index}">
                            <img src="${photo.url}" alt="${photo.caption}" loading="lazy">
                            <div class="photo-info">
                                <div class="photo-caption">${photo.caption}</div>
                                <div class="photo-author">📷 ${photo.author}</div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
    `;

    switchView('detail');

    document.getElementById('detail-back').addEventListener('click', () => {
        switchView(state.currentView === 'list' ? 'list' : 'map');
        setTimeout(() => {
            if (state.currentView === 'map') {
                map.invalidateSize();
                map.flyTo(attraction.latlng, 14, { duration: 1.5 });
                if (markers[attraction.id]) {
                    markers[attraction.id].openTooltip();
                    setTimeout(() => markers[attraction.id].closeTooltip(), 3000);
                }
            }
        }, 100);
    });

    document.querySelectorAll('.photo-item').forEach(item => {
        item.addEventListener('click', () => {
            const index = parseInt(item.dataset.index);
            openPhotoModal(attraction.photos[index]);
        });
    });

    setTimeout(() => {
        const miniMap = L.map('detail-mini-map').setView(attraction.latlng, attraction.cableCars ? 13 : 15);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap',
            maxZoom: 19
        }).addTo(miniMap);

        const miniIcon = L.divIcon({
            className: 'custom-marker',
            html: `
                <div class="custom-marker-inner">
                    <div class="custom-marker-pin">
                        <div class="custom-marker-icon"><span>${attraction.icon}</span></div>
                    </div>
                </div>
            `,
            iconSize: [40, 56],
            iconAnchor: [20, 56]
        });
        L.marker(attraction.latlng, { icon: miniIcon }).addTo(miniMap);

        L.circle(attraction.latlng, {
            color: '#667eea',
            fillColor: '#667eea',
            fillOpacity: 0.15,
            radius: 300
        }).addTo(miniMap);

        if (attraction.cableCars) {
            const cableColors = ['#ff6b6b', '#ffa94d'];
            attraction.cableCars.forEach((cc, i) => {
                const routeCoords = [cc.startCoords, cc.endCoords];
                const line = L.polyline(routeCoords, {
                    color: cableColors[i % cableColors.length],
                    weight: 5,
                    opacity: 0.85,
                    dashArray: '12, 8'
                }).addTo(miniMap);
                line.bindTooltip(`🚡 ${cc.name}`, { permanent: false });

                const startIcon = L.divIcon({
                    className: 'cable-station-marker',
                    html: `<div class="cable-station-icon" style="background:${cableColors[i % cableColors.length]}">⬆</div>`,
                    iconSize: [28, 28],
                    iconAnchor: [14, 14]
                });
                L.marker(cc.startCoords, { icon: startIcon }).addTo(miniMap)
                    .bindTooltip(`🚡 ${cc.name} 起点`, { direction: 'top' });

                const endIcon = L.divIcon({
                    className: 'cable-station-marker',
                    html: `<div class="cable-station-icon" style="background:${cableColors[i % cableColors.length]}">⬇</div>`,
                    iconSize: [28, 28],
                    iconAnchor: [14, 14]
                });
                L.marker(cc.endCoords, { icon: endIcon }).addTo(miniMap)
                    .bindTooltip(`🚡 ${cc.name} 终点`, { direction: 'bottom' });
            });

            const allBounds = [];
            allBounds.push(attraction.latlng);
            attraction.cableCars.forEach(cc => {
                allBounds.push(cc.startCoords);
                allBounds.push(cc.endCoords);
            });
            miniMap.fitBounds(allBounds, { padding: [60, 60] });
        }
    }, 100);

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openPhotoModal(photo) {
    const modal = document.getElementById('photo-modal');
    const modalImg = document.getElementById('modal-img');
    const modalCaption = document.getElementById('modal-caption');

    modalImg.src = photo.url;
    modalCaption.innerHTML = `<strong>${photo.caption}</strong> <span style="opacity: 0.7;">— 📷 ${photo.author}</span>`;
    modal.classList.add('active');
}

function closePhotoModal() {
    document.getElementById('photo-modal').classList.remove('active');
}

function switchView(view) {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.getElementById(`${view}-view`).classList.add('active');

    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    if (view === 'map') {
        document.getElementById('btn-map').classList.add('active');
        setTimeout(() => map.invalidateSize(), 100);
    } else if (view === 'list') {
        document.getElementById('btn-list').classList.add('active');
    }
}

function bindEvents() {
    document.getElementById('btn-map').addEventListener('click', () => {
        state.currentView = 'map';
        switchView('map');
    });

    document.getElementById('btn-list').addEventListener('click', () => {
        state.currentView = 'list';
        switchView('list');
    });

    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            renderLegend();
            renderAttractionList();
            updateCounts();

            Object.values(markers).forEach(m => map.removeLayer(m));
            markers = {};

            getFilteredAttractions().forEach(attraction => {
                const customIcon = L.divIcon({
                    className: 'custom-marker',
                    html: `
                        <div class="custom-marker-inner">
                            <div class="custom-marker-pin">
                                <div class="custom-marker-icon"><span>${attraction.icon}</span></div>
                            </div>
                        </div>
                    `,
                    iconSize: [40, 56],
                    iconAnchor: [20, 56]
                });

                const marker = L.marker(attraction.latlng, { icon: customIcon }).addTo(map);
                marker.bindTooltip(attraction.name, {
                    permanent: false,
                    direction: 'top',
                    offset: [0, -50]
                });
                marker.on('click', () => showDetail(attraction.id));
                markers[attraction.id] = marker;
            });
        });
    });

    document.getElementById('modal-close').addEventListener('click', closePhotoModal);

    document.getElementById('photo-modal').addEventListener('click', (e) => {
        if (e.target.id === 'photo-modal') {
            closePhotoModal();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closePhotoModal();
        }
    });

    document.getElementById('btn-share').addEventListener('click', openShareModal);

    document.querySelectorAll('.share-close-btn, .share-modal').forEach(el => {
        el.addEventListener('click', (e) => {
            if (e.target === el || el.classList.contains('share-close-btn')) {
                closeShareModal();
            }
        });
    });

    document.querySelector('.copy-method').addEventListener('click', () => {
        copyShareLink();
    });

    document.querySelector('.wechat-know-btn').addEventListener('click', () => {
        hideWechatShareTip();
    });
}

function openShareModal() {
    const modal = document.getElementById('share-modal');
    const wechatTip = document.getElementById('wechat-only-tip');
    wechatTip.style.display = window._isWeChat ? 'block' : 'none';
    modal.style.display = 'flex';
    modal.classList.add('active');
}

function closeShareModal() {
    document.getElementById('share-modal').style.display = 'none';
    document.getElementById('share-modal').classList.remove('active');
}

function copyShareLink() {
    const url = window.location.href;
    const text = '🌸 昆明旅游攻略 - 21个热门景点真实地图+详细攻略！包含门票价格、索道信息、打卡照片，转发收藏起来吧~ ' + url;
    
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
            showToast('✅ 攻略链接已复制！直接粘贴发给好友吧~');
        }).catch(() => fallbackCopy(text));
    } else {
        fallbackCopy(text);
    }
    closeShareModal();
}

function fallbackCopy(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    try {
        document.execCommand('copy');
        showToast('✅ 攻略链接已复制！直接粘贴发给好友吧~');
    } catch (e) {
        showToast('📌 请手动复制浏览器地址栏链接分享哦~');
    }
    document.body.removeChild(textarea);
}

function showToast(message) {
    let toast = document.getElementById('global-toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'global-toast';
        toast.className = 'global-toast';
        document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2500);
}

function showWechatShareTip() {
    document.getElementById('wechat-share-tip').style.display = 'flex';
}

function hideWechatShareTip() {
    document.getElementById('wechat-share-tip').style.display = 'none';
}

function hideLoadingScreen() {
    const loading = document.getElementById('loading-screen');
    if (loading) {
        loading.style.opacity = '0';
        setTimeout(() => {
            loading.style.display = 'none';
        }, 600);
    }
}

window.addEventListener('load', () => {
    setTimeout(hideLoadingScreen, 800);
});

if (window._isWeChat) {
    setTimeout(showWechatShareTip, 3000);
}

document.addEventListener('DOMContentLoaded', init);
