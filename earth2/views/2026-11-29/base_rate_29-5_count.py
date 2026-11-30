import csv,sys
def load(s):
    d={}
    for r in csv.reader(open(s+'.csv')):
        if r[0][:2] in('19','20') and r[1] not in('','.'): d[r[0][:7]]=float(r[1])
    return d
I,F,P,T=[load(s) for s in('USINFO','USFIRE','USPBS','PAYEMS')]
months=sorted(set(I)&set(F)&set(P)&set(T))
def prev(m):
    y,mm=m.split('-'); return f"{int(y)-1}-{mm}"
rows=[]
for m in months:
    p=prev(m)
    if p in I and p in F and p in P and p in T:
        three=I[m]+F[m]+P[m]; three0=I[p]+F[p]+P[p]
        rest=T[m]-three; rest0=T[p]-three0
        rows.append((m,three-three0,(three-three0)/three0*100,rest-rest0,T[m]-T[p],three))
print('months',rows[0][0],rows[-1][0],len(rows))
def count(pred,start=None):
    r=[x for x in rows if (start is None or x[0]>=start)]
    hit=[pred(x) for x in r]
    n=len(r)-17; k=sum(1 for i in range(n) if any(hit[i:i+18]))
    # non-overlapping
    nn=len(r)//18; kk=sum(1 for j in range(nn) if any(hit[j*18:(j+1)*18]))
    return k,n,kk,nn,sum(hit)
for bar in(200,300,400,500,750):
    for lab,st in(('all',None),('1990+','1990-01')):
        a=count(lambda x:x[1]<=-bar and x[3]>0,st); b=count(lambda x:x[1]<=-bar and x[4]>0,st)
        print(f"bar {bar}k {lab}: rest-rising windows {a[0]}/{a[1]} nonoverlap {a[2]}/{a[3]} months {a[4]} | total-rising windows {b[0]}/{b[1]} nonoverlap {b[2]}/{b[3]} months {b[4]}")
for pct in(1.0,2.0):
    a=count(lambda x:x[2]<=-pct and x[3]>0); b=count(lambda x:x[2]<=-pct)
    print(f"pct {pct}: rest-rising windows {a[0]}/{a[1]} nonoverlap {a[2]}/{a[3]} months {a[4]} | any windows {b[0]}/{b[1]} nonoverlap {b[2]}/{b[3]} months {b[4]}")
c=[x for x in rows if x[3]>0]
w=min(c,key=lambda x:x[1]); print('largest level fall with rest rising',w[0],round(w[1]),round(w[2],2),'rest',round(w[3]))
w=min(c,key=lambda x:x[2]); print('largest pct fall with rest rising',w[0],round(w[1]),round(w[2],2),'rest',round(w[3]))
print('latest',rows[-1][0],[round(v,1) for v in rows[-1][1:]])
ep=[x[0] for x in rows if x[2]<=-2.0]; print('months three sectors down 2%+:',len(ep), ep[:3], ep[-3:])
print('of those with rest rising:',[x[0] for x in rows if x[2]<=-2.0 and x[3]>0])
