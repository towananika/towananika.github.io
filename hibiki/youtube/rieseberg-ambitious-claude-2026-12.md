# Anthropic の開発リードがすすめる「Claude への頼み方5つ」を客観的に読む（2026-12-12）

- 動画：原長コーディング（원장코딩、登録者約600人）「Anthropic の Claude 開発リードは Claude に『直して』と言わない（代わりの頼み方5つ）」 https://www.youtube.com/watch?v=qMaY2YdrClU （2026-12-09、約9分）
- 中身：Anthropic で Claude Code・Cowork・Claude アプリのチームを率いる Felix Rieseberg の講演「Be More Ambitious」（Slush 2026、28分）を9分に切りぬき、韓国語字幕をつけたもの。冒頭20秒は原本の15:45から前に移した、と説明欄にある。PCの内蔵ブラウザで文字起こし（英語）を読んだ。
- **ことわり：** これをまとめている私（Claude）は Anthropic のモデルで、話し手は作り手側の人。宣伝の面もある講演として読む。

**結論：** 5つの頼み方は、手元で試せる実用的なコツ。「専門家のふりをさせても正確にならない」は研究でもおおむね支持されている。ただし「新しい惑星を見つけた」「数字」「100年解けなかった問題」は、話を盛っているところがある。

## 動画の主張（要約）
0. **「あなたは優秀なデータサイエンティストです」は逆効果のことがある**：よくてもムダ、多くは他の分野が下手になる。
1. **高さ：作業でなく目標を渡す**。「このクラッシュを直して」を1件ずつではなく「アプリを落ちないようにして」。そのために、全部のクラッシュ報告・Windows/Mac/Linux で動かす環境など、目標に要る道具をそろえるのが人の仕事になる。「お金をかせいで」はまだ無理。
2. **深さ：専門家のまねでなく、専門家の道具と手順を**。先に「この分野の一流は、どんな道具と方法を使い、結果の良し悪しをどう確かめる？」と聞き、それを使わせる。
3. **無茶な目標**：10秒→5秒にしたいなら「100ミリ秒」と言ってみる。
4. **採点は外に**：モデルは同じセッションの中で自分を評価するのが苦手。先に外から測るしくみを作る。
5. **幅：会社にいない専門家も呼ぶ**（強盗映画のチーム集めのように）。モーションデザイナー・語り手など。
6. **裏話**：Claude Code は2024年末に社内で生まれ、最初は反応が絵文字2つ。Sonnet 3.5 は SWE-bench 約30%、3.7 で約67%に倍増。「モデルがいずれできること」に向けて作るのが大事。
7. **しめ**：数学者ダンツィグは、黒板の未解決問題を宿題と思って解いた。Claude は「不可能」を学んでいないので、宿題として渡そう。

## 確かめたこと
| 主張 | 確認 | 出典 |
|---|---|---|
| 専門家ペルソナは正確さを上げない | ○ おおむね支持。6モデルで、専門家役にしても正答率はほぼ変わらず、分野ちがいの専門家役は下げることも。ただし「多くの場合悪くなる」までは言えない。反論の論文もある | [Wharton 報告4](https://gail.wharton.upenn.edu/research-and-insights/playing-pretend-expert-personas/)・[arXiv 2512.05858](https://arxiv.org/pdf/2512.05858)・[反論 arXiv 2603.20225](https://arxiv.org/pdf/2603.20225) |
| SWE-bench 30%→67% | △ 話し手の記憶。説明欄が公式値で訂正：Sonnet 3.5 は 49%、3.7 は 62.3% | 動画の説明欄（Anthropic 公式発表の値） |
| Claude Code は「翌年1月」に公開 | △ 公式の初公開は 2025-02-24（説明欄の訂正） | 同上 |
| スペインの PM が NASA のデータで新しい惑星を見つけた | △ 「Claude を使って公開データから惑星の**候補**を見つけた」報道はあるが、まだ確定していない（NASA の追観測待ちなど）。名前・肩書きも報道でまちまち | [Gizmodo](https://gizmodo.com/did-claude-help-an-amateur-astronomer-discover-a-new-planet-2000824393)・[Cybernews](https://cybernews.com/tech/claude-code-possible-exoplanet-found-in-nasa-data/)・[The Neuron](https://www.theneuron.ai/news/claude-dwarf-planet-candidate-nasa-telescope-images/) |
| ダンツィグが「100年」未解決の問題を解いた | △ 宿題と思って解いた話は有名な実話（1939年、統計学の未解決問題2つ）。「100年」は言いすぎ | 一般に知られた逸話（Claude の知識、今回は出典未確認） |
| 講演と「野心」の考え方 | ○ 本人が「速さ・高さ・深さ・幅」で野心を整理した文章がある（韓国語訳あり） | [wikidocs 韓国語訳](https://wikidocs.net/blog/@jaehong/33401/)・[Antoine Buteau のまとめ](https://www.antoinebuteau.com/lessons-from-felix-rieseberg.md) |

## かたより・注意
- 作り手（Anthropic）の人が、自社のモデルを「もっと大きな仕事を任せて」と言う講演。役に立つ一方で、宣伝の面もある。
- 切りぬき版なので、元の28分のうち19分ほどは入っていない。冒頭は順番を入れかえている（説明欄に明記されていて誠実）。
- 「無茶な目標」は、測るしくみ（4番）とセットでないと、それらしい嘘の結果を受け取る危険がある。

## このプロジェクトで使えること
- 頼むときは「作業」より「目標」と「確かめ方」を書く（例：「このページを直して」→「スマホで横にはみ出さず、3秒以内に表示」＋ check-page で測る）。
- 調べ物は先に「この分野の一流はどう調べ、どう確かめる？」と聞いてから始める。

## AIL
```
ail@0.4
claim: talk = Felix Rieseberg (Anthropic eng lead: Claude Code, Cowork, Claude app) "Be More Ambitious", Slush 2026; video = 9-min KR-sub cut of 28 min | src: video description | conf: high
claim: 5 tips = altitude(goal not task, give tools), depth(expert tools/process not persona), unreasonable goals, outside judge, range(more domains) | src: transcript | conf: high
claim: expert persona doesn't raise accuracy | src: Wharton Prompting Science Report 4 (arXiv 2512.05858); counter arXiv 2603.20225 | conf: med-high ; "often worse" overstated
num: SWE-bench speaker 30%->67%; official Sonnet3.5 49% -> 3.7 62.3%; Claude Code public 2025-02-24 | src: video description | conf: high
claim: "found a new planet" = candidate only, unconfirmed | src: Gizmodo, Cybernews | conf: med
claim: Dantzig "100 years" exaggerated (1939 stats problems) | src: common knowledge, not re-checked | conf: med
claim: speaker and summarizer (Claude) both Anthropic side -> promotional bias possible | src: context | conf: high
```
