"""Genera le figure SVG del sito (includes/fig/*.svg). Uso: python strumenti/figure.py
Le figure usano solo classi CSS (vedi stylesheets/extra.css), così seguono il tema chiaro/scuro."""
import math, os
OUT = os.path.join(os.path.dirname(__file__), "..", "includes", "fig")

def T(x, y, s, c="", a="middle"): return f'<text x="{x:g}" y="{y:g}" class="{c}" text-anchor="{a}">{s}</text>'
def Ln(x1, y1, x2, y2, c="l", ar=False):
    return f'<line x1="{x1:g}" y1="{y1:g}" x2="{x2:g}" y2="{y2:g}" class="{c}"' + (' marker-end="url(#fr)"' if ar else "") + "/>"
def R(x, y, w, h, c="b", r=4): return f'<rect x="{x:g}" y="{y:g}" width="{w:g}" height="{h:g}" rx="{r}" class="{c}"/>'
def C(x, y, r, c="n"): return f'<circle cx="{x:g}" cy="{y:g}" r="{r:g}" class="{c}"/>'
def E(x, y, rx, ry, c="b"): return f'<ellipse cx="{x:g}" cy="{y:g}" rx="{rx:g}" ry="{ry:g}" class="{c}"/>'
def P(pts, c="l", z=False): return '<path d="M' + " L".join(f"{x:.1f},{y:.1f}" for x, y in pts) + ("Z" if z else "") + f'" class="{c}"/>'
def D(d, c="l", ar=False): return f'<path d="{d}" class="{c}"' + (' marker-end="url(#fr)"' if ar else "") + "/>"
def N(x, y, s, c="n", r=13): return C(x, y, r, c) + T(x, y + 4, s, "t")
def seg(p, q, c="l", ar=False, r=14):
    d = math.dist(p, q); ux, uy = (q[0]-p[0])/d, (q[1]-p[1])/d
    return Ln(p[0]+ux*r, p[1]+uy*r, q[0]-ux*(r+(4 if ar else 0)), q[1]-uy*(r+(4 if ar else 0)), c, ar)
def box(x, y, w, h, s, c="b"):
    r = R(x, y, w, h, c); L = s.split("|")
    return r + "".join(T(x+w/2, y+h/2+4+(i-(len(L)-1)/2)*15, t, "t" if i == 0 else "s") for i, t in enumerate(L))
def ax(x, y, w, h, lx="", ly=""):
    return Ln(x, y, x+w, y, "l", True)+Ln(x, y, x, y-h, "l", True)+T(x+w, y+17, lx, "s", "end")+T(x+6, y-h+4, ly, "s", "start")
def save(name, w, h, body, cap):
    b = "".join(body) if isinstance(body, (list, tuple)) else body
    mk = f'<defs><marker id="fr" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0L8,4L0,8Z" class="fr"/></marker></defs>'
    s = f'<figure class="fig"><svg viewBox="0 0 {w} {h}" style="max-width:{w}px;min-width:{min(w,460)}px" role="img" aria-label="{cap}">{mk}{b}</svg><figcaption>{cap}</figcaption></figure>\n'
    open(os.path.join(OUT, name+".svg"), "w", encoding="utf-8").write(s)

def simon():
    b = [box(15, 40, 120, 54, "Intelligence|capire il problema"), box(185, 40, 120, 54, "Design|creare alternative"),
         box(355, 40, 120, 54, "Choice|valutare e scegliere"), box(525, 40, 130, 54, "Implementation|attuare e verificare")]
    for x in (135, 305, 475): b.append(Ln(x+4, 67, x+46, 67, "l", True))
    b.append(D("M590,98 C590,150 75,150 75,99", "l da", True)); b.append(T(332, 155, "si può tornare indietro da ogni fase", "s"))
    save("simon", 670, 165, b, "Il ciclo decisionale di Simon: le fasi si ripetono finché la decisione non regge")

def pl():
    X = lambda x: 50+x*7; Y = lambda y: 330-y*7
    reg = [(0,0),(25,0),(25,10),(20,20),(0,40)]
    b = [P([(X(a),Y(c)) for a,c in reg], "r1", True), ax(50, 330, 330, 310, "x₁ tavoli", "x₂ sedie"),
         Ln(X(0),Y(40),X(40),Y(0),"p"), T(X(35)+4,Y(6)-3,"x₁+x₂ ≤ 40","s","start"),
         Ln(X(9),Y(42),X(30),Y(0),"p"), T(X(11)+4,Y(40)-2,"2x₁+x₂ ≤ 60","s","start"),
         Ln(X(25),Y(0),X(25),Y(36),"p"), T(X(25)+5,Y(33),"x₁ ≤ 25","s","start"),
         Ln(X(20)-65,Y(20)-97,X(20)+80,Y(20)+120,"a da"), C(X(20),Y(20),5,"fa"),
         T(X(20)-8,Y(20)+18,"ottimo (20, 20)","t","end"), T(X(20)-8,Y(20)+34,"z = 100","s","end"), T(X(8),Y(8),"regione ammissibile","s")]
    save("pl-grafica", 400, 355, b, "Il falegname per via grafica: la retta 3x₁+2x₂ si sposta fino all'ultimo vertice che tocca")

