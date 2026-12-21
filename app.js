/* ===== Dados das regiões ===== */
const ORG = [
 {id:'cerebro',nome:'Cérebro',cor:'#a78bfa',sis:'Sistema nervoso',layer:'org',lado:'r',pos:[0,1.9,.2],foco:[0,1.78,0],dist:2.3,
  s1:['≈ 86 bilhões','de neurônios'],s2:['≈ 1,4 kg','peso médio'],
  fn:'Comanda pensamentos, memória, emoções, movimentos e funções vitais como respiração e batimentos, recebendo e interpretando sinais de todo o corpo.',
  est:['Córtex cerebral','Cerebelo','Tronco encefálico','Hipocampo'],
  curi:'Mesmo com cerca de 2% do peso corporal, o cérebro consome por volta de 20% da energia do corpo.'},
 {id:'pulmoes',nome:'Pulmões',cor:'#38bdf8',sis:'Sistema respiratório',layer:'org',lado:'l',pos:[-.22,1.02,.22],foco:[0,.98,0],dist:3.1,
  s1:['≈ 480 milhões','de alvéolos'],s2:['12 a 20','respirações por minuto'],
  fn:'Realizam as trocas gasosas: levam o oxigênio do ar para o sangue e eliminam o gás carbônico produzido pelas células.',
  est:['Traqueia','Pulmão direito · 3 lobos','Pulmão esquerdo · 2 lobos','Brônquios'],
  curi:'Se fossem esticados, os alvéolos cobririam uma área próxima à de uma quadra de tênis — cerca de 70 m².'},
 {id:'coracao',nome:'Coração',cor:'#f43f8e',sis:'Sistema circulatório',layer:'org',lado:'r',pos:[.09,.82,.24],foco:[.08,.82,.05],dist:2.2,
  s1:['≈ 100 mil','batimentos por dia'],s2:['60 a 100','batimentos por minuto'],
  fn:'Bomba muscular que impulsiona o sangue por todo o corpo, levando oxigênio e nutrientes e recolhendo os resíduos.',
  est:['4 câmaras','Válvulas cardíacas','Aorta','Artérias coronárias'],
  curi:'Em repouso, o coração bombeia mais de 7 mil litros de sangue por dia.'},
 {id:'figado',nome:'Fígado',cor:'#fb923c',sis:'Sistema digestório',layer:'org',lado:'l',pos:[-.24,.54,.2],foco:[-.15,.52,.05],dist:2.4,
  s1:['≈ 1,5 kg','peso médio'],s2:['+ de 500','funções conhecidas'],
  fn:'Filtra o sangue, produz a bile para digerir gorduras, armazena energia e transforma nutrientes e substâncias tóxicas.',
  est:['Lobo direito','Lobo esquerdo','Vesícula biliar','Veia porta'],
  curi:'O fígado é um dos poucos órgãos capazes de se regenerar após perder parte do tecido.'},
 {id:'estomago',nome:'Estômago',cor:'#fbbf24',sis:'Sistema digestório',layer:'org',lado:'r',pos:[.2,.54,.2],foco:[.15,.5,.05],dist:2.2,
  s1:['≈ 1,5 L','capacidade média'],s2:['pH 1,5 a 3,5','suco gástrico'],
  fn:'Armazena o alimento e o mistura com ácido e enzimas, começando a digestão das proteínas antes de enviá-lo ao intestino.',
  est:['Cárdia','Fundo','Corpo','Piloro'],
  curi:'A mucosa do estômago se renova em poucos dias, protegendo a parede do próprio ácido.'},
 {id:'rins',nome:'Rins',cor:'#ec4899',sis:'Sistema urinário',layer:'org',lado:'r',pos:[.2,.33,.16],foco:[0,.34,-.05],dist:2.7,
  s1:['≈ 1 milhão','de néfrons em cada rim'],s2:['≈ 20%','do sangue bombeado'],
  fn:'Filtram o sangue, eliminam resíduos na urina e regulam água, sais minerais e a pressão arterial.',
  est:['Córtex renal','Pirâmides renais','Pelve renal','Ureteres'],
  curi:'Cada rim tem aproximadamente o tamanho de um punho fechado.'},
 {id:'intestinos',nome:'Intestinos',cor:'#fb7a4a',sis:'Sistema digestório',layer:'org',lado:'l',pos:[-.12,.02,.22],foco:[0,.02,.05],dist:2.7,
  s1:['≈ 7 m','intestino delgado'],s2:['≈ 1,5 m','intestino grosso'],
  fn:'Absorvem nutrientes e água, e organizam a eliminação dos resíduos que o corpo não aproveita.',
  est:['Duodeno','Jejuno e íleo','Cólon','Reto'],
  curi:'O intestino abriga trilhões de microrganismos que ajudam na digestão e na defesa do corpo.'},

 /* ===== SISTEMA MUSCULAR ===== */
 {id:'musculos',nome:'Músculos',cor:'#f87171',sis:'Sistema muscular',layer:'mus',lado:'r',pos:[.69,.85,.13],foco:[.55,.55,0],dist:3.6,
  s1:['≈ 600','músculos no corpo'],s2:['≈ 40%','do peso corporal'],
  fn:'Contraem-se para produzir movimento, sustentar a postura e gerar calor, trabalhando junto com ossos e tendões.',
  est:['Peitoral','Bíceps e tríceps','Quadríceps','Glúteo máximo'],
  curi:'O glúteo máximo é o maior músculo do corpo humano.'},
 {id:'biceps',nome:'Bíceps e Tríceps',cor:'#ff6b6b',sis:'Sistema muscular',layer:'mus',lado:'r',pos:[.78,.65,.15],foco:[.75,.6,0],dist:2.6,
  s1:['2','músculos antagonistas'],s2:['Flexão','e extensão do braço'],
  fn:'Trabalham em par no braço: o bíceps flexiona o cotovelo e o tríceps estende. Quando um contrai, o outro relaxa.',
  est:['Bíceps braquial','Tríceps braquial','Tendão','Articulação do cotovelo'],
  curi:'O bíceps tem duas origens no ombro — por isso o nome bi, de dois.'},
 {id:'peitoral',nome:'Peitoral',cor:'#ff7b6b',sis:'Sistema muscular',layer:'mus',lado:'r',pos:[.32,1.05,.22],foco:[.2,1.0,.1],dist:2.4,
  s1:['2','lado direito e esquerdo'],s2:['Empurrar','e abraçar'],
  fn:'Movimenta o braço para frente, para dentro e para baixo. É essencial para empurrar, abraçar e fazer flexão.',
  est:['Peitoral maior','Peitoral menor','Esternon','Clavícula'],
  curi:'É um dos músculos que mais cresce com treino de força, por ser superficial e grande.'},
 {id:'quadriceps',nome:'Quadríceps',cor:'#ff5252',sis:'Sistema muscular',layer:'mus',lado:'r',pos:[.28,-1.1,.2],foco:[.24,-1.0,0],dist:2.6,
  s1:['4','músculos juntos'],s2:['Estender','o joelho'],
  fn:'Grupo de 4 músculos na frente da coxa que estende o joelho e sustenta o corpo ao andar, correr, subir escadas e agachar.',
  est:['Reto femoral','Vasto lateral','Vasto medial','Vasto intermédio'],
  curi:'É um dos grupos musculares mais fortes do corpo, responsável por nos manter em pé.'},
 {id:'gluteo',nome:'Glúteo Máximo',cor:'#e23d45',sis:'Sistema muscular',layer:'mus',lado:'r',pos:[.22,-.35,-.18],foco:[.2,-.3,-.1],dist:2.6,
  s1:['Maior','músculo do corpo'],s2:['Extensão','do quadril'],
  fn:'Estende o quadril, ajuda a subir escadas, levantar da cadeira e manter a postura ereta. É fundamental para andar.',
  est:['Glúteo máximo','Glúteo médio','Glúteo mínimo','Quadril'],
  curi:'O glúteo máximo é o maior músculo do corpo humano e só é tão desenvolvido em humanos por causa da postura ereta.'},
 {id:'diafragma',nome:'Diafragma',cor:'#ff8a80',sis:'Sistema muscular',layer:'mus',lado:'l',pos:[-.18,.68,.22],foco:[0,.65,.05],dist:2.4,
  s1:['Principal','músculo da respiração'],s2:['12 a 20','movimentos por minuto'],
  fn:'Músculo em forma de cúpula abaixo dos pulmões. Ao contrair, desce e puxa o ar para dentro; ao relaxar, empurra o ar para fora.',
  est:['Diafragma','Costelas','Esternon','Coluna lombar'],
  curi:'O soluço é um espasmo involuntário do diafragma.'},

 /* ===== SISTEMA ESQUELÉTICO ===== */
 {id:'esqueleto',nome:'Esqueleto',cor:'#cbd5e1',sis:'Sistema esquelético',layer:'ske',lado:'l',pos:[-.25,-.8,.16],foco:[0,.35,0],dist:4.2,
  s1:['206','ossos em adultos'],s2:['≈ 270','ossos ao nascer'],
  fn:'Sustenta o corpo, protege órgãos vitais, permite o movimento junto aos músculos e produz células do sangue na medula óssea.',
  est:['Crânio','Coluna vertebral','Caixa torácica','Pelve'],
  curi:'O menor osso do corpo, o estribo, fica no ouvido e mede cerca de 3 mm.'},
 {id:'cranio',nome:'Crânio',cor:'#e2e8f0',sis:'Sistema esquelético',layer:'ske',lado:'l',pos:[-.28,1.82,.15],foco:[0,1.76,0],dist:2.4,
  s1:['22','ossos'],s2:['Protege','o cérebro'],
  fn:'Protege o cérebro, os olhos e os ouvidos, dá forma à cabeça e sustenta a mandíbula e os dentes.',
  est:['Calota craniana','Mandíbula','Maxila','Osso frontal'],
  curi:'O crânio de um bebê tem fontanelas, espaços moles entre os ossos, que permitem o crescimento do cérebro.'},
 {id:'coluna',nome:'Coluna Vertebral',cor:'#d7e6ff',sis:'Sistema esquelético',layer:'ske',lado:'r',pos:[.25,.6,-.18],foco:[0,.6,-.1],dist:3.0,
  s1:['33','vértebras'],s2:['Protege','a medula espinhal'],
  fn:'Sustenta o corpo, permite curvar e girar o tronco e protege a medula espinhal, que leva os comandos do cérebro.',
  est:['Cervical · 7 vértebras','Torácica · 12 vértebras','Lombar · 5 vértebras','Sacro e cóccix'],
  curi:'Os discos entre as vértebras funcionam como amortecedores e são 23 no total.'},
 {id:'costelas',nome:'Caixa Torácica',cor:'#cbd5e1',sis:'Sistema esquelético',layer:'ske',lado:'l',pos:[-.42,.95,.15],foco:[0,.95,.05],dist:2.8,
  s1:['12 pares','de costelas'],s2:['Protege','coração e pulmões'],
  fn:'Forma uma gaiola que protege o coração e os pulmões, ajuda na respiração e sustenta os músculos do tronco.',
  est:['12 pares de costelas','Esternon','Coluna torácica','Cartilagem costal'],
  curi:'As 2 últimas costelas de cada lado são chamadas flutuantes, porque não se ligam ao esternon.'},
 {id:'pelve',nome:'Pelve',cor:'#a8c0e0',sis:'Sistema esquelético',layer:'ske',lado:'r',pos:[.3,-.25,.15],foco:[0,-.25,0],dist:2.8,
  s1:['3','ossos de cada lado'],s2:['Sustenta','o tronco'],
  fn:'Liga o tronco às pernas, sustenta o peso do corpo, protege bexiga e órgãos reprodutores e permite andar.',
  est:['Ílio','Ísquio','Púbis','Sacro'],
  curi:'A pelve feminina é mais larga que a masculina, para permitir a gestação e o parto.'},
 {id:'femur',nome:'Fêmur',cor:'#f1f5f9',sis:'Sistema esquelético',layer:'ske',lado:'l',pos:[-.28,-1.2,.15],foco:[-.24,-1.2,0],dist:2.6,
  s1:['Maior','osso do corpo'],s2:['≈ 1/4','da altura da pessoa'],
  fn:'Osso da coxa que sustenta o peso do corpo, permite andar, correr e pular, e se articula com o quadril e o joelho.',
  est:['Cabeça do fêmur','Diáfise','Côndilos','Medula óssea'],
  curi:'O fêmur é tão resistente que suporta até 30 vezes o peso de uma pessoa.'},

 /* ===== SISTEMA CIRCULATÓRIO ===== */
 {id:'aorta',nome:'Aorta',cor:'#ff3b5c',sis:'Sistema circulatório',layer:'cir',lado:'r',pos:[.18,1.05,.22],foco:[.08,1.0,.05],dist:2.4,
  s1:['Maior','artéria do corpo'],s2:['≈ 2,5 cm','de diâmetro'],
  fn:'Maior artéria do corpo. Sai do coração e distribui sangue rico em oxigênio para todo o corpo.',
  est:['Aorta ascendente','Arco aórtico','Aorta descendente','Válvula aórtica'],
  curi:'A aorta é tão grossa quanto uma mangueira de jardim.'},
 {id:'arterias',nome:'Artérias',cor:'#ff5c7a',sis:'Sistema circulatório',layer:'cir',lado:'r',pos:[.65,1.15,.1],foco:[.4,1.1,0],dist:2.8,
  s1:['Leva sangue','do coração'],s2:['Parede grossa','e elástica'],
  fn:'Levam o sangue rico em oxigênio do coração para os órgãos. Têm parede grossa e elástica para aguentar a pressão.',
  est:['Artéria carótida','Artéria braquial','Artéria femoral','Arteríolas'],
  curi:'É nas artérias que sentimos o pulso, como no punho e no pescoço.'},
 {id:'veias',nome:'Veias',cor:'#3b82f6',sis:'Sistema circulatório',layer:'cir',lado:'l',pos:[-.65,1.15,.1],foco:[-.4,1.1,0],dist:2.8,
  s1:['Traz sangue','ao coração'],s2:['Válvulas','anti-refluxo'],
  fn:'Trazem o sangue pobre em oxigênio de volta ao coração. Têm válvulas que impedem o sangue de voltar para trás.',
  est:['Veia cava superior','Veia cava inferior','Veia jugular','Veia safena'],
  curi:'O sangue nas veias parece azulado por causa da forma como a luz atravessa a pele, mas ele é vermelho escuro.'},
 {id:'capilares',nome:'Capilares',cor:'#ff9eb5',sis:'Sistema circulatório',layer:'cir',lado:'l',pos:[-.45,.45,.18],foco:[0,.4,0],dist:3.0,
  s1:['Mais finos','que um fio de cabelo'],s2:['Trocas','com as células'],
  fn:'Vasos microscópicos que ligam artérias às veias. É aqui que o oxigênio sai do sangue para as células e o gás carbônico entra.',
  est:['Capilares sanguíneos','Células','Plasma','Tecido'],
  curi:'Se todos os capilares fossem colocados em fila, dariam várias voltas na Terra.'},
 {id:'sangue',nome:'Sangue',cor:'#dc2626',sis:'Sistema circulatório',layer:'cir',lado:'r',pos:[.45,.4,.2],foco:[0,.5,0],dist:3.0,
  s1:['≈ 5 L','em um adulto'],s2:['≈ 20 seg','para circular'],
  fn:'Transporta oxigênio, nutrientes, hormônios e defesas, regula a temperatura e recolhe os resíduos das células.',
  est:['Hemácias · levam oxigênio','Leucócitos · defesa','Plaquetas · coagulação','Plasma · 55% do sangue'],
  curi:'O sangue leva cerca de 20 segundos para dar uma volta completa pelo corpo.'}
];
const LN={org:'ÓRGÃOS INTERNOS',mus:'SISTEMA MUSCULAR',ske:'SISTEMA ESQUELÉTICO',cir:'SISTEMA CIRCULATÓRIO'};

