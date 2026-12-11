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
      "scene": "一週前寄出的 Mail 尚未得到完整答案。技術窗口需要知道是全部申請類型還是先試跑一種。\n\nMail 已寄出一週，收件匣很安靜，專案倒是一點也沒往前。",
      "choices": [
        {
          "text": "直接 Teams 通話，核對原會議需求、功能範圍與驗收條件。",
          "anger": 2,
          "minutes": 25,
          "next": "start_path1",
          "feedback": "已確認範圍與驗收條件。",
          "grant": [
            "scope"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -9,
            "collaboration": 12,
            "confidence": 19
          }
        },
        {
          "text": "先找專案窗口核對週一使用需求，再與技術確認範圍。",
          "anger": 3,
          "minutes": 40,
          "next": "start_path2",
          "feedback": "從交付需求釐清技術範圍。",
          "grant": [
            "scope"
          ],
          "drop": [],
          "effects": {
            "anger": 3,
            "pressure": -9,
            "collaboration": 12,
            "confidence": 19
          }
        },
        {
          "text": "補寄詳細問題清單，設定回覆期限，暫不直接聯繫。",
          "anger": 6,
          "minutes": 80,
          "next": "start_path3",
          "feedback": "仍有範圍疑問；需要直接確認。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 13,
            "pressure": 14,
            "collaboration": -4,
            "confidence": -4
          }
        },
        {
          "text": "約三方短會，先同步範圍與各自需要的資訊。",
          "anger": 4,
          "minutes": 45,
          "next": "start_path4",
          "feedback": "會議取得共識及驗收條件。",
          "grant": [
            "scope"
          ],
          "drop": [],
          "effects": {
            "anger": 4,
            "pressure": -9,
            "collaboration": 16,
            "confidence": 16
          }
        }
      ]
    },
    "start_path1": {
      "title": "Teams 通話接通",
      "scene": "技術窗口說原 Mail 沒寫清楚申請類型。你核對會議需求，取得驗收範圍。\n\n技術需要正式測試帳號授權；專案等待測試完成日；資源窗口要先知道測試時段。",
      "choices": [
        {
          "text": "平行確認授權負責人、測試工時、兩方可用時段。",
          "anger": 0,
          "minutes": 35,
          "next": "dependency_path1",
          "feedback": "已掌握三方依賴及真正卡點。",
          "grant": [
            "dependencies"
          ],
          "drop": [],
          "effects": {
            "anger": 0,
            "pressure": -9,
            "collaboration": 29,
            "confidence": 10
          }
        },
        {
          "text": "先與技術確認測試時間，再逐一安排另外兩方。",
          "anger": 4,
          "minutes": 70,
          "next": "dependency_path2",
          "feedback": "串行協調可行，但耗時較多。",
          "grant": [
            "dependencies"
          ],
          "drop": [],
          "effects": {
            "anger": 4,
            "pressure": -9,
            "collaboration": 25,
            "confidence": 10
          }
        },
        {
          "text": "先預約專案時段，測試與人力之後補。",
          "anger": 9,
          "minutes": 60,
          "next": "dependency_path3",
          "feedback": "暫訂時段與人力不相容，需要重排。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 19,
            "pressure": 14,
            "collaboration": -4,
            "confidence": -4
          }
        },
        {
          "text": "請三方各自回覆可配合時間，再由你核對依賴。",
          "anger": 2,
          "minutes": 50,
          "next": "dependency_path4",
          "feedback": "回覆經核對，依賴已確認。",
          "grant": [
            "dependencies"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -9,
            "collaboration": 29,
            "confidence": 13
          }
        }
      ]
    },
    "start_path2": {
      "title": "從週一需求倒推",
      "scene": "專案窗口說週一的使用情境必須先確認。你與技術窗口核對後，範圍清楚了。\n\n技術需要正式測試帳號授權；專案等待測試完成日；資源窗口要先知道測試時段。",
      "choices": [
        {
          "text": "平行確認授權負責人、測試工時、兩方可用時段。",
          "anger": 0,
          "minutes": 35,
          "next": "dependency_path1",
          "feedback": "已掌握三方依賴及真正卡點。",
          "grant": [
            "dependencies"
          ],
          "drop": [],
          "effects": {
            "anger": 0,
            "pressure": -9,
            "collaboration": 29,
            "confidence": 10
          }
        },
        {
          "text": "先與技術確認測試時間，再逐一安排另外兩方。",
          "anger": 4,
          "minutes": 70,
          "next": "dependency_path2",
          "feedback": "串行協調可行，但耗時較多。",
          "grant": [
            "dependencies"
          ],
          "drop": [],
          "effects": {
            "anger": 4,
            "pressure": -9,
            "collaboration": 25,
            "confidence": 10
          }
        },
        {
          "text": "先預約專案時段，測試與人力之後補。",
          "anger": 9,
          "minutes": 60,
          "next": "dependency_path3",
          "feedback": "暫訂時段與人力不相容，需要重排。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 19,
            "pressure": 14,
            "collaboration": -4,
            "confidence": -4
          }
        },
        {
          "text": "請三方各自回覆可配合時間，再由你核對依賴。",
          "anger": 2,
          "minutes": 50,
          "next": "dependency_path4",
          "feedback": "回覆經核對，依賴已確認。",
          "grant": [
            "dependencies"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -9,
            "collaboration": 29,
            "confidence": 13
          }
        }
      ]
    },
    "start_path3": {
      "title": "第二封 Mail 仍有疑問",
      "scene": "技術窗口回覆收到，但問測試範圍是什麼。寄件紀錄變多，答案仍不完整。\n\n寄件備份又多了一封，問題清單還是一樣長。",
      "choices": [
        {
          "text": "直接通話確認範圍及驗收條件。",
          "anger": 2,
          "minutes": 25,
          "next": "dependency",
          "feedback": "已確認範圍與驗收條件。",
          "grant": [
            "scope"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -9,
            "collaboration": 12,
            "confidence": 19
          }
        },
        {
          "text": "約三方短會，先釐清共同需求。",
          "anger": 3,
          "minutes": 40,
          "next": "dependency",
          "feedback": "從交付需求釐清技術範圍。",
          "grant": [
            "scope"
          ],
          "drop": [],
          "effects": {
            "anger": 3,
            "pressure": -9,
            "collaboration": 16,
            "confidence": 16
          }
        },
        {
          "text": "再補一封 Mail，等待回覆。",
          "anger": 6,
          "minutes": 80,
          "next": "start_path3_again",
          "feedback": "未解除目前的工作障礙。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 13,
            "pressure": 14,
            "collaboration": -4,
            "confidence": -4
          }
        },
        {
          "text": "把回覆問題轉給主管等指示。",
          "anger": 8,
          "minutes": 80,
          "next": "start_path3_again",
          "feedback": "問題仍未解決，時間持續流失。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 17,
            "pressure": 12,
            "collaboration": -20,
            "confidence": -4
          }
        }
      ]
    },
    "start_path3_again": {
      "title": "再次遇到阻礙｜第二封 Mail 仍有疑問",
      "scene": "時間又過了一段。技術窗口回覆收到，但問測試範圍是什麼。寄件紀錄變多，答案仍不完整。先前已完成的成果仍保留，但目前的缺口尚未解決。",
      "choices": [
        {
          "text": "直接通話確認範圍及驗收條件。",
          "anger": 2,
          "minutes": 25,
          "next": "dependency",
          "feedback": "已確認範圍與驗收條件。",
          "grant": [
            "scope"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -9,
            "collaboration": 12,
            "confidence": 19
          }
        },
        {
          "text": "約三方短會，先釐清共同需求。",
          "anger": 3,
          "minutes": 40,
          "next": "dependency",
          "feedback": "從交付需求釐清技術範圍。",
          "grant": [
            "scope"
          ],
          "drop": [],
          "effects": {
            "anger": 3,
            "pressure": -9,
            "collaboration": 16,
            "confidence": 16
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
      "title": "十分鐘短會",
      "scene": "三方同步需求，確認應測試的功能與各窗口需要提供的證據。\n\n技術需要正式測試帳號授權；專案等待測試完成日；資源窗口要先知道測試時段。",
      "choices": [
        {
          "text": "平行確認授權負責人、測試工時、兩方可用時段。",
          "anger": 0,
          "minutes": 35,
          "next": "dependency_path1",
          "feedback": "已掌握三方依賴及真正卡點。",
          "grant": [
            "dependencies"
          ],
          "drop": [],
          "effects": {
            "anger": 0,
            "pressure": -9,
            "collaboration": 29,
            "confidence": 10
          }
        },
        {
          "text": "先與技術確認測試時間，再逐一安排另外兩方。",
          "anger": 4,
          "minutes": 70,
          "next": "dependency_path2",
          "feedback": "串行協調可行，但耗時較多。",
          "grant": [
            "dependencies"
          ],
          "drop": [],
          "effects": {
            "anger": 4,
            "pressure": -9,
            "collaboration": 25,
            "confidence": 10
          }
        },
        {
          "text": "先預約專案時段，測試與人力之後補。",
          "anger": 9,
          "minutes": 60,
          "next": "dependency_path3",
          "feedback": "暫訂時段與人力不相容，需要重排。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 19,
            "pressure": 14,
            "collaboration": -4,
            "confidence": -4
          }
        },
        {
          "text": "請三方各自回覆可配合時間，再由你核對依賴。",
          "anger": 2,
          "minutes": 50,
          "next": "dependency_path4",
          "feedback": "回覆經核對，依賴已確認。",
          "grant": [
            "dependencies"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -9,
            "collaboration": 29,
            "confidence": 13
          }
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
          "next": "dependency_path1",
          "feedback": "已掌握三方依賴及真正卡點。",
          "grant": [
            "dependencies"
          ],
          "drop": [],
          "effects": {
            "anger": 0,
            "pressure": -9,
            "collaboration": 29,
            "confidence": 10
          }
        },
        {
          "text": "先與技術確認測試時間，再逐一安排另外兩方。",
          "anger": 4,
          "minutes": 70,
          "next": "dependency_path2",
          "feedback": "串行協調可行，但耗時較多。",
          "grant": [
            "dependencies"
          ],
          "drop": [],
          "effects": {
            "anger": 4,
            "pressure": -9,
            "collaboration": 25,
            "confidence": 10
          }
        },
        {
          "text": "先預約專案時段，測試與人力之後補。",
          "anger": 9,
          "minutes": 60,
          "next": "dependency_path3",
          "feedback": "暫訂時段與人力不相容，需要重排。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 19,
            "pressure": 14,
            "collaboration": -4,
            "confidence": -4
          }
        },
        {
          "text": "請三方各自回覆可配合時間，再由你核對依賴。",
          "anger": 2,
          "minutes": 50,
          "next": "dependency_path4",
          "feedback": "回覆經核對，依賴已確認。",
          "grant": [
            "dependencies"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -9,
            "collaboration": 29,
            "confidence": 13
          }
        }
      ]
    },
    "dependency_path1": {
      "title": "依賴關係浮現",
      "scene": "你發現正式測試帳號、測試完成日及支援時段必須互相配合。\n\n測試帳號需正式授權；部分測試人員與其他工作撞期。",
      "choices": [
        {
          "text": "申請正式授權，提出資源取捨並直接取得必要決策。",
          "anger": 2,
          "minutes": 60,
          "next": "authority_path1",
          "feedback": "正式授權及人力時段已安排。",
          "grant": [
            "authority"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -9,
            "collaboration": 10,
            "confidence": 12
          }
        },
        {
          "text": "與資源窗口協調替代時段，確認不影響其他承諾並取得帳號授權。",
          "anger": 0,
          "minutes": 90,
          "next": "authority_path2",
          "feedback": "不需額外主管決策，已取得授權及資源。",
          "grant": [
            "authority"
          ],
          "drop": [],
          "effects": {
            "anger": 0,
            "pressure": -9,
            "collaboration": 10,
            "confidence": 12
          }
        },
        {
          "text": "提出先試跑一種，取得主管正式同意及合法測試安排。",
          "anger": 4,
          "minutes": 55,
          "next": "authority_path3",
          "feedback": "經授權縮減範圍，其餘功能不得列為完成。",
          "grant": [
            "authority"
          ],
          "drop": [],
          "effects": {
            "anger": 4,
            "pressure": -9,
            "collaboration": 10,
            "confidence": 12
          }
        },
        {
          "text": "先等原測試人員有空，授權申請之後再提出。",
          "anger": 8,
          "minutes": 120,
          "next": "authority_path4",
          "feedback": "等待沒有解決授權與時段問題。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 17,
            "pressure": 12,
            "collaboration": -4,
            "confidence": -4
          }
        }
      ]
    },
    "dependency_path2": {
      "title": "逐一確認的代價",
      "scene": "技術先給出工時，另外兩方再確認時段。安排可行，但等待較久。\n\n測試帳號需正式授權；部分測試人員與其他工作撞期。",
      "choices": [
        {
          "text": "申請正式授權，提出資源取捨並直接取得必要決策。",
          "anger": 2,
          "minutes": 60,
          "next": "authority_path1",
          "feedback": "正式授權及人力時段已安排。",
          "grant": [
            "authority"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -9,
            "collaboration": 10,
            "confidence": 12
          }
        },
        {
          "text": "與資源窗口協調替代時段，確認不影響其他承諾並取得帳號授權。",
          "anger": 0,
          "minutes": 90,
          "next": "authority_path2",
          "feedback": "不需額外主管決策，已取得授權及資源。",
          "grant": [
            "authority"
          ],
          "drop": [],
          "effects": {
            "anger": 0,
            "pressure": -9,
            "collaboration": 10,
            "confidence": 12
          }
        },
        {
          "text": "提出先試跑一種，取得主管正式同意及合法測試安排。",
          "anger": 4,
          "minutes": 55,
          "next": "authority_path3",
          "feedback": "經授權縮減範圍，其餘功能不得列為完成。",
          "grant": [
            "authority"
          ],
          "drop": [],
          "effects": {
            "anger": 4,
            "pressure": -9,
            "collaboration": 10,
            "confidence": 12
          }
        },
        {
          "text": "先等原測試人員有空，授權申請之後再提出。",
          "anger": 8,
          "minutes": 120,
          "next": "authority_path4",
          "feedback": "等待沒有解決授權與時段問題。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 17,
            "pressure": 12,
            "collaboration": -4,
            "confidence": -4
          }
        }
      ]
    },
    "dependency_path3": {
      "title": "預約時段撞期",
      "scene": "專案時段已暫訂，資源窗口卻表示人員當時無法配合；帳號授權也還沒完成。\n\n會議邀請成功發出，能不能開會卻是另一回事。",
      "choices": [
        {
          "text": "重新同步三方時段、授權及測試順序。",
          "anger": 1,
          "minutes": 35,
          "next": "authority",
          "feedback": "已掌握三方依賴及真正卡點。",
          "grant": [
            "dependencies"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -4,
            "collaboration": 29,
            "confidence": 10
          }
        },
        {
          "text": "先核對技術工時，再確認相容的人力安排。",
          "anger": 4,
          "minutes": 70,
          "next": "authority",
          "feedback": "串行協調可行，但耗時較多。",
          "grant": [
            "dependencies"
          ],
          "drop": [],
          "effects": {
            "anger": 4,
            "pressure": -9,
            "collaboration": 25,
            "confidence": 13
          }
        },
        {
          "text": "保留原預約，請窗口自行解決。",
          "anger": 9,
          "minutes": 60,
          "next": "dependency_path3_again",
          "feedback": "未解除目前的工作障礙。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 19,
            "pressure": 14,
            "collaboration": -20,
            "confidence": -4
          }
        },
        {
          "text": "再向專案窗口催確認。",
          "anger": 11,
          "minutes": 60,
          "next": "dependency_path3_again",
          "feedback": "問題仍未解決，時間持續流失。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 23,
            "pressure": 17,
            "collaboration": -4,
            "confidence": -4
          }
        }
      ]
    },
    "dependency_path3_again": {
      "title": "再次遇到阻礙｜預約時段撞期",
      "scene": "時間又過了一段。專案時段已暫訂，資源窗口卻表示人員當時無法配合；帳號授權也還沒完成。先前已完成的成果仍保留，但目前的缺口尚未解決。",
      "choices": [
        {
          "text": "重新同步三方時段、授權及測試順序。",
          "anger": 1,
          "minutes": 35,
          "next": "authority",
          "feedback": "已掌握三方依賴及真正卡點。",
          "grant": [
            "dependencies"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -4,
            "collaboration": 29,
            "confidence": 10
          }
        },
        {
          "text": "先核對技術工時，再確認相容的人力安排。",
          "anger": 4,
          "minutes": 70,
          "next": "authority",
          "feedback": "串行協調可行，但耗時較多。",
          "grant": [
            "dependencies"
          ],
          "drop": [],
          "effects": {
            "anger": 4,
            "pressure": -9,
            "collaboration": 25,
            "confidence": 13
          }
        },
        {
          "text": "延續原做法，暫不處理剩餘缺口。",
          "anger": 8,
          "minutes": 30,
          "next": "dependency_path3",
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
    "dependency_path4": {
      "title": "三方回覆被整合",
      "scene": "你逐項核對三方回覆，確認測試、授權與人力的先後依賴。\n\n測試帳號需正式授權；部分測試人員與其他工作撞期。",
      "choices": [
        {
          "text": "申請正式授權，提出資源取捨並直接取得必要決策。",
          "anger": 2,
          "minutes": 60,
          "next": "authority_path1",
          "feedback": "正式授權及人力時段已安排。",
          "grant": [
            "authority"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -9,
            "collaboration": 10,
            "confidence": 12
          }
        },
        {
          "text": "與資源窗口協調替代時段，確認不影響其他承諾並取得帳號授權。",
          "anger": 0,
          "minutes": 90,
          "next": "authority_path2",
          "feedback": "不需額外主管決策，已取得授權及資源。",
          "grant": [
            "authority"
          ],
          "drop": [],
          "effects": {
            "anger": 0,
            "pressure": -9,
            "collaboration": 10,
            "confidence": 12
          }
        },
        {
          "text": "提出先試跑一種，取得主管正式同意及合法測試安排。",
          "anger": 4,
          "minutes": 55,
          "next": "authority_path3",
          "feedback": "經授權縮減範圍，其餘功能不得列為完成。",
          "grant": [
            "authority"
          ],
          "drop": [],
          "effects": {
            "anger": 4,
            "pressure": -9,
            "collaboration": 10,
            "confidence": 12
          }
        },
        {
          "text": "先等原測試人員有空，授權申請之後再提出。",
          "anger": 8,
          "minutes": 120,
          "next": "authority_path4",
          "feedback": "等待沒有解決授權與時段問題。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 17,
            "pressure": 12,
            "collaboration": -4,
            "confidence": -4
          }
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
          "next": "authority_path1",
          "feedback": "正式授權及人力時段已安排。",
          "grant": [
            "authority"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -9,
            "collaboration": 10,
            "confidence": 12
          }
        },
        {
          "text": "與資源窗口協調替代時段，確認不影響其他承諾並取得帳號授權。",
          "anger": 0,
          "minutes": 90,
          "next": "authority_path2",
          "feedback": "不需額外主管決策，已取得授權及資源。",
          "grant": [
            "authority"
          ],
          "drop": [],
          "effects": {
            "anger": 0,
            "pressure": -9,
            "collaboration": 10,
            "confidence": 12
          }
        },
        {
          "text": "提出先試跑一種，取得主管正式同意及合法測試安排。",
          "anger": 4,
          "minutes": 55,
          "next": "authority_path3",
          "feedback": "經授權縮減範圍，其餘功能不得列為完成。",
          "grant": [
            "authority"
          ],
          "drop": [],
          "effects": {
            "anger": 4,
            "pressure": -9,
            "collaboration": 10,
            "confidence": 12
          }
        },
        {
          "text": "先等原測試人員有空，授權申請之後再提出。",
          "anger": 8,
          "minutes": 120,
          "next": "authority_path4",
          "feedback": "等待沒有解決授權與時段問題。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 17,
            "pressure": 12,
            "collaboration": -4,
            "confidence": -4
          }
        }
      ]
    },
    "authority_path1": {
      "title": "正式授權及決策",
      "scene": "主管決定資源優先順序，正式帳號授權及測試人力均已安排。\n\n已取得合法授權及資源安排。需要實際測試，以及時段、人力與測試範圍一致。",
      "choices": [
        {
          "text": "執行完整約定測試，同步核對週一時段及支援人力。",
          "anger": 0,
          "minutes": 420,
          "next": "verify_path1",
          "feedback": "約定範圍測試通過，時段與人力已確認。",
          "grant": [
            "test",
            "time",
            "people"
          ],
          "drop": [],
          "effects": {
            "anger": 0,
            "pressure": -17,
            "collaboration": 37,
            "confidence": 63
          }
        },
        {
          "text": "先完成測試，再逐一核對時段及人力並取得確認。",
          "anger": 3,
          "minutes": 480,
          "next": "verify_path2",
          "feedback": "全部準備確認完成，但耗時較多。",
          "grant": [
            "test",
            "time",
            "people"
          ],
          "drop": [],
          "effects": {
            "anger": 3,
            "pressure": -17,
            "collaboration": 33,
            "confidence": 63
          }
        },
        {
          "text": "先以功能可行性回報完成，測試紀錄晚點再補。",
          "anger": 12,
          "minutes": 45,
          "next": "verify_path3",
          "feedback": "功能可行不等於驗收，仍需實測。",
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
          "text": "測試通過後只確認專案時段，未核對支援人員。",
          "anger": 5,
          "minutes": 360,
          "next": "verify_path4",
          "feedback": "已有測試證據及上線時段，還缺人力確認。",
          "grant": [
            "test",
            "time"
          ],
          "drop": [],
          "effects": {
            "anger": 5,
            "pressure": -13,
            "collaboration": 11,
            "confidence": 55
          }
        }
      ]
    },
    "authority_path2": {
      "title": "找到替代時段",
      "scene": "資源窗口找到不影響其他承諾的時段，你同步取得正式測試授權。\n\n已取得合法授權及資源安排。需要實際測試，以及時段、人力與測試範圍一致。",
      "choices": [
        {
          "text": "執行完整約定測試，同步核對週一時段及支援人力。",
          "anger": 0,
          "minutes": 420,
          "next": "verify_path1",
          "feedback": "約定範圍測試通過，時段與人力已確認。",
          "grant": [
            "test",
            "time",
            "people"
          ],
          "drop": [],
          "effects": {
            "anger": 0,
            "pressure": -17,
            "collaboration": 37,
            "confidence": 63
          }
        },
        {
          "text": "先完成測試，再逐一核對時段及人力並取得確認。",
          "anger": 3,
          "minutes": 480,
          "next": "verify_path2",
          "feedback": "全部準備確認完成，但耗時較多。",
          "grant": [
            "test",
            "time",
            "people"
          ],
          "drop": [],
          "effects": {
            "anger": 3,
            "pressure": -17,
            "collaboration": 33,
            "confidence": 63
          }
        },
        {
          "text": "先以功能可行性回報完成，測試紀錄晚點再補。",
          "anger": 12,
          "minutes": 45,
          "next": "verify_path3",
          "feedback": "功能可行不等於驗收，仍需實測。",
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
          "text": "測試通過後只確認專案時段，未核對支援人員。",
          "anger": 5,
          "minutes": 360,
          "next": "verify_path4",
          "feedback": "已有測試證據及上線時段，還缺人力確認。",
          "grant": [
            "test",
            "time"
          ],
          "drop": [],
          "effects": {
            "anger": 5,
            "pressure": -13,
            "collaboration": 11,
            "confidence": 55
          }
        }
      ]
    },
    "authority_path3": {
      "title": "縮減範圍獲准",
      "scene": "主管正式同意先試跑一種申請類型，其他功能不列為已完成；合法測試及支援安排已確認。\n\n已取得合法授權及資源安排。需要實際測試，以及時段、人力與測試範圍一致。",
      "choices": [
        {
          "text": "執行完整約定測試，同步核對週一時段及支援人力。",
          "anger": 0,
          "minutes": 420,
          "next": "verify_path1",
          "feedback": "約定範圍測試通過，時段與人力已確認。",
          "grant": [
            "test",
            "time",
            "people"
          ],
          "drop": [],
          "effects": {
            "anger": 0,
            "pressure": -17,
            "collaboration": 37,
            "confidence": 63
          }
        },
        {
          "text": "先完成測試，再逐一核對時段及人力並取得確認。",
          "anger": 3,
          "minutes": 480,
          "next": "verify_path2",
          "feedback": "全部準備確認完成，但耗時較多。",
          "grant": [
            "test",
            "time",
            "people"
          ],
          "drop": [],
          "effects": {
            "anger": 3,
            "pressure": -17,
            "collaboration": 33,
            "confidence": 63
          }
        },
        {
          "text": "先以功能可行性回報完成，測試紀錄晚點再補。",
          "anger": 12,
          "minutes": 45,
          "next": "verify_path3",
          "feedback": "功能可行不等於驗收，仍需實測。",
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
          "text": "測試通過後只確認專案時段，未核對支援人員。",
          "anger": 5,
          "minutes": 360,
          "next": "verify_path4",
          "feedback": "已有測試證據及上線時段，還缺人力確認。",
          "grant": [
            "test",
            "time"
          ],
          "drop": [],
          "effects": {
            "anger": 5,
            "pressure": -13,
            "collaboration": 11,
            "confidence": 55
          }
        }
      ]
    },
    "authority_path4": {
      "title": "人有空，帳號還沒開",
      "scene": "原測試人員終於有空，但正式帳號尚未授權，時段即將流失。\n\n人到了，帳號沒到；這次等的不是同一班車。",
      "choices": [
        {
          "text": "立即完成正式授權及重新安排人力。",
          "anger": 2,
          "minutes": 60,
          "next": "verify",
          "feedback": "正式授權及人力時段已安排。",
          "grant": [
            "authority"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -4,
            "collaboration": 10,
            "confidence": 12
          }
        },
        {
          "text": "協調替代時段，同步取得帳號授權。",
          "anger": 2,
          "minutes": 90,
          "next": "verify",
          "feedback": "不需額外主管決策，已取得授權及資源。",
          "grant": [
            "authority"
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
          "text": "繼續等待原人員與帳號都就緒。",
          "anger": 8,
          "minutes": 120,
          "next": "authority_path4_again",
          "feedback": "未解除目前的工作障礙。",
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
          "text": "先保留時段，暫不申請授權。",
          "anger": 10,
          "minutes": 120,
          "next": "authority_path4_again",
          "feedback": "問題仍未解決，時間持續流失。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 21,
            "pressure": 20,
            "collaboration": -4,
            "confidence": -4
          }
        }
      ]
    },
    "authority_path4_again": {
      "title": "再次遇到阻礙｜人有空，帳號還沒開",
      "scene": "時間又過了一段。原測試人員終於有空，但正式帳號尚未授權，時段即將流失。先前已完成的成果仍保留，但目前的缺口尚未解決。",
      "choices": [
        {
          "text": "立即完成正式授權及重新安排人力。",
          "anger": 2,
          "minutes": 60,
          "next": "verify",
          "feedback": "正式授權及人力時段已安排。",
          "grant": [
            "authority"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -4,
            "collaboration": 10,
            "confidence": 12
          }
        },
        {
          "text": "協調替代時段，同步取得帳號授權。",
          "anger": 2,
          "minutes": 90,
          "next": "verify",
          "feedback": "不需額外主管決策，已取得授權及資源。",
          "grant": [
            "authority"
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
          "next": "authority_path4",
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
    "verify": {
      "title": "確認上線準備",
      "scene": "已取得合法授權及資源安排。需要實際測試，以及時段、人力與測試範圍一致。",
      "choices": [
        {
          "text": "執行完整約定測試，同步核對週一時段及支援人力。",
          "anger": 0,
          "minutes": 420,
          "next": "verify_path1",
          "feedback": "約定範圍測試通過，時段與人力已確認。",
          "grant": [
            "test",
            "time",
            "people"
          ],
          "drop": [],
          "effects": {
            "anger": 0,
            "pressure": -17,
            "collaboration": 37,
            "confidence": 63
          }
        },
        {
          "text": "先完成測試，再逐一核對時段及人力並取得確認。",
          "anger": 3,
          "minutes": 480,
          "next": "verify_path2",
          "feedback": "全部準備確認完成，但耗時較多。",
          "grant": [
            "test",
            "time",
            "people"
          ],
          "drop": [],
          "effects": {
            "anger": 3,
            "pressure": -17,
            "collaboration": 33,
            "confidence": 63
          }
        },
        {
          "text": "先以功能可行性回報完成，測試紀錄晚點再補。",
          "anger": 12,
          "minutes": 45,
          "next": "verify_path3",
          "feedback": "功能可行不等於驗收，仍需實測。",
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
          "text": "測試通過後只確認專案時段，未核對支援人員。",
          "anger": 5,
          "minutes": 360,
          "next": "verify_path4",
          "feedback": "已有測試證據及上線時段，還缺人力確認。",
          "grant": [
            "test",
            "time"
          ],
          "drop": [],
          "effects": {
            "anger": 5,
            "pressure": -13,
            "collaboration": 11,
            "confidence": 55
          }
        }
      ]
    },
    "verify_path1": {
      "title": "測試與時段一致",
      "scene": "約定範圍測試通過，專案窗口及資源窗口確認週一的相同範圍與支援。\n\n測試、執行時段及支援人力已確認。任務是上線準備確認，不是今天實際上線。",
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
          "drop": [],
          "ending": "主管取得測試證據、時段、人力及範圍限制，知道週一可以依何種範圍推進。",
          "effects": {
            "anger": 0,
            "pressure": -9,
            "collaboration": 8,
            "confidence": 22
          }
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
          "drop": [],
          "ending": "三方共同展示一致的準備結果，主管確認已取得可執行結論。",
          "effects": {
            "anger": 0,
            "pressure": -9,
            "collaboration": 12,
            "confidence": 22
          }
        },
        {
          "text": "把所有 Teams 討論及 Mail 轉交，未整理結論。",
          "anger": 7,
          "minutes": 25,
          "next": "deliver_path3",
          "feedback": "訊息未轉成可使用的結論。",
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
          "text": "等下次例行會議才回報，不確認交付期限。",
          "anger": 6,
          "minutes": 90,
          "next": "deliver_path4",
          "feedback": "尚未交付，等待增加延誤。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 13,
            "pressure": 14,
            "collaboration": -4,
            "confidence": -4
          }
        }
      ]
    },
    "verify_path2": {
      "title": "逐項取得驗收證據",
      "scene": "測試先完成，再逐一核對週一時段與支援人員，三項結果皆可核實。\n\n測試、執行時段及支援人力已確認。任務是上線準備確認，不是今天實際上線。",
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
          "drop": [],
          "ending": "主管取得測試證據、時段、人力及範圍限制，知道週一可以依何種範圍推進。",
          "effects": {
            "anger": 0,
            "pressure": -9,
            "collaboration": 8,
            "confidence": 22
          }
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
          "drop": [],
          "ending": "三方共同展示一致的準備結果，主管確認已取得可執行結論。",
          "effects": {
            "anger": 0,
            "pressure": -9,
            "collaboration": 12,
            "confidence": 22
          }
        },
        {
          "text": "把所有 Teams 討論及 Mail 轉交，未整理結論。",
          "anger": 7,
          "minutes": 25,
          "next": "deliver_path3",
          "feedback": "訊息未轉成可使用的結論。",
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
          "text": "等下次例行會議才回報，不確認交付期限。",
          "anger": 6,
          "minutes": 90,
          "next": "deliver_path4",
          "feedback": "尚未交付，等待增加延誤。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 13,
            "pressure": 14,
            "collaboration": -4,
            "confidence": -4
          }
        }
      ]
    },
    "verify_path3": {
      "title": "可行不等於已驗收",
      "scene": "主管問測試紀錄，技術窗口說目前只有可行性評估。尚無實際驗收證據。",
      "choices": [
        {
          "text": "完成約定範圍測試，核對時段及人力。",
          "anger": 1,
          "minutes": 420,
          "next": "deliver",
          "feedback": "約定範圍測試通過，時段與人力已確認。",
          "grant": [
            "test",
            "time",
            "people"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -17,
            "collaboration": 33,
            "confidence": 63
          }
        },
        {
          "text": "先完成合法測試，再逐一取得準備確認。",
          "anger": 3,
          "minutes": 480,
          "next": "deliver",
          "feedback": "全部準備確認完成，但耗時較多。",
          "grant": [
            "test",
            "time",
            "people"
          ],
          "drop": [],
          "effects": {
            "anger": 3,
            "pressure": -17,
            "collaboration": 33,
            "confidence": 60
          }
        },
        {
          "text": "先沿用可行性結論等測試紀錄。",
          "anger": 12,
          "minutes": 45,
          "next": "verify_path3_again",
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
          "text": "請技術窗口先口頭保證。",
          "anger": 14,
          "minutes": 45,
          "next": "verify_path3_again",
          "feedback": "問題仍未解決，時間持續流失。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 29,
            "pressure": 21,
            "collaboration": -4,
            "confidence": -29
          }
        }
      ]
    },
    "verify_path3_again": {
      "title": "再次遇到阻礙｜可行不等於已驗收",
      "scene": "時間又過了一段。主管問測試紀錄，技術窗口說目前只有可行性評估。尚無實際驗收證據。先前已完成的成果仍保留，但目前的缺口尚未解決。",
      "choices": [
        {
          "text": "完成約定範圍測試，核對時段及人力。",
          "anger": 1,
          "minutes": 420,
          "next": "deliver",
          "feedback": "約定範圍測試通過，時段與人力已確認。",
          "grant": [
            "test",
            "time",
            "people"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -17,
            "collaboration": 33,
            "confidence": 63
          }
        },
        {
          "text": "先完成合法測試，再逐一取得準備確認。",
          "anger": 3,
          "minutes": 480,
          "next": "deliver",
          "feedback": "全部準備確認完成，但耗時較多。",
          "grant": [
            "test",
            "time",
            "people"
          ],
          "drop": [],
          "effects": {
            "anger": 3,
            "pressure": -17,
            "collaboration": 33,
            "confidence": 60
          }
        },
        {
          "text": "延續原做法，暫不處理剩餘缺口。",
          "anger": 8,
          "minutes": 30,
          "next": "verify_path3",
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
    "verify_path4": {
      "title": "測試過了，人力還沒確認",
      "scene": "測試與專案時段已有證據，資源窗口尚未確認支援人員。\n\n測試與時段已有證據，但支援人員尚未正式確認。",
      "choices": [
        {
          "text": "直接確認支援人員與相同範圍、時段。",
          "anger": 2,
          "minutes": 30,
          "next": "handoffPeople_path1",
          "feedback": "人力確認完成。",
          "grant": [
            "people"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -9,
            "collaboration": 22,
            "confidence": 8
          }
        },
        {
          "text": "先保留時段，再約資源窗口確認可用人員。",
          "anger": 4,
          "minutes": 60,
          "next": "handoffPeople_path2",
          "feedback": "人力與時段確認一致。",
          "grant": [
            "people"
          ],
          "drop": [],
          "effects": {
            "anger": 4,
            "pressure": -9,
            "collaboration": 22,
            "confidence": 8
          }
        },
        {
          "text": "用先前口頭承諾當正式確認。",
          "anger": 8,
          "minutes": 30,
          "next": "handoffPeople_path3",
          "feedback": "缺少可核實的支援安排。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 17,
            "pressure": 12,
            "collaboration": -4,
            "confidence": -22
          }
        },
        {
          "text": "重新安排完整三方會議。",
          "anger": 5,
          "minutes": 80,
          "next": "handoffPeople_path4",
          "feedback": "重新同步後人力確認完成。",
          "grant": [
            "people"
          ],
          "drop": [],
          "effects": {
            "anger": 5,
            "pressure": -4,
            "collaboration": 26,
            "confidence": 8
          }
        }
      ]
    },
    "handoffPeople_path1": {
      "title": "支援人員確認",
      "scene": "資源窗口核對測試範圍及時段，正式確認支援人力。\n\n測試、執行時段及支援人力已確認。任務是上線準備確認，不是今天實際上線。",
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
          "drop": [],
          "ending": "主管取得測試證據、時段、人力及範圍限制，知道週一可以依何種範圍推進。",
          "effects": {
            "anger": 0,
            "pressure": -9,
            "collaboration": 8,
            "confidence": 22
          }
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
          "drop": [],
          "ending": "三方共同展示一致的準備結果，主管確認已取得可執行結論。",
          "effects": {
            "anger": 0,
            "pressure": -9,
            "collaboration": 12,
            "confidence": 22
          }
        },
        {
          "text": "把所有 Teams 討論及 Mail 轉交，未整理結論。",
          "anger": 7,
          "minutes": 25,
          "next": "deliver_path3",
          "feedback": "訊息未轉成可使用的結論。",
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
          "text": "等下次例行會議才回報，不確認交付期限。",
          "anger": 6,
          "minutes": 90,
          "next": "deliver_path4",
          "feedback": "尚未交付，等待增加延誤。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 13,
            "pressure": 14,
            "collaboration": -4,
            "confidence": -4
          }
        }
      ]
    },
    "handoffPeople_path2": {
      "title": "保留時段再補人",
      "scene": "專案時段保留成功，資源窗口已確認能配合的支援人員。\n\n測試、執行時段及支援人力已確認。任務是上線準備確認，不是今天實際上線。",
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
          "drop": [],
          "ending": "主管取得測試證據、時段、人力及範圍限制，知道週一可以依何種範圍推進。",
          "effects": {
            "anger": 0,
            "pressure": -9,
            "collaboration": 8,
            "confidence": 22
          }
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
          "drop": [],
          "ending": "三方共同展示一致的準備結果，主管確認已取得可執行結論。",
          "effects": {
            "anger": 0,
            "pressure": -9,
            "collaboration": 12,
            "confidence": 22
          }
        },
        {
          "text": "把所有 Teams 討論及 Mail 轉交，未整理結論。",
          "anger": 7,
          "minutes": 25,
          "next": "deliver_path3",
          "feedback": "訊息未轉成可使用的結論。",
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
          "text": "等下次例行會議才回報，不確認交付期限。",
          "anger": 6,
          "minutes": 90,
          "next": "deliver_path4",
          "feedback": "尚未交付，等待增加延誤。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 13,
            "pressure": 14,
            "collaboration": -4,
            "confidence": -4
          }
        }
      ]
    },
    "handoffPeople_path3": {
      "title": "口頭承諾失效",
      "scene": "原本答應協助的人另有任務，先前口頭承諾無法作為正式安排。",
      "choices": [
        {
          "text": "直接取得相同時段與範圍的人力確認。",
          "anger": 2,
          "minutes": 30,
          "next": "deliver",
          "feedback": "人力確認完成。",
          "grant": [
            "people"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -9,
            "collaboration": 22,
            "confidence": 8
          }
        },
        {
          "text": "重新同步三方，正式確認支援安排。",
          "anger": 4,
          "minutes": 60,
          "next": "deliver",
          "feedback": "人力與時段確認一致。",
          "grant": [
            "people"
          ],
          "drop": [],
          "effects": {
            "anger": 4,
            "pressure": -4,
            "collaboration": 26,
            "confidence": 8
          }
        },
        {
          "text": "仍沿用原口頭承諾。",
          "anger": 8,
          "minutes": 30,
          "next": "handoffPeople_path3_again",
          "feedback": "未解除目前的工作障礙。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 17,
            "pressure": 12,
            "collaboration": -4,
            "confidence": -22
          }
        },
        {
          "text": "請專案窗口自己找人。",
          "anger": 10,
          "minutes": 30,
          "next": "handoffPeople_path3_again",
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
    "handoffPeople_path3_again": {
      "title": "再次遇到阻礙｜口頭承諾失效",
      "scene": "時間又過了一段。原本答應協助的人另有任務，先前口頭承諾無法作為正式安排。先前已完成的成果仍保留，但目前的缺口尚未解決。",
      "choices": [
        {
          "text": "直接取得相同時段與範圍的人力確認。",
          "anger": 2,
          "minutes": 30,
          "next": "deliver",
          "feedback": "人力確認完成。",
          "grant": [
            "people"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -9,
            "collaboration": 22,
            "confidence": 8
          }
        },
        {
          "text": "重新同步三方，正式確認支援安排。",
          "anger": 4,
          "minutes": 60,
          "next": "deliver",
          "feedback": "人力與時段確認一致。",
          "grant": [
            "people"
          ],
          "drop": [],
          "effects": {
            "anger": 4,
            "pressure": -4,
            "collaboration": 26,
            "confidence": 8
          }
        },
        {
          "text": "延續原做法，暫不處理剩餘缺口。",
          "anger": 8,
          "minutes": 30,
          "next": "handoffPeople_path3",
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
    "handoffPeople_path4": {
      "title": "重新同步完成",
      "scene": "短會中三方核對測試、時段及人員，支援缺口已補齊。\n\n測試、執行時段及支援人力已確認。任務是上線準備確認，不是今天實際上線。",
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
          "drop": [],
          "ending": "主管取得測試證據、時段、人力及範圍限制，知道週一可以依何種範圍推進。",
          "effects": {
            "anger": 0,
            "pressure": -9,
            "collaboration": 8,
            "confidence": 22
          }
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
          "drop": [],
          "ending": "三方共同展示一致的準備結果，主管確認已取得可執行結論。",
          "effects": {
            "anger": 0,
            "pressure": -9,
            "collaboration": 12,
            "confidence": 22
          }
        },
        {
          "text": "把所有 Teams 討論及 Mail 轉交，未整理結論。",
          "anger": 7,
          "minutes": 25,
          "next": "deliver_path3",
          "feedback": "訊息未轉成可使用的結論。",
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
          "text": "等下次例行會議才回報，不確認交付期限。",
          "anger": 6,
          "minutes": 90,
          "next": "deliver_path4",
          "feedback": "尚未交付，等待增加延誤。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 13,
            "pressure": 14,
            "collaboration": -4,
            "confidence": -4
          }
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
          "drop": [],
          "ending": "主管取得測試證據、時段、人力及範圍限制，知道週一可以依何種範圍推進。",
          "effects": {
            "anger": 0,
            "pressure": -9,
            "collaboration": 8,
            "confidence": 22
          }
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
          "drop": [],
          "ending": "三方共同展示一致的準備結果，主管確認已取得可執行結論。",
          "effects": {
            "anger": 0,
            "pressure": -9,
            "collaboration": 12,
            "confidence": 22
          }
        },
        {
          "text": "把所有 Teams 討論及 Mail 轉交，未整理結論。",
          "anger": 7,
          "minutes": 25,
          "next": "deliver_path3",
          "feedback": "訊息未轉成可使用的結論。",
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
          "text": "等下次例行會議才回報，不確認交付期限。",
          "anger": 6,
          "minutes": 90,
          "next": "deliver_path4",
          "feedback": "尚未交付，等待增加延誤。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 13,
            "pressure": 14,
            "collaboration": -4,
            "confidence": -4
          }
        }
      ]
    },
    "deliver_path3": {
      "title": "訊息很多，結論在哪？",
      "scene": "主管收到整串往返訊息，卻無法直接判斷週一能否開始。你仍需整合結果。\n\n主管需要的是結論，不是整部 Mail 往來史。",
      "choices": [
        {
          "text": "整理三項已確認結果與範圍限制，正式交付。",
          "anger": 1,
          "minutes": 20,
          "next": "done",
          "feedback": "完整確認結果已交付。",
          "grant": [
            "deliver"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -9,
            "collaboration": 8,
            "confidence": 22
          }
        },
        {
          "text": "用短會展示三方一致的結論。",
          "anger": 2,
          "minutes": 30,
          "next": "done",
          "feedback": "完成交接及結果確認。",
          "grant": [
            "deliver"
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
          "text": "再補轉寄測試紀錄，仍不整理結論。",
          "anger": 7,
          "minutes": 25,
          "next": "deliver_path3_again",
          "feedback": "未解除目前的工作障礙。",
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
          "text": "請主管自行從討論中找答案。",
          "anger": 9,
          "minutes": 25,
          "next": "deliver_path3_again",
          "feedback": "問題仍未解決，時間持續流失。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 19,
            "pressure": 14,
            "collaboration": -20,
            "confidence": -4
          }
        }
      ]
    },
    "deliver_path3_again": {
      "title": "再次遇到阻礙｜訊息很多，結論在哪？",
      "scene": "時間又過了一段。主管收到整串往返訊息，卻無法直接判斷週一能否開始。你仍需整合結果。先前已完成的成果仍保留，但目前的缺口尚未解決。",
      "choices": [
        {
          "text": "整理三項已確認結果與範圍限制，正式交付。",
          "anger": 1,
          "minutes": 20,
          "next": "done",
          "feedback": "完整確認結果已交付。",
          "grant": [
            "deliver"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -9,
            "collaboration": 8,
            "confidence": 22
          }
        },
        {
          "text": "用短會展示三方一致的結論。",
          "anger": 2,
          "minutes": 30,
          "next": "done",
          "feedback": "完成交接及結果確認。",
          "grant": [
            "deliver"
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
      "title": "下一次會議還沒到",
      "scene": "週一準備工作需要現在的結論，等待下一次例會使交接延後。",
      "choices": [
        {
          "text": "現在直接交付完整確認結果。",
          "anger": 1,
          "minutes": 20,
          "next": "done",
          "feedback": "完整確認結果已交付。",
          "grant": [
            "deliver"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -9,
            "collaboration": 8,
            "confidence": 22
          }
        },
        {
          "text": "安排短會確認接收。",
          "anger": 2,
          "minutes": 30,
          "next": "done",
          "feedback": "完成交接及結果確認。",
          "grant": [
            "deliver"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -9,
            "collaboration": 8,
            "confidence": 22
          }
        },
        {
          "text": "繼續等待例會。",
          "anger": 6,
          "minutes": 90,
          "next": "deliver_path4_again",
          "feedback": "未解除目前的工作障礙。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 13,
            "pressure": 14,
            "collaboration": -4,
            "confidence": -4
          }
        },
        {
          "text": "只告知目前有結果，暫不交付。",
          "anger": 8,
          "minutes": 90,
          "next": "deliver_path4_again",
          "feedback": "問題仍未解決，時間持續流失。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 17,
            "pressure": 17,
            "collaboration": -4,
            "confidence": -4
          }
        }
      ]
    },
    "deliver_path4_again": {
      "title": "再次遇到阻礙｜下一次會議還沒到",
      "scene": "時間又過了一段。週一準備工作需要現在的結論，等待下一次例會使交接延後。先前已完成的成果仍保留，但目前的缺口尚未解決。",
      "choices": [
        {
          "text": "現在直接交付完整確認結果。",
          "anger": 1,
          "minutes": 20,
          "next": "done",
          "feedback": "完整確認結果已交付。",
          "grant": [
            "deliver"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -9,
            "collaboration": 8,
            "confidence": 22
          }
        },
        {
          "text": "安排短會確認接收。",
          "anger": 2,
          "minutes": 30,
          "next": "done",
          "feedback": "完成交接及結果確認。",
          "grant": [
            "deliver"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -9,
            "collaboration": 8,
            "confidence": 22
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
  "id": "CH02",
  "version": "1.3",
  "status": "IMPLEMENTED",
  "initialAnger": 35,
  "openingTitle": "一週後的專案會議・09:00",
  "opening": "上星期的例行專案會議上，主管當面交代你確認：能否在下週一啟用一套新的內部申請流程。技術窗口要確認系統設定與測試，專案窗口要確認上線時程，資源窗口要安排人力。你會後只寄了一封 Mail 給相關窗口，之後沒有主動追蹤。一週過去，技術窗口沒回信、專案窗口說還要確認、資源窗口則在等技術結果。今天的例行會議上，主管翻開上次的會議紀錄：「上星期請你確認的事情，現在有結果了嗎？」",
  "confirmedRuleIds": [
    "MGR-011",
    "MGR-013",
    "MGR-014",
    "MGR-015",
    "GAME-001",
    "GAME-003"
  ],
  "supervisorCommunication": {
    "status": "CONFIRMED",
    "assignment": "例行會議當面交辦",
    "followup": "當面或 Teams 直接確認；不用 Mail 對下屬交辦或追蹤",
    "employeeMail": "員工與其他窗口仍可能寄 Mail，但不得以寄信代替追蹤"
  },
  "legacyVersion": "0.7.1",
  "validation": {
    "method": "bounded breadth-first state exploration using equivalent transition logic; not exhaustive if capped",
    "testedStates": 100000,
    "exhaustive": false,
    "reachedNodes": 34,
    "totalNodes": 34,
    "outcomes": {
      "win": 22312,
      "conditional": 14054
    },
    "examples": {
      "win": {
        "metrics": {
          "anger": 37,
          "pressure": 25,
          "collaboration": 82,
          "confidence": 89
        },
        "flags": 7
      },
      "conditional": {
        "metrics": {
          "anger": 55,
          "pressure": 38,
          "collaboration": 76,
          "confidence": 73
        },
        "flags": 7
      }
    },
    "storyGraphPreserved": true
  },
  "narrativeRule": "每個工作選項進入獨立情境；錯誤有實際後果及補救支線，僅在工作狀態一致時合流。",
  "endingText": "主管取得可核實的測試、上線時段與支援人力確認。你不再把寄出 Mail 當成完成，而是交付跨部門共同成果。",
  "initialMetrics": {
    "anger": 35,
    "pressure": 42,
    "collaboration": 45,
    "confidence": 42
  },
  "thresholds": {
    "anger": 100,
    "pressure": 100,
    "collaboration": 60,
    "confidence": 80
  }
};
