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
      "scene": "小 A 用舊流程，小 B 指出新版漏掉資料，小 C 不知道改版。你如何確認真正原因？",
      "choices": [
        {
          "text": "觀察三人各完成一筆作業，記錄重工與資訊缺漏。",
          "anger": 1,
          "minutes": 60,
          "next": "repair",
          "feedback": "現場證實缺少數量單位、生效資訊不清楚。",
          "grant": [
            "observe"
          ],
          "drop": []
        },
        {
          "text": "先比較新舊表單，再請三人示範差異。",
          "anger": 2,
          "minutes": 75,
          "next": "repair",
          "feedback": "缺欄位及操作障礙已查證。",
          "grant": [
            "observe"
          ],
          "drop": []
        },
        {
          "text": "先統計新版使用率，依使用率判斷是否需要再調查。",
          "anger": 7,
          "minutes": 90,
          "next": "start",
          "feedback": "使用率不能指出具體流程缺陷。",
          "grant": [],
          "drop": []
        },
        {
          "text": "先和小 B 詳談錯誤範例，再找小 A、小 C 核實。",
          "anger": 0,
          "minutes": 50,
          "next": "repair",
          "feedback": "以現場證據查明問題。",
          "grant": [
            "observe"
          ],
          "drop": []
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
          "next": "adopt",
          "feedback": "新版可進入試用。",
          "grant": [
            "repair"
          ],
          "drop": []
        },
        {
          "text": "請小 A、小 B 共同檢查修正版，再確認切換安排。",
          "anger": 0,
          "minutes": 120,
          "next": "adopt",
          "feedback": "使用者參與修正，必要欄位完整。",
          "grant": [
            "repair"
          ],
          "drop": []
        },
        {
          "text": "先補充操作文件，暫不修改表單。",
          "anger": 8,
          "minutes": 60,
          "next": "repair",
          "feedback": "必要欄位仍缺，現場仍需補查。",
          "grant": [],
          "drop": []
        },
        {
          "text": "先要求全員切換，再依使用回饋修正。",
          "anger": 10,
          "minutes": 90,
          "next": "repair",
          "feedback": "缺欄位造成積壓；回到受控修正。",
          "grant": [],
          "drop": []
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
          "next": "measure",
          "feedback": "三人均能獨立正確操作。",
          "grant": [
            "adopt"
          ],
          "drop": []
        },
        {
          "text": "安排同事互相示範，最後三人各自實作驗收。",
          "anger": 1,
          "minutes": 120,
          "next": "measure",
          "feedback": "獨立操作證據完整。",
          "grant": [
            "adopt"
          ],
          "drop": []
        },
        {
          "text": "辦一次說明會並收集出席紀錄。",
          "anger": 5,
          "minutes": 60,
          "next": "adopt",
          "feedback": "尚未確認實作能力。",
          "grant": [],
          "drop": []
        },
        {
          "text": "先讓小 A、小 B 試跑，小 C 另約時段確認。",
          "anger": 3,
          "minutes": 80,
          "next": "adopt",
          "feedback": "前兩人已試用，但完整採用仍未驗收。",
          "grant": [],
          "drop": []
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
          "next": "improve",
          "feedback": "前後數據已核對，找到重複輸入。",
          "grant": [
            "measure"
          ],
          "drop": []
        },
        {
          "text": "請同事分段記錄耗時，確認是否是必要控制或重工。",
          "anger": 1,
          "minutes": 120,
          "next": "improve",
          "feedback": "比較基礎及瓶頸已確認。",
          "grant": [
            "measure"
          ],
          "drop": []
        },
        {
          "text": "先以錯誤率下降作為改善完成的證據。",
          "anger": 12,
          "minutes": 30,
          "next": "measure",
          "feedback": "速度目標仍未達成，不能結案。",
          "grant": [],
          "drop": []
        },
        {
          "text": "增加一批量測，確認13分鐘是否具代表性。",
          "anger": 4,
          "minutes": 180,
          "next": "improve",
          "feedback": "確認速度瓶頸不是偶發；數據完整。",
          "grant": [
            "measure"
          ],
          "drop": []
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
          "next": "deliver",
          "feedback": "平均8分鐘、錯誤1筆，無新增積壓；三人仍可獨立操作。",
          "grant": [
            "improve",
            "adopt"
          ],
          "drop": []
        },
        {
          "text": "調整資訊呈現與欄位帶入，保留控制點並重新驗證。",
          "anger": 2,
          "minutes": 300,
          "next": "deliver",
          "feedback": "代表性驗證平均8分鐘、錯誤1筆，無新增積壓。",
          "grant": [
            "improve",
            "adopt"
          ],
          "drop": []
        },
        {
          "text": "只測最快的幾筆來證明速度提升。",
          "anger": 10,
          "minutes": 90,
          "next": "improve",
          "feedback": "取樣不具可比性，需要重新驗證。",
          "grant": [],
          "drop": []
        },
        {
          "text": "先以品質優先取得短期試跑同意，速度改善留待下一輪。",
          "anger": 5,
          "minutes": 180,
          "next": "improve",
          "feedback": "短期安排不等於原目標完成。",
          "grant": [],
          "drop": []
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
          "drop": []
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
          "drop": []
        },
        {
          "text": "只報告時間縮短33%，不附品質及採用證據。",
          "anger": 7,
          "minutes": 20,
          "next": "deliver",
          "feedback": "驗收證據不完整。",
          "grant": [],
          "drop": []
        },
        {
          "text": "再做一份漂亮的成果簡報，不先交付現有證據。",
          "anger": 4,
          "minutes": 60,
          "next": "deliver",
          "feedback": "多做簡報尚未完成驗收交接。",
          "grant": [],
          "drop": []
        }
      ]
    }
  },
  "id": "CH03",
  "version": "1.0",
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
    "GAME-001"
  ],
  "legacyVersion": "0.8",
  "validation": {
    "method": "reachable unique states (stage, anger, time, evidence), not route count",
    "states": 36575,
    "winStates": 9599,
    "lossStates": 1224,
    "highAngerWinStates": 5863,
    "loopWinTransitions": 17336,
    "stages": 6,
    "loopNodes": 6,
    "allPositiveStages": 1,
    "terminalTypes": [
      "anger",
      "win"
    ]
  }
};
