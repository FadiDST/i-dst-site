# One-off (2 Dec 2026, Fadi 21:12): put "Best," and a dash line above every i-dst.com Gmail signature, keeping the signature as is.
# Runs in Fadi's Cloud Shell with a temporary service account (domain-wide delegation, gmail.settings.basic), deleted right after.
import json,subprocess,time,sys,urllib.request as U,urllib.parse as P
SA=sys.argv[1]; USERS=[u+'@i-dst.com' for u in sys.argv[2:]]
B='<div style="font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:21px">Best,</div><div style="font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:21px">—</div><div style="height:12px;line-height:12px;font-size:0">&nbsp;</div>'
def tok(sub):
  n=int(time.time());open('c.json','w').write(json.dumps({'iss':SA,'sub':sub,'scope':'https://www.googleapis.com/auth/gmail.settings.basic','aud':'https://oauth2.googleapis.com/token','iat':n,'exp':n+600}))
  subprocess.run(['gcloud','iam','service-accounts','sign-jwt','c.json','j.txt','--iam-account',SA,'--quiet'],check=True,capture_output=True)
  d=P.urlencode({'grant_type':'urn:ietf:params:oauth:grant-type:jwt-bearer','assertion':open('j.txt').read().strip()}).encode()
  return json.load(U.urlopen('https://oauth2.googleapis.com/token',d))['access_token']
def api(t,m,p,b=None):
  r=U.Request('https://gmail.googleapis.com/gmail/v1/users/me/settings/'+p,method=m,data=json.dumps(b).encode() if b else None,headers={'Authorization':'Bearer '+t,'Content-Type':'application/json'})
  return json.load(U.urlopen(r))
for u in USERS:
  try:
    t=tok(u)
    for a in api(t,'GET','sendAs')['sendAs']:
      s=a.get('signature','')
      if not s: print('SKIP (no signature)',u,a['sendAsEmail']);continue
      if 'Best,</div>' in s[:600]: print('ALREADY',u,a['sendAsEmail']);continue
      r=api(t,'PATCH','sendAs/'+P.quote(a['sendAsEmail']),{'signature':B+s})
      print('OK' if r.get('signature','').startswith(B[:40]) else 'CHECK',u,a['sendAsEmail'])
  except Exception as e:
    print('FAIL',u,repr(e)[:160],getattr(e,'read',lambda:b'')()[:200])