def costi():
    b = [ax(40,190,230,165,"x","costo"), C(40,190,4.5,"fa"), Ln(40,140,250,60,"a"), C(40,140,4.5,"vu"), T(33,144,"K","t","end"), T(48,182,"f(0) = 0","s","start"), T(155,20,"Costo fisso","t"), T(170,82,"K + c·x","s","end")]
    X=lambda x:360+x*1.9; Y=lambda y:190-y*.33
    f=lambda x: 5+6*x if x<=20 else 45+4*x if x<=60 else 105+3*x
    b += [ax(360,190,250,165,"x","costo"), P([(X(x),Y(f(x))) for x in (0,20,60,120)],"a")]
    for x in (20,60): b += [Ln(X(x),190,X(x),Y(f(x)),"m da"), T(X(x),206,x,"s")]
    b += [Ln(X(0),Y(45),X(20),Y(125),"m da"), Ln(X(0),Y(105),X(60),Y(285),"m da"), T(353,Y(5)+2,"K₁","s","end"), T(353,Y(45)+4,"K₂","s","end"), T(353,Y(105)+4,"K₃","s","end"), T(485,20,"Economie di scala","t")]
    save("costi", 625, 215, b, "A sinistra il salto in zero del costo fisso; a destra il costo concavo a tratti con le intercette K₁, K₂, K₃ dell'esempio")

def turni():
    g=["lun","mar","mer","gio","ven","sab","dom"]; b=[]
    for i,d in enumerate(g):
        b.append(T(150+i*62,18,d,"t")); b.append(T(108,45+i*24,"inizia "+d,"s","end"))
        for k in range(7):
            on=(k-i)%7<5; b.append(R(121+k*62,30+i*24,58,20,"r2" if on else "b",3))
            if on and k==0: b.append(R(121+k*62,30+i*24,58,20,"hl",3))
    b.append(T(330,218,"colonna «lun»: lavorano tutti tranne chi inizia mar e mer","s"))
    save("turni", 570, 228, b, "Turni 5+2: ogni riga è un gruppo di infermieri; ogni colonna dà un vincolo di copertura")

def medcen():
    b=[]
    pts=[(30,60),(45,95),(62,55),(75,85),(55,120),(230,80)]
    for ox,(sx,sy),t,s,far in ((0,(56,85),"p-mediana (p = 1)","somma minima: sta dove c'è più domanda",False),(310,(130,75),"p-centro (p = 1)","massimo minimo: nessuno troppo lontano",True)):
        b.append(T(ox+135,18,t,"t"))
        for i,(x,y) in enumerate(pts): b.append(Ln(ox+x,y,ox+sx,sy,"a" if i==5 else "l")); b.append(C(ox+x,y,6,"n"))
        b.append(R(ox+sx-8,sy-8,16,16,"fp",2)); b.append(T(ox+135,150,s,"s"))
    save("mediana-centro", 580, 160, b, "Stessi clienti, obiettivi diversi: il quadrato è il centro aperto, in evidenza la distanza del cliente isolato")

def asint():
    b=[]
    for k,(t,s) in enumerate((("f = O(g)","f sta sotto c·g"),("f = Ω(g)","f sta sopra c·g"),("f = Θ(g)","f sta tra c₁·g e c₂·g"))):
        x=25+k*215; b.append(ax(x,170,180,140,"n","")); g=lambda u,c:170-c*(8+u*u*.0040)
        if k!=1: b.append(P([(x+u,g(u,1.0)) for u in range(0,171,5)],"p"))
        if k!=0: b.append(P([(x+u,g(u,.45)) for u in range(0,171,5)],"p"))
        b.append(P([(x+u,g(u,.7)+math.sin(u/13)*9*(1-u/260) - (30*math.exp(-u/18) if k!=1 else -14*math.exp(-u/18))) for u in range(0,171,3)],"a"))
        b += [Ln(x+55,170,x+55,60,"m da"), T(x+55,186,"n₀","s"), T(x+90,16,t,"t"), T(x+100,204,s,"s")]
    save("asintotica", 650, 212, b, "La curva evidenziata è f: contano solo i valori da n₀ in poi")

