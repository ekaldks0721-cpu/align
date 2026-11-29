// 크리스마스 펫 2: 꼬마 요정(elf) · 진저브레드맨(gingerman) · 목도리 펭귄(scarfpeng) · 산타 할아버지(santaclaus)
// 기념품 32×32, 엽서 64×40 (펫은 왼쪽 아래 x6–21, y20–37에 서요)
const OL='#2A1A1A';
// 공통 소품
const snowGround=(d,y,c1='#F4F8FF',c2='#DCE6F6')=>{d.rect(0,y,64,40-y,c1); for(let yy=y+2;yy<40;yy+=3) for(let x=(yy*5)%9;x<64;x+=9) d.hline(x,x+2,yy,c2)};
const stars=(d,n,h,c='#FFF8C8')=>{for(let i=0;i<n;i++) d.px(d.ri(0,63),d.ri(0,h),i%3?'#9AA8D8':c)};
const gift=(d,x,y,w,h,c,c2,rb)=>{d.rect(x,y,w,h,c); d.vline(x+w-1,y,y+h-1,c2); d.hline(x,x+w-1,y+h-1,c2); const m=x+Math.floor(w/2); d.vline(m,y,y+h-1,rb); d.hline(x,x+w-1,y+Math.floor(h/3),rb); d.px(m-1,y-1,rb); d.px(m+1,y-1,rb); d.px(m-2,y-2,rb); d.px(m+2,y-2,rb)};

