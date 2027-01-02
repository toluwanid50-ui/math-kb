import sys
from playwright.sync_api import sync_playwright
F=sys.argv[1]
T=[('2+3*4','14'),('(2+3)*4','20'),('-3^2','-9'),('(-3)^2','9'),('0.1+0.2','0.3'),('1/2+1/3','5/6'),('2^10','1024'),('2^-3','1/8'),('sqrt(16)','4'),('sqrt(8)','2.828'),('5!','120'),('sin(30)','0.5'),('cos(60)','0.5'),('tan(45)','1'),('tan(90)','ERR'),('log(1000)','3'),('ln(1)','0'),('1/0','ERR'),('0/0','ERR'),('sqrt(-4)','ERR'),('log(0)','ERR'),('log(-1)','ERR'),('2+','ERR'),('50%','0.5'),('1000000*1000000','1000000000000'),('(2/3)/(4/5)','5/6'),('x^2-5x+6=0','2|3'),('2x+3=11','4'),('x^2+1=0','i|ERR|no real')]
with sync_playwright() as p:
    b=p.chromium.launch(); g=b.new_page(); g.goto('file://'+F); g.wait_for_timeout(1500)
    for q,exp in T:
        r=g.evaluate("""q=>{try{const r=SIE.calculate(SIE.asciiToTree(q),Object.assign({},window.__kb.S,{angleMode:'deg'}),{});return JSON.stringify(r,(k,v)=>k==='steps'?undefined:typeof v==='bigint'?String(v):v).slice(0,260)}catch(e){return 'THROW '+e.message}}""",q)
        print(q,'| want',exp,'|',r)
    b.close()
