window.CHAPTER04 = {
  "id": "CH04",
  "num": "04",
  "title": "這個風險為什麼現在才說？",
  "version": "1.0",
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
    "GAME-001"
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
      "scene": "五批各200件，首次不合格2、3、5、8、12件（1%、1.5%、2.5%、4%、6%）；平均處理時間8升至11小時。首次檢驗不等於最終放行。",
      "choices": [
        {
          "text": "核對各批條件、檢驗方法與首次不合格定義，逐批比較。",
          "anger": 2,
          "minutes": 60,
          "next": "risk",
          "feedback": "五批可比，惡化趨勢得到核實。",
          "grant": [
            "data"
          ],
          "drop": []
        },
        {
          "text": "先按產品條件分層，再核對檢驗一致性與處理時間。",
          "anger": 3,
          "minutes": 90,
          "next": "risk",
          "feedback": "確認分層後仍存在相同惡化趨勢。",
          "grant": [
            "data"
          ],
          "drop": []
        },
        {
          "text": "先以五批平均3%評估是否異常。",
          "anger": 8,
          "minutes": 45,
          "next": "start",
          "feedback": "平均掩蓋近期4%與6%的趨勢，仍須逐批查證。",
          "grant": [],
          "drop": []
        },
        {
          "text": "先查返工工時及最終處置，再回查首次檢驗數據。",
          "anger": 4,
          "minutes": 80,
          "next": "risk",
          "feedback": "完成指標核對與趨勢比較。",
          "grant": [
            "data"
          ],
          "drop": []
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
          "next": "contain",
          "feedback": "風險已量化，需按程序控制。",
          "grant": [
            "risk"
          ],
          "drop": []
        },
        {
          "text": "先確認受影響範圍及最壞情況，同步與品質窗口完成分級。",
          "anger": 3,
          "minutes": 75,
          "next": "contain",
          "feedback": "品質與產能風險已分級。",
          "grant": [
            "risk"
          ],
          "drop": []
        },
        {
          "text": "先等下一批數據，確認是否連續第三批惡化。",
          "anger": 10,
          "minutes": 120,
          "next": "risk",
          "feedback": "預警已觸發，等待延誤控制。",
          "grant": [],
          "drop": []
        },
        {
          "text": "將所有單件異常都列為重大事件，請主管逐項判斷。",
          "anger": 8,
          "minutes": 90,
          "next": "risk",
          "feedback": "分級未完成，也未依權限控制。",
          "grant": [],
          "drop": []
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
          "next": "investigate",
          "feedback": "控制措施及必要通報已落實。",
          "grant": [
            "contain"
          ],
          "drop": []
        },
        {
          "text": "由品質窗口確認適用隔離範圍，你同步安排受控調查及產能應對。",
          "anger": 3,
          "minutes": 120,
          "next": "investigate",
          "feedback": "在專業權限內完成控制。",
          "grant": [
            "contain"
          ],
          "drop": []
        },
        {
          "text": "先完成根因調查，再決定是否隔離受影響批次。",
          "anger": 12,
          "minutes": 90,
          "next": "contain",
          "feedback": "根因未知不代表能延後必要控制。",
          "grant": [],
          "drop": []
        },
        {
          "text": "把風險數據交主管，等待他逐項指示再處理。",
          "anger": 8,
          "minutes": 75,
          "next": "contain",
          "feedback": "權限內及程序要求的控制尚未執行。",
          "grant": [],
          "drop": []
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
          "next": "verify",
          "feedback": "完成受控調查與核准措施；批次依程序完成處置。",
          "grant": [
            "investigate",
            "dispose"
          ],
          "drop": []
        },
        {
          "text": "先用歷史分層資料排除部分假設，再安排受控驗證及批次處置。",
          "anger": 3,
          "minutes": 300,
          "next": "verify",
          "feedback": "證據與控制計畫已核准，處置完成。",
          "grant": [
            "investigate",
            "dispose"
          ],
          "drop": []
        },
        {
          "text": "先選最可能的因素，未經完整評估便建議變更製程。",
          "anger": 12,
          "minutes": 120,
          "next": "investigate",
          "feedback": "品質窗口未核准，必須補足證據。",
          "grant": [],
          "drop": []
        },
        {
          "text": "若測試資源不足，帶量化影響及兩個方案取得必要決策，再執行核准調查與處置。",
          "anger": 5,
          "minutes": 360,
          "next": "verify",
          "feedback": "必要資源已獲決策，調查措施與批次處置完成。",
          "grant": [
            "investigate",
            "dispose"
          ],
          "drop": []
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
          "next": "monitor",
          "feedback": "後續三批各200件首次不合格2、2、1件，處理時間均8小時；初步有效。",
          "grant": [
            "verify"
          ],
          "drop": []
        },
        {
          "text": "先調查時間仍偏高的原因，依程序補充控制後重新完成三批驗證。",
          "anger": 3,
          "minutes": 1800,
          "next": "monitor",
          "feedback": "三批代表性驗證支持初步控制有效，時間均8小時。",
          "grant": [
            "verify"
          ],
          "drop": []
        },
        {
          "text": "第一批改善就宣告風險解除。",
          "anger": 12,
          "minutes": 60,
          "next": "verify",
          "feedback": "樣本不足，時間指標尚未改善。",
          "grant": [],
          "drop": []
        },
        {
          "text": "增加抽樣但只看首次不合格率，不追處理時間。",
          "anger": 8,
          "minutes": 480,
          "next": "verify",
          "feedback": "仍缺產能影響的完整驗證。",
          "grant": [],
          "drop": []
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
          "drop": []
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
          "drop": []
        },
        {
          "text": "只展示最新良率，將風險標為永久消除。",
          "anger": 10,
          "minutes": 30,
          "next": "monitor",
          "feedback": "過度結論且缺乏監測安排。",
          "grant": [],
          "drop": []
        },
        {
          "text": "把後續每一筆異常都交給主管判斷。",
          "anger": 8,
          "minutes": 40,
          "next": "monitor",
          "feedback": "未建立自主監測與必要升級條件。",
          "grant": [],
          "drop": []
        }
      ]
    }
  },
  "validation": {
    "method": "reachable unique states (stage, anger, time, evidence), not route count",
    "states": 16930,
    "winStates": 6042,
    "lossStates": 967,
    "highAngerWinStates": 4992,
    "loopWinTransitions": 10314,
    "stages": 6,
    "loopNodes": 6,
    "allPositiveStages": 5,
    "terminalTypes": [
      "anger",
      "win"
    ]
  }
};
