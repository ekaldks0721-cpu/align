// 새 동물 20종 (1): 사자 · 코끼리 · 기린 · 원숭이 · 젖소 · 조랑말 · 생쥐 · 거북이 · 아기 고래 · 꼬마 문어
const OL='#2A1E1A';
const sky=(d,c,h=26)=>d.grad(0,0,64,h,c);
const stars=(d,n,h)=>{for(let i=0;i<n;i++) d.px(d.ri(0,63),d.ri(0,h),i%3?'#9AA8D8':'#FFF8C8')};
const tree=(d,x,y,r,c1,c2,t='#7A5030')=>{d.rect(x-1,y,2,6,t); d.circ(x,y-r+1,r,c1); d.circ(x-r*0.4,y-r*0.6,r*0.5,c2)};
const sea=(d,y,c1,c2)=>{d.rect(0,y,64,40-y,c1); for(let yy=y+1;yy<40;yy+=3) for(let x=(yy*7)%11;x<64;x+=11) d.hline(x,x+3,yy,c2)};
const ground=(d,y,c,c2)=>{d.rect(0,y,64,40-y,c); if(c2) for(let x=0;x<64;x+=4) d.px(x,y+((x/4)%2),c2)};
const sparkle=(d,x,y,c='#FFE890')=>d.stamp(x-1,y-1,['.w.','wWw','.w.'],{w:c,W:'#FFFFFF'});

