// 새 동물 20종 (2): 꽃게 · 해파리 · 앵무새 · 플라밍고 · 꼬마 박쥐 · 나무늘보 · 늑대 · 북극곰 · 미어캣 · 아기 염소
const OL='#2A1E1A';
const sky=(d,c,h=26)=>d.grad(0,0,64,h,c);
const stars=(d,n,h)=>{for(let i=0;i<n;i++) d.px(d.ri(0,63),d.ri(0,h),i%3?'#9AA8D8':'#FFF8C8')};
const tree=(d,x,y,r,c1,c2,t='#7A5030')=>{d.rect(x-1,y,2,6,t); d.circ(x,y-r+1,r,c1); d.circ(x-r*0.4,y-r*0.6,r*0.5,c2)};
const pine=(d,x,y,h,c,sn)=>{for(let j=0;j<h;j++){const w=Math.floor(j/2); d.hline(x-w,x+w,y+j,c); if(sn&&j%3==0) d.px(x-w,y+j,sn)} d.rect(x-1,y+h,2,2,'#6A4028')};
const sea=(d,y,c1,c2)=>{d.rect(0,y,64,40-y,c1); for(let yy=y+1;yy<40;yy+=3) for(let x=(yy*7)%11;x<64;x+=11) d.hline(x,x+3,yy,c2)};
const ground=(d,y,c,c2)=>{d.rect(0,y,64,40-y,c); if(c2) for(let x=0;x<64;x+=4) d.px(x,y+((x/4)%2),c2)};

