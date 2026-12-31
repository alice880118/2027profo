/* DEXLESS iOS demo: screens are exported from the Figma file, live parts are HTML. All data is simulated. */
(()=>{
const box=document.getElementById('apdemo');if(!box)return;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const I={"chev": "<img src=\"app/ic/chev.svg\" width=\"14\" height=\"14\" alt=\"\" draggable=\"false\">", "chev2": "<img src=\"app/ic/chev2.svg\" width=\"14\" height=\"14\" alt=\"\" draggable=\"false\">", "box": "<img src=\"app/ic/box.svg\" width=\"20\" height=\"20\" alt=\"\" draggable=\"false\">", "car": "<img src=\"app/ic/car.svg\" width=\"16\" height=\"16\" alt=\"\" draggable=\"false\">", "car2": "<img src=\"app/ic/car2.svg\" width=\"16\" height=\"16\" alt=\"\" draggable=\"false\">", "bars": "<img src=\"app/ic/bars.svg\" width=\"20\" height=\"20\" alt=\"\" draggable=\"false\">", "right": "<img src=\"app/ic/right.svg\" width=\"14\" height=\"14\" alt=\"\" draggable=\"false\">", "spark": "<img src=\"app/ic/spark.svg\" width=\"16\" height=\"16\" alt=\"\" draggable=\"false\">", "warn": "<img src=\"app/ic/warn.svg\" width=\"15\" height=\"15\" alt=\"\" draggable=\"false\">", "x": "<img src=\"app/ic/x.svg\" width=\"24\" height=\"24\" alt=\"\" draggable=\"false\">", "fire": "<img src=\"app/ic/fire.svg\" width=\"18\" height=\"18\" alt=\"\" draggable=\"false\">", "add": "<img src=\"app/ic/add.svg\" width=\"32\" height=\"32\" alt=\"\" draggable=\"false\">", "send": "<img src=\"app/ic/send.svg\" width=\"32\" height=\"32\" alt=\"\" draggable=\"false\">", "candle": "", "doc": ""};
const el=(h)=>{const t=document.createElement('template');t.innerHTML=h.trim();return t.content.firstElementChild};
const f1=n=>n.toLocaleString('en-US',{minimumFractionDigits:1,maximumFractionDigits:1});
const f2=n=>n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
const sg=n=>(n<0?'-':'+')+f2(Math.abs(n));
const T=(z,e)=>`<span class="z" lang="zh-Hant">${z}</span><span class="e" lang="en">${e}</span>`;

/* ---------- screens ---------- */
// img screens: h = image height, top = fixed header, bar = tab index, hs = [x,y,w,h,label,action]
const MK=[[8,62,80,42,'Markets','go:markets'],[90,62,76,42,'Funding','go:funding'],[170,62,64,42,'Signal','go:signal']];
const PF=[[56,60,176,36,'Switch account','sheet:sacct'],[342,60,42,36,'My trades','sheet:mytr'],[108,300,76,78,'Withdraw','go:withdraw'],[204,300,76,78,'Transfer','go:transfer'],[10,398,58,40,'Assets','go:assets'],[70,398,64,40,'Position','go:position'],[138,398,100,40,'Performance','go:perf'],[14,300,76,78,'Deposit','go:deposit'],[298,300,70,78,'Swap','go:swap'],[10,64,40,40,'Feature center','go:feature']];
const HOME=(o)=>[[10,56,34,40,'Feature center','go:feature'],[46,56,36,40,'Switch account','sheet:sacct'],[196,56,86,40,'Trade DNA','go:chat'],[342,56,40,40,'Notifications','go:notif'],
 [272,148+o,102,36,'Add funds','go:deposit'],[34,234+o,58,80,'Points','go:points'],[122,234+o,58,80,'Vaults','go:vaults'],[209,234+o,58,80,'Swap','go:swap'],[297,234+o,58,80,'Airdrop','go:airdrop'],
 [16,330+o,358,80,'Points System','go:points'],[16,452+o,172,86,'Trade BTC','go:trade'],[254,666+o,120,36,'New Analysis','brief'],
 [270,794+o,90,30,'View more insight','go:stats'],[32,950+o,326,110,'Main cause','ask:cause'],[32,1078+o,158,36,'Set size limit','limit'],[198,1078+o,160,36,'Ask Trade DNA','ask:cause'],
 [10,1156+o,108,36,'Behavior Stats','dna:home'],[122,1156+o,106,36,'Health Details','dna:health'],[231,1156+o,112,36,'Market Regime','dna:regime']];
const FT=[[12,112,62,36,'Deposit','tab:deposit'],[80,112,72,36,'Withdraw','tab:withdraw'],[158,112,68,36,'Transfer','tab:transfer']];
const FC=[[276,64,34,36,'Scan QR code','go:scan'],[312,64,34,36,'Support','go:support'],[348,64,34,36,'Language','sheet:lang']];
const BK=(a='back')=>[4,60,44,44,'Back',a];
const SC={
 on1:{h:844,hs:[[16,479,358,44,'Connect Wallet','go:on2'],[16,579,358,44,'Continue with Email','mail']]},
 on2:{h:844,hs:[[16,680,358,40,'Apply','go:on3'],[16,732,358,40,'Skip for Now','go:on3']]},
 on3:{h:844,hs:[[16,680,358,40,'Continue, step 1 of 2','go:on4'],[16,732,358,40,'Disconnect wallet','go:on1']]},
 on4:{h:844,hs:[[16,680,358,40,'Continue, step 2 of 2','fundin'],[16,732,358,40,'Disconnect wallet','go:on1']]},
 on5:{h:844,hs:[[16,680,358,40,'Approve and Deposit','go:on6'],[16,732,358,40,'I’ll deposit later','go:on6']]},
 on6:{h:844,hs:[[16,680,358,40,'Meet your agent','go:chat'],[16,732,358,40,'Look around first','go:home']]},
 home:{h:1784,top:104,bar:0,tick:1,hs:[...HOME(0),[284,1336,92,34,'View more stats','go:stats']],px:[28,489,70,20,'#0f0f0f']},
 health:{h:1603,top:100,bar:0,tick:1,hs:HOME(-8),px:[28,481,70,20,'#0f0f0f']},
 regime:{h:1839,top:100,bar:0,tick:1,hs:HOME(-8),px:[28,481,70,20,'#0f0f0f']},
 stats:{h:842,hs:[BK()]},
 markets:{h:992,top:104,bar:1,tick:1,hs:[...MK,...[325,383,441,499,557,615,673,731,789,847].map((y,i)=>[10,y,370,56,['BTC','MUSDT','MNTUSDT','LABUSDT','ZECUSDT','DOGEUSDT','ETHUSDT','ZECUSDT','DOGEUSDT','ETHUSDT'][i],i?'only':'go:trade'])],px:[196,343,90,22,'#000','r']},
 funding:{h:889,top:104,bar:1,tick:1,hs:[...MK,[84,162,96,38,'Comparison','go:fcomp']]},
 fcomp:{h:844,cut:1,bar:1,hs:[...MK,[12,162,70,38,'Overview','go:funding']]},
 signal:{h:1056,top:104,bar:1,tick:1,hs:[...MK,...[417,667,917].flatMap(y=>[[28,y,162,32,'Trade Now','sig'],[200,y,162,32,'Ask Agent','ask:signal']])]},
 swap:{h:844,cut:1,bar:2,tick:1,hs:[[268,66,52,34,'Trade','go:trade']]},
 referral:{h:1753,top:100,bar:3,tick:1,hs:[[346,54,40,38,'How it works','go:how'],[272,570,112,30,'How it works?','go:how']]},
 assets:{h:1096,top:104,bar:4,tick:1,hs:PF},
 position:{img:'poshead',h:437,top:104,bar:4,tick:1,hs:PF,live:1},
 perf:{h:1248,top:104,bar:4,tick:1,hs:PF},
 deposit:{h:844,hs:[BK(),...FT,[16,196,358,44,'Choose network','sheet:snet'],[16,760,358,36,'Deposit','dep']]},
 points:{img:'board',h:1436,top:104,full:1,hs:[BK(),[16,280,258,34,'Trade now','go:trade'],[280,280,94,34,'Share','sheet:share']]},
 vaults:{h:1634,top:104,full:1,hs:[BK(),[16,592,358,230,'Open Orderly OmniVault','go:vdet']]},
 vdet:{h:1473,top:104,full:1,foot:1,hs:[BK()]},
 airdrop:{h:844,hs:[BK(),[16,752,358,46,'Got it','back']]},
 notif:{h:931,top:104,full:1,hs:[BK(),[96,112,134,36,'Announcements','tab:announce'],[200,338,166,30,'Add margin','go:deposit'],[28,338,166,30,'Reduce position','go:position'],[44,486,86,30,'View signal','go:signal'],[44,710,100,30,'Ask the agent','ask:loss']]},
 feature:{h:844,hs:[BK(),[16,254,114,32,'Deposit','go:deposit'],[36,363,64,74,'Trade DNA','go:chat'],[128,363,60,74,'Trading','go:trade'],[208,363,64,74,'Markets','go:markets'],[292,363,70,74,'Referrals','go:referral'],[30,518,60,74,'Points','go:points'],[120,518,60,74,'Vaults','go:vaults'],[208,518,60,74,'Swap','go:swap'],[298,518,62,74,'Portfolio','go:assets'],[30,618,60,74,'Airdrop','go:airdrop'],...FC,[12,112,366,46,'Account and settings','go:fgen'],[12,188,182,58,'Switch network','sheet:snet'],[200,188,178,58,'Switch account','sheet:sacct'],[138,254,114,32,'Withdraw','go:withdraw'],[260,254,114,32,'Transfer','go:transfer']]},
 withdraw:{h:844,hs:[BK(),...FT,[16,196,358,44,'Choose network','sheet:snet'],[16,760,358,36,'Withdraw','done:Withdrawal simulated: 208.32 USDC']]},
 transfer:{h:844,hs:[BK(),...FT,[16,278,358,44,'Choose network','sheet:snet'],[16,760,358,36,'Transfer','done:Transfer simulated: 208.32 USDC']]},
 scan:{h:844,hs:[BK(),[152,654,86,84,'My QR code','go:receive']]},
 receive:{h:844,hs:[BK(),[16,440,358,40,'Supported networks','sheet:snet'],[16,602,176,34,'Save QR code','say:QR code saved'],[198,602,176,34,'Share QR code','say:Share sheet opened']]},
 announce:{h:844,hs:[BK(),[12,112,80,36,'For you','tab:notif'],[20,188,350,92,'AI Brain now reads your full trading history','go:home']]},
 fgen:{h:844,hs:[BK(),...FC,[80,172,64,36,'Setting','tab:fset'],[14,234,362,40,'Switch account','sheet:sacct'],[14,282,362,40,'API Keys','go:api'],[14,330,362,40,'Brain API Keys','go:api']]},
 fset:{h:844,hs:[BK(),...FC,[12,172,64,36,'General','tab:fgen'],[14,234,362,40,'Language','sheet:lang'],[14,282,362,40,'System upgrade','go:sysup'],[14,378,362,40,'Support','go:support'],[16,758,358,40,'Disconnect wallet','go:on1']]},
 sysup:{h:844,hs:[BK(),...FC]},
 api:{h:844,hs:[BK(),...FC,[16,266,358,36,'Create API key','go:apinew'],...[414,580,746].map(y=>[202,y,174,34,'Delete API key','ask1:del'])]},
 apinew:{h:844,hs:[BK(),[16,760,358,36,'Confirm','done:API key created']]},
 support:{h:844,hs:[BK(),[246,108,130,36,'Forward to team','say:Sent to the support team'],[16,740,358,44,'Ask support','say:Support chat is not in this demo']]},
 hist:{h:844,hs:[BK(),[120,62,150,38,'Switch to fund activity','tab:fund'],[316,112,74,36,'Liquidation','go:liqd'],[350,196,34,28,'Share','sheet:share'],[350,450,34,28,'Share','sheet:share']]},
 fund:{h:844,hs:[BK(),[120,62,150,38,'Switch to trade history','tab:hist']]},
 liqd:{h:844,hs:[BK()]},
 how:{h:456,hs:[BK()]},
 on5b:{h:844,hs:[[16,732,358,40,'Done','go:on6'],[16,440,358,42,'Supported networks','sheet:snet']]},
 ana:{h:1091,top:104,bar:0,hs:[]},
 trade:{bar:2,tick:1},chat:{bar:0,tick:1}
};
const BAR=['home','markets','trade','referral','assets'],BL=['Trade DNA','Markets','Trading','Referrals','Portfolio'];
const TABS=new Set(['home','health','regime','markets','funding','signal','trade','swap','referral','assets','position','perf','chat','fcomp','ana']);

/* ---------- notes and tasks ---------- */
const N={
 on1:['登入頁先說這是做什麼的','Value before setup','錢包和 Email 並列，熟悉 Web3 的人和新手都從同一頁開始。','Wallet and email sit side by side, so crypto natives and newcomers start on the same screen.'],
 on2:['推薦碼可以跳過','The referral code is optional','沒有推薦碼也不會卡住：可以先略過，之後到 Referral 頁再補。','No code, no dead end. Skip it now and add one later on the Referral page.'],
 on3:['先說清楚會發生什麼','Say what is about to happen','很多人看到要簽名就會猶豫，所以先寫明要簽兩次、約 30 秒、不收 gas、資金不會離開錢包。','Signing is where people hesitate, so the screen says it up front: two signatures, about 30 seconds, no gas, and funds stay in the wallet.'],
 on4:['進度看得見','Progress you can see','第一步打勾、第二步亮起，隨時知道還剩幾步。','Step one is checked and step two lights up. You always know how much is left.'],
 on5:['不入金也可以先逛','Funding is not a gate','「I’ll deposit later」讓人先進去看，再決定要不要放錢。','“I’ll deposit later” lets people look around before they commit any money.'],
 on6:['第一個認識的是 Agent','Meet the agent first','開完戶不會直接丟一張圖表給你，Agent 會先帶你走第一步。','Setup does not end on a chart. The agent walks you through what comes next.'],
 home:['首頁先看自己，再看市場','You first, then the market','總資產下面就是行為健康分數和 AI 洞察，固定照結論、主要原因、先做哪一件事的順序講。','Your health score and AI insight sit right under your balance, always in the same order: conclusion, main cause, one thing to do first.'],
 health:['一個分數，五個原因','One score, five reasons','雷達圖把 89 分拆成五個面向，看得出分數是怎麼來的。','The radar splits the score into five factors, so you can check it instead of just trusting it.'],
 regime:['找出你適合的行情','Know which market suits you','把個人績效和行情類型放在一起看，結論寫成一句話放在圖表上面。','Your results are matched to market conditions, and the takeaway is written above the chart.'],
 stats:['想看細節再往下','Depth on request','首頁只留結論，完整的行為數據收在第二層。','The home screen keeps the conclusion. Full behavior data lives one level down.'],
 chat:['打開就有題目可以點','A chat that starts itself','Agent 會先開口，快捷題目放在拇指按得到的地方。每個回答後面都接著下一步。','The agent speaks first, prompts sit within thumb reach, and every answer leads to an action.'],
 markets:['一行只放三件事','Three facts per row','幣種、價格、漲跌。一眼掃完，點一下就進交易。','Symbol, price, change. Scan it, tap it, trade it.'],
 funding:['資金費率獨立成頁','Funding gets its own tab','合約成本不該藏在下單頁角落，所以放進 Markets 的第二個分頁。','The cost of holding a perp should not hide in a corner of the order screen, so it sits next to Markets.'],
 signal:['訊號的依據都列出來','Signals you can question','進場、停損、停利、有效時間和來源都在卡片上，「Ask Agent」和「Trade Now」並列。','Entry, stop, target, expiry and source are all on the card, and “Ask Agent” sits next to “Trade Now.”'],
 trade:['下單時就看得到深度','Order and depth in one glance','左邊填單、右邊看訂單簿，點任何一檔價格就會帶入。進階選項收進底部面板。','Order ticket on the left, order book on the right. Tap any price to fill it in. Advanced options live in bottom sheets.'],
 alert:['有風險才跳出來提醒','Interrupt only when it matters','平常不會吵你，槓桿或倉位太大時才跳出提醒。它不會替你取消交易，只是先讓你看清楚。','Quiet by default. It steps in when leverage or size gets risky. It never blocks the trade, it just makes the risk clear.'],
 tpsl:['先看結果，再送出','See the outcome before you submit','輸入價格就即時算出盈虧和風報比，不必自己換算。','Type a price and see the PnL and risk-reward ratio right away. No mental math.'],
 otype:['七種單型，各說一句人話','Seven order types, plain words','每種單型都用一句話說明，不必離開下單流程去查。','Each type gets a one-line explanation, so nobody has to leave the flow to look it up.'],
 assets:['資產、倉位、績效分開看','Assets, positions, performance','同一個總額分三種方式看：錢在哪、正在冒什麼險、最近做得如何。','One balance, three questions: where is my money, what am I risking, how am I doing.'],
 position:['倉位跟著你的操作更新','Positions follow your trades','你在 demo 裡下的單會出現在這裡，可以設定 TP/SL 或平倉。','Orders you place in this demo show up here, ready for TP/SL or closing.'],
 perf:['虧損也要看得清楚','Losses stay visible','每日與累積損益用同一套顏色，不把虧損藏起來。','Daily and cumulative PnL share one color system. Losses are never hidden.'],
 notif:['通知分級，而且能直接處理','Alerts by priority, with actions','風險、活動、Agent、價格分開；每則通知都帶著下一步按鈕。','Risk, activity, agent and price alerts are separated, and each one carries its next step.'],
 loss:['剛虧損，先慢下來','Slow down after a loss','虧損後最容易報復性下單。這張卡片列出三個事實，說明這次哪裡和平常不一樣，再讓你選「管理倉位」或「問 AI」。','Revenge trades happen right after a loss. The card uses three facts to show what was off, then offers two ways forward.'],
 enable:['權限過期，先說清楚再請你簽','Say why before asking to sign','先說明原因、免費、不會送出交易，再出現按鈕。','The dialog explains why, that it is free, and that nothing is sent, before it shows the button.'],
 del:['無法復原的動作才要求確認','Confirm only what cannot be undone','刪除前會寫出是哪一組金鑰，才不會刪錯。','The dialog names the exact key, so nobody deletes the wrong one.'],
 ana:['等待時也知道進度','Make the wait readable','分析約一分鐘，拆成三步逐一打勾，也告訴你可以離開，完成後會通知。','The analysis takes about a minute. Three steps check off one by one, and you can leave and get notified.'],
 share:['戰績分享圖也設計過','Sharing is part of the product','使用者自己決定要露出金額、報酬率，還是兩者都要。','People choose what to reveal: the amount, the return or both.'],
 mini:['對話可以縮小','The chat can shrink','縮成底部面板後，一邊看首頁一邊問，不必來回切換。','As a bottom sheet, the agent stays with you while you look at the home screen.'],
 unit:['數量用你習慣的單位','Size in the unit you think in','可以用 BTC 或 USDT 輸入，也能直接輸入保證金。','Enter size in BTC or USDT, or by initial margin.'],
 tps:['四種方式設定停利停損','Four ways to set TP/SL','可以用價格、盈虧、價差或百分比來設，看你習慣哪一種，系統會幫你換算。','Price, PnL, offset or percent. Pick how you think and the system does the math.'],
 sacct:['主帳戶與子帳戶一次看完','All accounts in one place','目前使用中的帳戶有標示，切換不必離開畫面。','The active account is labeled, and switching never leaves the screen.'],
 snet:['換鏈就在需要的地方','Switch chains where you need to','入金、提領時直接從底部叫出，不必去設定裡找。','It opens right from deposit and withdraw, not from a settings page.'],
 lang:['語言','Language','三種語言，並註明 AI 翻譯可能不完全準確。','Three languages, with a note that AI translations may not be fully accurate.'],
 deposit:['三個動作，同一個版型','Three actions, one layout','入金、提領、轉帳共用同一套順序：從哪裡、多少、到哪裡。','Deposit, withdraw and transfer share one order: from where, how much, to where.'],
 hist:['紀錄查得到，也看得懂','Records you can actually read','交易與資金分成兩類，每筆用同一張卡片格式。','Trades and funds are split in two, and every record uses the same card.'],
 liqd:['被清算時，把數字攤開','Liquidation, fully explained','保證金率、維持率、手續費都列出來，讓人知道為什麼會被清算。','Margin ratio, maintenance ratio and fees are all listed, so the reason is clear.'],
 vaults:['被動收益','Vaults','先看總量和 APY，再進單一金庫看績效與鎖定期。','Totals and APY first, then each vault’s performance and lock-up.'],
 api:['API 金鑰','API keys','權限、到期日、IP 限制直接列出，刪除需要再確認一次。','Permissions, expiry and IP limits are listed up front. Deleting asks for confirmation.'],
 points:['積分與排行榜','Points and leaderboard','自己的名次固定在最上面，不必往下找。','Your own rank is pinned at the top, so you never have to look for it.'],
 other:['其他功能','More of the app','這些畫面都來自同一份設計稿，從左上角的九宮格可以到達。','These screens come from the same design file. You can reach them from the grid icon at the top left.']
};
const TASKS=[
 {id:'on',n:['三步完成開戶','Sign up in three steps'],go:'on1',s:[
  ['go:on2','點「Connect Wallet」','Tap “Connect Wallet”'],['go:on3','點「Apply」或直接略過','Tap “Apply,” or skip it'],['go:on4','完成第一次簽名','Finish the first signature'],['fundin','完成第二次簽名','Finish the second signature'],['go:on6','入金，或稍後再說','Deposit, or leave it for later'],['go:chat','認識你的 Agent','Meet your agent']]},
 {id:'dna',n:['讀懂自己的 Trade DNA','Read your Trade DNA'],go:'home',pre:'brief',s:[
  ['full','打開今天的完整分析','Open today’s full analysis'],['dna:health','看分數怎麼來的','See what drives the score'],['dna:regime','看你適合哪種行情','See which market suits you']]},
 {id:'ask',n:['向 Agent 問一個訊號','Ask the agent about a signal'],go:'chat',pre:'fresh',s:[
  ['sug:0','點「Trending」','Tap “Trending”'],['ask:trend','選「Find today’s trending coins」','Pick “Find today’s trending coins”'],['go:signal','打開 Agent 找到的訊號','Open the signal it found'],['ask:signal','問 Agent：為什麼？','Ask the agent why']]},
 {id:'trd',n:['用訊號下一張單','Trade from a signal'],go:'signal',s:[
  ['sig','點「Trade Now」，價格會自動帶入','Tap “Trade Now.” Prices fill in for you'],['size','拖動滑桿決定倉位大小','Drag the slider to size the trade'],['order','送出訂單','Place the order'],['tpsl','替倉位設定 TP/SL','Set TP/SL on the position'],['tpok','確認風報比後送出','Check the ratio, then submit']]},
 {id:'risk',n:['故意冒險，看 AI 怎麼提醒','Take too much risk on purpose'],go:'trade',pre:'calm',s:[
  ['lev:100','把槓桿調到 100X','Set leverage to 100X'],['size','拖動滑桿，放大倉位','Drag the slider to size up'],['order','送出訂單','Place the order'],['ask:risk','問 Agent 該怎麼辦','Ask the agent what to do']]}
,{id:'loss',n:['認賠之後，看 AI 怎麼攔','Close at a loss, then see the alert'],go:'trade',pre:'loss',s:[
  ['close','關掉正在虧損的 BTC 倉位','Close the losing BTC position'],['ask:loss','問 Agent 下一步','Ask the agent what to do next']]},
 {id:'draft',n:['讓 Agent 擬一張低風險的單','Let the agent draft a low-risk order'],go:'chat',pre:'fresh',s:[
  ['sug:0','點「Trending」','Tap “Trending”'],['ask:draft','選「Suggest a low-risk trade」','Pick “Suggest a low-risk trade”'],['edit','把草稿帶進下單頁','Move the draft to the order form']]},
 {id:'acct',n:['管理帳戶與 API 金鑰','Manage accounts and API keys'],go:'home',s:[
  ['go:feature','打開左上角的功能中心','Open the feature center, top left'],['go:fgen','點帳戶列','Tap the account row'],['go:api','進入 API Keys','Open API Keys'],['ask1:del','刪除一組金鑰','Delete a key'],['delok','在確認視窗按 Confirm','Tap Confirm in the dialog']]}
];

/* ---------- state ---------- */
const AV=27925.32,BASE=62620;
let px=BASE,cur='',hist=[],task=-1,step=0,done={},sheet=null,ov=null,lossAt=0,msgs=[],busy=0,view='book',bookTab='pos',unit='BTC',mail=0;
let o={side:'buy',type:'Limit',price:null,pct:0,lev:20,tp:null,sl:null};
let pend=[];
const eth=()=>({sym:'ETH-PERP',side:'sell',lev:39,qty:.866667,open:3624.78,mark:3600,margin:80,fix:1});
let pos=[eth()];
const pnl=p=>p.fix?21.48:(px-p.open)*p.qty*(p.side==='buy'?1:-1);
const liq=(p,s,l)=>s==='buy'?p*(1-1/l+.005):p*(1+1/l-.005);

/* ---------- shell ---------- */
box.innerHTML=`<div class="aptasks"><p class="m apk">${T('選一個任務','Pick a task')}</p><ol>${TASKS.map((t,i)=>`<li><button type="button" class="apt" data-t9="${i}" aria-pressed="false"><b aria-hidden="true"></b><span>${T(t.n[0],t.n[1])}</span></button></li>`).join('')}</ol><p class="apstep" role="status"></p></div>
<div class="apstage"><div class="apscale"><div class="apph" role="region" aria-label="DEXLESS iOS app demo"><i class="apb1"></i><i class="apb2"></i><i class="apb3"></i><i class="apb4"></i><div class="apscr" lang="en"><div class="apvw"></div><div class="apov"></div><div class="aptoast" role="status"></div><i class="apisl"></i></div></div></div></div>
<div class="apnote"><p class="m apk">${T('設計說明','Design note')}</p><div class="apnb" aria-live="polite"></div><p class="apsim">${T('畫面取自我的 Figma 設計稿，價格與帳戶皆為模擬。','Screens come from my Figma file. Prices and accounts are simulated.')}</p><button type="button" class="btn line apre"><span class="z" lang="zh-Hant">重新開始</span><span class="e" lang="en">Start over</span></button></div>`;
const $=s=>box.querySelector(s),scr=$('.apscr'),vw=$('.apvw'),ovl=$('.apov'),toastEl=$('.aptoast'),stage=$('.apstage'),scale=$('.apscale');
const fit=()=>{const w=stage.clientWidth,k=Math.max(.68,Math.min(1,w/412,Math.max(620,innerHeight-90)/866));scale.style.setProperty('--k',k.toFixed(4))};
new ResizeObserver(fit).observe(stage);addEventListener('resize',fit);fit();
const U=n=>`app/${n}.webp`;

/* ---------- render ---------- */
const hsb=(a,dy=0)=>a.map(([x,y,w,h,l,k])=>`<button type="button" class="aph" style="left:${x}px;top:${y-dy}px;width:${w}px;height:${h}px" data-k="${k}" aria-label="${l}"></button>`).join('');
const bar=s=>s.bar==null?'':`<div class="aptab" style="background-image:url(${U('bars')});background-position:0 ${-83*s.bar}px">${BL.map((l,i)=>`<button type="button" class="aph" style="left:${i*78}px;top:0;width:78px;height:62px" data-k="go:${BAR[i]}" aria-label="${l}"${i===s.bar?' aria-current="page"':''}></button>`).join('')}</div>`;
const tick=s=>s.tick?`<div class="aptick" style="background-image:url(${U('ticker')})"><button type="button" class="aph" style="left:0;top:0;width:340px;height:36px" data-k="go:signal" aria-label="Open BTC short signal"></button><button type="button" class="aph" style="left:344px;top:0;width:46px;height:36px" data-k="go:chat" aria-label="Ask the agent"></button></div>`:'';
const pxo=s=>s.px?`<b class="appx ${s.px[5]||''}" style="left:${s.px[0]}px;top:${s.px[1]-(s.top||0)}px;width:${s.px[2]}px;height:${s.px[3]}px;background:${s.px[4]}" data-px="2"></b>`:'';
const ANA=`<div class="apan"><p class="tm">00:49</p><ul><li>Reviewing recent trades</li><li>Detecting behavioral patterns</li><li>Generating your insights</li></ul></div>`;
const build=n=>{const s=SC[n],d=document.createElement('div');d.className='aps';d.dataset.s=n;
 if(n==='trade')d.innerHTML=tradeH();
 else if(n==='chat')d.innerHTML=chatH();
 else{const im=U(s.img||n),top=s.top||0,end=s.bar!=null?83:0,foot=s.h>844||s.live;
  if(!foot)d.innerHTML=`<img src="${im}" width="390" height="${s.h}" alt="" draggable="false">${hsb(s.hs)}${s.cut?bar(s)+'':''}`;
  else{const bh=s.h-top-(s.bar!=null&&!s.live?83:0);
   d.innerHTML=`<div class="aphd" style="height:${top}px"><img src="${im}" width="390" height="${s.h}" alt="" draggable="false">${hsb(s.hs.filter(h=>h[1]<top))}</div><div class="apbd" tabindex="0" aria-label="${n}" style="top:${top}px;bottom:${end}px${s.tick?';padding-bottom:36px':''}"><div class="apim" style="height:${bh}px"><img src="${im}" width="390" height="${s.h}" alt="" style="margin-top:${-top}px" draggable="false">${pxo(s)}${hsb(s.hs.filter(h=>h[1]>=top),top)}</div>${s.live?'<div class="appos"></div>':''}${n==='ana'?ANA:''}</div>${s.foot?'<div class="apft"><button type="button" class="ol" data-k="sheet:vdep">Withdraw</button><button type="button" class="gr" data-k="sheet:vdep">Deposit</button></div>':''}${tick(s)}${bar(s)}`}
 }return d};
const show=(n,m='fade',sy=0)=>{const old=vw.lastElementChild,nw=build(n);cur=n;ovClose();sheetClose(1);
 vw.append(nw);const b=nw.querySelector('.apbd');if(b&&sy)b.scrollTop=sy;if(n==='chat')chatPaint();
 if(old){old.inert=true;if(calm||m==='none')old.remove();else{nw.classList.add('in-'+m);old.classList.add('out-'+m);setTimeout(()=>{old.remove();nw.classList.remove('in-'+m)},380)}}
 paint();note(n);hint()};
const goto=n=>{if(n===cur){if(n==='chat'||SC[n].bar!=null){const b=vw.lastElementChild.querySelector('.apbd');b?.scrollTo({top:0,behavior:calm?'auto':'smooth'})}hint();return}
 const t=TABS.has(n);if(t)hist=[];else hist.push([cur,vw.lastElementChild?.querySelector('.apbd')?.scrollTop||0]);show(n,t||cur.startsWith('on')&&!n.startsWith('on')?'fade':'push')};
const back=()=>{const [n,y]=hist.pop()||['home',0];show(n,'pop',y)};
const NA={withdraw:'deposit',transfer:'deposit',fund:'hist',vdet:'vaults',vdep:'vaults',apinew:'api',announce:'notif',fcomp:'funding',on5b:'on5'};
const backIf=()=>{const e=vw.lastElementChild;setTimeout(()=>{if(vw.lastElementChild===e&&!sheet)back()},700)};
const note=k=>{const v=N[k]||N[NA[k]]||N.other;$('.apnb').innerHTML=`<h3 class="md">${T(v[0],v[1])}</h3><p class="bd">${T(v[2],v[3])}</p>`};
const toast=t=>{toastEl.textContent=t;toastEl.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>toastEl.classList.remove('on'),2200)};

/* ---------- trade ---------- */
const chk=(on,k,l)=>`<button type="button" class="apck" role="checkbox" aria-checked="${on}" data-k="${k}"><i>${I.box}</i>${l}</button>`;
let rows=[];const seed=()=>{rows=Array.from({length:13},()=>[.05+Math.random()*1.6])};seed();
const tradeH=()=>`<div class="aphd" style="height:162px"><img src="${U('trade')}" width="390" height="1385" alt="" draggable="false">
${hsb([[322,66,56,34,'Swap','go:swap']])}<div class="apvs"><button type="button" data-k="vw:chart" aria-label="Show chart" aria-pressed="${view==='chart'}">${I.candle}</button><button type="button" data-k="vw:book" aria-label="Hide chart" aria-pressed="${view!=='chart'}">${I.doc}</button></div></div>
<div class="apbd" tabindex="0" aria-label="Trading" style="top:162px;bottom:83px;padding-bottom:36px"><div class="apcht"${view==='chart'?'':' hidden'}></div>
<div class="aptk"><div class="apl"><div class="aprw"><button type="button" class="apsl" data-k="mode"><span class="apmd">Cross</span>${I.chev}</button><button type="button" class="apsl" data-k="levm" aria-haspopup="true"><span class="aplv"></span>${I.chev}</button><button type="button" class="apsg" data-k="go:signal" aria-label="Signals">${I.bars}</button></div>
<div class="aplm" hidden>${[5,10,20,50,100].map(l=>`<button type="button" data-k="lev:${l}">${l}X</button>`).join('')}</div>
<div class="apbs"><button type="button" data-k="side:buy">Buy</button><button type="button" data-k="side:sell">Sell</button></div>
<button type="button" class="aptp" data-k="otype"><span></span>${I.chev2}</button>
<p class="apln"><span>Available</span><span><b>27,925.32</b> USDC</span></p>
<div class="aprw g4"><label class="apin"><span>Price (USDC)</span><input class="appr" inputmode="decimal" autocomplete="off" maxlength="9" aria-label="Price (USDC)"><button type="button" data-k="mid">Mid</button></label><button type="button" class="apbbo" data-k="mid">BBO</button></div>
<label class="apin"><span>Quantity</span><input class="apqt" inputmode="decimal" autocomplete="off" maxlength="9" aria-label="Quantity (BTC)"><button type="button" class="apun" data-k="sheet:unit" aria-label="Unit preference"><var></var>${I.car}</button></label>
<div class="apsd" data-k="size"><i></i><i></i><i></i><i></i><i></i><input type="range" min="0" max="100" step="1" value="0" aria-label="Order size, percent of available balance"></div>
<p class="apln"><span class="appc">0%</span><span>Max <span class="apmx"></span> <b class="apmq"></b></span></p>
<p class="apln"><span>Est. liq. price</span><span><b class="aplq">--</b> USDC</span></p><p class="apln"><span>Fees</span><span>Taker <b>0.1%</b><i></i>Maker <b>0.1%</b></span></p><hr>
<div class="aptps">${chk(false,'tpc','TP/SL')}<span class="aptpv"></span></div><div class="aptps">${chk(false,'red','Reduce only')}<span class="apgt">GTC ${I.car2}</span></div>
<button type="button" class="apgo" data-k="order"></button></div>
<div class="apr"><button type="button" class="apdna" data-k="ask:trade">${I.spark}Trade DNA</button><p class="apfr"><u>Pred. funding rate</u><br><b>0.0053%</b> in <span class="apcd">07:42:01</span></p><p class="apbh"><span>Price<br>(USDC)</span><span>Qty<br>(BTC)</span></p><div class="apas"></div><button type="button" class="apmid" data-k="book" aria-label="Open full order book"><b></b><u></u>${I.right}</button><div class="apbi"></div><button type="button" class="apst" data-k="book">1${I.chev}</button></div></div>
<div class="appt" role="tablist"><button type="button" role="tab" data-k="pt:pos"></button><button type="button" role="tab" data-k="pt:pend"></button></div><div class="appos"></div></div>${tick(SC.trade)}${bar(SC.trade)}`;
const qty=()=>o.pct/100*AV*o.lev/(o.price||px);
const card=(p,i)=>{const v=pnl(p),r=v/p.margin*100,c=v<0?'dn':'up',m=p.fix?p.mark:px;return `<article class="apcd2"><header><div><h4>${p.fix?`<i class="apeth">Ξ</i>`:'<img src="app/btc.png" width="16" height="16" alt="">'}${p.sym}</h4><span class="tg ${p.side==='buy'?'up':'dn'}">${p.side==='buy'?'Long':'Short'}</span> <span class="tg">${p.lev}X</span></div><div class="rt"><small>Unrealized PnL (USDC) <button type="button" class="apshr" data-k="sheet:share" data-i="${i}" aria-label="Share this position"><img src="app/ic/share.svg" width="14" height="14" alt=""></button></small><b class="${c}" data-pn="${i}">${sg(v)}</b> <span class="tg apbig ${c}" data-pr="${i}">${sg(r)}%</span></div></header>
<dl><div><dt>Volume</dt><dd>${p.side==='buy'?'+':'-'}${p.qty.toFixed(p.qty<1?5:3)}</dd></div><div><dt>Margin (USDC)</dt><dd>${f2(p.margin)}</dd></div><div><dt>Notional (USDC)</dt><dd>${f2(p.qty*p.open)}</dd></div><div><dt>Avg. open</dt><dd>${f1(p.open)}</dd></div><div><dt>Mark price</dt><dd${p.fix?'':' data-px="1"'}>${f1(m)}</dd></div><div><dt>Liq. price</dt><dd>${f1(p.fix?3699.6:liq(p.open,p.side,p.lev))}</dd></div></dl>
<p class="aptl"><small>Full TP/SL</small>${p.tp||p.sl?`<span><b class="up">${p.tp?f1(p.tp):'--'}</b> / <b class="dn">${p.sl?f1(p.sl):'--'}</b></span>`:'<span>--</span>'}</p>
<footer><button type="button" data-k="tpsl" data-i="${i}">TP/SL</button><button type="button" data-k="close" data-i="${i}">Close</button></footer></article>`};
const posH=()=>{const w=vw.lastElementChild?.querySelector('.appos');if(!w)return;const t=cur==='trade'?bookTab:'pos';
 w.innerHTML=t==='pos'?(pos.map(card).join('')||'<p class="apem">No open positions</p>'):(pend.map((p,i)=>`<article class="apcd2"><header><div><h4><img src="app/btc.png" width="16" height="16" alt="">BTC-PERP</h4><span class="tg ${p.side==='buy'?'up':'dn'}">${p.side==='buy'?'Buy':'Sell'}</span> <span class="tg">${p.type}</span></div><div class="rt"><small>${p.type==='Limit'?'Limit price':'Trigger price'}</small><b>${f1(p.price)}</b></div></header><footer><button type="button" data-k="cancel" data-i="${i}">Cancel order</button></footer></article>`).join('')||'<p class="apem">No pending orders</p>');
 const v=vw.lastElementChild;v.querySelectorAll('.appt button').forEach((b,i)=>{b.textContent=i?`Pending (${pend.length})`:`Positions (${pos.length})`;b.setAttribute('aria-selected',(i?'pend':'pos')===bookTab)})};
const set=(q,t)=>{const e=vw.lastElementChild?.querySelector(q);if(e&&e.textContent!==t)e.textContent=t;return e};
const form=()=>{if(cur!=='trade')return;const v=vw.lastElementChild,b=o.side==='buy',q=qty();
 v.querySelectorAll('.apbs button').forEach((x,i)=>x.setAttribute('aria-pressed',(i===0)===b));v.querySelector('.aptk').dataset.side=o.side;
 set('.aplv',o.lev+'X');set('.apun var',unit);set('.aptp span',o.type);set('.apgo',b?'Buy / Long':'Sell / Short');set('.apmx',b?'buy':'sell');set('.apmq',(AV*o.lev/(o.price||px)).toFixed(4));set('.appc',o.pct+'%');
 set('.aplq',o.pct?f1(liq(o.price||px,o.side,o.lev)):'--');
 const P=v.querySelector('.appr'),Q=v.querySelector('.apqt'),R=v.querySelector('.apsd input');
 const mk=o.type==='Market';P.disabled=mk;P.closest('label').querySelector('span').textContent=mk?'Market price':['Limit','Post Only','Scaled'].includes(o.type)?'Price (USDC)':'Trigger (USDC)';
 if(document.activeElement!==P)P.value=mk?'':o.price?f1(o.price):'';if(document.activeElement!==Q)Q.value=o.pct?(unit==='BTC'?q.toFixed(4):f1(q*(o.price||px))):'';
 P.closest('label').classList.toggle('has',!!P.value||document.activeElement===P);Q.closest('label').classList.toggle('has',!!Q.value||document.activeElement===Q);
 R.value=o.pct;R.style.setProperty('--p',o.pct+'%');v.querySelectorAll('.apsd>i').forEach((d,i)=>d.classList.toggle('on',o.pct>=i*25));
 const c=v.querySelector('[data-k=tpc]');c.setAttribute('aria-checked',!!(o.tp||o.sl));set('.aptpv',o.tp||o.sl?`${o.tp?f1(o.tp):'--'} / ${o.sl?f1(o.sl):'--'}`:'')};
const bk=()=>{if(cur!=='trade')return;const v=vw.lastElementChild,R=(p,q,c)=>`<button type="button" class="${c}" data-k="pr:${p.toFixed(1)}" style="--q:${Math.min(100,q*58).toFixed(0)}%"><span>${f1(p)}</span><b>${q.toFixed(4)}</b></button>`;
 v.querySelector('.apas').innerHTML=rows.slice(0,7).map((r,i)=>R(px+(7-i)*1.1+.4,r[0],'dn')).join('');v.querySelector('.apbi').innerHTML=rows.slice(7).map((r,i)=>R(px-i*1.1-.6,r[0],'up')).join('');
 set('.apmid b',f1(px));set('.apmid u',f1(px+1.8))};
/* chart: same look as the TradingView panel in the design */
const cs=(()=>{let s=7,r=()=>(s=(s*16807)%2147483647)/2147483647,p=BASE-190,a=[];const dr=[2,3,14,10,-6,8,16,12,-4,-8,-14,-10,-6,4,-3,-18,-34,-40,-30,-12,10,38,46,40,22,6,-4,2,5,-3];for(let i=0;i<54;i++){const o=p,d=dr[Math.floor(i/54*dr.length)]*.95+(r()-.5)*52;p+=d;const c=p;a.push([o,Math.max(o,c)+r()*24,Math.min(o,c)-r()*24,c])}const k=BASE-p;return a.map(c=>c.map(v=>v+k))})();
let ct=0;const chart=()=>{const w=vw.lastElementChild?.querySelector('.apcht');if(!w||w.hidden||cur!=='trade')return;
 const L=cs[cs.length-1];if(++ct%30===0){cs.push([px,px,px,px]);cs.shift()}else{L[3]=px;L[1]=Math.max(L[1],px);L[2]=Math.min(L[2],px)}
 const H=274,W=332,hi=Math.max(...cs.map(c=>c[1]))+20,lo=Math.min(...cs.map(c=>c[2]))-20,y=v=>(hi-v)/(hi-lo)*H,st=W/(cs.length+3),g=[];
 const sp=Math.ceil((hi-lo)/7/50)*50;for(let v=Math.ceil(lo/sp)*sp;v<hi;v+=sp)g.push(v);
 const ch=px-cs[0][0];
 w.innerHTML=`<div class="aptf"><span>1m</span><b>15m</b><span>1h</span><span>4h</span><span>1D</span><span>1W</span></div><p class="${ch<0?'dn':'up'}">${f1(px)} ${sg(ch)} (${sg(ch/px*100)}%)</p><svg viewBox="0 0 390 300" aria-hidden="true">${g.map(v=>`<path d="M0 ${y(v).toFixed(1)}H${W}" stroke="#fff" stroke-opacity=".06"/><text x="380" y="${(y(v)+3).toFixed(1)}">${f1(v)}</text>`).join('')}${cs.map((c,i)=>{const u=c[3]>=c[0],k=u?'#089981':'#e8286f',x=i*st+st/2;return `<path d="M${x.toFixed(1)} ${y(c[1]).toFixed(1)}V${y(c[2]).toFixed(1)}" stroke="${k}"/><rect x="${(x-st*.36).toFixed(1)}" y="${y(Math.max(c[0],c[3])).toFixed(1)}" width="${(st*.72).toFixed(1)}" height="${Math.max(1,Math.abs(y(c[0])-y(c[3]))).toFixed(1)}" fill="${k}"/>`}).join('')}<path d="M0 ${y(px).toFixed(1)}H${W}" stroke="#ff41a3" stroke-dasharray="1.5 2"/><rect x="${W+2}" y="${(y(px)-8).toFixed(1)}" width="54" height="16" rx="2" fill="#e8286f"/><text x="380" y="${(y(px)+3).toFixed(1)}" fill="#fff" style="fill:#fff;fill-opacity:1">${f1(px)}</text>${['03:00','06:00','09:00','12:00'].map((t,i)=>`<text x="${36+i*92}" y="294">${t}</text>`).join('')}</svg>`};
const paint=()=>{const v=vw.lastElementChild;if(!v)return;v.querySelectorAll('[data-px]').forEach(e=>e.textContent=e.dataset.px==='2'?f2(px):f1(px));form();bk();chart();posH();upSheet()};
let sec=27721;const tickP=()=>{sec=sec>0?sec-1:28799;px=Math.max(BASE-160,Math.min(BASE+160,px+(Math.random()-.5)*26+(BASE-px)*.02));rows.forEach(r=>{if(Math.random()<.4)r[0]=.05+Math.random()*1.6});
 const v=vw.lastElementChild;v.querySelectorAll('[data-px]').forEach(e=>e.textContent=e.dataset.px==='2'?f2(px):f1(px));
 v.querySelectorAll('[data-pn]').forEach(e=>{const p=pos[e.dataset.pn];if(!p)return;const n=pnl(p);e.textContent=sg(n);e.className=n<0?'dn':'up'});
 v.querySelectorAll('[data-pr]').forEach(e=>{const p=pos[e.dataset.pr];if(!p)return;const n=pnl(p)/p.margin*100;e.textContent=sg(n)+'%';e.className='tg apbig '+(n<0?'dn':'up')});
 if(cur==='trade'){if(!v.querySelector('.apas:hover,.apbi:hover,.apas :focus-visible,.apbi :focus-visible'))bk();if(o.pct&&!v.contains(document.activeElement))form();chart();set('.apcd',new Date(sec*1000).toISOString().slice(11,19))}
 // resting limit orders and TP/SL do fill when the simulated price reaches them
 pend.slice().forEach(p=>{if(p.type==='Limit'&&(p.side==='buy'?px<=p.price:px>=p.price)){pend.splice(pend.indexOf(p),1);fill(p);posH()}});
 pos.slice().forEach(p=>{if(p.fix)return;const s=p.side==='buy'?1:-1;if(p.tp&&(px-p.tp)*s>=0||p.sl&&(px-p.sl)*s<=0){toast((p.tp&&(px-p.tp)*s>=0?'Take profit':'Stop loss')+' triggered');closeP(pos.indexOf(p),1)}})};

/* ---------- orders ---------- */
const fill=q=>{pos.unshift({sym:'BTC-PERP',side:q.side,lev:q.lev,qty:q.qty,open:q.side==='buy'?Math.min(q.price||px,px+.4):Math.max(q.price||px,px-.4),margin:q.margin,tp:q.tp,sl:q.sl});toast(`${q.side==='buy'?'Long':'Short'} ${q.qty.toFixed(4)} BTC filled`)};
const order=()=>{if(!o.pct){toast('Choose a size first');hint('size');return false}
 const p=o.type==='Market'?px:o.price||px,q={side:o.side,type:o.type,lev:o.lev,qty:qty(),price:p,margin:AV*o.pct/100,tp:o.tp,sl:o.sl};
 const risky=o.lev>=50||o.pct>=50,pc=o.pct,rest=!(o.type==='Market'||o.type==='Limit'&&(o.side==='buy'?p>=px-30:p<=px+30));
 if(rest){pend.unshift(q);bookTab='pend';toast(o.type+' order placed')}else{fill(q);bookTab='pos'}
 o.pct=0;o.tp=o.sl=null;paint();const b=vw.lastElementChild.querySelector('.apbd');b.scrollTo({top:b.querySelector('.appt').offsetTop-6,behavior:calm?'auto':'smooth'});
 if(risky)setTimeout(()=>alertC('risk',{lev:q.lev,pc}),650);return true};
const closeP=(i,q)=>{const p=pos[i];if(!p)return;const v=pnl(p);pos.splice(i,1);if(!q)toast(`Position closed ${sg(v)} USDC`);posH();if(!p.fix&&v<0){lossAt=Date.now();setTimeout(()=>alertC('loss',{v,x:Math.max(1.2,p.margin/2178)}),500)}};

/* ---------- overlays ---------- */
const ovClose=()=>{ov=null;ovl.innerHTML='';ovl.className='apov'};
const alertC=(t,d)=>{if(!TABS.has(cur))return;ovClose();ov=t;ovl.className='apov apcrd';const tag=(c,x)=>`<span class="lv ${c}">${x}</span>`,row=(a,b)=>`<li><i>${I.warn}</i><span>${a}</span><b>${b}</b></li>`;
 ovl.innerHTML=t==='risk'?`<div class="apal" role="alertdialog" aria-label="Critical Signal"><header><b>Critical Signal</b><button type="button" data-k="x" aria-label="Dismiss">${I.x}</button></header><ul>${d.lev>=50?`<li><span>High leverage detected</span>${tag('hi','HIGH')}</li>`:''}${d.pc>=50?`<li><span>Larger than your normal trade size</span>${tag('cr','CRITICAL')}</li>`:''}${d.rv||Date.now()-lossAt<12e4?`<li><span>Revenge trading pattern detected</span>${tag('cr','CRITICAL')}</li>`:''}</ul><button type="button" class="mo" data-k="more" aria-expanded="false"><span>more insights</span><span>+3 ${I.chev}</span></button><ul class="mr" hidden>${row('Larger than your normal trade size','4.2X')}${row('Changed exit plan multiple times','3times')}${row('Entered a new trade shortly after a loss','2min')}</ul><footer><button type="button" class="ol" data-k="mng">Manage Position</button><button type="button" class="gr" data-k="ask:risk">Ask Trader DNA</button></footer></div>`
 :`<div class="apal" role="alertdialog" aria-label="You just took a loss"><header><b>You just took a loss</b><button type="button" data-k="x" aria-label="Dismiss">${I.x}</button></header><p class="ls"><span><small>Loss Amount</small><b>${sg(d.v)}</b> <small>USDC</small></span>${tag('cr','HIGH RISK')}</p><ul>${row('Larger than your normal trade size',d.x.toFixed(1)+'X')}${row('Changed exit plan multiple times','3times')}${row('Entered a new trade shortly after a loss','2min')}</ul><footer><button type="button" class="ol" data-k="mng">Manage Position</button><button type="button" class="gr" data-k="ask:loss">Ask Trader DNA</button></footer></div>`;
 note(t==='loss'?'loss':'alert');hint()};
const modal=()=>{ovClose();ov='brief';ovl.className='apov apmdl';ovl.innerHTML=`<div class="apmo" role="dialog" aria-label="Today’s Trader DNA Brief"><img src="${U('brief')}" width="316" height="451" alt="Today’s Trader DNA Brief: stable and controlled. Health score 85, win rate 67%.">${hsb([[278,6,34,36,'Close','x'],[16,363,284,32,'Ask Trader DNA','ask:cause'],[16,403,284,32,'View Full Analysis','full']])}</div>`};
const dlg=t=>{ovClose();ov=t;ovl.className='apov apmdl';ovl.innerHTML=t==='enable'?`<div class="apdl" role="dialog" aria-label="Enable trading"><header><b>Enable trading</b><button type="button" data-k="x" aria-label="Close">${I.x}</button></header><p>Your previous access has expired, you will receive a signature request to enable trading. Signing is free and will not send a transaction.</p><div class="bx"><i>✓</i><span><b>Enable trading</b>Enable secure access to our API for lightning fast trading</span></div><button type="button" class="gr" data-k="enok">Enable trading</button><button type="button" class="ol" data-k="go:on1">Disconnect wallet</button></div>`
 :`<div class="apdl" role="alertdialog" aria-label="Delete API key"><header><b>Delete API key</b><button type="button" data-k="x" aria-label="Close">${I.x}</button></header><p>Delete your API key <b>Ac6i1s***</b> ?</p><footer><button type="button" class="ol" data-k="x">Cancel</button><button type="button" class="gr" data-k="delok">Confirm</button></footer></div>`;note(t);hint()};
const SH={sacct:[506,[[16,118,358,64,'Main account','say:Main account'],[16,268,358,68,'Use Test01','pick:Switched to Test01'],[16,344,358,68,'Use Test02','pick:Switched to Test02'],[16,424,358,34,'Add account','pick:Sub-account created']]],
 snet:[540,['Arbitrum','Base','Ethereum','Avalanche','Morph','Berachain','Mode','Abstract'].flatMap((n,i)=>[[16,114+48*i,176,44,n,'pick:Network: '+n],[196,114+48*i,176,44,['Optimism','Mantle','Sei Network','Solana','Sonic','Story','Plume Mainnet','BNB Smart Chain'][i],'pick:Network: '+['Optimism','Mantle','Sei Network','Solana','Sonic','Story','Plume Mainnet','BNB Smart Chain'][i]]])],
 lang:[296,[[16,72,358,40,'English','pick:Language: English'],[16,122,358,40,'简体中文','pick:Language: 简体中文'],[16,172,358,40,'繁體中文','pick:Language: 繁體中文']]],
 mytr:[212,[[16,72,358,40,'Trade history','go:hist'],[16,122,358,40,'Fund activity','go:fund']]],
 vdep:[449,[[16,362,358,38,'Deposit','pick:Vault deposit simulated']]],
 unit:[299,[[16,66,358,64,'BTC','unit:BTC'],[16,136,358,112,'USDT','unit:USDT']]],
 tps:[423,[[16,64,358,66,'Price','tpback'],[16,136,358,60,'PnL','tpback'],[16,204,358,72,'Offset (Entry Price)','tpback'],[16,290,358,72,'Offset (Entry Price %)','tpback']]]};
const openSh=(k,b)=>{if(k==='share')return share(b);const [h,hs]=SH[k];sheetOpen(k,h,`<img src="${U(k)}" width="390" height="${h}" alt="">${hsb(hs)}`)};
let sk=1,sm='both';const share=b=>{const p=pos[b?.dataset.i??0]||eth(),v=pnl(p),q=v/p.margin*100,c=v<0?'dn':'up';sheetOpen('share',660,`<i class="gb"></i><h3 class="sht">Share this page</h3><div class="apsc3"><img src="${U('pnl1')}" width="248" height="380" alt=""><div><p class="sy">${p.sym}</p><p class="ls"><b class="${p.side==='buy'?'up':'dn'}">${p.side==='buy'?'LONG':'SHORT'}</b> <i></i> ${p.lev}X</p><p class="big9 ${c}"></p><p class="sm9 ${c}"></p><dl><div><dt>Open price</dt><dd>$${f1(p.open)}</dd></div><div><dt>Mark price</dt><dd>$${f1(p.fix?p.mark:px)}</dd></div></dl></div></div>
 <div class="apth"><button type="button" data-k="skin:1" aria-label="Green card"><img src="${U('pnl1')}" alt=""></button><button type="button" data-k="skin:2" aria-label="Blue card"><img src="${U('pnl2')}" alt=""></button></div><p class="lb">Customize PnL Display</p><div class="aprd">${[['both','PNL & ROI'],['roi','ROI'],['pnl','PNL']].map(x=>`<button type="button" role="radio" data-k="show9:${x[0]}"><i></i>${x[1]}</button>`).join('')}</div><footer>${['Save','Copy','Telegram','X'].map(x=>`<button type="button" data-k="say:${x==='Save'?'Image saved':x==='Copy'?'Link copied':'Opening '+x}">${x}</button>`).join('')}</footer>`);sheet.v=[sg(q)+'%',sg(v)+' USDC'];shp()};
const shp=()=>{const e=sheet.el;e.querySelector('.apsc3 img').src=U('pnl'+sk);e.querySelector('.big9').textContent=sm==='pnl'?sheet.v[1]:sheet.v[0];e.querySelector('.sm9').textContent=sm==='both'?sheet.v[1]:'';e.querySelectorAll('.apth button').forEach((b,i)=>b.setAttribute('aria-pressed',i+1===sk));e.querySelectorAll('.aprd button').forEach((b,i)=>b.setAttribute('aria-checked',['both','roi','pnl'][i]===sm))};
const mini=()=>{if(cur==='chat')goto('home');sheetOpen('mini',330,`<i class="gb"></i><h3 class="sht mn">Trader DNA<button type="button" data-k="go:chat" aria-label="Open full chat">⤢</button></h3><div class="ag"><img class="apgh" src="app/ghost.webp" width="37" height="35" alt=""><div>Hi! How can I help you today?</div></div><div class="apcp"><button type="button" data-k="ask:trend">${I.fire}Trending</button><button type="button" data-k="ask:crypto">${I.fire}Crypto</button><button type="button" data-k="ask:cause">${I.fire}Analysis</button></div><form class="apfm"><i>${I.add}</i><input aria-label="Message" placeholder="Tell me about your trading habits..." maxlength="90" autocomplete="off"><button aria-label="Send">${I.send}</button></form>`)};
let anT=0;const analyze=()=>{show('ana');const v=vw.lastElementChild,b=v.querySelector('.apbd'),L=[...v.querySelectorAll('.apan li')],t=v.querySelector('.tm');b.scrollTo({top:560});let i=0;L[0].className='on';clearInterval(anT);anT=setInterval(()=>{if(cur!=='ana'||vw.lastElementChild!==v){clearInterval(anT);return}L[i].className='ok';i++;t.textContent=['00:49','00:31','00:12','00:00'][i];if(i<3)L[i].className='on';else{clearInterval(anT);setTimeout(()=>{if(cur==='ana'){show('home');modal()}},500)}},1300)};
const sheetClose=n=>{if(!sheet)return;const s=sheet.el,b=scr.querySelector('.apscrim');sheet=null;b?.remove();if(n||calm)s.remove();else{s.classList.remove('up');setTimeout(()=>s.remove(),300)}};
const sheetOpen=(k,h,html)=>{sheetClose(1);const b=el('<button type="button" class="apscrim" data-k="sx" aria-label="Close panel"></button>'),s=el(`<div class="apsh" role="dialog" style="height:${h}px">${html}</div>`);scr.insertBefore(b,ovl);scr.insertBefore(s,ovl);sheet={k,el:s};s.getBoundingClientRect();s.classList.add('up');note(k);hint()};
const OT=['Limit','Market','Post Only','Stop Limit','Stop Market','Scaled','Trailing Stop'];
const otype=()=>sheetOpen('otype',668,`<img src="${U('otype')}" width="390" height="668" alt="">${hsb([[70,64],[134,74],[216,74],[298,74],[380,74],[462,74],[544,74]].map(([y,h],i)=>[12,y,366,h,OT[i],'ot:'+i]))}`);
const book=()=>sheetOpen('trade',642,`<img src="${U('book')}" width="390" height="642" alt="">${hsb([[346,8,38,38,'Close','sx'],[16,568,171,34,'Open long','bs:buy'],[203,568,171,34,'Open short','bs:sell']])}`);
let tpi=-1;const tpsl=i=>{tpi=i;const p=i<0?{side:o.side,lev:o.lev,qty:qty(),open:o.price||px,sym:'BTC-PERP'}:pos[i],s=p.side==='buy'?1:-1,b=p.fix?p.mark:p.open,d=v=>f1(v);
 const tp=p.tp||b*(1+s*.03),sl=p.sl||b*(1-s*.015);
 sheetOpen('tpsl',560,`<div class="aptpb"><i class="gb"></i><h3><button type="button" data-k="sx" aria-label="Back">${I.right}</button>Take Profit / Stop Loss<button type="button" class="apset" data-k="sheet:tps">Price ${I.car}</button></h3><p class="sy">${p.sym} <span class="tg">${p.lev}X</span> <span class="tg ${s>0?'up':'dn'}">${s>0?'Long':'Short'}</span></p><dl><div><dt>Quantity</dt><dd>${p.qty.toFixed(4)}</dd></div><div><dt>Mark price</dt><dd class="apmk">${d(p.fix?p.mark:px)}</dd></div><div><dt>Open price</dt><dd>${d(p.open)}</dd></div><div><dt>Order</dt><dd>Market</dd></div></dl><p class="nt">Full-position TP/SL orders are market only</p>
 ${[['tp','Take profit',tp],['sl','Stop loss',sl]].map(([k,l,v])=>`<fieldset class="${k}"><legend>${l}</legend><label><span>Trigger price (USDC)</span><input data-f="${k}" inputmode="decimal" maxlength="9" autocomplete="off" value="${d(v)}"></label><div class="st"><button type="button" data-k="tpn:${k}:-1" aria-label="${l} lower">−</button><button type="button" data-k="tpn:${k}:1" aria-label="${l} higher">+</button></div><output></output></fieldset>`).join('')}
 <p class="tt"><span>Risk reward ratio</span><b class="rr"></b></p><footer><button type="button" class="ol" data-k="sx">Cancel</button><button type="button" class="gr" data-k="tpok">Submit</button></footer></div>`);sheet.p=p;upSheet()};
const num=v=>parseFloat(String(v).replace(/,/g,''))||0;
const upSheet=()=>{if(!sheet||sheet.k!=='tpsl')return;const p=sheet.p,s=p.side==='buy'?1:-1,q=k=>num(sheet.el.querySelector(`[data-f=${k}]`).value);const r=k=>{const v=(q(k)-p.open)*p.qty*s,O=sheet.el.querySelector(`.${k} output`),bad=k==='tp'?v<=0:v>=0;O.className=bad?'bad':'';O.innerHTML=bad?`Set it ${(k==='tp')===(s>0)?'above':'below'} the open price`:`Est. PnL <b class="${v<0?'dn':'up'}">${sg(v)} USDC</b>`;return bad?0:Math.abs(v)};const a=r('tp'),b=r('sl');sheet.el.querySelector('.rr').textContent=a&&b?`1 : ${(a/b).toFixed(2)}`:'--';sheet.ok=!!(a&&b);if(!p.fix)sheet.el.querySelector('.apmk').textContent=f1(px)};

/* ---------- chat ---------- */
const chatH=()=>`<div class="aphd" style="height:112px"><img src="${U('chathead')}" width="390" height="112" alt="" draggable="false">${hsb([[10,64,36,40,'Feature center','go:feature'],[112,64,74,40,'Home','go:home'],[46,64,36,40,'Switch account','sheet:sacct'],[310,64,34,40,'Minimize','mini'],[346,64,38,40,'New chat','fresh']])}</div><div class="apch" aria-live="polite" tabindex="0" aria-label="Conversation"></div><div class="apci"><div class="apsu" hidden></div><div class="apcp"><button type="button" data-k="sug:0">${I.fire}Trending</button><button type="button" data-k="sug:1">${I.fire}Crypto</button><button type="button" data-k="sug:2">${I.fire}Analysis</button></div><form class="apfm"><i>${I.add}</i><input aria-label="Message" placeholder="Tell me about your trading habits..." maxlength="90" autocomplete="off"><button aria-label="Send">${I.send}</button></form></div>${tick(SC.chat)}${bar(SC.chat)}`;
const G='<img class="apgh" src="app/ghost.webp" width="37" height="35" alt="">';
const ANS={
 trend:['What’s trending right now?',()=>`<b>BTC-PERP</b> is at <b>${f1(px)}</b>. There is one open signal on it:<span class="apsc2"><i>Short</i> Entry 62,104.30<br>Stop 64,298.34 · Target 57,716.23</span>`,[['View signal','go:signal',1],['Trade BTC','go:trade']]],
 crypto:['How are the majors doing?',()=>`BTC <b class="up">+1.63%</b>, ETH <b class="up">+0.40%</b>, XRP <b class="up">+0.50%</b>. BNB is the weak one at <b class="dn">-1.20%</b>.`,[['Open Markets','go:markets',1]]],
 cause:['Why am I losing big?',()=>`You win <b>60%</b> of your trades, but your average loss is <b>2.4×</b> your average win.<br>Main cause: you bet bigger after wins. Do this first: cap your size after 2 wins in a row.`,[['Set size limit','limit',1],['See my stats','go:stats']]],
 signal:['Why this BTC short?',()=>`Entry is 62,104.30 with the stop 3.53% above and the target 7.07% below. That is about <b>2 : 1</b> reward to risk. It is valid for 240 minutes, so check the timer first.`,[['Trade Now','sig',1],['Open chart','chart']]],
 trade:['Check this order for me',()=>o.pct?`You are ${o.side==='buy'?'long':'short'} <b>${o.pct}%</b> of your balance at <b>${o.lev}X</b>. Estimated liquidation is ${f1(liq(o.price||px,o.side,o.lev))}. ${o.lev>=50||o.pct>=50?'That is more risk than you usually take.':'That fits your usual range.'}`:`You trade best in <b>HighVol-Trend</b> and worst in <b>LowVol-Range</b>. Pick a size and I can check the risk.`,[['Back to order','go:trade',1]]],
 risk:['Is this too risky?',()=>`This position is larger or more leveraged than your usual trades, so a small move can close it. Two options: set a stop loss now, or reduce the size.`,[['Set TP/SL','tpgo',1],['Manage position','mng']]],
 loss:['What should I do now?',()=>`Pause first. Three quick entries after a loss is your most expensive pattern. Review the last trade, then come back with your normal size.`,[['Review my stats','go:stats',1],['Set size limit','limit']]],
 buy:['Should I buy BTC right now?',()=>`There is no open long signal on BTC. The live one is a <b>short</b> from 62,104.30, and price is at <b>${f1(px)}</b>. If you still want in, keep it small and set the stop first.`,[['View signal','go:signal',1],['Suggest a low-risk trade','ask:draft']]],
 draft:['Suggest a low-risk trade',()=>`Here is a small one with the stop already set.<span class="apdo"><b class="dh">Draft Order<button type="button" data-k="edit">Edit in order form</button></b>${[['Market','BTC-PERP'],['Side','<i class="tg up">Long</i>'],['Margin','50 USDC'],['Leverage','3× · 150 USDC position'],['Entry','Market · Est. '+f1(px)],['Take Profit','<i class="up">'+f1(px*1.08)+' · +12 USDC</i>'],['Stop Loss','<i class="dn">'+f1(px*.96)+' · −6 USDC</i>']].map(x=>`<u>${x[0]}</u><em>${x[1]}</em>`).join('')}<span class="dp"><b>Deposit to Submit</b>Current balance: 0 USDC<br>Minimum required: 10 USDC</span></span>`,[['Deposit','go:deposit',1]]],
 any:['',()=>`This demo knows a few topics: your habits, today’s signal and the majors. Try one of these.`,[['My habits','ask:cause',1],['Today’s signal','ask:trend']]]
};
const SG=[[['Should I buy BTC right now?','buy'],['Find today\'s trending coins','trend'],['Suggest a low-risk trade','draft']],[['How are the majors doing?','crypto'],['Why this BTC short?','signal']],[['Why am I losing big?','cause'],['Is my size too risky?','risk']]];let sgo=-1;
const chatPaint=()=>{sgo=-1;const sb=vw.lastElementChild?.querySelector('.apsu');if(sb)sb.hidden=true;
 const c=vw.lastElementChild?.querySelector('.apch');if(!c)return;
 c.innerHTML=msgs.length?msgs.map(m=>m.u?`<p class="me">${m.u}</p>`:`<div class="ag">${G}<div>${m.w?'<span class="apdt"><i></i><i></i><i></i></span>':m.t+`<span class="ac">${m.b.map(b=>`<button type="button" class="${b[2]?'gr':'ol'}" data-k="${b[1]}">${b[0]}</button>`).join('')}</span>`}</div></div>`).join(''):`<div class="hi"><img src="app/ghost.webp" width="75" height="71" alt=""><p>Would you like to check out BTC or today's trending coins?</p><button type="button" class="gr" data-k="go:signal">${I.spark}View Signal</button></div>`;
 c.scrollTop=c.scrollHeight};
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ask=(k,u)=>{const a=ANS[k]||ANS.any,id=++busy,txt=a[1]();msgs=msgs.filter(m=>!m.w);msgs.push({u:esc(u||a[0])},{w:1});if(cur!=='chat')goto('chat');else chatPaint();
 setTimeout(()=>{if(id!==busy)return;msgs[msgs.length-1]={t:txt,b:a[2]};if(cur==='chat'){chatPaint();hint()}},calm?200:1100)};

/* ---------- actions ---------- */
const act=(k,b)=>{const [a,v,w]=k.split(':');let ok=true;
 switch(a){
 case 'go':if(v==='on1')mail=0;goto(v);if(k==='go:home'&&cur==='home'&&b&&vw.dataset.first!=='0'&&hist.length===0&&b.getAttribute('aria-label')==='Look around first'){modal()}break;
 case 'back':back();break;
 case 'tab':show(v,'none');break;
 case 'sheet':ovClose();openSh(v,b);break;
 case 'mini':mini();break;
 case 'mail':mail=1;goto('on2');break;
 case 'fundin':goto(mail?'on5b':'on5');break;
 case 'done':toast(v+(w?':'+w:''));backIf();break;
 case 'say':toast(v);break;
 case 'pick':sheetClose();note(cur);toast(v+(w?':'+w:''));break;
 case 'ask1':dlg(v);break;
 case 'delok':ovClose();note(cur);toast('API key deleted');break;
 case 'enok':ovClose();note(cur);toast('Trading enabled');break;
 case 'more':{const m=ovl.querySelector('.mr');m.hidden=!m.hidden;b.setAttribute('aria-expanded',!m.hidden);break}
 case 'unit':unit=v;sheetClose();note(cur);form();break;
 case 'tpback':sheetClose(1);tpsl(tpi);break;
 case 'skin':sk=+v;shp();break;
 case 'show9':sm=v;shp();break;
 case 'sug':{const q=vw.lastElementChild.querySelector('.apsu');sgo=sgo===+v?-1:+v;q.hidden=sgo<0;if(sgo>=0)q.innerHTML=SG[sgo].map(x=>`<button type="button" data-k="ask:${x[1]}">${x[0]}<i>→</i></button>`).join('');break}
 case 'edit':o={...o,side:'buy',type:'Market',price:null,lev:5,pct:1,tp:px*1.08,sl:px*.96};goto('trade');form();toast('Draft order filled in');break;
 case 'dna':{const y=vw.lastElementChild.querySelector('.apbd').scrollTop,a0=cur==='home'?0:-12,b0=v==='home'?0:-12;show(v,'none',y+b0-a0);break}
 case 'brief':analyze();break;
 case 'full':ovClose();vw.lastElementChild.querySelector('.apbd')?.scrollTo({top:560,behavior:calm?'auto':'smooth'});break;
 case 'x':ovClose();note(cur);break;
 case 'limit':toast('Size limit on: 2 wins in a row');break;
 case 'only':toast('This demo trades BTC only');ok=false;break;
 case 'dep':toast('Deposit simulated: 208.32 USDC');backIf();break;
 case 'sig':o={...o,side:'sell',type:'Limit',price:62104.3,tp:57716.23,sl:64298.34,pct:0,lev:Math.min(o.lev,20)};goto('trade');form();toast('Signal filled in');break;
 case 'chart':view='chart';goto('trade');break;
 case 'vw':{view=v;const V=vw.lastElementChild;V.querySelector('.apcht').hidden=v!=='chart';V.querySelectorAll('.apvs button').forEach((x,i)=>x.setAttribute('aria-pressed',(i===0)===(v==='chart')));chart();if(v==='chart')setTimeout(()=>V.querySelector('.apbd').scrollTo({top:0}),60);break}
 case 'mode':{const e=b.querySelector('span');e.textContent=e.textContent==='Cross'?'Isolated':'Cross';break}
 case 'levm':{const m=vw.lastElementChild.querySelector('.aplm');m.hidden=!m.hidden;b.setAttribute('aria-expanded',!m.hidden);hint();return}
 case 'lev':o.lev=+v;vw.lastElementChild.querySelector('.aplm').hidden=true;form();break;
 case 'side':o.side=v;o.tp=o.sl=null;if(o.price&&Math.abs(o.price-px)>200)o.price=px;form();break;
 case 'mid':o.price=Math.round(px*10)/10;if(o.type==='Market')o.type='Limit';form();break;
 case 'pr':o.price=+v;if(o.type==='Market')o.type='Limit';form();break;
 case 'size':return;
 case 'otype':otype();break;
 case 'ot':o.type=OT[v];if(o.type!=='Market'&&!o.price)o.price=Math.round(px*10)/10;sheetClose();note(cur);form();break;
 case 'book':book();break;
 case 'bs':o.side=v;sheetClose();note(cur);form();break;
 case 'sx':sheetClose();note(cur);break;
 case 'tpc':if(o.tp||o.sl){o.tp=o.sl=null;form()}else if(!o.pct){toast('Choose a size first');ok=false}else tpsl(-1);break;
 case 'red':b.setAttribute('aria-checked',b.getAttribute('aria-checked')!=='true');break;
 case 'tpsl':ovClose();tpsl(+b.dataset.i);break;
 case 'tpgo':{goto('trade');const i=pos.findIndex(p=>!p.fix);if(i>=0)setTimeout(()=>tpsl(i),420);break}
 case 'tpn':{const I2=sheet.el.querySelector(`[data-f=${v}]`);I2.value=f1(num(I2.value)*(1+w*.002));upSheet();break}
 case 'tpok':{if(!sheet?.ok){toast('Check the highlighted price');ok=false;break}const t=num(sheet.el.querySelector('[data-f=tp]').value),s=num(sheet.el.querySelector('[data-f=sl]').value);if(tpi<0){o.tp=t;o.sl=s}else{sheet.p.tp=t;sheet.p.sl=s}sheetClose();toast('TP/SL saved');note(cur);form();posH();break}
 case 'pt':bookTab=v;posH();break;
 case 'order':ok=order();break;
 case 'close':closeP(+b.dataset.i);break;
 case 'cancel':pend.splice(+b.dataset.i,1);toast('Order canceled');posH();break;
 case 'mng':ovClose();goto('trade');bookTab='pos';posH();{const B=vw.lastElementChild.querySelector('.apbd');B.scrollTop=B.querySelector('.appt').offsetTop-6}note('trade');break;
 case 'ask':{ovClose();sheetClose(1);ask(v);break}
 case 'fresh':busy++;msgs=[];chatPaint();break;
 }
 if(ok)adv(k)};
/* ---------- tasks ---------- */
const say=()=>{const p=$('.apstep'),t=TASKS[task];box.querySelectorAll('.apt').forEach((b,i)=>{b.setAttribute('aria-pressed',i===task);b.classList.toggle('ok',!!done[i]);b.querySelector('b').textContent=done[i]?'✓':i+1});
 if(!t){p.innerHTML=T('不選任務也可以，直接點手機裡的任何按鈕。','Or skip the tasks and tap anything on the phone.');return}
 if(step>=t.s.length){p.innerHTML=`<b>${T('完成。','Done.')}</b> ${T('可以繼續自由操作，或選下一個任務。','Keep exploring, or pick the next task.')}`;return}
 p.innerHTML=`<b>${step+1}/${t.s.length}</b> ${T(t.s[step][1],t.s[step][2])}`};
const adv=k=>{const t=TASKS[task];if(t&&step<t.s.length){const w=t.s[step][0];if(k===w){step++;if(step>=t.s.length)done[task]=1}else if(k.startsWith('go:')){const j=t.s.findIndex((s,i)=>i>=step&&s[0]===k);if(j>=0){step=j+1;if(step>=t.s.length)done[task]=1}}}say();hint()};
const hint=x=>{requestAnimationFrame(()=>{scr.querySelectorAll('.aphi').forEach(e=>e.classList.remove('aphi'));const t=TASKS[task];let k=x||(t&&step<t.s.length?t.s[step][0]:null);if(!k)return;const root=vw.lastElementChild;
 if(k.startsWith('lev:')&&root?.querySelector('.aplm')?.hidden)k='levm';
 const e=[...scr.querySelectorAll(`[data-k="${k}"]`)].find(e=>!e.closest('[inert],[hidden]')&&(!sheet||sheet.el.contains(e)||k==='sx')&&(!ov||ovl.contains(e)||ov!=='brief'));if(!e)return;e.classList.add('aphi');const w=e.offsetWidth,wd=w>200;e.style.setProperty('--tx',wd?'84%':w>50?'92%':'78%');e.style.setProperty('--ty',wd?'58%':'86%');
 const b=e.closest('.apbd');if(b){const r=e.getBoundingClientRect(),B=b.getBoundingClientRect(),s=B.width/390;if(r.top<B.top||r.bottom>B.bottom-44*s)b.scrollTo({top:b.scrollTop+(r.top-B.top)/s-260,behavior:calm?'auto':'smooth'})}})};
const start=i=>{const t=TASKS[i];task=i;step=0;hist=[];ovClose();sheetClose(1);
 if(t.pre==='fresh'){busy++;msgs=[]}if(t.id==='trd'||t.id==='risk'){o={side:'buy',type:'Limit',price:null,pct:0,lev:20,tp:null,sl:null};view='book';bookTab='pos'}
 show(t.go,'fade');if(t.pre==='brief')modal();if(t.pre==='loss'){const q=2.8866,op=px+780;pos=[{sym:'BTC-PERP',side:'buy',lev:20,qty:q,open:op,margin:q*op/20},eth()];posH();const B=vw.lastElementChild.querySelector('.apbd');B.scrollTo({top:B.querySelector('.appt').offsetTop-6})}say();hint()};

/* ---------- events ---------- */
let drag=0;
box.addEventListener('click',e=>{const t=e.target.closest('[data-t9]');if(t){start(+t.dataset.t9);if(innerWidth<760)stage.scrollIntoView({block:'start',behavior:calm?'auto':'smooth'});return}
 if(e.target.closest('.apre')){done={};pos=[eth()];pend=[];msgs=[];lossAt=0;start(0);return}
 const b=e.target.closest('[data-k]');if(b&&scr.contains(b)&&!drag)act(b.dataset.k,b)});
box.addEventListener('input',e=>{const t=e.target;if(t.matches('.apsd input')){o.pct=+t.value;form()}else if(t.matches('.apqt')){const q=num(t.value);o.pct=Math.min(100,Math.round(q*(unit==='BTC'?(o.price||px):1)/(AV*o.lev)*100));form()}else if(t.matches('.appr')){o.price=num(t.value)||null;form()}else if(t.dataset.f)upSheet()});
box.addEventListener('change',e=>{const t=e.target;if(t.matches('.apsd input')||t.matches('.apqt')){if(o.pct)adv('size');t.blur();form()}else if(t.matches('.appr'))form()});
box.addEventListener('focusin',e=>{if(e.target.matches('.appr,.apqt'))e.target.closest('label').classList.add('has')});
box.addEventListener('focusout',e=>{if(e.target.matches('.appr,.apqt'))setTimeout(form,0)});
box.addEventListener('submit',e=>{e.preventDefault();const i=e.target.querySelector('input'),v=i.value.trim();if(!v)return;sheetClose(1);i.value='';const l=v.toLowerCase();const k=/risk|leverage|size/.test(l)?'risk':/los|habit|behav|mistake|why/.test(l)?'cause':/signal|short|long|trend|btc|bitcoin/.test(l)?'trend':/eth|bnb|xrp|market|crypto|coin/.test(l)?'crypto':'any';ask(k,v)});
box.addEventListener('keydown',e=>{if(e.key!=='Escape')return;if(sheet){sheetClose();note(cur)}else if(ov){ovClose();note(cur)}});
let tm=0;new IntersectionObserver(a=>{const on=a[a.length-1].isIntersecting;clearInterval(tm);if(on)tm=setInterval(tickP,1000)},{threshold:0}).observe(stage);
// load the first screen only when the demo is close
const io=new IntersectionObserver(a=>{if(!a.some(x=>x.isIntersecting))return;io.disconnect();if(!jumped)start(0);setTimeout(()=>['on2','on3','home','bars','ticker','chathead','brief','trade','signal'].forEach(n=>{new Image().src=U(n)}),900)},{rootMargin:'900px 0px'});io.observe(box);
// Wheel: the page keeps its own smooth scroll while passing over the phone; the app scrolls only after the pointer has moved inside it.
{let last=0,mine=false,armed=false,pageAt=0,L=null;
scr.addEventListener('pointermove',e=>{if((e.movementX||e.movementY)&&performance.now()-pageAt>300)armed=true});
scr.addEventListener('pointerleave',()=>armed=false);
addEventListener('wheel',()=>pageAt=performance.now(),{passive:true});
scr.addEventListener('wheel',e=>{if(e.ctrlKey)return;const t=performance.now();
 if(t-last>200){L=null;let n=e.target;while(n&&n!==scr){if(n.scrollHeight>n.clientHeight+1&&/auto|scroll/.test(getComputedStyle(n).overflowY)){const d=e.deltaY;if(d>0?n.scrollTop+n.clientHeight<n.scrollHeight-1:n.scrollTop>0){L=n;break}}n=n.parentElement}mine=armed&&!!L;if(L)L.style.overscrollBehavior=mine?'contain':'auto';if(!mine)armed=false}
 last=t;if(mine)e.stopPropagation()},{passive:true})}
const BS={otype:'trade',book:'trade',tpsl:'trade',unit:'trade',tps:'trade',sacct:'home',snet:'deposit',lang:'fset',mytr:'assets',vdep:'vdet',share:'position',mini:'home'};
let jumped=0;
const jump=s=>{jumped=1;const [t,v,y]=s.split(':');task=-1;hist=[];busy++;ovClose();sheetClose(1);clearInterval(anT);
 if(t==='go'){if(v==='chat')msgs=[];if(v==='trade')view='book';show(v,'none',+y||0);if(v==='ana')analyze()}
 else if(t==='chart'){view='chart';show('trade','none')}
 else if(t==='al'){view='book';show('trade','none');alertC(v,v==='risk'?{lev:100,pc:0,rv:1}:{v:-2251.48,x:4.2})}
 else if(t==='md'){show(v==='del'?'api':'home','none');v==='brief'?modal():dlg(v)}
 else if(t==='sh'){view='book';show(BS[v],'none');if(v==='otype')otype();else if(v==='book')book();else if(v==='tpsl')tpsl(0);else if(v==='mini')mini();else openSh(v)}
 else if(t==='ch'){show('chat','none');if(v==='sug')act('sug:0',null);else{const a=ANS[v];msgs=[{u:esc(a[0])},{t:a[1](),b:a[2]}];chatPaint()}}
 say()};
document.addEventListener('click',e=>{const b=e.target.closest('[data-apjump]');if(!b)return;jump(b.dataset.apjump);const y=stage.getBoundingClientRect();const n=innerWidth<760?74:Math.max(20,(innerHeight-y.height)/2);if(window.__goto)window.__goto(scrollY+y.top-n);else scrollTo({top:scrollY+y.top-n,behavior:calm?'auto':'smooth'})});
if(!calm){const ax=new IntersectionObserver(l=>l.forEach(x=>{if(x.isIntersecting){ax.unobserve(x.target);x.target.classList.remove('pre')}}),{threshold:.3});document.querySelectorAll('.apax .ax').forEach(e=>{e.classList.add('pre');ax.observe(e)})}
document.querySelectorAll('[data-apgo]').forEach(b=>b.addEventListener('click',()=>{const n=document.querySelectorAll('.tocl button')[1];n?n.click():document.getElementById('dexless-ios-2').scrollIntoView()}));
say();
box.__ap={act,show,start,jump,get s(){return{cur,task,step,done,pos,pend,o,ov,sheet:sheet&&sheet.k,px}}};
})();

