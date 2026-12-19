import type { Question } from "@/lib/questions";

export const SCENARIO_QUESTIONS: Question[] = 
[
  {
    "id": "scn-01",
    "topic": "路口",
    "source": "《道路使用者守則》第五章",
    "prompt": "圖中標誌設於路口。即使大路上沒有車輛，你也必須：",
    "options": [
      "慢駛通過",
      "在停車線前完全停車",
      "只需讓路，不必停車"
    ],
    "answer": 1,
    "explanation": "「停車」標誌表示即使大路上並無其他車輛，也必須在停車線前停車。",
    "image": "/signs/reg-002.png",
    "imageAlt": "停車及讓路標誌"
  },
  {
    "id": "scn-02",
    "topic": "路口",
    "source": "《道路使用者守則》第五章",
    "prompt": "圖中標誌表示你必須：",
    "options": [
      "大路車輛必須讓你先行",
      "加速駛入大路",
      "讓路給大路上的車輛，如有需要便停車"
    ],
    "answer": 2,
    "explanation": "「讓路」標誌表示必須讓路給大路上的車輛。如有需要，停車等候。",
    "image": "/signs/reg-001.png",
    "imageAlt": "讓路標誌"
  },
  {
    "id": "scn-03",
    "topic": "限制標誌",
    "source": "《道路使用者守則》第八章",
    "prompt": "見到圖中標誌，所有車輛：",
    "options": [
      "不准駛入",
      "只准向前駛",
      "可以駛入，但須慢駛"
    ],
    "answer": 0,
    "explanation": "這個標誌表示所有車輛不准駛入。",
    "image": "/signs/reg-009.png",
    "imageAlt": "所有車輛不准駛入"
  },
  {
    "id": "scn-04",
    "topic": "限制標誌",
    "source": "《道路使用者守則》第八章",
    "prompt": "見到圖中標誌，你應該：",
    "options": [
      "可以隨意轉線",
      "保持在同一行車線，不准換線",
      "必須立即轉入右線"
    ],
    "answer": 1,
    "explanation": "這個標誌表示不准換線。",
    "image": "/signs/reg-013.png",
    "imageAlt": "不准換線"
  },
  {
    "id": "scn-05",
    "topic": "轉向",
    "source": "《道路使用者守則》第八章",
    "prompt": "見到圖中標誌，你：",
    "options": [
      "可以在安全時掉頭",
      "只准掉頭，不准轉右",
      "不准掉頭"
    ],
    "answer": 2,
    "explanation": "這個標誌表示不准掉頭。",
    "image": "/signs/reg-041.png",
    "imageAlt": "不准掉頭"
  },
  {
    "id": "scn-06",
    "topic": "超車",
    "source": "《道路使用者守則》第五章",
    "prompt": "由圖中標誌起，直至禁制不再生效：",
    "options": [
      "不得超車",
      "只可超越單車",
      "只可在日間超車"
    ],
    "answer": 0,
    "explanation": "在豎設了「禁止超車」的標誌至禁制不再生效的一段路，不得超車。",
    "image": "/signs/reg-046.png",
    "imageAlt": "不准超車"
  },
  {
    "id": "scn-07",
    "topic": "速度限制",
    "source": "《道路使用者守則》第五章",
    "prompt": "圖中標誌所示的數字，是這段道路的：",
    "options": [
      "最低速度",
      "最高速度限制，單位為公里每小時",
      "建議速度，可以超過"
    ],
    "answer": 1,
    "explanation": "速度限制標誌以公里每小時為單位，顯示該段道路可以容許的最高速度。",
    "image": "/signs/reg-052.png",
    "imageAlt": "速度限制標誌"
  },
  {
    "id": "scn-08",
    "topic": "行人",
    "source": "《道路使用者守則》第五章",
    "prompt": "學校交通安全隊展示圖中標誌時，你必須：",
    "options": [
      "慢駛通過",
      "響號示意學童停下",
      "在標誌前停車"
    ],
    "answer": 2,
    "explanation": "學校交通安全隊使用的停車標誌表示車輛須於標誌前停車。",
    "image": "/signs/reg-012.png",
    "imageAlt": "學校交通安全隊停車標誌"
  },
  {
    "id": "scn-09",
    "topic": "行人",
    "source": "《道路使用者守則》第五章",
    "prompt": "駛入設有圖中標誌的區域後：",
    "options": [
      "須讓路給行車道上的行人",
      "行人必須讓車輛先行",
      "只准巴士駛入"
    ],
    "answer": 0,
    "explanation": "在行人優先使用區內，須讓路給行車道上的行人。",
    "image": "/signs/reg-031.png",
    "imageAlt": "行人優先使用區"
  },
  {
    "id": "scn-10",
    "topic": "行人過路處",
    "source": "《道路使用者守則》第五章",
    "prompt": "圖中道路標記是斑馬線及之字線控制區。有人踏足斑馬線時，你必須：",
    "options": [
      "響號後繼續行駛",
      "停車讓行人橫過",
      "加速在行人踏上之前駛過"
    ],
    "answer": 1,
    "explanation": "如有人踏足斑馬線，必須停車讓行人橫過。之字線控制區內亦不得超車。",
    "image": "/signs/mark-h01.png",
    "imageAlt": "斑馬線及之字線控制區"
  },
  {
    "id": "scn-11",
    "topic": "路口",
    "source": "《道路使用者守則》第五章",
    "prompt": "圖中黃色方格的出口仍有車輛阻塞。你應該：",
    "options": [
      "駛入方格等候",
      "停在方格中央",
      "不得駛入方格"
    ],
    "answer": 2,
    "explanation": "當出口的道路或行車線受阻時，切勿駛入黃色方格。",
    "image": "/signs/mark-h02.png",
    "imageAlt": "黃色方格路口"
  },
  {
    "id": "scn-12",
    "topic": "路口",
    "source": "《道路使用者守則》第五章",
    "prompt": "圖中是電車或輕鐵路軌上的黃色方格，出口尚未清空。即使你在右轉線：",
    "options": [
      "也不可駛入方格",
      "可以駛入方格等候右轉",
      "可以停在方格內"
    ],
    "answer": 0,
    "explanation": "有電車或輕鐵路軌的黃色方格，除非出口暢通無阻，否則任何行車線都不可駛入。",
    "image": "/signs/mark-h03.png",
    "imageAlt": "電車及輕鐵黃色方格"
  },
  {
    "id": "scn-13",
    "topic": "雙白線",
    "source": "《道路使用者守則》第五章",
    "prompt": "圖中雙白線靠近你的一邊是實線。你：",
    "options": [
      "可以在沒有來車時超車",
      "不得越過或跨線駕駛",
      "可以停車上落客"
    ],
    "answer": 1,
    "explanation": "雙白線靠近你的一邊如果是實線，不得越過該線或跨線駕駛。",
    "image": "/signs/mark-d01.png",
    "imageAlt": "連續雙白線"
  },
  {
    "id": "scn-14",
    "topic": "停車及泊車",
    "source": "《道路使用者守則》第五章",
    "prompt": "圖中黃色道路標記表示：",
    "options": [
      "只禁止泊車，可以上落客",
      "只在夜間禁止停車",
      "全日禁止停車"
    ],
    "answer": 2,
    "explanation": "雙黃實線表示全日禁止停車。",
    "image": "/signs/mark-f01.png",
    "imageAlt": "全日禁止停車標記"
  },
  {
    "id": "scn-15",
    "topic": "行人",
    "source": "《道路使用者守則》第五章",
    "prompt": "駛近圖中沒有安全島的電車站，而電車停下讓乘客上落。你必須：",
    "options": [
      "在黃色停車線前停下，待乘客上落後才開車",
      "慢駛繞過",
      "從電車右邊加速駛過"
    ],
    "answer": 0,
    "explanation": "電車站沒有安全島時，必須在黃色停車線前停下，讓乘客上落。",
    "image": "/signs/mark-h09.png",
    "imageAlt": "電車站道路標記"
  },
  {
    "id": "scn-16",
    "topic": "交通燈",
    "source": "《道路使用者守則》第八章",
    "prompt": "圖中交通燈亮着。你必須：",
    "options": [
      "加速通過",
      "在停車線前停車",
      "慢駛，只要路口沒有行人"
    ],
    "answer": 1,
    "explanation": "紅色燈號亮着時，必須在停車線前停車。",
    "image": "/signs/sig-001.png",
    "imageAlt": "紅色交通燈"
  },
  {
    "id": "scn-17",
    "topic": "交通燈",
    "source": "《道路使用者守則》第八章",
    "prompt": "你正駛近交通燈，燈號如圖所示。除非突然停車可能引致意外，否則你應該：",
    "options": [
      "加速在燈號轉紅前通過",
      "維持原速",
      "停車"
    ],
    "answer": 2,
    "explanation": "黃色燈號亮着時必須停車，除非車輛十分接近，以致突然停車可能引致意外。",
    "image": "/signs/sig-008.png",
    "imageAlt": "黃色交通燈"
  },
  {
    "id": "scn-18",
    "topic": "交通燈",
    "source": "《道路使用者守則》第八章",
    "prompt": "你已停在停車線前，燈號如圖所示。你應該：",
    "options": [
      "保持不動，準備在綠燈亮起時開車",
      "立即開車",
      "倒車離開"
    ],
    "answer": 0,
    "explanation": "紅燈與黃燈同時亮着時，必須繼續留在停車線前，但可準備開車。",
    "image": "/signs/sig-002.png",
    "imageAlt": "紅燈與黃燈同時亮着"
  },
  {
    "id": "scn-19",
    "topic": "行人過路處",
    "source": "《道路使用者守則》第八章",
    "prompt": "圖中行人燈號正在閃動。已經開始橫過的行人：",
    "options": [
      "必須立即退回路邊",
      "可以繼續完成橫過，駕駛人須讓他們完成",
      "駕駛人可以不必理會"
    ],
    "answer": 1,
    "explanation": "綠色人像閃動時，已在過路處上的行人應繼續完成橫過。駕駛人須讓路給仍在橫過的行人。尚未開始橫過的行人不應踏出。",
    "image": "/signs/sig-025.png",
    "imageAlt": "閃動的綠色人像"
  },
  {
    "id": "scn-20",
    "topic": "行人過路處",
    "source": "《道路使用者守則》第八章",
    "prompt": "圖中行人燈號亮着。行人應該：",
    "options": [
      "立即橫過",
      "跑過馬路",
      "切勿橫過"
    ],
    "answer": 2,
    "explanation": "紅色人像亮着時，行人切勿橫過。",
    "image": "/signs/sig-023.png",
    "imageAlt": "紅色人像燈號"
  },
  {
    "id": "scn-21",
    "topic": "交通燈",
    "source": "《道路使用者守則》第八章",
    "prompt": "圖中兩盞紅燈正在交替閃動。你必須：",
    "options": [
      "停車，直至兩盞紅燈都停止閃動",
      "慢駛通過",
      "只須讓緊急車輛"
    ],
    "answer": 0,
    "explanation": "紅色燈號交替閃動時，所有駛近的車輛必須停下，直至兩盞紅燈均停止閃動。",
    "image": "/signs/sig-011.png",
    "imageAlt": "交替閃動的紅色警告燈"
  },
  {
    "id": "scn-22",
    "topic": "行車線信號",
    "source": "《道路使用者守則》第八章",
    "prompt": "你所在行車線上方出現圖中信號。你應該：",
    "options": [
      "繼續前進，因為紅燈只管制行人",
      "切勿在此信號後繼續沿此線前進",
      "加速駛過"
    ],
    "answer": 1,
    "explanation": "紅色交叉表示切勿在此信號後繼續沿此線前進。",
    "image": "/signs/sig-012.png",
    "imageAlt": "紅色交叉行車線信號"
  },
  {
    "id": "scn-23",
    "topic": "臨時標誌",
    "source": "《道路使用者守則》第五章",
    "prompt": "道路工程人員展示圖中標誌。你：",
    "options": [
      "可以慢駛通過",
      "響號後可以駛過",
      "切勿駛越這標誌"
    ],
    "answer": 2,
    "explanation": "看到「停」字標誌時，切勿駛越這標誌。",
    "image": "/signs/tmp-015.png",
    "imageAlt": "臨時停字標誌"
  },
  {
    "id": "scn-24",
    "topic": "臨時標誌",
    "source": "《道路使用者守則》第五章",
    "prompt": "道路工程人員展示圖中標誌，而前路暢通無阻。你可以：",
    "options": [
      "向前駛",
      "仍然必須停車等候",
      "必須倒車"
    ],
    "answer": 0,
    "explanation": "看到「去」字標誌時，如前路暢通無阻，方可前駛。",
    "image": "/signs/tmp-016.png",
    "imageAlt": "臨時去字標誌"
  },
  {
    "id": "scn-25",
    "topic": "交通標誌",
    "source": "2023年9月補充頁",
    "prompt": "圖中標誌表示前面是：",
    "options": [
      "自動收費亭，必須停車取票",
      "不停車繳費系統收費區",
      "隧道區終止"
    ],
    "answer": 1,
    "explanation": "這個標誌表示不停車繳費系統，圖上可見收費區及 HKeToll 易通行。",
    "image": "/signs/hketoll.png",
    "imageAlt": "不停車繳費系統標誌"
  },
  {
    "id": "scn-26",
    "topic": "隧道及危險品",
    "source": "2023年9月補充頁",
    "prompt": "圖中字牌連同危險品禁止標誌使用。沒有許可時，載有下列哪類危險品的車輛不得駛入隧道？",
    "options": [
      "第1、2或5類",
      "只有第5類",
      "第1、2、3或3A類"
    ],
    "answer": 2,
    "explanation": "更新後，未經許可不得駛入隧道的危險品類別為第1、2、3或3A類。",
    "image": "/signs/dangerous-goods-new.png",
    "imageAlt": "更新後的危險品類別字牌"
  },
  {
    "id": "scn-27",
    "topic": "停車距離",
    "source": "《道路使用者守則》第五章",
    "prompt": "根據圖中停車距離表，在乾爽路面及良好情況下，每小時80公里的最短停車距離約為：",
    "options": [
      "60米",
      "40米",
      "35米"
    ],
    "answer": 0,
    "explanation": "圖中顯示每小時80公里時，思考距離20米加剎車距離40米，停車距離為60米。",
    "image": "/signs/chart-stopping-distance.png",
    "imageAlt": "停車距離表"
  },
  {
    "id": "scn-28",
    "topic": "停車距離",
    "source": "《道路使用者守則》第五章",
    "prompt": "看圖中停車距離表最底一行的註明。路面濕滑時：",
    "options": [
      "思考距離會減半",
      "剎車距離要作兩倍計算",
      "停車距離維持不變"
    ],
    "answer": 1,
    "explanation": "圖表註明：如果路面濕滑，剎車距離要作兩倍計算。",
    "image": "/signs/chart-stopping-distance.png",
    "imageAlt": "停車距離表"
  },
  {
    "id": "scn-29",
    "topic": "里程標誌",
    "source": "《道路使用者守則》第十章",
    "prompt": "圖中一般幹線里程標誌上的「20.0」表示：",
    "options": [
      "速度限制",
      "出口編號",
      "里程距離"
    ],
    "answer": 2,
    "explanation": "里程標誌顯示幹線編號、行駛方向和里程距離。圖中20.0是里程距離。",
    "image": "/signs/chart-chainage.png",
    "imageAlt": "里程標誌例子"
  },
  {
    "id": "scn-30",
    "topic": "里程標誌",
    "source": "《道路使用者守則》第十章",
    "prompt": "圖中一般幹線標誌上的「S」表示：",
    "options": [
      "南行",
      "北行",
      "停車"
    ],
    "answer": 0,
    "explanation": "一般幹線以N、S、E、W表示北、南、東、西。圖中S表示南行。",
    "image": "/signs/chart-chainage.png",
    "imageAlt": "里程標誌例子"
  },
  {
    "id": "scn-31",
    "topic": "道路標記",
    "source": "《道路使用者守則》第八章",
    "prompt": "你的行車線上有圖中箭嘴。你在這條行車線：",
    "options": [
      "必須轉左",
      "只許向前駛",
      "可以轉左或轉右"
    ],
    "answer": 1,
    "explanation": "這個道路標記表示在此行車線只許向前駛。",
    "image": "/signs/mark-g01.png",
    "imageAlt": "只許向前駛的行車線箭嘴"
  },
  {
    "id": "scn-32",
    "topic": "快速公路",
    "source": "《道路使用者守則》第五章",
    "prompt": "你是學習駕駛人，見到圖中標誌。除非已獲運輸署署長書面批准，否則：",
    "options": [
      "可以由導師陪同駛入",
      "只可在最左線駛入",
      "不可駛越此標誌進入快速公路"
    ],
    "answer": 2,
    "explanation": "學習駕駛人不可駛入快速公路。圖中標誌表示快速公路的開始及其連續路段。",
    "image": "/signs/reg-080.png",
    "imageAlt": "快速公路起點標誌"
  },
  {
    "id": "scn-33",
    "topic": "隧道",
    "source": "《道路使用者守則》第五章",
    "prompt": "駛過圖中標誌後，你進入隧道區。在隧道內：",
    "options": [
      "不得使用高燈，也不得掉頭或倒車",
      "可以使用高燈，但不可響號",
      "可以在緊急時以外掉頭"
    ],
    "answer": 0,
    "explanation": "隧道區起點之後須遵守隧道規則，包括切勿使用高燈、切勿掉頭及切勿倒車。",
    "image": "/signs/reg-070.png",
    "imageAlt": "隧道區起點"
  },
  {
    "id": "scn-34",
    "topic": "道路標記",
    "source": "《道路使用者守則》第八章",
    "prompt": "圖中路面字樣表示：",
    "options": [
      "只准巴士停留",
      "請勿停留或停泊",
      "可以短暫停候"
    ],
    "answer": 1,
    "explanation": "這個道路標記表示請勿停留或停泊。",
    "image": "/signs/mark-c03.png",
    "imageAlt": "請勿停留或停泊"
  },
  {
    "id": "scn-35",
    "topic": "交通標誌",
    "source": "《道路使用者守則》第八章",
    "prompt": "圖中標誌設於行車線上方或路旁。只有哪類車輛可以使用這條行車線？",
    "options": [
      "所有已繳費的車輛",
      "只限巴士",
      "備有有效標籤的自動繳費車輛"
    ],
    "answer": 2,
    "explanation": "這個標誌表示行車線供自動繳費車輛行駛。",
    "image": "/signs/reg-104.png",
    "imageAlt": "自動繳費車輛行車線"
  },
  {
    "id": "scn-36",
    "topic": "停車及泊車",
    "source": "《道路使用者守則》第八章",
    "prompt": "見到圖中標誌：",
    "options": [
      "不准泊車",
      "可以泊車，但不可以停車",
      "只禁止貨車泊車"
    ],
    "answer": 0,
    "explanation": "這個標誌表示不准泊車。",
    "image": "/signs/reg-008.png",
    "imageAlt": "不准泊車"
  },
  {
    "id": "scn-37",
    "topic": "停車及泊車",
    "source": "《道路使用者守則》第八章",
    "prompt": "見到圖中標誌：",
    "options": [
      "可以停車上落客，但不可泊車",
      "不准停車",
      "只在夜間不准停車"
    ],
    "answer": 1,
    "explanation": "這個標誌表示不准停車。",
    "image": "/signs/reg-007.png",
    "imageAlt": "不准停車"
  },
  {
    "id": "scn-38",
    "topic": "路口",
    "source": "《道路使用者守則》第八章",
    "prompt": "圖中道路標記前方是停車線。見到停車標誌時，你必須：",
    "options": [
      "駛過這條線後才減速",
      "只須在線前讓路，不必停定",
      "在這條線前停車"
    ],
    "answer": 2,
    "explanation": "在停車優先通行路口前，須在停車線及標記前停車。",
    "image": "/signs/mark-e02.png",
    "imageAlt": "停車線及標記"
  },
  {
    "id": "scn-39",
    "topic": "警告標誌",
    "source": "《道路使用者守則》第八章",
    "prompt": "見到圖中標誌，你應該：",
    "options": [
      "準備前面有交通燈號，並按燈號停駛",
      "表示交通燈已經取消",
      "可以不理會前面燈號"
    ],
    "answer": 0,
    "explanation": "這個警告標誌表示前面有交通燈號。",
    "image": "/signs/warn-014.png",
    "imageAlt": "前面有交通燈號"
  },
  {
    "id": "scn-40",
    "topic": "行人過路處",
    "source": "《道路使用者守則》第八章",
    "prompt": "圖中行人燈號亮着綠燈。對駕駛人來說，這表示：",
    "options": [
      "車輛可以不必理會行人",
      "行人獲准橫過，車輛須讓仍在過路處的行人",
      "行人必須等待車輛通過"
    ],
    "answer": 1,
    "explanation": "綠色人像表示行人可以小心橫過。駕駛人須讓路給過路處上的行人。",
    "image": "/signs/sig-024.png",
    "imageAlt": "綠色人像燈號"
  },
  {
    "id": "scn-41",
    "topic": "臨時標誌",
    "source": "《道路使用者守則》第八章",
    "prompt": "臨時交通燈亮着紅燈，而路旁設有圖中標誌。你必須：",
    "options": [
      "慢駛通過臨時燈號",
      "只須讓工程車輛",
      "在這標誌前停車等候"
    ],
    "answer": 2,
    "explanation": "這個標誌連同臨時交通燈號使用。紅燈亮起時，須在標誌前停車。",
    "image": "/signs/tmp-027.png",
    "imageAlt": "紅燈亮時在此等候"
  },
  {
    "id": "scn-42",
    "topic": "其他道路使用者",
    "source": "《道路使用者守則》第八章",
    "prompt": "巴士在車站等候駛出，路旁設有圖中標誌。在安全情況下，你應該：",
    "options": [
      "讓巴士駛出",
      "加速駛過，以免被阻",
      "響號要求巴士繼續等候"
    ],
    "answer": 0,
    "explanation": "這個標誌表示請讓巴士駛出。",
    "image": "/signs/info-014.png",
    "imageAlt": "請讓巴士駛出"
  },
  {
    "id": "scn-43",
    "topic": "方向標誌",
    "source": "《道路使用者守則》第八章",
    "prompt": "你想駛往快速公路。圖中迴旋處預告方向標誌上，通往快速公路的目的地以甚麼底色表示？",
    "options": [
      "白底",
      "綠底",
      "黃底"
    ],
    "answer": 1,
    "explanation": "迴旋處預告方向標誌上，通往快速公路的目的地以綠底表示，區內目的地則為白底。",
    "image": "/signs/dir-004.png",
    "imageAlt": "迴旋處預告方向標誌"
  },
  {
    "id": "scn-44",
    "topic": "方向標誌",
    "source": "《道路使用者守則》第八章",
    "prompt": "圖中架空標誌的中間兩條行車線，都可以引導你前往：",
    "options": [
      "只有最左線的目的地",
      "只有最右線的目的地",
      "中間面板顯示的地方"
    ],
    "answer": 2,
    "explanation": "中間兩條行車線皆可引導你前往中間面板顯示的所有地方。",
    "image": "/signs/info-002.png",
    "imageAlt": "過海隧道方向的架空標誌"
  },
  {
    "id": "scn-45",
    "topic": "提示標誌",
    "source": "《道路使用者守則》第八章",
    "prompt": "見到圖中標誌，你應該：",
    "options": [
      "預先選定合適的行車線",
      "立即停車",
      "駛入路肩"
    ],
    "answer": 0,
    "explanation": "這個標誌提醒駕駛人選定合適的行車線。",
    "image": "/signs/info-040.png",
    "imageAlt": "選定行車線"
  },
  {
    "id": "scn-46",
    "topic": "臨時標誌",
    "source": "《道路使用者守則》第八章",
    "prompt": "警方在緊急時展示圖中標誌。你應該：",
    "options": [
      "加速駛離",
      "慢駛",
      "可以不理會，因為不是正式速度限制"
    ],
    "answer": 1,
    "explanation": "這個藍底標誌是警方在緊急時使用的慢駛標誌。",
    "image": "/signs/tmp-036.png",
    "imageAlt": "警方慢駛標誌"
  }
]
;
