# 歌詞を歌うための音節を、話し声と同じ声で録る。python mora.py <音節の置き場> <だれ> <か,き,…> <回数>
import torch,json,soundfile as sf,time,sys,os;from qwen_tts import Qwen3TTSModel
D,who=sys.argv[1:3];M=sys.argv[3].split(',');R=int(sys.argv[4]);os.makedirs(f'{D}/{who}',exist_ok=True)
S=os.path.dirname(os.path.abspath(__file__));C=json.load(open(S+'/cast.json'))[who]
torch.set_num_threads(4);m=Qwen3TTSModel.from_pretrained('Qwen/Qwen3-TTS-12Hz-1.7B-Base',device_map='cpu',dtype=torch.bfloat16);p=m.create_voice_clone_prompt(ref_audio=S+'/ref/'+C['ref'],ref_text=C['text'])[0]
F=['{0}ーーー、{0}ーーー、{0}ーーー。','{0}ーーーー。{0}ーーーー。']
J=[(k,r) for r in range(R) for k in M if not os.path.exists(f'{D}/{who}/{k}-{r}.wav')]
for b in range(0,len(J),9):
  K=J[b:b+9];t=time.time();torch.manual_seed(b+77*K[0][1])
  with torch.inference_mode():a,sr=m.generate_voice_clone(text=[F[r%2].format(k) for k,r in K],language=['Japanese']*len(K),voice_clone_prompt=[p]*len(K),max_new_tokens=60)
  for (k,r),x in zip(K,a):sf.write(f'{D}/{who}/{k}-{r}.wav',x,sr)
  print(b,round(time.time()-t),flush=True)