def pnp():
    b=[E(250,110,235,100,"b"),T(250,32,"NP","t"),E(120,125,85,52,"r2"),T(120,115,"P","t"),T(120,133,"cammino minimo, PL,","s"),T(120,148,"MST, matching","s"),
       E(370,120,100,58,"r1"),T(370,108,"NP-completi","t"),T(370,126,"SAT, TSP (dec.),","s"),T(370,141,"zaino, vertex cover","s"),
       D("M505,20 C190,40 190,200 505,215","a"),T(518,70,"NP-difficili","t","start"),T(518,88,"tutto ciò che sta a destra","s","start"),T(518,103,"della curva: i completi e","s","start"),T(518,118,"le versioni di ottimo","s","start"),T(518,133,"(anche fuori da NP)","s","start")]
    save("p-np", 690, 225, b, "Le classi se P ≠ NP. Se un solo NP-completo fosse in P, i due insiemi coinciderebbero")

def sotto():
    p={1:(40,40),2:(110,30),5:(75,95),3:(190,35),6:(255,60),4:(200,105)}; b=[]
    for ox,ed,t,c in ((0,[(1,2),(2,5),(5,1),(3,6),(6,4),(4,3)],"2 sottocicli: vietato","k"),(320,[(1,2),(2,3),(3,6),(6,4),(4,5),(5,1)],"un solo ciclo: tour","g")):
        q={k:(x+ox,y) for k,(x,y) in p.items()}
        for i,j in ed: b.append(seg(q[i],q[j],c,True))
        for k in q: b.append(N(*q[k],k))
        b.append(T(ox+145,142,t,"t"))
    b.append(R(18,8,120,112,"ha",10)); b.append(T(20,142,"S","t"))
    save("sottocicli", 600, 152, b, "Entrambi rispettano «entro ed esco una volta»: per S = {1, 2, 5} il vincolo richiede almeno un arco uscente")

def due():
    # giro i -> j ... h -> k ... : j..h a destra/basso
    P1={"i":(60,35),"k":(175,35),"h":(60,125),"j":(175,125)}
    b=[]
    for ox in (0,310):
        q={k:(x+ox,y) for k,(x,y) in P1.items()}
        b+=[D(f"M{ox+75},{35} C{ox+100},{-2} {ox+135},{-2} {ox+160},{35}","m"), D(f"M{ox+160},{125} C{ox+135},{162} {ox+100},{162} {ox+75},{125}","m")]
        for u,v in ([("i","j"),("h","k")] if ox==0 else [("i","h"),("j","k")]): b.append(seg(q[u],q[v],"k" if ox==0 else "g",True))
        for k in q: b.append(N(*q[k],k))
    b+=[Ln(240,80,290,80,"l",True),T(118,182,"tolgo (i,j) e (h,k)","t"),T(428,182,"metto (i,h) e (j,k)","t"),T(428,198,"il tratto j…h si percorre al contrario","s")]
    save("due-opt", 560, 205, b, "La mossa 2-opt: due archi che si incrociano si sostituiscono con due che non si incrociano")

def minimi():
    f=lambda x: 95+38*math.sin(x/38+.6)+20*math.sin(x/17)+ (x-330)**2*.00022
    pts=[(40+x,30+f(x)) for x in range(0,600,3)]
    loc=min(((40+x),30+f(x)) for x in range(0,1))
    ys=[(30+f(x),x) for x in range(600)]
    m1=max((ys[x][0],x) for x in range(100,230))[1] if True else 0
    mins=[x for x in range(2,598) if ys[x][0]>ys[x-1][0] and ys[x][0]>=ys[x+1][0]]
    g=max(mins,key=lambda x:ys[x][0]); l=max((m for m in mins if m!=g and abs(m-g)>90),key=lambda x:ys[x][0])
    b=[P(pts,"p"),Ln(30,232,650,232,"l",True),T(650,248,"soluzioni","s","end"),T(30,20,"f(x)","s","start"),
       C(40+g,ys[g][0]-6,6,"fg"),T(max(62,40+g),ys[g][0]+18,"minimo globale","t"),C(40+l,ys[l][0]-6,6,"fk"),T(40+l,ys[l][0]+20,"minimo locale","t")]
    a,bx=sorted((l,g)); s=1 if l<g else -1
    top=min((ys[x][0],x) for x in range(a,bx))
    b.append(D(f"M{40+l+8*s},{ys[l][0]-14} Q{40+top[1]},{top[0]-60} {40+g-8*s},{ys[g][0]-16}","a da",True)); b.append(T(40+top[1],top[0]-30 if top[0]>60 else 20,"accetto peggioramenti (SA, TS), perturbo (ILS), cambio vicinato (VNS)…","s"))
    save("minimi-locali", 680, 255, b, "La ricerca locale scende e si ferma nella prima valle; le metaeuristiche servono a uscirne")

