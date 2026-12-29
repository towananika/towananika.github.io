// 状態の点滅（緑＝作業中、黄＝時間が過ぎた・GO、赤＝要対応、保存中）をそろえる
// （2026-12-25 remitech「作業中の点滅を一致させる」→ 2026-12-29「ダッシュボードで点滅を同じシンクにさせる」「ほかのページでも」で全部の点滅に広げた）。
// CSS の点滅は、印が付いた・描き直した瞬間から数えるので、ボタンごとにずれる。始まりを全部「時計の同じ時刻」に置きかえる。
// 時計が基準なので、タスクの枠の中（old/）・予約管理・別のタブどうしでもそろう。速さ・色は各ページの CSS のまま（長さは CSS から読む）。
(function () {
  var NAMES = ['runBlink', 'tmRun', 'lkRunBlink', 'tmLate', 'lkLateBlink', 'madeBlink', 'nb', 'svblink'];
  function align(a) {
    if (NAMES.indexOf(a.animationName) < 0) return;
    a.startTime = -(performance.timeOrigin % a.effect.getComputedTiming().duration);
  }
  if (!document.getAnimations) return;
  document.addEventListener('animationstart', function (e) {
    // subtree：::before・::after の点滅（要対応の三角など）も拾う
    if (NAMES.indexOf(e.animationName) >= 0) e.target.getAnimations({ subtree: true }).forEach(align);
  });
  document.getAnimations().forEach(align);
})();
