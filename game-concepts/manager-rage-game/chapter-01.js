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
      "scene": "目前只有約六成可用。明早會議不能使用未核實的數字。你先怎麼分配剩餘時間？\n\n報告檔案不少，但能上會議桌的內容只有六成。",
      "choices": [
        {
          "text": "先逐章清點缺漏及資料來源，再排補救時程。",
          "anger": 3,
          "minutes": 25,
          "next": "start_path1",
          "feedback": "取得完整缺漏清單。",
          "grant": [
            "inventory"
          ],
          "drop": [],
          "effects": {
            "anger": 3,
            "pressure": -9,
            "collaboration": 4,
            "confidence": 14
          }
        },
        {
          "text": "先找小 B 確認交件時間，再清查其他章節。",
          "anger": 5,
          "minutes": 40,
          "next": "start_path2",
          "feedback": "小 B 的時間已確認；你也完成清查，但整體安排較晚。",
          "grant": [
            "inventory"
          ],
          "drop": [],
          "effects": {
            "anger": 5,
            "pressure": -9,
            "collaboration": 4,
            "confidence": 14
          }
        },
        {
          "text": "先整理已有六成內容，待其餘資料到齊再查。",
          "anger": 10,
          "minutes": 45,
          "next": "start_path3",
          "feedback": "排版先完成，仍不知道全篇缺口；必須回到清查。",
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
          "text": "先核對會議必需內容，再逐章盤點資料缺漏。",
          "anger": 2,
          "minutes": 35,
          "next": "start_path4",
          "feedback": "清查以會議需求為基礎完成。",
          "grant": [
            "inventory"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -9,
            "collaboration": 4,
            "confidence": 17
          }
        }
      ]
    },
    "start_path1": {
      "title": "缺漏清單攤開",
      "scene": "你逐章核對，發現小 A 的數字與來源不一致，小 B 的章節空白。小 C 拿著已完成的部分問能否先交。\n\n小 A 兩筆數字需回查來源，小 B 尚未交件，小 C 個人部分已完成。你需保留全篇審閱時間。",
      "choices": [
        {
          "text": "三人平行處理，設定今晚收件及明早覆核的檢查點。",
          "anger": 0,
          "minutes": 20,
          "next": "plan_path1",
          "feedback": "各項工作已有期限與責任人。",
          "grant": [
            "schedule",
            "team"
          ],
          "drop": [],
          "effects": {
            "anger": 0,
            "pressure": -13,
            "collaboration": 50,
            "confidence": 9
          }
        },
        {
          "text": "請小 C 協助核對小 A 的來源，自己追小 B；約定共同交付。",
          "anger": 1,
          "minutes": 30,
          "next": "plan_path2",
          "feedback": "已確認支援分工與收件時點。",
          "grant": [
            "schedule",
            "team"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -13,
            "collaboration": 50,
            "confidence": 9
          }
        },
        {
          "text": "依章節順序逐一收件、逐一校對，最後統一安排。",
          "anger": 8,
          "minutes": 60,
          "next": "plan_path3",
          "feedback": "串行安排讓未收件章節無法排定；要重排。",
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
          "text": "先與主管確認必需範圍及最晚交付點，再協調三人。",
          "anger": 4,
          "minutes": 35,
          "next": "plan_path4",
          "feedback": "交付範圍與團隊時程已確認。",
          "grant": [
            "schedule",
            "team"
          ],
          "drop": [],
          "effects": {
            "anger": 4,
            "pressure": -13,
            "collaboration": 46,
            "confidence": 6
          }
        }
      ]
    },
    "start_path2": {
      "title": "先找到小 B",
      "scene": "小 B 說還有兩張表需要整理。你取得預計交件時間後，回頭清查全篇，發現小 A 的兩筆錯誤。\n\n小 A 兩筆數字需回查來源，小 B 尚未交件，小 C 個人部分已完成。你需保留全篇審閱時間。",
      "choices": [
        {
          "text": "三人平行處理，設定今晚收件及明早覆核的檢查點。",
          "anger": 0,
          "minutes": 20,
          "next": "plan_path1",
          "feedback": "各項工作已有期限與責任人。",
          "grant": [
            "schedule",
            "team"
          ],
          "drop": [],
          "effects": {
            "anger": 0,
            "pressure": -13,
            "collaboration": 50,
            "confidence": 9
          }
        },
        {
          "text": "請小 C 協助核對小 A 的來源，自己追小 B；約定共同交付。",
          "anger": 1,
          "minutes": 30,
          "next": "plan_path2",
          "feedback": "已確認支援分工與收件時點。",
          "grant": [
            "schedule",
            "team"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -13,
            "collaboration": 50,
            "confidence": 9
          }
        },
        {
          "text": "依章節順序逐一收件、逐一校對，最後統一安排。",
          "anger": 8,
          "minutes": 60,
          "next": "plan_path3",
          "feedback": "串行安排讓未收件章節無法排定；要重排。",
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
          "text": "先與主管確認必需範圍及最晚交付點，再協調三人。",
          "anger": 4,
          "minutes": 35,
          "next": "plan_path4",
          "feedback": "交付範圍與團隊時程已確認。",
          "grant": [
            "schedule",
            "team"
          ],
          "drop": [],
          "effects": {
            "anger": 4,
            "pressure": -13,
            "collaboration": 46,
            "confidence": 6
          }
        }
      ]
    },
    "start_path3": {
      "title": "排版完成，內容還是空的",
      "scene": "你整理好六成內容，小 C 問：「剩下的要留白嗎？」你才發現未確認缺件及來源。\n\n版面已經像正式報告，內容卻還在等人。",
      "choices": [
        {
          "text": "先盤點每章缺漏與來源，列出責任人。",
          "anger": 3,
          "minutes": 25,
          "next": "plan",
          "feedback": "取得完整缺漏清單。",
          "grant": [
            "inventory"
          ],
          "drop": [],
          "effects": {
            "anger": 3,
            "pressure": -9,
            "collaboration": 4,
            "confidence": 14
          }
        },
        {
          "text": "先找小 B 確認交件，再核對其他章節。",
          "anger": 5,
          "minutes": 40,
          "next": "plan",
          "feedback": "小 B 的時間已確認；你也完成清查，但整體安排較晚。",
          "grant": [
            "inventory"
          ],
          "drop": [],
          "effects": {
            "anger": 5,
            "pressure": -9,
            "collaboration": 4,
            "confidence": 17
          }
        },
        {
          "text": "繼續整理已完成部分，暫不清查。",
          "anger": 10,
          "minutes": 45,
          "next": "start_path3_again",
          "feedback": "未解除目前的工作障礙。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 27,
            "pressure": 20,
            "collaboration": -4,
            "confidence": -9
          }
        },
        {
          "text": "等資料全部到齊才開始清查。",
          "anger": 12,
          "minutes": 45,
          "next": "start_path3_again",
          "feedback": "問題仍未解決，時間持續流失。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 25,
            "pressure": 23,
            "collaboration": -4,
            "confidence": -4
          }
        }
      ]
    },
    "start_path3_again": {
      "title": "再次遇到阻礙｜排版完成，內容還是空的",
      "scene": "時間又過了一段。你整理好六成內容，小 C 問：「剩下的要留白嗎？」你才發現未確認缺件及來源。先前已完成的成果仍保留，但目前的缺口尚未解決。",
      "choices": [
        {
          "text": "先盤點每章缺漏與來源，列出責任人。",
          "anger": 3,
          "minutes": 25,
          "next": "plan",
          "feedback": "取得完整缺漏清單。",
          "grant": [
            "inventory"
          ],
          "drop": [],
          "effects": {
            "anger": 3,
            "pressure": -9,
            "collaboration": 4,
            "confidence": 14
          }
        },
        {
          "text": "先找小 B 確認交件，再核對其他章節。",
          "anger": 5,
          "minutes": 40,
          "next": "plan",
          "feedback": "小 B 的時間已確認；你也完成清查，但整體安排較晚。",
          "grant": [
            "inventory"
          ],
          "drop": [],
          "effects": {
            "anger": 5,
            "pressure": -9,
            "collaboration": 4,
            "confidence": 17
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
      "title": "從會議需求倒推",
      "scene": "你核對明早議程，標出會議必需的數據與章節，確認目前缺口。\n\n小 A 兩筆數字需回查來源，小 B 尚未交件，小 C 個人部分已完成。你需保留全篇審閱時間。",
      "choices": [
        {
          "text": "三人平行處理，設定今晚收件及明早覆核的檢查點。",
          "anger": 0,
          "minutes": 20,
          "next": "plan_path1",
          "feedback": "各項工作已有期限與責任人。",
          "grant": [
            "schedule",
            "team"
          ],
          "drop": [],
          "effects": {
            "anger": 0,
            "pressure": -13,
            "collaboration": 50,
            "confidence": 9
          }
        },
        {
          "text": "請小 C 協助核對小 A 的來源，自己追小 B；約定共同交付。",
          "anger": 1,
          "minutes": 30,
          "next": "plan_path2",
          "feedback": "已確認支援分工與收件時點。",
          "grant": [
            "schedule",
            "team"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -13,
            "collaboration": 50,
            "confidence": 9
          }
        },
        {
          "text": "依章節順序逐一收件、逐一校對，最後統一安排。",
          "anger": 8,
          "minutes": 60,
          "next": "plan_path3",
          "feedback": "串行安排讓未收件章節無法排定；要重排。",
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
          "text": "先與主管確認必需範圍及最晚交付點，再協調三人。",
          "anger": 4,
          "minutes": 35,
          "next": "plan_path4",
          "feedback": "交付範圍與團隊時程已確認。",
          "grant": [
            "schedule",
            "team"
          ],
          "drop": [],
          "effects": {
            "anger": 4,
            "pressure": -13,
            "collaboration": 46,
            "confidence": 6
          }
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
          "next": "plan_path1",
          "feedback": "各項工作已有期限與責任人。",
          "grant": [
            "schedule",
            "team"
          ],
          "drop": [],
          "effects": {
            "anger": 0,
            "pressure": -13,
            "collaboration": 50,
            "confidence": 9
          }
        },
        {
          "text": "請小 C 協助核對小 A 的來源，自己追小 B；約定共同交付。",
          "anger": 1,
          "minutes": 30,
          "next": "plan_path2",
          "feedback": "已確認支援分工與收件時點。",
          "grant": [
            "schedule",
            "team"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -13,
            "collaboration": 50,
            "confidence": 9
          }
        },
        {
          "text": "依章節順序逐一收件、逐一校對，最後統一安排。",
          "anger": 8,
          "minutes": 60,
          "next": "plan_path3",
          "feedback": "串行安排讓未收件章節無法排定；要重排。",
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
          "text": "先與主管確認必需範圍及最晚交付點，再協調三人。",
          "anger": 4,
          "minutes": 35,
          "next": "plan_path4",
          "feedback": "交付範圍與團隊時程已確認。",
          "grant": [
            "schedule",
            "team"
          ],
          "drop": [],
          "effects": {
            "anger": 4,
            "pressure": -13,
            "collaboration": 46,
            "confidence": 6
          }
        }
      ]
    },
    "plan_path1": {
      "title": "三個人同時動起來",
      "scene": "小 A 回查來源，小 B 補件，小 C 協助整理。你留出今晚收件及明早覆核的時間。\n\n小 A 提供來源資料，小 B 還需整理部分內容。小 C 可支援，但不能代替原作者確認數字。",
      "choices": [
        {
          "text": "請小 A 核實兩筆數字，並與小 B 同步補件；確認來源與作者覆核。",
          "anger": 0,
          "minutes": 150,
          "next": "fix_path1",
          "feedback": "兩筆錯誤修正、遲交章節取得。",
          "grant": [
            "correct",
            "receive"
          ],
          "drop": [],
          "effects": {
            "anger": 0,
            "pressure": -4,
            "collaboration": 25,
            "confidence": 43
          }
        },
        {
          "text": "自己先用來源重算，再請小 A 覆核；請小 C 協助小 B 整理。",
          "anger": 2,
          "minutes": 120,
          "next": "fix_path2",
          "feedback": "共同補件及作者核對完成。",
          "grant": [
            "correct",
            "receive"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -13,
            "collaboration": 21,
            "confidence": 43
          }
        },
        {
          "text": "先將疑似正確的數字填入，等小 A 有空再確認。",
          "anger": 9,
          "minutes": 60,
          "next": "fix_path3",
          "feedback": "數字仍未核實，必須重新確認。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 19,
            "pressure": 14,
            "collaboration": -4,
            "confidence": -22
          }
        },
        {
          "text": "若小 B 無法按時補齊，取得主管對會議範圍調整的授權，核實保留內容及小 A 數字。",
          "anger": 5,
          "minutes": 110,
          "next": "fix_path4",
          "feedback": "授權範圍內內容已取得，延後責任已記錄。",
          "grant": [
            "correct",
            "receive"
          ],
          "drop": [],
          "effects": {
            "anger": 5,
            "pressure": -4,
            "collaboration": 21,
            "confidence": 40
          }
        }
      ]
    },
    "plan_path2": {
      "title": "小 C 加入共同交付",
      "scene": "小 C 原本準備單獨交件，聽完安排後同意支援小 A，你則追蹤小 B。\n\n小 A 提供來源資料，小 B 還需整理部分內容。小 C 可支援，但不能代替原作者確認數字。",
      "choices": [
        {
          "text": "請小 A 核實兩筆數字，並與小 B 同步補件；確認來源與作者覆核。",
          "anger": 0,
          "minutes": 150,
          "next": "fix_path1",
          "feedback": "兩筆錯誤修正、遲交章節取得。",
          "grant": [
            "correct",
            "receive"
          ],
          "drop": [],
          "effects": {
            "anger": 0,
            "pressure": -4,
            "collaboration": 25,
            "confidence": 43
          }
        },
        {
          "text": "自己先用來源重算，再請小 A 覆核；請小 C 協助小 B 整理。",
          "anger": 2,
          "minutes": 120,
          "next": "fix_path2",
          "feedback": "共同補件及作者核對完成。",
          "grant": [
            "correct",
            "receive"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -13,
            "collaboration": 21,
            "confidence": 43
          }
        },
        {
          "text": "先將疑似正確的數字填入，等小 A 有空再確認。",
          "anger": 9,
          "minutes": 60,
          "next": "fix_path3",
          "feedback": "數字仍未核實，必須重新確認。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 19,
            "pressure": 14,
            "collaboration": -4,
            "confidence": -22
          }
        },
        {
          "text": "若小 B 無法按時補齊，取得主管對會議範圍調整的授權，核實保留內容及小 A 數字。",
          "anger": 5,
          "minutes": 110,
          "next": "fix_path4",
          "feedback": "授權範圍內內容已取得，延後責任已記錄。",
          "grant": [
            "correct",
            "receive"
          ],
          "drop": [],
          "effects": {
            "anger": 5,
            "pressure": -4,
            "collaboration": 21,
            "confidence": 40
          }
        }
      ]
    },
    "plan_path3": {
      "title": "等完一章又一章",
      "scene": "小 A 還在查資料，小 B 不知道你何時需要章節，小 C 已準備離開。串行收件讓剩餘工作無法安排。\n\n大家都在忙，只是沒有在同一個時程上忙。",
      "choices": [
        {
          "text": "重新安排平行補件與共同覆核時段。",
          "anger": 1,
          "minutes": 20,
          "next": "fix",
          "feedback": "各項工作已有期限與責任人。",
          "grant": [
            "schedule",
            "team"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -4,
            "collaboration": 50,
            "confidence": 9
          }
        },
        {
          "text": "先確認會議範圍，再安排三人的交付時點。",
          "anger": 2,
          "minutes": 30,
          "next": "fix",
          "feedback": "已確認支援分工與收件時點。",
          "grant": [
            "schedule",
            "team"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -13,
            "collaboration": 46,
            "confidence": 6
          }
        },
        {
          "text": "繼續依章節順序等候。",
          "anger": 8,
          "minutes": 60,
          "next": "plan_path3_again",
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
          "text": "先把小 C 的部分獨立交出。",
          "anger": 10,
          "minutes": 60,
          "next": "plan_path3_again",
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
    "plan_path3_again": {
      "title": "再次遇到阻礙｜等完一章又一章",
      "scene": "時間又過了一段。小 A 還在查資料，小 B 不知道你何時需要章節，小 C 已準備離開。串行收件讓剩餘工作無法安排。先前已完成的成果仍保留，但目前的缺口尚未解決。",
      "choices": [
        {
          "text": "重新安排平行補件與共同覆核時段。",
          "anger": 1,
          "minutes": 20,
          "next": "fix",
          "feedback": "各項工作已有期限與責任人。",
          "grant": [
            "schedule",
            "team"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -4,
            "collaboration": 50,
            "confidence": 9
          }
        },
        {
          "text": "先確認會議範圍，再安排三人的交付時點。",
          "anger": 2,
          "minutes": 30,
          "next": "fix",
          "feedback": "已確認支援分工與收件時點。",
          "grant": [
            "schedule",
            "team"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -13,
            "collaboration": 46,
            "confidence": 6
          }
        },
        {
          "text": "延續原做法，暫不處理剩餘缺口。",
          "anger": 8,
          "minutes": 30,
          "next": "plan_path3",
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
    "plan_path4": {
      "title": "會議範圍確定",
      "scene": "主管確認會議必須使用的內容，你依此安排小 A、小 B 與小 C 的工作及覆核時段。\n\n小 A 提供來源資料，小 B 還需整理部分內容。小 C 可支援，但不能代替原作者確認數字。",
      "choices": [
        {
          "text": "請小 A 核實兩筆數字，並與小 B 同步補件；確認來源與作者覆核。",
          "anger": 0,
          "minutes": 150,
          "next": "fix_path1",
          "feedback": "兩筆錯誤修正、遲交章節取得。",
          "grant": [
            "correct",
            "receive"
          ],
          "drop": [],
          "effects": {
            "anger": 0,
            "pressure": -4,
            "collaboration": 25,
            "confidence": 43
          }
        },
        {
          "text": "自己先用來源重算，再請小 A 覆核；請小 C 協助小 B 整理。",
          "anger": 2,
          "minutes": 120,
          "next": "fix_path2",
          "feedback": "共同補件及作者核對完成。",
          "grant": [
            "correct",
            "receive"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -13,
            "collaboration": 21,
            "confidence": 43
          }
        },
        {
          "text": "先將疑似正確的數字填入，等小 A 有空再確認。",
          "anger": 9,
          "minutes": 60,
          "next": "fix_path3",
          "feedback": "數字仍未核實，必須重新確認。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 19,
            "pressure": 14,
            "collaboration": -4,
            "confidence": -22
          }
        },
        {
          "text": "若小 B 無法按時補齊，取得主管對會議範圍調整的授權，核實保留內容及小 A 數字。",
          "anger": 5,
          "minutes": 110,
          "next": "fix_path4",
          "feedback": "授權範圍內內容已取得，延後責任已記錄。",
          "grant": [
            "correct",
            "receive"
          ],
          "drop": [],
          "effects": {
            "anger": 5,
            "pressure": -4,
            "collaboration": 21,
            "confidence": 40
          }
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
          "next": "fix_path1",
          "feedback": "兩筆錯誤修正、遲交章節取得。",
          "grant": [
            "correct",
            "receive"
          ],
          "drop": [],
          "effects": {
            "anger": 0,
            "pressure": -4,
            "collaboration": 25,
            "confidence": 43
          }
        },
        {
          "text": "自己先用來源重算，再請小 A 覆核；請小 C 協助小 B 整理。",
          "anger": 2,
          "minutes": 120,
          "next": "fix_path2",
          "feedback": "共同補件及作者核對完成。",
          "grant": [
            "correct",
            "receive"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -13,
            "collaboration": 21,
            "confidence": 43
          }
        },
        {
          "text": "先將疑似正確的數字填入，等小 A 有空再確認。",
          "anger": 9,
          "minutes": 60,
          "next": "fix_path3",
          "feedback": "數字仍未核實，必須重新確認。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 19,
            "pressure": 14,
            "collaboration": -4,
            "confidence": -22
          }
        },
        {
          "text": "若小 B 無法按時補齊，取得主管對會議範圍調整的授權，核實保留內容及小 A 數字。",
          "anger": 5,
          "minutes": 110,
          "next": "fix_path4",
          "feedback": "授權範圍內內容已取得，延後責任已記錄。",
          "grant": [
            "correct",
            "receive"
          ],
          "drop": [],
          "effects": {
            "anger": 5,
            "pressure": -4,
            "collaboration": 21,
            "confidence": 40
          }
        }
      ]
    },
    "fix_path1": {
      "title": "兩筆數字都有來源",
      "scene": "小 A 提供修正來源，小 B 也補齊章節。你將作者確認的資料納入報告。\n\n所有約定章節已取得。需要確認全篇數字、口徑、前後矛盾及完整性，而非只合併檔案。",
      "choices": [
        {
          "text": "逐章通讀，交叉核對總表、圖表及來源，請作者修正並再次覆核。",
          "anger": 0,
          "minutes": 100,
          "next": "review_path1",
          "feedback": "全篇審閱及修正驗證完成。",
          "grant": [
            "review"
          ],
          "drop": [],
          "effects": {
            "anger": 0,
            "pressure": -9,
            "collaboration": 5,
            "confidence": 41
          }
        },
        {
          "text": "請小 C 平行核對總表，你通讀全篇並整合覆核結果。",
          "anger": 1,
          "minutes": 80,
          "next": "review_path2",
          "feedback": "全篇覆核及共同交付品質確認完成。",
          "grant": [
            "review"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -9,
            "collaboration": 9,
            "confidence": 41
          }
        },
        {
          "text": "以各作者已確認的章節為準，只核對目錄及格式。",
          "anger": 10,
          "minutes": 40,
          "next": "review_path3",
          "feedback": "交叉章節口徑尚未確認，需補審。",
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
          "text": "先發預覽給會議使用者，依回饋再安排全篇審閱。",
          "anger": 5,
          "minutes": 55,
          "next": "review_path4",
          "feedback": "預覽不是正式報告，仍須完成全篇審閱。",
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
    "fix_path2": {
      "title": "團隊把缺口補起來",
      "scene": "你重算兩筆數字，小 A 完成覆核；小 C 協助小 B 整理，三人的資料終於齊備。\n\n所有約定章節已取得。需要確認全篇數字、口徑、前後矛盾及完整性，而非只合併檔案。",
      "choices": [
        {
          "text": "逐章通讀，交叉核對總表、圖表及來源，請作者修正並再次覆核。",
          "anger": 0,
          "minutes": 100,
          "next": "review_path1",
          "feedback": "全篇審閱及修正驗證完成。",
          "grant": [
            "review"
          ],
          "drop": [],
          "effects": {
            "anger": 0,
            "pressure": -9,
            "collaboration": 5,
            "confidence": 41
          }
        },
        {
          "text": "請小 C 平行核對總表，你通讀全篇並整合覆核結果。",
          "anger": 1,
          "minutes": 80,
          "next": "review_path2",
          "feedback": "全篇覆核及共同交付品質確認完成。",
          "grant": [
            "review"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -9,
            "collaboration": 9,
            "confidence": 41
          }
        },
        {
          "text": "以各作者已確認的章節為準，只核對目錄及格式。",
          "anger": 10,
          "minutes": 40,
          "next": "review_path3",
          "feedback": "交叉章節口徑尚未確認，需補審。",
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
          "text": "先發預覽給會議使用者，依回饋再安排全篇審閱。",
          "anger": 5,
          "minutes": 55,
          "next": "review_path4",
          "feedback": "預覽不是正式報告，仍須完成全篇審閱。",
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
    "fix_path3": {
      "title": "看起來合理的數字",
      "scene": "小 A 看見草稿，指出其中一筆仍使用不同統計口徑。你不能把猜測當正式數據。",
      "choices": [
        {
          "text": "請小 A 回查兩筆來源，並同步取得小 B 的章節。",
          "anger": 1,
          "minutes": 150,
          "next": "review",
          "feedback": "兩筆錯誤修正、遲交章節取得。",
          "grant": [
            "correct",
            "receive"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -13,
            "collaboration": 25,
            "confidence": 40
          }
        },
        {
          "text": "自己重算後請小 A 覆核，安排小 C 協助補件。",
          "anger": 2,
          "minutes": 120,
          "next": "review",
          "feedback": "共同補件及作者核對完成。",
          "grant": [
            "correct",
            "receive"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -4,
            "collaboration": 21,
            "confidence": 43
          }
        },
        {
          "text": "先保留猜測值，等作者有空再確認。",
          "anger": 9,
          "minutes": 60,
          "next": "fix_path3_again",
          "feedback": "未解除目前的工作障礙。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 19,
            "pressure": 14,
            "collaboration": -4,
            "confidence": -22
          }
        },
        {
          "text": "把數字移到附錄，暫不查證。",
          "anger": 11,
          "minutes": 60,
          "next": "fix_path3_again",
          "feedback": "問題仍未解決，時間持續流失。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 23,
            "pressure": 22,
            "collaboration": -4,
            "confidence": -23
          }
        }
      ]
    },
    "fix_path3_again": {
      "title": "再次遇到阻礙｜看起來合理的數字",
      "scene": "時間又過了一段。小 A 看見草稿，指出其中一筆仍使用不同統計口徑。你不能把猜測當正式數據。先前已完成的成果仍保留，但目前的缺口尚未解決。",
      "choices": [
        {
          "text": "請小 A 回查兩筆來源，並同步取得小 B 的章節。",
          "anger": 1,
          "minutes": 150,
          "next": "review",
          "feedback": "兩筆錯誤修正、遲交章節取得。",
          "grant": [
            "correct",
            "receive"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -13,
            "collaboration": 25,
            "confidence": 40
          }
        },
        {
          "text": "自己重算後請小 A 覆核，安排小 C 協助補件。",
          "anger": 2,
          "minutes": 120,
          "next": "review",
          "feedback": "共同補件及作者核對完成。",
          "grant": [
            "correct",
            "receive"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -4,
            "collaboration": 21,
            "confidence": 43
          }
        },
        {
          "text": "延續原做法，暫不處理剩餘缺口。",
          "anger": 8,
          "minutes": 30,
          "next": "fix_path3",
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
    "fix_path4": {
      "title": "會議內容正式縮減",
      "scene": "小 B 確認部分非必要資料來不及。主管正式同意延後該部分，你記下責任與期限，核實所有保留內容。\n\n所有約定章節已取得。需要確認全篇數字、口徑、前後矛盾及完整性，而非只合併檔案。",
      "choices": [
        {
          "text": "逐章通讀，交叉核對總表、圖表及來源，請作者修正並再次覆核。",
          "anger": 0,
          "minutes": 100,
          "next": "review_path1",
          "feedback": "全篇審閱及修正驗證完成。",
          "grant": [
            "review"
          ],
          "drop": [],
          "effects": {
            "anger": 0,
            "pressure": -9,
            "collaboration": 5,
            "confidence": 41
          }
        },
        {
          "text": "請小 C 平行核對總表，你通讀全篇並整合覆核結果。",
          "anger": 1,
          "minutes": 80,
          "next": "review_path2",
          "feedback": "全篇覆核及共同交付品質確認完成。",
          "grant": [
            "review"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -9,
            "collaboration": 9,
            "confidence": 41
          }
        },
        {
          "text": "以各作者已確認的章節為準，只核對目錄及格式。",
          "anger": 10,
          "minutes": 40,
          "next": "review_path3",
          "feedback": "交叉章節口徑尚未確認，需補審。",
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
          "text": "先發預覽給會議使用者，依回饋再安排全篇審閱。",
          "anger": 5,
          "minutes": 55,
          "next": "review_path4",
          "feedback": "預覽不是正式報告，仍須完成全篇審閱。",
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
    "review": {
      "title": "全篇審閱",
      "scene": "所有約定章節已取得。需要確認全篇數字、口徑、前後矛盾及完整性，而非只合併檔案。",
      "choices": [
        {
          "text": "逐章通讀，交叉核對總表、圖表及來源，請作者修正並再次覆核。",
          "anger": 0,
          "minutes": 100,
          "next": "review_path1",
          "feedback": "全篇審閱及修正驗證完成。",
          "grant": [
            "review"
          ],
          "drop": [],
          "effects": {
            "anger": 0,
            "pressure": -9,
            "collaboration": 5,
            "confidence": 41
          }
        },
        {
          "text": "請小 C 平行核對總表，你通讀全篇並整合覆核結果。",
          "anger": 1,
          "minutes": 80,
          "next": "review_path2",
          "feedback": "全篇覆核及共同交付品質確認完成。",
          "grant": [
            "review"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -9,
            "collaboration": 9,
            "confidence": 41
          }
        },
        {
          "text": "以各作者已確認的章節為準，只核對目錄及格式。",
          "anger": 10,
          "minutes": 40,
          "next": "review_path3",
          "feedback": "交叉章節口徑尚未確認，需補審。",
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
          "text": "先發預覽給會議使用者，依回饋再安排全篇審閱。",
          "anger": 5,
          "minutes": 55,
          "next": "review_path4",
          "feedback": "預覽不是正式報告，仍須完成全篇審閱。",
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
    "review_path1": {
      "title": "全篇交叉核對",
      "scene": "你發現總表與其中一章口徑不同，請作者修正並再次覆核；整份約定內容現在一致。\n\n全篇已審閱。星期四16:00原期限已過，會議前仍須交付正式版本。",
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
          "drop": [],
          "ending": "會議使用者收到經覆核的正式報告，確認可供明早使用。",
          "effects": {
            "anger": 0,
            "pressure": -9,
            "collaboration": 7,
            "confidence": 18
          }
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
          "drop": [],
          "ending": "你當面確認正式版本及延後項目，接收者知道會議應使用哪些內容。",
          "effects": {
            "anger": 0,
            "pressure": -9,
            "collaboration": 7,
            "confidence": 21
          }
        },
        {
          "text": "先將各章節分別發出，等會議再確認使用版本。",
          "anger": 7,
          "minutes": 20,
          "next": "deliver_path3",
          "feedback": "缺少統一正式版本與接收確認。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 15,
            "pressure": 11,
            "collaboration": -20,
            "confidence": -4
          }
        },
        {
          "text": "再做一輪額外格式調整後才交付。",
          "anger": 3,
          "minutes": 35,
          "next": "deliver_path4",
          "feedback": "格式調整消耗時間，尚未正式交付。",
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
    "review_path2": {
      "title": "兩人平行覆核",
      "scene": "小 C 核對總表，你逐章閱讀。兩人交換結果，修正了跨章節不一致。\n\n全篇已審閱。星期四16:00原期限已過，會議前仍須交付正式版本。",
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
          "drop": [],
          "ending": "會議使用者收到經覆核的正式報告，確認可供明早使用。",
          "effects": {
            "anger": 0,
            "pressure": -9,
            "collaboration": 7,
            "confidence": 18
          }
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
          "drop": [],
          "ending": "你當面確認正式版本及延後項目，接收者知道會議應使用哪些內容。",
          "effects": {
            "anger": 0,
            "pressure": -9,
            "collaboration": 7,
            "confidence": 21
          }
        },
        {
          "text": "先將各章節分別發出，等會議再確認使用版本。",
          "anger": 7,
          "minutes": 20,
          "next": "deliver_path3",
          "feedback": "缺少統一正式版本與接收確認。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 15,
            "pressure": 11,
            "collaboration": -20,
            "confidence": -4
          }
        },
        {
          "text": "再做一輪額外格式調整後才交付。",
          "anger": 3,
          "minutes": 35,
          "next": "deliver_path4",
          "feedback": "格式調整消耗時間，尚未正式交付。",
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
    "review_path3": {
      "title": "目錄對了，數字不對",
      "scene": "你只核對格式，會議使用者試讀時發現總表與章節數字不同。需要補做全篇覆核。\n\n目錄沒問題，數字倒是各有各的想法。",
      "choices": [
        {
          "text": "通讀全篇並交叉核對來源、總表與章節。",
          "anger": 1,
          "minutes": 100,
          "next": "deliver",
          "feedback": "全篇審閱及修正驗證完成。",
          "grant": [
            "review"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -9,
            "collaboration": 5,
            "confidence": 41
          }
        },
        {
          "text": "請小 C 平行核對總表，你完成全篇覆核。",
          "anger": 2,
          "minutes": 80,
          "next": "deliver",
          "feedback": "全篇覆核及共同交付品質確認完成。",
          "grant": [
            "review"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -9,
            "collaboration": 9,
            "confidence": 41
          }
        },
        {
          "text": "請作者自行確認各自章節即可。",
          "anger": 10,
          "minutes": 40,
          "next": "review_path3_again",
          "feedback": "未解除目前的工作障礙。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 21,
            "pressure": 15,
            "collaboration": -21,
            "confidence": -4
          }
        },
        {
          "text": "先修正被指出的一處，其他章節不再查。",
          "anger": 12,
          "minutes": 40,
          "next": "review_path3_again",
          "feedback": "問題仍未解決，時間持續流失。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 31,
            "pressure": 18,
            "collaboration": -4,
            "confidence": -9
          }
        }
      ]
    },
    "review_path3_again": {
      "title": "再次遇到阻礙｜目錄對了，數字不對",
      "scene": "時間又過了一段。你只核對格式，會議使用者試讀時發現總表與章節數字不同。需要補做全篇覆核。先前已完成的成果仍保留，但目前的缺口尚未解決。",
      "choices": [
        {
          "text": "通讀全篇並交叉核對來源、總表與章節。",
          "anger": 1,
          "minutes": 100,
          "next": "deliver",
          "feedback": "全篇審閱及修正驗證完成。",
          "grant": [
            "review"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -9,
            "collaboration": 5,
            "confidence": 41
          }
        },
        {
          "text": "請小 C 平行核對總表，你完成全篇覆核。",
          "anger": 2,
          "minutes": 80,
          "next": "deliver",
          "feedback": "全篇覆核及共同交付品質確認完成。",
          "grant": [
            "review"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -9,
            "collaboration": 9,
            "confidence": 41
          }
        },
        {
          "text": "延續原做法，暫不處理剩餘缺口。",
          "anger": 8,
          "minutes": 30,
          "next": "review_path3",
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
    "review_path4": {
      "title": "預覽引來追問",
      "scene": "會議使用者收到預覽，問起兩個章節的統計口徑。預覽沒有解除你對全篇品質的責任。",
      "choices": [
        {
          "text": "統一口徑並全篇覆核，再發正式版本。",
          "anger": 1,
          "minutes": 100,
          "next": "deliver",
          "feedback": "全篇審閱及修正驗證完成。",
          "grant": [
            "review"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -9,
            "collaboration": 5,
            "confidence": 41
          }
        },
        {
          "text": "安排小 C 協助總表，自己通讀全篇。",
          "anger": 2,
          "minutes": 80,
          "next": "deliver",
          "feedback": "全篇覆核及共同交付品質確認完成。",
          "grant": [
            "review"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -9,
            "collaboration": 5,
            "confidence": 38
          }
        },
        {
          "text": "再發一份新版預覽，等待下一輪意見。",
          "anger": 5,
          "minutes": 55,
          "next": "review_path4_again",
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
          "text": "只在預覽加註尚待確認。",
          "anger": 7,
          "minutes": 55,
          "next": "review_path4_again",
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
    "review_path4_again": {
      "title": "再次遇到阻礙｜預覽引來追問",
      "scene": "時間又過了一段。會議使用者收到預覽，問起兩個章節的統計口徑。預覽沒有解除你對全篇品質的責任。先前已完成的成果仍保留，但目前的缺口尚未解決。",
      "choices": [
        {
          "text": "統一口徑並全篇覆核，再發正式版本。",
          "anger": 1,
          "minutes": 100,
          "next": "deliver",
          "feedback": "全篇審閱及修正驗證完成。",
          "grant": [
            "review"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -9,
            "collaboration": 5,
            "confidence": 41
          }
        },
        {
          "text": "安排小 C 協助總表，自己通讀全篇。",
          "anger": 2,
          "minutes": 80,
          "next": "deliver",
          "feedback": "全篇覆核及共同交付品質確認完成。",
          "grant": [
            "review"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -9,
            "collaboration": 5,
            "confidence": 38
          }
        },
        {
          "text": "延續原做法，暫不處理剩餘缺口。",
          "anger": 8,
          "minutes": 30,
          "next": "review_path4",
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
          "drop": [],
          "ending": "會議使用者收到經覆核的正式報告，確認可供明早使用。",
          "effects": {
            "anger": 0,
            "pressure": -9,
            "collaboration": 7,
            "confidence": 18
          }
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
          "drop": [],
          "ending": "你當面確認正式版本及延後項目，接收者知道會議應使用哪些內容。",
          "effects": {
            "anger": 0,
            "pressure": -9,
            "collaboration": 7,
            "confidence": 21
          }
        },
        {
          "text": "先將各章節分別發出，等會議再確認使用版本。",
          "anger": 7,
          "minutes": 20,
          "next": "deliver_path3",
          "feedback": "缺少統一正式版本與接收確認。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 15,
            "pressure": 11,
            "collaboration": -20,
            "confidence": -4
          }
        },
        {
          "text": "再做一輪額外格式調整後才交付。",
          "anger": 3,
          "minutes": 35,
          "next": "deliver_path4",
          "feedback": "格式調整消耗時間，尚未正式交付。",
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
    "deliver_path3": {
      "title": "到底用哪一份？",
      "scene": "各章節分別送出後，會議使用者問哪一份才是正式報告。內容雖已覆核，交接仍未完成。\n\n現在最需要的不是更多附件，而是一個大家都認得的正式版本。",
      "choices": [
        {
          "text": "合併已覆核內容，確認唯一正式版本及接收。",
          "anger": 1,
          "minutes": 15,
          "next": "done",
          "feedback": "報告已正式交付。",
          "grant": [
            "deliver"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -9,
            "collaboration": 7,
            "confidence": 21
          }
        },
        {
          "text": "當面確認正式報告位置與使用範圍。",
          "anger": 2,
          "minutes": 20,
          "next": "done",
          "feedback": "會議使用者取得可用報告。",
          "grant": [
            "deliver"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -9,
            "collaboration": 7,
            "confidence": 18
          }
        },
        {
          "text": "請接收者自行合併。",
          "anger": 7,
          "minutes": 20,
          "next": "deliver_path3_again",
          "feedback": "未解除目前的工作障礙。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 15,
            "pressure": 11,
            "collaboration": -20,
            "confidence": -4
          }
        },
        {
          "text": "等明早會議再決定版本。",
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
            "confidence": -4
          }
        }
      ]
    },
    "deliver_path3_again": {
      "title": "再次遇到阻礙｜到底用哪一份？",
      "scene": "時間又過了一段。各章節分別送出後，會議使用者問哪一份才是正式報告。內容雖已覆核，交接仍未完成。先前已完成的成果仍保留，但目前的缺口尚未解決。",
      "choices": [
        {
          "text": "合併已覆核內容，確認唯一正式版本及接收。",
          "anger": 1,
          "minutes": 15,
          "next": "done",
          "feedback": "報告已正式交付。",
          "grant": [
            "deliver"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -9,
            "collaboration": 7,
            "confidence": 21
          }
        },
        {
          "text": "當面確認正式報告位置與使用範圍。",
          "anger": 2,
          "minutes": 20,
          "next": "done",
          "feedback": "會議使用者取得可用報告。",
          "grant": [
            "deliver"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -9,
            "collaboration": 7,
            "confidence": 18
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
      "title": "又改了一次版面",
      "scene": "你調整頁面樣式，接收者仍在等正式版本。格式已足夠使用，時間卻持續流失。",
      "choices": [
        {
          "text": "停止非必要排版，正式交付並確認接收。",
          "anger": 1,
          "minutes": 15,
          "next": "done",
          "feedback": "報告已正式交付。",
          "grant": [
            "deliver"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -9,
            "collaboration": 7,
            "confidence": 18
          }
        },
        {
          "text": "直接向使用者交接已覆核版本。",
          "anger": 2,
          "minutes": 20,
          "next": "done",
          "feedback": "會議使用者取得可用報告。",
          "grant": [
            "deliver"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -9,
            "collaboration": 7,
            "confidence": 21
          }
        },
        {
          "text": "再調整一輪圖表配色。",
          "anger": 5,
          "minutes": 35,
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
          "text": "等待所有作者確認版面再交。",
          "anger": 7,
          "minutes": 35,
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
      "title": "再次遇到阻礙｜又改了一次版面",
      "scene": "時間又過了一段。你調整頁面樣式，接收者仍在等正式版本。格式已足夠使用，時間卻持續流失。先前已完成的成果仍保留，但目前的缺口尚未解決。",
      "choices": [
        {
          "text": "停止非必要排版，正式交付並確認接收。",
          "anger": 1,
          "minutes": 15,
          "next": "done",
          "feedback": "報告已正式交付。",
          "grant": [
            "deliver"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -9,
            "collaboration": 7,
            "confidence": 18
          }
        },
        {
          "text": "直接向使用者交接已覆核版本。",
          "anger": 2,
          "minutes": 20,
          "next": "done",
          "feedback": "會議使用者取得可用報告。",
          "grant": [
            "deliver"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -9,
            "collaboration": 7,
            "confidence": 21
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
  "id": "CH01",
  "version": "1.3",
  "status": "IMPLEMENTED",
  "initialAnger": 25,
  "openingTitle": "交付逾期・星期四16:30",
  "opening": "上星期主管指定你負責彙整部門報告，星期四16:00前交付，供星期五09:00跨部門會議使用。你沒有設定中間收件與審閱時間，也未逐日追蹤。直到今天開始整合才發現：小 A已交的初稿有兩筆錯誤數據、小 B的章節遲遲未交、小 C自己的部分已完成。整份報告只有約六成可用，交付期限已過。主管問：「我請你負責彙整整份報告，怎麼到今天才發現來不及？明天的會議要用，你現在打算怎麼處理？」",
  "confirmedRuleIds": [
    "MGR-011",
    "MGR-012",
    "MGR-013",
    "GAME-001",
    "GAME-003"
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
    "method": "bounded breadth-first state exploration using equivalent transition logic; not exhaustive if capped",
    "testedStates": 100000,
    "exhaustive": false,
    "reachedNodes": 30,
    "totalNodes": 30,
    "outcomes": {
      "win": 21317,
      "conditional": 13693
    },
    "examples": {
      "win": {
        "metrics": {
          "anger": 27,
          "pressure": 25,
          "collaboration": 81,
          "confidence": 88
        },
        "flags": 7
      },
      "conditional": {
        "metrics": {
          "anger": 48,
          "pressure": 38,
          "collaboration": 54,
          "confidence": 83
        },
        "flags": 7
      }
    },
    "storyGraphPreserved": true
  },
  "narrativeRule": "每個工作選項進入獨立情境；錯誤有實際後果及補救支線，僅在工作狀態一致時合流。",
  "endingText": "明早會議取得經全篇覆核的正式報告；即使原期限曾逾期，你仍完成約定範圍、團隊協作與正式交付。",
  "initialMetrics": {
    "anger": 25,
    "pressure": 40,
    "collaboration": 42,
    "confidence": 43
  },
  "thresholds": {
    "anger": 100,
    "pressure": 100,
    "collaboration": 60,
    "confidence": 80
  }
};