def chris():
    p=[(30,40),(80,110),(130,45),(180,105),(60,170),(165,170)]; mst=[(0,1),(1,2),(1,4),(1,3),(3,5)]
    # gradi: 0:1 1:4 2:1 3:2 4:1 5:1 -> dispari 0,2,4,5
    b=[]
    for k,t in enumerate(("1. albero minimo T","2. + matching sui dispari","3. ciclo con scorciatoie")):
        q=[(x+k*225,y) for x,y in p]
        if k<2:
            for i,j in mst: b.append(seg(q[i],q[j],"p",r=9))
        if k==1:
            for i,j in ((0,2),(4,5)): b.append(seg(q[i],q[j],"a",r=9))
        if k==2:
            t2=[0,2,1,3,5,4]
            t2=[0,2,3,5,4,1]
            for i in range(6): b.append(seg(q[t2[i]],q[t2[(i+1)%6]],"g",r=9))
        for i,(x,y) in enumerate(q): b.append(C(x,y,8,"fa" if (k<2 and i in (0,2,4,5)) else "n"))
        b.append(T(k*225+105,205,t,"t"))
    save("christofides", 670, 215, b, "Christofides: i nodi evidenziati hanno grado dispari in T; il matching li rende pari e il multigrafo diventa euleriano")

def sav():
    b=[]
    for ox,k in ((0,0),(300,1)):
        v,i,j=(ox+110,130),(ox+40,40),(ox+180,40)
        if k==0:
            for n,s in ((i,-1),(j,1)): b+= [D(f"M{v[0]+s*4},{v[1]-14} Q{(v[0]+n[0])/2-s*18},{(v[1]+n[1])/2-16} {n[0]-s*12},{n[1]+5}","l"), D(f"M{v[0]+s*14},{v[1]-5} Q{(v[0]+n[0])/2+s*18},{(v[1]+n[1])/2+16} {n[0]+s*3},{n[1]+13}","l")]
        else: b+=[seg(v,i,"l"),seg(v,j,"l"),seg(i,j,"g")]
        b+=[N(*v,"v₁","fp2",15),N(*i,"i"),N(*j,"j")]
    b+=[Ln(225,85,280,85,"l",True),T(110,172,"costo 2c₁ᵢ + 2c₁ⱼ","s"),T(410,172,"costo c₁ᵢ + c₁ⱼ + cᵢⱼ","s"),T(260,193,"risparmio sᵢⱼ = c₁ᵢ + c₁ⱼ − cᵢⱼ","t")]
    save("savings", 520, 202, b, "Clarke-Wright: unire due viaggi evita due passaggi dal deposito")

def sa():
    b=[ax(50,200,480,175,"peggioramento Δ","probabilità di accettare")]
    for th,c,x in ((10,"a",14),(4,"p",6),(1,"g",2.2)):
        b.append(P([(50+d*22,200-150*math.exp(-d/th)) for d in [i*.2 for i in range(0,103)]],c)); b.append(T(56+x*22,200-150*math.exp(-x/th)-8,f"θ = {th}","t","start"))
    b+=[T(43,54,"1","s","end"),T(43,204,"0","s","end")]
    for d in (5,10,15): b.append(T(50+d*22,216,d,"s"))
    save("sa-curva", 550, 225, b, "e^(−Δ/θ): con la temperatura alta passano anche i peggioramenti grandi, con quella bassa quasi nessuno")

def cross():
    X=[1,2,3,4,5,6,7,8]; Y=[3,7,5,1,6,8,2,4]; pmx=[4,2,3,1,6,8,7,5]; ox=[7,1,8,4,5,6,2,3]; b=[]
    for r,(n,v,m) in enumerate((("x",X,"ox"),("y",Y,"pmx"),("PMX",pmx,"pmx"),("OX",ox,"ox"))):
        y=20+r*36+(14 if r>1 else 0); b.append(T(62,y+18,n,"t","end"))
        for i,k in enumerate(v):
            c="b"
            if 3<=i<=5 and m: c={"ox":"r2","pmx":"r1"}[m]
            b.append(R(74+i*40,y,36,26,c,3)); b.append(T(92+i*40,y+18,k,"t"))
    for x in (74+3*40-2,74+6*40-2): b.append(Ln(x,8,x,190,"m da"))
    b+=[T(405,110,"pezzo centrale di y,","s","start"),T(405,125,"il resto da x con 1↔4, 6↔5, 8↔6","s","start"),T(405,146,"pezzo centrale di x,","s","start"),T(405,161,"il resto nell'ordine di y","s","start")]
    save("pmx-ox", 610, 195, b, "PMX conserva le posizioni, OX conserva l'ordine relativo")