/* ===== Cena ===== */
const $=s=>document.querySelector(s), V=(x,y,z)=>new THREE.Vector3(x,y,z);
const R=new THREE.WebGLRenderer({canvas:$('#gl'),antialias:true,alpha:true});
R.setPixelRatio(Math.min(devicePixelRatio,2));
const sc=new THREE.Scene(), cam=new THREE.PerspectiveCamera(38,1,.1,100);
const body=new THREE.Group(); sc.add(body);
sc.add(new THREE.AmbientLight(0x6f8fd0,.75));
[[0x4aa8ff,1.6,[3,3,5]],[0xff4fa0,.9,[-4,1,3]],[0x55e0ff,1.2,[0,2,-4]],[0xffffff,.5,[0,5,4]]].forEach(([c,i,p])=>{const l=new THREE.PointLight(c,i,30);l.position.set(...p);sc.add(l)});

const reg=[];
const ORGW={org:1,mus:.07,ske:.14,cir:.2};
function add(mesh,w,id,parent=body){
  mesh.material=mesh.material.clone(); mesh.material.transparent=true; mesh.material.depthWrite=false;
  reg.push({mat:mesh.material,base:mesh.material.opacity,w,id,mesh}); parent.add(mesh); return mesh;
}
function seg(a,b,r1,r2,n=14){
  a=V(...a);b=V(...b);const d=b.clone().sub(a);
  const g=new THREE.CylinderGeometry(r2,r1,d.length(),n,1);
  return {g,p:a.add(b).multiplyScalar(.5),q:new THREE.Quaternion().setFromUnitVectors(V(0,1,0),d.normalize())};
}
const put=(m,p,q,s)=>{m.position.copy(p);if(q)m.quaternion.copy(q);if(s)m.scale.set(...s);return m};

