/* 管理画面の左メニュー（PC だけ。2026-12-09 remitech「左メニューどうだろう」→「おすすめのデザで」）
   管理の全ページで同じもの。chrome.js のあとに <script src="…/assets/admin-side.js"></script>。
   スマホでは出さない（ヘッダーの「管理」ボタン → 管理画面のタイルで動く）。
   見せる区分はマイページが保存したログイン（nacha-auth）の区分。管理画面のタイル（manage/ の TILES）と同じ区分にする。
   投稿管理は REMITECH へ移した（2026-12-09 remitech「管理画面に投稿管理内容は削除。レミテクに移動して」）のでここには置かない。 */
(function(){
  var me=document.currentScript;
  var base=(me&&me.src||'').replace(/assets\/admin-side\.js(\?.*)?$/,'');
  var u=null;try{var a=JSON.parse(localStorage.getItem('nacha-auth')||'null');if(a&&a.token&&a.exp>Date.now())u=a.user||{}}catch(e){}
  if(!u)return;
  var can={member:!!(u.member||u.admin||u.owner),admin:!!(u.admin||u.owner),owner:!!u.ownerGoogle};
  if(!can.member&&!can.owner)return;
  // [区分, アイコン, 名前, リンク（base からの相対、/ で始まればそのまま）]。null は区切りの見出し
  var MENU=[
    [null,'管理画面'],
    ['member','🧰','機能','manage/'],
    ['member','🎨','いまのデザイン','manage/#design'],
    [null,'しごと'],
    ['member','📊','SNS KPI一覧','kpi/'],
    ['member','📚','開発資料','team/#docBox'],
    ['admin','🖌️','デザイン設定','admin/design/'],
    ['admin','👥','会員の管理','admin/'],
    ['owner','👑','REMITECH','/remitech/']
  ];
  function href(x){return x.charAt(0)==='/'?x:base+x}
  function isCur(x){
    var p=location.pathname.replace(/index\.html$/,''),h=x.split('#'),q=new URL(href(h[0]),location.href).pathname;
    if(p!==q)return false;
    return (location.hash||'')===(h[1]?'#'+h[1]:'')||(!h[1]&&location.hash!=='#design');
  }
  var html='<nav class="nside" aria-label="管理メニュー">',last=null;
  MENU.forEach(function(m){
    if(m[0]===null){last=m[1];return}
    if(!can[m[0]])return;
    if(last){html+='<p class="nside-h">'+last+'</p>';last=null}
    html+='<a href="'+href(m[3])+'" data-k="'+m[3]+'"><span aria-hidden="true">'+m[1]+'</span>'+m[2]+'</a>';
  });
  html+='</nav>';
  document.body.insertAdjacentHTML('beforeend',html);
  document.body.classList.add('has-nside');
  function mark(){document.querySelectorAll('.nside a').forEach(function(a){if(isCur(a.dataset.k))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})}
  mark();window.addEventListener('hashchange',mark);
})();
