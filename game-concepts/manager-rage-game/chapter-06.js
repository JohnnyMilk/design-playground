window.CHAPTER06 = {
  "id": "CH06",
  "num": "06",
  "title": "討論了半天，沒有結論",
  "version": "1.4.1",
  "status": "IMPLEMENTED",
  "initialAnger": 30,
  "initialMetrics": {
    "anger": 30,
    "pressure": 40,
    "collaboration": 48,
    "confidence": 40
  },
  "deadline": 6240,
  "timeLabel": "星期一09:00至星期五17:00（虛構情境）",
  "openingTitle": "量產導入例行會議",
  "opening": "公司正在進行新產品量產導入，產品本身已完成開發，但新包裝設計遲遲無法定案。例行會議上，行銷表示客戶對外觀仍有意見，製造表示現有設備可能無法使用，採購認為包裝成本偏高，品質對運輸過程中的皺褶、摔落及受潮仍有疑慮。各部門都提出了問題，而且每個問題似乎都有道理。同樣的議題已經連續討論三週，每次會議都有新的意見，卻始終沒有明確結論。主管翻開前三次的會議紀錄，問：「這些問題上星期不是就提過了嗎？所以現在到底卡在哪裡？我們需要決定什麼？」",
  "playerGoal": "星期五前，完成新產品包裝設計定案。",
  "mission": "由各部門提出的問題辨識必要條件、待驗證事實、偏好及可取捨項目，形成可回答的決策點；安排必要查證與試作、比較方案，於權限內形成具體包裝定案或取得必要授權，記錄結論、責任及交付，避免把開會或列問題視為成果。",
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
    "MGR-017",
    "GAME-001",
    "GAME-002",
    "GAME-003",
    "GAME-004"
  ],
  "evidence": {
    "criteria": "共同決策條件",
    "owners": "查證責任與期限",
    "facts": "可比較的查證資料",
    "decision": "明確設計方向及取捨",
    "validated": "改良版完整驗證",
    "deliver": "正式定案與交接"
  },
  "required": [
    "criteria",
    "owners",
    "facts",
    "decision",
    "validated",
    "deliver"
  ],
  "stages": {
    "start": {
      "title": "第四次會議，還要開嗎？",
      "scene": "行銷與業務仍在確認客戶對外觀的意見；製造問工時及現有機器，採購問價格，品質擔心皺褶、摔落與受潮，物流擔心堆疊。工程等著確認結構修改範圍。量產計畫還等包裝定案，會議紀錄倒是已經很厚。",
      "choices": [
        {
          "text": "再請各單位完整說明疑慮，逐項討論，直到大家取得共識。",
          "next": "meeting",
          "minutes": 120,
          "feedback": "第四次會議多了幾個問題，沒有形成決策。",
          "effects": {
            "anger": 7,
            "pressure": 12,
            "collaboration": -8,
            "confidence": -3
          },
          "grant": [],
          "drop": []
        },
        {
          "text": "將各單位問題分類，區分必須滿足的條件、待查證的事實及需要取捨的選項。",
          "next": "criteria",
          "minutes": 60,
          "feedback": "不同意見被轉成可處理的議題。",
          "effects": {
            "anger": 1,
            "pressure": 0,
            "collaboration": 0,
            "confidence": 0
          },
          "grant": [],
          "drop": []
        },
        {
          "text": "整理現有包裝及各單位意見，請主管決定修改方向。",
          "next": "boss",
          "minutes": 80,
          "feedback": "主管問哪些問題需要他決定。",
          "effects": {
            "anger": 7,
            "pressure": 8,
            "collaboration": -8,
            "confidence": -8
          },
          "grant": [],
          "drop": []
        },
        {
          "text": "先針對現有包裝安排試作，請各單位依實際樣品提出問題。",
          "next": "sample",
          "minutes": 180,
          "feedback": "拿到初步樣品，但各方使用不同標準評價。",
          "effects": {
            "anger": 3,
            "pressure": 10,
            "collaboration": 0,
            "confidence": 0
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "meeting": {
      "title": "會議紀錄又長了三頁",
      "scene": "行銷希望保留現有視覺，製造希望簡化結構，採購建議替換材料。每個提案又牽出新的問題。會議室的時鐘比決策進度走得快。",
      "choices": [
        {
          "text": "把各方問題整理成必要條件、待查證事項與可取捨偏好。",
          "next": "criteria",
          "minutes": 65,
          "feedback": "會議終於有了明確議題。",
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
          "text": "先投票決定大家最支持的修改方向。",
          "next": "vote",
          "minutes": 45,
          "feedback": "投票有結果，但製造及品質疑慮未解。",
          "effects": {
            "anger": 13,
            "pressure": 12,
            "collaboration": -22,
            "confidence": -15
          },
          "grant": [],
          "drop": []
        },
        {
          "text": "請各單位再回去收集意見，下次會議討論。",
          "next": "moremeeting",
          "minutes": 160,
          "feedback": "討論延後，沒有指定要取得哪些事實。",
          "effects": {
            "anger": 18,
            "pressure": 20,
            "collaboration": -15,
            "confidence": -8
          },
          "grant": [],
          "drop": []
        },
        {
          "text": "用初步樣品讓各方具體指出疑慮。",
          "next": "sample",
          "minutes": 150,
          "feedback": "樣品使討論更具體，但仍缺共同標準。",
          "effects": {
            "anger": 3,
            "pressure": 8,
            "collaboration": 0,
            "confidence": 0
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "boss": {
      "title": "主管不是包裝評審",
      "scene": "主管看著目前的包裝圖及各單位意見：「客戶能接受嗎？工廠做得出來嗎？運輸呢？這些要我猜嗎？」他同意處理超出預算或資源權限的決策，但不替各單位判定專業事實。",
      "choices": [
        {
          "text": "先請各單位界定必要條件及查證責任，再整理需要授權的取捨。",
          "next": "criteria",
          "minutes": 70,
          "feedback": "你把主管的問題轉成可回答的議題。",
          "effects": {
            "anger": 3,
            "pressure": 2,
            "collaboration": 0,
            "confidence": 0
          },
          "grant": [],
          "drop": []
        },
        {
          "text": "請主管先指定外觀，其餘問題之後解決。",
          "next": "vote",
          "minutes": 60,
          "feedback": "有了偏好，卻沒有可行性結論。",
          "effects": {
            "anger": 18,
            "pressure": 15,
            "collaboration": -18,
            "confidence": -18
          },
          "grant": [],
          "drop": []
        },
        {
          "text": "把現有包裝、初步試作樣品及設備資料拿來共同檢視。",
          "next": "sample",
          "minutes": 160,
          "feedback": "樣品可用來確認未知事項。",
          "effects": {
            "anger": 4,
            "pressure": 9,
            "collaboration": 0,
            "confidence": 0
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "sample": {
      "title": "樣品不是正式設計",
      "scene": "現有包裝樣品的外觀仍有意見，工程試作了簡化結構與不同材料的小樣。製造問機器是否相容，品質問受潮後會怎樣。沒有測試，大家只能輪流說「我覺得」。",
      "choices": [
        {
          "text": "把樣品疑慮轉成可測量的問題，再共同確認驗收條件。",
          "next": "criteria",
          "minutes": 75,
          "feedback": "打樣成果被保留，討論轉成具體議題。",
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
          "text": "以手工組裝成功認定量產沒問題。",
          "next": "factorygap",
          "minutes": 100,
          "feedback": "現有機器試裝時卡住，手工可行不代表設備相容。",
          "effects": {
            "anger": 20,
            "pressure": 20,
            "collaboration": -12,
            "confidence": -25
          },
          "grant": [],
          "drop": []
        },
        {
          "text": "讓業務先選客戶可能喜歡的外觀。",
          "next": "vote",
          "minutes": 60,
          "feedback": "外觀偏好尚不能決定整體方案。",
          "effects": {
            "anger": 12,
            "pressure": 10,
            "collaboration": -15,
            "confidence": -12
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "vote": {
      "title": "票數贏了，盒子還沒過關",
      "scene": "初步修改方向投票有了第一名。品質窗口拿起盒子：「我們是要讓票數保護產品嗎？」製造也未確認工時及設備。",
      "choices": [
        {
          "text": "保留偏好結果，但先建立必要條件與待查證問題。",
          "next": "criteria",
          "minutes": 70,
          "feedback": "外觀意見成為可比較資料，不再代替驗證。",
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
          "text": "要求少數反對單位配合多數決。",
          "next": "moremeeting",
          "minutes": 100,
          "feedback": "各方開始保護自己的責任，必要限制仍未解除。",
          "effects": {
            "anger": 24,
            "pressure": 18,
            "collaboration": -30,
            "confidence": -20
          },
          "grant": [],
          "drop": []
        },
        {
          "text": "改用實物打樣及試裝收集資訊。",
          "next": "sample",
          "minutes": 150,
          "feedback": "各方可依實物提出具體問題。",
          "effects": {
            "anger": 5,
            "pressure": 8,
            "collaboration": 0,
            "confidence": 0
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "moremeeting": {
      "title": "第五次會議的邀請已寄出",
      "scene": "Teams 上新增了幾項修改建議，採購再問一次目標價格。每個人都很忙，沒有人知道這場會議需要決定哪一件事。",
      "choices": [
        {
          "text": "取消無明確議題的會議，逐項整理決策問題與查證窗口。",
          "next": "criteria",
          "minutes": 75,
          "feedback": "會議回到有效議題。",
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
          "text": "先拿現有方案做初步樣品，整理限制。",
          "next": "sample",
          "minutes": 180,
          "feedback": "樣品提供了可討論的實物。",
          "effects": {
            "anger": 5,
            "pressure": 10,
            "collaboration": 0,
            "confidence": 0
          },
          "grant": [],
          "drop": []
        },
        {
          "text": "繼續增加參與者，等所有人都有共識。",
          "next": "meeting",
          "minutes": 150,
          "feedback": "問題仍在累積，沒有下一步。",
          "effects": {
            "anger": 23,
            "pressure": 24,
            "collaboration": -25,
            "confidence": -12
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "factorygap": {
      "title": "機器不認識你的設計圖",
      "scene": "手工樣品能裝起來，但現有封盒機無法穩定處理這個結構。工程提醒，修改機器需要正式評估。還沒有共同的成本、運輸與客戶條件。",
      "choices": [
        {
          "text": "停止未核准試裝，保留問題紀錄，先確認各方限制及查證責任。",
          "next": "criteria",
          "minutes": 70,
          "feedback": "設備問題成為明確待驗證事項。",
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
          "text": "先改用人工包裝，之後再計算成本。",
          "next": "sample",
          "minutes": 140,
          "feedback": "人工方案可能可行，但工時及成本尚未確認。",
          "effects": {
            "anger": 15,
            "pressure": 20,
            "collaboration": -12,
            "confidence": -10
          },
          "grant": [],
          "drop": []
        },
        {
          "text": "請製造自行想辦法配合設計。",
          "next": "moremeeting",
          "minutes": 90,
          "feedback": "製造拒絕在未評估條件下承諾。",
          "effects": {
            "anger": 24,
            "pressure": 19,
            "collaboration": -30,
            "confidence": -15
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "criteria": {
      "title": "到底要決定什麼？",
      "scene": "業務確認客戶接受簡潔或高質感外觀，但產品資訊與品牌識別不可缺。現有專案要求：單件包裝成本不超過22元、工時不超過35秒、現有設備可使用、按核准程序通過運輸保護驗證。超出預算或設備變更需正式授權。各窗口提出保留外觀、降低成本及設備相容三個改版方向，準備以共同條件查證。",
      "choices": [
        {
          "text": "以必要條件和偏好建立比較表，指定各窗口查證客戶、製造、成本及物流品質資料。",
          "next": "parallel",
          "minutes": 100,
          "feedback": "共同決策問題及責任已確認。",
          "effects": {
            "anger": 1,
            "pressure": -8,
            "collaboration": 35,
            "confidence": 24
          },
          "grant": [
            "criteria",
            "owners"
          ],
          "drop": []
        },
        {
          "text": "先整理各方案的限制與未知事項，與各窗口確認查證期限。",
          "next": "serial",
          "minutes": 120,
          "feedback": "共同條件與責任已確認。",
          "effects": {
            "anger": 2,
            "pressure": -5,
            "collaboration": 32,
            "confidence": 24
          },
          "grant": [
            "criteria",
            "owners"
          ],
          "drop": []
        },
        {
          "text": "直接用外觀及估價作綜合評分，其他要求等定案後處理。",
          "next": "rank",
          "minutes": 80,
          "feedback": "評分表出爐，但硬性條件仍沒有證據。",
          "effects": {
            "anger": 15,
            "pressure": 15,
            "collaboration": -12,
            "confidence": -20
          },
          "grant": [],
          "drop": []
        },
        {
          "text": "請各部門自行判斷各自的方案是否合格，再彙整。",
          "next": "silos",
          "minutes": 100,
          "feedback": "各方採用不同版本及假設，不能直接比較。",
          "effects": {
            "anger": 12,
            "pressure": 13,
            "collaboration": -24,
            "confidence": -12
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "rank": {
      "title": "分數很高，證據很少",
      "scene": "有人依外觀評分，有人依估價排名。機器相容性及運輸測試欄位都是空白。總分算到小數點第二位，也無法填補空白。",
      "choices": [
        {
          "text": "重新區分必要條件與偏好，確認共同查證項目及責任。",
          "next": "parallel",
          "minutes": 100,
          "feedback": "決策依據與查證責任建立。",
          "effects": {
            "anger": 3,
            "pressure": -5,
            "collaboration": 30,
            "confidence": 22
          },
          "grant": [
            "criteria",
            "owners"
          ],
          "drop": []
        },
        {
          "text": "先把各項未知事項及負責窗口列出，依序查證。",
          "next": "serial",
          "minutes": 120,
          "feedback": "共同查證清單成立。",
          "effects": {
            "anger": 4,
            "pressure": -4,
            "collaboration": 28,
            "confidence": 22
          },
          "grant": [
            "criteria",
            "owners"
          ],
          "drop": []
        },
        {
          "text": "給未知項目平均分，先排出名次。",
          "next": "silos",
          "minutes": 90,
          "feedback": "排名建立在假設上，各單位仍不接受。",
          "effects": {
            "anger": 20,
            "pressure": 16,
            "collaboration": -15,
            "confidence": -25
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "silos": {
      "title": "七份答案，七種版本",
      "scene": "製造測的是試作圖，採購估的是另一版材料，品質還沒有物流條件。大家各自交出了資料，卻不能放在同一張比較表上。",
      "choices": [
        {
          "text": "統一試作樣品版本與查證條件，指定各方責任並平行執行。",
          "next": "parallel",
          "minutes": 110,
          "feedback": "查證基準與責任對齊。",
          "effects": {
            "anger": 4,
            "pressure": -5,
            "collaboration": 34,
            "confidence": 24
          },
          "grant": [
            "criteria",
            "owners"
          ],
          "drop": []
        },
        {
          "text": "先確立統一版本，再逐一安排驗證。",
          "next": "serial",
          "minutes": 130,
          "feedback": "共同基準確立。",
          "effects": {
            "anger": 4,
            "pressure": -4,
            "collaboration": 28,
            "confidence": 24
          },
          "grant": [
            "criteria",
            "owners"
          ],
          "drop": []
        },
        {
          "text": "請各部門自行解釋差異，等下次會議再整合。",
          "next": "rank",
          "minutes": 130,
          "feedback": "比較基礎仍不一致。",
          "effects": {
            "anger": 22,
            "pressure": 20,
            "collaboration": -24,
            "confidence": -16
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "parallel": {
      "title": "把「我覺得」換成實測",
      "scene": "各窗口已同意統一樣品版本。工程與製造可安排試裝、採購取得報價、品質與物流做核准的運輸驗證，業務確認客戶接受度。",
      "choices": [
        {
          "text": "同步完成各方查證，核對樣品版本、報價及測試結果。",
          "next": "results",
          "minutes": 480,
          "feedback": "取得可比較的製造、成本、客戶與運輸資料。",
          "effects": {
            "anger": 1,
            "pressure": -12,
            "collaboration": 20,
            "confidence": 48
          },
          "grant": [
            "facts"
          ],
          "drop": []
        },
        {
          "text": "先完成成本及設備試裝，再補齊客戶與運輸驗證。",
          "next": "resultsAlt",
          "minutes": 560,
          "feedback": "完整資料取得，耗時較長。",
          "effects": {
            "anger": 2,
            "pressure": -6,
            "collaboration": 16,
            "confidence": 48
          },
          "grant": [
            "facts"
          ],
          "drop": []
        },
        {
          "text": "先取得價格與外觀回饋，其他測試留待定案後。",
          "next": "missing",
          "minutes": 150,
          "feedback": "成本與偏好已知，品質及製造限制仍有缺口。",
          "effects": {
            "anger": 12,
            "pressure": 16,
            "collaboration": -8,
            "confidence": -22
          },
          "grant": [],
          "drop": []
        },
        {
          "text": "先請品質確認運輸，工時與設備沿用估計。",
          "next": "missingFactory",
          "minutes": 220,
          "feedback": "運輸資料已取得，工廠可行性尚未核實。",
          "effects": {
            "anger": 9,
            "pressure": 12,
            "collaboration": -8,
            "confidence": -15
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "serial": {
      "title": "有些工作可以一起做",
      "scene": "各窗口已確認共同查證條件。採購報價不必等品質測試完成；客戶回饋也不必等工廠試裝。你可以調整查證安排。",
      "choices": [
        {
          "text": "改成平行查證，最後統一核對所有結果。",
          "next": "results",
          "minutes": 460,
          "feedback": "完整證據已取得。",
          "effects": {
            "anger": 1,
            "pressure": -10,
            "collaboration": 20,
            "confidence": 48
          },
          "grant": [
            "facts"
          ],
          "drop": []
        },
        {
          "text": "保留順序但確保各項資料完整且版本一致。",
          "next": "resultsAlt",
          "minutes": 600,
          "feedback": "完整證據取得，時間成本較高。",
          "effects": {
            "anger": 3,
            "pressure": -5,
            "collaboration": 15,
            "confidence": 48
          },
          "grant": [
            "facts"
          ],
          "drop": []
        },
        {
          "text": "先完成外觀與報價，約定其他資料下週補。",
          "next": "missing",
          "minutes": 200,
          "feedback": "仍缺必要製造及運輸資料。",
          "effects": {
            "anger": 13,
            "pressure": 18,
            "collaboration": -12,
            "confidence": -20
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "missing": {
      "title": "便宜的盒子，昂貴的未知",
      "scene": "採購的報價已取得，行銷也有偏好，但製造與品質指出，沒有正式工時、設備及運輸資料就不能定案。",
      "choices": [
        {
          "text": "補做統一版本試裝、工時實測及運輸驗證，核對客戶回饋。",
          "next": "results",
          "minutes": 450,
          "feedback": "缺口補齊，形成完整證據。",
          "effects": {
            "anger": 3,
            "pressure": -5,
            "collaboration": 16,
            "confidence": 45
          },
          "grant": [
            "facts"
          ],
          "drop": []
        },
        {
          "text": "分工完成缺漏測試，統一版本後再比較。",
          "next": "resultsAlt",
          "minutes": 510,
          "feedback": "完整資料取得。",
          "effects": {
            "anger": 3,
            "pressure": -4,
            "collaboration": 15,
            "confidence": 45
          },
          "grant": [
            "facts"
          ],
          "drop": []
        },
        {
          "text": "請製造與品質先簽名同意，再補實測。",
          "next": "missingFactory",
          "minutes": 90,
          "feedback": "簽名不能替代實際製作與運輸驗證。",
          "effects": {
            "anger": 23,
            "pressure": 20,
            "collaboration": -22,
            "confidence": -25
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "missingFactory": {
      "title": "工時估算遇到真實機器",
      "scene": "工程指出現有設備對盒型有尺寸限制。即使運輸合格，量產仍可能需要額外工時或改機。成本與客戶資料也必須以同一版本核對。",
      "choices": [
        {
          "text": "補齊設備試裝、工時、報價及客戶資料，確認完整測試結果。",
          "next": "resultsAlt",
          "minutes": 440,
          "feedback": "取得完整可比較證據。",
          "effects": {
            "anger": 3,
            "pressure": -6,
            "collaboration": 16,
            "confidence": 45
          },
          "grant": [
            "facts"
          ],
          "drop": []
        },
        {
          "text": "安排各窗口平行補證，整合相同版本的結果。",
          "next": "results",
          "minutes": 420,
          "feedback": "證據缺口補齊。",
          "effects": {
            "anger": 3,
            "pressure": -6,
            "collaboration": 18,
            "confidence": 45
          },
          "grant": [
            "facts"
          ],
          "drop": []
        },
        {
          "text": "先把工時欄位填入預估值，等正式量產再修正。",
          "next": "missing",
          "minutes": 100,
          "feedback": "估算不能代替必要驗證。",
          "effects": {
            "anger": 21,
            "pressure": 19,
            "collaboration": -15,
            "confidence": -27
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "results": {
      "title": "三個改版方向，真正的取捨",
      "scene": "各窗口依同一產品、相同驗證條件提出三個改版方向的初步試作資料：A 保留原外觀、調整結構，每件24元、42秒、現有機器不相容，運輸驗證通過；B 簡化結構降低成本，每件16元、24秒、設備相容，但受潮與摔落後出現皺褶及保護失效；C 採設備相容結構、調整視覺，每件20元、31秒，運輸驗證通過，但外觀仍需業務確認。接下來要決定優先改善哪個方向。",
      "choices": [
        {
          "text": "排除原版 A、B 的硬性缺口，以 C 為基礎調整視覺並確認客戶。",
          "next": "routeC",
          "minutes": 90,
          "feedback": "形成以 C 為基礎的明確決策議題。",
          "effects": {
            "anger": 1,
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
          "text": "以 B 的成本及效率優勢為基礎，提出加強防護後的設計方向。",
          "next": "routeB",
          "minutes": 110,
          "feedback": "形成以 B 改良為基礎的決策議題。",
          "effects": {
            "anger": 2,
            "pressure": 5,
            "collaboration": 20,
            "confidence": 12
          },
          "grant": [
            "decision"
          ],
          "drop": []
        },
        {
          "text": "以 A 的品牌優勢為基礎，提出降成本及設備相容的重設方向。",
          "next": "routeA",
          "minutes": 130,
          "feedback": "形成以 A 改良為基礎的決策議題。",
          "effects": {
            "anger": 3,
            "pressure": 8,
            "collaboration": 18,
            "confidence": 12
          },
          "grant": [
            "decision"
          ],
          "drop": []
        },
        {
          "text": "再讓各部門依個人偏好投票，先決定原版。",
          "next": "reopen",
          "minutes": 100,
          "feedback": "會議重新回到喜好，硬性限制沒有消失。",
          "effects": {
            "anger": 18,
            "pressure": 18,
            "collaboration": -28,
            "confidence": -20
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "resultsAlt": {
      "title": "資料齊了，別再回到感覺",
      "scene": "各窗口依同一產品、相同驗證條件提出三個改版方向的初步試作資料：A 保留原外觀、調整結構，每件24元、42秒、現有機器不相容，運輸驗證通過；B 簡化結構降低成本，每件16元、24秒、設備相容，但受潮與摔落後出現皺褶及保護失效；C 採設備相容結構、調整視覺，每件20元、31秒，運輸驗證通過，但外觀仍需業務確認。接下來要決定優先改善哪個方向。",
      "choices": [
        {
          "text": "以符合製造及運輸條件的 C 為基礎，處理客戶外觀回饋。",
          "next": "routeC",
          "minutes": 95,
          "feedback": "形成 C 改良方向。",
          "effects": {
            "anger": 1,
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
          "text": "比較 B 加強防護的成本與工時，決定進入改良驗證。",
          "next": "routeB",
          "minutes": 115,
          "feedback": "形成 B 改良方向。",
          "effects": {
            "anger": 2,
            "pressure": 5,
            "collaboration": 20,
            "confidence": 12
          },
          "grant": [
            "decision"
          ],
          "drop": []
        },
        {
          "text": "評估 A 的結構簡化，保留品牌定位並改善設備相容性。",
          "next": "routeA",
          "minutes": 135,
          "feedback": "形成 A 改良方向。",
          "effects": {
            "anger": 3,
            "pressure": 8,
            "collaboration": 18,
            "confidence": 12
          },
          "grant": [
            "decision"
          ],
          "drop": []
        },
        {
          "text": "請主管直接挑一款，將已知限制留給各部門處理。",
          "next": "reopen",
          "minutes": 100,
          "feedback": "方案仍缺明確取捨及責任。",
          "effects": {
            "anger": 20,
            "pressure": 18,
            "collaboration": -24,
            "confidence": -18
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "reopen": {
      "title": "有了數據，又回去投票",
      "scene": "會議上所有人都看到了測試結果，卻開始爭論誰的方案比較重要。主管不要求大家喜歡同一個盒子，他需要可行的定案。",
      "choices": [
        {
          "text": "以硬性條件排除不合格原版，選 C 作為改良方向。",
          "next": "routeC",
          "minutes": 80,
          "feedback": "以可行條件收斂決策。",
          "effects": {
            "anger": 3,
            "pressure": -3,
            "collaboration": 16,
            "confidence": 10
          },
          "grant": [
            "decision"
          ],
          "drop": []
        },
        {
          "text": "明確以 B 加強防護為方向，安排改良驗證。",
          "next": "routeB",
          "minutes": 100,
          "feedback": "確定 B 的改良決策。",
          "effects": {
            "anger": 4,
            "pressure": 5,
            "collaboration": 18,
            "confidence": 10
          },
          "grant": [
            "decision"
          ],
          "drop": []
        },
        {
          "text": "以 A 的結構與成本重設為方向，確認必要查證。",
          "next": "routeA",
          "minutes": 120,
          "feedback": "確定 A 的改良決策。",
          "effects": {
            "anger": 4,
            "pressure": 8,
            "collaboration": 16,
            "confidence": 10
          },
          "grant": [
            "decision"
          ],
          "drop": []
        },
        {
          "text": "再要求所有單位統一喜好後才能定案。",
          "next": "reopenAgain",
          "minutes": 150,
          "feedback": "不同偏好無法透過等待消失。",
          "effects": {
            "anger": 22,
            "pressure": 23,
            "collaboration": -30,
            "confidence": -12
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "reopenAgain": {
      "title": "共識不是全票通過",
      "scene": "大家可以接受必要條件，但偏好仍有差異。新的會議邀請已經有人按了「暫定」。",
      "choices": [
        {
          "text": "依客觀條件與權限確認 C 的設計方向。",
          "next": "routeC",
          "minutes": 80,
          "feedback": "決策方向成立。",
          "effects": {
            "anger": 4,
            "pressure": -3,
            "collaboration": 15,
            "confidence": 10
          },
          "grant": [
            "decision"
          ],
          "drop": []
        },
        {
          "text": "依成本與效率優勢確認 B 改良方向。",
          "next": "routeB",
          "minutes": 100,
          "feedback": "決策方向成立。",
          "effects": {
            "anger": 4,
            "pressure": 5,
            "collaboration": 15,
            "confidence": 10
          },
          "grant": [
            "decision"
          ],
          "drop": []
        },
        {
          "text": "繼續等待所有人改變意見。",
          "next": "reopen",
          "minutes": 150,
          "feedback": "偏好分歧仍在，時間繼續流失。",
          "effects": {
            "anger": 24,
            "pressure": 25,
            "collaboration": -26,
            "confidence": -10
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "routeA": {
      "title": "方向 A：保留外觀，改善製造",
      "scene": "工程提出簡化折疊結構、調整材料但保留原有品牌視覺。預估可降至21元、33秒，使用現有設備；改版後必須重新完成客戶、製造、成本及運輸驗證。",
      "choices": [
        {
          "text": "核准範圍內完成改版打樣及全項重驗，核對正式報價。",
          "next": "finalA",
          "minutes": 480,
          "feedback": "A 改良版實測21元、33秒、設備相容，客戶與運輸驗證通過。",
          "effects": {
            "anger": 1,
            "pressure": -15,
            "collaboration": 24,
            "confidence": 45
          },
          "grant": [
            "validated"
          ],
          "drop": []
        },
        {
          "text": "先核對工程試作與採購報價，再完成品質物流及業務驗證。",
          "next": "finalA",
          "minutes": 540,
          "feedback": "A 改良版全部條件確認。",
          "effects": {
            "anger": 2,
            "pressure": -10,
            "collaboration": 20,
            "confidence": 43
          },
          "grant": [
            "validated"
          ],
          "drop": []
        },
        {
          "text": "直接以原 A 的運輸結果和改版預估工時定案。",
          "next": "reviseA",
          "minutes": 100,
          "feedback": "版本不同，舊驗證不能直接套用。",
          "effects": {
            "anger": 19,
            "pressure": 20,
            "collaboration": -12,
            "confidence": -25
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "routeB": {
      "title": "方向 B：降低成本，補足防護",
      "scene": "工程提出加強內襯及防潮設計。預估19元、29秒，仍可使用現有設備。改版需確認外觀、客戶、製造及完整運輸測試。",
      "choices": [
        {
          "text": "完成改良打樣、工時及設備試裝、正式報價與全項運輸及客戶確認。",
          "next": "finalB",
          "minutes": 440,
          "feedback": "B 改良版19元、29秒、設備相容，客戶與運輸驗證通過。",
          "effects": {
            "anger": 1,
            "pressure": -16,
            "collaboration": 24,
            "confidence": 45
          },
          "grant": [
            "validated"
          ],
          "drop": []
        },
        {
          "text": "先做受控小樣驗證，再完成同版完整驗證。",
          "next": "finalB",
          "minutes": 510,
          "feedback": "B 改良版完整驗證通過。",
          "effects": {
            "anger": 2,
            "pressure": -10,
            "collaboration": 20,
            "confidence": 43
          },
          "grant": [
            "validated"
          ],
          "drop": []
        },
        {
          "text": "用較厚紙材直接定案，認為防護自然會改善。",
          "next": "reviseB",
          "minutes": 100,
          "feedback": "材料改變不等於運輸驗證通過。",
          "effects": {
            "anger": 19,
            "pressure": 20,
            "collaboration": -12,
            "confidence": -25
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "routeC": {
      "title": "方向 C：設備相容，調整視覺",
      "scene": "C 的初步試作已符合成本、工時、設備與運輸條件，但業務回饋希望視覺更清楚。工程與設計提出調整印刷圖案、不改結構，預估20元、31秒。",
      "choices": [
        {
          "text": "完成改版樣品客戶確認，核對同版正式報價、製造及運輸驗證。",
          "next": "finalC",
          "minutes": 400,
          "feedback": "C 改良版20元、31秒、設備相容，客戶與運輸驗證通過。",
          "effects": {
            "anger": 1,
            "pressure": -16,
            "collaboration": 24,
            "confidence": 45
          },
          "grant": [
            "validated"
          ],
          "drop": []
        },
        {
          "text": "由業務先確認視覺，再安排同版完整查證與定稿。",
          "next": "finalC",
          "minutes": 460,
          "feedback": "C 改良版全部條件確認。",
          "effects": {
            "anger": 2,
            "pressure": -10,
            "collaboration": 20,
            "confidence": 43
          },
          "grant": [
            "validated"
          ],
          "drop": []
        },
        {
          "text": "以原版運輸合格為由，直接使用未確認的新視覺稿。",
          "next": "reviseC",
          "minutes": 80,
          "feedback": "客戶尚未確認，正式版本也未完成驗證。",
          "effects": {
            "anger": 17,
            "pressure": 16,
            "collaboration": -14,
            "confidence": -24
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "reviseA": {
      "title": "預估不是驗收",
      "scene": "改版結構尚未取得正式測試及報價。 會議紀錄寫了「應該可以」，品質與製造問的是「已經確認了嗎？」",
      "choices": [
        {
          "text": "補齊改良版全部必要驗證及正式報價。",
          "next": "finalA",
          "minutes": 460,
          "feedback": "改良版完整驗證通過。",
          "effects": {
            "anger": 4,
            "pressure": -8,
            "collaboration": 18,
            "confidence": 43
          },
          "grant": [
            "validated"
          ],
          "drop": []
        },
        {
          "text": "協調各方完成同版驗證並核對客戶接受度。",
          "next": "finalA",
          "minutes": 520,
          "feedback": "取得正式改良版的完整證據。",
          "effects": {
            "anger": 4,
            "pressure": -7,
            "collaboration": 20,
            "confidence": 43
          },
          "grant": [
            "validated"
          ],
          "drop": []
        },
        {
          "text": "先請各窗口口頭同意，正式測試之後再補。",
          "next": "routeA",
          "minutes": 90,
          "feedback": "口頭同意未能消除缺口。",
          "effects": {
            "anger": 24,
            "pressure": 23,
            "collaboration": -25,
            "confidence": -27
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "reviseB": {
      "title": "預估不是驗收",
      "scene": "加強材料的樣品尚未通過正式防潮及摔落驗證。 會議紀錄寫了「應該可以」，品質與製造問的是「已經確認了嗎？」",
      "choices": [
        {
          "text": "補齊改良版全部必要驗證及正式報價。",
          "next": "finalB",
          "minutes": 420,
          "feedback": "改良版完整驗證通過。",
          "effects": {
            "anger": 4,
            "pressure": -8,
            "collaboration": 18,
            "confidence": 43
          },
          "grant": [
            "validated"
          ],
          "drop": []
        },
        {
          "text": "協調各方完成同版驗證並核對客戶接受度。",
          "next": "finalB",
          "minutes": 480,
          "feedback": "取得正式改良版的完整證據。",
          "effects": {
            "anger": 4,
            "pressure": -7,
            "collaboration": 20,
            "confidence": 43
          },
          "grant": [
            "validated"
          ],
          "drop": []
        },
        {
          "text": "先請各窗口口頭同意，正式測試之後再補。",
          "next": "routeB",
          "minutes": 90,
          "feedback": "口頭同意未能消除缺口。",
          "effects": {
            "anger": 24,
            "pressure": 23,
            "collaboration": -25,
            "confidence": -27
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "reviseC": {
      "title": "預估不是驗收",
      "scene": "新視覺尚未取得客戶確認與同版證據。 會議紀錄寫了「應該可以」，品質與製造問的是「已經確認了嗎？」",
      "choices": [
        {
          "text": "補齊改良版全部必要驗證及正式報價。",
          "next": "finalC",
          "minutes": 380,
          "feedback": "改良版完整驗證通過。",
          "effects": {
            "anger": 4,
            "pressure": -8,
            "collaboration": 18,
            "confidence": 43
          },
          "grant": [
            "validated"
          ],
          "drop": []
        },
        {
          "text": "協調各方完成同版驗證並核對客戶接受度。",
          "next": "finalC",
          "minutes": 440,
          "feedback": "取得正式改良版的完整證據。",
          "effects": {
            "anger": 4,
            "pressure": -7,
            "collaboration": 20,
            "confidence": 43
          },
          "grant": [
            "validated"
          ],
          "drop": []
        },
        {
          "text": "先請各窗口口頭同意，正式測試之後再補。",
          "next": "routeC",
          "minutes": 90,
          "feedback": "口頭同意未能消除缺口。",
          "effects": {
            "anger": 24,
            "pressure": 23,
            "collaboration": -25,
            "confidence": -27
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "finalA": {
      "title": "方案 A 改良版可以定案",
      "scene": "正式樣品 A 改良版：21元、33秒，現有設備相容，業務確認客戶接受，品質與物流的皺褶、耐摔、防潮及堆疊驗證通過。所有條件均有同一版本紀錄。現在需要正式結論與交接，而不是再選一次最好看的盒子。",
      "choices": [
        {
          "text": "依授權完成正式定案，記錄選定版本、依據、責任及交付日期，確認各方接收。",
          "next": "done",
          "minutes": 60,
          "feedback": "包裝設計正式定案並交接。",
          "effects": {
            "anger": 0,
            "pressure": -12,
            "collaboration": 20,
            "confidence": 22
          },
          "grant": [
            "deliver"
          ],
          "drop": [],
          "ending": "方案 A 改良版正式定案；21元、33秒，各方已取得同一版本。"
        },
        {
          "text": "召開短決策會確認必要條件與剩餘取捨，形成正式定案及後續交付。",
          "next": "done",
          "minutes": 90,
          "feedback": "決策會取得明確結論並完成交接。",
          "effects": {
            "anger": 1,
            "pressure": -9,
            "collaboration": 24,
            "confidence": 22
          },
          "grant": [
            "deliver"
          ],
          "drop": [],
          "ending": "方案 A 改良版正式定案，會議有結論、責任與日期。"
        },
        {
          "text": "先發出樣品與會議紀錄，讓各部門自行決定下一步。",
          "next": "handoffA",
          "minutes": 80,
          "feedback": "資料已發出，但正式版本及後續責任未確認。",
          "effects": {
            "anger": 14,
            "pressure": 12,
            "collaboration": -25,
            "confidence": -15
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "handoffA": {
      "title": "資料寄出去了，結論呢？",
      "scene": "方案 A 改良版已通過必要驗證，但行銷問能否使用新稿，採購問何時下單，製造問正式版本在哪裡。大家又在等結論。",
      "choices": [
        {
          "text": "確認正式定案權限、版本及後續分工，完成交接。",
          "next": "done",
          "minutes": 70,
          "feedback": "正式結論已交付。",
          "effects": {
            "anger": 3,
            "pressure": -8,
            "collaboration": 18,
            "confidence": 20
          },
          "grant": [
            "deliver"
          ],
          "drop": [],
          "ending": "方案 A 改良版正式定案並交接。"
        },
        {
          "text": "安排短會確認同一版本與責任日期，正式結案。",
          "next": "done",
          "minutes": 100,
          "feedback": "各方收到同一正式結論。",
          "effects": {
            "anger": 3,
            "pressure": -7,
            "collaboration": 22,
            "confidence": 20
          },
          "grant": [
            "deliver"
          ],
          "drop": [],
          "ending": "方案 A 改良版完成定案。"
        },
        {
          "text": "請各部門再提交一份意見，下次會議決定。",
          "next": "finalA",
          "minutes": 150,
          "feedback": "必要驗證已完成，卻仍沒有正式決策。",
          "effects": {
            "anger": 22,
            "pressure": 22,
            "collaboration": -25,
            "confidence": -14
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "finalB": {
      "title": "方案 B 改良版可以定案",
      "scene": "正式樣品 B 改良版：19元、29秒，現有設備相容，業務確認客戶接受，品質與物流的皺褶、耐摔、防潮及堆疊驗證通過。所有條件均有同一版本紀錄。現在需要正式結論與交接，而不是再選一次最好看的盒子。",
      "choices": [
        {
          "text": "依授權完成正式定案，記錄選定版本、依據、責任及交付日期，確認各方接收。",
          "next": "done",
          "minutes": 60,
          "feedback": "包裝設計正式定案並交接。",
          "effects": {
            "anger": 0,
            "pressure": -12,
            "collaboration": 20,
            "confidence": 22
          },
          "grant": [
            "deliver"
          ],
          "drop": [],
          "ending": "方案 B 改良版正式定案；19元、29秒，各方已取得同一版本。"
        },
        {
          "text": "召開短決策會確認必要條件與剩餘取捨，形成正式定案及後續交付。",
          "next": "done",
          "minutes": 90,
          "feedback": "決策會取得明確結論並完成交接。",
          "effects": {
            "anger": 1,
            "pressure": -9,
            "collaboration": 24,
            "confidence": 22
          },
          "grant": [
            "deliver"
          ],
          "drop": [],
          "ending": "方案 B 改良版正式定案，會議有結論、責任與日期。"
        },
        {
          "text": "先發出樣品與會議紀錄，讓各部門自行決定下一步。",
          "next": "handoffB",
          "minutes": 80,
          "feedback": "資料已發出，但正式版本及後續責任未確認。",
          "effects": {
            "anger": 14,
            "pressure": 12,
            "collaboration": -25,
            "confidence": -15
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "handoffB": {
      "title": "資料寄出去了，結論呢？",
      "scene": "方案 B 改良版已通過必要驗證，但行銷問能否使用新稿，採購問何時下單，製造問正式版本在哪裡。大家又在等結論。",
      "choices": [
        {
          "text": "確認正式定案權限、版本及後續分工，完成交接。",
          "next": "done",
          "minutes": 70,
          "feedback": "正式結論已交付。",
          "effects": {
            "anger": 3,
            "pressure": -8,
            "collaboration": 18,
            "confidence": 20
          },
          "grant": [
            "deliver"
          ],
          "drop": [],
          "ending": "方案 B 改良版正式定案並交接。"
        },
        {
          "text": "安排短會確認同一版本與責任日期，正式結案。",
          "next": "done",
          "minutes": 100,
          "feedback": "各方收到同一正式結論。",
          "effects": {
            "anger": 3,
            "pressure": -7,
            "collaboration": 22,
            "confidence": 20
          },
          "grant": [
            "deliver"
          ],
          "drop": [],
          "ending": "方案 B 改良版完成定案。"
        },
        {
          "text": "請各部門再提交一份意見，下次會議決定。",
          "next": "finalB",
          "minutes": 150,
          "feedback": "必要驗證已完成，卻仍沒有正式決策。",
          "effects": {
            "anger": 22,
            "pressure": 22,
            "collaboration": -25,
            "confidence": -14
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "finalC": {
      "title": "方案 C 改良版可以定案",
      "scene": "正式樣品 C 改良版：20元、31秒，現有設備相容，業務確認客戶接受，品質與物流的皺褶、耐摔、防潮及堆疊驗證通過。所有條件均有同一版本紀錄。現在需要正式結論與交接，而不是再選一次最好看的盒子。",
      "choices": [
        {
          "text": "依授權完成正式定案，記錄選定版本、依據、責任及交付日期，確認各方接收。",
          "next": "done",
          "minutes": 60,
          "feedback": "包裝設計正式定案並交接。",
          "effects": {
            "anger": 0,
            "pressure": -12,
            "collaboration": 20,
            "confidence": 22
          },
          "grant": [
            "deliver"
          ],
          "drop": [],
          "ending": "方案 C 改良版正式定案；20元、31秒，各方已取得同一版本。"
        },
        {
          "text": "召開短決策會確認必要條件與剩餘取捨，形成正式定案及後續交付。",
          "next": "done",
          "minutes": 90,
          "feedback": "決策會取得明確結論並完成交接。",
          "effects": {
            "anger": 1,
            "pressure": -9,
            "collaboration": 24,
            "confidence": 22
          },
          "grant": [
            "deliver"
          ],
          "drop": [],
          "ending": "方案 C 改良版正式定案，會議有結論、責任與日期。"
        },
        {
          "text": "先發出樣品與會議紀錄，讓各部門自行決定下一步。",
          "next": "handoffC",
          "minutes": 80,
          "feedback": "資料已發出，但正式版本及後續責任未確認。",
          "effects": {
            "anger": 14,
            "pressure": 12,
            "collaboration": -25,
            "confidence": -15
          },
          "grant": [],
          "drop": []
        }
      ]
    },
    "handoffC": {
      "title": "資料寄出去了，結論呢？",
      "scene": "方案 C 改良版已通過必要驗證，但行銷問能否使用新稿，採購問何時下單，製造問正式版本在哪裡。大家又在等結論。",
      "choices": [
        {
          "text": "確認正式定案權限、版本及後續分工，完成交接。",
          "next": "done",
          "minutes": 70,
          "feedback": "正式結論已交付。",
          "effects": {
            "anger": 3,
            "pressure": -8,
            "collaboration": 18,
            "confidence": 20
          },
          "grant": [
            "deliver"
          ],
          "drop": [],
          "ending": "方案 C 改良版正式定案並交接。"
        },
        {
          "text": "安排短會確認同一版本與責任日期，正式結案。",
          "next": "done",
          "minutes": 100,
          "feedback": "各方收到同一正式結論。",
          "effects": {
            "anger": 3,
            "pressure": -7,
            "collaboration": 22,
            "confidence": 20
          },
          "grant": [
            "deliver"
          ],
          "drop": [],
          "ending": "方案 C 改良版完成定案。"
        },
        {
          "text": "請各部門再提交一份意見，下次會議決定。",
          "next": "finalC",
          "minutes": 150,
          "feedback": "必要驗證已完成，卻仍沒有正式決策。",
          "effects": {
            "anger": 22,
            "pressure": 22,
            "collaboration": -25,
            "confidence": -14
          },
          "grant": [],
          "drop": []
        }
      ]
    }
  },
  "endingText": "新產品包裝設計終於正式定案。各部門不必喜歡同一款外觀，但都能確認必要條件已滿足，並取得同一正式版本與後續責任。這次會議紀錄終於沒有「待下次會議進一步討論」。",
  "note": "全部數字、價格、測試結果與授權條件均為虛構教學設定，非實際產品或品質規範。",
  "validation": {
    "method": "bounded breadth-first exploration with equivalent V1.3 engine transitions; not exhaustive if capped",
    "testedStates": 120000,
    "exhaustive": false,
    "reachedNodes": 30,
    "totalNodes": 30,
    "outcomes": {
      "win": 13550,
      "conditional": 9217
    },
    "qualifiedOpeningAndDesignCombinations": [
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
      "result": "pressure",
      "steps": 16
    },
    "narrativeRevision": "V1.4.1 changes narrative and choice wording only; transition targets, effects, grants, time and thresholds unchanged."
  }
};