const SHW={org:1,mus:.12,ske:.3,cir:.55};
const fillM=new THREE.MeshBasicMaterial({color:0x1d6bff,transparent:true,opacity:.07,side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending});
const wireM=new THREE.MeshBasicMaterial({color:0x4cb8ff,transparent:true,opacity:.22,wireframe:true,depthWrite:false});
reg.push({mat:fillM,base:.07,w:SHW},{mat:wireM,base:.22,w:SHW});
const shell=(g,p,q,s)=>[fillM,wireM].forEach(m=>body.add(put(new THREE.Mesh(g,m),p,q,s)));
const sph=(r,w=24,h=18)=>new THREE.SphereGeometry(r,w,h);

shell(sph(.3,28,20),V(0,1.75,0),null,[1,1.2,.95]);
shell(new THREE.CylinderGeometry(.11,.14,.3,16,4),V(0,1.42,0));
shell(new THREE.CylinderGeometry(.5,.36,1.6,32,10),V(0,.6,0),null,[1,1,.55]);
shell(sph(.17),V(-.55,1.27,0));shell(sph(.17),V(.55,1.27,0));
shell(sph(.4,24,14),V(0,-.27,0),null,[1,.62,.62]);
const ARM=[[.6,1.25,0],[.78,.45,0],[.9,-.3,0]], LEG=[[.2,-.35,0],[.24,-1.2,.02],[.24,-2.0,0]];
[-1,1].forEach(sx=>{
  const M=p=>[p[0]*sx,p[1],p[2]];
  [[ARM[0],ARM[1],.1,.08],[ARM[1],ARM[2],.08,.055],[LEG[0],LEG[1],.17,.11],[LEG[1],LEG[2],.11,.06]].forEach(([a,b,r1,r2])=>{const s=seg(M(a),M(b),r1,r2,14);shell(s.g,s.p,s.q)});
  shell(sph(.07),V(sx*.92,-.4,0),null,[1,1.5,.6]);
  shell(sph(.09),V(sx*.24,-2.08,.08),null,[1,.6,1.8]);
});

