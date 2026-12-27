# Records a real terminal session: raw output with times, and marks to take pictures at.
import pty,os,sys,time,select,re,struct,fcntl,termios,signal,json,base64
S='WORK_FOLDER'; M='TECHSPEAK_FOLDER'
name,cols,rows,delay,draft=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),float(sys.argv[4]),sys.argv[5]
pid,fd=pty.fork()
if pid==0:
    os.chdir('PROJECT_FOLDER'); os.environ.update(TERM='xterm-256color',COLORTERM='truecolor')
    os.execv(S+'/cc',['claude','--setting-sources','project','--plugin-dir',M,'--strict-mcp-config','--mcp-config','{"mcpServers":{}}'])
fcntl.ioctl(fd,termios.TIOCSWINSZ,struct.pack('HHHH',rows,cols,0,0))
buf=b''; ev=[]; marks={}; t0=time.time()
def clean(b):
    t=b.decode('utf8','replace'); t=re.sub(r'\x1b\[(\d*)C',lambda m:' '*int(m[1] or 1),t)
    return re.sub(r'\x1b\][^\x07\x1b]*(\x07|\x1b\\)|\x1b\[[0-?]*[ -/]*[@-~]|\x1b.','',t)
def pump(t,until=None):
    global buf; end=time.time()+t; start=len(buf)
    while time.time()<end:
        if select.select([fd],[],[],.02)[0]:
            try: d=os.read(fd,65536)
            except OSError: return False
            buf+=d; ev.append([round(time.time()-t0,3),base64.b64encode(d).decode()])
        if until and re.search(until,clean(buf[start:])): return True
    return until is None
if pump(7,r'Trust\s*this\s*folder'): print('untrusted, stopping'); os.kill(pid,9); sys.exit()
def mark(k): marks[k]=[len(ev),round(time.time()-t0,3)]
mark('start')
for c in draft: os.write(fd,c.encode()); pump(delay)
mark('typed'); ok=pump(25,r'TechSpeak.{0,40}(suggestion|mean)'); pump(1.2); mark('card')
os.write(fd,b'\x18'); pump(.2); os.write(fd,b'\t'); pump(.8); picks=sys.argv[6] if len(sys.argv)>6 else ''; [ (os.write(fd,p.encode()),pump(.6)) for p in picks ]; mark('picked'); os.write(fd,b'a')
ok2=pump(6,r'rewrite\s*is\s*in'); pump(1.2); mark('accepted')
json.dump({'cols':cols,'rows':rows,'events':ev,'marks':marks},open(name+'.json','w')); print(name,ok,ok2,marks)
os.kill(pid,signal.SIGTERM)