def barr():
    b=[]
    for ox,t in ((0,"Simulated Annealing"),(330,"Quantum Annealing")):
        f=lambda x: 150-(12*math.exp(-((x-60)/28)**2)*-1)-0 
        g=lambda x: 60+55*((x-150)/150)**2*0+ (150-60)-(-1)*0
        h=lambda x: 90+45*(1-math.exp(-((x-70)/38)**2)*1.0)*-1+ (-70*math.exp(-((x-145)/16)**2)) + 0
        y=lambda x: 60+70*math.exp(-((x-70)/36)**2)+105*math.exp(-((x-215)/38)**2)-28*math.exp(-((x-140)/16)**2)
        b.append(P([(ox+x,y(x)) for x in range(15,286,3)],"p"))
        b+=[C(ox+70,y(70)-7,6,"fk"),C(ox+215,y(215)-7,6,"fg"),T(ox+150,205,t,"t")]
        if ox==0: b+=[D(f"M{76},{y(70)-14} C100,10 170,0 208,{y(215)-22}","a",True),T(150,14,"salta sopra grazie al calore","s")]
        else: b+=[Ln(ox+80,y(70)-8,ox+182,y(70)-8,"a da",True),T(ox+150,20,"attraversa (tunneling)","s")]
    save("barriera", 640, 215, b, "Stesso paesaggio, due modi di uscire dal minimo locale: il tunneling conviene se la barriera è alta e stretta")

def bridge():
    b=[]; ang=[-112,-68,-22,22,68,112,158,202]
    for ox,new in ((110,0),(400,1)):
        q=[(ox+75*math.cos(math.radians(a)),95+75*math.sin(math.radians(a))) for a in ang]
        # segmenti: A=(7,0) B=(1,2) C=(3,4) D=(5,6)
        for (i,j),s in zip(((7,0),(1,2),(3,4),(5,6)),"ABCD"):
            am=math.radians((ang[i]+ang[j]+(360 if s=="A" else 0))/2) if s=="A" else math.radians((ang[i]+ang[j])/2)
            if s=="A": am=math.radians(-135)
            mx,my=ox+80*math.cos(am),95+80*math.sin(am)
            b.append(D(f"M{q[i][0]:.0f},{q[i][1]:.0f} Q{ox+92*math.cos(am):.0f},{95+92*math.sin(am):.0f} {q[j][0]:.0f},{q[j][1]:.0f}","p")); b.append(T(ox+100*math.cos(am),99+98*math.sin(am),s,"t"))
        for i,j in ([(0,1),(2,3),(4,5),(6,7)] if not new else [(0,3),(4,1),(2,5),(6,7)]): b.append(Ln(*q[i],*q[j],"k" if not new else "g"))
        for x,y in q: b.append(C(x,y,4,"n"))
    b+=[Ln(225,95,275,95,"l",True),T(110,205,"A B C D","t"),T(400,205,"A C B D","t")]
    save("double-bridge", 520, 215, b, "Double-bridge: si scambiano i pezzi B e C senza invertirli, quindi il 2-opt non riesce a disfare la mossa")

def vns():
    b=[E(150,105,140,95,"b"),E(150,105,95,65,"r2"),E(150,105,50,35,"r1"),C(150,105,4,"fa"),T(150,96,"x","t"),T(150,84,"N₁","s"),T(150,55,"N₂","s"),T(150,24,"N₃","s"),
       C(235,140,4,"fk"),T(240,156,"s","t"),Ln(154,107,229,138,"m da",True),D("M240,138 C300,120 330,150 355,150","a",True),C(362,150,5,"fg"),T(362,172,"s* = ricerca locale(s)","s"),
       T(450,50,"f(s*) < f(x): mi sposto in s*, k = 1","s","start"),T(450,72,"altrimenti: k = k + 1","s","start"),T(450,94,"→ salto più lontano","s","start")]
    save("vns", 680, 210, b, "VNS: shaking in Nₖ, poi ricerca locale; il salto si allarga solo quando non si migliora")