function organ(id,geo,color,p,s,rot){
  const m=new THREE.Mesh(geo,new THREE.MeshPhongMaterial({color,emissive:new THREE.Color(color).multiplyScalar(.38),specular:0xffffff,shininess:90,opacity:.9}));
  put(m,V(...p),null,s); if(rot)m.rotation.set(...rot); return add(m,ORGW,id);
}
function wrinkle(g,a){const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=1+a*Math.sin(x*13)*Math.sin(y*11+1)*Math.sin(z*12+2);p.setXYZ(i,x*k,y*k,z*k)}g.computeVertexNormals();return g}
const tubeG=(pts,r,n=80)=>new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p=>V(...p))),n,r,8);

organ('cerebro',wrinkle(sph(1,48,32),.07),0xa78bfa,[0,1.8,.02],[.2,.17,.24]);
organ('cerebro',sph(1,20,14),0x8b6ff0,[0,1.68,-.1],[.11,.07,.09]);
organ('pulmoes',sph(1,40,28),0x38bdf8,[-.21,.97,.02],[.17,.37,.2],[0,0,.08]);
organ('pulmoes',sph(1,40,28),0x38bdf8,[.21,.97,.02],[.17,.37,.2],[0,0,-.08]);
organ('pulmoes',tubeG([[0,1.38,.02],[0,1.1,.02]],.028,8),0xbfe9ff,[0,0,0],null);
organ('pulmoes',tubeG([[0,1.1,.02],[-.1,.98,.02],[-.16,.85,.02]],.02,14),0xbfe9ff,[0,0,0],null);
organ('pulmoes',tubeG([[0,1.1,.02],[.1,.98,.02],[.16,.85,.02]],.02,14),0xbfe9ff,[0,0,0],null);
const heart=organ('coracao',sph(1,32,24),0xf43f8e,[.08,.82,.1],[.12,.15,.11],[0,0,-.4]);
organ('coracao',tubeG([[.05,.92,.1],[.02,1.1,.08],[-.07,1.14,.02],[-.05,.9,-.05]],.032,24),0xff6aa8,[0,0,0],null);
organ('figado',sph(1,32,22),0xf08a3d,[-.19,.52,.07],[.27,.12,.15],[0,0,.18]);
organ('estomago',sph(1,32,22),0xfbbf24,[.16,.5,.08],[.13,.17,.1],[0,0,-.7]);
[-1,1].forEach(s=>organ('rins',sph(1,24,18),0xe5487a,[s*.2,.33,-.1],[.06,.1,.05],[0,0,s*.25]));
const si=[];for(let r=0;r<7;r++){const y=.22-r*.062,d=r%2?1:-1;si.push([-.2*d,y,.08+.02*(r%3)],[.2*d,y,.08-.02*(r%2)])}
organ('intestinos',tubeG(si,.028,260),0xfb7a4a,[0,0,0],null);
organ('intestinos',tubeG([[-.24,-.18,.06],[-.27,0,.06],[-.27,.24,.06],[-.15,.29,.06],[0,.26,.06],[.15,.29,.06],[.27,.24,.06],[.27,0,.06],[.25,-.2,.06],[.12,-.26,.06],[.02,-.22,.06]],.04,160),0xffa070,[0,0,0],null);

