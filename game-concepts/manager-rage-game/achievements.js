(function(root){"use strict";
const catalog={
  "CH01": [
    {
      "id": "CH01-detective",
      "name": "名偵探報告",
      "description": "真正的答案，藏在每一筆數字的來源裡。",
      "rule": {
        "mode": "any",
        "visits": [
          "fix_path2"
        ],
        "avoid": [
          "fix_path3",
          "fix_path3_again"
        ]
      }
    },
    {
      "id": "CH01-team",
      "name": "一個都不能少",
      "description": "最早完成自己工作的人，也能成為團隊最後成功的關鍵。",
      "rule": {
        "mode": "all",
        "visits": [
          "plan_path2",
          "fix_path2"
        ],
        "avoid": []
      }
    },
    {
      "id": "CH01-review",
      "name": "最後一道防線",
      "description": "在報告抵達會議室之前，沒有任何章節逃過你的眼睛。",
      "rule": {
        "mode": "any",
        "visits": [
          "review_path1",
          "review_path2"
        ],
        "avoid": [
          "review_path3",
          "review_path3_again",
          "review_path4",
          "review_path4_again"
        ]
      }
    }
  ],
  "CH02": [
    {
      "id": "CH02-call",
      "name": "不再等待",
      "description": "有時候，解決問題只需要從另一種溝通方式開始。",
      "rule": {
        "mode": "any",
        "visits": [
          "start_path1"
        ],
        "avoid": []
      }
    },
    {
      "id": "CH02-sync",
      "name": "三方同步",
      "description": "每個人的時間都很寶貴，找到彼此能夠配合的交集。",
      "rule": {
        "mode": "all",
        "visits": [
          "dependency_path1",
          "verify_path1"
        ],
        "avoid": []
      }
    },
    {
      "id": "CH02-alternative",
      "name": "柳暗花明",
      "description": "原本的路走不通，不代表目的地無法抵達。",
      "rule": {
        "mode": "any",
        "visits": [
          "authority_path2"
        ],
        "avoid": []
      }
    }
  ],
  "CH03": [
    {
      "id": "CH03-adoption",
      "name": "人人都會用",
      "description": "真正好用的流程，不需要設計者一直站在旁邊。",
      "rule": {
        "mode": "any",
        "visits": [
          "adopt_path2"
        ],
        "avoid": []
      }
    },
    {
      "id": "CH03-numbers",
      "name": "數字會說話",
      "description": "改善前與改善後，留下的不只是兩張不同的畫面。",
      "rule": {
        "mode": "any",
        "visits": [
          "measure_path2"
        ],
        "avoid": []
      }
    },
    {
      "id": "CH03-improvement",
      "name": "沒有最好，只有更好",
      "description": "第一次改善的結果，也可能是下一次改善的起點。",
      "rule": {
        "mode": "any",
        "visits": [
          "improve_path1",
          "improve_path2"
        ],
        "avoid": [
          "improve_path3",
          "improve_path3_again",
          "improve_path4",
          "improve_path4_again"
        ]
      }
    }
  ],
  "CH04": [
    {
      "id": "CH04-trend",
      "name": "見微知著",
      "description": "別人看到的是一批產品，你看到的是正在形成的趨勢。",
      "rule": {
        "mode": "any",
        "visits": [
          "start_path1",
          "start_path2"
        ],
        "avoid": []
      }
    },
    {
      "id": "CH04-control",
      "name": "防患未然",
      "description": "不必等到所有答案都找到，才能阻止問題繼續擴大。",
      "rule": {
        "mode": "any",
        "visits": [
          "contain_path1",
          "contain_path2"
        ],
        "avoid": [
          "risk_path3",
          "risk_path3_again",
          "contain_path3",
          "contain_path3_again",
          "contain_path4",
          "contain_path4_again"
        ]
      }
    },
    {
      "id": "CH04-watch",
      "name": "風險守門員",
      "description": "一次好轉令人安心，持續受控才值得信任。",
      "rule": {
        "mode": "any",
        "visits": [
          "verify_path2"
        ],
        "avoid": [
          "monitor_path3",
          "monitor_path3_again",
          "monitor_path4",
          "monitor_path4_again"
        ]
      }
    }
  ],
  "CH05": [
    {
      "id": "CH05-goal",
      "name": "同一個終點",
      "description": "四個部門不需要四種成功，只需要一個共同的成果。",
      "rule": {
        "mode": "any",
        "visits": [
          "gap"
        ],
        "avoid": [
          "calendar",
          "waiting"
        ]
      }
    },
    {
      "id": "CH05-handoff",
      "name": "無縫接力",
      "description": "交棒的價值，在於下一個人真的接得住。",
      "rule": {
        "mode": "any",
        "visits": [
          "aligned"
        ],
        "avoid": [
          "mismatch",
          "prematerial",
          "qualityreject"
        ]
      }
    },
    {
      "id": "CH05-pilot",
      "name": "紙上談兵終結者",
      "description": "所有文件上的勾選，最終都要接受現場的考驗。",
      "rule": {
        "mode": "any",
        "visits": [
          "passdetail"
        ],
        "avoid": [
          "unverified",
          "partialpilot"
        ]
      }
    }
  ],
  "CH06": [
    {
      "id": "CH06-meeting",
      "name": "會議終結者",
      "description": "真正有效的會議，結束時不只留下下一次會議的時間。",
      "rule": {
        "mode": "all",
        "visits": [
          "criteria",
          "parallel"
        ],
        "avoid": [
          "moremeeting",
          "reopen",
          "reopenAgain"
        ]
      }
    },
    {
      "id": "CH06-evidence",
      "name": "不靠感覺",
      "description": "一個盒子的價值，不能只用眼睛衡量。",
      "rule": {
        "mode": "any",
        "visits": [
          "results"
        ],
        "avoid": [
          "missing",
          "missingFactory",
          "factorygap"
        ]
      }
    },
    {
      "id": "CH06-tradeoff",
      "name": "求同存異",
      "description": "不必讓所有人喜歡同一個答案，也能找到大家可以執行的結論。",
      "rule": {
        "mode": "any",
        "visits": [
          "routeA",
          "routeB"
        ],
        "avoid": [
          "vote",
          "reopen",
          "reopenAgain"
        ]
      }
    }
  ],
  "CH07": [
    {
      "id": "CH07-autonomy",
      "name": "無人駕駛",
      "description": "主管的行事曆排滿了，團隊的工作卻沒有停下來。",
      "rule": {
        "mode": "all",
        "visits": [
          "parallel",
          "options"
        ],
        "avoid": [
          "wait",
          "waitAgain",
          "scopeWait",
          "delegateAgain",
          "prepGap"
        ]
      }
    },
    {
      "id": "CH07-authority",
      "name": "借力使力",
      "description": "真正的授權，是在需要的時候找對人，決定對的事。",
      "rule": {
        "mode": "any",
        "visits": [
          "approvedSlot"
        ],
        "avoid": [
          "overreach",
          "conflict",
          "lateConflict"
        ]
      }
    },
    {
      "id": "CH07-alternative",
      "name": "另闢蹊徑",
      "description": "不必搶走別人的道路，也能抵達自己的目的地。",
      "rule": {
        "mode": "any",
        "visits": [
          "slot"
        ],
        "avoid": [
          "overreach",
          "conflict",
          "lateConflict"
        ]
      }
    }
  ],
  "CH08": [
    {
      "id": "CH08-insight",
      "name": "看穿數字",
      "description": "當所有人都在慶祝成長，你卻看見了另一個方向。",
      "rule": {
        "mode": "any",
        "visits": [
          "cause",
          "causeAlt"
        ],
        "avoid": [
          "outputOnly",
          "average"
        ]
      }
    },
    {
      "id": "CH08-root",
      "name": "追根究柢",
      "description": "兩個數字一起變動，不代表其中一個就是答案。",
      "rule": {
        "mode": "any",
        "visits": [
          "impactAlt"
        ],
        "avoid": [
          "assumption",
          "generic"
        ]
      }
    },
    {
      "id": "CH08-action",
      "name": "從數字到行動",
      "description": "最有價值的報告，是讀完之後知道下一步該做什麼。",
      "rule": {
        "mode": "any",
        "visits": [
          "finalA",
          "finalB",
          "finalC"
        ],
        "avoid": [
          "priorityGap",
          "overclaim",
          "verifyA",
          "verifyB",
          "verifyC",
          "handoffA",
          "handoffB",
          "handoffC"
        ]
      }
    }
  ]
,
"CH09":[{"id":"CH09-candor","name":"忠言不必逆耳","description":"真正有力量的意見，不需要提高音量。","rule":{"mode":"all","visits":["early","facts","matrix"],"avoid":["hide","fabricate"]}},{"id":"CH09-context","name":"另一半的拼圖","description":"你所看見的事實，並不是故事的全部。","rule":{"mode":"all","visits":["business","purpose"],"avoid":[]}},{"id":"CH09-third","name":"第三條路","description":"當所有人都以為只能二選一，你找到了另一個答案。","rule":{"mode":"all","visits":["matrix","approvedSplit"],"avoid":["overreach"]}}]
},titles={"CH09":"主管的決策有問題","CH01":"消失的工作進度","CH02":"永遠等不到的回覆","CH03":"你確定已經完成了嗎？","CH04":"這個風險為什麼現在才說？","CH05":"到底誰在負責？","CH06":"討論了半天，沒有結論","CH07":"主管不在就不會做事？","CH08":"數據都有了，然後呢？"},key="design-playground.workplace-decision.achievements.v1",format="workplace-decision-achievements",schema=1;
const valid=new Set(Object.values(catalog).flat().map(x=>x.id));
function evaluate(d,s){if(!s||s.result!=="win"||!d.required.every(f=>s.flags.includes(f)))return [];const path=new Set(s.history.map(h=>h.next));return (catalog[d.id]||[]).filter(a=>!a.rule.avoid.some(x=>path.has(x))&&(a.rule.mode==="all"?a.rule.visits.every(x=>path.has(x)):a.rule.visits.some(x=>path.has(x)))).map(a=>a.id);}
function normalize(obj){if(!obj||obj.format!==format||obj.schema!==schema||!Array.isArray(obj.unlocked)||obj.unlocked.length>10000||obj.unlocked.some(x=>typeof x!=="string"||!valid.has(x)))throw Error("不支援的成就存檔格式或獎盃編號。");return [...new Set(obj.unlocked)].sort();}
let memory=[];function read(){try{const raw=root.localStorage.getItem(key);if(raw===null)return {ids:memory.slice(),persistent:true};const ids=normalize(JSON.parse(raw));memory=[...new Set([...memory,...ids])].sort();return {ids:memory.slice(),persistent:true};}catch(e){return {ids:memory.slice(),persistent:false};}}
function merge(ids){const before=read();memory=[...new Set([...before.ids,...ids.filter(x=>valid.has(x))])].sort();try{root.localStorage.setItem(key,JSON.stringify({format,schema,unlocked:memory}));return {ids:memory.slice(),persistent:true};}catch(e){return {ids:memory.slice(),persistent:false};}}
function award(d,s){const before=read(),earned=evaluate(d,s),after=earned.length?merge(earned):before;return {earned,newly:earned.filter(x=>!before.ids.includes(x)),collected:after.ids,persistent:after.persistent};}
function exportSave(){return JSON.stringify({format,schema,unlocked:read().ids},null,2);}
function importSave(raw){if(typeof raw!=="string"||raw.length>100000)throw Error("存檔太大或格式錯誤。");return merge(normalize(JSON.parse(raw)));}
root.Achievements={catalog,titles,evaluate,read,award,exportSave,importSave,key};
})(typeof window!=="undefined"?window:globalThis);