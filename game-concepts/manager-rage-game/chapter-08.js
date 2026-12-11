window.CHAPTER08 = {
  "id": "CH08",
  "num": "08",
  "title": "數據都有了，然後呢？",
  "version": "1.7",
  "status": "IMPLEMENTED",
  "initialAnger": 30,
  "initialMetrics": {
    "anger": 30,
    "pressure": 40,
    "collaboration": 50,
    "confidence": 35
  },
  "deadline": 6240,
  "timeLabel": "星期一09:00至星期五17:00",
  "openingTitle": "工廠生產表現分析",
  "opening": "主管上星期例行會議交辦分析近六個月工廠生產表現及改善方向。玩家收集製造、品質、工程、生管資料，製作二十多頁表格圖表；例行會議上主管問：「所以，你從這些數字看到了什麼？」玩家逐一解釋數字，主管再問：「這些數字我自己也會看。我想知道的是，現在有什麼問題？接下來我們應該做什麼？」",
  "playerGoal": "星期五前，完成工廠生產表現分析報告。",
  "mission": "釐清分析目的、驗證口徑與可比性、辨識趨勢及相互關係、區分已知事實與待驗證原因、量化影響、比較改善策略、形成明確結論與可執行建議及驗證安排。",
  "fictionalData": {
    "note": "虛構教學數字，非真實工廠資料；幣別暫以元表示，首次良率與最終放行率不同，生產數量暫指總產出，投入工時含相關生產投入；後續需查證產品組合、統計口徑及工時構成，不從相關性直接推斷因果。",
    "columns": [
      "月份",
      "生產數量",
      "首次良率百分比",
      "投入工時",
      "單位製造成本"
    ],
    "rows": [
      [
        1,
        10000,
        98.5,
        2000,
        100
      ],
      [
        2,
        10500,
        98.2,
        2150,
        102
      ],
      [
        3,
        11200,
        97.8,
        2400,
        105
      ],
      [
        4,
        11800,
        96.9,
        2650,
        109
      ],
      [
        5,
        12500,
        96.2,
        2950,
        114
      ],
      [
        6,
        13000,
        95.5,
        3200,
        120
      ]
    ],
    "derived": {
      "outputGrowthPercent": 30,
      "laborGrowthPercent": 60,
      "outputPerLaborHourStart": 5,
      "outputPerLaborHourEnd": 4.0625,
      "outputPerLaborHourChangePercent": -18.75,
      "unitCostChangePercent": 20,
      "firstPassYieldChangePercentagePoints": -3
    }
  },
  "thresholds": {
    "anger": 100,
    "pressure": 100,
    "collaboration": 60,
    "confidence": 80
  },
  "confirmedRuleIds": [
    "MGR-011",
    "MGR-012",
    "MGR-014",
    "MGR-016",
    "MGR-017",
    "GAME-001",
    "GAME-002",
    "GAME-003",
    "GAME-004",
    "GAME-005",
    "GAME-006"
  ],
  "evidence": {
    "purpose": "分析目的及可比口徑",
    "trend": "趨勢與效率分析",
    "cause": "損失來源查證",
    "impact": "量化影響及改善機會",
    "strategy": "策略優先順序與取捨",
    "measure": "責任及驗證計畫",
    "deliver": "分析結論正式交付"
  },
  "required": [
    "purpose",
    "trend",
    "cause",
    "impact",
    "strategy",
    "measure",
    "deliver"
  ],
  "stages": {
    "start": {
      "title": "報告有二十四頁，結論在哪裡？",
      "scene": "主管要了解近六個月的生產表現及改善方向。你手上有產量、首次良率、工時、單位成本資料，但各部門尚未共同確認統計口徑。報告有二十四頁，結論欄只有「持續追蹤」。",
      "choices": [
        {
          "text": "將報告縮減為一頁，突出產量、良率、工時與成本的變化。",
          "next": "summary",
          "minutes": 90,
          "feedback": "摘要縮短了，但尚未形成判斷。",
          "effects": {
            "anger": 5,
            "pressure": 6,
            "collaboration": -3,
            "confidence": -5
          },
          "grant": [],
          "drop": []
        },
        {
          "text": "先確認主管需要支持的決策，再核對數據口徑，分析各指標的趨勢與關聯。",
          "next": "scope",
          "minutes": 45,
          "feedback": "開始釐清分析要支持的決策。",
          "effects": {
            "anger": 0,
            "pressure": 0,
            "collaboration": 0,
            "confidence": 0
          },
          "grant": [],
          "drop": []
        },
        {
          "text": "依現有數字判斷工時過高，直接建議製造部門降低人力投入。",
          "next": "blame",
          "minutes": 70,
          "feedback": "製造反問工時增加究竟來自哪裡。",
          "effects": {
            "anger": 16,
            "pressure": 14,
            "collaboration": -22,
            "confidence": -20
          },
          "grant": [],
          "drop": []
        },
        {
          "text": "請各部門補充各自的數據分析與改善建議，再彙整成報告。",
          "next": "department",
          "minutes": 100,
          "feedback": "取得各方意見的機會，但需統一分析基準。",
          "effects": {
            "anger": 2,
            "pressure": 4,
            "collaboration": 0,
            "confidence": 0
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "summary": {
      "title": "一頁也可以沒有結論",
      "scene": "你把二十四頁縮成一頁。主管看了十秒：「產量增加、良率下降，我看到了。所以是什麼問題？」",
      "choices": [
        {
          "text": "確認決策需求及統計口徑，再分析指標之間的關係。",
          "next": "scope",
          "minutes": 50,
          "feedback": "摘要轉為分析工作。",
          "effects": {
            "anger": 2,
            "pressure": 3,
            "collaboration": 0,
            "confidence": 0
          },
          "grant": [],
          "drop": []
        },
        {
          "text": "再增加一張綜合儀表板，讓數字更容易看。",
          "next": "charts",
          "minutes": 100,
          "feedback": "圖表更完整，決策問題仍沒答案。",
          "effects": {
            "anger": 15,
            "pressure": 15,
            "collaboration": -8,
            "confidence": -12
          },
          "grant": [],
          "drop": []
        },
        {
          "text": "請各部門提出數字背後的原因及資料來源。",
          "next": "department",
          "minutes": 80,
          "feedback": "開始收集可查證的原因資料。",
          "effects": {
            "anger": 3,
            "pressure": 5,
            "collaboration": 0,
            "confidence": 0
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "charts": {
      "title": "Excel 很努力，結論還在休假",
      "scene": "報告從24頁變成38頁。主管問：「我們要改善哪裡？」你現在有更多圖，卻沒有共同口徑與原因證據。",
      "choices": [
        {
          "text": "刪除不支持決策的圖，回到分析目的與資料口徑。",
          "next": "scope",
          "minutes": 60,
          "feedback": "分析重新聚焦。",
          "effects": {
            "anger": 4,
            "pressure": 4,
            "collaboration": 0,
            "confidence": 0
          },
          "grant": [],
          "drop": []
        },
        {
          "text": "先請各窗口確認圖表背後的實際損失。",
          "next": "department",
          "minutes": 90,
          "feedback": "有機會取得專業證據。",
          "effects": {
            "anger": 4,
            "pressure": 5,
            "collaboration": 0,
            "confidence": 0
          },
          "grant": [],
          "drop": []
        },
        {
          "text": "再補一份逐月數字說明。",
          "next": "summary",
          "minutes": 100,
          "feedback": "重複描述數據，仍未產生結論。",
          "effects": {
            "anger": 23,
            "pressure": 21,
            "collaboration": -12,
            "confidence": -16
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "blame": {
      "title": "工時增加，不代表人員太多",
      "scene": "製造指出工時含重工與等待，生管說產品組合可能改變。你尚未證明減少人力能解決問題，反而可能影響交付。",
      "choices": [
        {
          "text": "撤回未經查證的減人建議，確認資料定義及分析目的。",
          "next": "scope",
          "minutes": 65,
          "feedback": "避免以相關性直接推斷原因。",
          "effects": {
            "anger": 4,
            "pressure": 5,
            "collaboration": 0,
            "confidence": 0
          },
          "grant": [],
          "drop": []
        },
        {
          "text": "請各部門提供工時構成及可核對的原始資料。",
          "next": "department",
          "minutes": 90,
          "feedback": "開始建立原因查證。",
          "effects": {
            "anger": 4,
            "pressure": 6,
            "collaboration": 0,
            "confidence": 0
          },
          "grant": [],
          "drop": []
        },
        {
          "text": "堅持工時增加就是人力浪費，請製造自行減少投入。",
          "next": "conflict",
          "minutes": 85,
          "feedback": "製造不接受缺乏證據的指責，合作受損。",
          "effects": {
            "anger": 25,
            "pressure": 22,
            "collaboration": -32,
            "confidence": -26
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "conflict": {
      "title": "數字變成了部門攻防",
      "scene": "製造與工程各自提出反駁，品質提醒重工也會占用人力。你還沒有可比的資料，更沒有可執行的改善方案。",
      "choices": [
        {
          "text": "與各窗口統一分析目的、分母與工時分類。",
          "next": "scope",
          "minutes": 70,
          "feedback": "將爭議轉回可驗證問題。",
          "effects": {
            "anger": 4,
            "pressure": 5,
            "collaboration": 0,
            "confidence": 0
          },
          "grant": [],
          "drop": []
        },
        {
          "text": "安排各窗口提供可追溯原始紀錄，再共同分析。",
          "next": "department",
          "minutes": 100,
          "feedback": "恢復共同查證。",
          "effects": {
            "anger": 5,
            "pressure": 6,
            "collaboration": 0,
            "confidence": 0
          },
          "grant": [],
          "drop": []
        },
        {
          "text": "請主管裁定哪個部門應該負責成本上升。",
          "next": "blame",
          "minutes": 90,
          "feedback": "責任爭論未解決原因問題。",
          "effects": {
            "anger": 26,
            "pressure": 22,
            "collaboration": -28,
            "confidence": -20
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "department": {
      "title": "四個部門，四套解釋",
      "scene": "製造談產量，品質談首次良率，工程談停機，生管談排程。資料各自有價值，但統計範圍及時間基準未統一。",
      "choices": [
        {
          "text": "共同確認決策問題與可比口徑，由你整合分析。",
          "next": "scope",
          "minutes": 60,
          "feedback": "各部門資訊轉化為共同分析。",
          "effects": {
            "anger": 1,
            "pressure": 2,
            "collaboration": 0,
            "confidence": 0
          },
          "grant": [],
          "drop": []
        },
        {
          "text": "將各部門分析原封不動合併，請主管自己判讀。",
          "next": "charts",
          "minutes": 90,
          "feedback": "報告增加，整體判斷仍缺失。",
          "effects": {
            "anger": 17,
            "pressure": 14,
            "collaboration": -18,
            "confidence": -18
          },
          "grant": [],
          "drop": []
        },
        {
          "text": "先接受製造的解釋，其他部門資料當附件。",
          "next": "blame",
          "minutes": 75,
          "feedback": "單一觀點不足以支持整體策略。",
          "effects": {
            "anger": 15,
            "pressure": 14,
            "collaboration": -20,
            "confidence": -16
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "scope": {
      "title": "先問數字要回答什麼",
      "scene": "主管需要判斷效率、品質與成本的變化及改善優先順序。各窗口確認同一工廠、同一產品族、總產出含首次不合格品，工時含直接製造、重工及等待；六個月產品組合與核算方式一致。首次良率不是最終放行率。",
      "choices": [
        {
          "text": "核對原始資料、分母及口徑，建立共同分析基準。",
          "next": "trend",
          "minutes": 100,
          "feedback": "分析目的與資料可比性已確認。",
          "effects": {
            "anger": 0,
            "pressure": -8,
            "collaboration": 33,
            "confidence": 28
          },
          "grant": [
            "purpose"
          ],
          "drop": []
        },
        {
          "text": "由各窗口共同核對定義與來源，將一致資料交由你分析。",
          "next": "trendAlt",
          "minutes": 120,
          "feedback": "共同分析基準建立。",
          "effects": {
            "anger": 1,
            "pressure": -6,
            "collaboration": 35,
            "confidence": 26
          },
          "grant": [
            "purpose"
          ],
          "drop": []
        },
        {
          "text": "不核對口徑，直接以各部門原始總數比較。",
          "next": "scopeGap",
          "minutes": 80,
          "feedback": "未確認的口徑使比較可能失真。",
          "effects": {
            "anger": 14,
            "pressure": 13,
            "collaboration": -10,
            "confidence": -23
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "scopeGap": {
      "title": "分母不一樣，結果也不一樣",
      "scene": "品質指出首次合格數和最後放行數不能混用；工程提醒等待工時也被計入投入。你必須先統一資料定義。",
      "choices": [
        {
          "text": "補查資料來源與統計口徑，建立一致基準。",
          "next": "trendAlt",
          "minutes": 110,
          "feedback": "可比較資料已確認。",
          "effects": {
            "anger": 3,
            "pressure": -5,
            "collaboration": 26,
            "confidence": 26
          },
          "grant": [
            "purpose"
          ],
          "drop": []
        },
        {
          "text": "與各窗口共同核對原始紀錄及分母。",
          "next": "trend",
          "minutes": 120,
          "feedback": "分析基準修正。",
          "effects": {
            "anger": 3,
            "pressure": -5,
            "collaboration": 30,
            "confidence": 28
          },
          "grant": [
            "purpose"
          ],
          "drop": []
        },
        {
          "text": "把差異列在備註，不再核對。",
          "next": "scope",
          "minutes": 80,
          "feedback": "未解決的口徑問題造成重工。",
          "effects": {
            "anger": 22,
            "pressure": 18,
            "collaboration": -13,
            "confidence": -25
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "trend": {
      "title": "數字變多，是不是表現變好？",
      "scene": "六個月資料（月份／產量／首次良率／工時／單位成本）：\n1月 10,000／98.5%／2,000／100元\n2月 10,500／98.2%／2,150／102元\n3月 11,200／97.8%／2,400／105元\n4月 11,800／96.9%／2,650／109元\n5月 12,500／96.2%／2,950／114元\n6月 13,000／95.5%／3,200／120元",
      "choices": [
        {
          "text": "計算每工時產出、各指標變化幅度及六個月趨勢，檢視彼此關聯。",
          "next": "cause",
          "minutes": 100,
          "feedback": "辨識產量成長但效率、品質與成本同步惡化。",
          "effects": {
            "anger": 0,
            "pressure": -9,
            "collaboration": 12,
            "confidence": 36
          },
          "grant": [
            "trend"
          ],
          "drop": []
        },
        {
          "text": "以一月為基準建立指數，再用效率與良率核對趨勢。",
          "next": "causeAlt",
          "minutes": 115,
          "feedback": "以可比較指標辨識同一問題。",
          "effects": {
            "anger": 1,
            "pressure": -7,
            "collaboration": 13,
            "confidence": 34
          },
          "grant": [
            "trend"
          ],
          "drop": []
        },
        {
          "text": "以產量增加30%為主要成果，其他數字放附件。",
          "next": "outputOnly",
          "minutes": 70,
          "feedback": "產量成長掩蓋效率與品質惡化。",
          "effects": {
            "anger": 14,
            "pressure": 13,
            "collaboration": -10,
            "confidence": -24
          },
          "grant": [],
          "drop": []
        },
        {
          "text": "把六個月平均值當成整體結論。",
          "next": "average",
          "minutes": 80,
          "feedback": "平均值掩蓋持續惡化的方向。",
          "effects": {
            "anger": 15,
            "pressure": 14,
            "collaboration": -8,
            "confidence": -22
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "trendAlt": {
      "title": "數字變多，是不是表現變好？",
      "scene": "六個月資料（月份／產量／首次良率／工時／單位成本）：\n1月 10,000／98.5%／2,000／100元\n2月 10,500／98.2%／2,150／102元\n3月 11,200／97.8%／2,400／105元\n4月 11,800／96.9%／2,650／109元\n5月 12,500／96.2%／2,950／114元\n6月 13,000／95.5%／3,200／120元",
      "choices": [
        {
          "text": "計算每工時產出、各指標變化幅度及六個月趨勢，檢視彼此關聯。",
          "next": "cause",
          "minutes": 100,
          "feedback": "辨識產量成長但效率、品質與成本同步惡化。",
          "effects": {
            "anger": 0,
            "pressure": -9,
            "collaboration": 12,
            "confidence": 36
          },
          "grant": [
            "trend"
          ],
          "drop": []
        },
        {
          "text": "以一月為基準建立指數，再用效率與良率核對趨勢。",
          "next": "causeAlt",
          "minutes": 115,
          "feedback": "以可比較指標辨識同一問題。",
          "effects": {
            "anger": 1,
            "pressure": -7,
            "collaboration": 13,
            "confidence": 34
          },
          "grant": [
            "trend"
          ],
          "drop": []
        },
        {
          "text": "以產量增加30%為主要成果，其他數字放附件。",
          "next": "outputOnly",
          "minutes": 70,
          "feedback": "產量成長掩蓋效率與品質惡化。",
          "effects": {
            "anger": 14,
            "pressure": 13,
            "collaboration": -10,
            "confidence": -24
          },
          "grant": [],
          "drop": []
        },
        {
          "text": "把六個月平均值當成整體結論。",
          "next": "average",
          "minutes": 80,
          "feedback": "平均值掩蓋持續惡化的方向。",
          "effects": {
            "anger": 15,
            "pressure": 14,
            "collaboration": -8,
            "confidence": -22
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "outputOnly": {
      "title": "多做三千件，多花一千二百工時",
      "scene": "主管問：「產量增加30%，工時增加60%，這樣算是改善嗎？」你還沒有用分母衡量效率。",
      "choices": [
        {
          "text": "補算每工時產出及品質成本趨勢，揭露整體表現。",
          "next": "cause",
          "minutes": 95,
          "feedback": "趨勢與效率問題確認。",
          "effects": {
            "anger": 3,
            "pressure": -5,
            "collaboration": 10,
            "confidence": 31
          },
          "grant": [
            "trend"
          ],
          "drop": []
        },
        {
          "text": "將各指標轉成同基準指數，辨識差異。",
          "next": "causeAlt",
          "minutes": 105,
          "feedback": "可比趨勢建立。",
          "effects": {
            "anger": 3,
            "pressure": -5,
            "collaboration": 11,
            "confidence": 30
          },
          "grant": [
            "trend"
          ],
          "drop": []
        },
        {
          "text": "堅持產量是主要績效，其他指標由各部門負責。",
          "next": "average",
          "minutes": 85,
          "feedback": "整體營運判斷仍缺失。",
          "effects": {
            "anger": 24,
            "pressure": 21,
            "collaboration": -26,
            "confidence": -25
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "average": {
      "title": "平均值很安靜，趨勢很吵",
      "scene": "六個月平均良率並不能描述從98.5%降到95.5%的變化；成本也逐月上升。",
      "choices": [
        {
          "text": "保留平均值作背景，補做逐月與單位效率分析。",
          "next": "causeAlt",
          "minutes": 105,
          "feedback": "趨勢與指標關聯確認。",
          "effects": {
            "anger": 3,
            "pressure": -5,
            "collaboration": 10,
            "confidence": 31
          },
          "grant": [
            "trend"
          ],
          "drop": []
        },
        {
          "text": "以基準月份比較產量與工時增幅，並檢視良率成本。",
          "next": "cause",
          "minutes": 95,
          "feedback": "有效辨識效率損失。",
          "effects": {
            "anger": 3,
            "pressure": -5,
            "collaboration": 11,
            "confidence": 31
          },
          "grant": [
            "trend"
          ],
          "drop": []
        },
        {
          "text": "再製作更詳細的平均值分部門報告。",
          "next": "outputOnly",
          "minutes": 95,
          "feedback": "分析仍停留於描述。",
          "effects": {
            "anger": 22,
            "pressure": 21,
            "collaboration": -12,
            "confidence": -24
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "cause": {
      "title": "有趨勢，不等於知道原因",
      "scene": "產量+30%、工時+60%；每工時產出由5降至4.0625件（-18.75%），首次良率下降3個百分點，單位成本+20%。這些趨勢指出效率問題，但尚未證明原因。 工程懷疑停機，品質懷疑重工，製造懷疑換線等待。",
      "choices": [
        {
          "text": "核對工時明細、重工紀錄及停機等待紀錄，確認分類互斥且可追溯。",
          "next": "impact",
          "minutes": 220,
          "feedback": "取得可核對的效率損失構成。",
          "effects": {
            "anger": 0,
            "pressure": -12,
            "collaboration": 23,
            "confidence": 39
          },
          "grant": [
            "cause"
          ],
          "drop": []
        },
        {
          "text": "請各專業窗口平行驗證假設，再核對同一批次與工時紀錄。",
          "next": "impactAlt",
          "minutes": 240,
          "feedback": "各方共同確認損失來源。",
          "effects": {
            "anger": 1,
            "pressure": -10,
            "collaboration": 27,
            "confidence": 37
          },
          "grant": [
            "cause"
          ],
          "drop": []
        },
        {
          "text": "直接認定良率下降造成全部工時增加。",
          "next": "assumption",
          "minutes": 80,
          "feedback": "相關性不能證明全部因果。",
          "effects": {
            "anger": 17,
            "pressure": 15,
            "collaboration": -14,
            "confidence": -28
          },
          "grant": [],
          "drop": []
        },
        {
          "text": "要求每個部門各自提出降成本比例，不查損失來源。",
          "next": "generic",
          "minutes": 90,
          "feedback": "目標缺少可驗證的原因依據。",
          "effects": {
            "anger": 15,
            "pressure": 16,
            "collaboration": -22,
            "confidence": -20
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "causeAlt": {
      "title": "有趨勢，不等於知道原因",
      "scene": "產量+30%、工時+60%；每工時產出由5降至4.0625件（-18.75%），首次良率下降3個百分點，單位成本+20%。這些趨勢指出效率問題，但尚未證明原因。 工程懷疑停機，品質懷疑重工，製造懷疑換線等待。",
      "choices": [
        {
          "text": "核對工時明細、重工紀錄及停機等待紀錄，確認分類互斥且可追溯。",
          "next": "impact",
          "minutes": 220,
          "feedback": "取得可核對的效率損失構成。",
          "effects": {
            "anger": 0,
            "pressure": -12,
            "collaboration": 23,
            "confidence": 39
          },
          "grant": [
            "cause"
          ],
          "drop": []
        },
        {
          "text": "請各專業窗口平行驗證假設，再核對同一批次與工時紀錄。",
          "next": "impactAlt",
          "minutes": 240,
          "feedback": "各方共同確認損失來源。",
          "effects": {
            "anger": 1,
            "pressure": -10,
            "collaboration": 27,
            "confidence": 37
          },
          "grant": [
            "cause"
          ],
          "drop": []
        },
        {
          "text": "直接認定良率下降造成全部工時增加。",
          "next": "assumption",
          "minutes": 80,
          "feedback": "相關性不能證明全部因果。",
          "effects": {
            "anger": 17,
            "pressure": 15,
            "collaboration": -14,
            "confidence": -28
          },
          "grant": [],
          "drop": []
        },
        {
          "text": "要求每個部門各自提出降成本比例，不查損失來源。",
          "next": "generic",
          "minutes": 90,
          "feedback": "目標缺少可驗證的原因依據。",
          "effects": {
            "anger": 15,
            "pressure": 16,
            "collaboration": -22,
            "confidence": -20
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "assumption": {
      "title": "相關，不是因果",
      "scene": "品質紀錄顯示重工確有增加，但工程也有停機與換線等待。不能把所有效率下降都歸給品質。",
      "choices": [
        {
          "text": "以互斥分類核對工時與原始紀錄，查證各類損失。",
          "next": "impact",
          "minutes": 210,
          "feedback": "原因證據補齊。",
          "effects": {
            "anger": 3,
            "pressure": -6,
            "collaboration": 18,
            "confidence": 34
          },
          "grant": [
            "cause"
          ],
          "drop": []
        },
        {
          "text": "邀請相關窗口共同核對批次及工時明細。",
          "next": "impactAlt",
          "minutes": 230,
          "feedback": "取得可追溯的原因證據。",
          "effects": {
            "anger": 3,
            "pressure": -6,
            "collaboration": 23,
            "confidence": 34
          },
          "grant": [
            "cause"
          ],
          "drop": []
        },
        {
          "text": "維持原判斷，請品質承擔全部改善。",
          "next": "generic",
          "minutes": 90,
          "feedback": "錯誤歸因消耗合作及可信度。",
          "effects": {
            "anger": 24,
            "pressure": 22,
            "collaboration": -30,
            "confidence": -30
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "generic": {
      "title": "四句話可以用在任何部門",
      "scene": "提升效率、降低成本、改善品質、強化管理。主管問：「具體是改善哪一項損失？要多少資源？」",
      "choices": [
        {
          "text": "回到工時分類及原始紀錄，查證改善對象。",
          "next": "impact",
          "minutes": 220,
          "feedback": "改善方向建立在事實上。",
          "effects": {
            "anger": 3,
            "pressure": -6,
            "collaboration": 19,
            "confidence": 34
          },
          "grant": [
            "cause"
          ],
          "drop": []
        },
        {
          "text": "分工驗證各項損失，再共同確認原因。",
          "next": "impactAlt",
          "minutes": 240,
          "feedback": "原因證據整合。",
          "effects": {
            "anger": 3,
            "pressure": -5,
            "collaboration": 22,
            "confidence": 34
          },
          "grant": [
            "cause"
          ],
          "drop": []
        },
        {
          "text": "要求各部門自行提出更積極的百分比。",
          "next": "assumption",
          "minutes": 100,
          "feedback": "空泛目標仍缺因果依據。",
          "effects": {
            "anger": 23,
            "pressure": 21,
            "collaboration": -25,
            "confidence": -22
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "impact": {
      "title": "把問題量化成改善機會",
      "scene": "6月13,000件若維持1月效率，基準需2,600工時；實際3,200，多600工時。經同口徑紀錄核對，超額工時可分為重工280、換線等待200、設備停機120，分類互斥且合計600。這是相對基準的損失分解，不代表全部都可立即消除，也不能直接等同全部成本差額。",
      "choices": [
        {
          "text": "比較各損失占比、可改善幅度、資源與風險，建立策略優先順序。",
          "next": "strategy",
          "minutes": 100,
          "feedback": "量化600工時及三類改善機會。",
          "effects": {
            "anger": 0,
            "pressure": -8,
            "collaboration": 17,
            "confidence": 25
          },
          "grant": [
            "impact"
          ],
          "drop": []
        },
        {
          "text": "與各窗口共同估算可回收工時及實施限制，保留不確定性。",
          "next": "strategyAlt",
          "minutes": 115,
          "feedback": "量化機會與限制。",
          "effects": {
            "anger": 1,
            "pressure": -6,
            "collaboration": 22,
            "confidence": 24
          },
          "grant": [
            "impact"
          ],
          "drop": []
        },
        {
          "text": "把600工時全部當成可立即節省的人力。",
          "next": "overclaim",
          "minutes": 80,
          "feedback": "基準差距不等於可立即節省的人力。",
          "effects": {
            "anger": 18,
            "pressure": 17,
            "collaboration": -18,
            "confidence": -25
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "impactAlt": {
      "title": "把問題量化成改善機會",
      "scene": "6月13,000件若維持1月效率，基準需2,600工時；實際3,200，多600工時。經同口徑紀錄核對，超額工時可分為重工280、換線等待200、設備停機120，分類互斥且合計600。這是相對基準的損失分解，不代表全部都可立即消除，也不能直接等同全部成本差額。",
      "choices": [
        {
          "text": "比較各損失占比、可改善幅度、資源與風險，建立策略優先順序。",
          "next": "strategy",
          "minutes": 100,
          "feedback": "量化600工時及三類改善機會。",
          "effects": {
            "anger": 0,
            "pressure": -8,
            "collaboration": 17,
            "confidence": 25
          },
          "grant": [
            "impact"
          ],
          "drop": []
        },
        {
          "text": "與各窗口共同估算可回收工時及實施限制，保留不確定性。",
          "next": "strategyAlt",
          "minutes": 115,
          "feedback": "量化機會與限制。",
          "effects": {
            "anger": 1,
            "pressure": -6,
            "collaboration": 22,
            "confidence": 24
          },
          "grant": [
            "impact"
          ],
          "drop": []
        },
        {
          "text": "把600工時全部當成可立即節省的人力。",
          "next": "overclaim",
          "minutes": 80,
          "feedback": "基準差距不等於可立即節省的人力。",
          "effects": {
            "anger": 18,
            "pressure": 17,
            "collaboration": -18,
            "confidence": -25
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "overclaim": {
      "title": "理論差距不是現金",
      "scene": "工程指出部分換線時間是必要的，品質也不能跳過必要檢驗。600工時是改善機會的上限，不是已實現的節省。",
      "choices": [
        {
          "text": "分別評估可改善幅度、成本與必要限制。",
          "next": "strategy",
          "minutes": 100,
          "feedback": "修正效益估算。",
          "effects": {
            "anger": 3,
            "pressure": -5,
            "collaboration": 14,
            "confidence": 23
          },
          "grant": [
            "impact"
          ],
          "drop": []
        },
        {
          "text": "由各窗口共同估算可行方案與風險。",
          "next": "strategyAlt",
          "minutes": 120,
          "feedback": "建立合理改善機會。",
          "effects": {
            "anger": 3,
            "pressure": -4,
            "collaboration": 18,
            "confidence": 23
          },
          "grant": [
            "impact"
          ],
          "drop": []
        },
        {
          "text": "維持600工時全數節省的承諾。",
          "next": "impactAlt",
          "minutes": 95,
          "feedback": "不切實際的承諾增加重工。",
          "effects": {
            "anger": 24,
            "pressure": 24,
            "collaboration": -22,
            "confidence": -28
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "strategy": {
      "title": "策略不是把所有改善都列進去",
      "scene": "三個可先試行的策略：A 重工改善，預估減少280工時的30%＝84工時/月，需品質工程支援；B 換線準備改善，預估減少200的40%＝80工時/月，需生管與製造協作；C 先做停機預防，預估減少120的50%＝60工時/月，需設備維護支援。均為待驗證的估算，不能承諾已實現；本期資源只足以先試行一項。",
      "choices": [
        {
          "text": "優先試行A，依84工時/月估算及品質改善機會提出資源需求。",
          "next": "routeA",
          "minutes": 85,
          "feedback": "形成重工改善優先策略。",
          "effects": {
            "anger": 0,
            "pressure": -5,
            "collaboration": 20,
            "confidence": 18
          },
          "grant": [
            "strategy"
          ],
          "drop": []
        },
        {
          "text": "優先試行B，考量80工時/月與可迅速協調的換線準備。",
          "next": "routeB",
          "minutes": 85,
          "feedback": "形成換線準備優先策略。",
          "effects": {
            "anger": 0,
            "pressure": -5,
            "collaboration": 22,
            "confidence": 18
          },
          "grant": [
            "strategy"
          ],
          "drop": []
        },
        {
          "text": "優先試行C，考量設備風險及可安排的維護資源。",
          "next": "routeC",
          "minutes": 85,
          "feedback": "形成停機預防優先策略。",
          "effects": {
            "anger": 1,
            "pressure": -4,
            "collaboration": 19,
            "confidence": 18
          },
          "grant": [
            "strategy"
          ],
          "drop": []
        },
        {
          "text": "三項全部列為最高優先，要求各部門立即執行。",
          "next": "priorityGap",
          "minutes": 90,
          "feedback": "有限資源沒有明確配置，策略無法落地。",
          "effects": {
            "anger": 18,
            "pressure": 20,
            "collaboration": -28,
            "confidence": -18
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "strategyAlt": {
      "title": "策略不是把所有改善都列進去",
      "scene": "三個可先試行的策略：A 重工改善，預估減少280工時的30%＝84工時/月，需品質工程支援；B 換線準備改善，預估減少200的40%＝80工時/月，需生管與製造協作；C 先做停機預防，預估減少120的50%＝60工時/月，需設備維護支援。均為待驗證的估算，不能承諾已實現；本期資源只足以先試行一項。",
      "choices": [
        {
          "text": "優先試行A，依84工時/月估算及品質改善機會提出資源需求。",
          "next": "routeA",
          "minutes": 85,
          "feedback": "形成重工改善優先策略。",
          "effects": {
            "anger": 0,
            "pressure": -5,
            "collaboration": 20,
            "confidence": 18
          },
          "grant": [
            "strategy"
          ],
          "drop": []
        },
        {
          "text": "優先試行B，考量80工時/月與可迅速協調的換線準備。",
          "next": "routeB",
          "minutes": 85,
          "feedback": "形成換線準備優先策略。",
          "effects": {
            "anger": 0,
            "pressure": -5,
            "collaboration": 22,
            "confidence": 18
          },
          "grant": [
            "strategy"
          ],
          "drop": []
        },
        {
          "text": "優先試行C，考量設備風險及可安排的維護資源。",
          "next": "routeC",
          "minutes": 85,
          "feedback": "形成停機預防優先策略。",
          "effects": {
            "anger": 1,
            "pressure": -4,
            "collaboration": 19,
            "confidence": 18
          },
          "grant": [
            "strategy"
          ],
          "drop": []
        },
        {
          "text": "三項全部列為最高優先，要求各部門立即執行。",
          "next": "priorityGap",
          "minutes": 90,
          "feedback": "有限資源沒有明確配置，策略無法落地。",
          "effects": {
            "anger": 18,
            "pressure": 20,
            "collaboration": -28,
            "confidence": -18
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "priorityGap": {
      "title": "全部第一，等於沒有第一",
      "scene": "各部門只有一組改善支援資源。沒有優先順序，三項方案都可能停在排程表。",
      "choices": [
        {
          "text": "先選重工改善，保留其餘兩項及啟動條件。",
          "next": "routeA",
          "minutes": 80,
          "feedback": "明確優先策略。",
          "effects": {
            "anger": 3,
            "pressure": -3,
            "collaboration": 17,
            "confidence": 16
          },
          "grant": [
            "strategy"
          ],
          "drop": []
        },
        {
          "text": "先選換線準備，明列資源與其餘方案。",
          "next": "routeB",
          "minutes": 80,
          "feedback": "明確優先策略。",
          "effects": {
            "anger": 3,
            "pressure": -3,
            "collaboration": 18,
            "confidence": 16
          },
          "grant": [
            "strategy"
          ],
          "drop": []
        },
        {
          "text": "先選設備停機預防，交代資源及風險取捨。",
          "next": "routeC",
          "minutes": 80,
          "feedback": "明確優先策略。",
          "effects": {
            "anger": 3,
            "pressure": -3,
            "collaboration": 16,
            "confidence": 16
          },
          "grant": [
            "strategy"
          ],
          "drop": []
        },
        {
          "text": "要求所有部門自行找資源，維持三項同時最高優先。",
          "next": "strategyAlt",
          "minutes": 105,
          "feedback": "資源衝突尚未處理。",
          "effects": {
            "anger": 25,
            "pressure": 24,
            "collaboration": -30,
            "confidence": -18
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "routeA": {
      "title": "把重工改善變成行動計畫",
      "scene": "你選定重工改善，預估每月回收84工時，並與品質與工程討論。先針對主要重工類型做受控試行，不省略必要檢驗。主管需要知道如何驗證，而不是先把效益算進已完成成果。",
      "choices": [
        {
          "text": "與責任窗口確認兩週試行、基準、資源與追蹤指標，明列停止或調整條件。",
          "next": "finalA",
          "minutes": 150,
          "feedback": "策略有責任人、期限與驗證計畫，效益仍為預估。",
          "effects": {
            "anger": 0,
            "pressure": -12,
            "collaboration": 25,
            "confidence": 36
          },
          "grant": [
            "measure"
          ],
          "drop": []
        },
        {
          "text": "安排兩週分階段試行及每週檢視，核對指標與必要授權。",
          "next": "finalA",
          "minutes": 170,
          "feedback": "形成可執行且可驗證的計畫。",
          "effects": {
            "anger": 1,
            "pressure": -9,
            "collaboration": 24,
            "confidence": 34
          },
          "grant": [
            "measure"
          ],
          "drop": []
        },
        {
          "text": "直接將預估節省寫成已達成效益。",
          "next": "verifyA",
          "minutes": 80,
          "feedback": "尚未試行，不可宣稱成果已實現。",
          "effects": {
            "anger": 22,
            "pressure": 18,
            "collaboration": -14,
            "confidence": -32
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "verifyA": {
      "title": "預估不能寫成實績",
      "scene": "重工改善尚未試行；預估84工時/月需要後續代表性比較。報告應區分已知損失與待驗證效益。",
      "choices": [
        {
          "text": "修正報告，明列責任、兩週試行、基準及驗證方式。",
          "next": "finalA",
          "minutes": 140,
          "feedback": "預估及實績區分清楚。",
          "effects": {
            "anger": 4,
            "pressure": -6,
            "collaboration": 19,
            "confidence": 33
          },
          "grant": [
            "measure"
          ],
          "drop": []
        },
        {
          "text": "與各方確認試行範圍、檢視節點及必要授權。",
          "next": "finalA",
          "minutes": 160,
          "feedback": "可驗證計畫完成。",
          "effects": {
            "anger": 4,
            "pressure": -5,
            "collaboration": 22,
            "confidence": 32
          },
          "grant": [
            "measure"
          ],
          "drop": []
        },
        {
          "text": "保留已節省的寫法，等未來實績再調整。",
          "next": "routeA",
          "minutes": 100,
          "feedback": "報告可信度再受損。",
          "effects": {
            "anger": 26,
            "pressure": 23,
            "collaboration": -18,
            "confidence": -35
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "finalA": {
      "title": "結論不是請主管自行判讀",
      "scene": "報告已確認產量成長但效率下降，量化600工時差距與來源，建議優先重工改善（預估84工時/月），由品質與工程負責兩週試行。追蹤：同類產品重工工時、首次良率、每工時產出與交付品質。其他方案保留，待資源與試行結果再決定。",
      "choices": [
        {
          "text": "交付明確結論、策略取捨及待驗證效益，確認主管與責任窗口理解下一步。",
          "next": "done",
          "minutes": 55,
          "feedback": "分析結論及可執行建議正式交付。",
          "effects": {
            "anger": 0,
            "pressure": -10,
            "collaboration": 18,
            "confidence": 22
          },
          "grant": [
            "deliver"
          ],
          "drop": [],
          "ending": "建議優先重工改善；預估每月回收84工時，待兩週試行驗證。"
        },
        {
          "text": "以短會說明趨勢、原因、策略及不確定性，交付一頁結論與證據附件。",
          "next": "done",
          "minutes": 75,
          "feedback": "主管取得可用決策依據，窗口了解責任。",
          "effects": {
            "anger": 1,
            "pressure": -8,
            "collaboration": 22,
            "confidence": 22
          },
          "grant": [
            "deliver"
          ],
          "drop": [],
          "ending": "已交付重工改善優先策略及驗證計畫。"
        },
        {
          "text": "只寄出完整圖表與明細，讓主管自行選擇策略。",
          "next": "handoffA",
          "minutes": 70,
          "feedback": "數據再次取代結論。",
          "effects": {
            "anger": 14,
            "pressure": 13,
            "collaboration": -20,
            "confidence": -18
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "handoffA": {
      "title": "附件齊了，建議在哪裡？",
      "scene": "主管收到報告，問：「所以你建議先做哪一個？為什麼？」重工改善已具備決策依據，但正式結論還沒有交付。",
      "choices": [
        {
          "text": "補交明確建議、取捨、責任及驗證方式。",
          "next": "done",
          "minutes": 60,
          "feedback": "分析結論完成交付。",
          "effects": {
            "anger": 3,
            "pressure": -6,
            "collaboration": 17,
            "confidence": 20
          },
          "grant": [
            "deliver"
          ],
          "drop": [],
          "ending": "優先重工改善的分析建議正式交付。"
        },
        {
          "text": "直接短會說明理由與後續驗證，確認接收。",
          "next": "done",
          "minutes": 85,
          "feedback": "決策資訊正式交付。",
          "effects": {
            "anger": 3,
            "pressure": -5,
            "collaboration": 20,
            "confidence": 20
          },
          "grant": [
            "deliver"
          ],
          "drop": [],
          "ending": "主管與相關窗口已取得重工改善建議。"
        },
        {
          "text": "再寄一份更完整的數字附件。",
          "next": "finalA",
          "minutes": 100,
          "feedback": "資料增加但沒有結論。",
          "effects": {
            "anger": 23,
            "pressure": 21,
            "collaboration": -22,
            "confidence": -23
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "routeB": {
      "title": "把換線準備改善變成行動計畫",
      "scene": "你選定換線準備改善，預估每月回收80工時，並與生管與製造討論。先在核准範圍內試行換線前準備，不擅改正式排程。主管需要知道如何驗證，而不是先把效益算進已完成成果。",
      "choices": [
        {
          "text": "與責任窗口確認兩週試行、基準、資源與追蹤指標，明列停止或調整條件。",
          "next": "finalB",
          "minutes": 150,
          "feedback": "策略有責任人、期限與驗證計畫，效益仍為預估。",
          "effects": {
            "anger": 0,
            "pressure": -12,
            "collaboration": 25,
            "confidence": 36
          },
          "grant": [
            "measure"
          ],
          "drop": []
        },
        {
          "text": "安排兩週分階段試行及每週檢視，核對指標與必要授權。",
          "next": "finalB",
          "minutes": 170,
          "feedback": "形成可執行且可驗證的計畫。",
          "effects": {
            "anger": 1,
            "pressure": -9,
            "collaboration": 24,
            "confidence": 34
          },
          "grant": [
            "measure"
          ],
          "drop": []
        },
        {
          "text": "直接將預估節省寫成已達成效益。",
          "next": "verifyB",
          "minutes": 80,
          "feedback": "尚未試行，不可宣稱成果已實現。",
          "effects": {
            "anger": 22,
            "pressure": 18,
            "collaboration": -14,
            "confidence": -32
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "verifyB": {
      "title": "預估不能寫成實績",
      "scene": "換線準備改善尚未試行；預估80工時/月需要後續代表性比較。報告應區分已知損失與待驗證效益。",
      "choices": [
        {
          "text": "修正報告，明列責任、兩週試行、基準及驗證方式。",
          "next": "finalB",
          "minutes": 140,
          "feedback": "預估及實績區分清楚。",
          "effects": {
            "anger": 4,
            "pressure": -6,
            "collaboration": 19,
            "confidence": 33
          },
          "grant": [
            "measure"
          ],
          "drop": []
        },
        {
          "text": "與各方確認試行範圍、檢視節點及必要授權。",
          "next": "finalB",
          "minutes": 160,
          "feedback": "可驗證計畫完成。",
          "effects": {
            "anger": 4,
            "pressure": -5,
            "collaboration": 22,
            "confidence": 32
          },
          "grant": [
            "measure"
          ],
          "drop": []
        },
        {
          "text": "保留已節省的寫法，等未來實績再調整。",
          "next": "routeB",
          "minutes": 100,
          "feedback": "報告可信度再受損。",
          "effects": {
            "anger": 26,
            "pressure": 23,
            "collaboration": -18,
            "confidence": -35
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "finalB": {
      "title": "結論不是請主管自行判讀",
      "scene": "報告已確認產量成長但效率下降，量化600工時差距與來源，建議優先換線準備改善（預估80工時/月），由生管與製造負責兩週試行。追蹤：同類換線等待工時、每工時產出、首次良率及交付。其他方案保留，待資源與試行結果再決定。",
      "choices": [
        {
          "text": "交付明確結論、策略取捨及待驗證效益，確認主管與責任窗口理解下一步。",
          "next": "done",
          "minutes": 55,
          "feedback": "分析結論及可執行建議正式交付。",
          "effects": {
            "anger": 0,
            "pressure": -10,
            "collaboration": 18,
            "confidence": 22
          },
          "grant": [
            "deliver"
          ],
          "drop": [],
          "ending": "建議優先換線準備改善；預估每月回收80工時，待兩週試行驗證。"
        },
        {
          "text": "以短會說明趨勢、原因、策略及不確定性，交付一頁結論與證據附件。",
          "next": "done",
          "minutes": 75,
          "feedback": "主管取得可用決策依據，窗口了解責任。",
          "effects": {
            "anger": 1,
            "pressure": -8,
            "collaboration": 22,
            "confidence": 22
          },
          "grant": [
            "deliver"
          ],
          "drop": [],
          "ending": "已交付換線準備改善優先策略及驗證計畫。"
        },
        {
          "text": "只寄出完整圖表與明細，讓主管自行選擇策略。",
          "next": "handoffB",
          "minutes": 70,
          "feedback": "數據再次取代結論。",
          "effects": {
            "anger": 14,
            "pressure": 13,
            "collaboration": -20,
            "confidence": -18
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "handoffB": {
      "title": "附件齊了，建議在哪裡？",
      "scene": "主管收到報告，問：「所以你建議先做哪一個？為什麼？」換線準備改善已具備決策依據，但正式結論還沒有交付。",
      "choices": [
        {
          "text": "補交明確建議、取捨、責任及驗證方式。",
          "next": "done",
          "minutes": 60,
          "feedback": "分析結論完成交付。",
          "effects": {
            "anger": 3,
            "pressure": -6,
            "collaboration": 17,
            "confidence": 20
          },
          "grant": [
            "deliver"
          ],
          "drop": [],
          "ending": "優先換線準備改善的分析建議正式交付。"
        },
        {
          "text": "直接短會說明理由與後續驗證，確認接收。",
          "next": "done",
          "minutes": 85,
          "feedback": "決策資訊正式交付。",
          "effects": {
            "anger": 3,
            "pressure": -5,
            "collaboration": 20,
            "confidence": 20
          },
          "grant": [
            "deliver"
          ],
          "drop": [],
          "ending": "主管與相關窗口已取得換線準備改善建議。"
        },
        {
          "text": "再寄一份更完整的數字附件。",
          "next": "finalB",
          "minutes": 100,
          "feedback": "資料增加但沒有結論。",
          "effects": {
            "anger": 23,
            "pressure": 21,
            "collaboration": -22,
            "confidence": -23
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "routeC": {
      "title": "把設備停機預防變成行動計畫",
      "scene": "你選定設備停機預防，預估每月回收60工時，並與工程與維護討論。先依核准維護程序試行，不擅改設備或安全規範。主管需要知道如何驗證，而不是先把效益算進已完成成果。",
      "choices": [
        {
          "text": "與責任窗口確認兩週試行、基準、資源與追蹤指標，明列停止或調整條件。",
          "next": "finalC",
          "minutes": 150,
          "feedback": "策略有責任人、期限與驗證計畫，效益仍為預估。",
          "effects": {
            "anger": 0,
            "pressure": -12,
            "collaboration": 25,
            "confidence": 36
          },
          "grant": [
            "measure"
          ],
          "drop": []
        },
        {
          "text": "安排兩週分階段試行及每週檢視，核對指標與必要授權。",
          "next": "finalC",
          "minutes": 170,
          "feedback": "形成可執行且可驗證的計畫。",
          "effects": {
            "anger": 1,
            "pressure": -9,
            "collaboration": 24,
            "confidence": 34
          },
          "grant": [
            "measure"
          ],
          "drop": []
        },
        {
          "text": "直接將預估節省寫成已達成效益。",
          "next": "verifyC",
          "minutes": 80,
          "feedback": "尚未試行，不可宣稱成果已實現。",
          "effects": {
            "anger": 22,
            "pressure": 18,
            "collaboration": -14,
            "confidence": -32
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "verifyC": {
      "title": "預估不能寫成實績",
      "scene": "設備停機預防尚未試行；預估60工時/月需要後續代表性比較。報告應區分已知損失與待驗證效益。",
      "choices": [
        {
          "text": "修正報告，明列責任、兩週試行、基準及驗證方式。",
          "next": "finalC",
          "minutes": 140,
          "feedback": "預估及實績區分清楚。",
          "effects": {
            "anger": 4,
            "pressure": -6,
            "collaboration": 19,
            "confidence": 33
          },
          "grant": [
            "measure"
          ],
          "drop": []
        },
        {
          "text": "與各方確認試行範圍、檢視節點及必要授權。",
          "next": "finalC",
          "minutes": 160,
          "feedback": "可驗證計畫完成。",
          "effects": {
            "anger": 4,
            "pressure": -5,
            "collaboration": 22,
            "confidence": 32
          },
          "grant": [
            "measure"
          ],
          "drop": []
        },
        {
          "text": "保留已節省的寫法，等未來實績再調整。",
          "next": "routeC",
          "minutes": 100,
          "feedback": "報告可信度再受損。",
          "effects": {
            "anger": 26,
            "pressure": 23,
            "collaboration": -18,
            "confidence": -35
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "finalC": {
      "title": "結論不是請主管自行判讀",
      "scene": "報告已確認產量成長但效率下降，量化600工時差距與來源，建議優先設備停機預防（預估60工時/月），由工程與維護負責兩週試行。追蹤：同類設備停機工時、每工時產出、首次良率及交付。其他方案保留，待資源與試行結果再決定。",
      "choices": [
        {
          "text": "交付明確結論、策略取捨及待驗證效益，確認主管與責任窗口理解下一步。",
          "next": "done",
          "minutes": 55,
          "feedback": "分析結論及可執行建議正式交付。",
          "effects": {
            "anger": 0,
            "pressure": -10,
            "collaboration": 18,
            "confidence": 22
          },
          "grant": [
            "deliver"
          ],
          "drop": [],
          "ending": "建議優先設備停機預防；預估每月回收60工時，待兩週試行驗證。"
        },
        {
          "text": "以短會說明趨勢、原因、策略及不確定性，交付一頁結論與證據附件。",
          "next": "done",
          "minutes": 75,
          "feedback": "主管取得可用決策依據，窗口了解責任。",
          "effects": {
            "anger": 1,
            "pressure": -8,
            "collaboration": 22,
            "confidence": 22
          },
          "grant": [
            "deliver"
          ],
          "drop": [],
          "ending": "已交付設備停機預防優先策略及驗證計畫。"
        },
        {
          "text": "只寄出完整圖表與明細，讓主管自行選擇策略。",
          "next": "handoffC",
          "minutes": 70,
          "feedback": "數據再次取代結論。",
          "effects": {
            "anger": 14,
            "pressure": 13,
            "collaboration": -20,
            "confidence": -18
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "handoffC": {
      "title": "附件齊了，建議在哪裡？",
      "scene": "主管收到報告，問：「所以你建議先做哪一個？為什麼？」設備停機預防已具備決策依據，但正式結論還沒有交付。",
      "choices": [
        {
          "text": "補交明確建議、取捨、責任及驗證方式。",
          "next": "done",
          "minutes": 60,
          "feedback": "分析結論完成交付。",
          "effects": {
            "anger": 3,
            "pressure": -6,
            "collaboration": 17,
            "confidence": 20
          },
          "grant": [
            "deliver"
          ],
          "drop": [],
          "ending": "優先設備停機預防的分析建議正式交付。"
        },
        {
          "text": "直接短會說明理由與後續驗證，確認接收。",
          "next": "done",
          "minutes": 85,
          "feedback": "決策資訊正式交付。",
          "effects": {
            "anger": 3,
            "pressure": -5,
            "collaboration": 20,
            "confidence": 20
          },
          "grant": [
            "deliver"
          ],
          "drop": [],
          "ending": "主管與相關窗口已取得設備停機預防建議。"
        },
        {
          "text": "再寄一份更完整的數字附件。",
          "next": "finalC",
          "minutes": 100,
          "feedback": "資料增加但沒有結論。",
          "effects": {
            "anger": 23,
            "pressure": 21,
            "collaboration": -22,
            "confidence": -23
          },
          "grant": [],
          "drop": []
        }
      ]
    }
  },
  "endingText": "工廠生產表現分析報告已交付。主管取得了趨勢、原因證據、量化影響與優先改善建議；預估效益仍待試行驗證，並非已實現的節省。",
  "note": "虛構教學數據及策略估算，非真實工廠資訊。",
  "validation": {
    "method": "actual engine and review, seeded random and evidence-biased terminal playthroughs; not exhaustive",
    "testedRoutes": 6000,
    "reachedNodes": 34,
    "totalNodes": 34,
    "choices": 110,
    "outcomes": {
      "win": 3626,
      "conditional": 2299,
      "anger": 73,
      "both": 1,
      "pressure": 1
    },
    "distinctReviews": {
      "win": 1523,
      "conditional": 2026,
      "anger": 73,
      "both": 1,
      "pressure": 1
    },
    "qualifiedOpeningStrategyCombinations": [
      "AA",
      "AB",
      "AC",
      "BA",
      "BB",
      "BC",
      "CA",
      "CB",
      "CC",
      "DA",
      "DB",
      "DC"
    ],
    "extremeStrategy": {
      "result": "anger",
      "steps": 14
    }
  }
};
