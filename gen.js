/* Fresh questions built on the spot for Mathematics, Physics and Chemistry.
   Each maker returns [question, correct, wrong, wrong, wrong, explanation]. */
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const P = arr => arr[R(0, arr.length - 1)];
const N = x => String(Math.round(x * 1000) / 1000).replace('-', '−');
function nums(correct, unit = '', extra = [], prefix = '') {
  const fmt = v => prefix + N(v) + unit;
  const set = [fmt(correct)];
  const pool = [...extra, correct + 1, correct - 1, correct * 2, correct + 10, correct / 2, correct + 2, correct + 5, correct - 2];
  for (const v of pool) {
    if (set.length === 4) break;
    if (Number.isFinite(v) && (correct < 0 || v > 0) && !set.includes(fmt(v))) set.push(fmt(v));
  }
  return set;
}
const mk = (q, opts, e) => [q, ...opts, e];
const GEN = [];
function gen(subject, topic, aliases, ...makers) { GEN.push({ subject, topic, aliases, makers }); }

gen('Mathematics','Linear equations',['simple equations','algebra','linear equation'],
  () => { const x=R(2,15), a=R(2,9), b=R(1,20); return mk(`Solve ${a}x + ${b} = ${a*x+b}.`, nums(x), `Subtract ${b}, then divide by ${a}: x = ${x}.`); },
  () => { const x=R(2,12), a=R(5,9), c=R(2,4), b=R(1,15); const d=(a-c)*x+b; return mk(`If ${a}x + ${b} = ${c}x + ${d}, find x.`, nums(x), `${a-c}x = ${d-b}, so x = ${x}.`); });
gen('Mathematics','Quadratic equations',['quadratic','factorisation','quadratic equation','roots of equations'],
  () => { const p=R(1,6), q=p+R(1,5); const s=(a,b)=>`x = ${a} or ${b}`; return mk(`Solve x² − ${p+q}x + ${p*q} = 0.`, [s(p,q), s('−'+p,'−'+q), s(p+1,q-1===p+1?q+1:q-1), s(1,p*q+1)], `Factorise: (x − ${p})(x − ${q}) = 0.`); },
  () => { const p=R(1,7), q=R(2,9); return mk(`Find the sum of the roots of x² − ${p+q}x + ${p*q} = 0.`, nums(p+q,'',[-(p+q), p*q]), `Sum of roots = −b/a = ${p+q}.`); },
  () => { const p=R(2,7), q=R(2,9); return mk(`Find the product of the roots of x² + ${p+q}x + ${p*q} = 0.`, nums(p*q,'',[-(p*q), p+q]), `Product of roots = c/a = ${p*q}.`); });
gen('Mathematics','Simultaneous equations',['simultaneous equation','simultaneous linear equations'],
  () => { const x=R(3,12), y=R(1,x-1); return mk(`If x + y = ${x+y} and x − y = ${x-y}, find x.`, nums(x,'',[y, x+y]), `Adding the equations gives 2x = ${2*x}.`); });
gen('Mathematics','Indices',['index','laws of indices','powers','exponents'],
  () => { const b=P([2,3,5]), m=R(2,4), n=R(1,3); return mk(`Simplify ${b}^${m} × ${b}^${n}.`, [`${b}^${m+n}`,`${b}^${m+n-1}`,`${b*b}^${m+n}`,`${b}^${m+n+1}`], `Add the powers when the bases are the same.`); },
  () => { const b=P([2,3,4,5]), n=R(2,4); return mk(`If ${b}^x = ${b**n}, find x.`, nums(n,'',[b**n/b]), `${b**n} = ${b}^${n}.`); });
gen('Mathematics','Logarithms',['logarithm','logs','log'],
  () => { const b=P([2,3,5,10]), n=R(2,b===10?5:4); return mk(`Evaluate the logarithm of ${b**n} to base ${b}.`, nums(n,'',[b]), `${b} raised to the power ${n} gives ${b**n}.`); });
gen('Mathematics','Percentages',['percentage','percent','profit and loss'],
  () => { const p=P([5,10,15,20,25,30,40]), n=R(2,20)*40; return mk(`What is ${p}% of ${n}?`, nums(n*p/100), `${p}/100 × ${n} = ${N(n*p/100)}.`); },
  () => { const c=R(4,30)*100, p=P([10,20,25,50]); const s=c*(100+p)/100; return mk(`A trader buys an item for ₦${c} and sells it for ₦${s}. Find the percentage profit.`, nums(p,'%',[p+5,p-5]), `Profit ÷ cost × 100 = ${s-c}/${c} × 100 = ${p}%.`); });