const MW={org:.05,mus:1,ske:0,cir:0};
function muscle(g,p,q,s){
  const a=new THREE.Mesh(g,new THREE.MeshPhongMaterial({color:0xe23d45,emissive:0x5a0c14,shininess:50,opacity:.72}));
  const b=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:0xff9a9a,wireframe:true,opacity:.28}));
  [a,b].forEach(m=>add(put(m,p,q,s),MW,'musculos'));
}
[-1,1].forEach(sx=>{
  const M=p=>[p[0]*sx,p[1],p[2]];
  [[ARM[0],ARM[1],.115,.09],[ARM[1],ARM[2],.09,.06],[LEG[0],LEG[1],.185,.125],[LEG[1],LEG[2],.12,.065]].forEach(([a,b,r1,r2])=>{
    const s=seg(M(a),M(b),r1,r2,10);muscle(s.g,s.p,s.q)});
  muscle(sph(.14,16,12),V(sx*.57,1.25,.02));
  muscle(sph(1,20,14),V(sx*.2,1.0,.2),null,[.25,.19,.1]);
  muscle(sph(1,16,12),V(sx*.17,.35,.14),null,[.15,.4,.09]);
  muscle(sph(1,16,12),V(sx*.2,-.3,-.18),null,[.2,.17,.12]);
});

