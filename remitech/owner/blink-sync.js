// 作業中（緑の点滅）をそろえる（2026-12-25 remitech「作業中の点滅を一致させる」）。
// CSS の点滅は、印が付いた・描き直した瞬間から数えるので、ボタンごとにずれる。始まりを全部「時計の同じ時刻」に置きかえる。
// 時計が基準なので、タスクの枠の中（old/）・予約管理・別のタブどうしでもそろう。速さ・色は各ページの CSS のまま。
(function () {
  var NAMES = ['runBlink', 'tmRun', 'lkRunBlink'], MS = 2000;  // MS は CSS の点滅の長さ（2s）と同じにする
  function align(a) { if (NAMES.indexOf(a.animationName) >= 0) a.startTime = -(performance.timeOrigin % MS); }
  if (!document.getAnimations) return;
  document.addEventListener('animationstart', function (e) {
    if (NAMES.indexOf(e.animationName) >= 0) e.target.getAnimations().forEach(align);
  });
  document.getAnimations().forEach(align);
})();
