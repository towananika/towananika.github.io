// 瞳の8つの型。eye＝目の開きの形 [横, 縦, 目じりの上がり]、iris＝瞳の大きさ。番号0は、いまのネセマのまま
export const EYES = [
  { name: 'いまの瞳（丸・基本）', who: 'いまのネセマ', say: '上が暗く下が明るい丸い瞳。丸い瞳孔、光の点は大小2つ、細い放射の線。', how: 'くせがなく、どの表情にも合います。', small: '小さい画面：大きい光の点と黒い上まぶたが残り、茶の段は弱まります。' },
  { name: '雨つぶの光', who: '透明感・聞き上手。ネセマへのおすすめ1位', say: '下に三日月の照り返し、大きい光の点1つと雨つぶ3つ。', how: '下の明るい弧が、水をのぞいたような透明さを作ります。', small: '小さい画面：下の明るい弧が残り、目がうるんで見えます。雨つぶは消えます。', iris: 1 },
  { name: '静かな輪', who: '落ち着き・観察する人。ビモナへのおすすめ1位', say: '太い黒ふちと、中にうすい輪。瞳孔は小さめ、光は1つ。', how: '輪が視線を中心に集め、止まって見ている感じになります。', small: '小さい画面：黒ふちで目の形がはっきりします。中の輪は見えません。' },
  { name: 'たて長の瞳孔', who: '芯が強い・つかみにくい', say: '瞳孔も光の点もたて長。まわりに明るい輪。', how: 'ふつうの人には少し不思議に見えるので、魔法のあるトライア向きです。', small: '小さい画面：丸とほとんど区別がつきません。' },
  { name: '陽だまり', who: '明るい・走り出す人。カピマへのおすすめ1位', say: '瞳孔から光の筋が広がり、下が大きく光る。光の点は2つ。', how: '明るい面が広く、笑った時や走る時に元気に見えます。', small: '小さい画面：瞳が明るい色に見え、表情が前に出ます。' },
  { name: 'くっきり2色', who: '率直・わかりやすい。カピマへのおすすめ2位', say: '上半分は濃く、下半分は明るい平塗り。四角い大きな光。', how: 'ぼかしを使わないので、遠くでも動いていても形が崩れません。', small: '小さい画面：8つの中で一番はっきりします。' },
  { name: '切れ長', who: '大人・冷静。ビモナへのおすすめ2位', say: '目の開きを横に長く、目じりを少し上げる。光は横長に1つ。', how: '瞳の上下がまぶたに少しかくれ、大人らしさが出ます。', small: '小さい画面：横長の形が残ります。笑うと細くなりすぎることがあります。', eye: [1.14, 0.76, 0.07] },
  { name: 'たれ目のやわらか', who: 'おだやか・受けとめる。ネセマへのおすすめ2位', say: '目じりを下げ、瞳を少し大きく。やわらかい光を上と下に。', how: '瞳をこれ以上大きくすると幼く見えるので、ここまでにします。', small: '小さい画面：下がった目じりと大きめの瞳が残ります。', eye: [1.0, 1.02, -0.1], iris: 1.05 },
];
// 瞳の中の描き方。e＝瞳の中心からの位置（ふちで長さ1）。左右の目で、光は同じ側に置く
export const GLSL = `if(eye>.5&&vGw>.1&&uEyeT>.5){vec2 e=vec2(vH.x-sign(vH.x)*.0411,vH.y-1.4425)/vec2(.0128,.0138);float r=length(e),an=atan(e.y,e.x);
 vec3 dk=vec3(.11,.06,.045),md=vec3(.43,.25,.15),lt=vec3(.85,.62,.36),gw=vec3(1.,.85,.62),w3=vec3(1.),g=md;
 #define DOT(c,rx,ry) smoothstep(1.08,.92,length((e-(c))/vec2(rx,ry)))
 if(uEyeT<1.5){g=mix(lt,dk,smoothstep(-.65,.45,e.y));g=mix(g,gw,.28*pow(.5+.5*sin(an*30.),3.)*smoothstep(.36,.55,r)*smoothstep(.85,.6,r)*smoothstep(.3,-.2,e.y));g=mix(g,dk,smoothstep(.40,.32,length(e-vec2(0.,.06))));
  g=mix(g,gw,smoothstep(.13,.07,abs(length(e-vec2(0.,-.02))-.64))*smoothstep(-.12,-.46,e.y));g=mix(g,dk,smoothstep(.80,.93,r));
  g=mix(g,w3,DOT(vec2(-.36,.38),.22,.27));g=mix(g,w3,DOT(vec2(.38,-.30),.11,.11));g=mix(g,w3,DOT(vec2(.54,-.04),.065,.065));g=mix(g,w3,DOT(vec2(.18,-.52),.055,.055));}
 else if(uEyeT<2.5){g=mix(md,dk,smoothstep(-.25,.55,e.y));g=mix(g,lt,.75*smoothstep(.075,.035,abs(r-.52)));g=mix(g,dk,smoothstep(.30,.23,r));g=mix(g,dk*.6,smoothstep(.66,.74,r));g=mix(g,w3,DOT(vec2(-.30,.32),.13,.13));}
 else if(uEyeT<3.5){g=mix(lt,dk,smoothstep(-.6,.6,e.y));g=mix(g,gw,.75*smoothstep(.16,.02,abs(length(e/vec2(.34,.72))-1.)));g=mix(g,dk,smoothstep(1.08,.92,length(e/vec2(.17,.56))));g=mix(g,dk,smoothstep(.80,.93,r));g=mix(g,w3,DOT(vec2(-.40,.24),.085,.30));g=mix(g,w3,DOT(vec2(.36,-.40),.06,.12));}
 else if(uEyeT<4.5){g=mix(lt,md,smoothstep(-.3,.6,e.y));g=mix(g,gw,pow(.5+.5*cos(an*14.),5.)*smoothstep(.24,.34,r)*smoothstep(.80,.50,r));g=mix(g,gw,.9*smoothstep(.55,.1,length((e-vec2(0.,-.55))/vec2(1.5,1.))));g=mix(g,dk,smoothstep(.29,.22,r));g=mix(g,dk,smoothstep(.83,.93,r));g=mix(g,w3,DOT(vec2(-.36,.38),.20,.20));g=mix(g,w3,DOT(vec2(.38,-.32),.12,.12));}
 else if(uEyeT<5.5){g=mix(lt,dk,smoothstep(-.03,.03,e.y-.04+.16*e.x*e.x));g=mix(g,dk,smoothstep(.44,.40,r));g=mix(g,dk,smoothstep(.76,.80,r));vec2 q=abs(e-vec2(-.34,.32))-vec2(.12,.12);g=mix(g,w3,smoothstep(.11,.07,length(max(q,0.))));g=mix(g,w3,DOT(vec2(.36,-.38),.09,.09));}
 else if(uEyeT<6.5){g=mix(md*.85,dk,smoothstep(-.3,.25,e.y));g=mix(g,lt,.5*smoothstep(.5,.1,length((e-vec2(0.,-.6))/vec2(1.3,1.))));g=mix(g,dk,smoothstep(.38,.31,r));g=mix(g,dk,smoothstep(.80,.93,r));g=mix(g,w3,DOT(vec2(-.28,.16),.26,.085));}
 else{g=mix(lt,md,smoothstep(-.55,.45,e.y));g=mix(g,dk*1.5,smoothstep(.46,.30,r));g=mix(g,dk*1.6,smoothstep(.80,.96,r));g=mix(g,w3,.92*smoothstep(1.3,.7,length((e-vec2(-.30,.34))/vec2(.25,.25))));g=mix(g,w3,.6*smoothstep(1.4,.6,length((e-vec2(.30,-.42))/vec2(.2,.16))));g=mix(g,gw,.5*smoothstep(.12,.03,abs(r-.66))*smoothstep(-.2,-.6,e.y));}
 b=g;}
`;