export default {
  // ───── 사자 ─────
  'lion:s0': d=>{ for(let i=0;i<7;i++){const x=4+i*4; d.poly([[x,20],[x+2,8+(i%2)*3],[x+4,20]],i%2?'#78B048':'#5A9A38')} d.rect(4,18,26,6,'#5A9A38'); d.hline(4,29,19,'#88C058'); for(const x of [8,16,24]) d.circ(x,21,1.5,'#F8D030'); d.outline('#2A4A18')},
  'lion:s1': d=>{ const B='#F4ECD8',B2='#D8CCB0'; d.rect(8,13,16,6,B); for(const [x,y] of [[6,12],[6,19],[26,12],[26,19]]) d.circ(x,y,3.5,B); d.hline(9,23,18,B2); for(const x of [12,15,19]) d.vline(x,13,15,'#B8A888'); d.outline('#6A5A40')},
  'lion:s2': d=>{ for(let i=0;i<5;i++) d.line(10+i,28,14+i*2,6+(i%2)*2,['#C8682A','#E8883A','#D8782A'][i%3]); d.circ(19,7,3,'#E8883A'); d.outline('#5A2A10')},
  'lion:c0': d=>{ sky(d,['#F88050','#F8A060','#F8C080'],24); d.circ(44,20,7,'#FCE090'); ground(d,24,'#C88848','#D8A058'); d.rect(46,10,3,14,'#5A3A20'); d.ell(47,8,11,4,'#4A6A30'); d.ell(40,9,5,2,'#5A7A38'); d.rect(0,28,24,12,'#B87838')},
  'lion:c1': d=>{ sky(d,['#88C8F0','#A8D8F4','#C8E8F8'],26); d.poly([[30,26],[36,10],[50,8],[58,14],[60,26]],'#A88868'); d.poly([[36,10],[50,8],[52,12],[38,14]],'#C8A888'); ground(d,26,'#D8B068','#C8A058'); d.rect(0,30,24,10,'#C8A058')},
  'lion:c2': d=>{ sky(d,['#9AD0F0','#B8E0F4','#D0ECF8'],22); ground(d,22,'#C8A868'); d.ell(44,30,16,5,'#5A9AD0'); d.ell(42,29,8,2,'#88C0E8'); for(const x of [52,58]){d.rect(x,22,4,4,'#FFFFFF'); for(let i=0;i<4;i+=2) d.vline(x+i,22,25,'#2A2A2A'); d.px(x+4,22,'#FFFFFF')} d.rect(0,30,24,10,'#C8A060')},
  // ───── 코끼리 ─────
  'elephant:s0': d=>{ d.ell(16,18,10,9,'#E0C090'); d.rect(9,6,14,6,'#C83838'); d.hline(9,22,6,'#E85858'); for(let i=0;i<9;i++){d.ell(9+i%3*6,14+Math.floor(i/3)*5,2.4,1.6,'#B88848'); d.px(9+i%3*6,14+Math.floor(i/3)*5,'#8A5A28')} d.outline(OL)},
  'elephant:s1': d=>{ d.poly([[4,14],[22,10],[22,22],[4,18]],'#F0C040'); d.ell(24,16,5,8,'#F0C040'); d.ell(24,16,3,6,'#C89020'); d.rect(2,14,4,4,'#C89020'); d.line(5,15,21,12,'#FFF0A0'); d.outline(OL)},
  'elephant:s2': d=>{ for(let y=4;y<29;y++) for(let x=12;x<20;x++) d.px(x+Math.round(3*Math.sin(y/4)),y,Math.floor(y/3)%2?'#3E78E8':'#F8D030'); for(let x=10;x<22;x+=2) d.vline(x+Math.round(3*Math.sin(28/4)),28,30,'#3E78E8'); d.outline(OL)},
  'elephant:c0': d=>{ sky(d,['#88D0F8','#A8E0F8','#C8ECFA'],18); d.poly([[0,18],[22,14],[44,18],[64,12],[64,22],[0,22]],'#5A9A58'); sea(d,22,'#5AA0D0','#88C8F0'); for(let i=0;i<8;i++) d.px(40+i*2,16-Math.round(Math.sin(i/2)*4),'#A8E0F8'); d.rect(0,28,24,12,'#7AA858')},
  'elephant:c1': d=>{ sky(d,['#F8D890','#F8E4B0','#FAEECC'],22); d.circ(52,8,4,'#FFF0A0'); ground(d,22,'#C8B060','#D8C070'); for(const [x,s] of [[34,1],[44,.8],[52,.6]]){d.ell(x,24-4*s,5*s,3.5*s,'#8A90A0'); d.rect(Math.round(x-4*s),Math.round(26-2*s),Math.max(1,Math.round(2*s)),Math.round(3*s),'#8A90A0'); d.rect(Math.round(x+2*s),Math.round(26-2*s),Math.max(1,Math.round(2*s)),Math.round(3*s),'#8A90A0')} d.rect(0,30,24,10,'#B8A050')},
  'elephant:c2': d=>{ sky(d,['#141A40','#1E2858','#2C3A70'],40); stars(d,24,20); d.circ(50,8,4,'#FFF4C8'); for(const [x,y,r] of [[30,26,8],[44,24,9],[58,27,7]]) tree(d,x,y,r,'#1E3A30','#2A4A3A','#1A2A20'); d.rect(0,30,64,10,'#1A2A28')},
  // ───── 기린 ─────
  'giraffe:s0': d=>{ for(let i=0;i<14;i++){const x=4+i*2, y=18+Math.round(Math.sin(i/2)*4); d.ell(x,y,2.5,2,i%2?'#4AA040':'#68C058')} d.vline(16,6,14,'#7A5030'); for(let i=0;i<6;i++) d.line(16,8+i,10+i*2,4+i%2,'#7A5030'); d.outline('#2A4A20')},
  'giraffe:s1': d=>{ for(let a=0;a<60;a++){const t=a/60*Math.PI*3; const x=16+11*Math.cos(t)*(1-a/90), y=6+a*0.38; d.circ(x,y,1.8,Math.floor(a/6)%2?'#F8D030':'#C83838')} d.outline(OL)},
  'giraffe:s2': d=>{ d.rect(4,12,20,8,'#5A5A68'); d.rect(4,12,20,2,'#7A7A88'); d.rect(22,10,6,12,'#3A3A48'); d.circ(5,16,3,'#3A3A48'); d.circ(5,16,2,'#A8D0F8'); d.outline(OL)},
  'giraffe:c0': d=>{ sky(d,['#88D0F8','#A8E0F8','#C8ECFA'],26); ground(d,26,'#D8B868','#C8A858'); d.rect(46,8,2,18,'#6A4A2A'); d.ell(47,8,12,3,'#4A7A38'); d.ell(52,6,6,2,'#5A8A48'); for(const [x,y] of [[40,4],[54,3]]) d.stamp(x,y,['bb.','.bb'],{b:'#3A3A48'}); d.rect(0,30,24,10,'#C8A858')},
  'giraffe:c1': d=>{ sky(d,['#78C0F0','#98D0F4','#B8E0F8'],40); for(const [x,y,w] of [[36,10,10],[50,16,12],[28,22,8]]){d.ell(x,y,w,3,'#FFFFFF'); d.ell(x-3,y-2,w/2,2,'#FFFFFF')} d.rect(0,32,64,8,'#88B058')},
  'giraffe:c2': d=>{ sky(d,['#F8C8A0','#F8D8B8','#FAE8D0'],40); d.circ(46,10,5,'#FCE8A0'); for(let y=18;y<30;y+=3) d.rect(0,y,64,2,'#FFF4EC'); d.rect(0,30,64,10,'#A8B878'); d.rect(48,18,3,14,'#6A4A2A'); d.ell(49,17,8,2,'#7A9A60')},
  // ───── 원숭이 ─────
  'monkey:s0': d=>{ d.poly([[10,28],[6,10],[10,6],[14,26]],'#F8D030'); d.poly([[14,28],[16,6],[20,6],[18,28]],'#F0C020'); d.poly([[18,28],[24,8],[28,10],[22,28]],'#F8D030'); d.rect(9,26,14,3,'#8A6A20'); for(const [x,y] of [[8,8],[18,4],[26,8]]) d.px(x,y,'#FFF4A0'); d.outline(OL)},
  'monkey:s1': d=>{ d.circ(16,17,11,'#8A5A30'); d.circ(16,17,9,'#9A6A3A'); for(const [x,y] of [[12,13],[20,13],[16,10]]) d.circ(x,y,1.5,'#5A3A18'); d.ell(12,22,3,2,'#B88850'); d.outline(OL)},
  'monkey:s2': d=>{ for(let y=2;y<30;y++) d.px(16+Math.round(4*Math.sin(y/3)),y,'#5A9A38'); for(let y=2;y<30;y++) d.px(17+Math.round(4*Math.sin(y/3)),y,'#3A7A28'); for(const y of [6,14,22]){d.ell(16+Math.round(4*Math.sin(y/3))+4,y,3,1.5,'#78C058')} d.outline('#1E4A18')},
  'monkey:c0': d=>{ d.rect(0,0,64,40,'#2E6A38'); for(let i=0;i<14;i++) d.circ(d.ri(20,63),d.ri(0,20),d.ri(3,6),i%2?'#3A8A40':'#4AA048'); for(const x of [30,44,58]) d.rect(x,0,3,40,'#5A3A20'); for(let x=24;x<64;x+=9) for(let y=0;y<24;y++) d.px(x+Math.round(2*Math.sin(y/3)),y,'#68B040'); d.rect(0,30,24,10,'#4A7A38')},
  'monkey:c1': d=>{ d.rect(0,0,64,40,'#D8E0E8'); sky(d,['#B8C8D8','#C8D4E0','#D8E0E8'],20); d.rect(0,22,64,18,'#E8EEF4'); for(let i=0;i<24;i++) d.px(d.ri(0,63),d.ri(0,30),'#FFFFFF'); d.poly([[24,20],[40,10],[56,20],[64,16],[64,22],[24,22]],'#F4F8FF'); d.ell(44,30,16,6,'#7AB8D8'); d.ell(44,29,12,4,'#98D0E8'); for(let i=0;i<4;i++) d.px(36+i*5,24-i%2,'#FFFFFF'); d.rect(0,30,24,10,'#E8EEF4')},
  'monkey:c2': d=>{ sky(d,['#88D0F8','#A8E0F8','#C8ECFA'],18); sea(d,18,'#3E9AD8','#78C0F0'); d.ell(46,28,14,5,'#F0D890'); d.rect(48,12,2,16,'#8A6A40'); for(let i=0;i<5;i++) d.line(49,12,42+i*3.5,8+Math.abs(i-2),'#4A9A40'); d.circ(48,13,1.5,'#7A5030'); d.rect(0,28,24,12,'#E8D088')},
  // ───── 젖소 ─────
  'cow:s0': d=>{ d.circ(16,19,8,'#F0C040'); d.ell(16,16,8,3,'#F0C040'); d.ell(13,15,2.5,1.5,'#FFF0A0'); d.hline(9,23,19,'#C89020'); d.circ(16,26,2,'#6A4A10'); d.rect(10,6,12,4,'#4A8AD8'); d.rect(15,9,2,3,'#4A8AD8'); d.outline(OL)},
  'cow:s1': d=>{ d.rect(10,8,12,20,'#FFFFFF'); d.rect(12,4,8,4,'#FFFFFF'); d.rect(11,3,10,2,'#3E78E8'); d.rect(10,14,12,8,'#3E78E8'); d.rect(12,16,8,4,'#FFFFFF'); d.circ(16,18,1.5,'#3E78E8'); d.vline(20,9,27,'#E0E8F0'); d.outline('#5A6A80')},
  'cow:s2': d=>{ for(const [x,y] of [[12,10],[20,10],[12,18],[20,18]]) d.circ(x,y,4,'#FFFFFF'); d.circ(16,14,2.5,'#F8E8A0'); d.vline(16,18,29,'#4A9A40'); d.ell(20,26,3,1.5,'#4A9A40'); d.outline('#6A7A60')},
  'cow:c0': d=>{ sky(d,['#88D0F8','#A8E0F8','#C8ECFA'],24); ground(d,24,'#78B858','#98D078'); d.rect(36,10,18,14,'#C83838'); d.poly([[34,10],[45,3],[56,10]],'#8A2A2A'); d.rect(42,16,6,8,'#F4E0C0'); d.line(42,16,47,23,'#C83838'); d.line(47,16,42,23,'#C83838'); for(let x=24;x<64;x+=6) d.vline(x,26,30,'#FFFFFF'); d.hline(24,63,27,'#FFFFFF'); d.rect(0,30,24,10,'#88C068')},
  'cow:c1': d=>{ sky(d,['#78C0F0','#98D0F4','#B8E0F8'],22); d.poly([[24,22],[38,4],[52,16],[64,6],[64,22]],'#8A98B0'); d.poly([[34,9],[38,4],[42,9]],'#FFFFFF'); d.poly([[60,9],[64,6],[64,11]],'#FFFFFF'); ground(d,22,'#88C058','#A8D878'); for(let i=0;i<8;i++) d.px(d.ri(24,63),d.ri(24,38),i%2?'#FFFFFF':'#F8D030'); d.rect(0,30,24,10,'#98D068')},
  'cow:c2': d=>{ sky(d,['#F89870','#F8B080','#F8C898'],24); d.circ(48,20,6,'#FCE8A0'); ground(d,24,'#B8A058','#C8B068'); for(let x=24;x<64;x+=3) d.vline(x,22,24,'#D8B868'); d.rect(0,28,24,12,'#A89048')},
  // ───── 조랑말 ─────
  'horse:s0': d=>{ for(let a=0;a<36;a++){const t=Math.PI*(0.1+a/36*1.0); const x=16+11*Math.cos(t), y=14+11*Math.sin(t); d.circ(x,y,2,'#C0C8D0')} for(const a of [0.15,0.3,0.5,0.7,0.85]) d.px(Math.round(16+11*Math.cos(Math.PI*a)),Math.round(14+11*Math.sin(Math.PI*a)),'#5A6068'); d.outline('#3A4048')},
  'horse:s1': d=>{ for(let i=0;i<5;i++){d.poly([[10+i*2,28],[12+i*3,8],[15+i*3,8],[14+i*2,28]],'#F08828'); d.px(13+i*3,8,'#58A840'); d.px(14+i*3,7,'#58A840')} d.rect(9,24,16,3,'#C8A060'); d.outline(OL)},
  'horse:s2': d=>{ d.poly([[16,16],[4,8],[4,24]],'#F05878'); d.poly([[16,16],[28,8],[28,24]],'#F05878'); d.circ(16,16,3,'#D83860'); d.poly([[14,18],[10,30],[13,30],[16,20]],'#F05878'); d.poly([[18,18],[22,30],[19,30],[16,20]],'#F05878'); d.outline('#6A1A30')},
  'horse:c0': d=>{ sky(d,['#88D0F8','#A8E0F8','#C8ECFA'],22); d.poly([[0,22],[20,16],[44,20],[64,14],[64,24],[0,24]],'#88B858'); ground(d,24,'#98C868','#B8D888'); for(let i=0;i<5;i++) d.line(26+i*7,10+i,32+i*7,10+i,'#FFFFFF'); d.rect(0,30,24,10,'#A8D078')},
  'horse:c1': d=>{ sky(d,['#F8D8E8','#FAE4EE','#FCEEF4'],40); d.poly([[30,10],[46,2],[62,10]],'#E85878'); d.rect(30,10,32,2,'#F8D030'); for(let x=32;x<62;x+=7){d.vline(x,12,30,'#F8D030')} for(const [x,y,c] of [[34,20,'#FFFFFF'],[42,24,'#A8D8F8'],[50,19,'#F8B8C8'],[58,23,'#FFFFFF']]){d.ell(x,y,3,2,c); d.px(x+2,y-2,c)} d.rect(30,30,32,3,'#C83860'); d.rect(0,33,64,7,'#C8B8A8')},
  'horse:c2': d=>{ sky(d,['#F89870','#F8B080','#F8C898'],18); d.circ(46,16,6,'#FCE8A0'); sea(d,18,'#5A88C8','#88B0E0'); d.rect(0,28,64,12,'#F0D8A8'); for(let i=0;i<6;i++) d.rect(30+i*5,32+(i%2),2,1,'#C8A878')},
  // ───── 생쥐 ─────
  'fieldmouse:s0': d=>{ d.poly([[3,24],[29,10],[29,24]],'#F8D040'); d.poly([[3,24],[29,10],[29,14],[8,24]],'#F8E070'); for(const [x,y,r] of [[18,20,2],[24,16,1.5],[12,22,1.2],[25,21,1.6]]) d.circ(x,y,r,'#D8A820'); d.outline('#7A5A10')},
  'fieldmouse:s1': d=>{ for(let i=0;i<16;i++){const x=6+(i%4)*6, y=8+Math.floor(i/4)*5; d.ell(x,y,2,1.3,'#5A4A3A'); d.px(x,y,'#E8D8C0')} d.outline(OL)},
  'fieldmouse:s2': d=>{ d.rect(10,8,12,16,'#E85858'); d.ell(16,8,6,2,'#C83838'); d.ell(16,24,6,2,'#C83838'); for(let y=10;y<23;y+=2) d.hline(10,21,y,'#F87878'); d.line(22,12,28,6,'#E85858'); d.outline(OL)},
  'fieldmouse:c0': d=>{ sky(d,['#88D0F8','#A8E0F8','#C8ECFA'],18); d.rect(0,18,64,22,'#E8C060'); for(let x=0;x<64;x+=3){d.vline(x,14+(x%5),18,'#D8A840'); d.px(x,13+(x%5),'#F8D878')} d.rect(0,28,24,12,'#D8B050')},
  'fieldmouse:c1': d=>{ d.rect(0,0,64,40,'#C8A078'); for(let y=0;y<40;y+=5) for(let x=(y/5)%2*6;x<64;x+=12) d.rect(x,y,11,4,'#B88A60'); d.rect(36,14,18,18,'#F4E0B8'); d.rect(40,22,10,10,'#8A5A30'); d.circ(45,22,5,'#8A5A30'); d.rect(38,16,6,4,'#A8D8F0'); d.px(48,27,'#F8D030'); d.rect(0,32,64,8,'#9A7050')},
  'fieldmouse:c2': d=>{ d.rect(0,0,64,40,'#FCE8EC'); d.rect(26,8,38,22,'#FFFFFF'); d.frame(26,8,38,22,'#C8B0B8'); for(const [x,c,c2] of [[30,'#F8B8C8','#E85878'],[42,'#F8E0A0','#C89040'],[53,'#E8C8F8','#9868C8']]){d.rect(x,20,9,8,c); d.rect(x,18,9,2,'#FFFFFF'); d.circ(x+4,16,1.5,c2)} d.rect(0,30,64,10,'#E8C8D0')},
  // ───── 거북이 ─────
  'turtle:s0': d=>{ d.ell(16,18,12,9,'#C8C0B8'); d.ell(13,14,5,3,'#E0D8D0'); d.ell(12,13,2,1,'#FFFFFF'); d.outline('#5A5048')},
  'turtle:s1': d=>{ d.circ(16,16,11,'#C89060'); d.circ(16,16,9,'#FFF8E8'); d.line(16,16,16,9,OL); d.line(16,16,20,18,OL); d.ell(16,28,6,2,'#5A9A48'); d.outline(OL)},
  'turtle:s2': d=>{ d.ell(16,16,12,10,'#68B848'); d.ell(16,16,8,7,'#88D068'); d.vline(16,7,26,'#4A9A30'); for(let i=-2;i<=2;i++) d.line(16,16,16+i*4,8,'#4A9A30'); d.outline('#2A5A20')},
  'turtle:c0': d=>{ sky(d,['#88D0F8','#A8E0F8','#C8ECFA'],16); sea(d,16,'#3E9AD8','#78C0F0'); d.rect(0,26,64,14,'#F0D8A0'); for(const [x,y] of [[36,32],[42,34],[48,31],[54,33]]) d.circ(x,y,1.5,'#FFFFFF'); d.rect(0,30,24,10,'#E8D090')},
  'turtle:c1': d=>{ d.grad(0,0,64,40,['#2E7AC8','#3E8AD8','#5AA0E0']); for(let i=0;i<5;i++) d.line(10+i*12,0,6+i*12,20,'#78B8E8'); for(const [x,c] of [[30,'#F878A8'],[40,'#F8A040'],[50,'#F8D030'],[58,'#A868D8']]){d.vline(x,26,36,c); for(let k=0;k<3;k++) d.line(x,30-k*2,x+3,26-k*2,c)} d.rect(0,36,64,4,'#E8D8A8'); d.rect(0,30,24,10,'#5A8AC8')},
  'turtle:c2': d=>{ sky(d,['#88D0F8','#A8E0F8','#C8ECFA'],26); ground(d,26,'#98C868','#B8D888'); for(let y=26;y<40;y+=2) d.rect(44+((y/2)%2)*2,y,2,2,y%4?'#2A2A2A':'#FFFFFF'); d.vline(44,10,26,'#8A6A40'); d.rect(45,10,10,6,'#E83838'); d.rect(0,30,24,10,'#A8D078')},
  // ───── 아기 고래 ─────
  'whale:s0': d=>{ d.rect(5,6,22,22,'#FFFFFF'); d.frame(5,6,22,22,'#B8C0D0'); for(let i=0;i<5;i++) d.hline(7,24,10+i*3,'#B8C0D0'); for(const [x,y] of [[10,9],[16,12],[21,15],[13,18],[19,21]]){d.rect(x,y,2,2,'#3A3A48'); d.vline(x+1,y-3,y,'#3A3A48')} d.outline('#5A6070')},
  'whale:s1': d=>{ d.rect(9,10,14,18,'#D8F0FA'); d.rect(11,6,10,4,'#C89060'); for(const [x,y,r] of [[13,14,2],[18,18,2.5],[14,23,1.8],[19,24,1.5]]){d.ring(x,y,r,'#88C8F0'); d.px(x-1,y-1,'#FFFFFF')} d.outline('#3A6A8A')},
  'whale:s2': d=>{ d.stamp(3,3,['.........yy.........','........yyyy........','.......yyYyyy.......','yyyyyyyyyYYyyyyyyyyy','.yyyyyyyyYYYyyyyyyy.','...yyyyyyyYyyyyyy...','.....yyyyyyyyyyy....','.....yyyyyyyyyyy....','....yyyyy..yyyyy....','...yyyy......yyyy...','..yyy..........yyy..'],{y:'#F88858',Y:'#FFC8A8'}); d.outline('#7A3A20')},
  'whale:c0': d=>{ sky(d,['#88D0F8','#A8E0F8','#C8ECFA'],18); sea(d,18,'#2E7AC8','#5AA0E0'); d.hline(0,63,18,'#A8D8F8'); for(const [x,y] of [[40,8],[52,12]]) d.ell(x,y,6,2,'#FFFFFF'); d.rect(0,30,24,10,'#2E7AC8')},
  'whale:c1': d=>{ sky(d,['#88D0F8','#A8E0F8','#C8ECFA'],22); sea(d,22,'#2E7AC8','#5AA0E0'); for(let i=0;i<6;i++){const c=['#F05858','#F8A040','#F8E048','#68C858','#58A8F0','#9868D8'][i]; for(let a=0;a<40;a++){const x=44+Math.round((14-i)*Math.cos(Math.PI*a/39)), y=22-Math.round((12-i)*Math.sin(Math.PI*a/39)); d.px(x,y,c)}} d.rect(43,20,3,3,'#FFFFFF'); d.rect(0,30,24,10,'#3E8AD8')},
  'whale:c2': d=>{ sky(d,['#0E1430','#141A40','#1E2858'],20); stars(d,26,18); sea(d,20,'#141A48','#2A3A78'); for(let i=0;i<14;i++) d.px(d.ri(24,63),d.ri(22,38),'#FFF8C8'); d.circ(50,6,3,'#FFF4C8'); d.rect(48,24,5,1,'#FFF4C8'); d.rect(0,30,24,10,'#141A48')},
  // ───── 꼬마 문어 ─────
  'octopus:s0': d=>{ d.ell(16,18,9,10,'#C88A50'); d.rect(11,6,10,4,'#C88A50'); d.rect(10,5,12,2,'#A86A30'); d.hline(9,23,18,'#E8B070'); d.hline(9,23,22,'#A86A30'); d.ell(13,13,2,3,'#E8B070'); d.outline(OL)},
  'octopus:s1': d=>{ d.poly([[6,26],[22,6],[26,10],[10,28]],'#5A5A68'); d.poly([[22,6],[26,10],[28,6],[26,4]],'#C8C8D0'); d.poly([[6,26],[10,28],[4,30]],'#2A2A3A'); d.circ(24,26,3,'#2A2A4A'); d.outline(OL)},
  'octopus:s2': d=>{ d.poly([[6,28],[14,4],[26,10],[24,24]],'#F4C8C0'); for(let i=0;i<6;i++) d.line(14,4,8+i*3,28-i*1.5,'#E0A8A0'); d.ell(10,22,4,3,'#F8E0D8'); d.outline('#7A4A48')},
  'octopus:c0': d=>{ d.grad(0,0,64,40,['#3E9AD8','#2E7AC8','#1E5AA8']); for(let x=24;x<64;x+=6) for(let y=10;y<34;y++) d.px(x+Math.round(2*Math.sin(y/3+x)),y,x%12?'#3A9A58':'#58B870'); d.rect(0,34,64,6,'#E8D8A8'); d.rect(0,30,24,10,'#2E6AB0')},
  'octopus:c1': d=>{ d.grad(0,0,64,40,['#2A5A98','#1E4A80','#163A68']); d.poly([[28,34],[34,18],[60,16],[62,34]],'#5A4030'); d.poly([[34,18],[46,6],[48,18]],'#6A5040'); d.rect(46,26,8,6,'#C8A040'); d.rect(46,24,8,3,'#8A6A20'); d.rect(0,34,64,6,'#C8B888'); d.rect(0,30,24,10,'#1E4A80')},
  'octopus:c2': d=>{ sky(d,['#88D0F8','#A8E0F8','#C8ECFA'],18); sea(d,18,'#3E9AD8','#78C0F0'); d.poly([[28,40],[30,26],[46,24],[62,28],[64,40]],'#8A8070'); d.ell(46,30,8,3,'#5AA8D8'); for(const x of [42,48]) d.stamp(x,29,['.yy','yyy'],{y:'#F8A040'}); d.rect(0,30,24,10,'#9A9080')},
};