export default {
  // ───────── 꼬마 요정 ─────────
  // 요정 망치: 나무 자루, 빨간 머리, 금빛 띠
  'elf:s0': d=>{
    const W1='#C88848', W2='#A06830', W3='#E8B070', R1='#E03838', R2='#A82020', R3='#F87878', G='#F0C040';
    d.poly([[13,13],[17,13],[18,30],[12,30]],W1); d.vline(17,13,30,W2); d.vline(13,14,29,W3);
    for(let y=16;y<29;y+=4) d.hline(13,17,y,W2);
    d.rect(5,4,22,10,R1); d.rect(5,12,22,2,R2); d.rect(5,4,22,1,R3); d.rect(5,4,2,10,R3); d.rect(25,4,2,10,R2);
    d.rect(12,4,6,10,G); d.vline(17,4,13,'#C89820'); d.vline(12,4,13,'#F8E070');
    d.stamp(20,7,['.w.','www','.w.'],{w:'#FFFFFF'}); d.px(8,6,'#FFFFFF');
    d.rect(11,29,8,2,W2); d.outline(OL);
  },
  // 반짝이 리본: 커다란 금빛 나비 리본과 꼬리
  'elf:s1': d=>{
    const G1='#F0C040', G2='#C89020', G3='#FFE890', G4='#A87010';
    d.poly([[15,13],[3,5],[2,18],[15,17]],G1); d.poly([[17,13],[29,5],[30,18],[17,17]],G1);
    d.poly([[4,7],[13,13],[4,16]],G2); d.poly([[28,7],[19,13],[28,16]],G2);
    d.line(3,6,14,13,G3); d.line(29,6,18,13,G3);
    d.poly([[14,17],[10,30],[13,30],[16,19]],G1); d.poly([[18,17],[22,30],[19,30],[16,19]],G2);
    d.rect(13,12,6,6,G1); d.rect(13,12,6,1,G3); d.vline(18,12,17,G4);
    for(const [x,y] of [[6,3],[26,2],[29,22],[4,23],[24,27]]) d.stamp(x-1,y-1,['.s.','sSs','.s.'],{s:'#FFE890',S:'#FFFFFF'});
    d.outline(OL);
  },
  // 모자 방울: 금빛 종, 초록 리본 고리
  'elf:s2': d=>{
    const G1='#F0C040', G2='#C89020', G3='#FFF0A0', K='#6A4A10';
    d.circ(16,17,10,G1); d.rect(6,17,21,8,G1); d.circ(16,15,9,G1);
    for(let y=8;y<26;y++) for(let x=5;x<28;x++) if(d.get(x,y)===G1&&x>19) d.px(x,y,G2);
    d.ell(12,11,3,2,G3); d.px(10,14,G3);
    d.rect(5,24,23,2,G2); d.hline(6,26,24,'#E0A830');
    d.circ(16,26,3,K); d.px(15,25,'#A07830');
    d.stamp(12,1,['.gggg.','gg..gg','g....g','.gggg.'],{g:'#2E9A48'}); d.rect(14,5,4,2,'#2E9A48');
    d.hline(9,23,19,'#D8A020'); d.outline(OL);
  },
  // 산타 공방: 따뜻한 실내, 작업대 위 장난감, 벽에 걸린 망치, 창밖 눈
  'elf:c0': d=>{
    d.rect(0,0,64,40,'#8A5A3A'); for(let x=0;x<64;x+=8) d.vline(x,0,27,'#7A4A2E'); d.rect(0,28,64,12,'#6A3A22'); for(let x=0;x<64;x+=6) d.vline(x,28,39,'#5A2E1A'); d.hline(0,63,28,'#A06A42');
    d.rect(40,3,16,11,'#1E2858'); d.frame(39,2,18,13,'#4A2A18'); d.vline(47,3,13,'#4A2A18'); d.hline(40,55,8,'#4A2A18'); for(const [x,y] of [[42,5],[45,10],[51,4],[53,11],[49,7]]) d.px(x,y,'#FFFFFF'); d.rect(40,12,16,2,'#F4F8FF');
    for(let i=0;i<9;i++) d.px(4+i*7,1+(i%2),['#F84848','#F8D030','#48A8F8','#58D058'][i%4]); d.hline(0,63,1,'#2E6A3E');
    d.rect(24,20,40,4,'#C88848'); d.hline(24,63,20,'#E8B070'); d.rect(26,24,3,8,'#A06830'); d.rect(58,24,3,8,'#A06830');
    d.stamp(28,13,['..rr..','.rrrr.','rrwwrr','.rrrr.','..kk..','.kkkk.','kk..kk'],{r:'#E83838',w:'#FFFFFF',k:'#3A3A48'}); // 장난감 오뚝이
    d.rect(36,15,6,5,'#3E78E8'); d.rect(37,13,4,2,'#3E78E8'); d.px(38,12,'#F8D030'); d.px(37,19,'#2A2A2A'); d.px(41,19,'#2A2A2A'); // 장난감 자동차
    gift(d,45,15,6,5,'#58B048','#3A8A30','#F8D030'); gift(d,53,14,7,6,'#D858B8','#A83888','#FFFFFF');
    d.vline(10,6,14,'#C88848'); d.rect(8,4,5,3,'#E83838'); d.vline(17,7,14,'#C88848'); d.rect(15,5,5,3,'#888898'); // 벽에 걸린 망치
    d.rect(30,32,30,6,'#C83838'); d.hline(30,59,32,'#E85858'); // 바닥의 선물 포장지 두루마리
    d.circ(34,35,2,'#F8E0E0');
  },
  // 선물 창고: 천장까지 쌓인 선물 상자 탑, 사다리
  'elf:c1': d=>{
    d.grad(0,0,64,30,['#E8D8C0','#E0CCB0','#D8C0A0']); d.rect(0,30,64,10,'#B8A080'); for(let x=0;x<64;x+=8) d.hline(x,x+5,34,'#A08868'); d.hline(0,63,30,'#C8B090');
    for(let x=0;x<64;x+=16) d.vline(x,0,29,'#C8B090');
    const C=[['#E83838','#B02020','#F8D030'],['#3E78E8','#2858B0','#FFFFFF'],['#58B048','#3A8A30','#E83838'],['#F8D030','#C8A020','#3E78E8'],['#D858B8','#A83888','#FFFFFF']];
    let k=0; for(const [x0,cols] of [[26,5],[36,6],[46,6],[56,5]]) for(let j=0;j<cols;j++){const c=C[(k++)%5], w=8+(j%2), h=5; gift(d,x0+(j%2),29-(j+1)*h+(j?1:0),w,h,c[0],c[1],c[2])}
    d.vline(23,6,30,'#8A5A30'); d.vline(27,6,30,'#8A5A30'); for(let y=8;y<30;y+=4) d.hline(23,27,y,'#8A5A30'); // 사다리
    d.rect(0,0,64,2,'#A08868'); for(let i=0;i<6;i++) d.px(30+i*6,3,'#FFF0A0');
  },
  // 순록 마구간: 밤, 나무 마구간, 건초, 당근, 등불
  'elf:c2': d=>{
    d.grad(0,0,64,22,['#141A40','#1E2858','#2C3A70']); stars(d,24,18);
    d.circ(54,6,3,'#FFF4C8');
    d.poly([[22,12],[42,3],[63,12]],'#7A3A28'); d.poly([[22,12],[42,3],[42,5],[24,13]],'#F4F8FF'); d.poly([[42,3],[63,12],[63,13],[42,5]],'#E0E8F4');
    d.rect(24,12,40,18,'#A0603A'); for(let x=26;x<64;x+=4) d.vline(x,12,29,'#8A4E2E');
    d.rect(36,17,16,13,'#2A1A12'); d.frame(35,16,18,14,'#6A3A20'); d.line(36,17,51,29,'#6A3A20'); d.line(51,17,36,29,'#6A3A20');
    d.rect(37,24,14,6,'#E8C050'); for(let x=37;x<51;x+=2) d.px(x,23,'#F8D870'); // 건초
    d.stamp(55,15,['.y.','yYy','.y.','.k.'],{y:'#F8D860',Y:'#FFF8C0',k:'#3A2A1A'});
    d.poly([[30,27],[33,25],[34,26],[31,28]],'#F08828'); d.px(34,24,'#38A048'); d.px(35,23,'#38A048'); // 당근
    snowGround(d,30);
    for(const [x,y] of [[40,32],[44,33],[48,32],[52,33]]) d.rect(x,y,2,1,'#B8C8E0'); // 순록 발자국
  },

  // ───────── 진저브레드맨 ─────────
  // 설탕 지팡이: 빨강 하양 줄무늬
  'gingerman:s0': d=>{
    const R='#E03838', R2='#A82020', W='#FFFFFF', W2='#DDE4EE';
    const path=[]; for(let a=Math.PI;a>=0;a-=0.08) path.push([16+7*Math.cos(a),10-7*Math.sin(a)]); for(let y=10;y<=30;y+=0.5) path.push([23,y]);
    path.forEach(([x,y],i)=>{for(let dx=-2;dx<=2;dx++) for(let dy=-2;dy<=2;dy++) if(dx*dx+dy*dy<=5){const c=Math.floor((i+dx+dy)/5)%2?R:W; d.px(Math.round(x+dx),Math.round(y+dy),c)}});
    for(let y=12;y<31;y++){if(d.get(25,y)===R) d.px(25,y,R2); if(d.get(25,y)===W) d.px(25,y,W2)}
    d.px(10,8,'#FFFFFF'); d.outline(OL);
  },
  // 설탕 장식 짤주머니: 하얀 주머니와 금속 깍지, 짜낸 아이싱 물결
  'gingerman:s1': d=>{
    const B='#F4F4F8', B2='#C8CCD8', B3='#FFFFFF', M='#B8B8C8', M2='#888898';
    d.poly([[6,3],[22,3],[18,20],[12,20]],B); d.poly([[18,3],[22,3],[18,20],[16,20]],B2); d.line(8,4,13,18,B3);
    d.rect(5,1,18,3,'#E83838'); d.hline(5,22,1,'#F87878');
    d.poly([[12,20],[18,20],[16,25],[14,25]],M); d.vline(17,20,23,M2);
    for(let x=3;x<30;x++){const y=29+Math.round(Math.sin(x/1.6)); d.px(x,y,'#FFFFFF'); d.px(x,y+1,'#E0E6F0')} d.rect(14,25,2,3,'#FFFFFF');
    d.outline(OL);
  },
  // 초코칩 한 줌: 작은 종이 그릇에 담긴 초코칩
  'gingerman:s2': d=>{
    const C1='#6A3A1E', C2='#4A2410', C3='#9A5A30', P='#F4E8D0', P2='#D8C8A8';
    d.poly([[3,16],[29,16],[25,29],[7,29]],P); for(let x=5;x<28;x+=3) d.line(x,17,x+(x<16?1:-1),28,P2); d.hline(3,29,16,'#FFFFFF');
    const chips=[[8,12],[13,10],[18,11],[23,12],[11,14],[16,14],[21,14],[15,7],[26,15],[6,15]];
    chips.forEach(([x,y])=>{d.poly([[x-2,y+2],[x+2,y+2],[x,y-2]],C1); d.px(x+1,y+1,C2); d.px(x-1,y,C3)});
    d.poly([[26,24],[29,24],[27.5,21]],C1); d.outline(OL);
  },
  // 과자 마을: 낮, 진저브레드 집들, 막대 사탕 가로등, 사탕 길
  'gingerman:c0': d=>{
    d.grad(0,0,64,24,['#F8C8E0','#F8D8E8','#FCE8F0']); d.circ(10,6,4,'#FFFFFF'); d.circ(14,5,3,'#FFFFFF'); d.circ(48,4,3,'#FFFFFF'); d.circ(52,5,3,'#FFFFFF');
    const house=(x,y,w,h,roof)=>{d.rect(x,y,w,h,'#C8783A'); d.poly([[x-2,y],[x+w/2,y-7],[x+w+1,y]],roof); for(let i=0;i<w+3;i+=2) d.px(x-1+i,y,'#FFFFFF'); d.rect(x+w/2-2,y+h-6,4,6,'#8A4A20'); d.rect(x+2,y+3,3,3,'#F8E8A0'); d.rect(x+w-5,y+3,3,3,'#F8E8A0'); for(let i=0;i<w;i+=3) d.px(x+i,y+h-1,['#E83838','#58B048','#3E78E8'][i%3])};
    house(28,16,14,12,'#F878A8'); house(46,14,14,14,'#68C8F0'); house(56,20,8,8,'#F8D030');
    for(const x of [24,44]){d.vline(x,16,29,'#FFFFFF'); d.circ(x,14,3,'#E83838'); d.px(x-1,13,'#FFFFFF'); d.px(x+1,15,'#FFFFFF')}
    d.rect(0,28,64,12,'#F8F0D8'); for(let x=0;x<64;x+=4) d.rect(x,33,2,2,['#E83838','#58B048','#3E78E8','#F8D030'][(x/4)%4]); // 사탕 박힌 길
    d.hline(0,63,28,'#FFFFFF');
  },
  // 따뜻한 오븐 앞: 벽돌 오븐 속 불빛, 식힘망 위 쿠키
  'gingerman:c1': d=>{
    d.rect(0,0,64,40,'#F4D8B0'); for(let y=0;y<26;y+=6) for(let x=(y/6)%2*4;x<64;x+=8) d.px(x,y+3,'#E8C098');
    d.rect(0,28,64,12,'#B87848'); for(let x=0;x<64;x+=8) d.vline(x,28,39,'#A06838'); d.hline(0,63,28,'#D89868');
    d.rect(30,4,30,24,'#B04830'); for(let y=4;y<28;y+=3) for(let x=30+((y/3)%2)*3;x<60;x+=6) d.hline(x,x+4,y,'#C85A40');
    d.poly([[34,26],[34,14],[38,10],[52,10],[56,14],[56,26]],'#2A1410'); d.poly([[37,26],[37,16],[45,13],[53,16],[53,26]],'#F87828'); d.poly([[40,26],[42,18],[45,15],[48,18],[50,26]],'#F8C838'); d.poly([[43,26],[45,20],[47,26]],'#FFF0A0');
    d.rect(36,23,18,1,'#6A6A78');
    d.rect(22,20,12,1,'#888898'); for(let x=22;x<34;x+=2) d.px(x,21,'#888898'); d.vline(23,21,27,'#888898'); d.vline(32,21,27,'#888898');
    for(const x of [23,28]) d.stamp(x,17,['.cc.','cccc','.cc.'],{c:'#C8783A'});
    d.rect(2,6,10,8,'#9ACCE8'); d.frame(1,5,12,10,'#8A5A3A'); d.vline(6,6,13,'#8A5A3A'); // 창문
  },
  // 우유 강: 노을, 멀리 흐르는 하얀 우유 강, 쿠키 바위
  'gingerman:c2': d=>{
    d.grad(0,0,64,20,['#E87868','#F49A78','#F8BC88','#F8D8A8']); d.circ(46,16,5,'#FCE8A0');
    d.rect(0,20,64,20,'#88B060'); for(let x=0;x<64;x+=5) d.px(x,22+(x%3),'#A0C878');
    d.poly([[30,20],[64,20],[64,27],[46,25],[34,22]],'#F8F8F8'); d.poly([[64,27],[46,25],[40,40],[64,40]],'#F8F8F8'); d.hline(36,63,21,'#FFFFFF'); for(let i=0;i<5;i++) d.hline(46+i*3,48+i*3,30+i*2,'#E0E4EC');
    for(const [x,y,r] of [[36,30,3],[56,22,2],[30,36,2]]){d.circ(x,y,r,'#C8783A'); d.px(x,y,'#6A3A1E'); d.px(x-1,y+1,'#6A3A1E')}
    d.circ(8,14,4,'#5A8A48'); d.vline(8,18,21,'#7A5030'); d.circ(16,15,3,'#5A8A48'); d.vline(16,18,21,'#7A5030'); // 멀리서 본 나무 (펫 자리 위쪽)
  },

  // ───────── 목도리 펭귄 ─────────
  // 짝꿍 털장갑: 빨간 손모아장갑 한 쌍, 흰 줄무늬
  'scarfpeng:s0': d=>{
    const R='#E03838', R2='#A82020', R3='#F87878', W='#FFFFFF';
    const mit=(x,flip)=>{d.ell(x+5,14,5,8,R); d.ell(flip?x+11:x-1,14,2.5,3.5,R); d.rect(x,19,11,6,R); d.rect(x,25,11,4,W); for(let i=0;i<11;i+=2) d.px(x+i,26,'#DDE4EE'); d.hline(x+1,x+9,9,R3); d.vline(x+10,12,24,R2); d.hline(x+2,x+8,17,W); d.hline(x+2,x+8,21,W); d.px(x+5,19,'#F8D030')};
    mit(2,false); mit(19,true); d.line(13,26,19,26,'#C83838'); d.outline(OL);
  },
  // 얼린 생선 간식: 얼음 큐브 속 파란 생선
  'scarfpeng:s1': d=>{
    const I='#A8D8F0', I2='#78B8E0', I3='#E0F4FF', F='#4878C8', F2='#2E5498';
    d.rect(3,5,26,22,I); d.rect(3,5,26,2,I3); d.rect(3,5,2,22,I3); d.rect(27,5,2,22,I2); d.rect(3,25,26,2,I2);
    d.ell(15,16,8,4,F); d.poly([[22,16],[27,11],[27,21]],F); d.ell(15,18,6,2,F2); d.px(10,15,'#FFFFFF'); d.px(10,16,'#1A1A28');
    for(let i=0;i<4;i++) d.line(7+i*4,8,9+i*4,10,I3); d.px(24,22,I3); d.px(6,22,I3);
    d.rect(5,28,22,2,'#D8EAF8'); d.outline(OL);
  },
  // 눈송이 결정: 여섯 갈래 눈송이
  'scarfpeng:s2': d=>{
    const S='#A8D8F8', S2='#6AA8E8', W='#FFFFFF';
    for(let k=0;k<6;k++){const a=k*Math.PI/3, ex=16+13*Math.cos(a), ey=16+13*Math.sin(a); d.line(16,16,Math.round(ex),Math.round(ey),S);
      for(const t of [0.45,0.75]){const bx=16+13*t*Math.cos(a), by=16+13*t*Math.sin(a); for(const s of [-1,1]){const b=a+s*Math.PI/4; d.line(Math.round(bx),Math.round(by),Math.round(bx+4*Math.cos(b)),Math.round(by+4*Math.sin(b)),S)}}
      d.px(Math.round(ex),Math.round(ey),W)}
    d.circ(16,16,3,S2); d.circ(16,16,1,W); d.outline('#2A4A78');
  },
  // 빙하 미끄럼틀: 높은 빙하 비탈이 바다로 이어져요
  'scarfpeng:c0': d=>{
    d.grad(0,0,64,22,['#9AD2F4','#B8E0F8','#D4ECFA']);
    d.poly([[24,6],[34,2],[44,4],[50,10],[64,30],[64,40],[24,40]],'#E8F4FF'); d.poly([[34,2],[44,4],[50,10],[64,30],[64,34],[40,8]],'#B8D8F0');
    d.line(26,8,62,34,'#C8E4F8'); d.line(27,10,60,36,'#FFFFFF'); // 미끄럼 자국
    d.rect(0,30,64,10,'#3E78C8'); d.poly([[24,30],[64,30],[64,40],[24,40]],'#E8F4FF'); for(let x=2;x<24;x+=5) d.hline(x,x+2,33,'#7AA8E0');
    d.rect(0,24,24,6,'#F4F8FF'); d.hline(0,23,30,'#DCE6F6'); // 펫이 서는 눈밭
    for(const [x,y] of [[56,36],[52,38]]) d.stamp(x,y,['ww','ww'],{w:'#FFFFFF'}); d.circ(58,6,3,'#FCE890');
  },
  // 펭귄 무리: 다른 펭귄들이 옹기종기 모여 있어요 (뒤에서 본 모습)
  'scarfpeng:c1': d=>{
    d.grad(0,0,64,24,['#C8D8EE','#D8E4F2','#E8EEF8']); for(let i=0;i<20;i++) d.px(d.ri(0,63),d.ri(0,22),'#FFFFFF');
    d.poly([[0,18],[14,10],[26,16],[40,8],[56,14],[64,12],[64,26],[0,26]],'#B0C4E0'); snowGround(d,26);
    const peng=(x,y,s,sc)=>{d.ell(x,y,4*s,6*s,'#2A2E44'); d.ell(x,y+1,2.6*s,4.5*s,'#F8F8F8'); d.circ(x,y-6*s,3*s,'#2A2E44'); d.px(x+1,y-6*s,'#FFFFFF'); d.px(x+2,y-6*s+1,'#F8A030'); if(sc) d.hline(x-3,x+3,Math.round(y-3*s),sc); d.px(x-2,Math.round(y+6*s),'#F8A030'); d.px(x+2,Math.round(y+6*s),'#F8A030')};
    peng(30,26,1,'#3E78E8'); peng(38,25,1.1,null); peng(46,26,1,'#58B048'); peng(54,25,1.1,'#F8D030'); peng(34,30,1,null); peng(42,30,1.1,'#D858B8'); peng(50,30,1,null); peng(58,30,1,null);
  },
  // 남극 오로라: 밤하늘에 일렁이는 초록 커튼
  'scarfpeng:c2': d=>{
    d.grad(0,0,64,28,['#0E1430','#141A40','#1E2858']); stars(d,30,26);
    for(let x=0;x<64;x++){const y0=4+Math.round(4*Math.sin(x/7)+2*Math.sin(x/3)); const h=10+Math.round(3*Math.sin(x/5));
      for(let j=0;j<h;j++){const c=j<3?'#A8F8C8':j<7?'#58D890':'#2E9A70'; if((x+j)%3||j<6) d.px(x,y0+j,c)}}
    for(let x=10;x<64;x+=13) for(let j=0;j<6;j++) d.px(x+j%2,6+j,'#D8A8F8');
    d.poly([[24,26],[36,20],[48,24],[64,18],[64,30],[24,30]],'#3A4A7A'); snowGround(d,30,'#C4D0F0','#A4B4E0');
    d.poly([[40,30],[48,26],[56,30]],'#E8F0FF'); // 작은 얼음 언덕
  },

  // ───────── 산타 할아버지 ─────────
  // 착한 아이 명단: 아주 긴 두루마리, 체크 표시 줄
  'santaclaus:s0': d=>{
    const P='#F8F0D8', P2='#E0D0A8', P3='#C8B080', R='#C83838';
    d.rect(7,4,18,24,P); d.vline(24,4,27,P2); for(let y=7;y<26;y+=3){d.hline(12,22,y,P3); d.px(9,y,'#3AA850'); d.px(10,y-1,'#3AA850')}
    d.ell(16,4,10,2.5,P2); d.ell(16,4,10,1.2,P3); d.circ(6,4,2.5,'#A07040'); d.circ(26,4,2.5,'#A07040');
    d.poly([[7,27],[25,27],[27,30],[5,30]],P2); d.ell(16,30,11,2,P); d.circ(5,30,2,'#A07040'); d.circ(27,30,2,'#A07040');
    d.stamp(18,20,['.rr.','rrrr','rrrr','.rr.','.r.r'],{r:R}); d.px(19,21,'#F87878'); // 빨간 밀랍 도장
    d.outline(OL);
  },
  // 썰매 방울: 빨간 가죽 띠에 달린 금빛 방울 셋
  'santaclaus:s1': d=>{
    const G='#F0C040', G2='#C89020', G3='#FFF0A0', L='#A83030', L2='#7A2020', K='#5A3A08';
    for(let x=1;x<31;x++){const y=5+Math.round(5*Math.sin((x-1)/29*Math.PI)); d.rect(x,y,1,3,L); d.px(x,y+2,L2); if(x%4===0) d.px(x,y+1,'#F0C040')} // 가죽 띠와 징
    for(const [x,r] of [[7,5],[16,6],[25,5]]){const y=10+Math.round(5*Math.sin((x-1)/29*Math.PI))+r-1;
      for(let yy=-r;yy<=r;yy++) for(let xx=-r;xx<=r;xx++){const q=xx*xx+yy*yy; if(q<=r*r+r*0.6) d.px(x+xx,y+yy,(xx+yy)>r*0.5?G2:G)}
      d.px(x-r+2,y-r+2,G3); d.px(x-r+3,y-r+2,G3); d.px(x-r+2,y-r+3,G3);
      d.hline(x-r+1,x+r-1,y,G2); d.hline(x-2,x+2,y+2,K); d.px(x,y+3,K); d.px(x,y+1,K)} // 금빛 방울과 가운데 홈
    d.stamp(14,0,['.gg.','g..g','.gg.'],{g:'#2E9A48'}); d.outline(OL);
  },
  // 쿠키 접시: 다 먹고 남은 부스러기와 쿠키 하나, 빈 우유 잔
  'santaclaus:s2': d=>{
    const P='#F8F8F8', P2='#D8DCE8', P3='#3E78E8', C='#D89858', C2='#A86A30';
    d.ell(15,22,13,6,P2); d.ell(15,21,13,6,P); d.ell(15,21,10,4,'#EEF0F6'); d.ell(15,21,13,6,P); d.ell(15,21,9,3.5,'#F0F2F8');
    for(let a=0;a<6.28;a+=0.05) d.px(Math.round(15+12*Math.cos(a)),Math.round(21+5*Math.sin(a)),P3);
    d.circ(11,19,4,C); for(const [x,y] of [[10,18],[12,20],[13,17]]) d.px(x,y,C2); d.poly([[14,16],[16,18],[14,20]],'#F0F2F8'); // 한 입 베어 문 쿠키
    for(const [x,y] of [[18,22],[20,20],[16,24],[21,23],[8,23]]) d.px(x,y,C);
    d.rect(23,6,7,12,'#E8F4FF'); d.rect(23,6,7,1,'#FFFFFF'); d.vline(29,6,17,'#B8D0E8'); d.rect(24,15,5,2,'#FFFFFF'); d.ell(26.5,17.5,3.5,1,'#C8DCEC');
    d.outline(OL);
  },
  // 북극 산타 마을: 눈밭, 빨간 공방, 굴뚝 연기, 북극 표지판
  'santaclaus:c0': d=>{
    d.grad(0,0,64,22,['#B8D0EE','#C8DCF2','#DCE8F8']);
    d.poly([[0,20],[18,12],[34,18],[50,10],[64,16],[64,26],[0,26]],'#E8F0FA');
    d.rect(30,12,24,14,'#C83838'); d.poly([[28,12],[42,3],[56,12]],'#2E6A3E'); d.poly([[28,12],[42,3],[42,5],[30,13]],'#FFFFFF'); d.poly([[42,3],[56,12],[56,13],[42,5]],'#E0E8F4');
    d.rect(48,4,3,6,'#8A4A3A'); for(const [x,y] of [[49,2],[50,0],[48,-1]]) d.px(x,y<0?0:y,'#D8E0EC');
    d.rect(34,16,4,4,'#F8D860'); d.rect(46,16,4,4,'#F8D860'); d.rect(40,19,4,7,'#6A3A22'); d.stamp(40,14,['.gg.','g..g','.gR.'],{g:'#2E8A48',R:'#E83838'});
    for(let i=0;i<12;i++) d.px(30+i*2,12+(i%2),['#F84848','#F8D030','#48A8F8','#58D058'][i%4]);
    snowGround(d,26);
    d.vline(58,18,32,'#E8E8E8'); for(let y=18;y<32;y+=2) d.px(58,y,'#E83838'); d.circ(58,17,1,'#F8D030'); // 북극점 기둥
    d.rect(24,22,2,10,'#8A5A30'); d.rect(21,21,8,3,'#C88848'); d.px(28,22,'#C88848'); // 표지판
  },
  // 썰매 시험 운전: 밤하늘, 큰 달, 썰매가 남긴 반짝이 꼬리
  'santaclaus:c1': d=>{
    d.grad(0,0,64,32,['#0E1430','#141A40','#1E2858','#2C3A70']); stars(d,34,30);
    d.circ(46,12,8,'#FFF4C8'); d.circ(49,10,2,'#E8DCA8'); d.circ(43,15,1,'#E8DCA8');
    for(let x=6;x<40;x++){const y=24-Math.round((x-6)*0.35)+Math.round(Math.sin(x/3)); if(x%2) d.px(x,y,'#F8E070'); if(x%5===0) d.px(x,y-1,'#FFFFFF')}
    d.stamp(38,6,['k...k..........','.kk.kkkkk......','..kkkkkkkk.kk..','...k..k.kkkkkkk','..........kk.k.'],{k:'#0A0E24'}); // 달 앞을 지나는 썰매 그림자
    d.poly([[0,32],[20,28],[40,31],[64,27],[64,40],[0,40]],'#C4D0F0'); for(let x=2;x<64;x+=7) d.hline(x,x+2,35,'#A4B4E0');
    d.poly([[50,30],[56,22],[62,30]],'#1E4A34'); d.poly([[52,26],[56,19],[60,26]],'#1E4A34'); d.px(56,18,'#F8D838');
  },
  // 굴뚝 연습: 실내 벽난로, 걸린 양말, 굴뚝에서 떨어진 그을음
  'santaclaus:c2': d=>{
    d.rect(0,0,64,30,'#3A5A48'); for(let x=0;x<64;x+=6) d.vline(x,0,29,'#33503F'); d.rect(0,30,64,10,'#8A5A3A'); for(let x=0;x<64;x+=8) d.vline(x,30,39,'#7A4A2E'); d.hline(0,63,30,'#A06A42');
    d.rect(30,6,30,24,'#B84838'); for(let y=6;y<30;y+=3) for(let x=30+((y/3)%2)*3;x<60;x+=6) d.hline(x,x+4,y,'#C85A48');
    d.rect(28,4,34,3,'#E8D8C0'); d.hline(28,61,4,'#FFFFFF');
    d.rect(36,14,18,16,'#1A100C'); d.poly([[38,30],[40,22],[44,19],[46,23],[48,18],[51,24],[52,30]],'#F87828'); d.poly([[41,30],[44,24],[46,27],[48,23],[50,30]],'#F8D038');
    d.rect(37,28,16,2,'#6A3A22'); d.hline(36,53,14,'#3A2A20');
    for(const [x,c,t] of [[32,'#E83838','#FFFFFF'],[45,'#3AA850','#FFFFFF'],[56,'#3E78E8','#FFFFFF']]){d.rect(x,7,4,6,c); d.rect(x,7,4,1,t); d.rect(x-2,11,4,2,c); d.px(x-2,12,c)}
    for(const [x,y] of [[42,33],[46,35],[50,32],[38,34]]) d.px(x,y,'#3A3A3A'); d.rect(44,31,3,1,'#555560'); // 그을음
    d.rect(4,4,14,10,'#1E2858'); d.frame(3,3,16,12,'#6A4A30'); d.vline(10,4,13,'#6A4A30'); for(const [x,y] of [[6,6],[14,9],[8,11]]) d.px(x,y,'#FFFFFF'); // 창밖 눈
  },
};
