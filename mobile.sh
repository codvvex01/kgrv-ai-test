set -eu
mkdir site
ln -s "$PWD" site/kgrv-ai-test
cp mobile.js site/
(cd site && python3 -u ../mobile.py) &
server=$!
sleep 2
url=http://127.0.0.1:8765/kgrv-ai-test/
if [ "$RUNNER_OS" = macOS ]; then
 xcrun simctl openurl "$UDID" "$url"
else
 adb reverse tcp:8765 tcp:8765
 adb shell am start -a android.intent.action.VIEW -d "$url" -p com.android.chrome
 python3 - <<'PY'
import subprocess,time,re,xml.etree.ElementTree as ET
for i in range(10):
 time.sleep(2)
 if __import__('os').path.exists('/tmp/passed'):break
 try:
  subprocess.run('adb shell uiautomator dump /sdcard/ui.xml',shell=True,timeout=10,stdout=subprocess.DEVNULL)
  nodes=ET.fromstring(subprocess.check_output('adb exec-out cat /sdcard/ui.xml',shell=True))
  for node in nodes.iter('node'):
   name=node.get('text','')
   if name.lower() in ['use without an account','no thanks','accept & continue','continue without an account','not now','skip','got it','continue','decline','more','no, thanks','don’t allow']:
    x,y,a,b=map(int,re.findall(r'\d+',node.get('bounds')))
    print(name)
    subprocess.run(['adb','shell','input','tap',str((x+a)//2),str((y+b)//2)])
    break
  else:print([n.get('text') for n in nodes.iter('node') if n.get('text')][:8])
 except Exception as e: print(e)
PY
fi
wait $server
test -e /tmp/passed
