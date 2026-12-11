window.CHAPTER07 = {
  "id": "CH07",
  "num": "07",
  "title": "主管不在就不會做事？",
  "version": "1.5",
  "status": "IMPLEMENTED",
  "initialAnger": 35,
  "initialMetrics": {
    "anger": 35,
    "pressure": 45,
    "collaboration": 50,
    "confidence": 40
  },
  "deadline": 2880,
  "timeLabel": "星期二09:00至星期四09:00",
  "openingTitle": "主管出差期間的試產準備",
  "opening": "公司正在準備一項新產品的試產。上星期的例行會議中，主管當面交代你負責協調試產準備工作，預計星期四開始試產。星期一主管前往外地出差，大部分時間都在開會。製造窗口表示原訂設備時段與另一項生產任務衝突；品質窗口可以調整檢驗人力，但需要試產時間；工程大部分準備完成，正在等待後續安排。你在 Teams 詢問主管應該怎麼處理，但一直沒收到回覆。一天過去了，星期二上午主管終於打電話給你：「我今天沒辦法一直看 Teams。試產準備得怎麼樣了？」你看著幾乎沒有變動的進度表。",
  "playerGoal": "星期四上午9點前，完成新產品試產準備。",
  "mission": "區分可自行協調的工作、專業責任、需授權的生產優先順序及資源決策；並行推進可做事項，查證衝突與替代方案，必要時依代理授權取得決策，完成試產準備及正式交接。",
  "thresholds": {
    "anger": 100,
    "pressure": 100,
    "collaboration": 60,
    "confidence": 80
  },
  "confirmedRuleIds": [
    "MGR-011",
    "MGR-014",
    "MGR-015",
    "MGR-016",
    "MGR-017",
    "GAME-001",
    "GAME-002",
    "GAME-003",
    "GAME-004"
  ],
  "evidence": {
    "scope": "自主處理與授權範圍",
    "owners": "各窗口責任與準備安排",
    "prep": "工程及品質獨立準備成果",
    "facts": "設備、人力及影響查證",
    "decision": "正式資源與試產時段確認",
    "verify": "完整試產準備覆核",
    "deliver": "正式交付與接收確認"
  },
  "required": [
    "scope",
    "owners",
    "prep",
    "facts",
    "decision",
    "verify",
    "deliver"
  ],
  "stages": {
    "start": {
      "title": "主管終於打來了",
      "scene": "星期二上午9點，主管只剩幾分鐘就要進下一場會議。原訂星期四試產的設備時段出現衝突，品質及工程還在等安排。主管請你先處理能處理的事項，必要決策再直接聯繫。",
      "choices": [
        {
          "text": "等主管回覆，再通知各部門後續安排。",
          "next": "wait",
          "minutes": 120,
          "feedback": "主管進入下一場會議，其他準備工作繼續停滯。",
          "effects": {
            "anger": 9,
            "pressure": 12,
            "collaboration": -10,
            "confidence": -5
          },
          "grant": [],
          "drop": []
        },
        {
          "text": "先向各窗口確認可調整的資源與時段，繼續推進其他準備工作。",
          "next": "scope",
          "minutes": 45,
          "feedback": "各窗口開始整理實際可用資源。",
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
          "text": "直接要求製造將原有生產任務延後，優先安排新產品試產。",
          "next": "overreach",
          "minutes": 60,
          "feedback": "製造提醒原有生產任務涉及其他交付承諾，不能由你單方面改動。",
          "effects": {
            "anger": 16,
            "pressure": 16,
            "collaboration": -22,
            "confidence": -12
          },
          "grant": [],
          "drop": []
        },
        {
          "text": "聯繫主管的代理人，請他協助決定後續工作安排。",
          "next": "delegate",
          "minutes": 40,
          "feedback": "代理人請你先確認他可以決定哪些事項。",
          "effects": {
            "anger": 2,
            "pressure": 3,
            "collaboration": 0,
            "confidence": 0
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "wait": {
      "title": "Teams 的已讀不是進度",
      "scene": "兩小時過去，主管仍在開會。工程問是否可以完成治具點檢，品質問能否先準備檢驗文件。這兩件事並不需要等設備時段確定。",
      "choices": [
        {
          "text": "先確認哪些準備可以獨立完成，並查明設備衝突。",
          "next": "scope",
          "minutes": 45,
          "feedback": "其他工作恢復推進。",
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
          "text": "改打電話給代理人，先確認授權範圍。",
          "next": "delegate",
          "minutes": 35,
          "feedback": "開始確認代理權限。",
          "effects": {
            "anger": 3,
            "pressure": 4,
            "collaboration": 0,
            "confidence": 0
          },
          "grant": [],
          "drop": []
        },
        {
          "text": "請各窗口全部暫停，等主管統一指示。",
          "next": "waitAgain",
          "minutes": 120,
          "feedback": "可執行事項也被凍結。",
          "effects": {
            "anger": 20,
            "pressure": 22,
            "collaboration": -18,
            "confidence": -10
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "waitAgain": {
      "title": "大家都很配合地等待",
      "scene": "品質原本可以預留的人力即將被其他工作占用。工程準備好的治具仍放在原處，進度表唯一有變化的是更新日期。",
      "choices": [
        {
          "text": "確認可獨立處理的工作，立即協調資源。",
          "next": "scope",
          "minutes": 50,
          "feedback": "解除不必要的等待。",
          "effects": {
            "anger": 3,
            "pressure": 4,
            "collaboration": 0,
            "confidence": 0
          },
          "grant": [],
          "drop": []
        },
        {
          "text": "帶具體卡點找代理人，確認哪些事項需要決策。",
          "next": "delegate",
          "minutes": 45,
          "feedback": "開始釐清權限。",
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
          "text": "再留一則 Teams 訊息，繼續等待。",
          "next": "wait",
          "minutes": 150,
          "feedback": "訊息增加，準備工作沒有進展。",
          "effects": {
            "anger": 25,
            "pressure": 25,
            "collaboration": -20,
            "confidence": -12
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "overreach": {
      "title": "你排的是誰的生產計畫？",
      "scene": "原設備時段涉及另一項已承諾的生產任務。製造並未變更排程，生管要求確認客戶交期影響及正式權限。",
      "choices": [
        {
          "text": "撤回未經授權的調整要求，確認衝突及替代時段。",
          "next": "scope",
          "minutes": 60,
          "feedback": "避免擅自改動正式排程。",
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
          "text": "請代理人確認決策權限，再帶著資料討論。",
          "next": "delegate",
          "minutes": 50,
          "feedback": "轉入正式授權確認。",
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
          "text": "要求製造先照你的指示排程，責任由你承擔。",
          "next": "conflict",
          "minutes": 80,
          "feedback": "承擔責任不等於取得權限，合作關係受損。",
          "effects": {
            "anger": 24,
            "pressure": 22,
            "collaboration": -30,
            "confidence": -15
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "conflict": {
      "title": "一句我負責，不能改變權限",
      "scene": "生管拒絕更改已確認的生產承諾，製造也無法接受口頭指令。工程與品質需要重新確認準備時段。",
      "choices": [
        {
          "text": "撤回要求，與生管核對正式排程及替代方案。",
          "next": "scope",
          "minutes": 70,
          "feedback": "回到可核實的安排。",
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
          "text": "確認代理權限及影響，提出必要決策。",
          "next": "delegate",
          "minutes": 60,
          "feedback": "改走正式決策流程。",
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
          "text": "繼續要求各部門自行配合新排程。",
          "next": "overreach",
          "minutes": 100,
          "feedback": "衝突持續，信任下降。",
          "effects": {
            "anger": 26,
            "pressure": 25,
            "collaboration": -28,
            "confidence": -18
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "delegate": {
      "title": "代理人不是另一位萬能主管",
      "scene": "代理人可以核准額外試產支援資源，但無權單方面變更既有客戶交付承諾。生管與製造可在核准的空檔內協調，不必每次都請主管決定。",
      "choices": [
        {
          "text": "確認代理權限，與生管、製造釐清可自行安排的事項。",
          "next": "scope",
          "minutes": 45,
          "feedback": "權限界線逐步明確。",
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
          "text": "請代理人把整個試產安排接過去。",
          "next": "delegateAgain",
          "minutes": 90,
          "feedback": "代理人退回未整理的問題。",
          "effects": {
            "anger": 15,
            "pressure": 14,
            "collaboration": -18,
            "confidence": -10
          },
          "grant": [],
          "drop": []
        },
        {
          "text": "請代理人直接核准取消原生產任務。",
          "next": "conflict",
          "minutes": 50,
          "feedback": "代理人沒有這項授權。",
          "effects": {
            "anger": 16,
            "pressure": 13,
            "collaboration": -16,
            "confidence": -12
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "delegateAgain": {
      "title": "換了一個人等回覆",
      "scene": "代理人問：「你需要我決定什麼？有什麼選項？」你發現自己只是把原本丟給主管的問題換了一個收件人。",
      "choices": [
        {
          "text": "確認代理範圍及各方可自主處理的工作。",
          "next": "scope",
          "minutes": 55,
          "feedback": "釐清問題而非轉交責任。",
          "effects": {
            "anger": 3,
            "pressure": 4,
            "collaboration": 0,
            "confidence": 0
          },
          "grant": [],
          "drop": []
        },
        {
          "text": "請代理人召集所有窗口，自己先等會議。",
          "next": "delegate",
          "minutes": 120,
          "feedback": "協調責任仍未落實。",
          "effects": {
            "anger": 20,
            "pressure": 20,
            "collaboration": -20,
            "confidence": -12
          },
          "grant": [],
          "drop": []
        },
        {
          "text": "先請工程及品質完成可獨立準備的工作，再盤點資源。",
          "next": "scope",
          "minutes": 65,
          "feedback": "非相依工作開始推進。",
          "effects": {
            "anger": 2,
            "pressure": 3,
            "collaboration": 0,
            "confidence": 0
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "scope": {
      "title": "什麼需要主管決定？",
      "scene": "生管確認：原設備時段不能直接挪用。星期四有同一設備的替代空檔，另一台已核准設備也可能可用；若需額外支援人力則由正式代理人核准。工程可先完成治具、文件與物料確認，品質可先準備檢驗計畫。",
      "choices": [
        {
          "text": "確認權限及責任，平行安排可獨立準備的工作，請各窗口查證兩個替代時段。",
          "next": "parallel",
          "minutes": 80,
          "feedback": "共同責任及可執行範圍確認。",
          "effects": {
            "anger": 1,
            "pressure": -8,
            "collaboration": 34,
            "confidence": 24
          },
          "grant": [
            "scope",
            "owners"
          ],
          "drop": []
        },
        {
          "text": "先核對兩個替代時段，再與工程品質安排準備工作。",
          "next": "serial",
          "minutes": 110,
          "feedback": "責任與權限確認，但部分準備稍晚。",
          "effects": {
            "anger": 2,
            "pressure": -4,
            "collaboration": 28,
            "confidence": 23
          },
          "grant": [
            "scope",
            "owners"
          ],
          "drop": []
        },
        {
          "text": "把全部項目列為需主管核准，等他回覆。",
          "next": "scopeWait",
          "minutes": 100,
          "feedback": "可自行協調的事項被列入不必要的核准。",
          "effects": {
            "anger": 15,
            "pressure": 16,
            "collaboration": -20,
            "confidence": -12
          },
          "grant": [],
          "drop": []
        },
        {
          "text": "先對外承諾星期四原時段，資源之後再協調。",
          "next": "promise",
          "minutes": 70,
          "feedback": "尚未確認資源就做出承諾。",
          "effects": {
            "anger": 15,
            "pressure": 18,
            "collaboration": -15,
            "confidence": -20
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "scopeWait": {
      "title": "核准清單比工作清單還長",
      "scene": "工程指出治具點檢本來就依核准程序執行，品質也能先準備文件。代理人不需要逐項批准這些例行工作。",
      "choices": [
        {
          "text": "移除不必要的核准事項，確認責任並平行執行。",
          "next": "parallel",
          "minutes": 85,
          "feedback": "可自行處理的工作恢復進度。",
          "effects": {
            "anger": 3,
            "pressure": -5,
            "collaboration": 29,
            "confidence": 22
          },
          "grant": [
            "scope",
            "owners"
          ],
          "drop": []
        },
        {
          "text": "先核實可用設備，再安排各窗口準備。",
          "next": "serial",
          "minutes": 105,
          "feedback": "確認權限及分工。",
          "effects": {
            "anger": 3,
            "pressure": -4,
            "collaboration": 27,
            "confidence": 22
          },
          "grant": [
            "scope",
            "owners"
          ],
          "drop": []
        },
        {
          "text": "再請主管確認每一項例行工作。",
          "next": "promise",
          "minutes": 100,
          "feedback": "原有任務的安排仍未確定。",
          "effects": {
            "anger": 23,
            "pressure": 22,
            "collaboration": -20,
            "confidence": -15
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "promise": {
      "title": "承諾先到了，設備還沒到",
      "scene": "品質問你承諾的時段是否已正式確認，生管指出原時段仍被占用。各窗口開始依不同時程安排工作。",
      "choices": [
        {
          "text": "更正未確認的承諾，統一時程與責任，平行查證資源。",
          "next": "parallel",
          "minutes": 95,
          "feedback": "恢復可核實的共同安排。",
          "effects": {
            "anger": 4,
            "pressure": -4,
            "collaboration": 30,
            "confidence": 24
          },
          "grant": [
            "scope",
            "owners"
          ],
          "drop": []
        },
        {
          "text": "確認可行時段後再統一更新準備計畫。",
          "next": "serial",
          "minutes": 120,
          "feedback": "重新建立共同安排。",
          "effects": {
            "anger": 4,
            "pressure": -3,
            "collaboration": 26,
            "confidence": 22
          },
          "grant": [
            "scope",
            "owners"
          ],
          "drop": []
        },
        {
          "text": "維持原承諾，讓各窗口自行想辦法。",
          "next": "scopeWait",
          "minutes": 100,
          "feedback": "承諾與實際資源仍有落差。",
          "effects": {
            "anger": 24,
            "pressure": 24,
            "collaboration": -28,
            "confidence": -18
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "parallel": {
      "title": "工作可以同時往前走",
      "scene": "工程正在完成治具點檢、正式製程文件及物料核對；品質準備檢驗計畫；生管與製造查證設備空檔、人力與交付影響。",
      "choices": [
        {
          "text": "取得各窗口準備結果與兩方案的實際資源資料，核對版本。",
          "next": "options",
          "minutes": 260,
          "feedback": "獨立準備完成，取得可比較的資源方案。",
          "effects": {
            "anger": 0,
            "pressure": -14,
            "collaboration": 25,
            "confidence": 48
          },
          "grant": [
            "prep",
            "facts"
          ],
          "drop": []
        },
        {
          "text": "先取得設備、人力與交付資料，再完成工程品質準備。",
          "next": "optionsAlt",
          "minutes": 320,
          "feedback": "準備及資源查證完成，時間較長。",
          "effects": {
            "anger": 2,
            "pressure": -8,
            "collaboration": 21,
            "confidence": 45
          },
          "grant": [
            "prep",
            "facts"
          ],
          "drop": []
        },
        {
          "text": "只追設備時段，其他準備等排程決定。",
          "next": "prepGap",
          "minutes": 150,
          "feedback": "設備資料有進展，但工程品質仍有缺口。",
          "effects": {
            "anger": 10,
            "pressure": 15,
            "collaboration": -12,
            "confidence": -18
          },
          "grant": [],
          "drop": []
        },
        {
          "text": "先完成自己的進度表，請各窗口回報是否完成。",
          "next": "dataGap",
          "minutes": 140,
          "feedback": "進度表沒有可驗證的準備結果。",
          "effects": {
            "anger": 12,
            "pressure": 14,
            "collaboration": -14,
            "confidence": -20
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "serial": {
      "title": "不是所有工作都要排隊",
      "scene": "設備窗口還在查空檔，工程與品質已可獨立準備。若逐項等待，可能錯過原本可用的資源。",
      "choices": [
        {
          "text": "重新並行安排，取得完整準備成果與資源資料。",
          "next": "options",
          "minutes": 250,
          "feedback": "查證與準備同步完成。",
          "effects": {
            "anger": 1,
            "pressure": -12,
            "collaboration": 25,
            "confidence": 48
          },
          "grant": [
            "prep",
            "facts"
          ],
          "drop": []
        },
        {
          "text": "保留順序但確認所有準備及資源證據。",
          "next": "optionsAlt",
          "minutes": 340,
          "feedback": "全部成果取得，時間成本較高。",
          "effects": {
            "anger": 3,
            "pressure": -6,
            "collaboration": 20,
            "confidence": 45
          },
          "grant": [
            "prep",
            "facts"
          ],
          "drop": []
        },
        {
          "text": "先等設備確定，再通知工程及品質。",
          "next": "prepGap",
          "minutes": 180,
          "feedback": "可提前完成的工作再次停滯。",
          "effects": {
            "anger": 16,
            "pressure": 18,
            "collaboration": -16,
            "confidence": -12
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "prepGap": {
      "title": "設備有消息，治具還沒確認",
      "scene": "生管已提供替代時段資訊，但品質檢驗計畫及工程治具紀錄未完成。準備進度不能只看設備排程。",
      "choices": [
        {
          "text": "立即協調工程品質補齊準備，核對兩方案資源及影響。",
          "next": "options",
          "minutes": 220,
          "feedback": "準備缺口及資源資料全部核實。",
          "effects": {
            "anger": 3,
            "pressure": -7,
            "collaboration": 20,
            "confidence": 43
          },
          "grant": [
            "prep",
            "facts"
          ],
          "drop": []
        },
        {
          "text": "安排各窗口分工補證，再統一核對。",
          "next": "optionsAlt",
          "minutes": 260,
          "feedback": "完整成果取得。",
          "effects": {
            "anger": 3,
            "pressure": -5,
            "collaboration": 18,
            "confidence": 43
          },
          "grant": [
            "prep",
            "facts"
          ],
          "drop": []
        },
        {
          "text": "請工程品質先回覆已準備，細節稍後確認。",
          "next": "dataGap",
          "minutes": 90,
          "feedback": "口頭回覆不能代替準備證據。",
          "effects": {
            "anger": 22,
            "pressure": 19,
            "collaboration": -20,
            "confidence": -25
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "dataGap": {
      "title": "綠色進度格不會自己裝上治具",
      "scene": "各窗口回覆有進度，但工程文件版本、品質準備及設備使用條件仍未確認。進度表看起來很整齊，試產現場還不能開始。",
      "choices": [
        {
          "text": "向各窗口核實實際成果及設備方案，整合完整證據。",
          "next": "optionsAlt",
          "minutes": 260,
          "feedback": "實際準備及資源證據取得。",
          "effects": {
            "anger": 3,
            "pressure": -6,
            "collaboration": 19,
            "confidence": 43
          },
          "grant": [
            "prep",
            "facts"
          ],
          "drop": []
        },
        {
          "text": "並行補查缺口與資源影響。",
          "next": "options",
          "minutes": 230,
          "feedback": "完整證據取得。",
          "effects": {
            "anger": 3,
            "pressure": -7,
            "collaboration": 20,
            "confidence": 43
          },
          "grant": [
            "prep",
            "facts"
          ],
          "drop": []
        },
        {
          "text": "先將進度標記完成，等待各窗口自行補齊。",
          "next": "prepGap",
          "minutes": 100,
          "feedback": "進度標記與現場事實不一致。",
          "effects": {
            "anger": 24,
            "pressure": 21,
            "collaboration": -22,
            "confidence": -28
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "options": {
      "title": "現在才有真正的決策點",
      "scene": "生管核實：原生產任務不能移動。方案一是星期四13點使用原設備，不影響既有交付，品質及工程可配合；方案二是星期四9點使用另一台已核准設備，但需額外兩名支援人員，正式代理人有核准權。兩方案均可在星期四9點前完成準備，但需確認實際試產時段與相關窗口。",
      "choices": [
        {
          "text": "與生管及各窗口確認下午空檔；不增加資源、不改原生產承諾，正式確認時段。",
          "next": "slot",
          "minutes": 80,
          "feedback": "在既有權限內取得可行設備時段。",
          "effects": {
            "anger": 1,
            "pressure": -10,
            "collaboration": 22,
            "confidence": 14
          },
          "grant": [
            "decision"
          ],
          "drop": []
        },
        {
          "text": "帶著兩方案、額外人力需求及影響，請正式代理人核准上午試產支援。",
          "next": "approval",
          "minutes": 75,
          "feedback": "將具體資源決策交給有權限的人。",
          "effects": {
            "anger": 1,
            "pressure": 3,
            "collaboration": 0,
            "confidence": 0
          },
          "grant": [],
          "drop": []
        },
        {
          "text": "直接要求占用原設備的上午時段，維持原定計畫。",
          "next": "lateConflict",
          "minutes": 80,
          "feedback": "既有承諾仍不能被單方面調整。",
          "effects": {
            "anger": 22,
            "pressure": 22,
            "collaboration": -26,
            "confidence": -15
          },
          "grant": [],
          "drop": []
        },
        {
          "text": "把兩方案轉寄給主管，其他安排全部等他回覆。",
          "next": "lateWait",
          "minutes": 120,
          "feedback": "已有可行方案，但決策及交接停滯。",
          "effects": {
            "anger": 16,
            "pressure": 19,
            "collaboration": -20,
            "confidence": -12
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "optionsAlt": {
      "title": "資料已經齊了，不必再猜",
      "scene": "生管核實：原生產任務不能移動。方案一是星期四13點使用原設備，不影響既有交付，品質及工程可配合；方案二是星期四9點使用另一台已核准設備，但需額外兩名支援人員，正式代理人有核准權。兩方案均可在星期四9點前完成準備，但需確認實際試產時段與相關窗口。",
      "choices": [
        {
          "text": "與各窗口確認原設備下午空檔並取得正式排程。",
          "next": "slot",
          "minutes": 85,
          "feedback": "取得權限內的可行排程。",
          "effects": {
            "anger": 1,
            "pressure": -9,
            "collaboration": 21,
            "confidence": 14
          },
          "grant": [
            "decision"
          ],
          "drop": []
        },
        {
          "text": "將上午方案的額外人力與交付影響提交正式代理人決策。",
          "next": "approval",
          "minutes": 80,
          "feedback": "取得必要決策的流程開始。",
          "effects": {
            "anger": 1,
            "pressure": 3,
            "collaboration": 0,
            "confidence": 0
          },
          "grant": [],
          "drop": []
        },
        {
          "text": "自行宣布使用另一台設備並調派額外人員。",
          "next": "lateConflict",
          "minutes": 80,
          "feedback": "額外支援資源未經授權。",
          "effects": {
            "anger": 21,
            "pressure": 20,
            "collaboration": -25,
            "confidence": -15
          },
          "grant": [],
          "drop": []
        },
        {
          "text": "等待主管回來再確認任何安排。",
          "next": "lateWait",
          "minutes": 130,
          "feedback": "可推進的決策又被延後。",
          "effects": {
            "anger": 17,
            "pressure": 20,
            "collaboration": -20,
            "confidence": -12
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "approval": {
      "title": "需要決定的只有額外支援",
      "scene": "正式代理人確認上午方案需兩名額外支援人員，不影響既有生產承諾；他要求確認實際人力可用及責任，工程與品質的其他準備不必停止。",
      "choices": [
        {
          "text": "核實人力、交付影響與授權紀錄，取得代理人正式核准並確認時段。",
          "next": "approvedSlot",
          "minutes": 90,
          "feedback": "上午方案取得正式授權與資源確認。",
          "effects": {
            "anger": 0,
            "pressure": -12,
            "collaboration": 24,
            "confidence": 16
          },
          "grant": [
            "decision"
          ],
          "drop": []
        },
        {
          "text": "若額外人力不合適，改採各窗口確認的下午空檔。",
          "next": "slot",
          "minutes": 65,
          "feedback": "權限內的替代方案正式確認。",
          "effects": {
            "anger": 1,
            "pressure": -9,
            "collaboration": 20,
            "confidence": 14
          },
          "grant": [
            "decision"
          ],
          "drop": []
        },
        {
          "text": "把代理人口頭有意願當成正式核准，直接調派。",
          "next": "lateConflict",
          "minutes": 60,
          "feedback": "意願不等於正式資源核准。",
          "effects": {
            "anger": 22,
            "pressure": 20,
            "collaboration": -24,
            "confidence": -18
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "lateConflict": {
      "title": "兩個專案不能用同一份承諾",
      "scene": "生管與資源窗口要求你撤回未經核准的安排。兩個可行方案仍可使用，但必須依各自的權限取得確認。",
      "choices": [
        {
          "text": "撤回未授權安排，與各窗口正式確認下午空檔。",
          "next": "slot",
          "minutes": 85,
          "feedback": "恢復相容的正式排程。",
          "effects": {
            "anger": 4,
            "pressure": -5,
            "collaboration": 18,
            "confidence": 12
          },
          "grant": [
            "decision"
          ],
          "drop": []
        },
        {
          "text": "帶具體影響及人力需求請代理人核准上午方案。",
          "next": "approval",
          "minutes": 80,
          "feedback": "回到正式授權程序。",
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
          "text": "繼續請製造與資源窗口自行解決衝突。",
          "next": "lateWait",
          "minutes": 110,
          "feedback": "合作與時程進一步受損。",
          "effects": {
            "anger": 25,
            "pressure": 24,
            "collaboration": -28,
            "confidence": -15
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "lateWait": {
      "title": "主管還在開會，方案已經在桌上",
      "scene": "原設備下午有空檔，上午替代設備需額外人力授權。品質正在等正式時段。你可以依可行方案推進，不必讓所有事情等同一個人。",
      "choices": [
        {
          "text": "確認下午時段及各窗口配合，完成權限內安排。",
          "next": "slot",
          "minutes": 80,
          "feedback": "下午方案正式確認。",
          "effects": {
            "anger": 3,
            "pressure": -6,
            "collaboration": 19,
            "confidence": 12
          },
          "grant": [
            "decision"
          ],
          "drop": []
        },
        {
          "text": "請正式代理人針對額外人力作具體決策。",
          "next": "approval",
          "minutes": 75,
          "feedback": "必要授權流程開始。",
          "effects": {
            "anger": 3,
            "pressure": 4,
            "collaboration": 0,
            "confidence": 0
          },
          "grant": [],
          "drop": []
        },
        {
          "text": "再發 Teams 訊息請主管決定所有事項。",
          "next": "lateConflict",
          "minutes": 130,
          "feedback": "決策延誤，窗口開始撤回預留資源。",
          "effects": {
            "anger": 24,
            "pressure": 25,
            "collaboration": -24,
            "confidence": -15
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "slot": {
      "title": "排程確認，不等於試產準備完成",
      "scene": "星期四13點使用原設備，既有生產承諾不變，工程與品質已確認配合。 現在要確認正式文件、治具物料、設備及人力、品質檢驗安排和必要交接。試產本身尚未開始。",
      "choices": [
        {
          "text": "依正式時段完成各項準備覆核，確認同版文件與人力、設備及品質安排。",
          "next": "readyslot",
          "minutes": 160,
          "feedback": "試產準備完整覆核。",
          "effects": {
            "anger": 0,
            "pressure": -13,
            "collaboration": 18,
            "confidence": 38
          },
          "grant": [
            "verify"
          ],
          "drop": []
        },
        {
          "text": "請各窗口分工覆核，再由你核對完整準備結果。",
          "next": "readyAltslot",
          "minutes": 190,
          "feedback": "各項準備成果完整驗證。",
          "effects": {
            "anger": 1,
            "pressure": -10,
            "collaboration": 20,
            "confidence": 36
          },
          "grant": [
            "verify"
          ],
          "drop": []
        },
        {
          "text": "以排程已確認為由，直接回報準備完成。",
          "next": "verifyGapslot",
          "minutes": 70,
          "feedback": "排程只是前置條件，準備證據仍須確認。",
          "effects": {
            "anger": 16,
            "pressure": 13,
            "collaboration": -12,
            "confidence": -24
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "verifyGapslot": {
      "title": "有時段，不代表有準備",
      "scene": "星期四13點使用原設備，既有生產承諾不變，工程與品質已確認配合。 主管問治具與正式文件是否已確認，品質也需要對應時段的檢驗安排。",
      "choices": [
        {
          "text": "補做全部準備覆核，核對各方版本及資源。",
          "next": "readyslot",
          "minutes": 140,
          "feedback": "準備證據完整。",
          "effects": {
            "anger": 3,
            "pressure": -7,
            "collaboration": 17,
            "confidence": 36
          },
          "grant": [
            "verify"
          ],
          "drop": []
        },
        {
          "text": "分工覆核後統一確認實際準備狀態。",
          "next": "readyAltslot",
          "minutes": 170,
          "feedback": "完整覆核取得。",
          "effects": {
            "anger": 3,
            "pressure": -6,
            "collaboration": 18,
            "confidence": 35
          },
          "grant": [
            "verify"
          ],
          "drop": []
        },
        {
          "text": "要求各窗口先簽名，實際準備之後再確認。",
          "next": "slot",
          "minutes": 90,
          "feedback": "簽名不能代替準備驗證。",
          "effects": {
            "anger": 24,
            "pressure": 22,
            "collaboration": -22,
            "confidence": -26
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "readyslot": {
      "title": "可以交付了",
      "scene": "星期四13點使用原設備，既有生產承諾不變，工程與品質已確認配合。 工程、製造、品質的準備項目已覆核，沒有未處理的必要缺口。現在要確認正式安排與接收責任。",
      "choices": [
        {
          "text": "直接向主管及各窗口交付確認結果、正式時段與剩餘注意事項。",
          "next": "done",
          "minutes": 50,
          "feedback": "星期四9點前完成準備及正式交接。",
          "effects": {
            "anger": 0,
            "pressure": -10,
            "collaboration": 18,
            "confidence": 20
          },
          "grant": [
            "deliver"
          ],
          "drop": []
        },
        {
          "text": "召開短會確認各窗口收到相同安排，向主管交付結論。",
          "next": "done",
          "minutes": 75,
          "feedback": "共同交接完成。",
          "effects": {
            "anger": 1,
            "pressure": -8,
            "collaboration": 21,
            "confidence": 20
          },
          "grant": [
            "deliver"
          ],
          "drop": []
        },
        {
          "text": "只回報已準備完成，請各窗口自行查看時程。",
          "next": "handoffslot",
          "minutes": 60,
          "feedback": "交接責任與正式版本仍未確認。",
          "effects": {
            "anger": 13,
            "pressure": 12,
            "collaboration": -22,
            "confidence": -12
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "readyAltslot": {
      "title": "可以交付了",
      "scene": "星期四13點使用原設備，既有生產承諾不變，工程與品質已確認配合。 工程、製造、品質的準備項目已覆核，沒有未處理的必要缺口。現在要確認正式安排與接收責任。",
      "choices": [
        {
          "text": "直接向主管及各窗口交付確認結果、正式時段與剩餘注意事項。",
          "next": "done",
          "minutes": 50,
          "feedback": "星期四9點前完成準備及正式交接。",
          "effects": {
            "anger": 0,
            "pressure": -10,
            "collaboration": 18,
            "confidence": 20
          },
          "grant": [
            "deliver"
          ],
          "drop": []
        },
        {
          "text": "召開短會確認各窗口收到相同安排，向主管交付結論。",
          "next": "done",
          "minutes": 75,
          "feedback": "共同交接完成。",
          "effects": {
            "anger": 1,
            "pressure": -8,
            "collaboration": 21,
            "confidence": 20
          },
          "grant": [
            "deliver"
          ],
          "drop": []
        },
        {
          "text": "只回報已準備完成，請各窗口自行查看時程。",
          "next": "handoffslot",
          "minutes": 60,
          "feedback": "交接責任與正式版本仍未確認。",
          "effects": {
            "anger": 13,
            "pressure": 12,
            "collaboration": -22,
            "confidence": -12
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "handoffslot": {
      "title": "大家知道了，但知道的是哪個版本？",
      "scene": "星期四13點使用原設備，既有生產承諾不變，工程與品質已確認配合。 品質問最終時段，工程問正式文件版本。成果已經準備好，但各窗口尚未收到一致結論。",
      "choices": [
        {
          "text": "整合正式時段、準備紀錄及各方責任，確認接收。",
          "next": "done",
          "minutes": 65,
          "feedback": "完成正式交付。",
          "effects": {
            "anger": 3,
            "pressure": -6,
            "collaboration": 17,
            "confidence": 18
          },
          "grant": [
            "deliver"
          ],
          "drop": []
        },
        {
          "text": "直接短會核對正式安排與接收，再向主管交付。",
          "next": "done",
          "minutes": 85,
          "feedback": "各方收到同一結論。",
          "effects": {
            "anger": 3,
            "pressure": -5,
            "collaboration": 19,
            "confidence": 18
          },
          "grant": [
            "deliver"
          ],
          "drop": []
        },
        {
          "text": "再寄一次原本的進度表，等待大家自行確認。",
          "next": "readyslot",
          "minutes": 110,
          "feedback": "正式交接仍未完成。",
          "effects": {
            "anger": 22,
            "pressure": 20,
            "collaboration": -24,
            "confidence": -15
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "approvedSlot": {
      "title": "排程確認，不等於試產準備完成",
      "scene": "星期四9點使用另一台已核准設備，額外兩名支援人員已取得正式代理核准，各窗口已確認配合。 現在要確認正式文件、治具物料、設備及人力、品質檢驗安排和必要交接。試產本身尚未開始。",
      "choices": [
        {
          "text": "依正式時段完成各項準備覆核，確認同版文件與人力、設備及品質安排。",
          "next": "readyapprovedSlot",
          "minutes": 160,
          "feedback": "試產準備完整覆核。",
          "effects": {
            "anger": 0,
            "pressure": -13,
            "collaboration": 18,
            "confidence": 38
          },
          "grant": [
            "verify"
          ],
          "drop": []
        },
        {
          "text": "請各窗口分工覆核，再由你核對完整準備結果。",
          "next": "readyAltapprovedSlot",
          "minutes": 190,
          "feedback": "各項準備成果完整驗證。",
          "effects": {
            "anger": 1,
            "pressure": -10,
            "collaboration": 20,
            "confidence": 36
          },
          "grant": [
            "verify"
          ],
          "drop": []
        },
        {
          "text": "以排程已確認為由，直接回報準備完成。",
          "next": "verifyGapapprovedSlot",
          "minutes": 70,
          "feedback": "排程只是前置條件，準備證據仍須確認。",
          "effects": {
            "anger": 16,
            "pressure": 13,
            "collaboration": -12,
            "confidence": -24
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "verifyGapapprovedSlot": {
      "title": "有時段，不代表有準備",
      "scene": "星期四9點使用另一台已核准設備，額外兩名支援人員已取得正式代理核准，各窗口已確認配合。 主管問治具與正式文件是否已確認，品質也需要對應時段的檢驗安排。",
      "choices": [
        {
          "text": "補做全部準備覆核，核對各方版本及資源。",
          "next": "readyapprovedSlot",
          "minutes": 140,
          "feedback": "準備證據完整。",
          "effects": {
            "anger": 3,
            "pressure": -7,
            "collaboration": 17,
            "confidence": 36
          },
          "grant": [
            "verify"
          ],
          "drop": []
        },
        {
          "text": "分工覆核後統一確認實際準備狀態。",
          "next": "readyAltapprovedSlot",
          "minutes": 170,
          "feedback": "完整覆核取得。",
          "effects": {
            "anger": 3,
            "pressure": -6,
            "collaboration": 18,
            "confidence": 35
          },
          "grant": [
            "verify"
          ],
          "drop": []
        },
        {
          "text": "要求各窗口先簽名，實際準備之後再確認。",
          "next": "approvedSlot",
          "minutes": 90,
          "feedback": "簽名不能代替準備驗證。",
          "effects": {
            "anger": 24,
            "pressure": 22,
            "collaboration": -22,
            "confidence": -26
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "readyapprovedSlot": {
      "title": "可以交付了",
      "scene": "星期四9點使用另一台已核准設備，額外兩名支援人員已取得正式代理核准，各窗口已確認配合。 工程、製造、品質的準備項目已覆核，沒有未處理的必要缺口。現在要確認正式安排與接收責任。",
      "choices": [
        {
          "text": "直接向主管及各窗口交付確認結果、正式時段與剩餘注意事項。",
          "next": "done",
          "minutes": 50,
          "feedback": "星期四9點前完成準備及正式交接。",
          "effects": {
            "anger": 0,
            "pressure": -10,
            "collaboration": 18,
            "confidence": 20
          },
          "grant": [
            "deliver"
          ],
          "drop": []
        },
        {
          "text": "召開短會確認各窗口收到相同安排，向主管交付結論。",
          "next": "done",
          "minutes": 75,
          "feedback": "共同交接完成。",
          "effects": {
            "anger": 1,
            "pressure": -8,
            "collaboration": 21,
            "confidence": 20
          },
          "grant": [
            "deliver"
          ],
          "drop": []
        },
        {
          "text": "只回報已準備完成，請各窗口自行查看時程。",
          "next": "handoffapprovedSlot",
          "minutes": 60,
          "feedback": "交接責任與正式版本仍未確認。",
          "effects": {
            "anger": 13,
            "pressure": 12,
            "collaboration": -22,
            "confidence": -12
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "readyAltapprovedSlot": {
      "title": "可以交付了",
      "scene": "星期四9點使用另一台已核准設備，額外兩名支援人員已取得正式代理核准，各窗口已確認配合。 工程、製造、品質的準備項目已覆核，沒有未處理的必要缺口。現在要確認正式安排與接收責任。",
      "choices": [
        {
          "text": "直接向主管及各窗口交付確認結果、正式時段與剩餘注意事項。",
          "next": "done",
          "minutes": 50,
          "feedback": "星期四9點前完成準備及正式交接。",
          "effects": {
            "anger": 0,
            "pressure": -10,
            "collaboration": 18,
            "confidence": 20
          },
          "grant": [
            "deliver"
          ],
          "drop": []
        },
        {
          "text": "召開短會確認各窗口收到相同安排，向主管交付結論。",
          "next": "done",
          "minutes": 75,
          "feedback": "共同交接完成。",
          "effects": {
            "anger": 1,
            "pressure": -8,
            "collaboration": 21,
            "confidence": 20
          },
          "grant": [
            "deliver"
          ],
          "drop": []
        },
        {
          "text": "只回報已準備完成，請各窗口自行查看時程。",
          "next": "handoffapprovedSlot",
          "minutes": 60,
          "feedback": "交接責任與正式版本仍未確認。",
          "effects": {
            "anger": 13,
            "pressure": 12,
            "collaboration": -22,
            "confidence": -12
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "handoffapprovedSlot": {
      "title": "大家知道了，但知道的是哪個版本？",
      "scene": "星期四9點使用另一台已核准設備，額外兩名支援人員已取得正式代理核准，各窗口已確認配合。 品質問最終時段，工程問正式文件版本。成果已經準備好，但各窗口尚未收到一致結論。",
      "choices": [
        {
          "text": "整合正式時段、準備紀錄及各方責任，確認接收。",
          "next": "done",
          "minutes": 65,
          "feedback": "完成正式交付。",
          "effects": {
            "anger": 3,
            "pressure": -6,
            "collaboration": 17,
            "confidence": 18
          },
          "grant": [
            "deliver"
          ],
          "drop": []
        },
        {
          "text": "直接短會核對正式安排與接收，再向主管交付。",
          "next": "done",
          "minutes": 85,
          "feedback": "各方收到同一結論。",
          "effects": {
            "anger": 3,
            "pressure": -5,
            "collaboration": 19,
            "confidence": 18
          },
          "grant": [
            "deliver"
          ],
          "drop": []
        },
        {
          "text": "再寄一次原本的進度表，等待大家自行確認。",
          "next": "readyapprovedSlot",
          "minutes": 110,
          "feedback": "正式交接仍未完成。",
          "effects": {
            "anger": 22,
            "pressure": 20,
            "collaboration": -24,
            "confidence": -15
          },
          "grant": [],
          "drop": []
        }
      ]
    }
  },
  "endingText": "新產品試產準備已在星期四上午9點前完成，設備時段、資源、正式文件、治具物料及品質安排均已核實，相關窗口收到同一正式結論。試產依已確認時段執行。主管不在，工作仍然可以往前走；真正需要授權的事項也沒有被跳過。",
  "note": "虛構教學情境，時間、資源及代理權限為遊戲設定，非實際公司流程。星期四9點是準備期限，不是固定試產開始時刻；下午方案不違反原交辦的星期四試產。",
  "validation": {
    "method": "bounded breadth-first exploration using equivalent V1.3 engine transitions; not exhaustive if capped",
    "testedStates": 120000,
    "exhaustive": false,
    "reachedNodes": 29,
    "totalNodes": 29,
    "outcomes": {
      "win": 8728,
      "conditional": 9640
    },
    "qualifiedOpeningAndScheduleCombinations": [
      "A:AM",
      "A:PM",
      "B:AM",
      "B:PM",
      "C:AM",
      "C:PM",
      "D:AM",
      "D:PM"
    ],
    "extremeStrategy": {
      "result": "pressure",
      "steps": 14
    }
  }
};
