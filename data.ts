import { DaySchedule, Category } from './types';

export const itineraryData: DaySchedule[] = [
  {
    day: 1,
    date: '12/19',
    weekday: '週四',
    weather: { temp: '6°C', condition: 'Cloudy', rainProb: '20%' },
    items: [
      {
        id: '1-1',
        time: '16:50',
        title: '去程航班 IT 606',
        location: '桃園機場 T1 (14:30集合)',
        category: Category.TRANSPORT,
        description: '虎航 IT 606。16:50 起飛 -> 20:00 抵達金海機場 (PUS)。',
        tags: ['航班', 'TPE-PUS'],
        coordinates: { x: -10, y: -10 },
        flight: {
          type: 'DEPARTURE',
          number: 'IT 606',
          fromCode: 'TPE',
          fromCity: 'Taipei',
          toCode: 'PUS',
          toCity: 'Busan',
          terminal: 'T1',
          dateDisplay: '12/19 (四)',
          arrivalTime: '20:00'
        }
      },
      {
        id: '1-2',
        time: '20:00',
        title: '抵達釜山',
        location: '金海國際機場',
        category: Category.TRANSPORT,
        description: '辦理入境，搭乘 Uber 前往飯店',
        notes: '預計 20:00 抵達',
        tags: ['Uber'],
        coordinates: { x: 15, y: 20 }
      },
      {
        id: '1-3',
        time: '21:00',
        title: 'Two H Hotel',
        location: '7-1 Jobang-ro 38beon-gil',
        category: Category.HOTEL,
        description: '辦理 Check-in 手續',
        bookingCode: 'Check-in',
        coordinates: { x: 45, y: 60 }
      },
      {
        id: '1-4',
        time: '22:00',
        title: '水營本家 (Sulyamyeok)',
        location: '釜山西面',
        category: Category.FOOD,
        description: '人氣燒烤店！招牌是「水芹菜五花肉捲」，清爽解膩。',
        notes: '雖然在湯飯街附近，但這家是吃烤肉的喔！',
        isMustEat: true,
        tags: ['必吃', '烤肉', '宵夜'],
        openingHours: '16:00 - 01:00',
        coordinates: { x: 45, y: 40 }
      }
    ]
  },
  {
    day: 2,
    date: '12/20',
    weekday: '週五',
    weather: { temp: '8°C', condition: 'Sunny', rainProb: '0%' },
    items: [
      {
        id: '2-1',
        time: '10:00',
        title: 'Longdrivers',
        location: '田浦咖啡街',
        category: Category.FOOD,
        description: '氛圍感十足的早午餐咖啡廳，享受悠閒時光',
        notes: '西面站/田浦站附近',
        tags: ['早午餐', '咖啡', '網美店'],
        openingHours: '09:00 - 17:00',
        coordinates: { x: 46, y: 42 }
      },
      {
        id: '2-2',
        time: '12:00',
        title: 'The Ollim Lifting',
        location: '海雲台 Marine City',
        category: Category.OTHER,
        description: '醫美行程，地鐵冬柏站3號出口',
        notes: 'B棟6樓。年底前，以現金結帳免收 10% 稅額再享額外 3% 折扣 (可以台幣轉帳)。',
        tags: ['預約', '美容', '現金優惠'],
        openingHours: '10:00 - 19:00',
        coordinates: { x: 72, y: 48 }
      },
      {
        id: '2-3',
        time: '15:00',
        title: 'Taiga Tenpura 炸天婦羅',
        location: '海雲台',
        category: Category.FOOD,
        description: '海雲台站附近知名天婦羅丼飯',
        isMustEat: true,
        notes: 'App先抽號碼牌',
        tags: ['排隊名店'],
        openingHours: '11:30 - 20:30',
        coordinates: { x: 75, y: 45 }
      },
      {
        id: '2-4',
        time: '20:00',
        title: '大創 Marine City店',
        location: '海雲台',
        category: Category.SHOPPING,
        description: '冬柏站步行12分鐘',
        tags: ['必買', '生活雜貨'],
        openingHours: '10:00 - 22:00',
        coordinates: { x: 72, y: 49 }
      },
      {
        id: '2-5',
        time: '22:00',
        title: '海雲台市場',
        location: '海雲台',
        category: Category.FOOD,
        description: '在地傳統市場，體驗深夜小吃',
        isMustEat: true,
        openingHours: '09:00 - 23:00',
        coordinates: { x: 76, y: 46 }
      }
    ]
  },
  {
    day: 3,
    date: '12/21',
    weekday: '週六',
    weather: { temp: '7°C', condition: 'Sunny', rainProb: '10%' },
    items: [
      {
        id: '3-1',
        time: '10:00',
        title: '影島海女村',
        location: '影島區',
        category: Category.FOOD,
        description: '品嚐新鮮海產，感受海女文化',
        notes: '只收現金',
        isMustEat: true,
        tags: ['現金only'],
        openingHours: '09:00 - 18:00',
        coordinates: { x: 50, y: 85 }
      },
      {
        id: '3-2',
        time: '13:00',
        title: '白淺灘文化村',
        location: '影島區',
        category: Category.SIGHTSEEING,
        description: '釜山的聖托里尼，絕美海景步道',
        tags: ['拍照熱點'],
        coordinates: { x: 48, y: 82 }
      },
      {
        id: '3-3',
        time: '15:00',
        title: 'Footbath Cafe View',
        location: '影島區',
        category: Category.OTHER,
        description: '足浴咖啡廳，放鬆雙腳',
        notes: '15,000韓元/人，含飲料按摩。只收現金。',
        tags: ['現金only', '放鬆'],
        openingHours: '10:00 - 20:00',
        coordinates: { x: 49, y: 80 }
      },
      {
        id: '3-4',
        time: '17:00',
        title: '富平罐頭市場',
        location: '中區',
        category: Category.FOOD,
        description: '必吃：招牌紅豆奶油艾草年糕',
        isMustEat: true,
        tags: ['夜市'],
        openingHours: '19:30 - 23:30',
        coordinates: { x: 45, y: 72 }
      },
      {
        id: '3-5',
        time: '19:00',
        title: '樂天市場 & 釜山Traders',
        location: '釜山鎮區',
        category: Category.SHOPPING,
        description: '韓版好市多 (Traders) 採購',
        isMustBuy: true,
        tags: ['伴手禮'],
        openingHours: '10:00 - 23:00',
        coordinates: { x: 46, y: 35 }
      }
    ]
  },
  {
    day: 4,
    date: '12/22',
    weekday: '週日',
    weather: { temp: '5°C', condition: 'Windy', rainProb: '30%' },
    items: [
      {
        id: '4-1',
        time: '09:00',
        title: '元祖鮑魚粥',
        location: '海雲台',
        category: Category.FOOD,
        description: '早餐必吃暖胃粥品',
        isMustEat: true,
        openingHours: '06:30 - 20:00',
        coordinates: { x: 77, y: 44 }
      },
      {
        id: '4-2',
        time: '10:00',
        title: '海岸列車 (尾浦站)',
        location: '海雲台 尾浦',
        category: Category.SIGHTSEEING,
        description: '搭乘可愛復古列車前往清沙浦',
        tags: ['需預約'],
        notes: '備案: 膠囊列車',
        openingHours: '09:30 - 19:00',
        coordinates: { x: 80, y: 45 }
      },
      {
        id: '4-3',
        time: '11:00',
        title: 'Diart Coffee',
        location: '清沙浦',
        category: Category.FOOD,
        description: '招牌 Kaymak (土耳其奶油)',
        isMustEat: true,
        tags: ['網美店'],
        openingHours: '10:30 - 21:00',
        coordinates: { x: 82, y: 42 }
      },
      {
        id: '4-4',
        time: '13:00',
        title: 'Skyline Luge',
        location: '機張郡',
        category: Category.SIGHTSEEING,
        description: '斜坡滑車，釜山 Pass 可免費玩兩次',
        tags: ['Busan Pass'],
        notes: '結束後搭Uber (約10分)',
        openingHours: '10:00 - 18:00',
        coordinates: { x: 85, y: 20 }
      },
      {
        id: '4-5',
        time: '16:30',
        title: '新世界百貨 & 聖誕村',
        location: 'Centum City',
        category: Category.SHOPPING,
        description: '電影殿堂附近，感受聖誕氛圍 (2/22-12/25)',
        tags: ['聖誕限定'],
        openingHours: '10:30 - 20:00',
        coordinates: { x: 68, y: 40 }
      },
      {
        id: '4-6',
        time: '19:00',
        title: 'Spa Land',
        location: 'Centum City',
        category: Category.OTHER,
        description: '五星級高級汗蒸幕，消除疲勞',
        tags: ['必去體驗'],
        openingHours: '06:00 - 23:00',
        coordinates: { x: 68, y: 41 }
      }
    ]
  },
  {
    day: 5,
    date: '12/23',
    weekday: '週一',
    weather: { temp: '9°C', condition: 'Sunny', rainProb: '0%' },
    items: [
      {
        id: '5-5',
        time: '20:50',
        title: '回程航班 IT 607',
        location: '金海機場 -> 桃園機場',
        category: Category.TRANSPORT,
        description: '虎航 IT 607。20:50 起飛 -> 22:30 抵達 TPE。',
        tags: ['航班', 'PUS-TPE'],
        coordinates: { x: 15, y: 20 },
        flight: {
          type: 'ARRIVAL',
          number: 'IT 607',
          fromCode: 'PUS',
          fromCity: 'Busan',
          toCode: 'TPE',
          toCity: 'Taipei',
          terminal: 'I',
          dateDisplay: '12/23 (一)',
          arrivalTime: '22:30'
        }
      },
      {
        id: '5-1',
        time: '10:30',
        title: '釜山站',
        location: '釜山站',
        category: Category.TRANSPORT,
        description: '寄放行李，輕裝行動',
        tags: ['行李'],
        coordinates: { x: 45, y: 60 }
      },
      {
        id: '5-2',
        time: '11:00',
        title: '扎嘎其市場',
        location: '中區',
        category: Category.FOOD,
        description: '釜山最大海鮮市場',
        openingHours: '05:00 - 22:00',
        coordinates: { x: 45, y: 75 }
      },
      {
        id: '5-3',
        time: '13:00',
        title: '甘川洞文化村',
        location: '沙下區',
        category: Category.SIGHTSEEING,
        description: '小王子與彩繪村莊',
        tags: ['必拍'],
        coordinates: { x: 35, y: 70 }
      },
      {
        id: '5-4',
        time: '15:00',
        title: '松島纜車',
        location: '松島',
        category: Category.SIGHTSEEING,
        description: '海上纜車體驗',
        notes: '從甘川洞搭Uber約10分鐘 (₩6,900)',
        openingHours: '09:00 - 21:00',
        coordinates: { x: 40, y: 80 }
      },
      {
        id: '5-6',
        time: '17:00',
        title: '釜山站 (領取行李)',
        location: '釜山站',
        category: Category.TRANSPORT,
        description: '領取寄放的行李，準備前往機場',
        tags: ['行李'],
        coordinates: { x: 45, y: 60 }
      },
      {
        id: '5-7',
        time: '18:30',
        title: '金海國際機場',
        location: '金海機場',
        category: Category.TRANSPORT,
        description: '抵達機場，辦理登機手續',
        notes: '請預留充足時間退稅',
        tags: ['登機', '退稅'],
        coordinates: { x: 15, y: 20 }
      }
    ]
  }
];