gen('Mathematics','Simple interest',['interest'],
  () => { const p=R(2,40)*500, r=P([4,5,8,10]), t=R(2,5); const i=p*r*t/100; return mk(`Find the simple interest on ₦${p} at ${r}% per annum for ${t} years.`, nums(i,'',[p+i, i/t],'₦'), `I = PRT/100 = ₦${N(i)}.`); });
gen('Mathematics','Probability',['chance'],
  () => { const r=R(2,7), b=R(2,7); return mk(`A bag holds ${r} red and ${b} blue balls. One is picked at random. What is the probability it is red?`, [`${r}/${r+b}`,`${b}/${r+b+1}`,`${r}/${r+b+2}`,`1/${r+b}`], `Favourable ÷ total = ${r}/${r+b}.`); });
gen('Mathematics','Sequences and series',['arithmetic progression','geometric progression','ap','gp','sequence','series','progression'],
  () => { const a=R(1,9), d=R(2,7), n=R(8,20); const t=a+(n-1)*d; return mk(`Find the ${n}th term of the AP ${a}, ${a+d}, ${a+2*d}, …`, nums(t,'',[t+d, t-d]), `Tn = a + (n − 1)d = ${t}.`); },
  () => { const a=R(1,5), r=P([2,3]), n=R(4,6); const t=a*r**(n-1); return mk(`Find the ${n}th term of the GP ${a}, ${a*r}, ${a*r*r}, …`, nums(t,'',[t*r, t/r]), `Tn = ar^(n − 1) = ${t}.`); });
gen('Mathematics','Statistics',['mean','median','mode','average','range'],
  () => { const m=R(6,20), d=R(1,4), e=R(1,3); const s=[m-d,m+d,m-e,m+e,m]; return mk(`Find the mean of ${s.join(', ')}.`, nums(m), `Sum ${5*m} ÷ 5 = ${m}.`); },
  () => { const a=R(2,8), s=[a+9,a,a+5,a+2,a+7]; return mk(`Find the median of ${s.join(', ')}.`, nums(a+5,'',[a+2,a+7]), `In order, the middle value is ${a+5}.`); });
gen('Mathematics','Mensuration and geometry',['geometry','mensuration','circle','area','pythagoras','triangle','angles','perimeter'],
  () => { const r=P([7,14,21,28]); return mk(`Find the area of a circle of radius ${r} cm. (π = 22/7)`, nums(22*r*r/7,' cm²',[44*r/7]), `A = πr² = ${22*r*r/7} cm².`); },
  () => { const [a,b,c]=P([[3,4,5],[5,12,13],[8,15,17],[7,24,25]]), k=R(1,3); return mk(`The two shorter sides of a right-angled triangle are ${a*k} cm and ${b*k} cm. Find the hypotenuse.`, nums(c*k,' cm',[(a+b)*k]), `Pythagoras: √(${a*k}² + ${b*k}²) = ${c*k} cm.`); },
  () => { const n=P([5,6,8,9,10,12]); const s=(n-2)*180; return mk(`Find the sum of the interior angles of a ${n}-sided polygon.`, nums(s,'°',[s+180,s-180,n*180]), `(n − 2) × 180° = ${s}°.`); });

gen('Physics','Motion',['speed','velocity','acceleration','equations of motion','linear motion','kinematics'],
  () => { const s=R(5,30), t=R(4,20); return mk(`A car covers ${s*t} m in ${t} s at constant speed. Find its speed.`, nums(s,' m/s'), `Speed = distance ÷ time = ${s} m/s.`); },
  () => { const u=R(0,10), a=R(2,5), t=R(3,10); const v=u+a*t; return mk(`A body moving at ${u} m/s accelerates at ${a} m/s² for ${t} s. Find its final velocity.`, nums(v,' m/s',[a*t+2*u+3]), `v = u + at = ${v} m/s.`); },
  () => { const a=R(2,6), t=R(2,8); const s=a*t*t/2; return mk(`A body starts from rest with acceleration ${a} m/s². How far does it travel in ${t} s?`, nums(s,' m',[a*t, a*t*t]), `s = ½at² = ${N(s)} m.`); });
gen('Physics',"Newton's laws of motion",['newton','newtons law','force','laws of motion'],
  () => { const m=R(2,25), a=R(2,9); return mk(`What force gives a ${m} kg mass an acceleration of ${a} m/s²?`, nums(m*a,' N',[m+a]), `F = ma = ${m*a} N.`); },
  () => { const m=R(2,20); return mk(`Find the weight of a ${m} kg mass where g = 10 m/s².`, nums(m*10,' N',[m, m*100]), `W = mg = ${m*10} N.`); });
