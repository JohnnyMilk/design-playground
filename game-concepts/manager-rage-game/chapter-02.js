window.CHAPTER02 = {
  "num": "02",
  "title": "永遠等不到的回覆",
  "deadline": 1920,
  "timeLabel": "例行會議09:00 起",
  "mission": "取得可驗證的技術測試、上線時段與支援人力確認，正式交付；經授權縮減範圍也須實際驗收。",
  "evidence": {
    "scope": "上線範圍與驗收條件",
    "dependencies": "三方依賴及實際卡點",
    "authority": "正式授權與資源安排",
    "test": "約定範圍測試通過",
    "time": "上線時段已確認",
    "people": "支援人力已確認",
    "deliver": "完整準備結果已交付"
  },
  "required": [
    "scope",
    "dependencies",
    "authority",
    "test",
    "time",
    "people",
    "deliver"
  ],
  "stages": {
    "start": {
      "title": "釐清確認範圍",
      "scene": "一週前寄出的 Mail 尚未得到完整答案。技術窗口需要知道是全部申請類型還是先試跑一種。",
      "choices": [
        {
          "text": "直接 Teams 通話，核對原會議需求、功能範圍與驗收條件。",
          "anger": 2,
          "minutes": 25,
          "next": "dependency",
          "feedback": "已確認範圍與驗收條件。",
          "grant": [
            "scope"
          ],
          "drop": []
        },
        {
          "text": "先找專案窗口核對週一使用需求，再與技術確認範圍。",
          "anger": 3,
          "minutes": 40,
          "next": "dependency",
          "feedback": "從交付需求釐清技術範圍。",
          "grant": [
            "scope"
          ],
          "drop": []
        },
        {
          "text": "補寄詳細問題清單，設定回覆期限，暫不直接聯繫。",
          "anger": 6,
          "minutes": 80,
          "next": "start",
          "feedback": "仍有範圍疑問；需要直接確認。",
          "grant": [],
          "drop": []
        },
        {
          "text": "約三方短會，先同步範圍與各自需要的資訊。",
          "anger": 4,
          "minutes": 45,
          "next": "dependency",
          "feedback": "會議取得共識及驗收條件。",
          "grant": [
            "scope"
          ],
          "drop": []
        }
      ]
    },
    "dependency": {
      "title": "查明相依關係",
      "scene": "技術需要正式測試帳號授權；專案等待測試完成日；資源窗口要先知道測試時段。",
      "choices": [
        {
          "text": "平行確認授權負責人、測試工時、兩方可用時段。",
          "anger": 0,
          "minutes": 35,
          "next": "authority",
          "feedback": "已掌握三方依賴及真正卡點。",
          "grant": [
            "dependencies"
          ],
          "drop": []
        },
        {
          "text": "先與技術確認測試時間，再逐一安排另外兩方。",
          "anger": 4,
          "minutes": 70,
          "next": "authority",
          "feedback": "串行協調可行，但耗時較多。",
          "grant": [
            "dependencies"
          ],
          "drop": []
        },
        {
          "text": "先預約專案時段，測試與人力之後補。",
          "anger": 9,
          "minutes": 60,
          "next": "dependency",
          "feedback": "暫訂時段與人力不相容，需要重排。",
          "grant": [],
          "drop": []
        },
        {
          "text": "請三方各自回覆可配合時間，再由你核對依賴。",
          "anger": 2,
          "minutes": 50,
          "next": "authority",
          "feedback": "回覆經核對，依賴已確認。",
          "grant": [
            "dependencies"
          ],
          "drop": []
        }
      ]
    },
    "authority": {
      "title": "取得授權與資源",
      "scene": "測試帳號需正式授權；部分測試人員與其他工作撞期。",
      "choices": [
        {
          "text": "申請正式授權，提出資源取捨並直接取得必要決策。",
          "anger": 2,
          "minutes": 60,
          "next": "verify",
          "feedback": "正式授權及人力時段已安排。",
          "grant": [
            "authority"
          ],
          "drop": []
        },
        {
          "text": "與資源窗口協調替代時段，確認不影響其他承諾並取得帳號授權。",
          "anger": 0,
          "minutes": 90,
          "next": "verify",
          "feedback": "不需額外主管決策，已取得授權及資源。",
          "grant": [
            "authority"
          ],
          "drop": []
        },
        {
          "text": "提出先試跑一種，取得主管正式同意及合法測試安排。",
          "anger": 4,
          "minutes": 55,
          "next": "verify",
          "feedback": "經授權縮減範圍，其餘功能不得列為完成。",
          "grant": [
            "authority"
          ],
          "drop": []
        },
        {
          "text": "先等原測試人員有空，授權申請之後再提出。",
          "anger": 8,
          "minutes": 120,
          "next": "authority",
          "feedback": "等待沒有解決授權與時段問題。",
          "grant": [],
          "drop": []
        }
      ]
    },
    "verify": {
      "title": "確認上線準備",
      "scene": "已取得合法授權及資源安排。需要實際測試，以及時段、人力與測試範圍一致。",
      "choices": [
        {
          "text": "執行完整約定測試，同步核對週一時段及支援人力。",
          "anger": 0,
          "minutes": 420,
          "next": "deliver",
          "feedback": "約定範圍測試通過，時段與人力已確認。",
          "grant": [
            "test",
            "time",
            "people"
          ],
          "drop": []
        },
        {
          "text": "先完成測試，再逐一核對時段及人力並取得確認。",
          "anger": 3,
          "minutes": 480,
          "next": "deliver",
          "feedback": "全部準備確認完成，但耗時較多。",
          "grant": [
            "test",
            "time",
            "people"
          ],
          "drop": []
        },
        {
          "text": "先以功能可行性回報完成，測試紀錄晚點再補。",
          "anger": 12,
          "minutes": 45,
          "next": "verify",
          "feedback": "功能可行不等於驗收，仍需實測。",
          "grant": [],
          "drop": []
        },
        {
          "text": "測試通過後只確認專案時段，未核對支援人員。",
          "anger": 5,
          "minutes": 360,
          "next": "handoffPeople",
          "feedback": "已有測試證據及上線時段，還缺人力確認。",
          "grant": [
            "test",
            "time"
          ],
          "drop": []
        }
      ]
    },
    "handoffPeople": {
      "title": "補齊支援確認",
      "scene": "測試與時段已有證據，但支援人員尚未正式確認。",
      "choices": [
        {
          "text": "直接確認支援人員與相同範圍、時段。",
          "anger": 2,
          "minutes": 30,
          "next": "deliver",
          "feedback": "人力確認完成。",
          "grant": [
            "people"
          ],
          "drop": []
        },
        {
          "text": "先保留時段，再約資源窗口確認可用人員。",
          "anger": 4,
          "minutes": 60,
          "next": "deliver",
          "feedback": "人力與時段確認一致。",
          "grant": [
            "people"
          ],
          "drop": []
        },
        {
          "text": "用先前口頭承諾當正式確認。",
          "anger": 8,
          "minutes": 30,
          "next": "handoffPeople",
          "feedback": "缺少可核實的支援安排。",
          "grant": [],
          "drop": []
        },
        {
          "text": "重新安排完整三方會議。",
          "anger": 5,
          "minutes": 80,
          "next": "deliver",
          "feedback": "重新同步後人力確認完成。",
          "grant": [
            "people"
          ],
          "drop": []
        }
      ]
    },
    "deliver": {
      "title": "交付確認結果",
      "scene": "測試、執行時段及支援人力已確認。任務是上線準備確認，不是今天實際上線。",
      "choices": [
        {
          "text": "整理結論、證據及範圍限制，直接向主管交付並確認接收。",
          "anger": 0,
          "minutes": 20,
          "next": "done",
          "feedback": "完整確認結果已交付。",
          "grant": [
            "deliver"
          ],
          "drop": []
        },
        {
          "text": "以簡短同步會議展示三方一致的準備結果。",
          "anger": 0,
          "minutes": 30,
          "next": "done",
          "feedback": "完成交接及結果確認。",
          "grant": [
            "deliver"
          ],
          "drop": []
        },
        {
          "text": "把所有 Teams 討論及 Mail 轉交，未整理結論。",
          "anger": 7,
          "minutes": 25,
          "next": "deliver",
          "feedback": "訊息未轉成可使用的結論。",
          "grant": [],
          "drop": []
        },
        {
          "text": "等下次例行會議才回報，不確認交付期限。",
          "anger": 6,
          "minutes": 90,
          "next": "deliver",
          "feedback": "尚未交付，等待增加延誤。",
          "grant": [],
          "drop": []
        }
      ]
    }
  },
  "id": "CH02",
  "version": "1.0",
  "status": "IMPLEMENTED",
  "initialAnger": 35,
  "openingTitle": "一週後的專案會議・09:00",
  "opening": "上星期的例行專案會議上，主管當面交代你確認：能否在下週一啟用一套新的內部申請流程。技術窗口要確認系統設定與測試，專案窗口要確認上線時程，資源窗口要安排人力。你會後只寄了一封 Mail 給相關窗口，之後沒有主動追蹤。一週過去，技術窗口沒回信、專案窗口說還要確認、資源窗口則在等技術結果。今天的例行會議上，主管翻開上次的會議紀錄：「上星期請你確認的事情，現在有結果了嗎？」",
  "confirmedRuleIds": [
    "MGR-011",
    "MGR-013",
    "MGR-014",
    "MGR-015",
    "GAME-001"
  ],
  "supervisorCommunication": {
    "status": "CONFIRMED",
    "assignment": "例行會議當面交辦",
    "followup": "當面或 Teams 直接確認；不用 Mail 對下屬交辦或追蹤",
    "employeeMail": "員工與其他窗口仍可能寄 Mail，但不得以寄信代替追蹤"
  },
  "legacyVersion": "0.7.1",
  "validation": {
    "method": "reachable unique states (stage, anger, time, evidence), not route count",
    "states": 18639,
    "winStates": 5689,
    "lossStates": 586,
    "highAngerWinStates": 2903,
    "loopWinTransitions": 9190,
    "stages": 6,
    "loopNodes": 6,
    "allPositiveStages": 2,
    "terminalTypes": [
      "anger",
      "win"
    ]
  }
};
