// Align 고유 친구들: 몽당이(mongdang) · 뽀모(pomo) · 모래(morae) · 포잇(poit) · 책벌레(bookworm) · 얼라인(alignee)
// 기념품 32×32, 엽서 64×40 (펫은 왼쪽 아래 x6–21, y20–37에 서요)
const OL='#2A1E1A';
const sky=(d,cols,h=26)=>d.grad(0,0,64,h,cols);
const floor=(d,y,c1,c2,step=8)=>{d.rect(0,y,64,40-y,c1); for(let x=0;x<64;x+=step) d.vline(x,y,39,c2); d.hline(0,63,y,c2)};
const stars=(d,n,h)=>{for(let i=0;i<n;i++) d.px(d.ri(0,63),d.ri(0,h),i%3?'#9AA8D8':'#FFF8C8')};
const pencil=(d,x,y,h,c,c2)=>{d.rect(x,y,3,h,c); d.vline(x+2,y,y+h-1,c2); d.rect(x,y-2,3,2,'#F49AB0'); d.rect(x,y,3,1,'#B8C0C8'); d.px(x+1,y+h,'#F4D8A8'); d.px(x,y+h,'#F4D8A8'); d.px(x+2,y+h,'#F4D8A8'); d.px(x+1,y+h+1,'#3A3A48')};
const tomato=(d,x,y,r)=>{d.circ(x,y,r,'#E84040'); d.circ(x-r*0.35,y-r*0.35,r*0.35,'#FF8A80'); d.hline(x-1,x+1,y-r,'#3AA048'); d.px(x,y-r-1,'#3AA048')};
const note=(d,x,y,w,c,c2)=>{d.rect(x,y,w,w,c); d.poly([[x+w-3,y+w],[x+w,y+w-3],[x+w,y+w]],c2); d.hline(x+1,x+w-2,y+2,c2)};
const book=(d,x,y,w,h,c)=>{d.rect(x,y,w,h,c); d.vline(x+1,y,y+h-1,'#FFFFFF'); d.hline(x,x+w-1,y,'#FFFFFF')};