const SW={org:.16,mus:.08,ske:1,cir:.1};
const boneM=()=>new THREE.MeshPhongMaterial({color:0xdcecff,emissive:0x1b3a5c,shininess:60,opacity:.95});
const bone=(g,p,q,s)=>add(put(new THREE.Mesh(g,boneM()),p,q,s),SW,'esqueleto');
bone(sph(.24,24,18),V(0,1.76,0),null,[1,1.1,1.05]); bone(sph(.14,16,12),V(0,1.52,.1),null,[1,.55,.9]);
for(let i=0;i<24;i++){const t=i/23;bone(new THREE.CylinderGeometry(.04,.048,.04,8),V(0,1.42-t*1.65,-.14+.045*Math.sin(t*5.5)));}
for(let i=0;i<10;i++){
  const y=1.22-i*.09,rx=.3+.14*Math.sin(i/9*Math.PI*.9),pts=[];
  [-1,1].forEach(sd=>{const ps=[];for(let k=0;k<=12;k++){const a=k/12*Math.PI*.9;ps.push([sd*rx*Math.sin(a),y-.05*k/12+(i>6?0:0),-.15+.34*(1-Math.cos(a))/2])}
    bone(tubeG(ps,.011,20),V(0,0,0))});
}
bone(new THREE.BoxGeometry(.07,.6,.03),V(0,.95,.2));
[-1,1].forEach(sx=>{
  const M=p=>[p[0]*sx,p[1],p[2]];
  let s=seg([sx*.04,1.33,.1],[sx*.55,1.3,.05],.018,.018,6);bone(s.g,s.p,s.q);
  [[ARM[0],ARM[1],.03,.025],[ARM[1],ARM[2],.025,.02],[LEG[0],LEG[1],.05,.035],[LEG[1],LEG[2],.035,.025]].forEach(([a,b,r1,r2])=>{s=seg(M(a),M(b),r1,r2,8);bone(s.g,s.p,s.q)});
  [ARM[0],ARM[1],LEG[0],LEG[1]].forEach(p=>bone(sph(.05,10,8),V(...M(p))));
});
bone(new THREE.TorusGeometry(.3,.05,8,28),V(0,-.2,0),new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI/2-.35,0,0)),[1,.8,1]);

