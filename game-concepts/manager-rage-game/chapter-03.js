window.CHAPTER03 = {
  "num": "03",
  "title": "你確定已經完成了嗎？",
  "deadline": 3600,
  "timeLabel": "星期一09:00 起",
  "mission": "修正內部物品領用流程，三位同事均可獨立操作；同類各20筆比較時間低於12分鐘、錯誤少於4筆、無新增積壓，交付驗收證據。",
  "evidence": {
    "observe": "現場障礙已查證",
    "repair": "必要欄位及提示已修正",
    "adopt": "小 A、小 B、小 C 獨立操作",
    "measure": "代表性前後量測",
    "improve": "時間與錯誤均改善、無新增積壓",
    "deliver": "完整驗收證據已交付"
  },
  "required": [
    "observe",
    "repair",
    "adopt",
    "measure",
    "improve",
    "deliver"
  ],
  "stages": {
    "start": {
      "title": "觀察現場",
      "scene": "小 A 用舊流程，小 B 指出新版漏掉資料，小 C 不知道改版。你如何確認真正原因？\n\n新版流程已經完成——至少在你的上週報告裡是這樣。",
      "choices": [
        {
          "text": "觀察三人各完成一筆作業，記錄重工與資訊缺漏。",
          "anger": 1,
          "minutes": 60,
          "next": "start_path1",
          "feedback": "現場證實缺少數量單位、生效資訊不清楚。",
          "grant": [
            "observe"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -9,
            "collaboration": 12,
            "confidence": 22
          }
        },
        {
          "text": "先比較新舊表單，再請三人示範差異。",
          "anger": 2,
          "minutes": 75,
          "next": "start_path2",
          "feedback": "缺欄位及操作障礙已查證。",
          "grant": [
            "observe"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -9,
            "collaboration": 12,
            "confidence": 22
          }
        },
        {
          "text": "先統計新版使用率，依使用率判斷是否需要再調查。",
          "anger": 7,
          "minutes": 90,
          "next": "start_path3",
          "feedback": "使用率不能指出具體流程缺陷。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 15,
            "pressure": 11,
            "collaboration": -4,
            "confidence": -4
          }
        },
        {
          "text": "先和小 B 詳談錯誤範例，再找小 A、小 C 核實。",
          "anger": 0,
          "minutes": 50,
          "next": "start_path4",
          "feedback": "以現場證據查明問題。",
          "grant": [
            "observe"
          ],
          "drop": [],
          "effects": {
            "anger": 0,
            "pressure": -9,
            "collaboration": 12,
            "confidence": 22
          }
        }
      ]
    },
    "start_path1": {
      "title": "三人實際操作",
      "scene": "小 A 示範舊流程，小 B 指出新版缺少單位欄位，小 C 不知道生效日。你找到具體障礙。\n\n新版缺必要數量單位，且欄位提示、生效方式不清楚。必須避免正常作業中斷。",
      "choices": [
        {
          "text": "補必要欄位與提示，保留經核准的安全切換方式。",
          "anger": 1,
          "minutes": 100,
          "next": "repair_path1",
          "feedback": "新版可進入試用。",
          "grant": [
            "repair"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -9,
            "collaboration": 10,
            "confidence": 12
          }
        },
        {
          "text": "請小 A、小 B 共同檢查修正版，再確認切換安排。",
          "anger": 0,
          "minutes": 120,
          "next": "repair_path2",
          "feedback": "使用者參與修正，必要欄位完整。",
          "grant": [
            "repair"
          ],
          "drop": [],
          "effects": {
            "anger": 0,
            "pressure": -9,
            "collaboration": 14,
            "confidence": 12
          }
        },
        {
          "text": "先補充操作文件，暫不修改表單。",
          "anger": 8,
          "minutes": 60,
          "next": "repair_path3",
          "feedback": "必要欄位仍缺，現場仍需補查。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 17,
            "pressure": 17,
            "collaboration": -4,
            "confidence": -4
          }
        },
        {
          "text": "先要求全員切換，再依使用回饋修正。",
          "anger": 10,
          "minutes": 90,
          "next": "repair_path4",
          "feedback": "缺欄位造成積壓；回到受控修正。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 21,
            "pressure": 15,
            "collaboration": -21,
            "confidence": -4
          }
        }
      ]
    },
    "start_path2": {
      "title": "表單差異被找出",
      "scene": "新舊表單比較後，你請三人示範，確認缺欄位與交接資訊不足。\n\n新版缺必要數量單位，且欄位提示、生效方式不清楚。必須避免正常作業中斷。",
      "choices": [
        {
          "text": "補必要欄位與提示，保留經核准的安全切換方式。",
          "anger": 1,
          "minutes": 100,
          "next": "repair_path1",
          "feedback": "新版可進入試用。",
          "grant": [
            "repair"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -9,
            "collaboration": 10,
            "confidence": 12
          }
        },
        {
          "text": "請小 A、小 B 共同檢查修正版，再確認切換安排。",
          "anger": 0,
          "minutes": 120,
          "next": "repair_path2",
          "feedback": "使用者參與修正，必要欄位完整。",
          "grant": [
            "repair"
          ],
          "drop": [],
          "effects": {
            "anger": 0,
            "pressure": -9,
            "collaboration": 14,
            "confidence": 12
          }
        },
        {
          "text": "先補充操作文件，暫不修改表單。",
          "anger": 8,
          "minutes": 60,
          "next": "repair_path3",
          "feedback": "必要欄位仍缺，現場仍需補查。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 17,
            "pressure": 17,
            "collaboration": -4,
            "confidence": -4
          }
        },
        {
          "text": "先要求全員切換，再依使用回饋修正。",
          "anger": 10,
          "minutes": 90,
          "next": "repair_path4",
          "feedback": "缺欄位造成積壓；回到受控修正。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 21,
            "pressure": 15,
            "collaboration": -21,
            "confidence": -4
          }
        }
      ]
    },
    "start_path3": {
      "title": "使用率解釋不了原因",
      "scene": "你取得新版使用率，卻不知道小 A 為何不用、小 B 遇到什麼問題。",
      "choices": [
        {
          "text": "觀察三人實際作業，確認重工與缺漏。",
          "anger": 1,
          "minutes": 60,
          "next": "repair",
          "feedback": "現場證實缺少數量單位、生效資訊不清楚。",
          "grant": [
            "observe"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -9,
            "collaboration": 12,
            "confidence": 22
          }
        },
        {
          "text": "比較表單並請三人示範。",
          "anger": 2,
          "minutes": 75,
          "next": "repair",
          "feedback": "缺欄位及操作障礙已查證。",
          "grant": [
            "observe"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -9,
            "collaboration": 12,
            "confidence": 22
          }
        },
        {
          "text": "再統計一輪使用率。",
          "anger": 7,
          "minutes": 90,
          "next": "start_path3_again",
          "feedback": "未解除目前的工作障礙。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 15,
            "pressure": 11,
            "collaboration": -4,
            "confidence": -4
          }
        },
        {
          "text": "以使用率推定大家不習慣。",
          "anger": 9,
          "minutes": 90,
          "next": "start_path3_again",
          "feedback": "問題仍未解決，時間持續流失。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 19,
            "pressure": 14,
            "collaboration": -4,
            "confidence": -4
          }
        }
      ]
    },
    "start_path3_again": {
      "title": "再次遇到阻礙｜使用率解釋不了原因",
      "scene": "時間又過了一段。你取得新版使用率，卻不知道小 A 為何不用、小 B 遇到什麼問題。先前已完成的成果仍保留，但目前的缺口尚未解決。",
      "choices": [
        {
          "text": "觀察三人實際作業，確認重工與缺漏。",
          "anger": 1,
          "minutes": 60,
          "next": "repair",
          "feedback": "現場證實缺少數量單位、生效資訊不清楚。",
          "grant": [
            "observe"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -9,
            "collaboration": 12,
            "confidence": 22
          }
        },
        {
          "text": "比較表單並請三人示範。",
          "anger": 2,
          "minutes": 75,
          "next": "repair",
          "feedback": "缺欄位及操作障礙已查證。",
          "grant": [
            "observe"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -9,
            "collaboration": 12,
            "confidence": 22
          }
        },
        {
          "text": "延續原做法，暫不處理剩餘缺口。",
          "anger": 8,
          "minutes": 30,
          "next": "start_path3",
          "feedback": "再一次遇到相同障礙。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 25,
            "pressure": 19,
            "collaboration": -9,
            "confidence": -14
          }
        }
      ]
    },
    "start_path4": {
      "title": "小 B 的錯誤範例",
      "scene": "小 B 提供具體錯誤紀錄，你再向小 A、小 C 核實，確認流程及交接缺陷。\n\n新版缺必要數量單位，且欄位提示、生效方式不清楚。必須避免正常作業中斷。",
      "choices": [
        {
          "text": "補必要欄位與提示，保留經核准的安全切換方式。",
          "anger": 1,
          "minutes": 100,
          "next": "repair_path1",
          "feedback": "新版可進入試用。",
          "grant": [
            "repair"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -9,
            "collaboration": 10,
            "confidence": 12
          }
        },
        {
          "text": "請小 A、小 B 共同檢查修正版，再確認切換安排。",
          "anger": 0,
          "minutes": 120,
          "next": "repair_path2",
          "feedback": "使用者參與修正，必要欄位完整。",
          "grant": [
            "repair"
          ],
          "drop": [],
          "effects": {
            "anger": 0,
            "pressure": -9,
            "collaboration": 14,
            "confidence": 12
          }
        },
        {
          "text": "先補充操作文件，暫不修改表單。",
          "anger": 8,
          "minutes": 60,
          "next": "repair_path3",
          "feedback": "必要欄位仍缺，現場仍需補查。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 17,
            "pressure": 17,
            "collaboration": -4,
            "confidence": -4
          }
        },
        {
          "text": "先要求全員切換，再依使用回饋修正。",
          "anger": 10,
          "minutes": 90,
          "next": "repair_path4",
          "feedback": "缺欄位造成積壓；回到受控修正。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 21,
            "pressure": 15,
            "collaboration": -21,
            "confidence": -4
          }
        }
      ]
    },
    "repair": {
      "title": "修正流程",
      "scene": "新版缺必要數量單位，且欄位提示、生效方式不清楚。必須避免正常作業中斷。",
      "choices": [
        {
          "text": "補必要欄位與提示，保留經核准的安全切換方式。",
          "anger": 1,
          "minutes": 100,
          "next": "repair_path1",
          "feedback": "新版可進入試用。",
          "grant": [
            "repair"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -9,
            "collaboration": 10,
            "confidence": 12
          }
        },
        {
          "text": "請小 A、小 B 共同檢查修正版，再確認切換安排。",
          "anger": 0,
          "minutes": 120,
          "next": "repair_path2",
          "feedback": "使用者參與修正，必要欄位完整。",
          "grant": [
            "repair"
          ],
          "drop": [],
          "effects": {
            "anger": 0,
            "pressure": -9,
            "collaboration": 14,
            "confidence": 12
          }
        },
        {
          "text": "先補充操作文件，暫不修改表單。",
          "anger": 8,
          "minutes": 60,
          "next": "repair_path3",
          "feedback": "必要欄位仍缺，現場仍需補查。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 17,
            "pressure": 17,
            "collaboration": -4,
            "confidence": -4
          }
        },
        {
          "text": "先要求全員切換，再依使用回饋修正。",
          "anger": 10,
          "minutes": 90,
          "next": "repair_path4",
          "feedback": "缺欄位造成積壓；回到受控修正。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 21,
            "pressure": 15,
            "collaboration": -21,
            "confidence": -4
          }
        }
      ]
    },
    "repair_path1": {
      "title": "新版欄位補齊",
      "scene": "必要單位欄位及提示已修正，安全切換方式確認，可以進入試用。\n\n修正版已備妥。不能把通知、出席或簽名當成實際會操作。",
      "choices": [
        {
          "text": "三人各自完整操作一筆，你記錄結果與必要交接。",
          "anger": 0,
          "minutes": 90,
          "next": "adopt_path1",
          "feedback": "三人均能獨立正確操作。",
          "grant": [
            "adopt"
          ],
          "drop": [],
          "effects": {
            "anger": 0,
            "pressure": -9,
            "collaboration": 32,
            "confidence": 15
          }
        },
        {
          "text": "安排同事互相示範，最後三人各自實作驗收。",
          "anger": 1,
          "minutes": 120,
          "next": "adopt_path2",
          "feedback": "獨立操作證據完整。",
          "grant": [
            "adopt"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -9,
            "collaboration": 32,
            "confidence": 18
          }
        },
        {
          "text": "辦一次說明會並收集出席紀錄。",
          "anger": 5,
          "minutes": 60,
          "next": "adopt_path3",
          "feedback": "尚未確認實作能力。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 11,
            "pressure": 8,
            "collaboration": -4,
            "confidence": -4
          }
        },
        {
          "text": "先讓小 A、小 B 試跑，小 C 另約時段確認。",
          "anger": 3,
          "minutes": 80,
          "next": "adopt_path4",
          "feedback": "前兩人已試用，但完整採用仍未驗收。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 6,
            "pressure": 6,
            "collaboration": -4,
            "confidence": -4
          }
        }
      ]
    },
    "repair_path2": {
      "title": "使用者共同修正",
      "scene": "小 A、小 B 試看修正版並指出提示問題，你修正後確認切換安排。\n\n修正版已備妥。不能把通知、出席或簽名當成實際會操作。",
      "choices": [
        {
          "text": "三人各自完整操作一筆，你記錄結果與必要交接。",
          "anger": 0,
          "minutes": 90,
          "next": "adopt_path1",
          "feedback": "三人均能獨立正確操作。",
          "grant": [
            "adopt"
          ],
          "drop": [],
          "effects": {
            "anger": 0,
            "pressure": -9,
            "collaboration": 32,
            "confidence": 15
          }
        },
        {
          "text": "安排同事互相示範，最後三人各自實作驗收。",
          "anger": 1,
          "minutes": 120,
          "next": "adopt_path2",
          "feedback": "獨立操作證據完整。",
          "grant": [
            "adopt"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -9,
            "collaboration": 32,
            "confidence": 18
          }
        },
        {
          "text": "辦一次說明會並收集出席紀錄。",
          "anger": 5,
          "minutes": 60,
          "next": "adopt_path3",
          "feedback": "尚未確認實作能力。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 11,
            "pressure": 8,
            "collaboration": -4,
            "confidence": -4
          }
        },
        {
          "text": "先讓小 A、小 B 試跑，小 C 另約時段確認。",
          "anger": 3,
          "minutes": 80,
          "next": "adopt_path4",
          "feedback": "前兩人已試用，但完整採用仍未驗收。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 6,
            "pressure": 6,
            "collaboration": -4,
            "confidence": -4
          }
        }
      ]
    },
    "repair_path3": {
      "title": "說明文件更厚了",
      "scene": "小 B 看完新說明，仍需額外查數量單位，因為表單本身沒有欄位。\n\n操作手冊越來越厚，表單還是少一格。",
      "choices": [
        {
          "text": "修正必要欄位及提示，確認安全切換。",
          "anger": 1,
          "minutes": 100,
          "next": "adopt",
          "feedback": "新版可進入試用。",
          "grant": [
            "repair"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -9,
            "collaboration": 10,
            "confidence": 12
          }
        },
        {
          "text": "請使用者共同檢查修正版再安排試用。",
          "anger": 2,
          "minutes": 120,
          "next": "adopt",
          "feedback": "使用者參與修正，必要欄位完整。",
          "grant": [
            "repair"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -9,
            "collaboration": 14,
            "confidence": 12
          }
        },
        {
          "text": "再補更多操作說明。",
          "anger": 8,
          "minutes": 60,
          "next": "repair_path3_again",
          "feedback": "未解除目前的工作障礙。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 17,
            "pressure": 12,
            "collaboration": -4,
            "confidence": -4
          }
        },
        {
          "text": "要求小 B 自行記住單位。",
          "anger": 10,
          "minutes": 60,
          "next": "repair_path3_again",
          "feedback": "問題仍未解決，時間持續流失。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 21,
            "pressure": 15,
            "collaboration": -21,
            "confidence": -4
          }
        }
      ]
    },
    "repair_path3_again": {
      "title": "再次遇到阻礙｜說明文件更厚了",
      "scene": "時間又過了一段。小 B 看完新說明，仍需額外查數量單位，因為表單本身沒有欄位。先前已完成的成果仍保留，但目前的缺口尚未解決。",
      "choices": [
        {
          "text": "修正必要欄位及提示，確認安全切換。",
          "anger": 1,
          "minutes": 100,
          "next": "adopt",
          "feedback": "新版可進入試用。",
          "grant": [
            "repair"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -9,
            "collaboration": 10,
            "confidence": 12
          }
        },
        {
          "text": "請使用者共同檢查修正版再安排試用。",
          "anger": 2,
          "minutes": 120,
          "next": "adopt",
          "feedback": "使用者參與修正，必要欄位完整。",
          "grant": [
            "repair"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -9,
            "collaboration": 14,
            "confidence": 12
          }
        },
        {
          "text": "延續原做法，暫不處理剩餘缺口。",
          "anger": 8,
          "minutes": 30,
          "next": "repair_path3",
          "feedback": "再一次遇到相同障礙。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 25,
            "pressure": 19,
            "collaboration": -9,
            "confidence": -14
          }
        }
      ]
    },
    "repair_path4": {
      "title": "強制切換造成積壓",
      "scene": "新版仍缺欄位，切換後錯誤與待處理件增加。你必須先恢復安全作業。",
      "choices": [
        {
          "text": "恢復經核准的安全作業，修正缺陷後再切換。",
          "anger": 1,
          "minutes": 100,
          "next": "adopt",
          "feedback": "新版可進入試用。",
          "grant": [
            "repair"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -9,
            "collaboration": 10,
            "confidence": 12
          }
        },
        {
          "text": "與使用者共同修正並確認積壓處理。",
          "anger": 2,
          "minutes": 120,
          "next": "adopt",
          "feedback": "使用者參與修正，必要欄位完整。",
          "grant": [
            "repair"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -9,
            "collaboration": 14,
            "confidence": 12
          }
        },
        {
          "text": "繼續要求使用新版，事後補資料。",
          "anger": 10,
          "minutes": 90,
          "next": "repair_path4_again",
          "feedback": "未解除目前的工作障礙。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 21,
            "pressure": 15,
            "collaboration": -4,
            "confidence": -4
          }
        },
        {
          "text": "再發一次強制切換通知。",
          "anger": 12,
          "minutes": 90,
          "next": "repair_path4_again",
          "feedback": "問題仍未解決，時間持續流失。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 25,
            "pressure": 18,
            "collaboration": -25,
            "confidence": -4
          }
        }
      ]
    },
    "repair_path4_again": {
      "title": "再次遇到阻礙｜強制切換造成積壓",
      "scene": "時間又過了一段。新版仍缺欄位，切換後錯誤與待處理件增加。你必須先恢復安全作業。先前已完成的成果仍保留，但目前的缺口尚未解決。",
      "choices": [
        {
          "text": "恢復經核准的安全作業，修正缺陷後再切換。",
          "anger": 1,
          "minutes": 100,
          "next": "adopt",
          "feedback": "新版可進入試用。",
          "grant": [
            "repair"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -9,
            "collaboration": 10,
            "confidence": 12
          }
        },
        {
          "text": "與使用者共同修正並確認積壓處理。",
          "anger": 2,
          "minutes": 120,
          "next": "adopt",
          "feedback": "使用者參與修正，必要欄位完整。",
          "grant": [
            "repair"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -9,
            "collaboration": 14,
            "confidence": 12
          }
        },
        {
          "text": "延續原做法，暫不處理剩餘缺口。",
          "anger": 8,
          "minutes": 30,
          "next": "repair_path4",
          "feedback": "再一次遇到相同障礙。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 25,
            "pressure": 19,
            "collaboration": -9,
            "confidence": -14
          }
        }
      ]
    },
    "adopt": {
      "title": "確認操作能力",
      "scene": "修正版已備妥。不能把通知、出席或簽名當成實際會操作。",
      "choices": [
        {
          "text": "三人各自完整操作一筆，你記錄結果與必要交接。",
          "anger": 0,
          "minutes": 90,
          "next": "adopt_path1",
          "feedback": "三人均能獨立正確操作。",
          "grant": [
            "adopt"
          ],
          "drop": [],
          "effects": {
            "anger": 0,
            "pressure": -9,
            "collaboration": 32,
            "confidence": 15
          }
        },
        {
          "text": "安排同事互相示範，最後三人各自實作驗收。",
          "anger": 1,
          "minutes": 120,
          "next": "adopt_path2",
          "feedback": "獨立操作證據完整。",
          "grant": [
            "adopt"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -9,
            "collaboration": 32,
            "confidence": 18
          }
        },
        {
          "text": "辦一次說明會並收集出席紀錄。",
          "anger": 5,
          "minutes": 60,
          "next": "adopt_path3",
          "feedback": "尚未確認實作能力。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 11,
            "pressure": 8,
            "collaboration": -4,
            "confidence": -4
          }
        },
        {
          "text": "先讓小 A、小 B 試跑，小 C 另約時段確認。",
          "anger": 3,
          "minutes": 80,
          "next": "adopt_path4",
          "feedback": "前兩人已試用，但完整採用仍未驗收。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 6,
            "pressure": 6,
            "collaboration": -4,
            "confidence": -4
          }
        }
      ]
    },
    "adopt_path1": {
      "title": "三人都能獨立完成",
      "scene": "三位同事各自操作成功，驗收紀錄及交接資訊已完整。\n\n代表性各20筆資料：舊版平均12分鐘、錯誤4筆；新版平均13分鐘、錯誤1筆。品質改善，但速度變慢。",
      "choices": [
        {
          "text": "保留完整紀錄，觀察重複輸入的耗時，準備修正。",
          "anger": 2,
          "minutes": 90,
          "next": "measure_path1",
          "feedback": "前後數據已核對，找到重複輸入。",
          "grant": [
            "measure"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -9,
            "collaboration": 3,
            "confidence": 30
          }
        },
        {
          "text": "請同事分段記錄耗時，確認是否是必要控制或重工。",
          "anger": 1,
          "minutes": 120,
          "next": "measure_path2",
          "feedback": "比較基礎及瓶頸已確認。",
          "grant": [
            "measure"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": 5,
            "collaboration": 3,
            "confidence": 30
          }
        },
        {
          "text": "先以錯誤率下降作為改善完成的證據。",
          "anger": 12,
          "minutes": 30,
          "next": "measure_path3",
          "feedback": "速度目標仍未達成，不能結案。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 25,
            "pressure": 18,
            "collaboration": -4,
            "confidence": -4
          }
        },
        {
          "text": "增加一批量測，確認13分鐘是否具代表性。",
          "anger": 4,
          "minutes": 180,
          "next": "measure_path4",
          "feedback": "確認速度瓶頸不是偶發；數據完整。",
          "grant": [
            "measure"
          ],
          "drop": [],
          "effects": {
            "anger": 4,
            "pressure": 5,
            "collaboration": 3,
            "confidence": 30
          }
        }
      ]
    },
    "adopt_path2": {
      "title": "示範後的獨立驗收",
      "scene": "同事互相示範後各自完成一筆，沒有依賴他人代做。\n\n代表性各20筆資料：舊版平均12分鐘、錯誤4筆；新版平均13分鐘、錯誤1筆。品質改善，但速度變慢。",
      "choices": [
        {
          "text": "保留完整紀錄，觀察重複輸入的耗時，準備修正。",
          "anger": 2,
          "minutes": 90,
          "next": "measure_path1",
          "feedback": "前後數據已核對，找到重複輸入。",
          "grant": [
            "measure"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -9,
            "collaboration": 3,
            "confidence": 30
          }
        },
        {
          "text": "請同事分段記錄耗時，確認是否是必要控制或重工。",
          "anger": 1,
          "minutes": 120,
          "next": "measure_path2",
          "feedback": "比較基礎及瓶頸已確認。",
          "grant": [
            "measure"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": 5,
            "collaboration": 3,
            "confidence": 30
          }
        },
        {
          "text": "先以錯誤率下降作為改善完成的證據。",
          "anger": 12,
          "minutes": 30,
          "next": "measure_path3",
          "feedback": "速度目標仍未達成，不能結案。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 25,
            "pressure": 18,
            "collaboration": -4,
            "confidence": -4
          }
        },
        {
          "text": "增加一批量測，確認13分鐘是否具代表性。",
          "anger": 4,
          "minutes": 180,
          "next": "measure_path4",
          "feedback": "確認速度瓶頸不是偶發；數據完整。",
          "grant": [
            "measure"
          ],
          "drop": [],
          "effects": {
            "anger": 4,
            "pressure": 5,
            "collaboration": 3,
            "confidence": 30
          }
        }
      ]
    },
    "adopt_path3": {
      "title": "出席不等於會做",
      "scene": "說明會結束，小 C 實作時仍不確定欄位怎麼填。\n\n簽到表全滿，實作成績卻還沒出來。",
      "choices": [
        {
          "text": "安排三人各自操作並記錄驗收。",
          "anger": 1,
          "minutes": 90,
          "next": "measure",
          "feedback": "三人均能獨立正確操作。",
          "grant": [
            "adopt"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -9,
            "collaboration": 32,
            "confidence": 18
          }
        },
        {
          "text": "先示範，再由每人獨立完成。",
          "anger": 2,
          "minutes": 120,
          "next": "measure",
          "feedback": "獨立操作證據完整。",
          "grant": [
            "adopt"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -9,
            "collaboration": 32,
            "confidence": 15
          }
        },
        {
          "text": "再辦一次說明會。",
          "anger": 5,
          "minutes": 60,
          "next": "adopt_path3_again",
          "feedback": "未解除目前的工作障礙。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 11,
            "pressure": 8,
            "collaboration": -4,
            "confidence": -4
          }
        },
        {
          "text": "收集簽名確認已讀。",
          "anger": 7,
          "minutes": 60,
          "next": "adopt_path3_again",
          "feedback": "問題仍未解決，時間持續流失。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 15,
            "pressure": 11,
            "collaboration": -4,
            "confidence": -22
          }
        }
      ]
    },
    "adopt_path3_again": {
      "title": "再次遇到阻礙｜出席不等於會做",
      "scene": "時間又過了一段。說明會結束，小 C 實作時仍不確定欄位怎麼填。先前已完成的成果仍保留，但目前的缺口尚未解決。",
      "choices": [
        {
          "text": "安排三人各自操作並記錄驗收。",
          "anger": 1,
          "minutes": 90,
          "next": "measure",
          "feedback": "三人均能獨立正確操作。",
          "grant": [
            "adopt"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -9,
            "collaboration": 32,
            "confidence": 18
          }
        },
        {
          "text": "先示範，再由每人獨立完成。",
          "anger": 2,
          "minutes": 120,
          "next": "measure",
          "feedback": "獨立操作證據完整。",
          "grant": [
            "adopt"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -9,
            "collaboration": 32,
            "confidence": 15
          }
        },
        {
          "text": "延續原做法，暫不處理剩餘缺口。",
          "anger": 8,
          "minutes": 30,
          "next": "adopt_path3",
          "feedback": "再一次遇到相同障礙。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 25,
            "pressure": 19,
            "collaboration": -9,
            "confidence": -14
          }
        }
      ]
    },
    "adopt_path4": {
      "title": "小 C 還沒驗收",
      "scene": "小 A、小 B 已試用成功，小 C 尚未安排實作。",
      "choices": [
        {
          "text": "補做小 C 的獨立操作與必要交接。",
          "anger": 1,
          "minutes": 90,
          "next": "measure",
          "feedback": "三人均能獨立正確操作。",
          "grant": [
            "adopt"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -4,
            "collaboration": 32,
            "confidence": 15
          }
        },
        {
          "text": "安排小 C 示範並確認三人的完整紀錄。",
          "anger": 2,
          "minutes": 120,
          "next": "measure",
          "feedback": "獨立操作證據完整。",
          "grant": [
            "adopt"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -9,
            "collaboration": 32,
            "confidence": 15
          }
        },
        {
          "text": "先以兩人成功代表全員。",
          "anger": 5,
          "minutes": 80,
          "next": "adopt_path4_again",
          "feedback": "未解除目前的工作障礙。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 11,
            "pressure": 8,
            "collaboration": -4,
            "confidence": -4
          }
        },
        {
          "text": "再等小 C 自己有空。",
          "anger": 7,
          "minutes": 80,
          "next": "adopt_path4_again",
          "feedback": "問題仍未解決，時間持續流失。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 15,
            "pressure": 16,
            "collaboration": -4,
            "confidence": -4
          }
        }
      ]
    },
    "adopt_path4_again": {
      "title": "再次遇到阻礙｜小 C 還沒驗收",
      "scene": "時間又過了一段。小 A、小 B 已試用成功，小 C 尚未安排實作。先前已完成的成果仍保留，但目前的缺口尚未解決。",
      "choices": [
        {
          "text": "補做小 C 的獨立操作與必要交接。",
          "anger": 1,
          "minutes": 90,
          "next": "measure",
          "feedback": "三人均能獨立正確操作。",
          "grant": [
            "adopt"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -4,
            "collaboration": 32,
            "confidence": 15
          }
        },
        {
          "text": "安排小 C 示範並確認三人的完整紀錄。",
          "anger": 2,
          "minutes": 120,
          "next": "measure",
          "feedback": "獨立操作證據完整。",
          "grant": [
            "adopt"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -9,
            "collaboration": 32,
            "confidence": 15
          }
        },
        {
          "text": "延續原做法，暫不處理剩餘缺口。",
          "anger": 8,
          "minutes": 30,
          "next": "adopt_path4",
          "feedback": "再一次遇到相同障礙。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 25,
            "pressure": 19,
            "collaboration": -9,
            "confidence": -14
          }
        }
      ]
    },
    "measure": {
      "title": "第一次效益量測",
      "scene": "代表性各20筆資料：舊版平均12分鐘、錯誤4筆；新版平均13分鐘、錯誤1筆。品質改善，但速度變慢。",
      "choices": [
        {
          "text": "保留完整紀錄，觀察重複輸入的耗時，準備修正。",
          "anger": 2,
          "minutes": 90,
          "next": "measure_path1",
          "feedback": "前後數據已核對，找到重複輸入。",
          "grant": [
            "measure"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -9,
            "collaboration": 3,
            "confidence": 30
          }
        },
        {
          "text": "請同事分段記錄耗時，確認是否是必要控制或重工。",
          "anger": 1,
          "minutes": 120,
          "next": "measure_path2",
          "feedback": "比較基礎及瓶頸已確認。",
          "grant": [
            "measure"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": 5,
            "collaboration": 3,
            "confidence": 30
          }
        },
        {
          "text": "先以錯誤率下降作為改善完成的證據。",
          "anger": 12,
          "minutes": 30,
          "next": "measure_path3",
          "feedback": "速度目標仍未達成，不能結案。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 25,
            "pressure": 18,
            "collaboration": -4,
            "confidence": -4
          }
        },
        {
          "text": "增加一批量測，確認13分鐘是否具代表性。",
          "anger": 4,
          "minutes": 180,
          "next": "measure_path4",
          "feedback": "確認速度瓶頸不是偶發；數據完整。",
          "grant": [
            "measure"
          ],
          "drop": [],
          "effects": {
            "anger": 4,
            "pressure": 5,
            "collaboration": 3,
            "confidence": 30
          }
        }
      ]
    },
    "measure_path1": {
      "title": "時間瓶頸浮現",
      "scene": "品質改善但平均13分鐘。你保留完整數據，查到重複輸入造成額外耗時。\n\n已確認重複輸入造成額外時間，不能移除必要品質控制。",
      "choices": [
        {
          "text": "移除經確認非必要的重複輸入，重做三人操作與同類20筆驗證。",
          "anger": 0,
          "minutes": 240,
          "next": "improve_path1",
          "feedback": "平均8分鐘、錯誤1筆，無新增積壓；三人仍可獨立操作。",
          "grant": [
            "improve",
            "adopt"
          ],
          "drop": [],
          "effects": {
            "anger": 0,
            "pressure": -13,
            "collaboration": 42,
            "confidence": 56
          }
        },
        {
          "text": "調整資訊呈現與欄位帶入，保留控制點並重新驗證。",
          "anger": 2,
          "minutes": 300,
          "next": "improve_path2",
          "feedback": "代表性驗證平均8分鐘、錯誤1筆，無新增積壓。",
          "grant": [
            "improve",
            "adopt"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -4,
            "collaboration": 42,
            "confidence": 56
          }
        },
        {
          "text": "只測最快的幾筆來證明速度提升。",
          "anger": 10,
          "minutes": 90,
          "next": "improve_path3",
          "feedback": "取樣不具可比性，需要重新驗證。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 21,
            "pressure": 15,
            "collaboration": -4,
            "confidence": -22
          }
        },
        {
          "text": "先以品質優先取得短期試跑同意，速度改善留待下一輪。",
          "anger": 5,
          "minutes": 180,
          "next": "improve_path4",
          "feedback": "短期安排不等於原目標完成。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 11,
            "pressure": 8,
            "collaboration": -4,
            "confidence": -4
          }
        }
      ]
    },
    "measure_path2": {
      "title": "分段計時找出重工",
      "scene": "分段紀錄證明額外時間來自重複輸入，而非必要品質控制。\n\n已確認重複輸入造成額外時間，不能移除必要品質控制。",
      "choices": [
        {
          "text": "移除經確認非必要的重複輸入，重做三人操作與同類20筆驗證。",
          "anger": 0,
          "minutes": 240,
          "next": "improve_path1",
          "feedback": "平均8分鐘、錯誤1筆，無新增積壓；三人仍可獨立操作。",
          "grant": [
            "improve",
            "adopt"
          ],
          "drop": [],
          "effects": {
            "anger": 0,
            "pressure": -13,
            "collaboration": 42,
            "confidence": 56
          }
        },
        {
          "text": "調整資訊呈現與欄位帶入，保留控制點並重新驗證。",
          "anger": 2,
          "minutes": 300,
          "next": "improve_path2",
          "feedback": "代表性驗證平均8分鐘、錯誤1筆，無新增積壓。",
          "grant": [
            "improve",
            "adopt"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -4,
            "collaboration": 42,
            "confidence": 56
          }
        },
        {
          "text": "只測最快的幾筆來證明速度提升。",
          "anger": 10,
          "minutes": 90,
          "next": "improve_path3",
          "feedback": "取樣不具可比性，需要重新驗證。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 21,
            "pressure": 15,
            "collaboration": -4,
            "confidence": -22
          }
        },
        {
          "text": "先以品質優先取得短期試跑同意，速度改善留待下一輪。",
          "anger": 5,
          "minutes": 180,
          "next": "improve_path4",
          "feedback": "短期安排不等於原目標完成。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 11,
            "pressure": 8,
            "collaboration": -4,
            "confidence": -4
          }
        }
      ]
    },
    "measure_path3": {
      "title": "主管看見另一個指標",
      "scene": "你展示錯誤下降，主管問為何速度從12變13分鐘。原改善目標仍未達成。\n\n錯誤少了，速度慢了；主管看著另一個數字沒有說話。",
      "choices": [
        {
          "text": "保留完整前後數據，分析重複輸入。",
          "anger": 2,
          "minutes": 90,
          "next": "improve",
          "feedback": "前後數據已核對，找到重複輸入。",
          "grant": [
            "measure"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -9,
            "collaboration": 3,
            "confidence": 30
          }
        },
        {
          "text": "請同事分段記錄耗時及必要控制。",
          "anger": 2,
          "minutes": 120,
          "next": "improve",
          "feedback": "比較基礎及瓶頸已確認。",
          "grant": [
            "measure"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": 5,
            "collaboration": 3,
            "confidence": 30
          }
        },
        {
          "text": "繼續只報品質改善。",
          "anger": 12,
          "minutes": 30,
          "next": "measure_path3_again",
          "feedback": "未解除目前的工作障礙。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 25,
            "pressure": 18,
            "collaboration": -4,
            "confidence": -25
          }
        },
        {
          "text": "再製作一份錯誤率圖表。",
          "anger": 14,
          "minutes": 30,
          "next": "measure_path3_again",
          "feedback": "問題仍未解決，時間持續流失。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 29,
            "pressure": 21,
            "collaboration": -4,
            "confidence": -4
          }
        }
      ]
    },
    "measure_path3_again": {
      "title": "再次遇到阻礙｜主管看見另一個指標",
      "scene": "時間又過了一段。你展示錯誤下降，主管問為何速度從12變13分鐘。原改善目標仍未達成。先前已完成的成果仍保留，但目前的缺口尚未解決。",
      "choices": [
        {
          "text": "保留完整前後數據，分析重複輸入。",
          "anger": 2,
          "minutes": 90,
          "next": "improve",
          "feedback": "前後數據已核對，找到重複輸入。",
          "grant": [
            "measure"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -9,
            "collaboration": 3,
            "confidence": 30
          }
        },
        {
          "text": "請同事分段記錄耗時及必要控制。",
          "anger": 2,
          "minutes": 120,
          "next": "improve",
          "feedback": "比較基礎及瓶頸已確認。",
          "grant": [
            "measure"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": 5,
            "collaboration": 3,
            "confidence": 30
          }
        },
        {
          "text": "延續原做法，暫不處理剩餘缺口。",
          "anger": 8,
          "minutes": 30,
          "next": "measure_path3",
          "feedback": "再一次遇到相同障礙。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 25,
            "pressure": 19,
            "collaboration": -9,
            "confidence": -14
          }
        }
      ]
    },
    "measure_path4": {
      "title": "增加樣本後仍偏慢",
      "scene": "第二輪確認13分鐘並非偶發，重複輸入確實是瓶頸。\n\n已確認重複輸入造成額外時間，不能移除必要品質控制。",
      "choices": [
        {
          "text": "移除經確認非必要的重複輸入，重做三人操作與同類20筆驗證。",
          "anger": 0,
          "minutes": 240,
          "next": "improve_path1",
          "feedback": "平均8分鐘、錯誤1筆，無新增積壓；三人仍可獨立操作。",
          "grant": [
            "improve",
            "adopt"
          ],
          "drop": [],
          "effects": {
            "anger": 0,
            "pressure": -13,
            "collaboration": 42,
            "confidence": 56
          }
        },
        {
          "text": "調整資訊呈現與欄位帶入，保留控制點並重新驗證。",
          "anger": 2,
          "minutes": 300,
          "next": "improve_path2",
          "feedback": "代表性驗證平均8分鐘、錯誤1筆，無新增積壓。",
          "grant": [
            "improve",
            "adopt"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -4,
            "collaboration": 42,
            "confidence": 56
          }
        },
        {
          "text": "只測最快的幾筆來證明速度提升。",
          "anger": 10,
          "minutes": 90,
          "next": "improve_path3",
          "feedback": "取樣不具可比性，需要重新驗證。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 21,
            "pressure": 15,
            "collaboration": -4,
            "confidence": -22
          }
        },
        {
          "text": "先以品質優先取得短期試跑同意，速度改善留待下一輪。",
          "anger": 5,
          "minutes": 180,
          "next": "improve_path4",
          "feedback": "短期安排不等於原目標完成。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 11,
            "pressure": 8,
            "collaboration": -4,
            "confidence": -4
          }
        }
      ]
    },
    "improve": {
      "title": "第二輪改善",
      "scene": "已確認重複輸入造成額外時間，不能移除必要品質控制。",
      "choices": [
        {
          "text": "移除經確認非必要的重複輸入，重做三人操作與同類20筆驗證。",
          "anger": 0,
          "minutes": 240,
          "next": "improve_path1",
          "feedback": "平均8分鐘、錯誤1筆，無新增積壓；三人仍可獨立操作。",
          "grant": [
            "improve",
            "adopt"
          ],
          "drop": [],
          "effects": {
            "anger": 0,
            "pressure": -13,
            "collaboration": 42,
            "confidence": 56
          }
        },
        {
          "text": "調整資訊呈現與欄位帶入，保留控制點並重新驗證。",
          "anger": 2,
          "minutes": 300,
          "next": "improve_path2",
          "feedback": "代表性驗證平均8分鐘、錯誤1筆，無新增積壓。",
          "grant": [
            "improve",
            "adopt"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -4,
            "collaboration": 42,
            "confidence": 56
          }
        },
        {
          "text": "只測最快的幾筆來證明速度提升。",
          "anger": 10,
          "minutes": 90,
          "next": "improve_path3",
          "feedback": "取樣不具可比性，需要重新驗證。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 21,
            "pressure": 15,
            "collaboration": -4,
            "confidence": -22
          }
        },
        {
          "text": "先以品質優先取得短期試跑同意，速度改善留待下一輪。",
          "anger": 5,
          "minutes": 180,
          "next": "improve_path4",
          "feedback": "短期安排不等於原目標完成。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 11,
            "pressure": 8,
            "collaboration": -4,
            "confidence": -4
          }
        }
      ]
    },
    "improve_path1": {
      "title": "第二輪實測達標",
      "scene": "移除非必要重複輸入後，三人仍能獨立操作；20筆平均8分鐘、錯誤1筆、無新增積壓。\n\n三人能獨立操作；同類各20筆前後比較平均12降至8分鐘、錯誤4降至1筆、無新增積壓。",
      "choices": [
        {
          "text": "交付完整驗收紀錄、樣本限制及後續觀察安排。",
          "anger": 0,
          "minutes": 25,
          "next": "done",
          "feedback": "實際改善及交付完成。",
          "grant": [
            "deliver"
          ],
          "drop": [],
          "ending": "你交付完整前後數據、三人操作及積壓紀錄，並安排後續觀察。",
          "effects": {
            "anger": 0,
            "pressure": -9,
            "collaboration": 7,
            "confidence": 23
          }
        },
        {
          "text": "在例會展示前後數據和實際操作，確認接收與持續觀察。",
          "anger": 0,
          "minutes": 40,
          "next": "done",
          "feedback": "完整成果已交付。",
          "grant": [
            "deliver"
          ],
          "drop": [],
          "ending": "你展示實際操作與前後數據，主管確認改善已完成，持續觀察另有安排。",
          "effects": {
            "anger": 0,
            "pressure": -9,
            "collaboration": 7,
            "confidence": 20
          }
        },
        {
          "text": "只報告時間縮短33%，不附品質及採用證據。",
          "anger": 7,
          "minutes": 20,
          "next": "deliver_path3",
          "feedback": "驗收證據不完整。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 15,
            "pressure": 11,
            "collaboration": -4,
            "confidence": -22
          }
        },
        {
          "text": "再做一份漂亮的成果簡報，不先交付現有證據。",
          "anger": 4,
          "minutes": 60,
          "next": "deliver_path4",
          "feedback": "多做簡報尚未完成驗收交接。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 8,
            "pressure": 6,
            "collaboration": -4,
            "confidence": -4
          }
        }
      ]
    },
    "improve_path2": {
      "title": "資訊帶入改善效率",
      "scene": "保留必要控制後調整欄位帶入，完整重測得到8分鐘、1筆錯誤，沒有新增積壓。\n\n三人能獨立操作；同類各20筆前後比較平均12降至8分鐘、錯誤4降至1筆、無新增積壓。",
      "choices": [
        {
          "text": "交付完整驗收紀錄、樣本限制及後續觀察安排。",
          "anger": 0,
          "minutes": 25,
          "next": "done",
          "feedback": "實際改善及交付完成。",
          "grant": [
            "deliver"
          ],
          "drop": [],
          "ending": "你交付完整前後數據、三人操作及積壓紀錄，並安排後續觀察。",
          "effects": {
            "anger": 0,
            "pressure": -9,
            "collaboration": 7,
            "confidence": 23
          }
        },
        {
          "text": "在例會展示前後數據和實際操作，確認接收與持續觀察。",
          "anger": 0,
          "minutes": 40,
          "next": "done",
          "feedback": "完整成果已交付。",
          "grant": [
            "deliver"
          ],
          "drop": [],
          "ending": "你展示實際操作與前後數據，主管確認改善已完成，持續觀察另有安排。",
          "effects": {
            "anger": 0,
            "pressure": -9,
            "collaboration": 7,
            "confidence": 20
          }
        },
        {
          "text": "只報告時間縮短33%，不附品質及採用證據。",
          "anger": 7,
          "minutes": 20,
          "next": "deliver_path3",
          "feedback": "驗收證據不完整。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 15,
            "pressure": 11,
            "collaboration": -4,
            "confidence": -22
          }
        },
        {
          "text": "再做一份漂亮的成果簡報，不先交付現有證據。",
          "anger": 4,
          "minutes": 60,
          "next": "deliver_path4",
          "feedback": "多做簡報尚未完成驗收交接。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 8,
            "pressure": 6,
            "collaboration": -4,
            "confidence": -4
          }
        }
      ]
    },
    "improve_path3": {
      "title": "最快幾筆不能代表全部",
      "scene": "你挑出的快速案例與舊版平均不可比，現場仍缺代表性驗證。",
      "choices": [
        {
          "text": "修正重複輸入並完整重測同類20筆。",
          "anger": 1,
          "minutes": 240,
          "next": "deliver",
          "feedback": "平均8分鐘、錯誤1筆，無新增積壓；三人仍可獨立操作。",
          "grant": [
            "improve",
            "adopt"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -4,
            "collaboration": 42,
            "confidence": 53
          }
        },
        {
          "text": "保留控制點，調整欄位後重新驗證。",
          "anger": 2,
          "minutes": 300,
          "next": "deliver",
          "feedback": "代表性驗證平均8分鐘、錯誤1筆，無新增積壓。",
          "grant": [
            "improve",
            "adopt"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -4,
            "collaboration": 42,
            "confidence": 56
          }
        },
        {
          "text": "再挑選幾筆速度最快的紀錄。",
          "anger": 10,
          "minutes": 90,
          "next": "improve_path3_again",
          "feedback": "未解除目前的工作障礙。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 21,
            "pressure": 15,
            "collaboration": -4,
            "confidence": -22
          }
        },
        {
          "text": "改用最佳單筆時間回報。",
          "anger": 12,
          "minutes": 90,
          "next": "improve_path3_again",
          "feedback": "問題仍未解決，時間持續流失。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 25,
            "pressure": 18,
            "collaboration": -4,
            "confidence": -25
          }
        }
      ]
    },
    "improve_path3_again": {
      "title": "再次遇到阻礙｜最快幾筆不能代表全部",
      "scene": "時間又過了一段。你挑出的快速案例與舊版平均不可比，現場仍缺代表性驗證。先前已完成的成果仍保留，但目前的缺口尚未解決。",
      "choices": [
        {
          "text": "修正重複輸入並完整重測同類20筆。",
          "anger": 1,
          "minutes": 240,
          "next": "deliver",
          "feedback": "平均8分鐘、錯誤1筆，無新增積壓；三人仍可獨立操作。",
          "grant": [
            "improve",
            "adopt"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -4,
            "collaboration": 42,
            "confidence": 53
          }
        },
        {
          "text": "保留控制點，調整欄位後重新驗證。",
          "anger": 2,
          "minutes": 300,
          "next": "deliver",
          "feedback": "代表性驗證平均8分鐘、錯誤1筆，無新增積壓。",
          "grant": [
            "improve",
            "adopt"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -4,
            "collaboration": 42,
            "confidence": 56
          }
        },
        {
          "text": "延續原做法，暫不處理剩餘缺口。",
          "anger": 8,
          "minutes": 30,
          "next": "improve_path3",
          "feedback": "再一次遇到相同障礙。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 25,
            "pressure": 19,
            "collaboration": -9,
            "confidence": -14
          }
        }
      ]
    },
    "improve_path4": {
      "title": "短期試跑，不是結案",
      "scene": "主管同意暫時品質優先，但速度目標未取消。重複輸入仍須改善。",
      "choices": [
        {
          "text": "修正重複輸入，完整重新驗證。",
          "anger": 1,
          "minutes": 240,
          "next": "deliver",
          "feedback": "平均8分鐘、錯誤1筆，無新增積壓；三人仍可獨立操作。",
          "grant": [
            "improve",
            "adopt"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -4,
            "collaboration": 42,
            "confidence": 56
          }
        },
        {
          "text": "保留必要控制，調整欄位並測量。",
          "anger": 2,
          "minutes": 300,
          "next": "deliver",
          "feedback": "代表性驗證平均8分鐘、錯誤1筆，無新增積壓。",
          "grant": [
            "improve",
            "adopt"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -13,
            "collaboration": 42,
            "confidence": 53
          }
        },
        {
          "text": "維持短期試跑，暫不改善速度。",
          "anger": 5,
          "minutes": 180,
          "next": "improve_path4_again",
          "feedback": "未解除目前的工作障礙。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 11,
            "pressure": 13,
            "collaboration": -4,
            "confidence": -4
          }
        },
        {
          "text": "以試跑同意當成完成依據。",
          "anger": 7,
          "minutes": 180,
          "next": "improve_path4_again",
          "feedback": "問題仍未解決，時間持續流失。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 15,
            "pressure": 11,
            "collaboration": -4,
            "confidence": -4
          }
        }
      ]
    },
    "improve_path4_again": {
      "title": "再次遇到阻礙｜短期試跑，不是結案",
      "scene": "時間又過了一段。主管同意暫時品質優先，但速度目標未取消。重複輸入仍須改善。先前已完成的成果仍保留，但目前的缺口尚未解決。",
      "choices": [
        {
          "text": "修正重複輸入，完整重新驗證。",
          "anger": 1,
          "minutes": 240,
          "next": "deliver",
          "feedback": "平均8分鐘、錯誤1筆，無新增積壓；三人仍可獨立操作。",
          "grant": [
            "improve",
            "adopt"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -4,
            "collaboration": 42,
            "confidence": 56
          }
        },
        {
          "text": "保留必要控制，調整欄位並測量。",
          "anger": 2,
          "minutes": 300,
          "next": "deliver",
          "feedback": "代表性驗證平均8分鐘、錯誤1筆，無新增積壓。",
          "grant": [
            "improve",
            "adopt"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -13,
            "collaboration": 42,
            "confidence": 53
          }
        },
        {
          "text": "延續原做法，暫不處理剩餘缺口。",
          "anger": 8,
          "minutes": 30,
          "next": "improve_path4",
          "feedback": "再一次遇到相同障礙。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 25,
            "pressure": 19,
            "collaboration": -9,
            "confidence": -14
          }
        }
      ]
    },
    "deliver": {
      "title": "驗收交付",
      "scene": "三人能獨立操作；同類各20筆前後比較平均12降至8分鐘、錯誤4降至1筆、無新增積壓。",
      "choices": [
        {
          "text": "交付完整驗收紀錄、樣本限制及後續觀察安排。",
          "anger": 0,
          "minutes": 25,
          "next": "done",
          "feedback": "實際改善及交付完成。",
          "grant": [
            "deliver"
          ],
          "drop": [],
          "ending": "你交付完整前後數據、三人操作及積壓紀錄，並安排後續觀察。",
          "effects": {
            "anger": 0,
            "pressure": -9,
            "collaboration": 7,
            "confidence": 23
          }
        },
        {
          "text": "在例會展示前後數據和實際操作，確認接收與持續觀察。",
          "anger": 0,
          "minutes": 40,
          "next": "done",
          "feedback": "完整成果已交付。",
          "grant": [
            "deliver"
          ],
          "drop": [],
          "ending": "你展示實際操作與前後數據，主管確認改善已完成，持續觀察另有安排。",
          "effects": {
            "anger": 0,
            "pressure": -9,
            "collaboration": 7,
            "confidence": 20
          }
        },
        {
          "text": "只報告時間縮短33%，不附品質及採用證據。",
          "anger": 7,
          "minutes": 20,
          "next": "deliver_path3",
          "feedback": "驗收證據不完整。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 15,
            "pressure": 11,
            "collaboration": -4,
            "confidence": -22
          }
        },
        {
          "text": "再做一份漂亮的成果簡報，不先交付現有證據。",
          "anger": 4,
          "minutes": 60,
          "next": "deliver_path4",
          "feedback": "多做簡報尚未完成驗收交接。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 8,
            "pressure": 6,
            "collaboration": -4,
            "confidence": -4
          }
        }
      ]
    },
    "deliver_path3": {
      "title": "一個漂亮百分比還不夠",
      "scene": "時間縮短33%，但主管還需要確認錯誤、採用及積壓資料。",
      "choices": [
        {
          "text": "補齊全部驗收證據與觀察安排。",
          "anger": 1,
          "minutes": 25,
          "next": "done",
          "feedback": "實際改善及交付完成。",
          "grant": [
            "deliver"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -4,
            "collaboration": 7,
            "confidence": 23
          }
        },
        {
          "text": "直接展示完整數據及三人操作紀錄。",
          "anger": 2,
          "minutes": 40,
          "next": "done",
          "feedback": "完整成果已交付。",
          "grant": [
            "deliver"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -9,
            "collaboration": 7,
            "confidence": 20
          }
        },
        {
          "text": "繼續只強調時間縮短。",
          "anger": 7,
          "minutes": 20,
          "next": "deliver_path3_again",
          "feedback": "未解除目前的工作障礙。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 15,
            "pressure": 11,
            "collaboration": -4,
            "confidence": -4
          }
        },
        {
          "text": "請主管先接受單一指標。",
          "anger": 9,
          "minutes": 20,
          "next": "deliver_path3_again",
          "feedback": "問題仍未解決，時間持續流失。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 19,
            "pressure": 14,
            "collaboration": -4,
            "confidence": -22
          }
        }
      ]
    },
    "deliver_path3_again": {
      "title": "再次遇到阻礙｜一個漂亮百分比還不夠",
      "scene": "時間又過了一段。時間縮短33%，但主管還需要確認錯誤、採用及積壓資料。先前已完成的成果仍保留，但目前的缺口尚未解決。",
      "choices": [
        {
          "text": "補齊全部驗收證據與觀察安排。",
          "anger": 1,
          "minutes": 25,
          "next": "done",
          "feedback": "實際改善及交付完成。",
          "grant": [
            "deliver"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -4,
            "collaboration": 7,
            "confidence": 23
          }
        },
        {
          "text": "直接展示完整數據及三人操作紀錄。",
          "anger": 2,
          "minutes": 40,
          "next": "done",
          "feedback": "完整成果已交付。",
          "grant": [
            "deliver"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -9,
            "collaboration": 7,
            "confidence": 20
          }
        },
        {
          "text": "延續原做法，暫不處理剩餘缺口。",
          "anger": 8,
          "minutes": 30,
          "next": "deliver_path3",
          "feedback": "再一次遇到相同障礙。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 25,
            "pressure": 19,
            "collaboration": -9,
            "confidence": -14
          }
        }
      ]
    },
    "deliver_path4": {
      "title": "簡報做完，驗收還在等",
      "scene": "新簡報已完成，但現有證據未正式交接。\n\n簡報已經很漂亮，驗收還在門外排隊。",
      "choices": [
        {
          "text": "交付現有完整驗收紀錄。",
          "anger": 1,
          "minutes": 25,
          "next": "done",
          "feedback": "實際改善及交付完成。",
          "grant": [
            "deliver"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -9,
            "collaboration": 7,
            "confidence": 23
          }
        },
        {
          "text": "用短會確認成果與接收。",
          "anger": 2,
          "minutes": 40,
          "next": "done",
          "feedback": "完整成果已交付。",
          "grant": [
            "deliver"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -9,
            "collaboration": 7,
            "confidence": 20
          }
        },
        {
          "text": "再調整簡報版面。",
          "anger": 5,
          "minutes": 60,
          "next": "deliver_path4_again",
          "feedback": "未解除目前的工作障礙。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 11,
            "pressure": 8,
            "collaboration": -4,
            "confidence": -4
          }
        },
        {
          "text": "等下次會議才交付。",
          "anger": 7,
          "minutes": 60,
          "next": "deliver_path4_again",
          "feedback": "問題仍未解決，時間持續流失。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 15,
            "pressure": 16,
            "collaboration": -4,
            "confidence": -4
          }
        }
      ]
    },
    "deliver_path4_again": {
      "title": "再次遇到阻礙｜簡報做完，驗收還在等",
      "scene": "時間又過了一段。新簡報已完成，但現有證據未正式交接。先前已完成的成果仍保留，但目前的缺口尚未解決。",
      "choices": [
        {
          "text": "交付現有完整驗收紀錄。",
          "anger": 1,
          "minutes": 25,
          "next": "done",
          "feedback": "實際改善及交付完成。",
          "grant": [
            "deliver"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -9,
            "collaboration": 7,
            "confidence": 23
          }
        },
        {
          "text": "用短會確認成果與接收。",
          "anger": 2,
          "minutes": 40,
          "next": "done",
          "feedback": "完整成果已交付。",
          "grant": [
            "deliver"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -9,
            "collaboration": 7,
            "confidence": 20
          }
        },
        {
          "text": "延續原做法，暫不處理剩餘缺口。",
          "anger": 8,
          "minutes": 30,
          "next": "deliver_path4",
          "feedback": "再一次遇到相同障礙。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 25,
            "pressure": 19,
            "collaboration": -9,
            "confidence": -14
          }
        }
      ]
    }
  },
  "id": "CH03",
  "version": "1.3",
  "status": "IMPLEMENTED",
  "initialAnger": 45,
  "openingTitle": "完成了？・星期一09:00",
  "opening": "兩週前，主管在例行會議當面交代你改善內部物品領用流程，目標是縮短處理時間、降低錯誤。上星期你回報已完成，今天主管去現場一看：小 A 還在用舊方式，小 B 說新表單會漏掉必要資料，小 C 根本不知道已改版。原本每筆約12分鐘的作業，現在仍差不多要12分鐘。主管把你找來：「你上星期不是說完成了嗎？怎麼大家還在用原來的方式？」",
  "confirmedRuleIds": [
    "MGR-011",
    "MGR-012",
    "MGR-013",
    "MGR-014",
    "MGR-015",
    "GAME-001",
    "GAME-003"
  ],
  "legacyVersion": "0.8",
  "validation": {
    "method": "bounded breadth-first state exploration using equivalent transition logic; not exhaustive if capped",
    "testedStates": 100000,
    "exhaustive": false,
    "reachedNodes": 38,
    "totalNodes": 38,
    "outcomes": {
      "win": 14338,
      "conditional": 5283
    },
    "examples": {
      "win": {
        "metrics": {
          "anger": 48,
          "pressure": 25,
          "collaboration": 85,
          "confidence": 92
        },
        "flags": 6
      },
      "conditional": {
        "metrics": {
          "anger": 57,
          "pressure": 34,
          "collaboration": 82,
          "confidence": 76
        },
        "flags": 6
      }
    },
    "storyGraphPreserved": true
  },
  "narrativeRule": "每個工作選項進入獨立情境；錯誤有實際後果及補救支線，僅在工作狀態一致時合流。",
  "endingText": "三位同事能獨立操作，平均時間由12降至8分鐘，錯誤由4降至1筆，無新增積壓。改善效果有實際驗收證據。",
  "initialMetrics": {
    "anger": 45,
    "pressure": 45,
    "collaboration": 45,
    "confidence": 40
  },
  "thresholds": {
    "anger": 100,
    "pressure": 100,
    "collaboration": 60,
    "confidence": 80
  }
};
