window.CHAPTER04 = {
  "id": "CH04",
  "num": "04",
  "title": "這個風險為什麼現在才說？",
  "version": "1.3",
  "status": "IMPLEMENTED",
  "initialAnger": 50,
  "deadline": 7200,
  "timeLabel": "週一09:00 起",
  "mission": "用可比較的製程趨勢與數據判斷品質及產能風險，依核准品質程序分級、控制及處置受影響批次，驗證措施、交付剩餘風險與持續監測；必要時才升級，依法規與品質程序的必要通報不得省略。",
  "openingTitle": "例行製程改善會議・週一09:00",
  "opening": "主管在例行會議交代你管理一項製程的品質與產能風險。過去五批首次檢驗良率連續下降，但你每次只回報最終檢驗結果。今天主管發現返工及處理時間增加。連續五批各200件，首次檢驗不合格數為2、3、5、8、12件（1%、1.5%、2.5%、4%、6%）。同期每批平均處理時間由8升至11小時。各批最終是否符合放行要求仍須依品質程序判定，首次檢驗良率不等於放行合格率。主管問：「這些數字上星期就有了。你有沒有看趨勢？你打算怎麼管理這個風險？」",
  "fictionalData": {
    "note": "完全虛構教學數據，非任何實際公司、產品或品質標準；預警門檻不等於放行標準。",
    "batchSize": 200,
    "beforeFirstRejects": [
      2,
      3,
      5,
      8,
      12
    ],
    "afterFirstRejects": [
      2,
      2,
      1
    ],
    "scenarioAlert": "連續兩批首次不合格率達4%觸發調查",
    "beforeHoursRange": [
      8,
      11
    ],
    "afterHours": [
      8,
      8,
      8
    ]
  },
  "confirmedRuleIds": [
    "MGR-011",
    "MGR-013",
    "MGR-014",
    "MGR-015",
    "MGR-016",
    "GAME-001",
    "GAME-003"
  ],
  "legacyVersion": "0.9.1",
  "evidence": {
    "data": "可比較批次與正確指標",
    "risk": "風險分級及影響評估",
    "contain": "核准的暫時控制及必要通報",
    "investigate": "受控調查與核准措施",
    "dispose": "受影響批次依程序處置",
    "verify": "代表性多批控制驗證",
    "monitor": "剩餘風險、責任人與監測安排"
  },
  "required": [
    "data",
    "risk",
    "contain",
    "investigate",
    "dispose",
    "verify",
    "monitor"
  ],
  "stages": {
    "start": {
      "title": "核對趨勢",
      "scene": "五批各200件，首次不合格2、3、5、8、12件（1%、1.5%、2.5%、4%、6%）；平均處理時間8升至11小時。首次檢驗不等於最終放行。\n\n最後檢驗看似過關，返工時間卻默默把帳算了回來。",
      "choices": [
        {
          "text": "核對各批條件、檢驗方法與首次不合格定義，逐批比較。",
          "anger": 2,
          "minutes": 60,
          "next": "start_path1",
          "feedback": "五批可比，惡化趨勢得到核實。",
          "grant": [
            "data"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -9,
            "collaboration": 3,
            "confidence": 31
          }
        },
        {
          "text": "先按產品條件分層，再核對檢驗一致性與處理時間。",
          "anger": 3,
          "minutes": 90,
          "next": "start_path2",
          "feedback": "確認分層後仍存在相同惡化趨勢。",
          "grant": [
            "data"
          ],
          "drop": [],
          "effects": {
            "anger": 3,
            "pressure": -9,
            "collaboration": 3,
            "confidence": 31
          }
        },
        {
          "text": "先以五批平均3%評估是否異常。",
          "anger": 8,
          "minutes": 45,
          "next": "start_path3",
          "feedback": "平均掩蓋近期4%與6%的趨勢，仍須逐批查證。",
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
          "text": "先查返工工時及最終處置，再回查首次檢驗數據。",
          "anger": 4,
          "minutes": 80,
          "next": "start_path4",
          "feedback": "完成指標核對與趨勢比較。",
          "grant": [
            "data"
          ],
          "drop": [],
          "effects": {
            "anger": 4,
            "pressure": -9,
            "collaboration": 3,
            "confidence": 28
          }
        }
      ]
    },
    "start_path1": {
      "title": "五批數據確實可比",
      "scene": "你核對檢驗方法與批次條件，確認不合格率從1%連續上升至6%。\n\n本情境內部預警：連續兩批首次不合格率達4%觸發調查；已達4%、6%。這不是放行標準。疑似重大品質風險須依程序立即通報。",
      "choices": [
        {
          "text": "評估品質、返工與產能影響，依預警程序分級並啟動必要控制。",
          "anger": 2,
          "minutes": 60,
          "next": "risk_path1",
          "feedback": "風險已量化，需按程序控制。",
          "grant": [
            "risk"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -9,
            "collaboration": 8,
            "confidence": 15
          }
        },
        {
          "text": "先確認受影響範圍及最壞情況，同步與品質窗口完成分級。",
          "anger": 3,
          "minutes": 75,
          "next": "risk_path2",
          "feedback": "品質與產能風險已分級。",
          "grant": [
            "risk"
          ],
          "drop": [],
          "effects": {
            "anger": 3,
            "pressure": -9,
            "collaboration": 12,
            "confidence": 15
          }
        },
        {
          "text": "先等下一批數據，確認是否連續第三批惡化。",
          "anger": 10,
          "minutes": 120,
          "next": "risk_path3",
          "feedback": "預警已觸發，等待延誤控制。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 21,
            "pressure": 20,
            "collaboration": -4,
            "confidence": -4
          }
        },
        {
          "text": "將所有單件異常都列為重大事件，請主管逐項判斷。",
          "anger": 8,
          "minutes": 90,
          "next": "risk_path4",
          "feedback": "分級未完成，也未依權限控制。",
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
    "start_path2": {
      "title": "分層後趨勢仍存在",
      "scene": "產品條件分層後仍見相同惡化方向，檢驗口徑一致。\n\n本情境內部預警：連續兩批首次不合格率達4%觸發調查；已達4%、6%。這不是放行標準。疑似重大品質風險須依程序立即通報。",
      "choices": [
        {
          "text": "評估品質、返工與產能影響，依預警程序分級並啟動必要控制。",
          "anger": 2,
          "minutes": 60,
          "next": "risk_path1",
          "feedback": "風險已量化，需按程序控制。",
          "grant": [
            "risk"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -9,
            "collaboration": 8,
            "confidence": 15
          }
        },
        {
          "text": "先確認受影響範圍及最壞情況，同步與品質窗口完成分級。",
          "anger": 3,
          "minutes": 75,
          "next": "risk_path2",
          "feedback": "品質與產能風險已分級。",
          "grant": [
            "risk"
          ],
          "drop": [],
          "effects": {
            "anger": 3,
            "pressure": -9,
            "collaboration": 12,
            "confidence": 15
          }
        },
        {
          "text": "先等下一批數據，確認是否連續第三批惡化。",
          "anger": 10,
          "minutes": 120,
          "next": "risk_path3",
          "feedback": "預警已觸發，等待延誤控制。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 21,
            "pressure": 20,
            "collaboration": -4,
            "confidence": -4
          }
        },
        {
          "text": "將所有單件異常都列為重大事件，請主管逐項判斷。",
          "anger": 8,
          "minutes": 90,
          "next": "risk_path4",
          "feedback": "分級未完成，也未依權限控制。",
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
    "start_path3": {
      "title": "平均3%的錯覺",
      "scene": "平均值看似不高，但品質窗口指出最近兩批已達4%、6%，需要逐批核對。\n\n平均值很會安慰人，最近兩批數據可不這麼想。",
      "choices": [
        {
          "text": "重新核對各批條件及首次檢驗定義。",
          "anger": 2,
          "minutes": 60,
          "next": "risk",
          "feedback": "五批可比，惡化趨勢得到核實。",
          "grant": [
            "data"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -4,
            "collaboration": 3,
            "confidence": 31
          }
        },
        {
          "text": "按條件分層並核對時間與檢驗紀錄。",
          "anger": 3,
          "minutes": 90,
          "next": "risk",
          "feedback": "確認分層後仍存在相同惡化趨勢。",
          "grant": [
            "data"
          ],
          "drop": [],
          "effects": {
            "anger": 3,
            "pressure": -9,
            "collaboration": 3,
            "confidence": 31
          }
        },
        {
          "text": "仍以平均值判斷。",
          "anger": 8,
          "minutes": 45,
          "next": "start_path3_again",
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
          "text": "只看最終檢驗結果。",
          "anger": 10,
          "minutes": 45,
          "next": "start_path3_again",
          "feedback": "問題仍未解決，時間持續流失。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 21,
            "pressure": 15,
            "collaboration": -4,
            "confidence": -22
          }
        }
      ]
    },
    "start_path3_again": {
      "title": "再次遇到阻礙｜平均3%的錯覺",
      "scene": "時間又過了一段。平均值看似不高，但品質窗口指出最近兩批已達4%、6%，需要逐批核對。先前已完成的成果仍保留，但目前的缺口尚未解決。",
      "choices": [
        {
          "text": "重新核對各批條件及首次檢驗定義。",
          "anger": 2,
          "minutes": 60,
          "next": "risk",
          "feedback": "五批可比，惡化趨勢得到核實。",
          "grant": [
            "data"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -4,
            "collaboration": 3,
            "confidence": 31
          }
        },
        {
          "text": "按條件分層並核對時間與檢驗紀錄。",
          "anger": 3,
          "minutes": 90,
          "next": "risk",
          "feedback": "確認分層後仍存在相同惡化趨勢。",
          "grant": [
            "data"
          ],
          "drop": [],
          "effects": {
            "anger": 3,
            "pressure": -9,
            "collaboration": 3,
            "confidence": 31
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
      "title": "返工成本也在上升",
      "scene": "你從工時與批次處置回查首次檢驗，確認品質及處理時間的趨勢。\n\n本情境內部預警：連續兩批首次不合格率達4%觸發調查；已達4%、6%。這不是放行標準。疑似重大品質風險須依程序立即通報。",
      "choices": [
        {
          "text": "評估品質、返工與產能影響，依預警程序分級並啟動必要控制。",
          "anger": 2,
          "minutes": 60,
          "next": "risk_path1",
          "feedback": "風險已量化，需按程序控制。",
          "grant": [
            "risk"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -9,
            "collaboration": 8,
            "confidence": 15
          }
        },
        {
          "text": "先確認受影響範圍及最壞情況，同步與品質窗口完成分級。",
          "anger": 3,
          "minutes": 75,
          "next": "risk_path2",
          "feedback": "品質與產能風險已分級。",
          "grant": [
            "risk"
          ],
          "drop": [],
          "effects": {
            "anger": 3,
            "pressure": -9,
            "collaboration": 12,
            "confidence": 15
          }
        },
        {
          "text": "先等下一批數據，確認是否連續第三批惡化。",
          "anger": 10,
          "minutes": 120,
          "next": "risk_path3",
          "feedback": "預警已觸發，等待延誤控制。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 21,
            "pressure": 20,
            "collaboration": -4,
            "confidence": -4
          }
        },
        {
          "text": "將所有單件異常都列為重大事件，請主管逐項判斷。",
          "anger": 8,
          "minutes": 90,
          "next": "risk_path4",
          "feedback": "分級未完成，也未依權限控制。",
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
    "risk": {
      "title": "評估風險與控制門檻",
      "scene": "本情境內部預警：連續兩批首次不合格率達4%觸發調查；已達4%、6%。這不是放行標準。疑似重大品質風險須依程序立即通報。",
      "choices": [
        {
          "text": "評估品質、返工與產能影響，依預警程序分級並啟動必要控制。",
          "anger": 2,
          "minutes": 60,
          "next": "risk_path1",
          "feedback": "風險已量化，需按程序控制。",
          "grant": [
            "risk"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -9,
            "collaboration": 8,
            "confidence": 15
          }
        },
        {
          "text": "先確認受影響範圍及最壞情況，同步與品質窗口完成分級。",
          "anger": 3,
          "minutes": 75,
          "next": "risk_path2",
          "feedback": "品質與產能風險已分級。",
          "grant": [
            "risk"
          ],
          "drop": [],
          "effects": {
            "anger": 3,
            "pressure": -9,
            "collaboration": 12,
            "confidence": 15
          }
        },
        {
          "text": "先等下一批數據，確認是否連續第三批惡化。",
          "anger": 10,
          "minutes": 120,
          "next": "risk_path3",
          "feedback": "預警已觸發，等待延誤控制。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 21,
            "pressure": 20,
            "collaboration": -4,
            "confidence": -4
          }
        },
        {
          "text": "將所有單件異常都列為重大事件，請主管逐項判斷。",
          "anger": 8,
          "minutes": 90,
          "next": "risk_path4",
          "feedback": "分級未完成，也未依權限控制。",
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
    "risk_path1": {
      "title": "預警門檻已觸發",
      "scene": "你量化品質、返工及產能影響，確認必須依程序啟動調查與控制。\n\n已觸發調查。受影響批次須由品質窗口依程序評估、隔離與處置。你不能自行改標準。",
      "choices": [
        {
          "text": "按核准程序暫時控制、隔離及必要通報，協同安排調查。",
          "anger": 4,
          "minutes": 100,
          "next": "contain_path1",
          "feedback": "控制措施及必要通報已落實。",
          "grant": [
            "contain"
          ],
          "drop": [],
          "effects": {
            "anger": 4,
            "pressure": -9,
            "collaboration": 19,
            "confidence": 12
          }
        },
        {
          "text": "由品質窗口確認適用隔離範圍，你同步安排受控調查及產能應對。",
          "anger": 3,
          "minutes": 120,
          "next": "contain_path2",
          "feedback": "在專業權限內完成控制。",
          "grant": [
            "contain"
          ],
          "drop": [],
          "effects": {
            "anger": 3,
            "pressure": -9,
            "collaboration": 19,
            "confidence": 12
          }
        },
        {
          "text": "先完成根因調查，再決定是否隔離受影響批次。",
          "anger": 12,
          "minutes": 90,
          "next": "contain_path3",
          "feedback": "根因未知不代表能延後必要控制。",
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
          "text": "把風險數據交主管，等待他逐項指示再處理。",
          "anger": 8,
          "minutes": 75,
          "next": "contain_path4",
          "feedback": "權限內及程序要求的控制尚未執行。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 17,
            "pressure": 17,
            "collaboration": -20,
            "confidence": -4
          }
        }
      ]
    },
    "risk_path2": {
      "title": "影響範圍已確認",
      "scene": "品質窗口共同確認受影響批次及風險分級，必要通報按程序執行。\n\n已觸發調查。受影響批次須由品質窗口依程序評估、隔離與處置。你不能自行改標準。",
      "choices": [
        {
          "text": "按核准程序暫時控制、隔離及必要通報，協同安排調查。",
          "anger": 4,
          "minutes": 100,
          "next": "contain_path1",
          "feedback": "控制措施及必要通報已落實。",
          "grant": [
            "contain"
          ],
          "drop": [],
          "effects": {
            "anger": 4,
            "pressure": -9,
            "collaboration": 19,
            "confidence": 12
          }
        },
        {
          "text": "由品質窗口確認適用隔離範圍，你同步安排受控調查及產能應對。",
          "anger": 3,
          "minutes": 120,
          "next": "contain_path2",
          "feedback": "在專業權限內完成控制。",
          "grant": [
            "contain"
          ],
          "drop": [],
          "effects": {
            "anger": 3,
            "pressure": -9,
            "collaboration": 19,
            "confidence": 12
          }
        },
        {
          "text": "先完成根因調查，再決定是否隔離受影響批次。",
          "anger": 12,
          "minutes": 90,
          "next": "contain_path3",
          "feedback": "根因未知不代表能延後必要控制。",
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
          "text": "把風險數據交主管，等待他逐項指示再處理。",
          "anger": 8,
          "minutes": 75,
          "next": "contain_path4",
          "feedback": "權限內及程序要求的控制尚未執行。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 17,
            "pressure": 17,
            "collaboration": -20,
            "confidence": -4
          }
        }
      ]
    },
    "risk_path3": {
      "title": "又等了一批",
      "scene": "品質窗口提醒預警規則已觸發，不應等待第三批惡化才控制。",
      "choices": [
        {
          "text": "立即完成影響分級及必要程序。",
          "anger": 2,
          "minutes": 60,
          "next": "contain",
          "feedback": "風險已量化，需按程序控制。",
          "grant": [
            "risk"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -9,
            "collaboration": 8,
            "confidence": 15
          }
        },
        {
          "text": "確認受影響範圍，與品質窗口啟動控制。",
          "anger": 3,
          "minutes": 75,
          "next": "contain",
          "feedback": "品質與產能風險已分級。",
          "grant": [
            "risk"
          ],
          "drop": [],
          "effects": {
            "anger": 3,
            "pressure": -9,
            "collaboration": 8,
            "confidence": 15
          }
        },
        {
          "text": "繼續等更多趨勢資料。",
          "anger": 10,
          "minutes": 120,
          "next": "risk_path3_again",
          "feedback": "未解除目前的工作障礙。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 21,
            "pressure": 20,
            "collaboration": -4,
            "confidence": -4
          }
        },
        {
          "text": "只記錄下一批觀察計畫。",
          "anger": 12,
          "minutes": 120,
          "next": "risk_path3_again",
          "feedback": "問題仍未解決，時間持續流失。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 25,
            "pressure": 18,
            "collaboration": -4,
            "confidence": -4
          }
        }
      ]
    },
    "risk_path3_again": {
      "title": "再次遇到阻礙｜又等了一批",
      "scene": "時間又過了一段。品質窗口提醒預警規則已觸發，不應等待第三批惡化才控制。先前已完成的成果仍保留，但目前的缺口尚未解決。",
      "choices": [
        {
          "text": "立即完成影響分級及必要程序。",
          "anger": 2,
          "minutes": 60,
          "next": "contain",
          "feedback": "風險已量化，需按程序控制。",
          "grant": [
            "risk"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -9,
            "collaboration": 8,
            "confidence": 15
          }
        },
        {
          "text": "確認受影響範圍，與品質窗口啟動控制。",
          "anger": 3,
          "minutes": 75,
          "next": "contain",
          "feedback": "品質與產能風險已分級。",
          "grant": [
            "risk"
          ],
          "drop": [],
          "effects": {
            "anger": 3,
            "pressure": -9,
            "collaboration": 8,
            "confidence": 15
          }
        },
        {
          "text": "延續原做法，暫不處理剩餘缺口。",
          "anger": 8,
          "minutes": 30,
          "next": "risk_path3",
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
    "risk_path4": {
      "title": "主管收到一堆單件訊息",
      "scene": "主管問：「你判斷的風險等級是什麼？」逐件訊息未形成影響評估。\n\nTeams 熱鬧得像在直播，風險分級卻還沒完成。",
      "choices": [
        {
          "text": "量化批次趨勢與影響，依程序分級。",
          "anger": 2,
          "minutes": 60,
          "next": "contain",
          "feedback": "風險已量化，需按程序控制。",
          "grant": [
            "risk"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -9,
            "collaboration": 8,
            "confidence": 15
          }
        },
        {
          "text": "與品質窗口確認範圍及必要通報。",
          "anger": 3,
          "minutes": 75,
          "next": "contain",
          "feedback": "品質與產能風險已分級。",
          "grant": [
            "risk"
          ],
          "drop": [],
          "effects": {
            "anger": 3,
            "pressure": -9,
            "collaboration": 8,
            "confidence": 15
          }
        },
        {
          "text": "仍請主管逐件決定。",
          "anger": 8,
          "minutes": 90,
          "next": "risk_path4_again",
          "feedback": "未解除目前的工作障礙。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 17,
            "pressure": 12,
            "collaboration": -20,
            "confidence": -4
          }
        },
        {
          "text": "只增加異常通知頻率。",
          "anger": 10,
          "minutes": 90,
          "next": "risk_path4_again",
          "feedback": "問題仍未解決，時間持續流失。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 21,
            "pressure": 15,
            "collaboration": -4,
            "confidence": -4
          }
        }
      ]
    },
    "risk_path4_again": {
      "title": "再次遇到阻礙｜主管收到一堆單件訊息",
      "scene": "時間又過了一段。主管問：「你判斷的風險等級是什麼？」逐件訊息未形成影響評估。先前已完成的成果仍保留，但目前的缺口尚未解決。",
      "choices": [
        {
          "text": "量化批次趨勢與影響，依程序分級。",
          "anger": 2,
          "minutes": 60,
          "next": "contain",
          "feedback": "風險已量化，需按程序控制。",
          "grant": [
            "risk"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -9,
            "collaboration": 8,
            "confidence": 15
          }
        },
        {
          "text": "與品質窗口確認範圍及必要通報。",
          "anger": 3,
          "minutes": 75,
          "next": "contain",
          "feedback": "品質與產能風險已分級。",
          "grant": [
            "risk"
          ],
          "drop": [],
          "effects": {
            "anger": 3,
            "pressure": -9,
            "collaboration": 8,
            "confidence": 15
          }
        },
        {
          "text": "延續原做法，暫不處理剩餘缺口。",
          "anger": 8,
          "minutes": 30,
          "next": "risk_path4",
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
    "contain": {
      "title": "先控制，再查因",
      "scene": "已觸發調查。受影響批次須由品質窗口依程序評估、隔離與處置。你不能自行改標準。",
      "choices": [
        {
          "text": "按核准程序暫時控制、隔離及必要通報，協同安排調查。",
          "anger": 4,
          "minutes": 100,
          "next": "contain_path1",
          "feedback": "控制措施及必要通報已落實。",
          "grant": [
            "contain"
          ],
          "drop": [],
          "effects": {
            "anger": 4,
            "pressure": -9,
            "collaboration": 19,
            "confidence": 12
          }
        },
        {
          "text": "由品質窗口確認適用隔離範圍，你同步安排受控調查及產能應對。",
          "anger": 3,
          "minutes": 120,
          "next": "contain_path2",
          "feedback": "在專業權限內完成控制。",
          "grant": [
            "contain"
          ],
          "drop": [],
          "effects": {
            "anger": 3,
            "pressure": -9,
            "collaboration": 19,
            "confidence": 12
          }
        },
        {
          "text": "先完成根因調查，再決定是否隔離受影響批次。",
          "anger": 12,
          "minutes": 90,
          "next": "contain_path3",
          "feedback": "根因未知不代表能延後必要控制。",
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
          "text": "把風險數據交主管，等待他逐項指示再處理。",
          "anger": 8,
          "minutes": 75,
          "next": "contain_path4",
          "feedback": "權限內及程序要求的控制尚未執行。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 17,
            "pressure": 17,
            "collaboration": -20,
            "confidence": -4
          }
        }
      ]
    },
    "contain_path1": {
      "title": "暫時控制已落實",
      "scene": "品質窗口依程序隔離、評估受影響批次，必要通報已執行；調查可在控制下進行。\n\n小 A 懷疑原料，小 B 懷疑設備。紀錄有可疑偏移，但相關性不代表根因。",
      "choices": [
        {
          "text": "依核准計畫比較原料、設備、操作及檢驗紀錄，驗證假設後採核准措施。",
          "anger": 2,
          "minutes": 240,
          "next": "investigate_path1",
          "feedback": "完成受控調查與核准措施；批次依程序完成處置。",
          "grant": [
            "investigate",
            "dispose"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -13,
            "collaboration": 15,
            "confidence": 38
          }
        },
        {
          "text": "先用歷史分層資料排除部分假設，再安排受控驗證及批次處置。",
          "anger": 3,
          "minutes": 300,
          "next": "investigate_path2",
          "feedback": "證據與控制計畫已核准，處置完成。",
          "grant": [
            "investigate",
            "dispose"
          ],
          "drop": [],
          "effects": {
            "anger": 3,
            "pressure": -13,
            "collaboration": 15,
            "confidence": 38
          }
        },
        {
          "text": "先選最可能的因素，未經完整評估便建議變更製程。",
          "anger": 12,
          "minutes": 120,
          "next": "investigate_path3",
          "feedback": "品質窗口未核准，必須補足證據。",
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
          "text": "若測試資源不足，帶量化影響及兩個方案取得必要決策，再執行核准調查與處置。",
          "anger": 5,
          "minutes": 360,
          "next": "investigate_path4",
          "feedback": "必要資源已獲決策，調查措施與批次處置完成。",
          "grant": [
            "investigate",
            "dispose"
          ],
          "drop": [],
          "effects": {
            "anger": 5,
            "pressure": -13,
            "collaboration": 15,
            "confidence": 35
          }
        }
      ]
    },
    "contain_path2": {
      "title": "專業分工同步控制",
      "scene": "品質窗口確認隔離範圍，你安排調查與產能應對，必要程序均已落實。\n\n小 A 懷疑原料，小 B 懷疑設備。紀錄有可疑偏移，但相關性不代表根因。",
      "choices": [
        {
          "text": "依核准計畫比較原料、設備、操作及檢驗紀錄，驗證假設後採核准措施。",
          "anger": 2,
          "minutes": 240,
          "next": "investigate_path1",
          "feedback": "完成受控調查與核准措施；批次依程序完成處置。",
          "grant": [
            "investigate",
            "dispose"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -13,
            "collaboration": 15,
            "confidence": 38
          }
        },
        {
          "text": "先用歷史分層資料排除部分假設，再安排受控驗證及批次處置。",
          "anger": 3,
          "minutes": 300,
          "next": "investigate_path2",
          "feedback": "證據與控制計畫已核准，處置完成。",
          "grant": [
            "investigate",
            "dispose"
          ],
          "drop": [],
          "effects": {
            "anger": 3,
            "pressure": -13,
            "collaboration": 15,
            "confidence": 38
          }
        },
        {
          "text": "先選最可能的因素，未經完整評估便建議變更製程。",
          "anger": 12,
          "minutes": 120,
          "next": "investigate_path3",
          "feedback": "品質窗口未核准，必須補足證據。",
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
          "text": "若測試資源不足，帶量化影響及兩個方案取得必要決策，再執行核准調查與處置。",
          "anger": 5,
          "minutes": 360,
          "next": "investigate_path4",
          "feedback": "必要資源已獲決策，調查措施與批次處置完成。",
          "grant": [
            "investigate",
            "dispose"
          ],
          "drop": [],
          "effects": {
            "anger": 5,
            "pressure": -13,
            "collaboration": 15,
            "confidence": 35
          }
        }
      ]
    },
    "contain_path3": {
      "title": "根因還沒找到，風險仍在",
      "scene": "品質窗口指出調查需要時間，受影響批次不能因根因未知而延後必要控制。",
      "choices": [
        {
          "text": "按程序完成隔離、必要通報與暫時控制。",
          "anger": 4,
          "minutes": 100,
          "next": "investigate",
          "feedback": "控制措施及必要通報已落實。",
          "grant": [
            "contain"
          ],
          "drop": [],
          "effects": {
            "anger": 4,
            "pressure": -9,
            "collaboration": 15,
            "confidence": 12
          }
        },
        {
          "text": "由品質窗口確認範圍，同步安排調查。",
          "anger": 3,
          "minutes": 120,
          "next": "investigate",
          "feedback": "在專業權限內完成控制。",
          "grant": [
            "contain"
          ],
          "drop": [],
          "effects": {
            "anger": 3,
            "pressure": -9,
            "collaboration": 19,
            "confidence": 12
          }
        },
        {
          "text": "繼續等待根因結論。",
          "anger": 12,
          "minutes": 90,
          "next": "contain_path3_again",
          "feedback": "未解除目前的工作障礙。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 25,
            "pressure": 23,
            "collaboration": -4,
            "confidence": -4
          }
        },
        {
          "text": "只做調查紀錄，暫不控制。",
          "anger": 14,
          "minutes": 90,
          "next": "contain_path3_again",
          "feedback": "問題仍未解決，時間持續流失。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 35,
            "pressure": 26,
            "collaboration": -4,
            "confidence": -9
          }
        }
      ]
    },
    "contain_path3_again": {
      "title": "再次遇到阻礙｜根因還沒找到，風險仍在",
      "scene": "時間又過了一段。品質窗口指出調查需要時間，受影響批次不能因根因未知而延後必要控制。先前已完成的成果仍保留，但目前的缺口尚未解決。",
      "choices": [
        {
          "text": "按程序完成隔離、必要通報與暫時控制。",
          "anger": 4,
          "minutes": 100,
          "next": "investigate",
          "feedback": "控制措施及必要通報已落實。",
          "grant": [
            "contain"
          ],
          "drop": [],
          "effects": {
            "anger": 4,
            "pressure": -9,
            "collaboration": 15,
            "confidence": 12
          }
        },
        {
          "text": "由品質窗口確認範圍，同步安排調查。",
          "anger": 3,
          "minutes": 120,
          "next": "investigate",
          "feedback": "在專業權限內完成控制。",
          "grant": [
            "contain"
          ],
          "drop": [],
          "effects": {
            "anger": 3,
            "pressure": -9,
            "collaboration": 19,
            "confidence": 12
          }
        },
        {
          "text": "延續原做法，暫不處理剩餘缺口。",
          "anger": 8,
          "minutes": 30,
          "next": "contain_path3",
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
    "contain_path4": {
      "title": "主管不是控制流程的入口",
      "scene": "主管確認你已有程序及權限，要求不要等待他逐項指示。受影響批次仍需處置。\n\n主管不是每一筆異常的客服窗口。",
      "choices": [
        {
          "text": "立即執行程序內控制與必要通報。",
          "anger": 4,
          "minutes": 100,
          "next": "investigate",
          "feedback": "控制措施及必要通報已落實。",
          "grant": [
            "contain"
          ],
          "drop": [],
          "effects": {
            "anger": 4,
            "pressure": -9,
            "collaboration": 15,
            "confidence": 12
          }
        },
        {
          "text": "與品質窗口確認控制範圍並落實。",
          "anger": 3,
          "minutes": 120,
          "next": "investigate",
          "feedback": "在專業權限內完成控制。",
          "grant": [
            "contain"
          ],
          "drop": [],
          "effects": {
            "anger": 3,
            "pressure": -9,
            "collaboration": 15,
            "confidence": 12
          }
        },
        {
          "text": "繼續等主管指派每項工作。",
          "anger": 8,
          "minutes": 75,
          "next": "contain_path4_again",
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
          "text": "再提交一份風險圖表。",
          "anger": 10,
          "minutes": 75,
          "next": "contain_path4_again",
          "feedback": "問題仍未解決，時間持續流失。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 21,
            "pressure": 15,
            "collaboration": -4,
            "confidence": -4
          }
        }
      ]
    },
    "contain_path4_again": {
      "title": "再次遇到阻礙｜主管不是控制流程的入口",
      "scene": "時間又過了一段。主管確認你已有程序及權限，要求不要等待他逐項指示。受影響批次仍需處置。先前已完成的成果仍保留，但目前的缺口尚未解決。",
      "choices": [
        {
          "text": "立即執行程序內控制與必要通報。",
          "anger": 4,
          "minutes": 100,
          "next": "investigate",
          "feedback": "控制措施及必要通報已落實。",
          "grant": [
            "contain"
          ],
          "drop": [],
          "effects": {
            "anger": 4,
            "pressure": -9,
            "collaboration": 15,
            "confidence": 12
          }
        },
        {
          "text": "與品質窗口確認控制範圍並落實。",
          "anger": 3,
          "minutes": 120,
          "next": "investigate",
          "feedback": "在專業權限內完成控制。",
          "grant": [
            "contain"
          ],
          "drop": [],
          "effects": {
            "anger": 3,
            "pressure": -9,
            "collaboration": 15,
            "confidence": 12
          }
        },
        {
          "text": "延續原做法，暫不處理剩餘缺口。",
          "anger": 8,
          "minutes": 30,
          "next": "contain_path4",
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
    "investigate": {
      "title": "查證假設與受控措施",
      "scene": "小 A 懷疑原料，小 B 懷疑設備。紀錄有可疑偏移，但相關性不代表根因。",
      "choices": [
        {
          "text": "依核准計畫比較原料、設備、操作及檢驗紀錄，驗證假設後採核准措施。",
          "anger": 2,
          "minutes": 240,
          "next": "investigate_path1",
          "feedback": "完成受控調查與核准措施；批次依程序完成處置。",
          "grant": [
            "investigate",
            "dispose"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -13,
            "collaboration": 15,
            "confidence": 38
          }
        },
        {
          "text": "先用歷史分層資料排除部分假設，再安排受控驗證及批次處置。",
          "anger": 3,
          "minutes": 300,
          "next": "investigate_path2",
          "feedback": "證據與控制計畫已核准，處置完成。",
          "grant": [
            "investigate",
            "dispose"
          ],
          "drop": [],
          "effects": {
            "anger": 3,
            "pressure": -13,
            "collaboration": 15,
            "confidence": 38
          }
        },
        {
          "text": "先選最可能的因素，未經完整評估便建議變更製程。",
          "anger": 12,
          "minutes": 120,
          "next": "investigate_path3",
          "feedback": "品質窗口未核准，必須補足證據。",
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
          "text": "若測試資源不足，帶量化影響及兩個方案取得必要決策，再執行核准調查與處置。",
          "anger": 5,
          "minutes": 360,
          "next": "investigate_path4",
          "feedback": "必要資源已獲決策，調查措施與批次處置完成。",
          "grant": [
            "investigate",
            "dispose"
          ],
          "drop": [],
          "effects": {
            "anger": 5,
            "pressure": -13,
            "collaboration": 15,
            "confidence": 35
          }
        }
      ]
    },
    "investigate_path1": {
      "title": "假設經受控驗證",
      "scene": "製程及品質窗口依核准計畫核對紀錄，採取核准措施；受影響批次已依程序處置。\n\n控制後第一批首次不合格率降至2%，但處理時間仍11小時；單批不足以判定穩定。",
      "choices": [
        {
          "text": "依核准計畫繼續代表性多批驗證，核對品質、處理時間及全部紀錄。",
          "anger": 1,
          "minutes": 1440,
          "next": "verify_path1",
          "feedback": "後續三批各200件首次不合格2、2、1件，處理時間均8小時；初步有效。",
          "grant": [
            "verify"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -9,
            "collaboration": 4,
            "confidence": 43
          }
        },
        {
          "text": "先調查時間仍偏高的原因，依程序補充控制後重新完成三批驗證。",
          "anger": 3,
          "minutes": 1800,
          "next": "verify_path2",
          "feedback": "三批代表性驗證支持初步控制有效，時間均8小時。",
          "grant": [
            "verify"
          ],
          "drop": [],
          "effects": {
            "anger": 3,
            "pressure": -4,
            "collaboration": 4,
            "confidence": 43
          }
        },
        {
          "text": "第一批改善就宣告風險解除。",
          "anger": 12,
          "minutes": 60,
          "next": "verify_path3",
          "feedback": "樣本不足，時間指標尚未改善。",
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
          "text": "增加抽樣但只看首次不合格率，不追處理時間。",
          "anger": 8,
          "minutes": 480,
          "next": "verify_path4",
          "feedback": "仍缺產能影響的完整驗證。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 17,
            "pressure": 12,
            "collaboration": -4,
            "confidence": -22
          }
        }
      ]
    },
    "investigate_path2": {
      "title": "歷史紀錄縮小調查範圍",
      "scene": "分層資料排除部分假設，受控驗證及核准措施完成，批次已依程序處置。\n\n控制後第一批首次不合格率降至2%，但處理時間仍11小時；單批不足以判定穩定。",
      "choices": [
        {
          "text": "依核准計畫繼續代表性多批驗證，核對品質、處理時間及全部紀錄。",
          "anger": 1,
          "minutes": 1440,
          "next": "verify_path1",
          "feedback": "後續三批各200件首次不合格2、2、1件，處理時間均8小時；初步有效。",
          "grant": [
            "verify"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -9,
            "collaboration": 4,
            "confidence": 43
          }
        },
        {
          "text": "先調查時間仍偏高的原因，依程序補充控制後重新完成三批驗證。",
          "anger": 3,
          "minutes": 1800,
          "next": "verify_path2",
          "feedback": "三批代表性驗證支持初步控制有效，時間均8小時。",
          "grant": [
            "verify"
          ],
          "drop": [],
          "effects": {
            "anger": 3,
            "pressure": -4,
            "collaboration": 4,
            "confidence": 43
          }
        },
        {
          "text": "第一批改善就宣告風險解除。",
          "anger": 12,
          "minutes": 60,
          "next": "verify_path3",
          "feedback": "樣本不足，時間指標尚未改善。",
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
          "text": "增加抽樣但只看首次不合格率，不追處理時間。",
          "anger": 8,
          "minutes": 480,
          "next": "verify_path4",
          "feedback": "仍缺產能影響的完整驗證。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 17,
            "pressure": 12,
            "collaboration": -4,
            "confidence": -22
          }
        }
      ]
    },
    "investigate_path3": {
      "title": "變更建議被退回",
      "scene": "品質窗口指出相關性不足以核准製程變更，你需要補足受控驗證證據。",
      "choices": [
        {
          "text": "比較各因素紀錄，依核准計畫驗證及處置。",
          "anger": 2,
          "minutes": 240,
          "next": "verify",
          "feedback": "完成受控調查與核准措施；批次依程序完成處置。",
          "grant": [
            "investigate",
            "dispose"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -13,
            "collaboration": 15,
            "confidence": 38
          }
        },
        {
          "text": "先用分層資料排除假設，再完成核准驗證。",
          "anger": 3,
          "minutes": 300,
          "next": "verify",
          "feedback": "證據與控制計畫已核准，處置完成。",
          "grant": [
            "investigate",
            "dispose"
          ],
          "drop": [],
          "effects": {
            "anger": 3,
            "pressure": -13,
            "collaboration": 15,
            "confidence": 38
          }
        },
        {
          "text": "仍以最可能因素提出相同變更。",
          "anger": 12,
          "minutes": 120,
          "next": "investigate_path3_again",
          "feedback": "未解除目前的工作障礙。",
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
          "text": "再詢問同事的直覺判斷。",
          "anger": 14,
          "minutes": 120,
          "next": "investigate_path3_again",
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
    "investigate_path3_again": {
      "title": "再次遇到阻礙｜變更建議被退回",
      "scene": "時間又過了一段。品質窗口指出相關性不足以核准製程變更，你需要補足受控驗證證據。先前已完成的成果仍保留，但目前的缺口尚未解決。",
      "choices": [
        {
          "text": "比較各因素紀錄，依核准計畫驗證及處置。",
          "anger": 2,
          "minutes": 240,
          "next": "verify",
          "feedback": "完成受控調查與核准措施；批次依程序完成處置。",
          "grant": [
            "investigate",
            "dispose"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -13,
            "collaboration": 15,
            "confidence": 38
          }
        },
        {
          "text": "先用分層資料排除假設，再完成核准驗證。",
          "anger": 3,
          "minutes": 300,
          "next": "verify",
          "feedback": "證據與控制計畫已核准，處置完成。",
          "grant": [
            "investigate",
            "dispose"
          ],
          "drop": [],
          "effects": {
            "anger": 3,
            "pressure": -13,
            "collaboration": 15,
            "confidence": 38
          }
        },
        {
          "text": "延續原做法，暫不處理剩餘缺口。",
          "anger": 8,
          "minutes": 30,
          "next": "investigate_path3",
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
    "investigate_path4": {
      "title": "資源決策有了依據",
      "scene": "主管依量化影響與方案核准額外資源；專業窗口執行核准調查、措施及批次處置。\n\n控制後第一批首次不合格率降至2%，但處理時間仍11小時；單批不足以判定穩定。",
      "choices": [
        {
          "text": "依核准計畫繼續代表性多批驗證，核對品質、處理時間及全部紀錄。",
          "anger": 1,
          "minutes": 1440,
          "next": "verify_path1",
          "feedback": "後續三批各200件首次不合格2、2、1件，處理時間均8小時；初步有效。",
          "grant": [
            "verify"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -9,
            "collaboration": 4,
            "confidence": 43
          }
        },
        {
          "text": "先調查時間仍偏高的原因，依程序補充控制後重新完成三批驗證。",
          "anger": 3,
          "minutes": 1800,
          "next": "verify_path2",
          "feedback": "三批代表性驗證支持初步控制有效，時間均8小時。",
          "grant": [
            "verify"
          ],
          "drop": [],
          "effects": {
            "anger": 3,
            "pressure": -4,
            "collaboration": 4,
            "confidence": 43
          }
        },
        {
          "text": "第一批改善就宣告風險解除。",
          "anger": 12,
          "minutes": 60,
          "next": "verify_path3",
          "feedback": "樣本不足，時間指標尚未改善。",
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
          "text": "增加抽樣但只看首次不合格率，不追處理時間。",
          "anger": 8,
          "minutes": 480,
          "next": "verify_path4",
          "feedback": "仍缺產能影響的完整驗證。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 17,
            "pressure": 12,
            "collaboration": -4,
            "confidence": -22
          }
        }
      ]
    },
    "verify": {
      "title": "驗證控制效果",
      "scene": "控制後第一批首次不合格率降至2%，但處理時間仍11小時；單批不足以判定穩定。",
      "choices": [
        {
          "text": "依核准計畫繼續代表性多批驗證，核對品質、處理時間及全部紀錄。",
          "anger": 1,
          "minutes": 1440,
          "next": "verify_path1",
          "feedback": "後續三批各200件首次不合格2、2、1件，處理時間均8小時；初步有效。",
          "grant": [
            "verify"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -9,
            "collaboration": 4,
            "confidence": 43
          }
        },
        {
          "text": "先調查時間仍偏高的原因，依程序補充控制後重新完成三批驗證。",
          "anger": 3,
          "minutes": 1800,
          "next": "verify_path2",
          "feedback": "三批代表性驗證支持初步控制有效，時間均8小時。",
          "grant": [
            "verify"
          ],
          "drop": [],
          "effects": {
            "anger": 3,
            "pressure": -4,
            "collaboration": 4,
            "confidence": 43
          }
        },
        {
          "text": "第一批改善就宣告風險解除。",
          "anger": 12,
          "minutes": 60,
          "next": "verify_path3",
          "feedback": "樣本不足，時間指標尚未改善。",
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
          "text": "增加抽樣但只看首次不合格率，不追處理時間。",
          "anger": 8,
          "minutes": 480,
          "next": "verify_path4",
          "feedback": "仍缺產能影響的完整驗證。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 17,
            "pressure": 12,
            "collaboration": -4,
            "confidence": -22
          }
        }
      ]
    },
    "verify_path1": {
      "title": "三批結果支持初步有效",
      "scene": "後續三批各200件首次不合格2、2、1件，處理時間均8小時；完整紀錄支持初步控制有效。\n\n受影響批次已依程序處置；三批代表性驗證支持初步有效，不代表長期穩定。",
      "choices": [
        {
          "text": "建立剩餘風險、責任人、監測頻率與再升級門檻，例會交付結果。",
          "anger": 0,
          "minutes": 45,
          "next": "done",
          "feedback": "控制及持續監測均已落實。",
          "grant": [
            "monitor"
          ],
          "drop": [],
          "ending": "剩餘風險、監測頻率、責任人與再升級條件均已記錄，例會完成成果交付。",
          "effects": {
            "anger": 0,
            "pressure": -9,
            "collaboration": 25,
            "confidence": 15
          }
        },
        {
          "text": "與品質及製程窗口確認後續監測分工、異常觸發條件與正式紀錄。",
          "anger": 0,
          "minutes": 60,
          "next": "done",
          "feedback": "完成可追蹤的風險管理交付。",
          "grant": [
            "monitor"
          ],
          "drop": [],
          "ending": "品質與製程窗口確認分工及觸發條件，控制結果及剩餘風險正式交接。",
          "effects": {
            "anger": 0,
            "pressure": -9,
            "collaboration": 25,
            "confidence": 15
          }
        },
        {
          "text": "只展示最新良率，將風險標為永久消除。",
          "anger": 10,
          "minutes": 30,
          "next": "monitor_path3",
          "feedback": "過度結論且缺乏監測安排。",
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
          "text": "把後續每一筆異常都交給主管判斷。",
          "anger": 8,
          "minutes": 40,
          "next": "monitor_path4",
          "feedback": "未建立自主監測與必要升級條件。",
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
    "verify_path2": {
      "title": "時間瓶頸也得到控制",
      "scene": "依程序補充控制後，三批代表性驗證得到2、2、1件首次不合格，時間均8小時。\n\n受影響批次已依程序處置；三批代表性驗證支持初步有效，不代表長期穩定。",
      "choices": [
        {
          "text": "建立剩餘風險、責任人、監測頻率與再升級門檻，例會交付結果。",
          "anger": 0,
          "minutes": 45,
          "next": "done",
          "feedback": "控制及持續監測均已落實。",
          "grant": [
            "monitor"
          ],
          "drop": [],
          "ending": "剩餘風險、監測頻率、責任人與再升級條件均已記錄，例會完成成果交付。",
          "effects": {
            "anger": 0,
            "pressure": -9,
            "collaboration": 25,
            "confidence": 15
          }
        },
        {
          "text": "與品質及製程窗口確認後續監測分工、異常觸發條件與正式紀錄。",
          "anger": 0,
          "minutes": 60,
          "next": "done",
          "feedback": "完成可追蹤的風險管理交付。",
          "grant": [
            "monitor"
          ],
          "drop": [],
          "ending": "品質與製程窗口確認分工及觸發條件，控制結果及剩餘風險正式交接。",
          "effects": {
            "anger": 0,
            "pressure": -9,
            "collaboration": 25,
            "confidence": 15
          }
        },
        {
          "text": "只展示最新良率，將風險標為永久消除。",
          "anger": 10,
          "minutes": 30,
          "next": "monitor_path3",
          "feedback": "過度結論且缺乏監測安排。",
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
          "text": "把後續每一筆異常都交給主管判斷。",
          "anger": 8,
          "minutes": 40,
          "next": "monitor_path4",
          "feedback": "未建立自主監測與必要升級條件。",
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
    "verify_path3": {
      "title": "第一批好轉仍不足",
      "scene": "第一批2%較好，但11小時處理時間未改善。品質窗口不接受永久解除風險的結論。\n\n一批改善值得高興，但還不到開香檳的時候。",
      "choices": [
        {
          "text": "完成代表性多批驗證，核對品質及時間。",
          "anger": 1,
          "minutes": 1440,
          "next": "monitor",
          "feedback": "後續三批各200件首次不合格2、2、1件，處理時間均8小時；初步有效。",
          "grant": [
            "verify"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -9,
            "collaboration": 4,
            "confidence": 43
          }
        },
        {
          "text": "調查時間瓶頸，補充控制後完整重測。",
          "anger": 3,
          "minutes": 1800,
          "next": "monitor",
          "feedback": "三批代表性驗證支持初步控制有效，時間均8小時。",
          "grant": [
            "verify"
          ],
          "drop": [],
          "effects": {
            "anger": 3,
            "pressure": -4,
            "collaboration": 4,
            "confidence": 40
          }
        },
        {
          "text": "仍以第一批結果結案。",
          "anger": 12,
          "minutes": 60,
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
          "text": "只重畫首次不合格率圖。",
          "anger": 14,
          "minutes": 60,
          "next": "verify_path3_again",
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
    "verify_path3_again": {
      "title": "再次遇到阻礙｜第一批好轉仍不足",
      "scene": "時間又過了一段。第一批2%較好，但11小時處理時間未改善。品質窗口不接受永久解除風險的結論。先前已完成的成果仍保留，但目前的缺口尚未解決。",
      "choices": [
        {
          "text": "完成代表性多批驗證，核對品質及時間。",
          "anger": 1,
          "minutes": 1440,
          "next": "monitor",
          "feedback": "後續三批各200件首次不合格2、2、1件，處理時間均8小時；初步有效。",
          "grant": [
            "verify"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -9,
            "collaboration": 4,
            "confidence": 43
          }
        },
        {
          "text": "調查時間瓶頸，補充控制後完整重測。",
          "anger": 3,
          "minutes": 1800,
          "next": "monitor",
          "feedback": "三批代表性驗證支持初步控制有效，時間均8小時。",
          "grant": [
            "verify"
          ],
          "drop": [],
          "effects": {
            "anger": 3,
            "pressure": -4,
            "collaboration": 4,
            "confidence": 40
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
      "title": "抽樣增加，時間問題還在",
      "scene": "額外抽樣補充了品質資訊，但未驗證處理時間；控制效果仍有缺口。",
      "choices": [
        {
          "text": "補齊完整代表性批次及時間驗證。",
          "anger": 1,
          "minutes": 1440,
          "next": "monitor",
          "feedback": "後續三批各200件首次不合格2、2、1件，處理時間均8小時；初步有效。",
          "grant": [
            "verify"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -4,
            "collaboration": 4,
            "confidence": 43
          }
        },
        {
          "text": "依程序分析時間瓶頸後重新驗證。",
          "anger": 3,
          "minutes": 1800,
          "next": "monitor",
          "feedback": "三批代表性驗證支持初步控制有效，時間均8小時。",
          "grant": [
            "verify"
          ],
          "drop": [],
          "effects": {
            "anger": 3,
            "pressure": -4,
            "collaboration": 4,
            "confidence": 43
          }
        },
        {
          "text": "繼續只增加品質抽樣。",
          "anger": 8,
          "minutes": 480,
          "next": "verify_path4_again",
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
          "text": "以抽樣量增加作為控制成功證明。",
          "anger": 10,
          "minutes": 480,
          "next": "verify_path4_again",
          "feedback": "問題仍未解決，時間持續流失。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 21,
            "pressure": 15,
            "collaboration": -4,
            "confidence": -4
          }
        }
      ]
    },
    "verify_path4_again": {
      "title": "再次遇到阻礙｜抽樣增加，時間問題還在",
      "scene": "時間又過了一段。額外抽樣補充了品質資訊，但未驗證處理時間；控制效果仍有缺口。先前已完成的成果仍保留，但目前的缺口尚未解決。",
      "choices": [
        {
          "text": "補齊完整代表性批次及時間驗證。",
          "anger": 1,
          "minutes": 1440,
          "next": "monitor",
          "feedback": "後續三批各200件首次不合格2、2、1件，處理時間均8小時；初步有效。",
          "grant": [
            "verify"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -4,
            "collaboration": 4,
            "confidence": 43
          }
        },
        {
          "text": "依程序分析時間瓶頸後重新驗證。",
          "anger": 3,
          "minutes": 1800,
          "next": "monitor",
          "feedback": "三批代表性驗證支持初步控制有效，時間均8小時。",
          "grant": [
            "verify"
          ],
          "drop": [],
          "effects": {
            "anger": 3,
            "pressure": -4,
            "collaboration": 4,
            "confidence": 43
          }
        },
        {
          "text": "延續原做法，暫不處理剩餘缺口。",
          "anger": 8,
          "minutes": 30,
          "next": "verify_path4",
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
    "monitor": {
      "title": "交付風險管理成果",
      "scene": "受影響批次已依程序處置；三批代表性驗證支持初步有效，不代表長期穩定。",
      "choices": [
        {
          "text": "建立剩餘風險、責任人、監測頻率與再升級門檻，例會交付結果。",
          "anger": 0,
          "minutes": 45,
          "next": "done",
          "feedback": "控制及持續監測均已落實。",
          "grant": [
            "monitor"
          ],
          "drop": [],
          "ending": "剩餘風險、監測頻率、責任人與再升級條件均已記錄，例會完成成果交付。",
          "effects": {
            "anger": 0,
            "pressure": -9,
            "collaboration": 25,
            "confidence": 15
          }
        },
        {
          "text": "與品質及製程窗口確認後續監測分工、異常觸發條件與正式紀錄。",
          "anger": 0,
          "minutes": 60,
          "next": "done",
          "feedback": "完成可追蹤的風險管理交付。",
          "grant": [
            "monitor"
          ],
          "drop": [],
          "ending": "品質與製程窗口確認分工及觸發條件，控制結果及剩餘風險正式交接。",
          "effects": {
            "anger": 0,
            "pressure": -9,
            "collaboration": 25,
            "confidence": 15
          }
        },
        {
          "text": "只展示最新良率，將風險標為永久消除。",
          "anger": 10,
          "minutes": 30,
          "next": "monitor_path3",
          "feedback": "過度結論且缺乏監測安排。",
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
          "text": "把後續每一筆異常都交給主管判斷。",
          "anger": 8,
          "minutes": 40,
          "next": "monitor_path4",
          "feedback": "未建立自主監測與必要升級條件。",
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
    "monitor_path3": {
      "title": "永久消除的結論被退回",
      "scene": "三批改善只能支持初步有效，品質窗口要求明確保留剩餘風險及持續監測。",
      "choices": [
        {
          "text": "建立監測責任、頻率與再升級門檻。",
          "anger": 1,
          "minutes": 45,
          "next": "done",
          "feedback": "控制及持續監測均已落實。",
          "grant": [
            "monitor"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -9,
            "collaboration": 25,
            "confidence": 15
          }
        },
        {
          "text": "與專業窗口確認觸發條件及正式紀錄。",
          "anger": 2,
          "minutes": 60,
          "next": "done",
          "feedback": "完成可追蹤的風險管理交付。",
          "grant": [
            "monitor"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -9,
            "collaboration": 25,
            "confidence": 15
          }
        },
        {
          "text": "仍將風險標為永久消除。",
          "anger": 10,
          "minutes": 30,
          "next": "monitor_path3_again",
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
          "text": "只補一張最新良率圖。",
          "anger": 12,
          "minutes": 30,
          "next": "monitor_path3_again",
          "feedback": "問題仍未解決，時間持續流失。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 25,
            "pressure": 18,
            "collaboration": -4,
            "confidence": -4
          }
        }
      ]
    },
    "monitor_path3_again": {
      "title": "再次遇到阻礙｜永久消除的結論被退回",
      "scene": "時間又過了一段。三批改善只能支持初步有效，品質窗口要求明確保留剩餘風險及持續監測。先前已完成的成果仍保留，但目前的缺口尚未解決。",
      "choices": [
        {
          "text": "建立監測責任、頻率與再升級門檻。",
          "anger": 1,
          "minutes": 45,
          "next": "done",
          "feedback": "控制及持續監測均已落實。",
          "grant": [
            "monitor"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -9,
            "collaboration": 25,
            "confidence": 15
          }
        },
        {
          "text": "與專業窗口確認觸發條件及正式紀錄。",
          "anger": 2,
          "minutes": 60,
          "next": "done",
          "feedback": "完成可追蹤的風險管理交付。",
          "grant": [
            "monitor"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -9,
            "collaboration": 25,
            "confidence": 15
          }
        },
        {
          "text": "延續原做法，暫不處理剩餘缺口。",
          "anger": 8,
          "minutes": 30,
          "next": "monitor_path3",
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
    "monitor_path4": {
      "title": "監測不能由主管逐筆代做",
      "scene": "主管問日常監測由誰負責、何時需要決策。你仍缺少自主管理安排。",
      "choices": [
        {
          "text": "建立責任人、監測頻率及必要升級門檻。",
          "anger": 1,
          "minutes": 45,
          "next": "done",
          "feedback": "控制及持續監測均已落實。",
          "grant": [
            "monitor"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -9,
            "collaboration": 25,
            "confidence": 15
          }
        },
        {
          "text": "與品質及製程窗口確認監測分工。",
          "anger": 2,
          "minutes": 60,
          "next": "done",
          "feedback": "完成可追蹤的風險管理交付。",
          "grant": [
            "monitor"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -9,
            "collaboration": 25,
            "confidence": 15
          }
        },
        {
          "text": "繼續將每筆異常交主管判斷。",
          "anger": 8,
          "minutes": 40,
          "next": "monitor_path4_again",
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
          "text": "只設定每日向主管報告。",
          "anger": 10,
          "minutes": 40,
          "next": "monitor_path4_again",
          "feedback": "問題仍未解決，時間持續流失。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 21,
            "pressure": 15,
            "collaboration": -4,
            "confidence": -4
          }
        }
      ]
    },
    "monitor_path4_again": {
      "title": "再次遇到阻礙｜監測不能由主管逐筆代做",
      "scene": "時間又過了一段。主管問日常監測由誰負責、何時需要決策。你仍缺少自主管理安排。先前已完成的成果仍保留，但目前的缺口尚未解決。",
      "choices": [
        {
          "text": "建立責任人、監測頻率及必要升級門檻。",
          "anger": 1,
          "minutes": 45,
          "next": "done",
          "feedback": "控制及持續監測均已落實。",
          "grant": [
            "monitor"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -9,
            "collaboration": 25,
            "confidence": 15
          }
        },
        {
          "text": "與品質及製程窗口確認監測分工。",
          "anger": 2,
          "minutes": 60,
          "next": "done",
          "feedback": "完成可追蹤的風險管理交付。",
          "grant": [
            "monitor"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -9,
            "collaboration": 25,
            "confidence": 15
          }
        },
        {
          "text": "延續原做法，暫不處理剩餘缺口。",
          "anger": 8,
          "minutes": 30,
          "next": "monitor_path4",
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
  "validation": {
    "method": "bounded breadth-first state exploration using equivalent transition logic; not exhaustive if capped",
    "testedStates": 100000,
    "exhaustive": false,
    "reachedNodes": 38,
    "totalNodes": 38,
    "outcomes": {
      "win": 10244,
      "conditional": 7835
    },
    "examples": {
      "win": {
        "metrics": {
          "anger": 56,
          "pressure": 32,
          "collaboration": 78,
          "confidence": 91
        },
        "flags": 7
      },
      "conditional": {
        "metrics": {
          "anger": 66,
          "pressure": 41,
          "collaboration": 75,
          "confidence": 74
        },
        "flags": 7
      }
    },
    "storyGraphPreserved": true
  },
  "narrativeRule": "每個工作選項進入獨立情境；錯誤有實際後果及補救支線，僅在工作狀態一致時合流。",
  "endingText": "受影響批次依程序處置，三批代表性驗證支持初步控制有效；剩餘風險、監測責任與必要升級條件已正式交接。",
  "initialMetrics": {
    "anger": 50,
    "pressure": 58,
    "collaboration": 48,
    "confidence": 38
  },
  "thresholds": {
    "anger": 100,
    "pressure": 100,
    "collaboration": 60,
    "confidence": 80
  }
};