const CW={org:.1,mus:.04,ske:.07,cir:1};
const vessel=(pts,r,c)=>add(new THREE.Mesh(tubeG(pts,r,70),new THREE.MeshPhongMaterial({color:c,emissive:c,emissiveIntensity:.5,opacity:.95})),CW,'circ');
const ART=[
 [[.06,.9,.1],[0,1.15,.06],[-.06,1.1,0],[-.03,.8,-.08],[0,.3,-.1],[0,-.15,-.08]],
 [[0,-.15,-.08],[.12,-.4,-.03],[.22,-1.2,0],[.24,-2.0,0]],[[0,-.15,-.08],[-.12,-.4,-.03],[-.22,-1.2,0],[-.24,-2.0,0]],
 [[0,1.15,.06],[.06,1.45,.04],[.1,1.72,0]],[[0,1.15,.06],[-.06,1.45,.04],[-.1,1.72,0]],
 [[0,1.15,.06],[.35,1.28,.03],[.6,1.2,0],[.78,.45,0],[.9,-.3,0]],[[0,1.15,.06],[-.35,1.28,.03],[-.6,1.2,0],[-.78,.45,0],[-.9,-.3,0]]];
ART.forEach(p=>{vessel(p,.014,0xff3b5c);vessel(p.map(v=>[v[0]-.035,v[1],v[2]-.03]),.012,0x3b82f6)});
const cirM=reg.filter(e=>e.id==='circ');