export default {
  // ───── 몽당이 ─────
  'mongdang:s0': d=>{ // 금빛 연필심: 반짝이는 길쭉한 심과 받침 상자
    d.rect(6,22,20,7,'#3A5AB0'); d.rect(6,22,20,2,'#5A7AD0'); d.hline(6,25,28,'#24408A');
    d.poly([[4,18],[26,10],[28,13],[6,21]],'#E8B828'); d.line(5,18,26,11,'#FFF0A0'); d.poly([[26,10],[30,10],[28,13]],'#B88A18');
    for(const [x,y] of [[10,6],[22,4],[29,17],[3,12]]) d.stamp(x-1,y-1,['.w.','wWw','.w.'],{w:'#FFE890',W:'#FFFFFF'}); d.outline(OL)},
  'mongdang:s1': d=>{ // 하트 지우개
    const P='#F49AB0',P2='#D86A88',P3='#FFD0DC'; d.circ(11,12,7,P); d.circ(21,12,7,P); d.poly([[4,14],[28,14],[16,28]],P);
    for(let y=4;y<30;y++) for(let x=0;x<32;x++) if(d.get(x,y)===P&&x+y>34) d.px(x,y,P2); d.ell(9,9,2.5,1.5,P3);
    d.rect(10,15,12,4,'#3E78E8'); d.hline(10,21,15,'#7AA8F0'); d.outline(OL)},
  'mongdang:s2': d=>{ // 작은 삼각자 (투명)
    const C='#BFE8F8',C2='#8AC8E8',W='#FFFFFF'; d.poly([[4,28],[4,4],[28,28]],C); d.poly([[9,24],[9,14],[19,24]],'#EAF8FF');
    for(let y=6;y<28;y+=3) d.hline(4,6,y,C2); d.line(5,6,26,27,W); d.outline('#3A6A8A')},
  'mongdang:c0': d=>{ // 동네 문방구: 진열대와 연필통
    sky(d,['#FCE8C8','#F8DCB8','#F4D0A8'],28); floor(d,30,'#C8A078','#B08860');
    d.rect(26,6,38,24,'#E85848'); d.rect(26,6,38,4,'#F8E0A0'); for(let x=26;x<64;x+=6) d.rect(x,10,3,2,'#FFFFFF');
    d.rect(30,14,30,14,'#FFF4E0'); for(let i=0;i<3;i++) d.hline(30,59,18+i*4,'#C89868');
    for(let i=0;i<8;i++) pencil(d,32+i*3,13+(i%2),5,['#F4C430','#3E78E8','#58B048','#E85848'][i%4],'#B08020');
    d.rect(50,19,8,3,'#F49AB0'); d.rect(36,23,10,3,'#3A5AB0'); d.rect(48,23,9,3,'#F8D030');
    d.rect(24,30,3,8,'#A07850')},
  'mongdang:c1': d=>{ // 도서관 책상: 지우개 가루 눈사람
    d.rect(0,0,64,40,'#E8D8C0'); for(let x=0;x<64;x+=12){d.rect(x+2,2,8,22,'#A86A40'); for(let y=4;y<24;y+=5) for(let i=0;i<4;i++) d.rect(x+3+i*2,y,1,4,['#C83838','#3E78E8','#58B048','#F8D030'][(i+y)%4])}
    d.rect(0,26,64,14,'#B07848'); d.hline(0,63,26,'#D09868');
    d.circ(42,33,3,'#F4E8E8'); d.circ(42,29,2,'#F4E8E8'); d.px(41,28,'#3A3A3A'); d.px(43,28,'#3A3A3A'); for(const [x,y] of [[48,35],[50,34],[38,36],[52,36]]) d.px(x,y,'#F4E0E0');
    d.rect(52,28,9,6,'#FFFFFF'); d.hline(53,59,30,'#B8C0D0'); d.hline(53,59,32,'#B8C0D0')},
  'mongdang:c2': d=>{ // 밤새 쓴 일기장: 스탠드 불빛
    sky(d,['#141A40','#1E2858','#2C3A70'],26); stars(d,18,20); d.circ(54,6,3,'#FFF4C8');
    d.rect(0,26,64,14,'#5A3A28'); d.hline(0,63,26,'#7A5238');
    d.poly([[40,6],[50,6],[54,14],[36,14]],'#F8D860'); d.rect(44,14,2,12,'#3A3A48'); d.rect(40,25,10,2,'#3A3A48');
    d.poly([[38,14],[52,14],[60,26],[30,26]],'#3A4A78'); d.rect(44,14,2,12,'#3A3A48'); d.rect(40,25,10,2,'#3A3A48'); // 스탠드 불빛과 기둥
    d.poly([[30,28],[54,28],[58,36],[26,36]],'#FFF4C8'); d.vline(42,28,36,'#D8C8A0'); for(let i=0;i<3;i++){d.hline(31+i,40,30+i*2,'#B8A888'); d.hline(44,53-i,30+i*2,'#B8A888')} d.rect(26,36,32,1,'#8A6A40'); d.line(48,31,52,34,'#3A3A48'); d.px(53,35,'#F4C430')},

  // ───── 뽀모 ─────
  'pomo:s0': d=>{ // 방울토마토 친구
    tomato(d,16,18,10); d.stamp(13,7,['..g..','ggGgg','.g.g.'],{g:'#3AA048',G:'#68C870'});
    d.px(12,18,OL); d.px(20,18,OL); d.hline(15,17,21,OL); d.px(10,20,'#FFB0B0'); d.px(22,20,'#FFB0B0'); d.outline(OL)},
  'pomo:s1': d=>{ // 토마토 알람시계
    d.circ(16,18,11,'#E84040'); d.circ(16,18,8,'#FFFFFF'); d.circ(16,18,8,'#FFF8F0'); for(let a=0;a<12;a++){const r=a*Math.PI/6; d.px(Math.round(16+7*Math.cos(r)),Math.round(18+7*Math.sin(r)),'#E84040')}
    d.line(16,18,16,12,OL); d.line(16,18,20,20,OL); d.circ(7,7,3,'#F8D030'); d.circ(25,7,3,'#F8D030'); d.stamp(13,4,['.ggg.','ggGgg'],{g:'#3AA048',G:'#68C870'});
    d.rect(9,28,3,2,OL); d.rect(20,28,3,2,OL); d.outline(OL)},
  'pomo:s2': d=>{ // 토마토 씨앗 봉투
    d.rect(7,4,18,24,'#F4E8C8'); d.rect(7,4,18,3,'#D8C098'); d.poly([[7,4],[16,9],[25,4]],'#E8D8B0');
    tomato(d,16,17,6); d.stamp(13,9,['.g.','ggg'],{g:'#3AA048'}); for(const [x,y] of [[10,25],[14,26],[19,25],[22,26]]) d.px(x,y,'#C8A060'); d.outline(OL)},
  'pomo:c0': d=>{ // 토마토 텃밭
    sky(d,['#88D0F8','#A8E0F8','#C8ECFA'],24); d.circ(54,6,4,'#F8D838');
    d.rect(0,24,64,16,'#8A5A30'); for(let y=26;y<40;y+=4) d.hline(0,63,y,'#7A4A28');
    for(let i=0;i<5;i++){const x=28+i*8; d.vline(x,14,26,'#5A8A40'); d.vline(x+1,14,26,'#5A8A40'); d.circ(x-1,17,3,'#4AA048'); d.circ(x+2,20,3,'#4AA048'); tomato(d,x-1,22,2); tomato(d,x+3,17,2)}
    d.rect(0,24,22,16,'#9A6A38')},
  'pomo:c1': d=>{ // 이탈리아 식당: 노을 창, 파스타 접시
    sky(d,['#F89870','#F8B080','#F8C898'],28); d.circ(50,22,6,'#FCE8A0');
    d.rect(0,0,64,4,'#8A3A2A'); for(let x=0;x<64;x+=8) d.rect(x,4,4,3,(x/8)%2?'#FFFFFF':'#E84040');
    d.rect(0,28,64,12,'#6A3A28'); d.rect(24,26,40,4,'#FFFFFF'); for(let x=24;x<64;x+=4) d.rect(x,26,2,2,'#E84040'); for(let x=26;x<64;x+=4) d.rect(x,28,2,2,'#E84040');
    d.ell(42,24,7,2,'#FFFFFF'); d.ell(42,23,5,1.5,'#F0C860'); d.ell(42,22,3,1,'#E84040'); d.rect(56,16,2,8,'#58B048'); d.rect(55,14,4,2,'#58B048')},
  'pomo:c2': d=>{ // 토마토 축제: 붉게 물든 거리
    sky(d,['#F8D0C0','#F8C0B0','#F8B0A0'],22);
    for(const [x,w,h,c] of [[24,10,16,'#E8B878'],[34,9,20,'#F0C890'],[43,11,14,'#E8A868'],[54,10,18,'#F4D0A0']]){d.rect(x,22-h+8,w,h,c); for(let j=0;j<h-4;j+=4) d.rect(x+2,22-h+10+j,2,2,'#7A4A30')}
    d.rect(0,30,64,10,'#C83838'); for(let i=0;i<30;i++) d.px(d.ri(24,63),d.ri(10,38),['#E84040','#FF6060','#C82828'][i%3]);
    for(const [x,y] of [[30,33],[44,35],[56,32]]) tomato(d,x,y,2)},

  // ───── 모래 ─────
  'morae:s0': d=>{ // 바닷가 모래 한 병
    d.rect(10,8,12,20,'#D8F0FA'); d.rect(9,8,14,1,'#B8D8E8'); d.rect(11,4,10,4,'#C89060'); d.hline(11,20,4,'#E0A878');
    d.rect(10,18,12,10,'#F0D08A'); for(let x=10;x<22;x++) d.px(x,18+((x%3)?0:-1),'#F0D08A'); d.rect(10,14,12,4,'#78C0E8'); d.hline(10,21,14,'#A8E0F8');
    d.vline(11,9,26,'#FFFFFF'); d.px(15,24,'#F49AB0'); d.px(18,26,'#FFFFFF'); d.outline('#3A5A78')},
  'morae:s1': d=>{ // 모래 속 조개
    d.ell(16,24,13,5,'#F0D08A'); for(let i=0;i<10;i++) d.px(d.ri(5,27),d.ri(21,27),'#D8B868');
    d.poly([[8,22],[16,6],[24,22]],'#F8B0C0'); for(let i=-3;i<=3;i++) d.line(16,8,16+i*2.5,22,'#E888A0'); d.ell(16,22,8,2,'#F8B0C0'); d.px(14,10,'#FFE0E8'); d.outline('#6A3A40')},
  'morae:s2': d=>{ // 아기 모래시계
    d.rect(9,4,14,3,'#B07840'); d.rect(9,25,14,3,'#B07840'); d.poly([[11,7],[21,7],[17,16],[15,16]],'#D8F0FA'); d.poly([[15,16],[17,16],[21,25],[11,25]],'#D8F0FA');
    d.poly([[13,9],[19,9],[16.5,14],[15.5,14]],'#F0C860'); d.poly([[13,25],[19,25],[16,20]],'#F0C860'); d.vline(16,15,20,'#F0C860');
    d.px(14,11,OL); d.px(18,11,OL); d.outline('#5A3A20')},
  'morae:c0': d=>{ // 사막의 모래 언덕
    sky(d,['#F8D8A0','#F8E4B8','#FAEED0'],22); d.circ(50,8,5,'#FFF0B0');
    d.poly([[0,24],[18,16],[38,22],[52,14],[64,20],[64,40],[0,40]],'#E8B868'); d.poly([[38,22],[52,14],[64,20],[64,26],[50,20]],'#D09848');
    d.poly([[30,40],[44,28],[64,34],[64,40]],'#F0C880'); d.rect(0,30,24,10,'#E8B868');
    d.vline(56,16,24,'#5A8A40'); d.rect(54,18,2,3,'#5A8A40'); d.rect(58,17,2,3,'#5A8A40')},
  'morae:c1': d=>{ // 하얀 모래 해변
    sky(d,['#88D0F8','#A8E0F8','#C8ECFA'],18); d.rect(0,18,64,8,'#3E9AD8'); for(let x=0;x<64;x+=6) d.hline(x,x+3,20,'#78C0F0');
    d.rect(0,26,64,14,'#F8ECD0'); for(let x=24;x<64;x+=5) d.px(x,24+((x/5)%2),'#FFFFFF'); d.hline(24,63,25,'#FFFFFF');
    d.vline(50,10,30,'#8A5A30'); d.poly([[42,12],[50,6],[58,12]],'#E85848'); d.poly([[46,12],[50,6],[54,12]],'#FFFFFF');
    d.px(36,32,'#F8B0C0'); d.px(37,33,'#F8B0C0'); d.rect(56,32,4,2,'#F8D030')},
  'morae:c2': d=>{ // 시계탑 광장
    sky(d,['#C8D8EE','#D8E4F2','#E8EEF8'],26);
    d.rect(36,4,14,26,'#C8A078'); d.poly([[34,4],[43,-2],[52,4]],'#7A4A30'); d.circ(43,11,5,'#FFFFFF'); d.ring(43,11,5,'#5A3A28'); d.line(43,11,43,8,OL); d.line(43,11,46,12,OL);
    d.rect(40,22,6,8,'#5A3A28'); for(const x of [26,56]){d.rect(x-4,18,8,12,'#E0C8A8'); d.rect(x-2,21,2,2,'#5A7AB0')}
    d.rect(0,30,64,10,'#B8B0A8'); for(let x=0;x<64;x+=5) for(let y=31;y<40;y+=3) d.hline(x+((y/3)%2)*2,x+3+((y/3)%2)*2,y,'#A8A098')},

  // ───── 포잇 ─────
  'poit:s0': d=>{ // 무지개 포스트잇 묶음
    const C=['#F85858','#F8A040','#F8E048','#68C858','#58A8F0','#7868D8','#D868C8']; C.forEach((c,i)=>{d.rect(5+i,4+i*2,20,20,c)}); d.rect(11,16,20,12,'#FFE680'); d.hline(13,28,19,'#F0C850'); d.hline(13,28,22,'#F0C850'); d.poly([[28,28],[31,25],[31,28]],'#E8C040'); d.outline(OL)},
  'poit:s1': d=>{ // 별 모양 압정
    d.stamp(4,2,['...........yy...........','..........yyyy..........','.........yyYyyy.........','yyyyyyyyyyYYyyyyyyyyyyyy','.yyyyyyyyyYYYyyyyyyyyyy.','...yyyyyyyyYyyyyyyyyy...','.....yyyyyyyyyyyyyyy....','......yyyyyyyyyyyyy.....','.....yyyyyy..yyyyyyy....','....yyyyy......yyyyy....','...yyy............yyy...'],{y:'#F8C838',Y:'#FFF4B0'});
    d.rect(15,13,2,15,'#A8B0B8'); d.px(15,28,'#787880'); d.outline(OL)},
  'poit:s2': d=>{ // 작은 쪽지 편지
    d.poly([[4,10],[28,6],[30,24],[6,28]],'#FFFFFF'); d.line(4,10,30,24,'#E0E4EC'); d.line(28,6,6,28,'#E0E4EC');
    d.stamp(11,13,['.rr.rr.','rrrrrrr','.rrrrr.','..rrr..','...r...'],{r:'#F05878'}); d.outline('#5A5A6A')},
  'poit:c0': d=>{ // 모니터 옆 명당: 책상 위 모니터와 포스트잇들
    d.rect(0,0,64,40,'#D8E4F0'); d.rect(0,28,64,12,'#C8A078'); d.hline(0,63,28,'#E0B888');
    d.rect(28,6,30,18,'#2A2E3A'); d.rect(30,8,26,14,'#5A9AE8'); d.rect(41,24,4,4,'#2A2E3A'); d.rect(37,27,12,1,'#2A2E3A');
    for(const [x,y,c] of [[24,8,'#FFE680'],[24,14,'#F8A8C8'],[58,8,'#A8E880'],[58,14,'#FFE680'],[24,20,'#A8D8F8']]){d.rect(x,y,5,5,c); d.hline(x+1,x+3,y+2,'#C8A040')}
    d.rect(32,10,10,2,'#FFFFFF'); d.rect(32,14,16,1,'#D8ECFF'); d.rect(50,32,6,4,'#FFFFFF')},
  'poit:c1': d=>{ // 냉장고 문
    d.rect(0,0,64,40,'#F4ECE0'); d.rect(26,0,34,40,'#E8F0F4'); d.vline(26,0,39,'#C8D0D8'); d.hline(26,59,16,'#C8D0D8'); d.rect(28,6,2,8,'#A8B0B8'); d.rect(28,20,2,10,'#A8B0B8');
    note(d,36,20,12,'#FFE680','#E8C040'); for(let i=0;i<3;i++) d.hline(38,45,25+i*2,'#B89030');
    for(const [x,y,c] of [[50,4,'#F85858'],[38,5,'#58A8F0'],[52,22,'#68C858']]) d.circ(x,y,2,c); d.rect(0,32,26,8,'#D8C8B0')},
  'poit:c2': d=>{ // 바람 부는 언덕: 하늘을 나는 메모
    sky(d,['#88D0F8','#A8E0F8','#C8ECFA'],30); d.circ(14,7,4,'#FFFFFF'); d.circ(18,6,3,'#FFFFFF');
    d.poly([[0,28],[30,22],[64,26],[64,40],[0,40]],'#78C058'); d.poly([[30,22],[64,26],[64,30],[40,26]],'#5AA048');
    for(const [x,y] of [[34,10],[48,6],[56,14]]){d.poly([[x,y],[x+5,y-1],[x+6,y+4],[x+1,y+5]],'#FFE680')}
    for(let i=0;i<3;i++) d.line(24+i*4,12+i*3,32+i*4,11+i*3,'#FFFFFF')},

  // ───── 책벌레 ─────
  'bookworm:s0': d=>{ // 네잎클로버 책갈피
    d.rect(10,3,12,26,'#F4ECD8'); d.poly([[10,29],[16,25],[22,29]],'#F4ECD8'); d.rect(10,3,12,2,'#C83838');
    for(const [x,y] of [[14,11],[18,11],[14,15],[18,15]]) d.circ(x,y,2.4,'#4AA048'); d.px(16,13,'#2E7A30'); d.vline(16,15,21,'#2E7A30'); d.px(13,10,'#A8E080'); d.outline(OL)},
  'bookworm:s1': d=>{ // 오래된 지도
    d.poly([[3,6],[29,4],[28,27],[4,28]],'#E8D0A0'); for(let i=0;i<8;i++) d.px(d.ri(5,27),d.ri(7,26),'#D0B080');
    for(let i=0;i<14;i++) if(i%2==0) d.px(8+i,22-Math.round(i*0.8),'#C83838'); d.stamp(21,9,['r.r','.r.','r.r'],{r:'#C83838'}); d.circ(9,23,2,'#5AA048'); d.ell(20,18,3,2,'#78B8E0');
    d.outline('#5A3A20')},
  'bookworm:s2': d=>{ // 작은 돋보기
    d.circ(13,12,9,'#5A5A68'); d.circ(13,12,7,'#C8E8F8'); d.ell(10,9,2.5,1.5,'#FFFFFF'); d.poly([[19,18],[22,17],[30,26],[27,29]],'#8A5A30'); d.outline(OL)},
  'bookworm:c0': d=>{ // 커다란 도서관
    d.rect(0,0,64,40,'#E8D8C0'); for(let x=22;x<64;x+=14){d.rect(x,0,12,30,'#8A5A38'); for(let y=2;y<30;y+=6) for(let i=0;i<5;i++) d.rect(x+1+i*2,y,2,5,['#C83838','#3E78E8','#58B048','#F8D030','#8A68D8'][(i+y+x)%5])}
    d.rect(0,30,64,10,'#B08860'); d.hline(0,63,30,'#C8A078'); d.vline(30,4,30,'#6A4028'); for(let y=6;y<30;y+=4) d.hline(28,32,y,'#6A4028')},
  'bookworm:c1': d=>{ // 고서점 골목: 노을
    sky(d,['#F89870','#F8B080','#F8C898'],26);
    for(const [x,w,h,c] of [[24,12,20,'#B87A50'],[37,12,24,'#A86A48'],[50,14,18,'#C88A58']]){d.rect(x,26-h,w,h,c); d.rect(x+2,26-h+4,w-4,6,'#F8E0A0'); for(let i=0;i<(w-4)/2;i++) d.rect(x+2+i*2,26-h+6,1,4,['#C83838','#3E78E8','#58B048'][i%3])}
    d.rect(0,26,64,14,'#9A8A78'); for(let x=0;x<64;x+=6) for(let y=27;y<40;y+=3) d.hline(x+((y/3)%2)*3,x+4+((y/3)%2)*3,y,'#8A7A68');
    for(const [x,y] of [[40,32],[46,34]]) book(d,x,y,6,3,'#C83838')},
  'bookworm:c2': d=>{ // 나비 정원
    sky(d,['#C8ECFA','#DCF4E8','#E8F8E0'],24); d.rect(0,24,64,16,'#78C058'); for(let x=0;x<64;x+=3) d.px(x,24,'#98D878');
    for(const [x,y,c] of [[28,28,'#F878A8'],[36,31,'#F8D030'],[46,28,'#F878A8'],[54,32,'#FFFFFF'],[60,27,'#F8D030']]){d.vline(x,y,y+5,'#3A8A30'); d.circ(x,y,1.5,c)}
    for(const [x,y,c] of [[34,12,'#F8A030'],[48,8,'#78B8F0'],[56,16,'#D878D8']]){d.stamp(x-3,y-2,['cc.cc','ccccc','.ckc.','cc.cc'],{c,k:'#2A2A2A'})}},

  // ───── 얼라인 ─────
  'alignee:s0': d=>{ // 반짝이 자
    d.poly([[2,20],[26,4],[30,10],[6,26]],'#F8D860'); d.line(3,20,26,5,'#FFF4B0'); for(let i=0;i<10;i++){const x=6+i*2.2, y=18-i*1.45; d.line(Math.round(x),Math.round(y),Math.round(x+1),Math.round(y+1.5),'#B88A18')}
    for(const [x,y] of [[24,16],[8,6],[28,24]]) d.stamp(x-1,y-1,['.w.','wWw','.w.'],{w:'#FFE890',W:'#FFFFFF'}); d.outline(OL)},
  'alignee:s1': d=>{ // 딱 맞는 퍼즐 조각
    const B='#4F8BF7',B2='#2B5BE0',B3='#A8C4FF'; d.rect(6,8,18,18,B); d.circ(15,6,3.5,B); d.circ(26,17,3.5,B); d.circ(15,26,3,'#00000000'.slice(0,7)==='#000000'?null:null);
    for(let y=0;y<32;y++) for(let x=0;x<32;x++) if(d.get(x,y)===B&&x+y>34) d.px(x,y,B2); d.rect(8,10,4,2,B3); d.outline('#14245A')},
  'alignee:s2': d=>{ // 세 칸 정리 상자
    d.rect(3,8,26,20,'#C8A078'); d.rect(3,8,26,3,'#E0B888'); d.vline(11,11,27,'#A07850'); d.vline(20,11,27,'#A07850');
    for(const [x,c] of [[5,'#2B5BE0'],[13,'#4F8BF7'],[22,'#7CA4FF']]) d.rect(x,12,5,6,c); d.rect(5,20,5,6,'#F8D030'); d.rect(13,20,6,6,'#F49AB0'); d.rect(22,20,5,6,'#68C858'); d.outline(OL)},
  'alignee:c0': d=>{ // 반듯한 도시
    sky(d,['#B8D8F8','#C8E0F8','#D8ECFA'],28);
    for(let i=0;i<5;i++){const x=24+i*8, h=12+((i*7)%3)*4; d.rect(x,28-h,6,h,['#4F8BF7','#2B5BE0','#7CA4FF'][i%3]); for(let y=28-h+2;y<26;y+=3){d.px(x+1,y,'#FFF4B0'); d.px(x+4,y,'#FFF4B0')}}
    d.rect(0,28,64,12,'#A8B0C0'); d.hline(0,63,28,'#C8D0DC'); for(let x=24;x<64;x+=6) d.hline(x,x+3,34,'#FFFFFF')},
  'alignee:c1': d=>{ // 곧게 뻗은 기찻길: 노을
    sky(d,['#F89870','#F8B080','#F8C898'],20); d.circ(44,18,5,'#FCE8A0');
    d.rect(0,20,64,20,'#88A860'); d.poly([[40,20],[46,20],[64,40],[28,40]],'#8A7A68');
    for(let i=0;i<8;i++){const y=21+i*2.5, w=2+i*2.4; d.hline(Math.round(43-w),Math.round(43+w),Math.round(y),'#6A4A30')}
    d.line(42,20,30,39,'#C8C8D0'); d.line(44,20,58,39,'#C8C8D0')},
  'alignee:c2': d=>{ // 정렬된 별자리 (오리온의 허리띠)
    sky(d,['#0E1430','#141A40','#1E2858'],30); stars(d,26,28);
    for(const [x,y] of [[34,14],[42,12],[50,10]]) d.stamp(x-2,y-2,['..w..','.wWw.','wWWWw','.wWw.','..w..'],{w:'#A8C4FF',W:'#FFFFFF'});
    d.line(34,14,50,10,'#4F6AA8'); d.px(30,4,'#F8A070'); d.px(54,22,'#A8C4FF');
    d.poly([[0,30],[22,26],[40,30],[64,27],[64,40],[0,40]],'#1A2240')},
};