def pso():
    x,p,g=(110,170),(90,55),(400,60); v1=(200,165); 
    b=[N(*x,"xᵢ","fp2",15),N(*p,"pᵢ","fg2",15),N(*g,"g","r1",15)]
    ine=(195,185);cog=(-6,-40);soc=(95,-36)
    a=(x[0]+85,x[1]+15);c=(a[0]+cog[0],a[1]+cog[1]);d=(c[0]+soc[0],c[1]+soc[1])
    b+=[Ln(x[0]+15,x[1]+3,*a,"p",True),Ln(*a,*c,"g",True),Ln(*c,*d,"a",True),Ln(x[0]+13,x[1]-7,*d,"l",True),
        T(152,197,"inerzia w·v","s"),T(203,170,"verso il mio record","s","start"),T(c[0]+62,c[1]-3,"verso il record dello sciame","s","start"),C(*d,5,"fa"),T(d[0]+9,d[1]-6,"nuova posizione","t","start")]
    b+=[seg(x,p,"m da",r=17),seg(x,g,"m da",r=17)]
    save("pso", 520, 208, b, "PSO: la nuova velocità è la somma di tre spinte")

def aco():
    b=[box(15,75,70,40,"nido"),box(515,75,70,40,"cibo"),D("M85,85 C200,20 400,20 515,85","ph"),D("M85,105 C180,190 230,120 300,190 C370,235 430,170 515,105","m da"),T(300,22,"percorso breve: ripassano prima → più feromone","s"),T(300,215,"percorso lungo: il feromone evapora","s")]
    for i in range(6): b.append(C(125+i*70,[62,46,38,37,44,60][i],4,"fk"))
    save("aco", 600, 225, b, "Stigmergia: le formiche comunicano lasciando tracce nell'ambiente")

def hurw():
    X=lambda a:60+a*420;Y=lambda v:230-v*22
    b=[ax(60,230,450,215,"","φ(x)")]
    L=[("x₁",3,9,"m"),("x₂",4,6,"p"),("x₃",1,9,"a"),("x₄",2,7,"g")]
    for n,mi,ma,c in L: b.append(Ln(X(0),Y(mi),X(1),Y(ma),c)); b.append(T(X(1)+6,Y(ma)+(9 if n=="x₃" else -3 if n=="x₁" else 4),n,"t","start"))
    for a in (1/3,2/3): b+=[Ln(X(a),230,X(a),Y(1+8*a if a<.5 else 2+5*a),"l da")]
    b+=[T(X(1/3),246,"1/3","s"),T(X(2/3),246,"2/3","s"),T(X(0),246,"0","s"),T(X(1),246,"1","s"),T(X(1/6),222,"scelgo x₃","s"),T(X(.5),222,"scelgo x₄","s"),T(X(5/6),222,"scelgo x₂","s"),T(X(1)+12,246,"α = pessimismo","s","start")]
    save("hurwicz", 590, 255, b, "Analisi di sensitività di Hurwicz: per ogni α vince la retta più bassa")

def rob():
    q={"s":(50,100),"1":(230,40),"2":(230,160),"t":(410,100)}
    b=[seg(q["s"],q["1"],"l",True),seg(q["s"],q["2"],"l",True),seg(q["1"],q["t"],"l",True),seg(q["2"],q["t"],"l",True),
       D("M222,53 C208,85 208,115 221,146","l",True),D("M238,147 C252,115 252,85 239,54","l",True)]
    b+=[N(*q[k],k,"n",14) for k in q]
    for x,y,s,a in ((128,58,"4 / 12 / 6","end"),(128,152,"9 / 5 / 7","end"),(332,58,"10 / 3 / 7","start"),(332,152,"3 / 14 / 9","start"),(204,104,"1/2/2","end"),(256,104,"3/4/3","start")): b.append(T(x,y,s,"s",a))
    b.append(T(230,198,"costo nei tre scenari ω₁ / ω₂ / ω₃","s"))
    save("grafo-robusto", 460, 208, b, "Il grafo dell'esempio con i costi nei tre scenari")

def var():
    X=lambda d:50+d*22; f=lambda d: 0 if d<=0 else 520*(d**2.2)*math.exp(-d/2.1)/ (2.1**3.2*2.4)
    v=12.2; b=[ax(50,180,480,160,"perdita (o durata)","densità")]
    tail=[(X(v),180)]+[(X(d),180-f(d)) for d in [v+i*.2 for i in range(0,40)]]+[(X(v+7.8),180)]
    b+=[P(tail,"r1",True),P([(X(d),180-f(d)) for d in [i*.2 for i in range(0,101)]],"p"),Ln(X(v),180,X(v),85,"a"),T(X(v),76,"VaRα","t"),T(X(v),197,"superato con prob. 1−α","s"),
        Ln(X(14.6),180,X(14.6),120,"g da"),T(X(14.6)+6,118,"CVaRα = media della coda","t","start")]
    save("var-cvar", 620, 205, b, "VaR è una soglia, CVaR è la media dei casi oltre la soglia: per questo il CVaR vede quanto è grave la coda")

