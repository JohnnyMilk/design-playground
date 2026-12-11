window.CHAPTER01 = {
  "num": "01",
  "title": "消失的工作進度",
  "deadline": 990,
  "timeLabel": "星期四16:30 起",
  "mission": "星期五09:00會議前交付經全篇審閱、可核實的完整報告；如經授權縮減範圍，須交付全部約定內容並記錄延後項目。",
  "evidence": {
    "inventory": "報告缺漏及責任清單",
    "schedule": "收件、審閱及交付時程",
    "correct": "小 A 兩筆錯誤已核實修正",
    "receive": "小 B 章節已取得或正式授權調整",
    "team": "小 C 與整體交付協調完成",
    "review": "約定範圍全篇審閱",
    "deliver": "會議報告已正式交付"
  },
  "required": [
    "inventory",
    "schedule",
    "correct",
    "receive",
    "team",
    "review",
    "deliver"
  ],
  "stages": {
    "start": {
      "title": "清查報告",
      "scene": "目前只有約六成可用。明早會議不能使用未核實的數字。你先怎麼分配剩餘時間？",
      "choices": [
        {
          "text": "先逐章清點缺漏及資料來源，再排補救時程。",
          "anger": 3,
          "minutes": 25,
          "next": "plan",
          "feedback": "取得完整缺漏清單。",
          "grant": [
            "inventory"
          ],
          "drop": []
        },
        {
          "text": "先找小 B 確認交件時間，再清查其他章節。",
          "anger": 5,
          "minutes": 40,
          "next": "plan",
          "feedback": "小 B 的時間已確認；你也完成清查，但整體安排較晚。",
          "grant": [
            "inventory"
          ],
          "drop": []
        },
        {
          "text": "先整理已有六成內容，待其餘資料到齊再查。",
          "anger": 10,
          "minutes": 45,
          "next": "start",
          "feedback": "排版先完成，仍不知道全篇缺口；必須回到清查。",
          "grant": [],
          "drop": []
        },
        {
          "text": "先核對會議必需內容，再逐章盤點資料缺漏。",
          "anger": 2,
          "minutes": 35,
          "next": "plan",
          "feedback": "清查以會議需求為基礎完成。",
          "grant": [
            "inventory"
          ],
          "drop": []
        }
      ]
    },
    "plan": {
      "title": "安排補救時程",
      "scene": "小 A 兩筆數字需回查來源，小 B 尚未交件，小 C 個人部分已完成。你需保留全篇審閱時間。",
      "choices": [
        {
          "text": "三人平行處理，設定今晚收件及明早覆核的檢查點。",
          "anger": 0,
          "minutes": 20,
          "next": "fix",
          "feedback": "各項工作已有期限與責任人。",
          "grant": [
            "schedule",
            "team"
          ],
          "drop": []
        },
        {
          "text": "請小 C 協助核對小 A 的來源，自己追小 B；約定共同交付。",
          "anger": 1,
          "minutes": 30,
          "next": "fix",
          "feedback": "已確認支援分工與收件時點。",
          "grant": [
            "schedule",
            "team"
          ],
          "drop": []
        },
        {
          "text": "依章節順序逐一收件、逐一校對，最後統一安排。",
          "anger": 8,
          "minutes": 60,
          "next": "plan",
          "feedback": "串行安排讓未收件章節無法排定；要重排。",
          "grant": [],
          "drop": []
        },
        {
          "text": "先與主管確認必需範圍及最晚交付點，再協調三人。",
          "anger": 4,
          "minutes": 35,
          "next": "fix",
          "feedback": "交付範圍與團隊時程已確認。",
          "grant": [
            "schedule",
            "team"
          ],
          "drop": []
        }
      ]
    },
    "fix": {
      "title": "修正錯誤及取得章節",
      "scene": "小 A 提供來源資料，小 B 還需整理部分內容。小 C 可支援，但不能代替原作者確認數字。",
      "choices": [
        {
          "text": "請小 A 核實兩筆數字，並與小 B 同步補件；確認來源與作者覆核。",
          "anger": 0,
          "minutes": 150,
          "next": "review",
          "feedback": "兩筆錯誤修正、遲交章節取得。",
          "grant": [
            "correct",
            "receive"
          ],
          "drop": []
        },
        {
          "text": "自己先用來源重算，再請小 A 覆核；請小 C 協助小 B 整理。",
          "anger": 2,
          "minutes": 120,
          "next": "review",
          "feedback": "共同補件及作者核對完成。",
          "grant": [
            "correct",
            "receive"
          ],
          "drop": []
        },
        {
          "text": "先將疑似正確的數字填入，等小 A 有空再確認。",
          "anger": 9,
          "minutes": 60,
          "next": "fix",
          "feedback": "數字仍未核實，必須重新確認。",
          "grant": [],
          "drop": []
        },
        {
          "text": "若小 B 無法按時補齊，取得主管對會議範圍調整的授權，核實保留內容及小 A 數字。",
          "anger": 5,
          "minutes": 110,
          "next": "review",
          "feedback": "授權範圍內內容已取得，延後責任已記錄。",
          "grant": [
            "correct",
            "receive"
          ],
          "drop": []
        }
      ]
    },
    "review": {
      "title": "全篇審閱",
      "scene": "所有約定章節已取得。需要確認全篇數字、口徑、前後矛盾及完整性，而非只合併檔案。",
      "choices": [
        {
          "text": "逐章通讀，交叉核對總表、圖表及來源，請作者修正並再次覆核。",
          "anger": 0,
          "minutes": 100,
          "next": "deliver",
          "feedback": "全篇審閱及修正驗證完成。",
          "grant": [
            "review"
          ],
          "drop": []
        },
        {
          "text": "請小 C 平行核對總表，你通讀全篇並整合覆核結果。",
          "anger": 1,
          "minutes": 80,
          "next": "deliver",
          "feedback": "全篇覆核及共同交付品質確認完成。",
          "grant": [
            "review"
          ],
          "drop": []
        },
        {
          "text": "以各作者已確認的章節為準，只核對目錄及格式。",
          "anger": 10,
          "minutes": 40,
          "next": "review",
          "feedback": "交叉章節口徑尚未確認，需補審。",
          "grant": [],
          "drop": []
        },
        {
          "text": "先發預覽給會議使用者，依回饋再安排全篇審閱。",
          "anger": 5,
          "minutes": 55,
          "next": "review",
          "feedback": "預覽不是正式報告，仍須完成全篇審閱。",
          "grant": [],
          "drop": []
        }
      ]
    },
    "deliver": {
      "title": "正式交付",
      "scene": "全篇已審閱。星期四16:00原期限已過，會議前仍須交付正式版本。",
      "choices": [
        {
          "text": "正式交付並確認會議使用者取得正確版本及範圍。",
          "anger": 0,
          "minutes": 15,
          "next": "done",
          "feedback": "報告已正式交付。",
          "grant": [
            "deliver"
          ],
          "drop": []
        },
        {
          "text": "當面說明已驗證報告、延後項目（如有）及版本位置，確認接收。",
          "anger": 0,
          "minutes": 20,
          "next": "done",
          "feedback": "會議使用者取得可用報告。",
          "grant": [
            "deliver"
          ],
          "drop": []
        },
        {
          "text": "先將各章節分別發出，等會議再確認使用版本。",
          "anger": 7,
          "minutes": 20,
          "next": "deliver",
          "feedback": "缺少統一正式版本與接收確認。",
          "grant": [],
          "drop": []
        },
        {
          "text": "再做一輪額外格式調整後才交付。",
          "anger": 3,
          "minutes": 35,
          "next": "deliver",
          "feedback": "格式調整消耗時間，尚未正式交付。",
          "grant": [],
          "drop": []
        }
      ]
    }
  },
  "id": "CH01",
  "version": "1.0",
  "status": "IMPLEMENTED",
  "initialAnger": 25,
  "openingTitle": "交付逾期・星期四16:30",
  "opening": "上星期主管指定你負責彙整部門報告，星期四16:00前交付，供星期五09:00跨部門會議使用。你沒有設定中間收件與審閱時間，也未逐日追蹤。直到今天開始整合才發現：小 A已交的初稿有兩筆錯誤數據、小 B的章節遲遲未交、小 C自己的部分已完成。整份報告只有約六成可用，交付期限已過。主管問：「我請你負責彙整整份報告，怎麼到今天才發現來不及？明天的會議要用，你現在打算怎麼處理？」",
  "confirmedRuleIds": [
    "MGR-011",
    "MGR-012",
    "MGR-013",
    "GAME-001"
  ],
  "background": {
    "status": "CONFIRMED",
    "role": "報告彙整負責人",
    "cause": "多人資料錯誤、遲交；彙整人未提前管控時程，最後一天才發現無法如期整合。",
    "fictionalDetails": {
      "deadline": "星期四16:00",
      "meeting": "星期五09:00",
      "initialProgress": 60,
      "contributors": [
        "小 A：已交的初稿有錯誤數字",
        "小 B：負責的章節逾期未交",
        "小 C：個人部分已完成，傾向單獨交付"
      ]
    }
  },
  "legacyVersion": "0.6.2",
  "validation": {
    "method": "reachable unique states (stage, anger, time, evidence), not route count",
    "states": 15856,
    "winStates": 5496,
    "lossStates": 463,
    "highAngerWinStates": 2272,
    "loopWinTransitions": 10119,
    "stages": 5,
    "loopNodes": 5,
    "allPositiveStages": 1,
    "terminalTypes": [
      "anger",
      "win",
      "deadline"
    ]
  }
};