export default {
  // ───── 꽃게 ─────
  'crab:s0': d=>{ d.poly([[4,24],[16,6],[28,24]],'#F8E8D8'); for(let i=-4;i<=4;i++) d.line(16,8,16+i*3,24,'#E8C8B0'); d.ell(16,24,12,3,'#F8E8D8'); d.poly([[20,22],[30,26],[24,28]],'#F0D0C0'); d.outline('#7A5A48')},
  'crab:s1': d=>{ d.poly([[6,28],[10,16],[22,16],[26,28]],'#F0D898'); for(let y=17;y<28;y+=2) d.hline(9,23,y,'#E0C080'); d.vline(16,4,16,'#8A6A40'); d.poly([[17,4],[26,7],[17,10]],'#E83838'); d.outline('#6A5020')},
  'crab:s2': d=>{ for(const [x,y,r] of [[12,12,5],[22,10,4],[18,20,6],[8,22,3],[25,22,3]]){d.ring(x,y,r,'#88C8F0'); d.px(x-Math.round(r/2),y-Math.round(r/2),'#FFFFFF')} d.outline('#3A6A8A')},
  'crab:c0': d=>{ sky(d,['#88D0F8','#A8E0F8','#C8ECFA'],16); sea(d,16,'#3E9AD8','#78C0F0'); d.rect(0,24,64,16,'#F0DCA8'); for(let x=0;x<64;x+=5) d.px(x,24,'#FFFFFF'); for(let i=0;i<10;i++) d.px(30+i*3,30+(i%3),'#C8B080'); d.rect(0,28,24,12,'#E8D098')},
  'crab:c1': d=>{ sky(d,['#88D0F8','#A8E0F8','#C8ECFA'],16); sea(d,16,'#3E9AD8','#78C0F0'); d.rect(0,24,64,16,'#F0DCA8'); d.rect(36,18,20,10,'#E8C888'); for(const x of [36,42,48,54]) d.rect(x,15,3,3,'#E8C888'); d.rect(44,22,4,6,'#C8A060'); d.vline(46,8,15,'#8A6A40'); d.rect(47,8,5,3,'#E83838'); d.rect(0,28,24,12,'#E8D098')},
  'crab:c2': d=>{ sky(d,['#0E1430','#141A40','#1E2858'],22); stars(d,22,18); d.circ(48,8,5,'#FFF4C8'); d.rect(0,22,64,18,'#5A5878'); for(let i=0;i<10;i++) d.px(d.ri(24,63),d.ri(24,38),'#8888A8'); d.rect(46,24,4,1,'#FFF4C8'); d.rect(0,28,24,12,'#4A4868')},
  // ───── 해파리 ─────
  'jellyfish:s0': d=>{ d.circ(16,16,10,'#C8A0F0'); d.circ(16,16,7,'#E8D0FF'); d.circ(13,13,2.5,'#FFFFFF'); d.outline('#5A3A8A')},
  'jellyfish:s1': d=>{ d.rect(9,8,14,20,'#D8F0FA'); d.rect(11,4,10,4,'#C89060'); for(let x=10;x<22;x++) d.px(x,18+Math.round(2*Math.sin(x/2)),'#3E9AD8'); d.rect(10,20,12,8,'#5AA8E0'); d.outline('#3A6A8A')},
  'jellyfish:s2': d=>{ d.circ(16,17,9,'#F4F0F8'); d.circ(13,14,3,'#FFFFFF'); d.ell(19,20,3,2,'#E0D8E8'); d.outline('#8A80A0')},
  'jellyfish:c0': d=>{ d.grad(0,0,64,40,['#0A1030','#101848','#182060']); for(const [x,y] of [[30,10],[44,18],[56,8],[38,28],[52,30]]){d.ell(x,y,4,3,'#E8C8F8'); for(let i=-2;i<=2;i+=2) d.vline(x+i,y+2,y+6,'#B888D8')} for(let i=0;i<12;i++) d.px(d.ri(0,63),d.ri(0,39),'#C8A8F8'); d.rect(0,30,24,10,'#101848')},
  'jellyfish:c1': d=>{ d.grad(0,0,64,40,['#5AB0E8','#3E90D8','#2E70C0']); for(let i=0;i<7;i++){const x=8+i*9; d.poly([[x,0],[x+4,0],[x+1,30],[x-2,30]],'#78C8F0')} d.rect(0,34,64,6,'#E8D8A8'); d.rect(0,30,24,10,'#3E80C8')},
  'jellyfish:c2': d=>{ d.grad(0,0,64,40,['#3E9AD8','#2E80C8','#1E68B0']); for(const [x,y,c] of [[32,12,'#F8A040'],[42,20,'#F8D030'],[52,10,'#F878A8'],[56,26,'#68C8F0'],[36,28,'#A868D8']]){d.ell(x,y,3,2,c); d.poly([[x+3,y],[x+6,y-2],[x+6,y+2]],c); d.px(x-1,y,'#1A1A2A')} d.rect(0,34,64,6,'#E8D8A8'); d.rect(0,30,24,10,'#2E70B8')},
  // ───── 앵무새 ─────
  'parrot:s0': d=>{ const C=['#F05858','#F8A040','#F8E048','#68C858','#58A8F0','#9868D8']; for(let i=0;i<24;i++){d.line(16-Math.round(i*0.3),28-i,16+Math.round(4*Math.sin(i/6))-Math.round(i*0.3)+4,28-i,C[Math.floor(i/4)])} d.vline(15,4,30,'#E8E0D0'); d.outline(OL)},
  'parrot:s1': d=>{ d.poly([[10,26],[10,12],[16,6],[22,12],[22,26]],'#F0C040'); d.ell(16,26,6,2,'#F0C040'); d.ell(13,14,2,3,'#FFF0A0'); d.circ(16,28,2,'#6A4A10'); d.rect(15,2,2,4,'#8A6A40'); d.outline(OL)},
  'parrot:s2': d=>{ for(let i=0;i<14;i++){const x=6+(i%5)*5, y=8+Math.floor(i/5)*7; d.ell(x,y,2,3,'#5A4A3A'); d.ell(x,y,1,2,'#E8D8C0')} d.outline(OL)},
  'parrot:c0': d=>{ d.rect(0,0,64,40,'#2E6A38'); for(let i=0;i<16;i++) d.circ(d.ri(20,63),d.ri(0,22),d.ri(3,6),i%2?'#3A8A40':'#4AA048'); for(const [x,y,c] of [[32,10,'#F05858'],[46,14,'#58A8F0'],[56,8,'#F8E048']]){d.circ(x,y,2,c); d.px(x+2,y,'#F8C838')} d.rect(0,30,64,10,'#3A6A30'); d.rect(0,30,24,10,'#4A7A38')},
  'parrot:c1': d=>{ sky(d,['#88D0F8','#A8E0F8','#C8ECFA'],22); sea(d,22,'#3E8AC8','#78B0E0'); d.poly([[30,30],[60,30],[56,36],[34,36]],'#7A4A28'); d.vline(44,8,30,'#5A3A20'); d.poly([[45,8],[58,14],[45,24]],'#F4F0E8'); d.rect(42,6,6,3,'#2A2A2A'); d.rect(0,30,24,10,'#3E8AC8')},
  'parrot:c2': d=>{ d.rect(0,0,64,40,'#4A2A5A'); d.poly([[24,0],[44,0],[64,24],[64,0]],'#E85858'); d.poly([[24,0],[30,0],[64,30],[64,24]],'#FFFFFF'); d.ring(46,20,7,'#F8D030'); d.ring(46,20,6,'#F8A040'); d.rect(0,32,64,8,'#C8A078'); d.rect(0,30,24,10,'#B89068')},
  // ───── 플라밍고 ─────
  'flamingo:s0': d=>{ d.poly([[16,16],[4,8],[4,24]],'#F890B0'); d.poly([[16,16],[28,8],[28,24]],'#F890B0'); d.circ(16,16,3,'#E86890'); d.poly([[14,18],[10,30],[13,30],[16,20]],'#F890B0'); d.poly([[18,18],[22,30],[19,30],[16,20]],'#F890B0'); d.outline('#7A2A48')},
  'flamingo:s1': d=>{ for(let i=0;i<3;i++){const x=8+i*7, y=12+i*4; d.poly([[x,y],[x+8,y-3],[x+10,y+2],[x+3,y+5]],'#F88858'); for(let k=0;k<4;k++) d.px(x+2+k*2,y+k%2,'#FFC8A8')} d.outline('#7A3A20')},
  'flamingo:s2': d=>{ d.rect(6,4,20,24,'#C8D0D8'); d.rect(8,6,16,20,'#E8F4FA'); d.line(10,8,14,8,'#FFFFFF'); d.ell(16,16,4,5,'#F8B8C8'); d.outline('#5A6070')},
  'flamingo:c0': d=>{ sky(d,['#F89870','#F8A8A0','#F8C0B8'],18); d.circ(48,14,5,'#FCE8A0'); d.rect(0,18,64,22,'#F8B0C0'); for(let y=20;y<40;y+=3) d.hline(24,63,y,'#F8C8D0'); for(const x of [32,40,48,56]){d.vline(x,24,30,'#3A3A40'); d.ell(x,22,3,2,'#E86890'); d.vline(x+2,16,21,'#E86890'); d.px(x+3,16,'#3A3A40')} d.rect(0,28,24,12,'#E8A0B0')},
  'flamingo:c1': d=>{ sky(d,['#F8A090','#F8B8A8','#F8D0C0'],22); d.rect(0,22,64,18,'#E890A8'); for(let i=0;i<14;i++) d.px(d.ri(0,63),d.ri(0,20),'#FFF4C0'); for(const [x,y] of [[34,26],[44,24],[54,27]]){d.ell(x,y,3,2,'#F86890'); d.line(x+1,y-2,x+3,y-8,'#F86890'); d.px(x+3,y-9,'#F86890')} d.rect(0,28,24,12,'#D880A0')},
  'flamingo:c2': d=>{ d.rect(0,0,64,40,'#78C058'); for(let i=0;i<14;i++) d.circ(d.ri(24,63),d.ri(0,24),d.ri(2,4),i%2?'#F878A8':'#F8A8C8'); for(const x of [30,46,58]) d.rect(x,10,2,24,'#5A8A40'); d.rect(0,30,64,10,'#5AA040'); d.rect(0,30,24,10,'#68B048')},
  // ───── 꼬마 박쥐 ─────
  'bat:s0': d=>{ d.rect(10,10,12,14,'#3A3A48'); d.rect(12,6,8,4,'#3A3A48'); d.rect(14,4,4,2,'#3A3A48'); d.rect(12,12,8,10,'#F8D860'); d.circ(16,17,2,'#FFF4C0'); d.rect(9,24,14,2,'#3A3A48'); d.outline(OL)},
  'bat:s1': d=>{ d.circ(16,18,10,'#D83030'); d.ell(11,13,4,3,'#FF8080'); d.rect(15,4,2,5,'#7A4A28'); d.ell(20,6,4,2,'#4AA040'); d.outline(OL)},
  'bat:s2': d=>{ d.poly([[16,2],[24,12],[20,30],[12,30],[8,12]],'#A8D8F8'); d.poly([[16,2],[24,12],[16,14]],'#D8F0FF'); d.poly([[16,14],[20,30],[12,30]],'#78B8E8'); d.outline('#2A5A8A')},
  'bat:c0': d=>{ sky(d,['#0E1430','#141A40','#1E2858'],40); stars(d,26,30); d.circ(46,16,10,'#FFF4C8'); d.stamp(40,12,['k.....k','kk...kk','kkk.kkk','.kkkkk.','..k.k..'],{k:'#0A0E24'}); d.poly([[0,40],[0,30],[20,28],[24,40]],'#141A30'); d.rect(0,32,64,8,'#141A30')},
  'bat:c1': d=>{ d.rect(0,0,64,40,'#2A2438'); d.poly([[24,0],[64,0],[64,8],[54,14],[44,8],[34,14],[26,8]],'#1A1628'); for(const [x,y,c] of [[34,14,'#A8D8F8'],[44,8,'#E8A8F8'],[54,14,'#A8F8D8']]){d.poly([[x-2,y],[x+2,y],[x,y+5]],c)} d.rect(0,34,64,6,'#3A3448'); d.rect(0,30,24,10,'#2A2438')},
  'bat:c2': d=>{ sky(d,['#141A40','#1E2858','#2C3A70'],40); stars(d,20,24); d.circ(54,8,3,'#FFF4C8'); d.rect(34,10,12,24,'#4A4858'); for(const x of [34,38,42]) d.rect(x,7,3,3,'#4A4858'); d.rect(38,16,4,5,'#F8D860'); d.rect(46,20,14,14,'#3A3848'); d.rect(0,34,64,6,'#1A1E30'); d.rect(0,30,24,10,'#1A1E30')},
  // ───── 나무늘보 ─────
  'sloth:s0': d=>{ for(let i=0;i<5;i++) d.ell(10+i*3,10+i*4,5,2.5,i%2?'#68B048':'#4A9A38'); for(let i=0;i<5;i++) d.line(10+i*3,10+i*4,14+i*3,11+i*4,'#2E7A28'); d.outline('#1E4A18')},
  'sloth:s1': d=>{ d.hline(2,29,6,'#8A5A30'); d.hline(2,29,7,'#6A4020'); for(let x=4;x<29;x+=3) d.line(x,7,x+2,20,'#C8A070'); for(let x=4;x<28;x++) d.px(x,20+Math.round(3*Math.sin((x-4)/24*Math.PI)),'#C8A070'); d.outline(OL)},
  'sloth:s2': d=>{ d.ell(16,20,9,6,'#E8C8A0'); d.circ(16,12,6,'#C89060'); d.ring(16,12,3,'#8A5A30'); d.ring(16,12,1,'#8A5A30'); d.vline(9,14,18,'#5A4A3A'); d.vline(11,13,17,'#5A4A3A'); d.outline(OL)},
  'sloth:c0': d=>{ d.rect(0,0,64,40,'#4A8A48'); for(let i=0;i<14;i++) d.circ(d.ri(20,63),d.ri(0,18),d.ri(3,6),i%2?'#3A7A38':'#5A9A50'); d.rect(24,12,40,3,'#6A4A2A'); for(const x of [30,44,58]) d.rect(x,0,3,40,'#5A3A20'); d.rect(0,30,24,10,'#3A6A38')},
  'sloth:c1': d=>{ d.rect(0,0,64,40,'#4A6A58'); for(let i=0;i<10;i++) d.circ(d.ri(20,63),d.ri(0,16),d.ri(3,6),'#3A5A48'); for(let i=0;i<40;i++){const x=d.ri(0,63), y=d.ri(0,36); d.vline(x,y,y+2,'#A8C8E0')} d.rect(24,14,40,3,'#5A4030'); d.rect(0,32,64,8,'#3A5A40')},
  'sloth:c2': d=>{ sky(d,['#88D0F8','#A8E0F8','#C8ECFA'],26); d.rect(0,26,64,14,'#88C058'); d.rect(46,6,3,22,'#6A4A2A'); d.circ(47,6,9,'#4A9A40'); d.hline(32,46,16,'#6A4A2A'); for(let x=36;x<44;x++) d.px(x,18+Math.round(Math.sin((x-36)/8*Math.PI)*2),'#C8A070'); d.rect(0,30,24,10,'#98D068')},
  // ───── 늑대 ─────
  'wolf:s0': d=>{ d.circ(16,14,8,'#FFF4C8'); d.circ(19,11,6.5,null); for(let y=0;y<32;y++) for(let x=0;x<32;x++) if(d.get(x,y)==='#FFF4C8'&&(x-19)**2+(y-11)**2<=40) d.clear(x,y); d.line(16,22,16,28,'#C8A050'); d.circ(16,28,2,'#C8A050'); d.outline('#6A5A20')},
  'wolf:s1': d=>{ d.rect(6,13,20,6,'#E8DCC8'); for(const [x,y] of [[5,12],[5,19],[27,12],[27,19]]) d.circ(x,y,3.5,'#E8DCC8'); for(const x of [10,14,19,23]) d.vline(x,14,18,'#C8B8A0'); d.outline('#6A5A40')},
  'wolf:s2': d=>{ for(let k=0;k<6;k++){const a=k*Math.PI/3; d.line(16,16,Math.round(16+13*Math.cos(a)),Math.round(16+13*Math.sin(a)),'#C8E4FA'); for(const t of [.5,.8]){const bx=16+13*t*Math.cos(a), by=16+13*t*Math.sin(a); for(const s of [-1,1]) d.line(Math.round(bx),Math.round(by),Math.round(bx+4*Math.cos(a+s*.8)),Math.round(by+4*Math.sin(a+s*.8)),'#C8E4FA')}} d.circ(16,16,2,'#FFFFFF'); d.outline('#3A5A88')},
  'wolf:c0': d=>{ sky(d,['#B8C8E0','#C8D4E8','#D8E0F0'],22); for(let i=0;i<20;i++) d.px(d.ri(0,63),d.ri(0,30),'#FFFFFF'); for(const [x,h] of [[30,16],[40,20],[50,18],[60,14]]) pine(d,x,26-h,h,'#3A5A48','#FFFFFF'); d.rect(0,26,64,14,'#F4F8FF'); for(let i=0;i<7;i++) d.rect(28+i*5,32+(i%2),2,1,'#B8C8E0'); d.rect(0,30,24,10,'#EEF2FA')},
  'wolf:c1': d=>{ sky(d,['#0E1430','#141A40','#1E2858'],40); stars(d,26,24); d.circ(46,12,8,'#FFF4C8'); d.circ(48,10,2,'#E8DCA8'); d.poly([[0,40],[0,30],[30,22],[64,30],[64,40]],'#1A2238'); d.stamp(40,18,['..k......','.kk......','kkkkkk...','.kkkkkkk.','.k.k..k.k'],{k:'#0A0E1A'})},
  'wolf:c2': d=>{ sky(d,['#9AB0D0','#B0C4E0','#C8D8EC'],24); d.poly([[24,24],[38,4],[52,24]],'#7A88A8'); d.poly([[32,12],[38,4],[44,12]],'#FFFFFF'); d.poly([[44,24],[56,8],[64,18],[64,24]],'#6A7898'); d.poly([[52,13],[56,8],[60,13]],'#FFFFFF'); d.rect(0,24,64,16,'#E8EEF8'); for(let i=0;i<16;i++) d.px(d.ri(0,63),d.ri(0,24),'#FFFFFF'); d.rect(0,30,24,10,'#DCE4F0')},
  // ───── 북극곰 ─────
  'polarbear:s0': d=>{ d.poly([[16,2],[28,14],[22,30],[10,30],[4,14]],'#A8E0F8'); d.poly([[16,2],[28,14],[16,16]],'#E0F4FF'); d.poly([[4,14],[16,16],[10,30]],'#88C8F0'); d.px(14,8,'#FFFFFF'); d.px(13,9,'#FFFFFF'); d.outline('#2A5A8A')},
  'polarbear:s1': d=>{ d.ell(15,16,11,6,'#F08868'); d.poly([[24,16],[30,10],[30,22]],'#F08868'); d.rect(4,10,22,12,'#C8E8F8'); d.ell(15,16,11,6,'#F08868'); d.px(8,15,'#2A2A2A'); for(let x=10;x<22;x+=3) d.vline(x,13,19,'#D87050'); d.outline('#6A2A1A')},
  'polarbear:s2': d=>{ for(let y=4;y<29;y++) for(let x=12;x<20;x++) d.px(x+Math.round(3*Math.sin(y/4)),y,'#FFFFFF'); for(let y=4;y<29;y+=3) d.hline(12+Math.round(3*Math.sin(y/4)),19+Math.round(3*Math.sin(y/4)),y,'#E0E8F0'); d.outline('#8A98A8')},
  'polarbear:c0': d=>{ sky(d,['#88C8F0','#A8D8F4','#C8E8F8'],20); d.poly([[24,20],[36,8],[48,14],[60,6],[64,10],[64,40],[24,40]],'#E8F4FF'); d.poly([[36,8],[48,14],[46,18],[38,16]],'#C8E0F4'); d.line(30,16,62,36,'#FFFFFF'); d.rect(0,28,24,12,'#F4FAFF')},
  'polarbear:c1': d=>{ sky(d,['#0E1430','#141A40','#1E2858'],30); stars(d,24,26); for(let x=0;x<64;x++){const y0=4+Math.round(4*Math.sin(x/7)+2*Math.sin(x/3)); for(let j=0;j<10;j++) if((x+j)%3||j<5) d.px(x,y0+j,j<3?'#A8F8C8':j<6?'#58D890':'#2E9A70')} d.rect(0,30,64,10,'#C4D0F0'); d.rect(0,30,24,10,'#B8C8E8')},
  'polarbear:c2': d=>{ sky(d,['#88C8F0','#A8D8F4','#C8E8F8'],16); sea(d,16,'#2E6AB0','#5A90D0'); for(const [x,y,w] of [[30,22,10],[46,26,12],[56,20,8],[36,32,9]]){d.rect(x,y,w,3,'#F4FAFF'); d.hline(x,x+w-1,y+3,'#B8D0E8')} d.rect(0,30,24,10,'#E8F4FF')},
  // ───── 미어캣 ─────
  'meerkat:s0': d=>{ d.rect(6,12,20,8,'#C8A060'); d.rect(22,10,6,12,'#8A6A40'); d.circ(5,16,3,'#8A6A40'); d.circ(5,16,2,'#A8D0F8'); d.hline(6,25,12,'#E8C080'); d.outline(OL)},
  'meerkat:s1': d=>{ d.ell(16,18,12,8,'#C8A878'); d.ell(13,15,6,3,'#E0C898'); for(const [x,y] of [[20,22],[10,21]]) d.px(x,y,'#A88858'); d.outline('#5A4020')},
  'meerkat:s2': d=>{ d.ell(16,18,8,7,'#E83838'); for(const [x,y] of [[13,15],[19,16],[15,21],[20,21]]) d.circ(x,y,1.3,'#2A2A2A'); d.vline(16,11,25,'#2A2A2A'); d.ell(16,10,4,3,'#2A2A2A'); d.px(14,9,'#FFFFFF'); d.px(18,9,'#FFFFFF'); d.line(13,8,10,4,'#2A2A2A'); d.line(19,8,22,4,'#2A2A2A'); d.outline(OL)},
  'meerkat:c0': d=>{ sky(d,['#F8C080','#F8D098','#F8E0B0'],22); d.circ(46,22,7,'#FCE8A0'); d.poly([[0,24],[24,20],[44,24],[64,20],[64,40],[0,40]],'#E0A860'); d.poly([[44,24],[64,20],[64,26]],'#C88848'); d.rect(0,30,24,10,'#D8A058')},
  'meerkat:c1': d=>{ d.rect(0,0,64,40,'#6A4A30'); d.ell(44,24,22,14,'#8A6040'); d.ell(44,26,18,10,'#A87850'); for(const [x,y] of [[36,28],[44,30],[52,28]]){d.ell(x,y,3,2,'#D8B080'); d.px(x-1,y-1,'#3A2A1A')} d.rect(0,30,24,10,'#7A5838')},
  'meerkat:c2': d=>{ sky(d,['#E86848','#F08858','#F8A870'],20); d.circ(44,20,6,'#F8D080'); d.rect(0,20,64,20,'#C85A38'); for(let i=0;i<14;i++) d.px(d.ri(24,63),d.ri(22,38),'#D87050'); d.rect(0,28,24,12,'#B85030')},
  // ───── 아기 염소 ─────
  'goat:s0': d=>{ d.circ(16,18,9,'#C8C8D0'); d.ell(16,15,9,3,'#C8C8D0'); d.ell(12,14,2.5,1.5,'#F0F0F8'); d.hline(9,23,18,'#A0A0B0'); d.circ(16,25,2,'#5A5A68'); d.rect(12,5,8,5,'#8A5A30'); d.outline(OL)},
  'goat:s1': d=>{ d.poly([[4,8],[28,6],[27,26],[5,28]],'#FFFFFF'); for(let y=10;y<24;y+=3) d.hline(7,25,y,'#C8D0D8'); d.poly([[20,26],[28,18],[27,26]],null); for(let y=18;y<28;y++) for(let x=20;x<29;x++) if(x+y>45) d.clear(x,y); for(const [x,y] of [[22,24],[25,21],[24,25]]) d.px(x,y,'#C8D0D8'); d.outline('#6A6A78')},
  'goat:s2': d=>{ d.poly([[4,22],[16,8],[28,22]],'#F8F0D8'); d.poly([[4,22],[28,22],[26,26],[6,26]],'#E8D8B8'); for(const [x,y,r] of [[12,18,1.5],[18,15,1.2],[21,20,1.6]]) d.circ(x,y,r,'#E0D0A8'); d.outline('#7A6A40')},
  'goat:c0': d=>{ sky(d,['#88C8F0','#A8D8F4','#C8E8F8'],22); d.poly([[24,40],[30,20],[38,12],[46,18],[52,8],[60,16],[64,24],[64,40]],'#9A9088'); d.poly([[38,12],[46,18],[42,22],[36,18]],'#B8B0A8'); d.poly([[52,8],[60,16],[56,18],[50,14]],'#B8B0A8'); d.rect(0,30,24,10,'#88B060')},
  'goat:c1': d=>{ sky(d,['#88C8F0','#A8D8F4','#C8E8F8'],22); d.poly([[24,22],[36,10],[48,22]],'#8A98B0'); d.poly([[32,14],[36,10],[40,14]],'#FFFFFF'); ground(d,22,'#88C058','#A8D878'); d.rect(46,14,14,10,'#C8A078'); d.poly([[44,14],[53,8],[62,14]],'#8A4A30'); d.rect(51,18,4,6,'#6A4028'); for(let x=24;x<44;x+=5) d.vline(x,24,28,'#FFFFFF'); d.hline(24,43,25,'#FFFFFF'); d.rect(0,30,24,10,'#98D068')},
  'goat:c2': d=>{ sky(d,['#F8B0A0','#F8C8B0','#FAE0C8'],24); d.circ(46,22,6,'#FCE8A0'); for(let a=0;a<6;a++){const r=Math.PI*(1+a/5); d.line(46+Math.round(8*Math.cos(r)),22+Math.round(8*Math.sin(r)),46+Math.round(11*Math.cos(r)),22+Math.round(11*Math.sin(r)),'#FCE8A0')} d.poly([[0,26],[30,22],[64,26],[64,40],[0,40]],'#88A858'); d.rect(0,30,24,10,'#98B868')},
};
