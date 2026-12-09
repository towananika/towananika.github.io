// 今日のナチャ（/nacha/daily/）2026-12-09 remitech
//   「毎日ログインしてナチャのアイテムを貰えるようにしよ。また、お守りとかお言葉があるようにして、共有しやすく。目標として友だちに共有し合って楽しめるように。」
// しくみ
//   - 毎日：お守り1つ＋お言葉1つ（日付と人で決まる。友だちとちがうものが出るので見せ合える）。ログインしなくてもひらける（はじめの一歩を止めない）
//   - ログインしている人：ひらいた日をサーバー（worker の POST /nacha/daily、nd:<id>）に記録し、会えた日の数でアイテムがたまる
//   - 来なかった日があっても何も減らない。連続日数は数えない（NACHA_CORE「毎日来ないと損をする仕組み」は入れない）
//   - 友だちにおくる：画像（縦 3:4 / X 用 16:9）とリンク。リンクを開くと「〇〇さんからお守りが届いた」と出て、お返しができる
// 色は 朱・金・紙・墨 だけ（chrome.css の --n-*）。漢字は 那茶。
(function(){
  var API='https://remitech-chores.jaykim-can.workers.dev/nacha/daily', KEY='nacha-auth', HUBKEY='remitech-auth';
  var PAGE='https://towananika.github.io/nacha/daily/';
  var C={red:'#b83823',gold:'#f2c14e',paper:'#fbf9f4',ink:'#2b241e'};
  var $=function(id){return document.getElementById(id)};

  // ---- お守り（bag=袋の色、ink=字の色）。季節のものは期間中に出る ----
  var KINDS=[
    {k:'笑顔守',ja:'えがお守',en:'Smile charm',ja2:'笑う日を、ナチャが見守るよ',en2:'Nacha watches over your smiling days',bag:C.red,ink:C.gold},
    {k:'元気守',ja:'げんき守',en:'Energy charm',ja2:'元気な一日を、ナチャが応援するよ',en2:'Nacha cheers on your lively day',bag:C.gold,ink:C.red},
    {k:'一休守',ja:'ひとやすみ守',en:'Rest charm',ja2:'ひと休みする君を、ナチャが見守るよ',en2:'Nacha watches over you while you rest',bag:C.ink,ink:C.gold},
    {k:'勇気守',ja:'ゆうき守',en:'Courage charm',ja2:'一歩ふみだす君の背中に、ナチャがいるよ',en2:'Nacha is right behind you as you step forward',bag:C.red,ink:C.paper},
    {k:'仲良守',ja:'なかよし守',en:'Friendship charm',ja2:'君と友だちのあいだに、ナチャがいるよ',en2:'Nacha is there between you and your friends',bag:C.paper,ink:C.red},
    {k:'学守',ja:'まなび守',en:'Learning charm',ja2:'学ぶ君のとなりで、ナチャも勉強中',en2:'Nacha is studying right beside you',bag:C.gold,ink:C.ink},
    {k:'安心守',ja:'あんしん守',en:'Peace charm',ja2:'ほっとできる時間を、ナチャが見守るよ',en2:'Nacha watches over your calm moments',bag:C.ink,ink:C.paper},
    {k:'感謝守',ja:'ありがとう守',en:'Thank-you charm',ja2:'ありがとうの気持ちを、ナチャがとどけるよ',en2:'Nacha carries your thank-yous along',bag:C.paper,ink:C.ink}
  ];
  var SEASON_KINDS={
    xmas:{k:'聖夜守',ja:'クリスマス守',en:'Christmas charm',ja2:'メリークリスマス！ 君の心にも灯りを',en2:'Merry Christmas! A little light for your heart',bag:C.red,ink:C.gold,label:'Merry Christmas'},
    yearend:{k:'年越守',ja:'よいお年を守',en:'Year-end charm',ja2:'今年もありがとう。よいお年を！',en2:'Thank you for this year. Happy holidays!',bag:C.ink,ink:C.gold,label:'Happy Holidays'},
    newyear:{k:'新春守',ja:'あけおめ守',en:'New Year charm',ja2:'あけましておめでとう！ 今年もよろしくね',en2:'Happy New Year! Let’s have a good year together',bag:C.gold,ink:C.red,label:'Happy New Year'}
  };
  var KIND_IDS=KINDS.length;   // 0..7 = ふだん、8 = xmas、9 = yearend、10 = newyear
  var SEASON_ORDER=['xmas','yearend','newyear'];
  function kindOf(i){return i<KIND_IDS?KINDS[i]:SEASON_KINDS[SEASON_ORDER[i-KIND_IDS]]}

  // ---- お言葉（ナチャの言葉。約束・ご利益はうたわない）----
  var WORDS=[
    ['小さな「できた」を、ひとつ見つけよう。僕がはなまるをあげるね。','Find one small “I did it” today. I’ll give you a gold star.'],
    ['急がなくて大丈夫。蓮の花も、ゆっくり咲くんだよ。','No need to hurry. Even lotus flowers bloom slowly.'],
    ['だれかにやさしくした日は、君も少しやさしくなれる。','When you are kind to someone, you get a little kinder too.'],
    ['つかれたら休もう。休むのも、お参りのひとつだよ。','When you are tired, rest. Resting is a kind of prayer too.'],
    ['「ありがとう」は、言った人もあたたかくなるおまじない。','“Thank you” is a spell that warms the one who says it, too.'],
    ['内緒でいいことをすると、心がぽかぽかするよ。','A secret good deed makes your heart feel warm.'],
    ['昨日の君より、ほんの一歩。それで満点！','Just one step past yesterday’s you. That’s a perfect score!'],
    ['泣いた日も、ちゃんと前に進んでるよ。','Even on days you cry, you are still moving forward.'],
    ['深呼吸をひとつ。心のお掃除の時間だよ。','One deep breath. Time to tidy up your heart.'],
    ['くらべなくていいよ。君の花は、君の色で咲く。','No need to compare. Your flower blooms in your own color.'],
    ['わからないことは、聞いていいんだよ。僕もよく聞くもん。','It’s okay to ask. I ask all the time!'],
    ['ごはんをおいしく食べられたら、今日はいい日。','If you enjoyed your meal, today is a good day.'],
    ['怒りの火は、小さいうちに「ふーっ」と消そう。','Blow out the fire of anger while it is still small.'],
    ['失敗は、次にうまくいくための練習だよ。','A mistake is practice for doing better next time.'],
    ['君が笑うと、まわりも少し明るくなるんだ。','When you smile, everything around you gets a little brighter.'],
    ['今日できなかったことは、明日の君にまかせよう。','What you couldn’t do today, leave to tomorrow’s you.'],
    ['大切な人に、短いメッセージを送ってみよう。','Try sending a short message to someone you care about.'],
    ['こわい時は、僕の名前を呼んでね。となりにいるよ。','When you are scared, call my name. I’m right beside you.'],
    ['小さな神様だって、大きなことができるんだ。','Even a small god can do big things.'],
    ['ゆるすことは、自分の心を軽くすることだよ。','Forgiving is how you make your own heart lighter.'],
    ['手を合わせると、心が「いま」に戻ってくるよ。','When you put your hands together, your heart comes back to now.'],
    ['ほめられなくても、がんばった君を僕は見てたよ。','Even if no one praised you, I saw how hard you tried.'],
    ['空を見上げてごらん。今日の空は、今日だけだよ。','Look up at the sky. Today’s sky only happens today.'],
    ['いいことは、分けるともっと大きくなる。','Good things grow bigger when you share them.'],
    ['ゆっくり眠るのも、明日へのお守りだよ。','A good night’s sleep is a charm for tomorrow.'],
    ['ちがう考えの人が、新しい景色を見せてくれるよ。','People who think differently show you new views.'],
    ['自分にも「おつかれさま」を言ってあげてね。','Say “good job today” to yourself, too.'],
    ['ひとりじゃないよ。僕も、仲間の神様もいるよ。','You are not alone. I’m here, and so are my friends.'],
    ['ひとつずつ、灯りをともしていこう。','Let’s light one lantern at a time.'],
    ['今日の君に会えて、うれしいな。','I’m so happy I got to see you today.']
  ];
  var SEASON_WORDS={
    xmas:[['メリークリスマス！ 今年もがんばった君に、僕から小さなおくりもの。','Merry Christmas! A little gift from me, for doing your best this year.'],
      ['大切な人に「ありがとう」をとどける季節だね。','It’s the season to tell the people you love “thank you.”'],
      ['灯りをひとつ、君の心にもともそう。メリークリスマス！','Let’s light a little lamp in your heart, too. Merry Christmas!']],
    yearend:[['今年もいっしょにいてくれてありがとう。よいお年を！','Thank you for being with me this year. Happy holidays!'],
      ['がんばった一年に、はなまる。ゆっくり休んでね。','A gold star for a year of hard work. Rest well.']],
    newyear:[['あけましておめでとう！ 今年も君のとなりにいるよ。','Happy New Year! I’ll be right beside you this year too.'],
      ['あけましておめでとう！ 新しい一年、ゆっくりいこうね。','Happy New Year! Let’s take this new year one step at a time.']]
  };
  // お言葉の番号：0..29 = ふだん、30.. = 季節（xmas → yearend → newyear の順）
  var ALLW=WORDS.slice(),SW_START={};
  SEASON_ORDER.forEach(function(s){SW_START[s]=ALLW.length;ALLW=ALLW.concat(SEASON_WORDS[s])});

  // ---- アイテム（会えた日の数で1つずつ。13日目からはもう一周して数がふえる）----
  var ITEMS=[
    {e:'🪷',ja:'蓮のつぼみ',en:'Lotus bud',d:'はじめて会えた日のしるし',de:'A mark of the day we first met'},
    {e:'🔔',ja:'ちいさな鈴',en:'Little bell',d:'鳴らすと、ナチャがふりむくよ',de:'Ring it and Nacha turns around'},
    {e:'🎀',ja:'赤いリボン',en:'Red ribbon',d:'ナチャのおだんご頭のリボン',de:'The ribbon from Nacha’s hair buns'},
    {e:'🍵',ja:'ひと休みのお茶',en:'Cup of tea',d:'ほっとひと息つくときに',de:'For a calm little break'},
    {e:'🏮',ja:'ちょうちん',en:'Lantern',d:'夜道をやさしく照らすよ',de:'Lights the night road gently'},
    {img:'../assets/nacha-wheels.webp',ja:'風火輪',en:'Wind-fire wheels',d:'ナチャの乗りもの。どこへでも行けるよ',de:'Nacha’s ride. It can go anywhere'},
    {e:'🍡',ja:'おだんご',en:'Dango',d:'ナチャの大好物',de:'Nacha’s favorite snack'},
    {e:'🌙',ja:'月のかけら',en:'Piece of the moon',d:'ねむれない夜のお守り',de:'For nights you can’t sleep'},
    {e:'🐉',ja:'竜のししゅう',en:'Dragon embroidery',d:'ナチャの服にいる竜',de:'The dragon on Nacha’s clothes'},
    {e:'⭐',ja:'金の星',en:'Gold star',d:'がんばった君へのはなまる',de:'A gold star for your hard work'},
    {e:'🎐',ja:'風鈴',en:'Wind chime',d:'すずしい音で心がととのうよ',de:'Its cool sound settles the heart'},
    {img:'../assets/nacha-spear.webp',ja:'火焔槍',en:'Flame spear',d:'ナチャのたからもの。やさしさを守るためだけに使うよ',de:'Nacha’s treasure, used only to protect kindness'}
  ];
  var SEASON_ITEMS={
    xmas:{e:'🎄',ja:'ナチャのツリー',en:'Nacha’s tree',d:'クリスマスの間だけ',de:'Only during Christmas'},
    xpeak:{e:'🎁',ja:'サンタナチャのおくりもの',en:'Santa Nacha’s gift',d:'12/24〜27だけ',de:'Only Dec 24–27'},
    yearend:{e:'🎍',ja:'門松',en:'New Year pine',d:'年末年始だけ',de:'Only at New Year'},
    newyear:{e:'🎍',ja:'門松',en:'New Year pine',d:'年末年始だけ',de:'Only at New Year'}
  };

  // ---- 日付（日本・韓国時間）と季節 ----
  function today(){return new Date(Date.now()+9*3600*1000).toISOString().slice(0,10)}
  function seasonOf(ds){   // ds = 'YYYY-MM-DD'
    var q=(location.search.match(/[?&]season=([a-z-]+)/)||[])[1];   // 見本：?season=xmas など（chrome.js と同じ）
    if(q==='xmas'||q==='xmas-peak')return q==='xmas-peak'?'xpeak':'xmas';
    if(q==='newyear')return 'newyear';
    var md=ds.slice(5);
    if(md>='12-24'&&md<='12-27')return 'xpeak';
    if(md>='12-14'&&md<='12-27')return 'xmas';
    if(md>='12-28'&&md<='12-31')return 'yearend';
    if(md>='01-01'&&md<='01-03')return 'newyear';
    return '';
  }
  function hash(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}

  // ---- ログイン（team.js と同じ鍵）----
  function readAuth(k){try{var v=JSON.parse(localStorage.getItem(k)||'null');return v&&v.token&&v.exp>Date.now()?v:null}catch(e){return null}}
  var auth=readAuth(KEY)||readAuth(HUBKEY);
  function devId(){try{var v=localStorage.getItem('nacha-daily-dev');if(!v){v=Math.random().toString(36).slice(2,10);localStorage.setItem('nacha-daily-dev',v)}return v}catch(e){return 'guest'}}
  function who(){return auth&&auth.user&&auth.user.id?'u:'+auth.user.id:'d:'+devId()}

  // 今日の組み合わせ（その人・その日で決まる）
  function pickFor(ds,w){
    var h=hash(ds+'|'+w),s=seasonOf(ds),sk=s==='xpeak'?'xmas':s;
    var kind=sk?KIND_IDS+SEASON_ORDER.indexOf(sk):h%KIND_IDS;
    var word=(sk&&(h>>>8)%2===0)?SW_START[sk]+((h>>>12)%SEASON_WORDS[sk].length):(h>>>4)%WORDS.length;
    return {o:kind,w:word,d:ds};
  }

  // ---- ことば（UI）----
  var T={
    ja:{title:'今日のナチャ',sub:'毎日ひとつ、お守りとお言葉がもらえるよ。友だちにもおくってね',
      hiNew:'はじめまして！ 僕はナチャ。今日のお守りをどうぞ',hiBack:'おかえり！ また会えてうれしいな',hiAgain:'今日も来てくれてありがとう！',hiDone:'これが君の今日のお守りだよ。友だちにもおくってみてね',
      days:'ナチャに会えた日',dayUnit:'日',open:'タップしてお守りをひらく',opening:'ひらいているよ…',
      gotItem:'今日のアイテム',more:'あしたも来てね。次は「{n}」がもらえるよ',
      send:'友だちにおくる',line:'LINEでおくる',x:'Xにのせる',saveT:'画像を保存（縦）',saveW:'画像を保存（X用・横）',copy:'リンクをコピー',copied:'リンクをコピーしました',
      name:'おくる人の名前（なくてもOK）',namePh:'ニックネーム',
      itemsH:'ナチャのアイテム帳',itemsNote:'来られない日があっても、集めたものはなくなりません。',
      loginAsk:'ログインすると、ナチャに会えた日ごとにアイテムがもらえるよ',login:'ログインしてアイテムをもらう',join:'はじめての人は会員登録',
      locked:'あと{n}日',seasonH:'季節のアイテム',
      giftFrom:'{f}さんから、ナチャのお守りが届いたよ',giftAnon:'ナチャのお守りが届いたよ',giftBack:'お返しに、自分のお守りもひらく',
      gotH:'友だちからもらったお守り',gotNone:'まだありません。友だちにおくると、お返しが届くかも',
      shareText:'ナチャから今日のお守りをもらったよ。君のお守りは何かな？',shareFrom:'{f}より',
      err:'通信できませんでした。お守りはひらけますが、アイテムはあとで記録されます',
      cardTitle:'今日のナチャのお守り',cardFoot:'ナチャに会いにきてね'},
    en:{title:'Nacha today',sub:'Get one charm and one word from Nacha every day. Send them to friends, too!',
      hiNew:'Nice to meet you! I’m Nacha. Here’s your charm for today',hiBack:'Welcome back! I’m so happy to see you again',hiAgain:'Thanks for coming again today!',hiDone:'Here’s your charm for today. Try sending it to a friend!',
      days:'Days with Nacha',dayUnit:'',open:'Tap to open your charm',opening:'Opening…',
      gotItem:'Today’s item',more:'Come back tomorrow for “{n}”',
      send:'Send to a friend',line:'Send on LINE',x:'Post on X',saveT:'Save image (portrait)',saveW:'Save image (for X)',copy:'Copy link',copied:'Link copied',
      name:'Your name (optional)',namePh:'Nickname',
      itemsH:'Nacha’s item book',itemsNote:'Missed a day? Nothing you collected ever goes away.',
      loginAsk:'Log in to get an item for every day you visit Nacha',login:'Log in to get items',join:'New here? Sign up',
      locked:'{n} more days',seasonH:'Seasonal items',
      giftFrom:'{f} sent you a charm from Nacha',giftAnon:'A charm from Nacha has arrived',giftBack:'Open your own charm to send one back',
      gotH:'Charms from friends',gotNone:'None yet. Send one to a friend and you might get one back',
      shareText:'I got today’s charm from Nacha. What will yours be?',shareFrom:'From {f}',
      err:'Could not connect. You can still open the charm; your item will be saved later',
      cardTitle:'Nacha’s charm for today',cardFoot:'Come and see Nacha'}
  };
  function lang(){return document.documentElement.lang==='ja'?'ja':'en'}
  function t(k,v){var s=(T[lang()]||T.en)[k]||T.ja[k]||k;if(v)for(var x in v)s=s.split('{'+x+'}').join(v[x]);return s}
  function nm(o){return lang()==='ja'?o.ja:o.en}
  function wordText(i){var w=ALLW[i];return w?(lang()==='ja'?w[0]:w[1]):''}

  // ---- 受け取ったお守り・おくる人の名前（この端末）----
  function loadGot(){try{var a=JSON.parse(localStorage.getItem('nacha-daily-got')||'[]');return Array.isArray(a)?a:[]}catch(e){return []}}
  function saveGot(a){try{localStorage.setItem('nacha-daily-got',JSON.stringify(a.slice(0,50)))}catch(e){}}
  function cleanName(s){return String(s||'').replace(/[\u0000-\u001f<>]/g,'').trim().slice(0,16)}
  function validPick(p){return p&&p.o>=0&&p.o<KIND_IDS+3&&p.w>=0&&p.w<ALLW.length&&/^\d{4}-\d{2}-\d{2}$/.test(p.d)}

  // ---- 状態 ----
  var dates=null;          // サーバーの「会えた日」（ログイン中だけ）
  var mine=null;           // 今日の自分のお守り
  var view=null;           // いま見せているお守り（自分 or もらったもの）
  var gift=null;           // リンクで届いたお守り
  var opened=false;

  // ---- サーバー ----
  function api(op){
    return fetch(API,{method:'POST',cache:'no-store',headers:{'Content-Type':'application/json','Authorization':'Bearer '+auth.token},body:JSON.stringify({op:op})})
      .then(function(r){if(r.status===401){auth=null;return null}return r.ok?r.json():Promise.reject(r.status)});
  }

  // ---- 画像（canvas）----
  var imgN=new Image();imgN.src='../assets/nacha-pray.webp';
  function imgReady(){return new Promise(function(ok){if(imgN.complete&&imgN.naturalWidth)ok();else{imgN.onload=ok;imgN.onerror=ok}})}
  var FONT='"Shippori Mincho","Hiragino Mincho ProN","Yu Mincho",serif';
  function fontsReady(){try{return Promise.all([document.fonts.load('700 60px "Shippori Mincho"','今日のナチャお守り'),document.fonts.load('600 40px "Shippori Mincho"','あ')]).catch(function(){})}catch(e){return Promise.resolve()}}
  function rr(x,X,Y,W,H,r){x.beginPath();x.moveTo(X+r,Y);x.arcTo(X+W,Y,X+W,Y+H,r);x.arcTo(X+W,Y+H,X,Y+H,r);x.arcTo(X,Y+H,X,Y,r);x.arcTo(X,Y,X+W,Y,r);x.closePath()}
  function wrap(x,text,maxW){
    var lines=[],line='',parts=lang()==='ja'?text.split(''):text.split(/(\s+)/);
    parts.forEach(function(p){
      if(x.measureText(line+p).width>maxW&&line.trim()){lines.push(line.trim());line=p.trim()?p:''}
      else line+=p;
      // 行頭に句読点が来ないように
      if(lang()==='ja'&&lines.length&&/^[、。！？」』）]/.test(line)){lines[lines.length-1]+=line[0];line=line.slice(1)}
    });
    if(line.trim())lines.push(line.trim());
    return lines;
  }
  function drawBag(x,X,Y,W,H,kind){
    // ひも
    x.strokeStyle=C.gold;x.lineWidth=W*0.05;x.lineCap='round';
    x.beginPath();x.ellipse(X+W/2,Y-H*0.06,W*0.13,H*0.07,0,0,Math.PI*2);x.stroke();
    // 袋
    x.save();x.shadowColor='rgba(43,36,30,.25)';x.shadowBlur=W*0.12;x.shadowOffsetY=W*0.05;
    x.fillStyle=kind.bag;x.beginPath();
    x.moveTo(X+W*0.18,Y);x.lineTo(X+W*0.82,Y);x.quadraticCurveTo(X+W,Y,X+W,Y+W*0.22);
    x.lineTo(X+W,Y+H-W*0.08);x.quadraticCurveTo(X+W,Y+H,X+W*0.9,Y+H);x.lineTo(X+W*0.1,Y+H);x.quadraticCurveTo(X,Y+H,X,Y+H-W*0.08);
    x.lineTo(X,Y+W*0.22);x.quadraticCurveTo(X,Y,X+W*0.18,Y);x.closePath();x.fill();x.restore();
    if(kind.bag===C.paper){x.strokeStyle=C.red;x.lineWidth=W*0.02;x.stroke()}
    // 金の内わく
    x.strokeStyle=kind.bag===C.gold?C.red:C.gold;x.lineWidth=W*0.018;rr(x,X+W*0.09,Y+H*0.1,W*0.82,H*0.82,W*0.06);x.stroke();
    // 結び目
    x.fillStyle=C.gold;x.beginPath();x.arc(X+W/2,Y+H*0.035,W*0.07,0,Math.PI*2);x.fill();
    // 字（たて書き）
    var chars=kind.k.split(''),n=chars.length,fs=Math.min(W*0.42,(H*0.66)/n);
    x.fillStyle=kind.ink;x.font='700 '+Math.round(fs)+'px '+FONT;x.textAlign='center';x.textBaseline='middle';
    var top=Y+H*0.52-(n-1)*fs*1.05/2;
    chars.forEach(function(ch,i){x.fillText(ch,X+W/2,top+i*fs*1.05)});
    x.textBaseline='alphabetic';
  }
  function drawSeal(x,X,Y,S){
    x.fillStyle=C.red;rr(x,X,Y,S,S,S*0.12);x.fill();
    x.strokeStyle=C.paper;x.lineWidth=S*0.03;rr(x,X+S*0.08,Y+S*0.08,S*0.84,S*0.84,S*0.08);x.stroke();
    x.fillStyle=C.paper;x.font='700 '+Math.round(S*0.36)+'px '+FONT;x.textAlign='center';x.textBaseline='middle';
    x.fillText('那',X+S/2,Y+S*0.31);x.fillText('茶',X+S/2,Y+S*0.69);x.textBaseline='alphabetic';
  }
  function drawSparkles(x,W,H,n,seed){
    x.fillStyle=C.gold;
    for(var i=0;i<n;i++){var h=hash(seed+':'+i),px=(h%1000)/1000*W,py=((h>>>10)%1000)/1000*H,s=6+(h>>>20)%10;
      x.beginPath();x.moveTo(px,py-s);x.quadraticCurveTo(px,py,px+s,py);x.quadraticCurveTo(px,py,px,py+s);x.quadraticCurveTo(px,py,px-s,py);x.quadraticCurveTo(px,py,px,py-s);x.fill()}
  }
  function drawCard(p,wide,from){
    var W=wide?1920:1080,H=wide?1080:1440,c=document.createElement('canvas');c.width=W;c.height=H;
    var x=c.getContext('2d'),kind=kindOf(p.o),word=wordText(p.w),s=seasonOf(p.d);
    x.fillStyle=C.paper;x.fillRect(0,0,W,H);
    // やわらかい光の輪
    var gx=wide?560:540,gy=wide?560:560,g=x.createRadialGradient(gx,gy,40,gx,gy,wide?520:520);
    g.addColorStop(0,'rgba(242,193,78,.45)');g.addColorStop(1,'rgba(242,193,78,0)');x.fillStyle=g;x.fillRect(0,0,W,H);
    drawSparkles(x,W,H,s?28:14,p.d+p.o);
    // わく
    x.strokeStyle=C.red;x.lineWidth=12;rr(x,30,30,W-60,H-60,36);x.stroke();
    x.strokeStyle=C.gold;x.lineWidth=3;rr(x,52,52,W-104,H-104,26);x.stroke();
    var title=t('cardTitle'),dt=p.d.replace(/-/g,'.'),label=kind.label||'';
    x.textAlign='center';
    if(!wide){
      x.fillStyle=C.red;x.font='700 64px '+FONT;x.fillText(title,W/2,150);
      x.fillStyle=C.ink;x.font='600 34px '+FONT;x.fillText(dt+(label?'  ✦ '+label+' ✦':''),W/2,208);
      var ih=560,iw=imgN.naturalWidth?ih*imgN.naturalWidth/imgN.naturalHeight:0;
      if(iw)x.drawImage(imgN,300-iw/2,250,iw,ih);
      drawBag(x,620,300,300,460,kind);
      x.fillStyle=C.ink;x.font='600 34px '+FONT;x.fillText(nm(kind),770,820);
      // お言葉
      x.fillStyle='#ffffff';rr(x,90,860,W-180,350,28);x.fill();x.strokeStyle=C.gold;x.lineWidth=4;x.stroke();
      x.fillStyle=C.ink;x.font='700 50px '+FONT;
      var ls=wrap(x,word,W-280),lh=74,y0=1035-(ls.length-1)*lh/2+16;
      ls.forEach(function(l,i){x.fillText(l,W/2,y0+i*lh)});
      if(from){x.fillStyle=C.red;x.font='600 32px '+FONT;x.fillText(t('shareFrom',{f:from}),W/2,1190)}
      x.fillStyle=C.ink;x.font='600 30px '+FONT;x.textAlign='left';
      x.fillText(t('cardFoot'),100,1300);x.fillStyle=C.red;x.font='600 28px '+FONT;x.fillText('towananika.github.io/nacha/daily/',100,1346);
      drawSeal(x,W-210,1240,120);
    }else{
      var ih2=760,iw2=imgN.naturalWidth?ih2*imgN.naturalWidth/imgN.naturalHeight:0;
      if(iw2)x.drawImage(imgN,330-iw2/2,180,iw2,ih2);
      drawBag(x,620,290,300,460,kind);
      x.fillStyle=C.ink;x.font='600 34px '+FONT;x.fillText(nm(kind),770,815);
      var cx=1390;
      x.fillStyle=C.red;x.font='700 64px '+FONT;x.fillText(title,cx,190);
      x.fillStyle=C.ink;x.font='600 34px '+FONT;x.fillText(dt+(label?'  ✦ '+label+' ✦':''),cx,248);
      x.fillStyle='#ffffff';rr(x,1010,300,760,470,28);x.fill();x.strokeStyle=C.gold;x.lineWidth=4;x.stroke();
      x.fillStyle=C.ink;x.font='700 52px '+FONT;
      var ls2=wrap(x,word,660),lh2=78,y2=545-(ls2.length-1)*lh2/2+16;
      ls2.forEach(function(l,i){x.fillText(l,cx,y2+i*lh2)});
      if(from){x.fillStyle=C.red;x.font='600 32px '+FONT;x.fillText(t('shareFrom',{f:from}),cx,745)}
      x.textAlign='left';x.fillStyle=C.ink;x.font='600 32px '+FONT;x.fillText(t('cardFoot'),1010,900);
      x.fillStyle=C.red;x.font='600 30px '+FONT;x.fillText('towananika.github.io/nacha/daily/',1010,950);
      drawSeal(x,W-210,850,120);
    }
    return c;
  }
  function render(p,from){return Promise.all([imgReady(),fontsReady()]).then(function(){return drawCard(p,false,from)})}

  // ---- 共有 ----
  function myName(){try{return cleanName(localStorage.getItem('nacha-daily-name'))}catch(e){return ''}}
  function linkFor(p){
    var f=myName(),u=PAGE+'?o='+p.o+'&w='+p.w+'&d='+p.d.replace(/-/g,'');
    return f?u+'&f='+encodeURIComponent(f):u;
  }
  function toast(msg){var e=$('toast');if(!e)return;e.textContent=msg;e.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(function(){e.hidden=true},2200)}
  function copyLink(u){
    (navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(function(){toast(t('copied'))},function(){window.prompt(t('copy'),u)});
  }
  function download(c,name){
    c.toBlob(function(b){var a=document.createElement('a');a.download=name;a.href=URL.createObjectURL(b);document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},1500)},'image/png');
  }
  function shareMine(){
    var p=view,u=linkFor(p),text=t('shareText');
    Promise.all([imgReady(),fontsReady()]).then(function(){
      var c=drawCard(p,false,myName());
      c.toBlob(function(b){
        var file=null;try{file=new File([b],'nacha-omamori.png',{type:'image/png'})}catch(e){}
        var data={title:t('cardTitle'),text:text+'\n'+u};
        if(file&&navigator.canShare&&navigator.canShare({files:[file]}))data.files=[file];
        if(navigator.share)navigator.share(data).catch(function(){});
        else copyLink(u);
      },'image/png');
    });
  }

  // ---- 画面 ----
  var viewFrom='';
  function show(p,from){
    view=p;viewFrom=from||'';
    render(p,from).then(function(c){$('cardImg').src=c.toDataURL('image/png');$('cardImg').alt=nm(kindOf(p.o))+' — '+wordText(p.w)});
    $('cardBox').hidden=false;
  }
  function itemFor(n){return ITEMS[(n-1)%ITEMS.length]}
  function collection(){
    var cnt=ITEMS.map(function(){return 0}),sea={};
    (dates||[]).forEach(function(d,i){
      cnt[i%ITEMS.length]++;
      var s=seasonOf(d);
      if(s){var key=s==='yearend'?'newyear':s;sea[key]=(sea[key]||0)+1;if(s==='xpeak')sea.xmas=(sea.xmas||0)+1}
    });
    return {cnt:cnt,sea:sea};
  }
  function itemIcon(it){return it.img?'<img src="'+it.img+'" alt="" loading="lazy">':'<span aria-hidden="true">'+it.e+'</span>'}
  function esc(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
  function renderItems(){
    var box=$('items'),n=dates?dates.length:0,col=collection();
    $('loginAsk').hidden=!!auth;
    box.innerHTML=ITEMS.map(function(it,i){
      var have=col.cnt[i];
      return '<li class="dl-item'+(have?'':' off')+'" title="'+esc(have?(lang()==='ja'?it.d:it.de):'')+'">'+
        '<b class="dl-ico">'+(have?itemIcon(it):'<span aria-hidden="true">？</span>')+'</b>'+
        '<span class="dl-iname">'+(have?esc(nm(it)):esc(t('locked',{n:i+1-n})))+'</span>'+(have>1?'<i class="dl-cnt">×'+have+'</i>':'')+'</li>';
    }).join('');
    var sk=['xmas','xpeak','newyear'].filter(function(k){return col.sea[k]});
    $('seaH').hidden=!sk.length;
    $('seaItems').innerHTML=sk.map(function(k){var it=SEASON_ITEMS[k];return '<li class="dl-item"><b class="dl-ico">'+itemIcon(it)+'</b><span class="dl-iname">'+esc(nm(it))+'</span>'+(col.sea[k]>1?'<i class="dl-cnt">×'+col.sea[k]+'</i>':'')+'</li>'}).join('');
    $('days').hidden=!auth;
    $('dayN').textContent=n;
  }
  function renderGreeting(){
    var g;
    if(gift&&!opened)g=gift.f?t('giftFrom',{f:gift.f}):t('giftAnon');
    else if(opened)g=t('hiDone');
    else if(!dates||!dates.length)g=auth&&dates?t('hiNew'):t('hiNew');
    else{
      var last=dates[dates.length-1],gap=(Date.parse(today())-Date.parse(last))/864e5;
      g=gap>1?t('hiBack'):t('hiAgain');
    }
    $('greet').textContent=g;
  }
  function renderTodayItem(added){
    var box=$('todayItem');
    if(!auth||!dates||!dates.length||dates[dates.length-1]!==today()){box.hidden=true;return}
    var n=dates.length,it=itemFor(n),s=seasonOf(today()),extra=s?SEASON_ITEMS[s]:null;
    box.innerHTML='<p class="dl-tl">'+esc(t('gotItem'))+'</p><div class="dl-got'+(added?' pop':'')+'"><b class="dl-ico">'+itemIcon(it)+'</b><span><b>'+esc(nm(it))+'</b><small>'+esc(lang()==='ja'?it.d:it.de)+'</small></span></div>'+
      (extra?'<div class="dl-got'+(added?' pop':'')+'"><b class="dl-ico">'+itemIcon(extra)+'</b><span><b>'+esc(nm(extra))+'</b><small>'+esc(lang()==='ja'?extra.d:extra.de)+'</small></span></div>':'')+
      '<p class="dl-more">'+esc(t('more',{n:nm(itemFor(n+1))}))+'</p>';
    box.hidden=false;
  }
  function renderGot(){
    var a=loadGot(),box=$('gotList');
    $('gotNone').hidden=!!a.length;
    box.innerHTML=a.map(function(g,i){var k=kindOf(g.o);return '<li><button type="button" class="dl-gbtn" data-i="'+i+'"><b class="dl-mini" style="--bag:'+k.bag+';--ink:'+k.ink+'">'+esc(k.k.slice(0,1))+'</b><span><b>'+esc(nm(k))+'</b><small>'+esc((g.f?t('shareFrom',{f:g.f})+' · ':'')+g.d.replace(/-/g,'.'))+'</small></span></button></li>'}).join('');
  }
  function renderStatic(){
    [].forEach.call(document.querySelectorAll('[data-dl]'),function(e){e.textContent=t(e.dataset.dl)});
    [].forEach.call(document.querySelectorAll('[data-dl-ph]'),function(e){e.placeholder=t(e.dataset.dlPh)});
    document.title=t('title')+' — NACHA';
  }
  function renderAll(){renderStatic();renderGreeting();renderItems();renderTodayItem(false);renderGot();if(view)show(view,viewFrom);$('openBtnL').textContent=t('open')}

  function open(){
    if(opened)return;
    var b=$('openBtn');b.disabled=true;b.classList.add('shake');$('openBtnL').textContent=t('opening');
    var done=function(added){
      opened=true;$('openBox').hidden=true;$('giftBox').hidden=true;
      show(mine,'');$('shareBox').hidden=false;
      renderGreeting();renderItems();renderTodayItem(added);
      if(!auth)try{localStorage.setItem('nacha-daily-open',today())}catch(e){}
    };
    var wait=new Promise(function(ok){setTimeout(ok,900)});
    if(!auth){wait.then(function(){done(false)});return}
    Promise.all([api('claim').then(function(j){if(j&&j.dates){dates=j.dates;return j.added}return false},function(){toast(t('err'));return false}),wait])
      .then(function(r){done(r[0])});
  }

  // ---- はじめ ----
  function readGift(){
    var q=new URLSearchParams(location.search),o=+q.get('o'),w=+q.get('w'),d=(q.get('d')||'').replace(/^(\d{4})(\d{2})(\d{2})$/,'$1-$2-$3');
    if(!q.has('o')||!q.has('w'))return null;
    var p={o:o,w:w,d:d};if(!validPick(p))return null;
    return {p:p,f:cleanName(q.get('f'))};
  }
  function init(){
    gift=readGift();
    mine=pickFor(today(),who());
    try{$('fromName').value=myName()}catch(e){}
    $('fromName').addEventListener('input',function(){try{localStorage.setItem('nacha-daily-name',cleanName(this.value))}catch(e){}});
    $('openBtn').addEventListener('click',open);
    $('btnSend').addEventListener('click',shareMine);
    $('btnLine').addEventListener('click',function(){window.open('https://line.me/R/share?text='+encodeURIComponent(t('shareText')+'\n'+linkFor(view)),'_blank','noopener')});
    $('btnX').addEventListener('click',function(){window.open('https://twitter.com/intent/tweet?text='+encodeURIComponent(t('shareText')+' #那茶 #ナチャのお守り')+'&url='+encodeURIComponent(linkFor(view)),'_blank','noopener')});
    $('btnCopy').addEventListener('click',function(){copyLink(linkFor(view))});
    $('btnSaveT').addEventListener('click',function(){Promise.all([imgReady(),fontsReady()]).then(function(){download(drawCard(view,false,myName()),'nacha-omamori-'+view.d+'.png')})});
    $('btnSaveW').addEventListener('click',function(){Promise.all([imgReady(),fontsReady()]).then(function(){download(drawCard(view,true,myName()),'nacha-omamori-x-'+view.d+'.png')})});
    $('giftBack').addEventListener('click',function(){gift=null;renderGreeting();if(opened){show(mine,'');$('giftBox').hidden=true;$('shareBox').hidden=false}else{$('cardBox').hidden=true;$('giftBox').hidden=true;$('openBox').hidden=false;open()}});
    $('gotList').addEventListener('click',function(ev){var b=ev.target.closest('button[data-i]');if(!b)return;var g=loadGot()[+b.dataset.i];if(!g)return;show({o:g.o,w:g.w,d:g.d},g.f);$('shareBox').hidden=true;$('btnMine').hidden=!opened;$('cardBox').scrollIntoView({behavior:'smooth',block:'start'})});
    $('btnMine').addEventListener('click',function(){show(mine,'');$('shareBox').hidden=false;this.hidden=true});
    document.addEventListener('nacha-lang',function(){renderAll()});

    if(gift){
      // 届いたお守りを「もらったお守り」に残す（同じものは1回だけ）
      var a=loadGot(),dup=a.some(function(g){return g.o===gift.p.o&&g.w===gift.p.w&&g.d===gift.p.d&&g.f===gift.f});
      if(!dup){a.unshift({o:gift.p.o,w:gift.p.w,d:gift.p.d,f:gift.f,at:Date.now()});saveGot(a)}
      $('giftBox').hidden=false;$('openBox').hidden=true;$('shareBox').hidden=true;
      show(gift.p,gift.f);
    }
    // ログイン中はサーバーの記録だけで決める（ログインせずにひらいた日も、ログインしてひらけばアイテムがもらえる）
    var openedToday=false;if(!auth){try{openedToday=localStorage.getItem('nacha-daily-open')===today()}catch(e){}}
    var start=function(){
      if(auth&&dates&&dates.length&&dates[dates.length-1]===today())openedToday=true;
      if(openedToday&&!gift){opened=true;$('openBox').hidden=true;show(mine,'');$('shareBox').hidden=false}
      if(openedToday&&gift)opened=true;
      renderAll();
    };
    renderAll();
    if(auth)api('get').then(function(j){if(j&&j.dates)dates=j.dates;start()},function(){start()});
    else start();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
