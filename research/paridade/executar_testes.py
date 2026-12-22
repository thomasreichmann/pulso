from pathlib import Path
import sys,unittest,os,shlex
def guard(event, args):
    if event in ['socket.connect','socket.getaddrinfo','socket.sendto','os.system']:
        raise AssertionError('Teste local não deve contatar outros serviços')
    if event == 'subprocess.Popen':
        if Path(str(args[0])).name not in ('ffmpeg','ffprobe','which','sysctl'):
            raise AssertionError('Processo fora do teste local: '+str(Path(str(args[0])).name))
sys.addaudithook(guard)
names=['publishkit.test_'+n for n in sys.argv[1:]]
r=unittest.TextTestRunner(verbosity=2).run(unittest.defaultTestLoader.loadTestsFromNames(names))
sys.exit(int(not r.wasSuccessful()))
