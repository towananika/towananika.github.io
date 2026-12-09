/* 管理の左メニュー（管理の全ページで同じもの）
   2026-12-09 remitech「左メニューどうだろう」→「おすすめのデザで」→「ナチャの管理ページを改善。左メニューUIに」
   - PC・タブレット（900px 以上）：左にいつも出るメニュー。ページ全体を右にずらす（管理画面のいちばん大事な道しるべ）
   - スマホ：同じ項目を、ページの上に横に並べる（横にすべらせる）
   使い方：<script src="…/assets/admin-side.js" defer></script>（chrome.js のあと。見た目もこのファイルが持つので、どのページでも使える）
   見せる区分はマイページが保存したログイン（nacha-auth）の区分（管理画面のタイル manage/ の TILES と同じ）。
   投稿管理は REMITECH へ移した（2026-12-09 remitech「管理画面に投稿管理内容は削除。レミテクに移動して」）のでここには置かない。 */
(function(){
  var me=document.currentScript;
  var base=(me&&me.src||'').replace(/assets\/admin-side\.js(\?.*)?$/,'');
  var u=null;try{var a=JSON.parse(localStorage.getItem('nacha-auth')||'null');if(a&&a.token&&a.exp>Date.now())u=a.user||{}}catch(e){}
  if(!u)return;
  var can={member:!!(u.member||u.admin||u.owner),admin:!!(u.admin||u.owner),owner:!!u.ownerGoogle};
  if(!can.member&&!can.owner)return;
  // [区分, アイコン, 名前, リンク（base からの相対、/ で始まればそのまま）]。区分が null の行は区切りの見出し
  var MENU=[
    [null,'管理画面'],
    ['member','🏠','ホーム','manage/'],
    ['member','🎨','いまのデザイン','manage/#design'],
    [null,'しごと'],
    ['member','📊','SNS KPI一覧','kpi/'],
    ['member','📚','開発資料','team/#docBox'],
    ['admin','🖌️','デザイン設定','admin/design/'],
    ['admin','👥','会員の管理','admin/'],
    [null,'ほかのページ'],
    ['owner','👑','REMITECH','/remitech/'],
    ['member','↩︎','サイトにもどる','']
  ];
  function href(x){return x.charAt(0)==='/'?x:base+x}
  function isCur(x){
    if(!x)return false;
    var p=location.pathname.replace(/index\.html$/,''),h=x.split('#'),q=new URL(href(h[0]),location.href).pathname;
    if(p!==q)return false;
    return h[1]?location.hash==='#'+h[1]:location.hash!=='#design';
  }
  var css=
    '.nside{--s-red:var(--n-red,#b83823);--s-ink:var(--n-ink,#2b241e);--s-sub:var(--n-sub,#6b5f55);--s-line:var(--n-line,#e6dccd);--s-bg:var(--n-paper,#fbf9f4);--s-hov:var(--n-washi,#f6efe3);font-family:var(--n-font-body,system-ui,sans-serif)}'+
    '.nside a{display:flex;align-items:center;gap:10px;color:var(--s-ink);text-decoration:none;font-size:14px;font-weight:700;border-radius:10px;white-space:nowrap}'+
    '.nside a span{width:22px;text-align:center;flex:none}'+
    '.nside a:hover{background:var(--s-hov)}'+
    '.nside a[aria-current="page"]{background:color-mix(in srgb,var(--s-red) 12%,#fff);color:var(--s-red)}'+
    '.nside-top{display:none}'+
    'body.has-nside .tabs2{display:none!important}'+
    '@media (min-width:900px){'+
      'body.has-nside{padding-left:232px}'+
      'body.has-nside .nh-in{gap:12px;padding:0 16px}'+
      '.nside{position:fixed;left:0;top:0;bottom:0;width:232px;overflow:auto;padding:16px 12px 24px;background:var(--s-bg);border-right:1px solid var(--s-line);z-index:200;box-sizing:border-box}'+
      '.nside-top{display:flex;align-items:center;gap:8px;padding:6px 10px 14px;margin-bottom:6px;border-bottom:1px solid var(--s-line);font-weight:800;font-size:15px;color:var(--s-ink)}'+
      '.nside-top i{font-style:normal;font-size:12px;line-height:1;padding:5px 4px;border:1.5px solid var(--s-red);border-radius:4px;color:var(--s-red);letter-spacing:.05em}'+
      '.nside-h{margin:16px 10px 6px;font-size:11px;font-weight:700;letter-spacing:.12em;color:var(--s-sub)}'+
      '.nside a{padding:9px 10px;margin:1px 0}'+
    '}'+
    // 左メニューがあるときの狭い PC：ヘッダーのサイトの項目（ナチャについて など）は左メニューと重なるので隠す
    '@media (min-width:900px) and (max-width:1199.98px){body.has-nside .nh-nav{display:none}}'+
    '@media (max-width:899.98px){'+
      '.nside{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;margin:0 -16px 14px;padding:4px 16px 6px}'+
      '.nside::-webkit-scrollbar{display:none}'+
      '.nside-h{display:none}'+
      '.nside a{flex:none;padding:7px 12px;font-size:13px;border:1px solid var(--s-line);border-radius:999px;background:#fff}'+
      '.nside a span{width:auto}'+
      '.nside a[aria-current="page"]{border-color:var(--s-red)}'+
    '}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  var html='<nav class="nside" aria-label="管理メニュー"><div class="nside-top"><i>那茶</i>NACHA 管理</div>',last=null;
  MENU.forEach(function(m){
    if(m[0]===null){last=m[1];return}
    if(!can[m[0]])return;
    if(last){html+='<p class="nside-h">'+last+'</p>';last=null}
    html+='<a href="'+href(m[3])+'" data-k="'+m[3]+'"><span aria-hidden="true">'+m[1]+'</span>'+m[2]+'</a>';
  });
  html+='</nav>';
  // PC は左に固定、スマホは本文のいちばん上（どちらも同じ要素。CSS で切りかえる）
  var main=document.querySelector('main'),h1=main&&main.querySelector('h1');
  if(h1&&h1.parentNode===main)h1.insertAdjacentHTML('afterend',html);else if(main)main.insertAdjacentHTML('afterbegin',html);else document.body.insertAdjacentHTML('afterbegin',html);
  document.body.classList.add('has-nside');
  function mark(){document.querySelectorAll('.nside a').forEach(function(a){if(isCur(a.dataset.k))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})}
  mark();window.addEventListener('hashchange',mark);
  var c=document.querySelector('.nside [aria-current]');if(c&&c.scrollIntoView&&innerWidth<900)c.scrollIntoView({block:'nearest',inline:'center'});
})();