def cart():
    b=[ax(45,190,230,165,"mesi di contratto","reclami")]
    X=lambda m:45+m*6.5;Y=lambda r:190-r*32
    b+=[R(45,30,X(15)-45,160,"r1",0),R(X(15),30,265-X(15),160,"r2",0),Ln(X(15),190,X(15),28,"a"),T(X(15),206,"15","s")]
    for m,r,s,k in ((30,1,"A",0),(5,4,"B",1),(22,0.25,"C",0),(9,2,"D",1),(3,1,"E",2)): b+=[N(X(m),Y(r),s,"fk2" if k==1 else "fg2" if k==0 else "n",10)]
    b+=[box(370,30,130,36,"mesi &lt; 15?"),Ln(405,66,360,120,"l",True),Ln(465,66,510,120,"l",True),T(368,96,"sì","s","end"),T(500,96,"no","s","start"),box(300,124,110,36,"abbandona","r1"),box(460,124,110,36,"resta","r2")]
    save("cart", 590, 215, b, "Ogni split dell'albero è un taglio parallelo agli assi. E (da classificare) cade nella zona «abbandona»")

def over():
    b=[ax(45,180,430,155,"complessità del modello","errore")]
    b+=[P([(50+x,170-120*math.exp(-x/90)) for x in range(0,390,5)],"p"),P([(50+x,150-100*math.exp(-x/90)-0.00062*max(0,x-120)**2) for x in range(0,390,5)],"a")]
    b=[ax(45,180,430,155,"complessità del modello","errore"),P([(50+x,55+115*(1-math.exp(-x/95))) for x in range(0,390,5)],"p"),P([(50+x,45+100*(1-math.exp(-x/70))-0.0011*max(0,x-130)**2) for x in range(0,390,5)],"a"),
       Ln(205,180,205,45,"m da"),T(110,38,"underfitting","s"),T(205,38,"giusto","t"),T(320,38,"overfitting","s"),T(445,162,"training","s","start"),T(445,78,"dati nuovi","s","start")]
    save("overfitting", 520, 205, b, "L'errore sul training scende sempre; quello su dati nuovi a un certo punto risale")

def oct_():
    q={1:(280,30),2:(150,90),3:(410,90),4:(80,155),5:(220,155),6:(340,155),7:(480,155)}
    b=[]
    for i,j in ((1,2),(1,3),(2,4),(2,5),(3,6),(3,7)): b.append(seg(q[i],q[j],"a" if (i,j) in ((1,2),(2,5)) else "l",True,16))
    for k,(x,y) in q.items(): b.append(N(x,y,k,"fp2",15) if k<4 else R(x-20,y-14,40,28,"r1" if k==5 else "b")+T(x,y+5,k,"t"))
    b+=[T(200,52,"sinistra: aᵀx &lt; b","s","end"),T(360,52,"destra: aᵀx ≥ b","s","start"),T(280,193,"foglia 5: in 1 gira a sinistra → Aᴸ(5) = {1}, in 2 gira a destra → Aᴿ(5) = {2}","s")]
    save("oct-albero", 560, 203, b, "Albero completo con D = 2: cerchi = nodi di branch, rettangoli = foglie; i figli di t sono 2t e 2t+1")

def sci():
    X=lambda t:55+t*17;Y=lambda c:210-c*8.6
    b=[ax(55,210,440,195,"giorni T sciati","costo (B = 10)"),P([(X(0),Y(0)),(X(10),Y(10)),(X(24),Y(10))],"g"),P([(X(0),Y(0)),(X(9),Y(9))],"a"),P([(X(10),Y(19)),(X(24),Y(19))],"a"),Ln(X(9),Y(9),X(10),Y(19),"a da"),
       T(X(17),Y(19)-8,"online: 9 + 10 = 19","t"),T(X(17),Y(10)+18,"ottimo offline: min(T, B) = 10","t"),T(X(10),226,"10","s"),T(48,Y(10)+4,"10","s","end"),T(48,Y(19)+4,"19","s","end")]
    save("sci", 510, 235, b, "Affitto B−1 giorni e poi compro: non pago mai più di (2B−1)/B volte l'ottimo")