/* key screens taken apart (#xpl) */
(()=>{const X=document.getElementById('xpl');if(!X)return;const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,$=q=>X.querySelector(q),A=q=>[...X.querySelectorAll(q)];
const st=$('.xst'),d=$('.xd'),base=$('.xb'),ln=$('.xln path'),dot=$('.xln circle'),tg=$('.xtg'),go=$('.xgo');let key='home',cur=0,apart=true,tm=0,tx=26,ty=9,x=26,y=9,raf=0,live=0,until=0,drag=null;
const url=k=>`url(app/k-${k}.webp)`,notes=()=>A(`[data-xn="${key}"] button`);
const pick=i=>{cur=i;notes().forEach((b,n)=>b.setAttribute('aria-pressed',n===i));A('.xl').forEach((l,n)=>l.classList.toggle('on',n===i));wake(900)};
const build=()=>{A('.xl').forEach(l=>l.remove());base.style.backgroundImage=url(key);base.textContent='';notes().forEach((b,i)=>{const [l,t,w,h]=b.dataset.xr.split(',').map(Number),e=document.createElement('div');e.className='xl';e.style.cssText=`left:${l}px;top:${t}px;width:${w}px;height:${h}px;background-image:${url(key)};background-position:${-l}px ${-t}px`;e.dataset.i=i;d.append(e);const o=document.createElement('i');o.className='xh';o.dataset.i=i;o.style.cssText=`left:${l}px;top:${t}px;width:${w}px;height:${h}px`;base.append(o)})};
const set=on=>{apart=on;tg.setAttribute('aria-pressed',on);X.classList.toggle('flat',!on);if(!on){tx=0;ty=0}else{tx=26;ty=9}wake(1000)};
const open=k=>{if(k===key&&apart)return;A('[data-xk]').forEach(b=>{b.setAttribute('aria-pressed',b.dataset.xk===k);if(b.dataset.xk===k)go.dataset.apjump=b.dataset.xj});A('[data-xn]').forEach(o=>o.hidden=o.dataset.xn!==k);
 clearTimeout(tm);X.classList.add('flat','sw');wake(1500);key=k;const im=new Image();im.src=`app/k-${k}.webp`;const w=new Promise(r=>tm=setTimeout(r,calm?0:340));Promise.all([w,im.decode().catch(()=>{})]).then(()=>{if(key!==k)return;build();pick(0);d.getBoundingClientRect();X.classList.remove('sw');set(true)})};
const line=()=>{const l=A('.xl')[cur],b=notes()[cur];if(!l||!b)return;const R=X.getBoundingClientRect(),p=l.getBoundingClientRect(),q=b.getBoundingClientRect(),z=R.width/X.offsetWidth||1,x1=(p.right-R.left)/z-4,y1=(p.top-R.top+p.height/2)/z,x2=(q.left-R.left)/z-12,y2=(q.top-R.top)/z+33;ln.setAttribute('d',`M${x1} ${y1}H${Math.max(x1,x2-46)}L${x2} ${y2}`);dot.setAttribute('cx',x1);dot.setAttribute('cy',y1)};
const tick=()=>{raf=0;x+=(tx-x)*(calm?1:.1);y+=(ty-y)*(calm?1:.1);d.style.setProperty('--xry',x.toFixed(2)+'deg');d.style.setProperty('--xrx',y.toFixed(2)+'deg');line();if(live&&(performance.now()<until||Math.abs(tx-x)+Math.abs(ty-y)>.05))raf=requestAnimationFrame(tick)};
const wake=ms=>{until=Math.max(until,performance.now()+ms);if(!raf)raf=requestAnimationFrame(tick)};
X.addEventListener('pointermove',e=>{if(e.pointerType==='touch'||!apart||drag)return;const r=X.getBoundingClientRect();tx=26+((e.clientX-r.left)/r.width-.5)*26;ty=9-((e.clientY-r.top)/r.height-.5)*18;wake(100)});
st.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,tx,ty}});
addEventListener('pointermove',e=>{if(!drag)return;tx=Math.max(-42,Math.min(48,drag.tx+(e.clientX-drag.x)*.28));if(e.pointerType!=='touch')ty=Math.max(-14,Math.min(26,drag.ty-(e.clientY-drag.y)*.16));wake(100)});
['pointerup','pointercancel'].forEach(n=>addEventListener(n,()=>drag=null));
X.addEventListener('click',e=>{const k=e.target.closest('[data-xk]'),n=e.target.closest('[data-xr]'),l=e.target.closest('.xl,.xh');if(k)open(k.dataset.xk);else if(n){if(!apart)set(true);pick(notes().indexOf(n))}else if(l){if(!apart)set(true);pick(+l.dataset.i)}else if(e.target.closest('.xtg'))set(!apart)});
A('[data-xr]').forEach(b=>b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&apart)pick(notes().indexOf(b))}));
d.addEventListener('transitionend',()=>wake(120));addEventListener('resize',()=>wake(200));new MutationObserver(()=>wake(300)).observe(document.documentElement,{attributes:true,attributeFilter:['data-lang']});
X.classList.add('flat');let first=1;new IntersectionObserver(l=>{const v=l[l.length-1];live=v.isIntersecting;if(live&&first===1){first=2;build();pick(0)}if(v.intersectionRatio>.3&&first===2){first=0;set(true);A('[data-xk]').forEach(b=>{new Image().src=`app/k-${b.dataset.xk}.webp`})}if(live)wake(300)},{threshold:[0,.3]}).observe(X)})();
