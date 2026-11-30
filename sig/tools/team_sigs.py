import json,subprocess,time,re,urllib.request as U,urllib.parse as P
SA='sig-setter@i-dst-signatures.iam.gserviceaccount.com'
def tok(sub):
  n=int(time.time());open('c.json','w').write(json.dumps({'iss':SA,'sub':sub,'scope':'https://www.googleapis.com/auth/gmail.settings.basic','aud':'https://oauth2.googleapis.com/token','iat':n,'exp':n+600}))
  subprocess.run(['gcloud','iam','service-accounts','sign-jwt','c.json','j.txt','--iam-account',SA,'--quiet'],check=True,capture_output=True)
  d=P.urlencode({'grant_type':'urn:ietf:params:oauth:grant-type:jwt-bearer','assertion':open('j.txt').read().strip()}).encode()
  return json.load(U.urlopen('https://oauth2.googleapis.com/token',d))['access_token']
def api(t,m,p,b=None):
  r=U.Request('https://gmail.googleapis.com/gmail/v1/users/me/settings/'+p,method=m,data=json.dumps(b).encode() if b else None,headers={'Authorization':'Bearer '+t,'Content-Type':'application/json'})
  return json.load(U.urlopen(r))
for u,pg in [('ammar@i-dst.com','ammar'),('mohammad@i-dst.com','mohammad'),('amer@i-dst.com','amer')]:
  try:
    h=U.urlopen('https://i-dst.com/sig/%s.html?t=%d'%(pg,time.time())).read().decode()
    s=re.search(r'<div id="sig">(.*?)</div><button',h,re.S).group(1)
    assert 'live-logo-v4' in s
    t=tok(u)
    for a in api(t,'GET','sendAs')['sendAs']:
      r=api(t,'PATCH','sendAs/'+P.quote(a['sendAsEmail']),{'signature':s})
      print('OK' if 'live-logo-v4' in r.get('signature','') else 'CHECK',u,a['sendAsEmail'],len(r.get('signature','')))
  except Exception as e:
    print('FAIL',u,repr(e)[:200],getattr(e,'read',lambda:b'')()[:300])
