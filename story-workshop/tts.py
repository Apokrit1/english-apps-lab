import asyncio,json,pathlib
import edge_tts
from edge_tts.network import SSL_CTX
SSL_CTX.load_verify_locations(cafile='/etc/ssl/certs/ca-certificates.crt')
p=pathlib.Path(__file__).parent
sem=asyncio.Semaphore(3)
async def render(s,i):
 async with sem:
  voice='en-GB-SoniaNeural' if i%2==0 else 'en-GB-RyanNeural'
  await edge_tts.Communicate(' '.join(s['sentences']),voice,rate='-8%').save(str(p/'assets/audio'/f"{s['id']}.mp3"))
async def main():
 await asyncio.gather(*(render(s,i) for i,s in enumerate(json.loads((p/'content.json').read_text()))))
asyncio.run(main())
