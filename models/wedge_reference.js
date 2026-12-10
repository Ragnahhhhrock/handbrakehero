// Original mid-engined rally wedge ("Kestrel"): teal body, burnt-orange sills and stripes, cream roof. No sponsor marks.
function wedgeGeo(){
  const B=C('#0f6b73'),O=C('#ff7a1a'),CR=C('#f1e7cf'),K=C('#14161b'),GL=C('#1b2748'),L=C('#fff6a8'),R=C('#c8202a'),S=C('#8d8a96'),b=new Bld(0,0);
  // sills and lower tub
  b.add(T.box,MX(0,.1,.05,1.82,.2,3.5),O);b.add(T.box,MX(0,.28,.05,1.78,.38,3.7),B);
  // long low wedge nose, pitched down to the front lip
  b.add(T.box,MX(0,.56,-1.45,1.74,.12,1.35,0,-.12),B);b.add(T.box,MX(0,.665,-1.45,.4,.03,1.35,0,-.12),O);
  b.add(T.box,MX(-.34,.665,-1.45,.1,.03,1.35,0,-.12),CR);b.add(T.box,MX(.34,.665,-1.45,.1,.03,1.35,0,-.12),CR);
  // front bumper, splitter and intake
  b.add(T.box,MX(0,.06,-2.0,1.84,.2,.3),K);b.add(T.box,MX(0,.3,-2.02,1.2,.18,.12),K);b.add(T.box,MX(0,.05,-2.08,1.86,.05,.2),O);
  // cab-forward greenhouse: raked screen, tapered glass, cream roof
  b.add(T.frus4,MX(0,.62,-.5,1.56,.62,1.7),GL);b.add(T.box,MX(0,1.22,-.5,1.02,.07,.95),CR);b.add(T.box,MX(0,1.28,-.5,.3,.02,.7),O);
  b.add(T.box,MX(0,1.03,.36,1.3,.04,.91,0,.53),GL);
  // rear: sail panels into a louvred engine deck and ducktail
  b.add(T.frus4,MX(0,.62,.75,1.62,.34,1.2),B);b.add(T.box,MX(0,.6,1.2,1.72,.2,1.6),B);
  [.5,.72,.94,1.16,1.38].forEach((z,i)=>b.add(T.box,MX(0,.79,z,1.3,.03,.1),i%2?O:K));
  b.add(T.box,MX(0,.8,1.78,1.76,.08,.42,0,.08),CR);b.add(T.box,MX(0,.73,1.62,.8,.07,.5),K);
  // tail panel, bumper, lamps
  b.add(T.box,MX(0,.3,1.93,1.78,.42,.14),K);b.add(T.box,MX(0,.1,2.0,1.82,.2,.18),B);
  [-.55,.55].forEach(x=>{b.add(T.box,MX(x,.46,2.02,.5,.12,.06),R);b.add(T.box,MX(x,.34,2.02,.22,.08,.06),O)});
  // haunches and arches
  [-1.2,1.2].forEach(z=>[-1,1].forEach(sx=>{b.add(T.box,MX(sx*.96,.3,z,.2,.42,1.0),B);b.add(T.box,MX(sx*.86,.54,z,.06,.12,.9),K)}));
  // door stripe, number panel, mudflaps, mirrors
  [-1,1].forEach(s=>{b.add(T.box,MX(s*.905,.5,-.05,.02,.1,1.25),O);b.add(T.box,MX(s*.906,.32,-.35,.02,.24,.3),CR);
    b.add(T.box,MX(s*.92,.04,1.68,.04,.34,.38),S);b.add(T.box,MX(s*.95,.76,-.95,.16,.1,.14),K)});
  // pop-up style headlamps on the bonnet edge, driving lamps in the bumper
  [-.58,.58].forEach(x=>{b.add(T.box,MX(x,.58,-1.9,.34,.14,.1),K);b.add(T.box,MX(x,.6,-1.96,.28,.1,.06),L)});
  [-.22,.22].forEach(x=>b.add(T.box,MX(x,.3,-2.1,.22,.12,.06),L));
  return b.geo()}
