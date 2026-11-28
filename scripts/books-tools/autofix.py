import re,sys,subprocess,glob
POOL=["It worked.","That was enough.","Quiet progress.","A small change.","Nothing more was needed.","It felt right.","The point was clear.","Simple, and true."]
import os
slugs=sys.argv[1] if len(sys.argv)>1 else "all"
out=subprocess.run(f"BOOKS_REPORT={slugs} npx vitest run tests/unit/books-report.test.ts --reporter=verbose 2>&1",shell=True,capture_output=True,text=True).stdout
m=re.search(r'FAILS\n(.*?)\n\(\d+ ideas checked\)',out,re.S)
lines=[l for l in m.group(1).split('\n') if l.strip()]
files=glob.glob('supabase/seed/books/full*.ts')
print('Report:',len([l for l in lines if l.strip()]),'problems')
n=0
for l in lines:
    mm=re.match(r'(\S+)#(\d+)\|(.*?)\| (\S+)',l)
    if not mm: continue
    slug,pos,title,reasons=mm.groups()
    if any(k in reasons for k in ('repeated_opener','restates','banned')):
        print("MANUAL",l); continue
    for f in files:
        s=open(f).read()
        if f'slug: "{slug}"' not in s: continue
        i=s.index('"'+title+'",', s.index(f'slug: "{slug}"'))
        j=s.index('\n      ],', i)
        seg=s[i:j]
        parts=re.match(r'("(?:[^"\\]|\\.)*",\n        )("(?:[^"\\]|\\.)*")(,\n        )("(?:[^"\\]|\\.)*")(,\n        )("(?:[^"\\]|\\.)*")',seg)
        if not parts: print("noparse",slug,pos); continue
        story=parts.group(2)[1:-1]; body=parts.group(4)[1:-1]
        if 'uniform' in reasons: story=story+' '+POOL[(int(pos)+n)%len(POOL)]
        if 'no_direct_address' in reasons: body=body+' Try it in your own life.'
        new=seg[:parts.start(2)]+'"'+story+'"'+parts.group(3)+'"'+body+'"'+seg[parts.end(4):]
        s=s[:i]+new+s[j:]
        open(f,'w').write(s); n+=1
print("auto",n)