def binp():
    b=[]; H=100
    G=[("Next Fit: 5",[[3,3],[5],[6,2],[6,1],[4]]),("First Fit: 4",[[3,3,2,1],[5,4],[6],[6]]),("FFD (offline): 3",[[6,4],[6,3,1],[5,3,2]])]
    x=15
    for t,bs in G:
        x0=x
        for q in bs:
            y=125
            for a in q: h=a*10; b.append(R(x,y-h,34,h,"r2" if a>=5 else "r1",1)); b.append(T(x+17,y-h/2+4,f"0,{a}" if a>1 else "", "s")); y-=h
            b.append(D(f"M{x},{25} L{x},125 L{x+34},125 L{x+34},25","l")); x+=40
        b.append(T((x0+x-6)/2,145,t,"t")); x+=30
    save("bin-packing", x-15, 155, b, "La stessa sequenza (0,3 0,3 0,5 0,6 0,2 0,6 0,1 0,4) con i tre algoritmi")

def vc():
    q={"A":(40,90),"B":(120,90),"C":(200,40),"D":(200,140),"E":(280,90),"F":(360,90),"G":(440,90)}; ch=[("A","B"),("C","E"),("F","G")]; b=[]
    for i,j in (("A","B"),("B","C"),("B","D"),("C","E"),("D","E"),("E","F"),("F","G")): b.append(seg(q[i],q[j],"a" if (i,j) in ch else "l"))
    for k in q: b.append(N(*q[k],k,"fg2" if k in "BEF" else "n"))
    save("vertex-cover", 480, 165, b, "Archi evidenziati: il matching {AB, CE, FG} scelto dall'algoritmo (6 nodi). In verde l'ottimo {B, E, F} (3 nodi)")

def pareto():
    pts=[(4,90),(6,66),(9,48),(13,38)];dom=[(8,85),(11,62),(14,72),(8.5,72)]
    X=lambda t:50+t*26;Y=lambda c:210-c*1.75
    b=[ax(50,210,420,190,"durata","costo"),P([(X(a),Y(c)) for a,c in pts],"g da")]+[C(X(a),Y(c),6,"fg") for a,c in pts]+[C(X(a),Y(c),6,"n") for a,c in dom]
    b+=[T(X(4)+10,Y(90)-6,"esami subito: veloce ma caro","s","start"),T(X(13)+4,Y(38)+22,"esami dopo il consenso","s"),T(X(14)+10,Y(72)+4,"dominata","s","start")]
    save("pareto", 540, 235, b, "Frontiera di Pareto (in verde): nessuna di queste politiche si migliora in tempo senza peggiorare nel costo")

def kid():
    q={1:(210,50),2:(210,150),3:(70,190),4:(70,90),5:(350,40),6:(350,140)}
    b=[]
    for i,j in ((2,3),(3,4),(4,2)): b.append(seg(q[i],q[j],"g",True))
    for i,j in ((1,5),(5,6),(6,1)): b.append(seg(q[i],q[j],"a",True))
    b+=[D("M203,64 C190,90 190,110 202,135","m da",True),D("M218,137 C230,110 230,90 218,65","m da",True)]
    b+=[N(*q[k],k) for k in q]
    save("kidney", 420, 212, b, "I due 3-scambi coprono tutte e sei le coppie; il 2-scambio {1, 2} (tratteggiato) ne coprirebbe solo due")

def spoke():
    b=[box(20,120,120,44,"centro prelievo"),box(230,20,140,50,"spoke|stabilizzazione"),box(460,120,120,44,"HUB|laboratorio"),Ln(142,142,454,142,"p",True),T(300,160,"diretto: entro il lifetime","s"),Ln(120,118,226,60,"a",True),Ln(374,60,480,117,"a",True),T(150,82,"entro il lifetime","s","end"),T(450,82,"entro l'extra-lifetime","s","start"),T(450,97,"(anche altro veicolo)","s","start")]
    save("spoke", 620, 175, b, "I due modi di portare un campione al laboratorio")

def zona():
    b=[]
    for k in range(9):
        x=20+k*58; on=2<=k<=4; b+=[R(x,25,18,110,"b",2),R(x+30,25,18,110,"b",2)]
        if on: b.append(R(x-4,18,58,124,"ha",3))
    b+=[C(20+3*58+24,60,5,"fa"),C(20+3*58+24,110,5,"fa"),C(20+2*58+24,80,5,"fg"),C(20+4*58+24,95,5,"fg"),C(20+7*58+24,50,5,"n"),T(218,160,"zona = corridoio del 1° ordine ± 1","s"),T(450,160,"ordine fuori zona: aspetta","s")]
    save("zona", 550, 172, b, "Zone dinamiche: il primo ordine apre la picklist e fissa la zona, poi entrano gli ordini compatibili")

if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    for f in (simon,pl,costi,turni,medcen,asint,pnp,sotto,due,minimi,chris,sav,sa,cross,barr,bridge,vns,pso,aco,hurw,rob,var,cart,over,oct_,sci,binp,vc,pareto,kid,spoke,zona): f()
    print(len(os.listdir(OUT)), "figure")