gen('Physics','Momentum',['impulse','collision','linear momentum'],
  () => { const m=R(2,15), v=R(3,20); return mk(`Find the momentum of a ${m} kg body moving at ${v} m/s.`, nums(m*v,' kg m/s',[m+v]), `p = mv = ${m*v} kg m/s.`); });
gen('Physics','Work, energy and power',['work','energy','power','kinetic energy','potential energy'],
  () => { const f=R(5,50), d=R(2,15); return mk(`A force of ${f} N moves an object ${d} m in its direction. Find the work done.`, nums(f*d,' J',[f+d]), `W = F × d = ${f*d} J.`); },
  () => { const m=R(1,10)*2, v=R(2,12); const k=m*v*v/2; return mk(`Find the kinetic energy of a ${m} kg mass moving at ${v} m/s.`, nums(k,' J',[m*v, m*v*v]), `KE = ½mv² = ${k} J.`); },
  () => { const p=R(5,40)*10, t=R(2,12); return mk(`A machine does ${p*t} J of work in ${t} s. Find its power.`, nums(p,' W'), `Power = work ÷ time = ${p} W.`); });
gen('Physics','Electricity',["ohm's law",'ohms law','current','resistance','circuits','electric circuit','voltage'],
  () => { const i=R(2,9), r=R(3,20); return mk(`A current of ${i} A flows through a ${r} Ω resistor. Find the potential difference.`, nums(i*r,' V',[i+r]), `V = IR = ${i*r} V.`); },
  () => { const a=R(2,12), b=R(3,15); return mk(`Find the total resistance of ${a} Ω and ${b} Ω resistors in series.`, nums(a+b,' Ω',[a*b/(a+b), a*b]), `In series, resistances add.`); },
  () => { const v=P([12,24,110,220]), i=R(2,8); return mk(`An appliance draws ${i} A from a ${v} V supply. What is its power?`, nums(v*i,' W',[v/i]), `P = IV = ${v*i} W.`); });
gen('Physics','Density and pressure',['density','pressure','fluids'],
  () => { const d=R(2,12), v=R(5,40); return mk(`An object of mass ${d*v} g has volume ${v} cm³. Find its density.`, nums(d,' g/cm³'), `Density = mass ÷ volume = ${d} g/cm³.`); },
  () => { const a=R(2,10), p=R(5,60)*10; return mk(`A force of ${a*p} N acts on an area of ${a} m². Find the pressure.`, nums(p,' Pa',[a*p*a]), `Pressure = force ÷ area = ${p} Pa.`); });
gen('Physics','Waves',['wave','sound','frequency','wavelength','light'],
  () => { const f=R(5,50)*10, l=R(2,8); return mk(`A wave has frequency ${f} Hz and wavelength ${l} m. Find its speed.`, nums(f*l,' m/s',[f/l]), `v = fλ = ${f*l} m/s.`); },
  () => { const f=P([2,4,5,10,20,25,50]); return mk(`A wave has frequency ${f} Hz. Find its period.`, nums(1/f,' s',[f, 10/f, 1/(2*f)]), `T = 1/f = ${N(1/f)} s.`); });

const ELEMENTS=[['Hydrogen',1,1],['Helium',2,4],['Lithium',3,7],['Carbon',6,12],['Nitrogen',7,14],['Oxygen',8,16],['Fluorine',9,19],['Neon',10,20],['Sodium',11,23],['Magnesium',12,24],['Aluminium',13,27],['Phosphorus',15,31],['Sulphur',16,32],['Potassium',19,39],['Calcium',20,40]];
gen('Chemistry','Atomic structure',['atom','atoms','protons neutrons electrons','isotopes','electronic configuration'],
  () => { const [n,z,a]=P(ELEMENTS.slice(2)); return mk(`${n} has atomic number ${z} and mass number ${a}. How many neutrons does its atom have?`, nums(a-z,'',[z,a,a+z]), `Neutrons = mass number − atomic number = ${a-z}.`); },
  () => { const [n,z]=P(ELEMENTS); return mk(`How many electrons are in a neutral atom of ${n.toLowerCase()} (atomic number ${z})?`, nums(z,'',[z+8, z*2]), `A neutral atom has as many electrons as protons: ${z}.`); });
gen('Chemistry','Mole concept',['mole','moles','molar mass','stoichiometry'],
  () => { const [name,m]=P([['water (H₂O)',18],['carbon dioxide (CO₂)',44],['sodium hydroxide (NaOH)',40],['calcium carbonate (CaCO₃)',100],['glucose (C₆H₁₂O₆)',180]]), n=R(2,6); return mk(`How many moles are in ${m*n} g of ${name}? (Molar mass ${m} g/mol)`, nums(n), `Moles = mass ÷ molar mass = ${n}.`); },
  () => { const n=R(2,8); return mk(`What volume does ${n} mol of a gas occupy at s.t.p.? (Molar volume 22.4 dm³)`, nums(n*22.4,' dm³',[22.4/n, 22.4+n]), `Volume = moles × 22.4 = ${N(n*22.4)} dm³.`); });