const ringM=(a,b,o,arc=Math.PI*2)=>{const m=new THREE.Mesh(new THREE.RingGeometry(a,b,96,1,0,arc),new THREE.MeshBasicMaterial({color:0x4cc3ff,transparent:true,opacity:o,side:THREE.DoubleSide,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.y=-2.22;sc.add(m);return m};
ringM(1.6,1.62,.5);ringM(1.1,1.11,.3);ringM(0,1.6,.05);const spin=ringM(1.9,1.95,.6,Math.PI*.55),spin2=ringM(1.9,1.93,.3,Math.PI*.3);
const dust=new THREE.Points((()=>{const g=new THREE.BufferGeometry(),a=[];for(let i=0;i<350;i++)a.push((Math.random()-.5)*9,(Math.random()-.5)*6,(Math.random()-.5)*6);g.setAttribute('position',new THREE.Float32BufferAttribute(a,3));return g})(),new THREE.PointsMaterial({color:0x5cc8ff,size:.025,transparent:true,opacity:.45,depthWrite:false}));
sc.add(dust);

/* ===== Interface - ORGANIZADA POR CAMADA ===== */
let L='org',cur=null,mx=0,my=0;
const st=$('#st'),det=$('#det'),hsEl=$('#hs'),chipsEl=$('#chips'),chipsTitle=$('#chips-title');
const H=ORG.map(o=>{
  const e=document.createElement('button');e.className='hs '+o.lado;e.style.setProperty('--c',o.cor);
  e.innerHTML='<i></i><span>'+o.nome+'</span>';e.onclick=()=>focus(o.id);hsEl.appendChild(e);return{o,e,v:V(...o.pos)};
});

function renderChips(){
  chipsEl.innerHTML='';
  chipsTitle.textContent=LN[L];
  ORG.filter(o=>o.layer===L).forEach(o=>{
    const b=document.createElement('button');b.style.setProperty('--c',o.cor);b.dataset.id=o.id;b.innerHTML='<i></i>'+o.nome;b.onclick=()=>focus(o.id);chipsEl.appendChild(b);
  });
}

function setLayer(l){
  L=l;
  document.querySelectorAll('.layers button').forEach(b=>b.classList.toggle('on',b.dataset.l===l));
  // Se estava vendo um detalhe de outra camada, fecha para não misturar
  if(cur && cur.layer!==L){ reset(false); }
  renderChips();
  upd();
}
function upd(){
  st.textContent=(cur?cur.nome.toUpperCase():'CORPO INTEIRO')+' · '+LN[L];
  // Pontos luminosos: só da camada ativa
  H.forEach(h=>{ h.e.style.display = (h.o.layer===L) ? 'block' : 'none'; });
  // Marca chip ativo
  document.querySelectorAll('.chips button').forEach(b=>b.classList.toggle('on',cur && b.dataset.id===cur.id));
}
document.querySelectorAll('.layers button').forEach(b=>b.onclick=()=>setLayer(b.dataset.l));

function focus(id){
  const o=ORG.find(x=>x.id===id);cur=o;
  // Garante que a camada do elemento clicado fique ativa
  if(o.layer!==L){ setLayer(o.layer); }
  det.hidden=false;det.classList.remove('in');void det.offsetWidth;det.classList.add('in');
  det.innerHTML=`<small>${o.sis.toUpperCase()}</small><h2>${o.nome}</h2>
  <div class="stats"><div><b style="color:${o.cor}">${o.s1[0]}</b><span>${o.s1[1]}</span></div><div><b>${o.s2[0]}</b><span>${o.s2[1]}</span></div></div>
  <h6>FUNÇÃO PRINCIPAL</h6><p>${o.fn}</p><h6>ESTRUTURAS EM DESTAQUE</h6>
  <div class="tags">${o.est.map(t=>`<em>${t}</em>`).join('')}</div>
  <div class="fact"><h6>VOCÊ SABIA?</h6><p>${o.curi}</p></div>`;
  document.body.classList.add('zoom');$('#back').hidden=false;
  H.forEach(h=>{h.e.classList.toggle('sel',h.o===o);h.e.classList.toggle('dim',h.o!==o)});
  upd();
}
function reset(voltarParaOrg=true){
  cur=null;det.hidden=true;document.body.classList.remove('zoom');$('#back').hidden=true;
  H.forEach(h=>h.e.classList.remove('sel','dim'));
  if(voltarParaOrg && L!=='org'){ setLayer('org'); return; }
  upd();
}
$('#back').onclick=()=>reset(true);
addEventListener('keydown',e=>{if(e.key==='Escape')reset(true)});
addEventListener('pointermove',e=>{mx=(e.clientX/innerWidth-.5)*2;my=(e.clientY/innerHeight-.5)*2});
let W,Hh;function resize(){W=innerWidth;Hh=innerHeight;R.setSize(W,Hh);cam.aspect=W/Hh;cam.updateProjectionMatrix()}
addEventListener('resize',resize);resize();

/* ===== Loop ===== */
const look=V(0,0,0),pos=V(0,.6,14),lookG=V(),posG=V(),clock=new THREE.Clock();
renderChips();
setLayer('org');
(function loop(){
  requestAnimationFrame(loop);
  const t=clock.getElapsedTime(),mob=W<860;
  let az,d;
  if(cur){
    az=.55+mx*.14;d=cur.dist*(mob?1.25:1);
    const sh=mob?0:d*.17,rx=Math.cos(az)*sh,rz=-Math.sin(az)*sh;
    lookG.set(cur.foco[0]+rx,cur.foco[1]-(mob?d*.12:0),cur.foco[2]+rz);
    posG.set(cur.foco[0]+Math.sin(az)*d+rx,cur.foco[1]+d*.07-my*.25-(mob?d*.12:0),cur.foco[2]+Math.cos(az)*d+rz);
  }else{
    az=Math.sin(t*.28)*.3+mx*.22;d=mob?10.5:7.8;
    lookG.set(0,mob?-.4:0,0);posG.set(Math.sin(az)*d,.45-my*.35,Math.cos(az)*d);
  }
  look.lerp(lookG,.055);pos.lerp(posG,.055);cam.position.copy(pos);cam.lookAt(look);
  body.position.y=Math.sin(t*.8)*.02;
  const k=Math.max(0,Math.sin(t*5.5))**3;heart.scale.set(.12*(1+.12*k),.15*(1+.12*k),.11*(1+.12*k));
  spin.rotation.z=t*.5;spin2.rotation.z=-t*.8;dust.rotation.y=t*.02;
  reg.forEach(e=>{
    let tg=e.base*e.w[L];
    if(cur&&e.id&&e.id!==cur.id&&e.w[L]>.5)tg*=.22;
    e.mat.opacity+=(tg-e.mat.opacity)*.08;
    if(e.mesh)e.mesh.visible=e.mat.opacity>.006;
    if(e.mat.emissive)e.mat.emissiveIntensity=(cur&&e.id===cur.id)?1.3+.5*Math.sin(t*4):(e.id==='circ'?.6+.4*Math.sin(t*5):1);
  });
  H.forEach(h=>{
    if(h.e.style.display==='none') return;
    const p=h.v.clone().project(cam);
    h.e.style.transform=`translate(${((p.x*.5+.5)*W).toFixed(1)}px,${((-p.y*.5+.5)*Hh).toFixed(1)}px)`;
  });
  R.render(sc,cam);
})();