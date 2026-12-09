/* NACHA 共通ヘッダー・フッター（2026-12-08）
   全ページで同じ上メニューと下のフッターを出す。<body> の先頭で読み込む：
     <script src="assets/chrome.js"></script>                ← ヘッダーと言語メニュー（site.js があるページ）
     <script src="assets/chrome.js" data-lang="off"></script> ← site.js がないページ（言語メニューを出さない）
   フッターはページの読み込み後に、下タブ（nav.tabs）の前へ入れる。
   言葉は data-c の鍵で、この中の辞書から出す（site.js が出す 'nacha-lang' に合わせて切り替える）。 */
/* デザイン定義（色・フォント）2026-12-09 remitech「管理画面にフォントや色など定義をする」
   初期値は chrome.css の :root（--n-*）。管理画面（admin/design/）で保存した値はサーバー（KV nin:theme）にあり、
   ここで読んで <html> に上書きする。前の値は localStorage に置き、開いた瞬間に当てる（ちらつき防止）。
   サーバーへ見に行くのは10分に1回まで。window.NachaTheme は管理画面でも使う。 */
(function(){
  var API='https://remitech-chores.jaykim-can.workers.dev/nacha/theme', KEY='nacha-theme', AT='nacha-theme-at';
  // 色：鍵 → [CSS の名前, 画面での名前, 何に使うか]
  // 色：鍵 → [CSS の名前, 画面での名前, 何に使うか]。ブランドの色は4つだけ（2026-12-09 remitech「ナチャのブランドと色を絞る」）。ほかの色は chrome.css でこの4つから作る
  var COLORS={
    red:['--n-red','朱（メイン）','ボタン・印・見出しのマーク・リンク'],
    sun:['--n-sun','金（明るい差し色）','後光・きらきら・タグ。ここから小見出しの金や線の色も作る'],
    paper:['--n-paper','紙（背景）','ページの背景。ここから帯や枠の色も作る'],
    ink:['--n-ink','墨（文字）','文字。ここからうすい文字の色も作る']};
  var SANS='-apple-system,BlinkMacSystemFont,"Hiragino Sans","Noto Sans JP","Malgun Gothic","Noto Sans TC",sans-serif';
  // フォント：鍵 → [画面での名前, CSS, Google Fonts の family（なければ読み込まない）]
  var FONTS={
    shippori:['しっぽり明朝（お寺らしい）','"Shippori Mincho","Hiragino Mincho ProN",serif','Shippori+Mincho:wght@400;700;800'],
    zenold:['Zen オールド明朝','"Zen Old Mincho","Hiragino Mincho ProN",serif','Zen+Old+Mincho:wght@400;700'],
    kaisei:['解星デコール（やわらか明朝）','"Kaisei Decol","Hiragino Mincho ProN",serif','Kaisei+Decol:wght@400;700'],
    zenmaru:['Zen 丸ゴシック','"Zen Maru Gothic",'+SANS,'Zen+Maru+Gothic:wght@400;700'],
    mplusr:['M PLUS Rounded（まるい）','"M PLUS Rounded 1c",'+SANS,'M+PLUS+Rounded+1c:wght@400;700;800'],
    yusei:['油性マジック（手書き）','"Yusei Magic",'+SANS,'Yusei+Magic'],
    notosans:['Noto Sans JP（ゴシック）','"Noto Sans JP",'+SANS,'Noto+Sans+JP:wght@400;700'],
    system:['端末の標準（ゴシック）',SANS,'']};
  var DEF={fonts:{head:'shippori',body:'system'}};
  var loaded={};
  function okColor(v){return typeof v==='string'&&/^#[0-9a-f]{6}$/i.test(v)}
  function font(id){
    var f=FONTS[id];if(!f)return null;
    if(f[2]&&!loaded[id]&&!document.querySelector('link[href*="family='+f[2].split(':')[0]+'"]')){loaded[id]=1;var l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family='+f[2]+'&display=swap';document.head.appendChild(l)}
    return f[1];
  }
  function apply(t){
    var st=document.documentElement.style;t=t||{};
    Object.keys(COLORS).forEach(function(k){var v=t.colors&&t.colors[k];if(okColor(v))st.setProperty(COLORS[k][0],v);else st.removeProperty(COLORS[k][0])});
    var fs=t.fonts||{};
    ['head','body'].forEach(function(k){var c=font(fs[k]||DEF.fonts[k]);if(c&&FONTS[fs[k]])st.setProperty('--n-font-'+k,c);else st.removeProperty('--n-font-'+k)});
  }
  function cached(){try{return JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){return null}}
  apply(cached());
  var last=0;try{last=+localStorage.getItem(AT)||0}catch(e){}
  if(Date.now()-last>600000&&window.fetch){
    fetch(API,{cache:'no-store'}).then(function(r){return r.ok?r.json():null}).then(function(t){
      if(!t||typeof t!=='object')return;
      try{localStorage.setItem(KEY,JSON.stringify(t));localStorage.setItem(AT,String(Date.now()))}catch(e){}
      apply(t);
    },function(){});
  }
  window.NachaTheme={COLORS:COLORS,FONTS:FONTS,DEF:DEF,apply:apply,font:font,API:API,KEY:KEY,AT:AT};
})();
/* 季節のデザインの予定（2026-12-09 remitech「適用されるデザを管理画面で見れるように」）
   ホーム（index.html）と管理画面（manage/ の「デザイン」タブ）がここを読む。期間を変えるときはここだけ直す。
   URL に ?season=<id> を付けると、その日でなくても見本として出す（管理画面の「見本を見る」）。 */
window.NachaSeason=(function(){
  // 季節・行事のデザイン（ホームのヒーローに出す）。管理画面のデザインタブにも同じ順で並ぶ
  //   冬のシーズン 12/14〜1/3（remitech 2026-12-09）。ほかの行事も入れる（remitech 2026-12-09「ほかに足したら良い行事とか追加してよい」）
  //   from > to = 年をまたぐ。year がある行事は、その年だけ（旧暦で毎年日付が変わるもの。日付は officeholidays.com の 2027 年。政府の発表で変わることがある）
  //   sub = ほかの行事の中の「もっと盛り上げる日」
  //   deco: lights = 'bulb'（点滅する電飾）/'lantern'（ちょうちん）、fx = 'snow'（雪）/'rise'（金のきらきらがのぼる）/'drop'（水しぶき）、
  //         star = 塔の星、sign = 札（{Y} は新しい年）、btn = 季節ボタン、fall = 季節ボタンで舞うもの、dark = 墨の札
  var LIST=[
    // 地域に限らず、教えとナチャらしさを伝える（remitech 2026-12-09「地域に限定しない。カンボジアをモチーフにしたけれど、地域より、教えとか、ナチャらしさをより大事に」）
    //   名前＝その日の意味（教え）、（ ）にもとの行事。札はだれにでも通じる英語のひとこと
    {id:'lunar',name:'新しい年の始まり（旧正月）',from:'02-05',to:'02-08',year:2027,what:'もう一度、新しく始める日。ちょうちんと金のきらきら。札「New start, kind heart」',
      deco:{lights:'lantern',fx:'rise',sign:'New start, kind heart ✦',btn:'🧧',fall:['🧧','✨','🏮']}},
    {id:'khmerny',name:'水で心を洗う日（4月のお正月）',from:'04-14',to:'04-16',what:'水をかけ合い、心をきれいにして新しい年を迎える。水しぶき・ちょうちん・塔の星。札「Wash away, start fresh」',
      deco:{lights:'lantern',fx:'drop',star:true,sign:'Wash away, start fresh ✦',btn:'💦',fall:['💦','🪷','✨']}},
    {id:'visak',name:'やさしさを思い出す日（お釈迦さまの日）',from:'05-20',to:'05-20',year:2027,what:'お釈迦さまの生まれ・悟り・旅立ちの日。灯りがのぼり、塔の星。札「Be kind today」',
      deco:{fx:'rise',star:true,sign:'Be kind today ✦',btn:'🪷',fall:['🪷','🕯️','✨'],dark:true}},
    {id:'pchumben',name:'ありがとうを伝える日（ご先祖さまの日）',from:'09-29',to:'10-01',year:2027,what:'ご先祖さまや、つながる人に感謝する。静かなちょうちんと灯り。札「Thank you, everyone before us」',
      deco:{lights:'lantern',fx:'rise',sign:'Thank you, everyone before us ✦',btn:'🕯️',fall:['🕯️','🪷'],dark:true,calm:true}},
    {id:'water',name:'心配ごとを流す日（水と月のお祭り）',from:'11-12',to:'11-14',year:2027,what:'川の流れと満月に、心配ごとを流して軽くなる。ちょうちんと金のきらきら・塔の星。札「Let your worries flow」',
      deco:{lights:'lantern',fx:'rise',star:true,sign:'Let your worries flow ✦',btn:'🌕',fall:['🌕','✨','🪷']}},
    {id:'xmas',name:'第1弾 クリスマス',from:'12-14',to:'12-27',what:'お寺の塔に電飾、いちばん高い塔のてっぺんに星、空に雪。季節ボタンが🎄',
      deco:{lights:'bulb',fx:'snow',star:true,sign:'',btn:'🎄',fall:['🎄','❄️','✦','⭐']}},
    {id:'xmas-peak',sub:'xmas',name:'第1弾 クリスマス（もっと盛り上げる）',from:'12-24',to:'12-27',what:'電飾と雪を増やし、「Merry Christmas」の札をさげる',
      deco:{sign:'Merry Christmas ✦'}},
    {id:'newyear',name:'第2弾 年末年始',from:'12-28',to:'01-03',what:'朱と金のちょうちん、金のきらきらが空へ、「Happy New Year」の札。季節ボタンが🎍',
      deco:{lights:'lantern',fx:'rise',star:true,sign:'Happy New Year {Y} ✦',btn:'🎍',fall:['🎍','✨','🧧','⭐'],dark:true}}
  ];
  function md(d){return ('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
  function get(id){for(var i=0;i<LIST.length;i++)if(LIST[i].id===id)return LIST[i];return null}
  function inRange(s,k,d){
    if(s.year&&d&&d.getFullYear()!==s.year)return false;
    return s.from<=s.to?(k>=s.from&&k<=s.to):(k>=s.from||k<=s.to);
  }
  var q=(location.search.match(/[?&]season=([a-z-]+)/)||[])[1]||'';
  function on(id,d){
    var g=get(q);if(g)return q===id||g.sub===id;
    var s=get(id);d=d||new Date();return !!s&&inRange(s,md(d),d);
  }
  // いま出す行事（sub でないもの）と、その「もっと盛り上げる日」
  function current(d){
    var cur=null,peak=null;
    LIST.forEach(function(s){if(!s.sub&&!cur&&on(s.id,d))cur=s});
    if(cur)LIST.forEach(function(s){if(s.sub===cur.id&&on(s.id,d))peak=s});
    return cur?{s:cur,peak:peak}:null;
  }
  // あと何日で始まるか（いま期間中なら 0、もう来ない（year が過ぎた）なら -1）
  function until(s,d){
    d=d||new Date();if(inRange(s,md(d),d))return 0;
    var y=d.getFullYear(),n=new Date(y,d.getMonth(),d.getDate()),mk=function(yy){return new Date(yy,+s.from.slice(0,2)-1,+s.from.slice(3))};
    var t=mk(s.year||y);if(t<n){if(s.year)return -1;t=mk(y+1)}
    return Math.round((t-n)/864e5);
  }
  return {LIST:LIST,on:on,get:get,md:md,inRange:inRange,until:until,current:current,preview:q};
})();
(function(){
  var me=document.currentScript;
  var base=(me&&me.src||'').replace(/assets\/chrome\.js(\?.*)?$/,'');
  var withLang=!(me&&me.dataset.lang==='off');
  var T={
    ja:{manage:'管理',about:'ナチャについて',chars:'キャラクター',quiz:'診断',amulet:'お守り',road:'ロードマップ',home:'ホーム',login:'ログイン',my:'マイページ',menu:'メニュー',
        f_tag:'カンボジア・プノンペンの実在のお寺「悠遊観音堂」で暮らす、小さな神様ナチャのファンサイトです。',f_site:'サイト',f_sns:'公式SNS',f_proj:'プロジェクト情報',hp:'公式サイト',shop:'販売サイト',trade:'取引所 Pionex',
        unoff:'このサイトは非公式のファンサイトです。プロジェクトの正式な情報は公式サイトをご確認ください。'},
    en:{manage:'Admin',about:'About Nacha',chars:'Characters',quiz:'Quiz',amulet:'Amulet',road:'Roadmap',home:'Home',login:'Log in',my:'My page',menu:'Menu',
        f_tag:'A fan site for Nacha, the little god who lives at Yuyu Kannondo, a real temple in Phnom Penh, Cambodia.',f_site:'Site',f_sns:'Official SNS',f_proj:'Project info',hp:'Official site',shop:'Sale site',trade:'Exchange (Pionex)',
        unoff:'This is an unofficial fan site. For official project information, please check the official site.'},
    ko:{manage:'관리',about:'나차 소개',chars:'캐릭터',quiz:'진단',amulet:'부적',road:'로드맵',home:'홈',login:'로그인',my:'마이페이지',menu:'메뉴',
        f_tag:'캄보디아 프놈펜의 실제 사원 ‘유유관음당’에 사는 작은 신, 나차의 팬 사이트입니다.',f_site:'사이트',f_sns:'공식 SNS',f_proj:'프로젝트 정보',hp:'공식 사이트',shop:'판매 사이트',trade:'거래소 Pionex',
        unoff:'이 사이트는 비공식 팬 사이트입니다. 프로젝트의 공식 정보는 공식 사이트에서 확인해 주세요.'},
    zh:{manage:'管理',about:'關於那茶',chars:'角色',quiz:'診斷',amulet:'御守',road:'路線圖',home:'首頁',login:'登入',my:'我的頁面',menu:'選單',
        f_tag:'住在柬埔寨金邊真實寺廟「悠遊觀音堂」的小神明那茶的粉絲網站。',f_site:'網站',f_sns:'官方社群',f_proj:'專案資訊',hp:'官方網站',shop:'銷售網站',trade:'交易所 Pionex',
        unoff:'本網站為非官方粉絲網站。專案的正式資訊請見官方網站。'},
    zhs:{manage:'管理',about:'关于那茶',chars:'角色',quiz:'诊断',amulet:'御守',road:'路线图',home:'首页',login:'登录',my:'我的页面',menu:'菜单',
        f_tag:'住在柬埔寨金边真实寺庙“悠游观音堂”的小神明那茶的粉丝网站。',f_site:'网站',f_sns:'官方社交账号',f_proj:'项目信息',hp:'官方网站',shop:'销售网站',trade:'交易所 Pionex',
        unoff:'本网站为非官方粉丝网站。项目的正式信息请见官方网站。'},
    th:{manage:'จัดการ',about:'เกี่ยวกับนาจา',chars:'ตัวละคร',quiz:'แบบทดสอบ',amulet:'เครื่องราง',road:'โรดแมป',home:'หน้าแรก',login:'เข้าสู่ระบบ',my:'หน้าของฉัน',menu:'เมนู',
        f_tag:'แฟนไซต์ของนาจา เทพตัวน้อยที่อาศัยอยู่ที่หยูหยูกวนอิมถัง วัดที่มีอยู่จริงในพนมเปญ กัมพูชา',f_site:'เว็บไซต์',f_sns:'โซเชียลทางการ',f_proj:'ข้อมูลโปรเจกต์',hp:'เว็บไซต์ทางการ',shop:'เว็บไซต์จำหน่าย',trade:'กระดานเทรด Pionex',
        unoff:'นี่คือแฟนไซต์ที่ไม่เป็นทางการ โปรดตรวจสอบข้อมูลทางการของโปรเจกต์ที่เว็บไซต์ทางการ'},
    km:{manage:'គ្រប់គ្រង',about:'អំពីណាចា',chars:'តួអង្គ',quiz:'តេស្ត',amulet:'ខ្មែរយ័ន្ត',road:'ផែនទីផ្លូវ',home:'ទំព័រដើម',login:'ចូល',my:'ទំព័ររបស់ខ្ញុំ',menu:'ម៉ឺនុយ',
        f_tag:'គេហទំព័រអ្នកគាំទ្ររបស់ណាចា ទេវតាតូចដែលរស់នៅវត្តយូយូក្វាន់អ៊ីមដូ ភ្នំពេញ កម្ពុជា។',f_site:'គេហទំព័រ',f_sns:'បណ្តាញសង្គមផ្លូវការ',f_proj:'ព័ត៌មានគម្រោង',hp:'គេហទំព័រផ្លូវការ',shop:'គេហទំព័រលក់',trade:'ផ្សារ Pionex',
        unoff:'នេះជាគេហទំព័រអ្នកគាំទ្រមិនផ្លូវការ។ សូមពិនិត្យព័ត៌មានផ្លូវការនៅគេហទំព័រផ្លូវការ។'},
    id:{manage:'Kelola',about:'Tentang Nacha',chars:'Karakter',quiz:'Kuis',amulet:'Jimat',road:'Peta jalan',home:'Beranda',login:'Masuk',my:'Halaman saya',menu:'Menu',
        f_tag:'Situs penggemar Nacha, dewa kecil yang tinggal di Yuyu Kannondo, kuil nyata di Phnom Penh, Kamboja.',f_site:'Situs',f_sns:'Media sosial resmi',f_proj:'Info proyek',hp:'Situs resmi',shop:'Situs penjualan',trade:'Bursa Pionex',
        unoff:'Ini adalah situs penggemar tidak resmi. Untuk info resmi proyek, silakan cek situs resmi.'}
  };
  function curLang(){
    var l=document.documentElement.lang||'';
    if(l==='zh-Hant')return 'zh';if(l==='zh-Hans')return 'zhs';
    if(T[l])return l;
    try{var s=localStorage.getItem('nacha-lang');if(s&&T[s])return s}catch(e){}
    var n=(navigator.language||'ja').toLowerCase();
    if(n.indexOf('zh')===0)return /hant|tw|hk|mo/.test(n)?'zh':'zhs';
    var p=n.split('-')[0];if(p==='ms')p='id';
    return T[p]?p:'en';
  }
  // 管理画面ボタン（2026-12-09 remitech「マイページのボタンの左に管理画面ボタンを追加」）。マイページが保存したログイン情報の区分で出す
  function staff(){
    try{var a=JSON.parse(localStorage.getItem('nacha-auth')||'null'),u=a&&a.token&&a.exp>Date.now()&&a.user;return !!(u&&(u.member||u.admin||u.owner||u.ownerGoogle))}catch(e){return false}
  }
  function loggedIn(){
    try{var a=JSON.parse(localStorage.getItem('nacha-auth')||'null');return !!(a&&a.token&&a.exp>Date.now())}catch(e){return false}
  }
  var path=location.pathname.replace(/index\.html$/,'');
  function here(sub){return path.slice(-('/nacha/'+sub).length)==='/nacha/'+sub}
  function cur(sub){return here(sub)?' aria-current="page"':''}
  var ICON={
    x:'<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 4l6.6 8.8L4.3 20h1.9l5.3-6 4.5 6H20l-6.9-9.2L19 4h-1.9l-4.9 5.5L8.1 4z" fill="currentColor"/></svg>',
    ig:'<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.2" cy="6.8" r="1.2" fill="currentColor"/></svg>',
    tt:'<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M14 3h3c.2 2 1.6 3.6 3.5 3.8v3c-1.3 0-2.5-.4-3.5-1v6.4A5.6 5.6 0 1 1 11.4 9.6v3.1a2.6 2.6 0 1 0 2.6 2.6z" fill="currentColor"/></svg>',
    yt:'<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="2.5" y="5.5" width="19" height="13" rx="4" fill="currentColor"/><path d="M10 9v6l5.2-3z" fill="#fff"/></svg>',
    globe:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 010 20M12 2a15 15 0 000 20"/></svg>'
  };
  var LANGS=[['ja','日本語'],['en','English'],['ko','한국어'],['zh','繁體中文'],['zhs','简体中文'],['th','ภาษาไทย'],['km','ភាសាខ្មែរ'],['id','Bahasa Indonesia']];

  /* ── ヘッダー ── */
  var head='<header class="nh"><div class="nh-in">'+
    '<a class="nh-logo" href="'+base+'"><span class="nh-seal" aria-hidden="true">那茶</span><b>NACHA</b></a>'+
    '<nav class="nh-nav" id="nhNav" aria-label="メニュー">'+
      '<a href="'+base+'#about" data-c="about"></a>'+
      '<a href="'+base+'characters/" data-c="chars"'+cur('characters/')+'></a>'+
      '<a href="'+base+'quiz/" data-c="quiz"'+cur('quiz/')+'></a>'+
      '<a href="'+base+'amulet/" data-c="amulet"'+cur('amulet/')+'></a>'+
      '<a class="nh-mobile-only" href="'+base+'roadmap/" data-c="road"'+cur('roadmap/')+'></a>'+
      '<a class="nh-mobile-only nh-manage-m" href="'+base+'manage/" data-c="manage"'+cur('manage/')+(staff()?'':' hidden')+'></a>'+
    '</nav>'+
    '<div class="nh-util">'+
      '<a class="nh-acct nh-manage" href="'+base+'manage/" data-c="manage"'+cur('manage/')+(staff()?'':' hidden')+'></a>'+
      '<a class="nh-acct" href="'+base+'team/" data-c="'+(loggedIn()?'my':'login')+'"'+cur('team/')+'></a>'+
      (withLang?'<div class="nh-lang"><button class="nh-langbtn" id="langBtn" type="button" aria-label="Language" aria-haspopup="true" aria-expanded="false">'+ICON.globe+'<span id="currentLangLabel">日本語</span></button>'+
        '<ul class="lmenu nh-lmenu" id="langMenu" hidden>'+LANGS.map(function(x){return '<li><button type="button" data-l="'+x[0]+'">'+x[1]+'</button></li>'}).join('')+'</ul></div>':'')+
      '<button class="nh-menu" id="nhMenu" type="button" aria-expanded="false" aria-controls="nhNav"><span class="nh-bars" aria-hidden="true"></span><span class="vh" data-c="menu"></span></button>'+
    '</div>'+
  '</div></header>';
  if(me&&me.parentNode)me.insertAdjacentHTML('afterend',head);else document.body.insertAdjacentHTML('afterbegin',head);
  /* 管理ボタンの区分を取り直す（2026-12-09 remitech「管理画面のボタンがみえない」）。
     ハブ（remitech-auth）だけでログインした人や、古い区分が残っている人のため、10分に1回だけ /nacha/auth/renew で区分を聞く（マイページと同じ）。 */
  (function(){
    function rd(k){try{var v=JSON.parse(localStorage.getItem(k)||'null');return v&&v.token&&v.exp>Date.now()?v:null}catch(e){return null}}
    var a=rd('nacha-auth')||rd('remitech-auth');if(!a||!window.fetch)return;
    var last=0;try{last=+localStorage.getItem('nacha-role-at')||0}catch(e){}
    if(Date.now()-last<600000&&rd('nacha-auth'))return;
    fetch('https://remitech-chores.jaykim-can.workers.dev/nacha/auth/renew',{method:'POST',cache:'no-store',headers:{'Content-Type':'application/json','Authorization':'Bearer '+a.token},body:'{}'})
      .then(function(r){return r.json()}).then(function(j){
        if(!j||!j.ok||!j.user)return;
        try{localStorage.setItem('nacha-auth',JSON.stringify({token:a.token,exp:j.exp||a.exp,user:j.user}));localStorage.setItem('nacha-role-at',String(Date.now()))}catch(e){}
        var on=staff();document.querySelectorAll('.nh-manage,.nh-manage-m').forEach(function(x){x.hidden=!on});
        var acct=document.querySelector('.nh-util .nh-acct:not(.nh-manage)');if(acct&&acct.dataset.c==='login'){acct.dataset.c='my';acct.textContent=(T[curLang()]||T.ja).my||acct.textContent}
      },function(){});
  })();

  /* ── フッター ── */
  function sns(cls,href,hit,icon,label){return '<a class="'+cls+'" href="'+href+'" target="_blank" rel="noopener" data-hit="'+hit+'">'+icon+'<span>'+label+'</span></a>'}
  var foot='<footer class="nf"><div class="nf-in">'+
    '<div class="nf-brand"><a class="nh-logo" href="'+base+'"><span class="nh-seal" aria-hidden="true">那茶</span><b>NACHA</b></a><p data-c="f_tag"></p></div>'+
    '<nav class="nf-col" aria-label="Site"><h2 data-c="f_site"></h2><ul>'+
      '<li><a href="'+base+'" data-c="home"></a></li>'+
      '<li><a href="'+base+'#about" data-c="about"></a></li>'+
      '<li><a href="'+base+'characters/" data-c="chars"></a></li>'+
      '<li><a href="'+base+'quiz/" data-c="quiz"></a></li>'+
      '<li><a href="'+base+'amulet/" data-c="amulet"></a></li>'+
      '<li><a href="'+base+'roadmap/" data-c="road"></a></li>'+
      '<li><a href="'+base+'team/" data-c="my"></a></li>'+
    '</ul></nav>'+
    '<div class="nf-col"><h2 data-c="f_sns"></h2><p class="nf-sns official">'+
      sns('o-x','https://x.com/nacha_project','x-foot',ICON.x,'X')+
      sns('o-ig','https://www.instagram.com/nacha_project/','ig-foot',ICON.ig,'Instagram')+
      sns('o-tt','https://www.tiktok.com/@nacha_project','tt-foot',ICON.tt,'TikTok')+
      sns('o-yt','https://www.youtube.com/channel/UCSL-AKI-8_qfWnOJYKSf26Q','yt-foot',ICON.yt,'YouTube')+
    '</p></div>'+
    '<div class="nf-col nf-proj"><h2 data-c="f_proj"></h2><ul>'+
      '<li><a href="https://nacha.club/" target="_blank" rel="noopener" data-hit="hp-foot" data-c="hp"></a></li>'+
      '<li><a href="https://sale.nacha.vip/" target="_blank" rel="noopener" data-hit="shop-foot" data-c="shop"></a></li>'+
      '<li><a href="https://www.pionex.com/en/trade/NACHA_USDT/Manual" target="_blank" rel="noopener" data-hit="trade-foot" data-c="trade"></a></li>'+
    '</ul></div>'+
  '</div><p class="nf-note" data-c="unoff"></p><p class="nf-copy">© NACHA fan site</p></footer>';
  function putFooter(){
    if(document.querySelector('footer.nf'))return;
    var tabs=document.querySelector('nav.tabs');
    if(tabs)tabs.insertAdjacentHTML('beforebegin',foot);else document.body.insertAdjacentHTML('beforeend',foot);
    paint();
  }

  /* ── 言葉 ── */
  function paint(){
    var d=T[curLang()]||T.en;
    [].forEach.call(document.querySelectorAll('[data-c]'),function(e){var k=e.dataset.c;e.textContent=d[k]||T.ja[k]||''});
  }
  paint();
  document.addEventListener('nacha-lang',paint);
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',putFooter);else putFooter();

  /* ── スマホのメニュー開閉 ── */
  var mb=document.getElementById('nhMenu'),nav=document.getElementById('nhNav');
  if(mb&&nav){
    mb.addEventListener('click',function(ev){ev.stopPropagation();var open=mb.getAttribute('aria-expanded')!=='true';mb.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open)});
    nav.addEventListener('click',function(ev){if(ev.target.closest('a')){mb.setAttribute('aria-expanded','false');nav.classList.remove('open')}});
    document.addEventListener('click',function(ev){if(!ev.target.closest('.nh')){mb.setAttribute('aria-expanded','false');nav.classList.remove('open')}});
    document.addEventListener('keydown',function(ev){if(ev.key==='Escape'){mb.setAttribute('aria-expanded','false');nav.classList.remove('open')}});
  }
})();