gen('Chemistry','Gas laws',["boyle's law","charles law",'boyle','charles','gases'],
  () => { const p=R(2,6), v=R(3,12)*p*2; return mk(`A gas occupies ${v} cm³ at ${p} atm. What is its volume at ${2*p} atm, temperature constant?`, nums(v/2,' cm³',[v*2, v]), `Boyle's law: P₁V₁ = P₂V₂.`); },
  () => { const v=R(2,20)*10, t=P([200,250,300,400]); return mk(`A gas has volume ${v} cm³ at ${t} K. Find its volume at ${2*t} K, pressure constant.`, nums(v*2,' cm³',[v/2, v]), `Charles' law: V is proportional to absolute temperature.`); });
gen('Chemistry','Acids, bases and salts',['acid','acids','base','bases','salts','ph','neutralisation'],
  () => { const n=R(1,6); return mk(`A solution has a hydrogen ion concentration of 10^−${n} mol/dm³. What is its pH?`, nums(n,'',[14-n, n+7]), `pH = −log[H⁺] = ${n}.`); });

function addStatic(topicName, aliases, text) {
  text.trim().split('\n').forEach(l => {
    const [q,a,b,c,d,e] = l.split('|');
    BANK.push({ subject:'Chemistry', topic:topicName, aliases, q, options:[a,b,c,d], e, source:'Question bank' });
  });
}
addStatic('Acids, bases and salts',['acid','acids','base','salts','ph','neutralisation'],`
Which of these turns blue litmus paper red?|Dilute hydrochloric acid|Sodium hydroxide solution|Distilled water|Sodium chloride solution|Acids turn blue litmus red.
The reaction between an acid and a base to give salt and water is|neutralisation|oxidation|hydrolysis|sublimation|H⁺ and OH⁻ combine to form water.
A soluble base is called|an alkali|an acid salt|an indicator|a buffer|Alkalis dissolve in water.
The pH of a neutral solution at 25°C is|7|0|14|1|Neutral solutions have equal H⁺ and OH⁻.`);
addStatic('Periodic table',['periodic','elements','groups and periods'],`
Elements in the same group have the same number of|outermost electrons|neutrons|shells|nucleons|This gives them similar chemical properties.
The noble gases are found in group|0 (18)|1|2|17|They have stable outer shells.
The elements of group 17 are known as|halogens|alkali metals|noble gases|alkaline earth metals|Examples are chlorine and bromine.
Across a period, atomic radius generally|decreases|increases|stays constant|doubles|Greater nuclear charge pulls electrons closer.
Which of these is an alkali metal?|Potassium|Calcium|Iron|Chlorine|Potassium is in group 1.
The modern periodic table is arranged in order of|atomic number|mass number|density|date of discovery|Atomic number gives the order.`);
addStatic('Chemical bonding',['bonding','ionic bond','covalent bond','bonds'],`
The bond formed by transfer of electrons is|ionic|covalent|metallic|hydrogen|One atom gives and another accepts electrons.
A covalent bond involves|sharing of electrons|transfer of protons|loss of neutrons|sharing of nuclei|Each atom contributes to a shared pair.
Which compound is ionic?|Sodium chloride|Methane|Water|Carbon dioxide|Na⁺ and Cl⁻ are held by electrostatic attraction.
The bonding in copper wire is|metallic|ionic|covalent|dative|Positive ions sit in a sea of electrons.
The type of bond in a chlorine molecule is|covalent|ionic|metallic|hydrogen|Two chlorine atoms share a pair of electrons.
The attraction between water molecules is mainly due to|hydrogen bonding|ionic bonding|metallic bonding|nuclear forces|It gives water a high boiling point.`);
addStatic('Separation techniques',['separation','separation of mixtures','distillation','filtration'],`
Which method separates an insoluble solid from a liquid?|Filtration|Simple distillation|Chromatography|Sublimation|The solid stays on the filter paper.
Crude oil is separated into fractions by|fractional distillation|filtration|decantation|magnetisation|The fractions boil at different temperatures.
The dyes in ink can be separated by|chromatography|sieving|evaporation|crystallisation|Dyes travel at different rates.
A mixture of sand and iodine can be separated by|sublimation|filtration alone|decantation|centrifugation|Iodine turns directly to vapour on heating.
Two immiscible liquids are separated using a|separating funnel|Liebig condenser|filter paper|magnet|The denser liquid is run off first.
Pure water is obtained from salt solution by|distillation|filtration|decantation|sieving|Water boils off and is condensed.`);
