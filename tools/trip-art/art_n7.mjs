// 새 동물 6종: 수달(otter) · 알파카(alpaca) · 레서판다(redpanda) · 아기 사슴(deer) · 쿼카(quokka) · 시바견(shiba)
// 기념품 32×32, 엽서 64×40 (펫은 왼쪽 아래 x6–21, y20–37)
const OL='#2A1E1A';
const sky=(d,c,h=26)=>d.grad(0,0,64,h,c);
const stars=(d,n,h)=>{for(let i=0;i<n;i++) d.px(d.ri(0,63),d.ri(0,h),i%3?'#9AA8D8':'#FFF8C8')};
const tree=(d,x,y,r,c1,c2,t='#7A5030')=>{d.rect(x-1,y,2,6,t); d.circ(x,y-r+1,r,c1); d.circ(x-r*0.4,y-r*0.6,r*0.5,c2)};
const pine=(d,x,y,h,c)=>{for(let j=0;j<h;j++){const w=Math.floor(j/2); d.hline(x-w,x+w,y+j,c)} d.rect(x-1,y+h,2,2,'#6A4028')};

export default {
  // ───── 수달 ─────
  'otter:s0': d=>{ const P='#F4B8D0',P2='#A8D8F0',P3='#F8E890';
    d.poly([[6,26],[16,6],[26,26]],P); for(let i=-4;i<=4;i++) d.line(16,8,16+i*2.4,26,i%2?P2:P3); d.ell(16,26,10,2.5,P); d.ell(13,12,2,3,'#FFFFFF'); d.outline('#5A4060')},
  'otter:s1': d=>{ d.ell(16,18,12,9,'#8A8C98'); d.ell(13,14,6,4,'#B0B2BC'); d.ell(11,12,2.5,1.5,'#D8DAE0'); for(const [x,y] of [[20,22],[22,18],[10,22]]) d.px(x,y,'#6A6C78'); d.outline(OL)},
  'otter:s2': d=>{ for(let i=0;i<5;i++){const x=6+i*5; for(let y=4;y<29;y++) d.px(x+Math.round(2*Math.sin((y+i*3)/3)),y,'#3A9A58'); for(let y=4;y<29;y++) d.px(x+1+Math.round(2*Math.sin((y+i*3)/3)),y,'#58B870')} d.outline('#1E5A30')},
  'otter:c0': d=>{ sky(d,['#9AD2F4','#B8E0F8','#D4ECFA'],16); d.poly([[0,16],[20,10],[40,14],[64,8],[64,18],[0,18]],'#5A9A58');
    d.rect(0,18,64,22,'#4A9AD8'); for(let y=20;y<40;y+=3) for(let x=(y*7)%9;x<64;x+=11) d.hline(x,x+4,y,'#78C0F0'); d.rect(0,28,24,12,'#8AB860'); d.hline(0,23,28,'#A8D078');
    for(const x of [40,50]){d.ell(x,24,4,2,'#8A5A38'); d.ell(x,24,2,1.2,'#E8D0B0')} d.hline(44,46,24,'#8A5A38')},
  'otter:c1': d=>{ sky(d,['#88D0F8','#A8E0F8','#C8ECFA'],18); d.rect(0,18,64,22,'#3E8AC8'); for(let x=0;x<64;x+=7) d.hline(x,x+3,20,'#FFFFFF');
    d.poly([[30,22],[38,14],[48,16],[54,22],[60,26],[26,28]],'#8A8C98'); d.poly([[38,14],[48,16],[46,20],[40,19]],'#B0B2BC'); d.rect(0,28,24,12,'#C8B898'); for(let x=26;x<64;x+=5) d.px(x,30+(x%3),'#FFFFFF')},
  'otter:c2': d=>{ sky(d,['#F89870','#F8B080','#F8C898'],20); d.circ(46,18,6,'#FCE8A0'); d.rect(0,20,64,20,'#D8A078'); for(let y=22;y<40;y+=3) d.hline(24,63,y,'#E8B890');
    d.rect(0,28,24,12,'#8A7A50'); d.hline(0,23,28,'#A89060'); for(const x of [28,36]) d.ell(x,33,2,1,'#F4E0E8'); d.rect(52,22,2,8,'#5A4A30'); d.circ(53,20,3,'#5A8A40')},
  // ───── 알파카 ─────
  'alpaca:s0': d=>{ d.circ(16,18,10,'#F4E8D4'); for(let a=0;a<12;a++){const r=a*Math.PI/6; d.line(16,18,Math.round(16+9*Math.cos(r)),Math.round(18+9*Math.sin(r)),'#E0D0B8')} d.circ(16,18,3,'#F4E8D4'); d.line(22,10,29,4,'#C8A880'); d.line(23,10,30,5,'#C8A880'); d.outline('#7A6040')},
  'alpaca:s1': d=>{ d.circ(16,18,9,'#F0C040'); d.ell(13,14,3,2,'#FFF0A0'); d.hline(9,23,22,'#C89020'); d.circ(16,25,2,'#6A4A10'); d.rect(12,4,8,5,'#C83838'); d.rect(15,8,2,3,'#C83838'); d.outline(OL)},
  'alpaca:s2': d=>{ for(let i=0;i<9;i++){const x=6+i*2.5; d.line(Math.round(x),28,Math.round(x+((i%3)-1)*2),Math.round(6+(i%4)*2),i%2?'#8AB848':'#A8D060')} d.rect(8,26,16,4,'#C8A060'); d.hline(8,23,27,'#A88040'); d.outline('#3A5020')},
  'alpaca:c0': d=>{ sky(d,['#88C8F0','#A8D8F4','#C8E8F8'],24); d.poly([[24,24],[38,6],[52,20],[64,10],[64,24]],'#8A98B0'); d.poly([[34,11],[38,6],[42,11]],'#FFFFFF'); d.poly([[60,13],[64,10],[64,15]],'#FFFFFF');
    for(const [x,y] of [[30,14],[46,18],[58,22]]){d.ell(x,y,5,1.5,'#FFFFFF')} d.rect(0,24,64,16,'#9AB860'); for(const x of [40,52]){d.rect(x,20,8,6,'#E8D0A8'); d.poly([[x-1,20],[x+4,16],[x+9,20]],'#C84838')}},
  'alpaca:c1': d=>{ sky(d,['#B8D8F0','#C8E0F4','#D8ECF8'],24); for(let i=0;i<6;i++){const c=['#F05858','#F8A040','#F8E048','#68C858','#58A8F0','#9868D8'][i]; for(let a=0;a<64;a++){const x=44+Math.round((18-i)*Math.cos(Math.PI*a/63)), y=26-Math.round((18-i)*Math.sin(Math.PI*a/63)); d.px(x,y,c)}}
    d.rect(0,24,64,16,'#88B058'); for(let x=24;x<64;x+=4) d.px(x,26+(x%3),'#A8D078')},
  'alpaca:c2': d=>{ sky(d,['#0E1430','#141A40','#1E2858'],26); stars(d,30,22); d.circ(52,6,3,'#FFF4C8'); d.rect(0,26,64,14,'#2A3A2A'); for(let x=24;x<64;x+=8) d.vline(x,24,28,'#6A5030'); d.hline(24,63,25,'#6A5030');
    for(const [x,y] of [[36,30],[46,31],[56,30]]){d.ell(x,y,3,2,'#E8E0D0'); d.px(x+2,y-2,'#E8E0D0')}},
  // ───── 레서판다 ─────
  'redpanda:s0': d=>{ d.circ(16,18,11,'#D83030'); d.ell(11,13,4,3,'#FF8080'); d.ell(10,12,1.5,1,'#FFFFFF'); d.rect(15,4,2,5,'#7A4A28'); d.ell(20,6,4,2,'#4AA040'); d.outline(OL)},
  'redpanda:s1': d=>{ d.poly([[16,28],[3,8],[29,8]],'#68B048'); for(let i=-3;i<=3;i++) d.line(16,27,16+i*4,9,'#4A8A30'); d.poly([[16,28],[3,8],[29,8]],'#68B048'); for(let i=-3;i<=3;i++) d.line(16,27,16+i*4,9,'#4A8A30'); d.rect(15,26,2,5,'#8A5A30'); d.outline('#2A4A20')},
  'redpanda:s2': d=>{ for(let y=6;y<28;y++) for(let x=10;x<22;x++) d.px(x+Math.round(2*Math.sin(y/4)),y,Math.floor(y/3)%2?'#C8502A':'#FFE0C0'); for(let x=8;x<24;x+=2) d.vline(x+Math.round(2*Math.sin(28/4)),28,30,'#C8502A'); d.outline(OL)},
  'redpanda:c0': d=>{ sky(d,['#C8D4DC','#D4DEE4','#E0E6EC'],40); for(const [x,y,r] of [[34,20,7],[48,16,8],[60,22,6]]) tree(d,x,y,r,'#5A8A60','#7AA880','#5A4030');
    for(let i=0;i<3;i++) d.rect(24,8+i*7,40,3,'#E8EEF2'); d.rect(0,30,64,10,'#6A8A58'); d.rect(0,30,24,10,'#7A9A60')},
  'redpanda:c1': d=>{ d.rect(0,0,64,40,'#C8E0B0'); for(let x=24;x<64;x+=5){d.rect(x,0,2,34,'#5AA040'); for(let y=4;y<34;y+=7) d.hline(x,x+1,y,'#3A7A28'); d.line(x+2,6+(x%7),x+5,4+(x%7),'#78C058')} d.rect(0,34,64,6,'#8A7050'); d.rect(0,30,24,10,'#A08A60')},
  'redpanda:c2': d=>{ sky(d,['#F8B080','#F8C898','#F8D8A8'],22); d.poly([[24,22],[40,10],[56,22]],'#C84830'); d.poly([[44,22],[56,12],[64,20],[64,22]],'#E8783A'); d.rect(0,22,64,18,'#B85A30');
    for(let i=0;i<24;i++) d.px(d.ri(24,63),d.ri(22,38),['#E83838','#F8A040','#F8D030'][i%3]); d.rect(0,28,24,12,'#A85030'); d.rect(40,26,24,3,'#5A9AD0')},
  // ───── 아기 사슴 ─────
  'deer:s0': d=>{ for(let a=0;a<=40;a++){const r=Math.PI*(0.1+a/40*0.8); d.px(Math.round(16+12*Math.cos(r)),Math.round(6+14*Math.sin(r)),'#8A6A40')} for(let k=0;k<5;k++){const r=Math.PI*(0.2+k*0.15), x=16+12*Math.cos(r), y=6+14*Math.sin(r)+2; d.ell(x,y+1,2.2,2.6,'#C88A40'); d.px(Math.round(x)-1,Math.round(y),'#E8B060'); d.rect(Math.round(x)-2,Math.round(y)-2,5,2,'#7A4A20'); d.px(Math.round(x),Math.round(y)-3,'#7A4A20')} d.outline(OL)},
  'deer:s1': d=>{ for(const [x,y] of [[12,10],[20,10],[12,18],[20,18]]) d.circ(x,y,4.5,'#48A048'); d.vline(16,18,29,'#2E7A30'); d.vline(17,22,29,'#2E7A30'); for(const [x,y] of [[10,8],[21,17],[13,19]]) d.px(x,y,'#E8F8FF'); d.outline('#1E4A20')},
  'deer:s2': d=>{ d.line(16,30,16,14,'#8A5A30'); d.line(17,30,17,14,'#8A5A30'); d.line(16,16,8,6,'#8A5A30'); d.line(17,16,25,5,'#8A5A30'); d.line(11,10,7,12,'#8A5A30'); d.line(22,9,27,11,'#8A5A30'); d.line(16,20,11,17,'#8A5A30'); d.px(8,6,'#A87848'); d.outline(OL)},
  'deer:c0': d=>{ d.rect(0,0,64,40,'#C8E0A8'); for(let x=24;x<64;x+=9) d.rect(x,0,4,32,'#7A5A38'); d.circ(30,4,8,'#5A9A48'); d.circ(46,2,9,'#4A8A40'); d.circ(60,6,7,'#5A9A48');
    for(let i=0;i<6;i++) d.line(26+i*6,0,22+i*6,30,'#F8F0B8'); d.rect(0,30,64,10,'#8AB060'); d.rect(36,32,20,3,'#C8A870')},
  'deer:c1': d=>{ d.rect(0,0,64,40,'#5A8A50'); tree(d,30,14,8,'#3A7A38','#58A050','#5A4030'); tree(d,56,12,9,'#3A7A38','#58A050','#5A4030'); d.ell(44,32,12,5,'#78C0E8'); d.ell(42,31,6,2,'#A8E0F8'); for(const [x,y] of [[34,30],[52,33]]) d.px(x,y,'#FFFFFF'); d.rect(0,30,26,10,'#7AA060')},
  'deer:c2': d=>{ sky(d,['#C8D8EE','#D8E4F2','#E8EEF8'],22); for(let i=0;i<24;i++) d.px(d.ri(0,63),d.ri(0,30),'#FFFFFF'); pine(d,36,8,14,'#4A7A60'); pine(d,48,6,16,'#3A6A50'); pine(d,58,10,12,'#4A7A60');
    d.rect(0,24,64,16,'#F4F8FF'); for(let i=0;i<8;i++) d.rect(26+i*4,30+(i%2)*2,1,2,'#B8C8E0')},
  // ───── 쿼카 ─────
  'quokka:s0': d=>{ d.rect(4,10,24,16,'#3A3A48'); d.rect(4,10,24,3,'#5A5A68'); d.circ(16,18,6,'#2A2A34'); d.circ(16,18,4,'#5A8AC8'); d.circ(15,17,1.5,'#A8D0F8'); d.rect(21,6,6,4,'#3A3A48'); d.rect(6,12,3,2,'#F8D030'); d.outline(OL)},
  'quokka:s1': d=>{ for(let k=0;k<5;k++){const a=k*Math.PI*2/5-Math.PI/2; d.circ(16+6*Math.cos(a),16+6*Math.sin(a),4.5,'#F878A8')} d.circ(16,16,3,'#F8D030'); d.vline(16,22,30,'#3A8A30'); d.outline('#7A2A48')},
  'quokka:s2': d=>{ d.rect(3,4,26,24,'#FFFFFF'); d.rect(5,6,22,16,'#88C8F0'); d.rect(5,16,22,6,'#78B858'); for(const x of [10,16,22]){d.circ(x,15,3,'#B8906A'); d.px(x-1,14,OL); d.px(x+1,14,OL); d.hline(x-1,x+1,16,OL)} d.outline('#6A6A78')},
  'quokka:c0': d=>{ sky(d,['#88D0F8','#A8E0F8','#C8ECFA'],20); d.rect(0,20,64,20,'#3E9AD8'); d.ell(44,26,22,8,'#F0D890'); d.ell(44,22,18,6,'#78B858'); tree(d,40,16,5,'#4A9A40','#68B858'); tree(d,52,15,6,'#4A9A40','#68B858'); d.rect(0,28,26,12,'#E8D088')},
  'quokka:c1': d=>{ sky(d,['#F8E8A0','#F8F0C0','#FAF6DC'],24); d.circ(48,8,6,'#F8D838'); for(let a=0;a<8;a++){const r=a*Math.PI/4; d.line(48+Math.round(8*Math.cos(r)),8+Math.round(8*Math.sin(r)),48+Math.round(10*Math.cos(r)),8+Math.round(10*Math.sin(r)),'#F8D838')}
    d.poly([[0,26],[30,20],[64,24],[64,40],[0,40]],'#88C058'); for(let i=0;i<10;i++) d.px(d.ri(26,63),d.ri(24,38),['#F878A8','#FFFFFF','#F8D030'][i%3])},
  'quokka:c2': d=>{ sky(d,['#B8D8F8','#C8E0F8','#D8ECFA'],30); d.ring(46,16,12,'#D85858'); for(let a=0;a<8;a++){const r=a*Math.PI/4; d.line(46,16,46+Math.round(12*Math.cos(r)),16+Math.round(12*Math.sin(r)),'#E8A0A0'); d.rect(46+Math.round(12*Math.cos(r))-1,16+Math.round(12*Math.sin(r)),3,2,['#F8D030','#58A8F0','#68C858','#F878A8'][a%4])}
    d.rect(45,16,2,16,'#8A8A98'); d.rect(0,30,64,10,'#C8B8A8'); d.rect(0,30,24,10,'#B8A898')},
  // ───── 시바견 ─────
  'shiba:s0': d=>{ d.circ(16,16,11,'#D8E848'); d.ell(12,12,3,2,'#F0F890'); for(let a=0;a<30;a++){const t=a/30*Math.PI; d.px(Math.round(16+10*Math.cos(t+0.6)),Math.round(16-6*Math.sin(t+0.6)),'#FFFFFF'); d.px(Math.round(16-10*Math.cos(t+0.6)),Math.round(16+6*Math.sin(t+0.6)),'#FFFFFF')} d.outline('#5A6A10')},
  'shiba:s1': d=>{ d.rect(8,13,16,6,'#F4E8D4'); for(const [x,y] of [[6,12],[6,19],[26,12],[26,19]]) d.circ(x,y,3.5,'#F4E8D4'); d.hline(9,23,14,'#FFFFFF'); d.hline(9,23,18,'#D8C8B0'); d.outline('#7A6040')},
  'shiba:s2': d=>{ for(let a=0;a<40;a++){const t=a/40*Math.PI*1.6; const x=16+10*Math.cos(t), y=14+9*Math.sin(t); d.circ(x,y,1.6,'#D83030')} d.circ(16,27,3,'#C8C8D0'); d.ring(16,27,3,'#8A8A98'); d.outline(OL)},
  'shiba:c0': d=>{ sky(d,['#B8D8F0','#C8E0F4','#D8ECF8'],24); d.poly([[30,24],[42,10],[54,24]],'#8A98B0'); d.poly([[38,14],[42,10],[46,14]],'#FFFFFF');
    for(const [x,w] of [[26,14],[46,16]]){d.rect(x,18,w,8,'#E8D8B8'); d.poly([[x-2,18],[x+w/2,12],[x+w+2,18]],'#5A4A48'); d.rect(x+w/2-2,20,4,6,'#8A5A30')} d.rect(0,26,64,14,'#A8B880'); d.rect(0,30,24,10,'#B8C890')},
  'shiba:c1': d=>{ sky(d,['#F8E0E8','#FAE8EE','#FCF0F4'],26); tree(d,40,16,10,'#F8B8C8','#FFD8E0','#7A5048'); tree(d,58,18,8,'#F8B8C8','#FFD8E0','#7A5048'); for(let i=0;i<20;i++) d.px(d.ri(0,63),d.ri(0,38),'#F8A8C0');
    d.rect(0,28,64,12,'#98C878'); d.rect(0,30,24,10,'#A8D088')},
  'shiba:c2': d=>{ d.rect(0,0,64,40,'#D8E8F0'); for(let y=0;y<30;y+=6) for(let x=(y/6)%2*6;x<64;x+=12) d.rect(x,y,10,5,'#C8DCE8'); d.rect(30,6,30,22,'#5A8AB0'); d.rect(32,8,26,4,'#E8F4FA'); d.rect(30,16,30,12,'#78B8E0'); for(let x=32;x<58;x+=4) d.ell(x,16,2,1,'#FFFFFF');
    d.rect(0,28,64,12,'#B8A898'); for(let x=0;x<64;x+=8) d.vline(x,28,39,'#A89888')},
};
