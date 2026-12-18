# Portfolio studio
The live HTML contains all presentation logic, including a compressed copy of the avatar renderer. Edit the scene in avatar.js, then rebuild the embedded copy before committing. This keeps the static Pages deployment independent of a script CDN. The existing portfolio workflow publishes index.html and checks the recruiter view and reduced motion layout.

```bash
npm install --no-save three@0.180.0 esbuild@0.28.2
npx esbuild avatar.js --bundle --minify --outfile=guide.js
python3 - <<'PY'
import gzip,base64,re,pathlib
p=pathlib.Path('index.html')
data=base64.b64encode(gzip.compress(pathlib.Path('guide.js').read_bytes(),mtime=0)).decode()
html,count=re.subn(r'(<script type="application/octet-stream" id="engine12">)[^<]+',lambda m:m[1]+data,p.read_text())
assert count==1
p.write_text(html)
PY
```

Open the page via a local server. Check Immersive, Lite, Recruiter, the laptop tabs, the counting-line simulation and narrow screens. Reduced motion suppresses autoplay. External demos retain their own hosting, privacy settings and frame policies. Use sample data only.
