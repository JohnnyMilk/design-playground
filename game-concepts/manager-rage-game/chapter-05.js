window.CHAPTER05 = {
  "id": "CH05",
  "num": "05",
  "title": "到底誰在負責？",
  "version": "1.3",
  "status": "IMPLEMENTED",
  "initialAnger": 40,
  "deadline": 6240,
  "timeLabel": "星期一09:00起；星期五17:00前完成量產準備審查",
  "openingTitle": "例行專案會議",
  "opening": "新產品從研發轉入正式量產。例行會議上，研發表示技術資料已移交，製造等待正式製程條件，品質尚有檢驗規格待確認，供應鏈等待正式生產計畫。各部門各有進度，整體卻無法確認何時可以正式量產。主管問：「所以現在到底還缺什麼？什麼時候可以量產？」",
  "mission": "釐清共同量產目標及必要條件，確認責任與依賴，解決跨部門交接缺口，完成約定範圍的量產準備驗證；不以個別部門完成率或日期承諾代替驗收。",
  "confirmedRuleIds": [
    "MGR-011",
    "MGR-013",
    "MGR-014",
    "MGR-015",
    "MGR-016",
    "MGR-017",
    "GAME-001",
    "GAME-002",
    "GAME-003"
  ],
  "evidence": {
    "goal": "共同量產準備目標及驗收條件",
    "owners": "跨部門交接責任及相依關係",
    "tech": "正式製程版本核准",
    "quality": "對應檢驗規格核准",
    "resources": "物料、設備及支援人力確認",
    "pilot": "代表性試產與完整驗收",
    "deliver": "共同量產準備審查與交付"
  },
  "required": [
    "goal",
    "owners",
    "tech",
    "quality",
    "resources",
    "pilot",
    "deliver"
  ],
  "stages": {
    "start": {
      "title": "四個部門，四個答案",
      "scene": "例行會議結束。研發的技術文件已移交，製造等正式製程條件，品質等檢驗規格確認，供應鏈等生產計畫。原定本週五要完成量產準備審查。你要如何整合？\n\n四個部門，四個進度；唯一還沒有答案的是整個專案。",
      "choices": [
        {
          "text": "請各部門重新整理未完成項目、負責人及預計完成日期，再由你進行彙整。",
          "anger": 4,
          "minutes": 90,
          "next": "lists",
          "feedback": "四份清單已取得，但彼此的前置條件與完成日期不一致。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 4,
            "pressure": 3,
            "collaboration": 0,
            "confidence": 0
          }
        },
        {
          "text": "先從正式量產的必要條件往回推，逐項確認目前缺少的成果及相依關係。",
          "anger": 1,
          "minutes": 45,
          "next": "gap",
          "feedback": "從量產驗收條件倒推，發現製程條件與檢驗規格之間沒有明確交接責任。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": 3,
            "collaboration": 0,
            "confidence": 0
          }
        },
        {
          "text": "優先請研發與製造確認製程條件，待雙方取得共識後，再安排其他部門的工作。",
          "anger": 5,
          "minutes": 120,
          "next": "two",
          "feedback": "研發與製造先取得初步共識，但尚未確認品質要求。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 5,
            "pressure": 3,
            "collaboration": 0,
            "confidence": 0
          }
        },
        {
          "text": "先建立一個預定量產日期，讓各部門依照這個日期回推自己的工作計畫。",
          "anger": 6,
          "minutes": 100,
          "next": "calendar",
          "feedback": "各部門排出符合日期的計畫，尚未核對依賴是否成立。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 6,
            "pressure": 3,
            "collaboration": 0,
            "confidence": 0
          }
        }
      ]
    },
    "lists": {
      "title": "四份工作清單",
      "scene": "研發說文件已經交了，製造卻說收到的是試作版；品質安排週四完成檢驗規格，但需先取得正式製程版本；供應鏈預定週三備料。清單都有負責人和日期，卻無法接起來。\n\n四份計畫單獨看都很漂亮，放在一起卻像拼錯的拼圖。",
      "choices": [
        {
          "text": "把四份清單合併，按各部門承諾日期追蹤。",
          "anger": 9,
          "minutes": 100,
          "next": "calendar",
          "feedback": "日期被合併了，前置依賴仍互相矛盾。",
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
          "text": "召集四方核對同一套量產驗收條件及每項交接的輸出、接收人。",
          "anger": 3,
          "minutes": 80,
          "next": "map",
          "feedback": "共同條件及交接責任已確認。",
          "grant": [
            "goal",
            "owners"
          ],
          "drop": [],
          "effects": {
            "anger": 3,
            "pressure": -13,
            "collaboration": 52,
            "confidence": 23
          }
        },
        {
          "text": "先請研發與製造處理版本差異，再安排品質與供應鏈。",
          "anger": 5,
          "minutes": 90,
          "next": "two",
          "feedback": "先處理了技術問題，但品質條件仍未整合。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 5,
            "pressure": 3,
            "collaboration": 0,
            "confidence": 0
          }
        },
        {
          "text": "從驗收條件倒推所有清單缺口，再找各方確認。",
          "anger": 2,
          "minutes": 60,
          "next": "gap",
          "feedback": "跨部門責任缺口變得清楚。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": 3,
            "collaboration": 0,
            "confidence": 0
          }
        }
      ]
    },
    "gap": {
      "title": "誰負責最後那一步？",
      "scene": "量產準備至少需要正式核准的製程條件、對應的檢驗規格、供應及人力安排、代表性試產驗收。研發交出的資料與製造接收的版本不同，雙方都認為另一方負責最終確認。",
      "choices": [
        {
          "text": "指定每項輸出與接收責任，由四方共同確認驗收條件及相依順序。",
          "anger": 1,
          "minutes": 60,
          "next": "map",
          "feedback": "共同目標、交接責任及前置條件已對齊。",
          "grant": [
            "goal",
            "owners"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -13,
            "collaboration": 52,
            "confidence": 23
          }
        },
        {
          "text": "把版本確認列為研發待辦，其他部門先照各自時程做。",
          "anger": 7,
          "minutes": 80,
          "next": "two",
          "feedback": "技術先處理，品質與生產仍可能不一致。",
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
          "text": "把交接缺口集中列入量產審查清單，與四方逐項確認接收標準。",
          "anger": 2,
          "minutes": 90,
          "next": "reviewmap",
          "feedback": "共同條件與責任已確認，審查清單已建立。",
          "grant": [
            "goal",
            "owners"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -13,
            "collaboration": 52,
            "confidence": 20
          }
        },
        {
          "text": "請各部門主管先決定誰負責，等他們通知你。",
          "anger": 9,
          "minutes": 120,
          "next": "waiting",
          "feedback": "責任問題被上拋，交接未確立。",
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
    "two": {
      "title": "技術對了，規格卻接不上",
      "scene": "研發與製造已核對試作版與正式版的差異，品質窗口卻指出其中一項檢驗規格需與新版製程條件一起確認。供應鏈也不能依未核准版本備料。",
      "choices": [
        {
          "text": "把品質與供應鏈納入同一場交接確認，先對齊正式版本及量產條件。",
          "anger": 3,
          "minutes": 70,
          "next": "map",
          "feedback": "四方已建立共同條件與責任。",
          "grant": [
            "goal",
            "owners"
          ],
          "drop": [],
          "effects": {
            "anger": 3,
            "pressure": -13,
            "collaboration": 48,
            "confidence": 20
          }
        },
        {
          "text": "先讓研發與製造定案，再請品質自行更新規格。",
          "anger": 9,
          "minutes": 100,
          "next": "mismatch",
          "feedback": "品質發現新版條件仍有未確認的驗收項目。",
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
          "text": "保留技術已確認的差異紀錄，依量產條件補齊各方交接責任。",
          "anger": 2,
          "minutes": 65,
          "next": "reviewmap",
          "feedback": "既有成果保留，其他依賴已對齊。",
          "grant": [
            "goal",
            "owners"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -4,
            "collaboration": 48,
            "confidence": 20
          }
        },
        {
          "text": "先排一個日期，讓各部門自己跟上。",
          "anger": 7,
          "minutes": 80,
          "next": "calendar",
          "feedback": "日期未能消除版本及驗收依賴。",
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
    "calendar": {
      "title": "時程表上的不可能",
      "scene": "時程表顯示供應鏈週三備料、品質週四確認檢驗規格、製程條件週五才核准。照這個順序，前面兩項只能依暫定版本執行。\n\n品質週四要確認規格，製程週五才核准。這張時程表似乎需要時光機。",
      "choices": [
        {
          "text": "把目標日期當限制，重排版本核准、規格、備料與試產的依賴。",
          "anger": 3,
          "minutes": 80,
          "next": "map",
          "feedback": "四方重新確認共同驗收條件及交接責任。",
          "grant": [
            "goal",
            "owners"
          ],
          "drop": [],
          "effects": {
            "anger": 3,
            "pressure": -13,
            "collaboration": 48,
            "confidence": 20
          }
        },
        {
          "text": "維持日期，要求各方先按暫定版本準備。",
          "anger": 12,
          "minutes": 150,
          "next": "mismatch",
          "feedback": "暫定版本與正式驗收要求不一致，已產生重工。",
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
          "text": "區分可平行的準備與必須等正式版本的工作，確認各方責任。",
          "anger": 2,
          "minutes": 90,
          "next": "reviewmap",
          "feedback": "共同目標及依賴已確認，可平行準備。",
          "grant": [
            "goal",
            "owners"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -13,
            "collaboration": 52,
            "confidence": 20
          }
        },
        {
          "text": "先請主管核定量產日期，再由各方自行調整。",
          "anger": 8,
          "minutes": 100,
          "next": "waiting",
          "feedback": "日期獲討論，但仍沒有可執行的交接安排。",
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
    "waiting": {
      "title": "主管不是交接負責人",
      "scene": "各部門主管回覆可以配合，卻仍沒有人說明誰提交正式製程版本、誰確認檢驗規格與接收。主管問：「你現在需要我決定哪一件事？」\n\n大家都說可以配合，至於配合誰，還沒人說清楚。",
      "choices": [
        {
          "text": "帶著具體交接缺口，先與四方確認責任及共同驗收條件。",
          "anger": 4,
          "minutes": 75,
          "next": "map",
          "feedback": "責任及共同條件確立。",
          "grant": [
            "goal",
            "owners"
          ],
          "drop": [],
          "effects": {
            "anger": 4,
            "pressure": -13,
            "collaboration": 52,
            "confidence": 23
          }
        },
        {
          "text": "把需要主管決策的資源缺口另列，其餘交接先直接協調。",
          "anger": 3,
          "minutes": 90,
          "next": "reviewmap",
          "feedback": "共同責任已確定，必要資源另行處理。",
          "grant": [
            "goal",
            "owners"
          ],
          "drop": [],
          "effects": {
            "anger": 3,
            "pressure": -13,
            "collaboration": 48,
            "confidence": 20
          }
        },
        {
          "text": "繼續等待各主管指定負責人。",
          "anger": 10,
          "minutes": 140,
          "next": "lists",
          "feedback": "各方又送來清單，依賴仍未確認。",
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
    "map": {
      "title": "共同目標不是四張待辦",
      "scene": "四方同意本週五完成量產準備審查，不等於提前宣布正式量產。研發提交正式製程版本，製造確認可執行性，品質核准對應檢驗規格，供應鏈依核准版本與計畫安排資源。",
      "choices": [
        {
          "text": "安排研發與製造確認正式版本，同步請品質核對檢驗規格，依程序取得核准。",
          "anger": 1,
          "minutes": 180,
          "next": "aligned",
          "feedback": "正式製程條件及對應檢驗規格均核准。",
          "grant": [
            "tech",
            "quality"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -13,
            "collaboration": 21,
            "confidence": 47
          }
        },
        {
          "text": "先完成正式製程版本核准，再安排品質確認對應規格。",
          "anger": 2,
          "minutes": 120,
          "next": "qualitywait",
          "feedback": "正式製程版本核准，品質規格尚待完成。",
          "grant": [
            "tech"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -9,
            "collaboration": 9,
            "confidence": 20
          }
        },
        {
          "text": "先請供應鏈依暫定版本全面備料，以保住日期。",
          "anger": 10,
          "minutes": 150,
          "next": "prematerial",
          "feedback": "備料先行，但正式版本仍未核准。",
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
          "text": "以審查清單逐項確認交接，先核准製程及檢驗規格，再安排資源。",
          "anger": 2,
          "minutes": 210,
          "next": "approved",
          "feedback": "正式版本與檢驗規格已核准。",
          "grant": [
            "tech",
            "quality"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -13,
            "collaboration": 17,
            "confidence": 44
          }
        }
      ]
    },
    "reviewmap": {
      "title": "驗收清單有了，誰接收？",
      "scene": "你把共同目標拆成製程、品質、供應資源及試產驗收四項。各方確認了責任人和接收條件。接下來需取得可用的正式版本，而不是只打勾。",
      "choices": [
        {
          "text": "研發、製造及品質同步核對正式版本及檢驗規格，依程序核准。",
          "anger": 1,
          "minutes": 190,
          "next": "approved",
          "feedback": "正式製程版本與品質規格核准完成。",
          "grant": [
            "tech",
            "quality"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -13,
            "collaboration": 21,
            "confidence": 47
          }
        },
        {
          "text": "先完成正式製程條件核准，品質再依版本完成驗證。",
          "anger": 2,
          "minutes": 130,
          "next": "qualitywait",
          "feedback": "製程條件已核准，品質規格尚待核准。",
          "grant": [
            "tech"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -9,
            "collaboration": 9,
            "confidence": 23
          }
        },
        {
          "text": "先收齊各部門已完成的文件，視為交接完成。",
          "anger": 9,
          "minutes": 90,
          "next": "mismatch",
          "feedback": "文件版本不一致，接收條件並未滿足。",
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
          "text": "讓供應鏈先依暫定版全面安排物料。",
          "anger": 8,
          "minutes": 120,
          "next": "prematerial",
          "feedback": "資源已暫排，尚不能確認可用性。",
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
    "mismatch": {
      "title": "版本不一致，必須重工",
      "scene": "品質窗口指出製造準備使用的條件與品質草稿不一致。已安排的工作有些需要重排；不能以各部門完成率作為整體完成證據。",
      "choices": [
        {
          "text": "由四方重新確認共同條件與交接責任，保留已查證資料。",
          "anger": 4,
          "minutes": 80,
          "next": "map",
          "feedback": "共同目標與相依責任重新對齊。",
          "grant": [
            "goal",
            "owners"
          ],
          "drop": [],
          "effects": {
            "anger": 4,
            "pressure": -4,
            "collaboration": 52,
            "confidence": 20
          }
        },
        {
          "text": "依量產審查清單補足各方接收標準，再安排正式核准。",
          "anger": 3,
          "minutes": 100,
          "next": "reviewmap",
          "feedback": "交接標準已重新確認。",
          "grant": [
            "goal",
            "owners"
          ],
          "drop": [],
          "effects": {
            "anger": 3,
            "pressure": -13,
            "collaboration": 48,
            "confidence": 20
          }
        },
        {
          "text": "要求品質以現有製程草稿直接完成規格。",
          "anger": 10,
          "minutes": 100,
          "next": "two",
          "feedback": "未核准版本仍不足以完成品質交接。",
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
    "prematerial": {
      "title": "先備料的代價",
      "scene": "供應鏈已依暫定版本安排部分物料，但發現正式條件可能不同。物料不能自行替代；需依程序評估既有安排並核准正確版本。",
      "choices": [
        {
          "text": "保留可安全使用的準備，依程序評估其餘安排，同步核准製程與品質規格。",
          "anger": 5,
          "minutes": 220,
          "next": "approved",
          "feedback": "不相容安排已處理，正式版本及檢驗規格核准。",
          "grant": [
            "tech",
            "quality"
          ],
          "drop": [],
          "effects": {
            "anger": 5,
            "pressure": -13,
            "collaboration": 21,
            "confidence": 44
          }
        },
        {
          "text": "先完成製程正式核准並處理不相容安排，再確認品質。",
          "anger": 4,
          "minutes": 150,
          "next": "qualitywait",
          "feedback": "製程版本核准，品質規格尚待確認。",
          "grant": [
            "tech"
          ],
          "drop": [],
          "effects": {
            "anger": 4,
            "pressure": -9,
            "collaboration": 9,
            "confidence": 20
          }
        },
        {
          "text": "繼續依暫定版本準備，等正式版本再調整。",
          "anger": 11,
          "minutes": 180,
          "next": "mismatch",
          "feedback": "版本差異造成額外重工。",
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
    "qualitywait": {
      "title": "製程已定，品質仍有缺口",
      "scene": "正式製程版本已核准，品質窗口發現檢驗方法尚有一項須對應確認。供應鏈可以做不依版本的準備，但不得視為正式就緒。",
      "choices": [
        {
          "text": "協同品質依正式版本核對檢驗方法，完成核准。",
          "anger": 1,
          "minutes": 120,
          "next": "aligned",
          "feedback": "對應檢驗規格核准完成。",
          "grant": [
            "quality"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -9,
            "collaboration": 12,
            "confidence": 27
          }
        },
        {
          "text": "安排品質確認，同步保留供應鏈可平行的準備，完成正式規格核准。",
          "anger": 2,
          "minutes": 150,
          "next": "approved",
          "feedback": "品質核准及可平行準備完成。",
          "grant": [
            "quality"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -9,
            "collaboration": 12,
            "confidence": 24
          }
        },
        {
          "text": "以製程已核准為由，先要求品質簽收草稿。",
          "anger": 10,
          "minutes": 60,
          "next": "qualityreject",
          "feedback": "品質拒絕未確認的檢驗方法。",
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
    "qualityreject": {
      "title": "簽收不等於核准",
      "scene": "品質窗口明確拒絕把尚未確認的檢驗方法列為正式規格。製程版本仍有效，無須重做，但缺少品質核准。",
      "choices": [
        {
          "text": "保留正式製程版本，補齊檢驗方法確認及品質核准。",
          "anger": 3,
          "minutes": 150,
          "next": "aligned",
          "feedback": "品質缺口已補齊。",
          "grant": [
            "quality"
          ],
          "drop": [],
          "effects": {
            "anger": 3,
            "pressure": -4,
            "collaboration": 8,
            "confidence": 24
          }
        },
        {
          "text": "請品質與製造共同驗證檢驗方法，再依程序核准。",
          "anger": 4,
          "minutes": 180,
          "next": "approved",
          "feedback": "品質核准完成。",
          "grant": [
            "quality"
          ],
          "drop": [],
          "effects": {
            "anger": 4,
            "pressure": -9,
            "collaboration": 12,
            "confidence": 27
          }
        },
        {
          "text": "再請各部門主管確認是否可先使用草稿。",
          "anger": 9,
          "minutes": 90,
          "next": "qualitywait",
          "feedback": "程序要求未改變，仍缺正式品質核准。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 19,
            "pressure": 14,
            "collaboration": -20,
            "confidence": -22
          }
        }
      ]
    },
    "aligned": {
      "title": "正式版本終於一致",
      "scene": "研發、製造、品質均確認相同的正式版本與驗收條件。供應鏈說原先安排的物料和支援人力還需核對。",
      "choices": [
        {
          "text": "依正式版本核實物料、設備時段、支援人力及試產計畫。",
          "anger": 1,
          "minutes": 180,
          "next": "ready",
          "feedback": "資源與試產條件均正式確認。",
          "grant": [
            "resources"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -9,
            "collaboration": 18,
            "confidence": 8
          }
        },
        {
          "text": "先核對物料，再與製造及品質確認試產時段和人力。",
          "anger": 2,
          "minutes": 220,
          "next": "rescheck",
          "feedback": "物料、設備及人員安排均已確認。",
          "grant": [
            "resources"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -9,
            "collaboration": 18,
            "confidence": 11
          }
        },
        {
          "text": "沿用供應鏈原排程，先通知各部門準備試產。",
          "anger": 8,
          "minutes": 100,
          "next": "resourcegap",
          "feedback": "原排程與新版需求不符。",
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
          "text": "按正式版本安排物料，但只暫訂試產人力。",
          "anger": 5,
          "minutes": 100,
          "next": "resourcegap",
          "feedback": "物料可用，支援時段仍未正式確認。",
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
    "approved": {
      "title": "核准文件不等於量產準備",
      "scene": "正式製程條件與檢驗規格已核准。現在要讓供應鏈、製造及品質真正依同一版本安排試產資源。",
      "choices": [
        {
          "text": "同步核對正式物料、設備與人力時段，確認試產計畫。",
          "anger": 1,
          "minutes": 170,
          "next": "ready",
          "feedback": "資源與試產條件已確認。",
          "grant": [
            "resources"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -9,
            "collaboration": 22,
            "confidence": 11
          }
        },
        {
          "text": "先完成物料核對，再安排各方相容時段。",
          "anger": 2,
          "minutes": 220,
          "next": "rescheck",
          "feedback": "各方資源正式就緒。",
          "grant": [
            "resources"
          ],
          "drop": [],
          "effects": {
            "anger": 2,
            "pressure": -9,
            "collaboration": 18,
            "confidence": 11
          }
        },
        {
          "text": "把已核准文件發給各方，要求照原日期準備。",
          "anger": 9,
          "minutes": 100,
          "next": "resourcegap",
          "feedback": "發文件沒有確認資源是否可用。",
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
          "text": "先保留試產時段，確認正式物料與品質人力後再定案。",
          "anger": 3,
          "minutes": 200,
          "next": "rescheck",
          "feedback": "已確認相容的物料及支援時段。",
          "grant": [
            "resources"
          ],
          "drop": [],
          "effects": {
            "anger": 3,
            "pressure": -9,
            "collaboration": 18,
            "confidence": 8
          }
        }
      ]
    },
    "resourcegap": {
      "title": "試產日到了，人卻不齊",
      "scene": "供應鏈能提供正式版本所需物料，但品質人員與另一項工作撞期。設備時段仍可調整。正式製程與品質規格已核准，不必重做。",
      "choices": [
        {
          "text": "協調替代時段，核對所有資源與正式版本一致。",
          "anger": 3,
          "minutes": 160,
          "next": "ready",
          "feedback": "資源衝突解決，試產條件已確認。",
          "grant": [
            "resources"
          ],
          "drop": [],
          "effects": {
            "anger": 3,
            "pressure": -9,
            "collaboration": 18,
            "confidence": 11
          }
        },
        {
          "text": "帶具體衝突與影響方案，取得必要資源決策並落實。",
          "anger": 4,
          "minutes": 180,
          "next": "rescheck",
          "feedback": "資源獲正式安排。",
          "grant": [
            "resources"
          ],
          "drop": [],
          "effects": {
            "anger": 4,
            "pressure": -9,
            "collaboration": 18,
            "confidence": 8
          }
        },
        {
          "text": "維持原時段，要求品質窗口自己解決。",
          "anger": 10,
          "minutes": 140,
          "next": "resourceagain",
          "feedback": "品質支援仍未確認，試產時段再次流失。",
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
    "resourceagain": {
      "title": "空著的試產時段",
      "scene": "設備空出來了，品質人員還在另一項已承諾工作。你不能把設備到位當成整體就緒。",
      "choices": [
        {
          "text": "重新協調相容時段及所有正式資源。",
          "anger": 4,
          "minutes": 150,
          "next": "ready",
          "feedback": "正式資源到位。",
          "grant": [
            "resources"
          ],
          "drop": [],
          "effects": {
            "anger": 4,
            "pressure": -4,
            "collaboration": 18,
            "confidence": 8
          }
        },
        {
          "text": "提出資源優先順序與影響，取得決策後落實。",
          "anger": 5,
          "minutes": 180,
          "next": "rescheck",
          "feedback": "正式資源安排完成。",
          "grant": [
            "resources"
          ],
          "drop": [],
          "effects": {
            "anger": 5,
            "pressure": -9,
            "collaboration": 18,
            "confidence": 8
          }
        },
        {
          "text": "再保留原時段，等人員自行到位。",
          "anger": 9,
          "minutes": 120,
          "next": "resourcegap",
          "feedback": "衝突仍然存在。",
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
    "ready": {
      "title": "試產才是真正的交接測試",
      "scene": "正式版本、檢驗規格、物料與人力均已確認。四方安排代表性試產；需要依核准條件驗證品質、製程可執行性與交接紀錄。",
      "choices": [
        {
          "text": "依核准計畫完成代表性試產，核對全項驗收與交接紀錄。",
          "anger": 1,
          "minutes": 480,
          "next": "pass",
          "feedback": "試產完成，全部約定驗收條件通過。",
          "grant": [
            "pilot"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -9,
            "collaboration": 7,
            "confidence": 45
          }
        },
        {
          "text": "先執行小規模受控試跑，再完成約定代表性試產及驗收。",
          "anger": 3,
          "minutes": 600,
          "next": "passdetail",
          "feedback": "完整代表性驗收通過，額外試跑紀錄已保留。",
          "grant": [
            "pilot"
          ],
          "drop": [],
          "effects": {
            "anger": 3,
            "pressure": -9,
            "collaboration": 7,
            "confidence": 45
          }
        },
        {
          "text": "各部門文件都已核准，直接將試產列為完成。",
          "anger": 12,
          "minutes": 45,
          "next": "unverified",
          "feedback": "沒有實際試產驗收證據。",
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
          "text": "先只確認製造產出，再補品質與交接紀錄。",
          "anger": 6,
          "minutes": 300,
          "next": "partialpilot",
          "feedback": "製造試跑有產出，但品質及整體驗收尚未完成。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 13,
            "pressure": 9,
            "collaboration": -4,
            "confidence": -22
          }
        }
      ]
    },
    "rescheck": {
      "title": "資源已就緒，下一步不是宣布完成",
      "scene": "正式物料、設備與支援時段均已核實。四方已對齊準備條件，但尚未完成實際試產。",
      "choices": [
        {
          "text": "依核准計畫完成代表性試產及完整驗收。",
          "anger": 1,
          "minutes": 480,
          "next": "pass",
          "feedback": "約定驗收條件通過。",
          "grant": [
            "pilot"
          ],
          "drop": [],
          "effects": {
            "anger": 1,
            "pressure": -9,
            "collaboration": 7,
            "confidence": 45
          }
        },
        {
          "text": "分段驗證後完成代表性試產及全部驗收。",
          "anger": 3,
          "minutes": 580,
          "next": "passdetail",
          "feedback": "試產與完整驗收完成。",
          "grant": [
            "pilot"
          ],
          "drop": [],
          "effects": {
            "anger": 3,
            "pressure": 5,
            "collaboration": 7,
            "confidence": 45
          }
        },
        {
          "text": "把已確認資源當成量產準備驗收結果。",
          "anger": 10,
          "minutes": 40,
          "next": "unverified",
          "feedback": "資源到位不是實際驗收。",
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
          "text": "先確認製造產出，其他驗收稍後補做。",
          "anger": 6,
          "minutes": 300,
          "next": "partialpilot",
          "feedback": "只有部分試產證據。",
          "grant": [],
          "drop": [],
          "effects": {
            "anger": 13,
            "pressure": 9,
            "collaboration": -4,
            "confidence": -4
          }
        }
      ]
    },
    "unverified": {
      "title": "四個勾選不能代替試產",
      "scene": "審查時品質窗口問實際驗收紀錄在哪裡。四方準備工作完成，但還不能證明整體流程可執行。",
      "choices": [
        {
          "text": "按核准計畫完成代表性試產及全項驗收。",
          "anger": 4,
          "minutes": 480,
          "next": "pass",
          "feedback": "整體試產與驗收已完成。",
          "grant": [
            "pilot"
          ],
          "drop": [],
          "effects": {
            "anger": 4,
            "pressure": -9,
            "collaboration": 7,
            "confidence": 45
          }
        },
        {
          "text": "分段驗證後完成代表性試產及正式驗收。",
          "anger": 5,
          "minutes": 600,
          "next": "passdetail",
          "feedback": "驗收資料完整。",
          "grant": [
            "pilot"
          ],
          "drop": [],
          "effects": {
            "anger": 5,
            "pressure": 5,
            "collaboration": 7,
            "confidence": 45
          }
        },
        {
          "text": "先請各部門簽名保證準備完成。",
          "anger": 10,
          "minutes": 90,
          "next": "partialpilot",
          "feedback": "簽名仍不能代替試產，僅能取得部分紀錄。",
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
    "partialpilot": {
      "title": "有產出，不代表可以量產",
      "scene": "目前只有部分準備或試跑紀錄，缺少完整的品質驗收及跨部門交接證據。先前正式核准與資源成果仍有效。",
      "choices": [
        {
          "text": "補做約定範圍的代表性試產與品質驗收，整合完整紀錄。",
          "anger": 4,
          "minutes": 360,
          "next": "pass",
          "feedback": "完整驗收通過。",
          "grant": [
            "pilot"
          ],
          "drop": [],
          "effects": {
            "anger": 4,
            "pressure": -4,
            "collaboration": 7,
            "confidence": 45
          }
        },
        {
          "text": "請四方共同驗證缺漏，完成代表性試產並核對全部條件。",
          "anger": 3,
          "minutes": 420,
          "next": "passdetail",
          "feedback": "完整驗收及交接紀錄已取得。",
          "grant": [
            "pilot"
          ],
          "drop": [],
          "effects": {
            "anger": 3,
            "pressure": -9,
            "collaboration": 11,
            "confidence": 45
          }
        },
        {
          "text": "先用已有產出或簽收紀錄宣布準備完成。",
          "anger": 10,
          "minutes": 45,
          "next": "unverified",
          "feedback": "尚未達到共同驗收條件。",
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
    "pass": {
      "title": "共同成果終於出現",
      "scene": "代表性試產通過全部約定驗收條件，正式版本、品質規格與資源安排一致。剩下的是正式量產準備審查與交接，不是直接宣布正式量產。",
      "choices": [
        {
          "text": "提交四方一致的驗收證據、責任及正式量產前的決策事項，完成共同審查。",
          "anger": 0,
          "minutes": 60,
          "next": "done",
          "feedback": "量產準備審查已正式完成。",
          "grant": [
            "deliver"
          ],
          "drop": [],
          "ending": "四方在同一份驗收紀錄上確認結果。",
          "effects": {
            "anger": 0,
            "pressure": -9,
            "collaboration": 16,
            "confidence": 23
          }
        },
        {
          "text": "安排短會讓各方確認共同驗收及接收責任，提交整體結論。",
          "anger": 1,
          "minutes": 90,
          "next": "done",
          "feedback": "共同成果已正式交付。",
          "grant": [
            "deliver"
          ],
          "drop": [],
          "ending": "主管取得可執行的量產準備結論。",
          "effects": {
            "anger": 1,
            "pressure": -9,
            "collaboration": 16,
            "confidence": 23
          }
        },
        {
          "text": "請各部門分別向主管回報自己完成的工作。",
          "anger": 8,
          "minutes": 60,
          "next": "handoff",
          "feedback": "個別成果已完成，但整體交接仍缺結論。",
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
    "passdetail": {
      "title": "額外驗證的成果",
      "scene": "分段試跑及代表性試產均已完成，品質與製造確認同一驗收結果。供應鏈及研發的正式交接也有紀錄。",
      "choices": [
        {
          "text": "整合全部驗收證據，完成共同量產準備審查與正式交接。",
          "anger": 0,
          "minutes": 75,
          "next": "done",
          "feedback": "完整成果正式交付。",
          "grant": [
            "deliver"
          ],
          "drop": [],
          "ending": "各方確認共同目標及正式量產前待決策事項。",
          "effects": {
            "anger": 0,
            "pressure": -9,
            "collaboration": 16,
            "confidence": 23
          }
        },
        {
          "text": "安排四方共同確認驗收紀錄及正式交付。",
          "anger": 1,
          "minutes": 90,
          "next": "done",
          "feedback": "共同成果已確認。",
          "grant": [
            "deliver"
          ],
          "drop": [],
          "ending": "所有約定準備事項已有可核實的證據。",
          "effects": {
            "anger": 1,
            "pressure": -9,
            "collaboration": 16,
            "confidence": 23
          }
        },
        {
          "text": "將額外測試報告交出，但不整理整體準備結論。",
          "anger": 7,
          "minutes": 50,
          "next": "handoff",
          "feedback": "證據存在，仍缺整體結論。",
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
    "handoff": {
      "title": "每個部門都說完成了",
      "scene": "主管收到各部門的資料，再次問：「所以我們現在能不能進入正式量產？」所有驗收證據都已取得，但你還沒有交付整合後的準備結論。",
      "choices": [
        {
          "text": "確認各方共同驗收，整合正式版本、資源、試產結果及待決策事項後交付。",
          "anger": 3,
          "minutes": 75,
          "next": "done",
          "feedback": "共同成果正式交付。",
          "grant": [
            "deliver"
          ],
          "drop": [],
          "ending": "你終於交付了能讓整個團隊往前走的結論。",
          "effects": {
            "anger": 3,
            "pressure": -9,
            "collaboration": 16,
            "confidence": 23
          }
        },
        {
          "text": "直接安排短會，四方核對共同結論與接收責任。",
          "anger": 4,
          "minutes": 90,
          "next": "done",
          "feedback": "共同審查與交接完成。",
          "grant": [
            "deliver"
          ],
          "drop": [],
          "ending": "四方對齊同一個量產準備結論。",
          "effects": {
            "anger": 4,
            "pressure": -9,
            "collaboration": 16,
            "confidence": 23
          }
        },
        {
          "text": "再請每個部門補一份個別完成報告。",
          "anger": 9,
          "minutes": 90,
          "next": "handoffagain",
          "feedback": "資料增加，整體結論仍未形成。",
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
    "handoffagain": {
      "title": "第五份報告也沒有答案",
      "scene": "主管桌上多了幾份報告。每個部門的工作看起來都很好，但共同驗收結論仍未交付。\n\n第五份報告送到了，主管還在等第一個完整答案。",
      "choices": [
        {
          "text": "使用已取得的完整證據，正式完成共同審查與交接。",
          "anger": 4,
          "minutes": 75,
          "next": "done",
          "feedback": "整體成果正式交付。",
          "grant": [
            "deliver"
          ],
          "drop": [],
          "ending": "團隊不再各自宣告成功，而是完成共同目標。",
          "effects": {
            "anger": 4,
            "pressure": -9,
            "collaboration": 16,
            "confidence": 20
          }
        },
        {
          "text": "再要求各部門自己整理個別結論。",
          "anger": 9,
          "minutes": 100,
          "next": "handoff",
          "feedback": "整體結論仍由你負責。",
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
    }
  },
  "endingText": "各部門不再只回報個別完成。研發、製造、品質及供應鏈以同一正式版本完成準備、代表性試產及共同驗收，正式交付量產準備審查結果。是否進入正式量產仍依公司正式授權程序決定。分工可以分開，但成功不能分開。",
  "note": "虛構教學情境；時間、怒氣及流程細節為遊戲設定，不代表實際公司或產業放行規範。",
  "validation": {
    "method": "bounded breadth-first state exploration using equivalent transition logic; not exhaustive if capped",
    "testedStates": 100000,
    "exhaustive": false,
    "reachedNodes": 24,
    "totalNodes": 24,
    "outcomes": {
      "win": 15075,
      "conditional": 2986
    },
    "examples": {
      "win": {
        "metrics": {
          "anger": 47,
          "pressure": 28,
          "collaboration": 84,
          "confidence": 91
        },
        "flags": 7
      },
      "conditional": {
        "metrics": {
          "anger": 57,
          "pressure": 35,
          "collaboration": 82,
          "confidence": 76
        },
        "flags": 7
      }
    },
    "storyGraphPreserved": true
  },
  "initialMetrics": {
    "anger": 40,
    "pressure": 48,
    "collaboration": 38,
    "confidence": 42
  },
  "thresholds": {
    "anger": 100,
    "pressure": 100,
    "collaboration": 60,
    "confidence": 80
  }
};
