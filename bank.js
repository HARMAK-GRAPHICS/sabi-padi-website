/* SabiPadi mock question bank.
   Line format: question | correct answer | wrong | wrong | wrong | explanation
   Options are shuffled when a session is built. Replace with a backend bank later. */
const BANK = [];
function add(subject, topic, aliases, text) {
  text.trim().split('\n').forEach(line => {
    const [q, a, b, c, d, e] = line.split('|').map(s => s.trim());
    BANK.push({ subject, topic, aliases, q, options: [a, b, c, d], e, source: 'Question bank' });
  });
}

/* ---------------- Biology ---------------- */
add('Biology','Cell structure',['cell','organelles','the cell'],`
Which organelle is the main site of aerobic respiration?|Mitochondrion|Ribosome|Golgi body|Lysosome|Mitochondria release energy from glucose in the form of ATP.
Which structure is found in a plant cell but not in an animal cell?|Cellulose cell wall|Cell membrane|Nucleus|Cytoplasm|Plant cells have a rigid cellulose wall outside the membrane.
Proteins are assembled in the cell at the|ribosomes|vacuoles|centrioles|lysosomes|Ribosomes join amino acids in the order carried by messenger RNA.
The organelle that contains digestive enzymes is the|lysosome|nucleolus|chloroplast|ribosome|Lysosomes break down worn-out parts and foreign material.
The cell membrane is best described as|selectively permeable|fully permeable|impermeable|made of cellulose|It lets some substances through and keeps others out.
Which of these organisms is made of a single cell?|Amoeba|Hydra|Earthworm|Moss|Amoeba carries out every life process within one cell.
The movement of water across a selectively permeable membrane is called|osmosis|diffusion of solute|plasmolysis|active transport|Water moves from a dilute solution to a more concentrated one.
The genetic material of a eukaryotic cell is mainly found in the|nucleus|cell wall|vacuole|Golgi body|Chromosomes carrying DNA are enclosed in the nucleus.
`);
add('Biology','Photosynthesis',['photosynthesis in plants','plant nutrition','chlorophyll'],`
Which gas do green plants absorb during photosynthesis?|Carbon dioxide|Oxygen|Nitrogen|Hydrogen|Carbon dioxide is combined with water to form glucose.
The green pigment that traps light energy is|chlorophyll|haemoglobin|xanthophyll|melanin|Chlorophyll in the chloroplasts absorbs light energy.
The oxygen released in photosynthesis comes from|water|carbon dioxide|glucose|chlorophyll|Light splits water molecules, releasing oxygen.
The light-independent stage of photosynthesis takes place in the|stroma|grana|cell wall|mitochondria|Carbon dioxide is fixed into sugar in the stroma.
Which reagent is used to test a leaf for starch?|Iodine solution|Lime water|Benedict's solution|Millon's reagent|Iodine turns blue-black when starch is present.
Water needed for photosynthesis is transported to leaves through the|xylem|phloem|cambium|cortex|Xylem vessels carry water and mineral salts upward.
Gases enter and leave a leaf mainly through the|stomata|root hairs|lenticels of the root|cuticle|Stomata are pores, mostly on the lower surface of the leaf.
Why is a plant kept in darkness before a starch test experiment?|To use up stored starch|To kill the leaf|To increase chlorophyll|To close the xylem|A destarched leaf shows that any starch found was newly made.
`);
add('Biology','Digestion and nutrition',['digestion','digestive system','nutrition','enzymes','food classes'],`
Which enzyme in saliva begins the digestion of starch?|Ptyalin (salivary amylase)|Pepsin|Lipase|Trypsin|Salivary amylase breaks starch down to maltose.
Protein digestion begins in the|stomach|mouth|large intestine|oesophagus|Pepsin in gastric juice acts on proteins in acidic conditions.
Bile is produced by the|liver|pancreas|gall bladder|stomach|The liver makes bile; the gall bladder only stores it.
Most absorption of digested food occurs in the|ileum|stomach|colon|duodenum|The ileum is long and lined with villi, giving a large surface area.
Deficiency of vitamin C causes|scurvy|rickets|beriberi|night blindness|Vitamin C is needed for healthy gums and connective tissue.
Kwashiorkor results mainly from a lack of|protein|iron|iodine|vitamin A|Children with too little protein develop swelling and poor growth.
The final products of protein digestion are|amino acids|fatty acids|simple sugars|glycerol|Proteins are chains of amino acids.
Iodine deficiency in the diet causes|goitre|anaemia|scurvy|rickets|The thyroid gland enlarges when iodine is lacking.
`);
add('Biology','Genetics',['heredity','variation','dna','genes','inheritance'],`
Who is regarded as the father of genetics?|Gregor Mendel|Charles Darwin|Robert Hooke|Louis Pasteur|Mendel's pea experiments established the laws of inheritance.
An organism with two different alleles for a trait is|heterozygous|homozygous|haploid|recessive|Hetero means different.
How many chromosomes are in a normal human body cell?|46|23|44|48|There are 23 pairs; gametes carry only 23.
The observable characteristics of an organism make up its|phenotype|genotype|allele|karyotype|Phenotype is what you can see; genotype is the gene makeup.
In a cross between two heterozygous tall plants (Tt x Tt), the chance of a short offspring is|1/4|1/2|3/4|0|Only tt is short, one of the four combinations.
Which base pairs with adenine in DNA?|Thymine|Guanine|Cytosine|Uracil|In DNA, A pairs with T and G pairs with C.
A sex-linked disorder in humans is|haemophilia|malaria|goitre|cholera|The gene for haemophilia is carried on the X chromosome.
The sex chromosomes of a human male are|XY|XX|YY|XO|The Y chromosome from the father determines a male child.
`);
add('Biology','Ecology',['ecosystem','food chain','environment','population ecology'],`
In a food chain, green plants are the|producers|primary consumers|decomposers|secondary consumers|They make their own food from sunlight.
All the populations living and interacting in one area form a|community|species|biosphere|niche|A community is made of several populations.
An association in which both organisms benefit is called|mutualism|parasitism|commensalism|predation|Both partners gain, as with root nodule bacteria and legumes.
Which of these is a decomposer?|Mushroom|Grasshopper|Hawk|Maize|Fungi break down dead matter and return nutrients to soil.
The instrument used to measure relative humidity is the|hygrometer|anemometer|barometer|photometer|A hygrometer measures moisture in the air.
Which is an abiotic factor of an ecosystem?|Temperature|Bacteria|Grass|Termites|Abiotic factors are non-living.
Energy passed from one trophic level to the next usually|decreases|increases|stays the same|doubles|Much energy is lost as heat and in life processes.
Removal of trees without replacement is called|deforestation|afforestation|irrigation|conservation|It leads to erosion and loss of habitat.
`);

/* ---------------- Economics ---------------- */
add('Economics','Basic economic concepts',['scarcity','opportunity cost','choice','introduction to economics','scale of preference'],`
The basic economic problem arises because of|scarcity of resources|too much money|government policy|trade between countries|Wants are unlimited but resources are limited.
The alternative forgone when a choice is made is the|opportunity cost|money cost|marginal cost|fixed cost|It is the next best thing you give up.
A list of wants arranged in order of importance is a|scale of preference|demand schedule|budget deficit|price list|It helps a consumer choose wisely.
Which of these is a free good?|Air in an open field|Bread|Petrol|A textbook|A free good has no price and no opportunity cost to obtain.
Lionel Robbins defined economics mainly in terms of|scarcity and choice|wealth alone|welfare alone|taxation|Robbins stressed scarce means with alternative uses.
The curve showing combinations of two goods an economy can produce with full use of resources is the|production possibility curve|demand curve|Lorenz curve|indifference curve|Points on it use resources fully.
In a capitalist economy, most resources are owned by|private individuals|the state|traditional rulers only|foreign governments|Private ownership and the price system guide decisions.
Which of these is a capital good?|A tailor's sewing machine|A loaf of bread|A shirt worn at home|A bottle of drink|Capital goods are used to produce other goods.
`);
add('Economics','Demand and supply',['demand','supply','law of demand','law of supply','price determination','elasticity'],`
Other things being equal, a rise in the price of a good leads to|a fall in quantity demanded|a rise in quantity demanded|no change in quantity demanded|a fall in quantity supplied|This is the law of demand.
The price at which quantity demanded equals quantity supplied is the|equilibrium price|minimum price|reserve price|black market price|The market clears at this price.
A rise in consumers' income will usually shift the demand curve for a normal good|to the right|to the left|upwards along the same curve only|nowhere|More is demanded at every price.
Goods such as tea and sugar that are used together have|joint demand|competitive demand|composite demand|derived demand|They are complements.
The demand for bricklayers because houses are wanted is|derived demand|joint supply|composite demand|competitive demand|Demand for labour comes from demand for what it produces.
If price elasticity of demand is greater than 1, demand is|elastic|inelastic|unitary|perfectly inelastic|Quantity changes proportionately more than price.
A government price ceiling set below equilibrium will cause|a shortage|a surplus|no effect|a fall in demand|More is demanded than sellers will supply.
An improvement in technology will shift the supply curve|to the right|to the left|not at all|vertically upward|Producers can supply more at each price.
`);
add('Economics','Money and banking',['money','banking','central bank','commercial banks'],`
Trading goods directly for other goods is called|barter|credit|exchange rate|hire purchase|Barter requires a double coincidence of wants.
The bank that issues currency in Nigeria is the|Central Bank of Nigeria|First Bank of Nigeria|Bank of Industry|Bank of Agriculture|Only the CBN issues the naira.
Which is a function of money?|Store of value|Factor of production|Source of scarcity|Cause of barter|Money can be saved and used later.
The central bank acts as lender of last resort to|commercial banks|market traders|individual students|foreign tourists|It supports banks short of cash.
To reduce money supply, a central bank may|raise the cash reserve ratio|lower the bank rate|buy securities in the open market|print more notes|Banks must hold more, so they lend less.
A current account is mainly used for|frequent payments|long-term interest|buying shares only|storing valuables|It allows withdrawal by cheque or transfer on demand.
The quality that lets money be split into small units is|divisibility|durability|scarcity|portability|Divisibility makes small payments possible.
Banks make profit mainly by|lending at interest higher than they pay on deposits|printing money|collecting taxes|fixing market prices|The interest margin is their main income.
`);
add('Economics','Production',['factors of production','theory of production','division of labour','firms'],`
Which of these is a factor of production?|Entrepreneur|Consumer|Price|Demand|The four factors are land, labour, capital and entrepreneur.
The reward for land is|rent|wages|interest|profit|Land earns rent.
The reward for capital is|interest|rent|wages|profit|Lenders of capital receive interest.
Breaking a job into stages done by different workers is|division of labour|mechanisation of land|nationalisation|diversification|It raises skill and output.
Fishing and mining belong to which level of production?|Primary|Secondary|Tertiary|Commercial|Primary production extracts resources from nature.
When more of a variable factor is added to a fixed factor, output per extra unit eventually falls. This is the law of|diminishing returns|demand|supply|comparative cost|The fixed factor becomes overcrowded.
Average cost is total cost divided by|output|price|profit|number of workers|AC = TC / Q.
A business owned by one person is a|sole proprietorship|partnership|public company|cooperative|One owner provides capital and bears the risk.
`);
add('Economics','Inflation and public finance',['inflation','taxation','public finance','budget','national income','population'],`
A persistent rise in the general price level is|inflation|deflation|devaluation|recession|Inflation reduces what money can buy.
Too much money chasing too few goods describes|demand-pull inflation|cost-push inflation|deflation|imported unemployment|Demand grows faster than supply.
Which group usually loses most during inflation?|People on fixed incomes|Debtors|Traders holding stock|Owners of land|Their income buys less.
A tax that takes a larger share from higher incomes is|progressive|regressive|proportional|indirect|The rate rises with income.
Value Added Tax is an example of|an indirect tax|a direct tax|a poll tax|a capital gains tax|It is paid through spending on goods and services.
A budget in which spending exceeds revenue is a|deficit budget|surplus budget|balanced budget|zero budget|The gap is often financed by borrowing.
The total money value of goods and services produced by a country's nationals in a year is its|gross national product|per capita income|balance of trade|money supply|GNP counts output owned by nationals.
Per capita income is national income divided by|total population|labour force|number of firms|land area|It is the average income per person.
`);

/* ---------------- Government ---------------- */
add('Government','Democracy',['elections','electoral system','voting','rule of law','franchise'],`
Democracy is best described as government|of, by and for the people|by the military|by a few wealthy people|by one hereditary ruler|Abraham Lincoln's phrase captures popular rule.
The right to vote is called|franchise|immunity|sovereignty|delegation|Franchise, or suffrage, is the right to vote.
The body that conducts national elections in Nigeria is|INEC|EFCC|ICPC|NAFDAC|INEC is the Independent National Electoral Commission.
The principle that everyone is equal before the law is part of the|rule of law|separation of powers|collective responsibility|divine right|A. V. Dicey is closely associated with this idea.
Voting in which each voter's choice is not known to others is|secret ballot|open ballot|voice vote|plebiscite|Secrecy protects voters from pressure.
A direct vote of the people on an important public question is a|referendum|recall|by-election|primary|The people decide the question themselves.
An organised group seeking to win political power is a|political party|pressure group|trade union|civil service|Parties contest elections to form government.
A group that tries to influence policy without seeking to rule is a|pressure group|political party|cabinet|legislature|It lobbies those in power.
`);
add('Government','Separation of powers',['arms of government','legislature','executive','judiciary','checks and balances','organs of government'],`
The theory of separation of powers is most associated with|Montesquieu|Karl Marx|Thomas Hobbes|Max Weber|He set it out in The Spirit of the Laws.
The arm of government that makes laws is the|legislature|executive|judiciary|civil service|Parliament or the National Assembly makes laws.
The arm that interprets laws is the|judiciary|legislature|executive|police|Courts decide what the law means.
Nigeria's National Assembly consists of|the Senate and House of Representatives|the Senate and Council of State|two houses of chiefs|the cabinet and Senate|It is bicameral.
The system that lets one arm restrain another is|checks and balances|delegated legislation|federal character|indirect rule|It prevents abuse of power.
The head of the executive in Nigeria is the|President|Senate President|Chief Justice|Speaker|Nigeria runs a presidential system.
Removal of a president by the legislature for gross misconduct is|impeachment|prorogation|dissolution|referendum|It is a check on the executive.
Laws made by a body other than the legislature under its authority are|delegated legislation|constitutional amendments|judicial precedents|customs|By-laws are a common example.
`);
add('Government','Constitution',['constitutions','types of constitution','sovereignty','citizenship'],`
A constitution is|the body of rules by which a state is governed|a list of political parties|a yearly budget|a court judgment|It sets out powers, duties and rights.
A constitution that is difficult to amend is|rigid|flexible|unwritten|unitary|It requires a special procedure to change.
Which country is commonly cited as having an unwritten (uncodified) constitution?|United Kingdom|Nigeria|United States|Ghana|It is not contained in a single document.
The supreme authority of a state is called|sovereignty|legitimacy|authority of office|autonomy of councils|Sovereignty is the highest power in a state.
The year of Nigeria's current presidential constitution is|1999|1979|1963|1989|The 1999 Constitution came into force on 29 May 1999.
Citizenship acquired because one's parents are citizens is by|birth|naturalisation|registration|honour|Descent from citizens confers citizenship by birth.
The introductory statement of a constitution is the|preamble|schedule|appendix|clause|It states the aims of the constitution.
The right of a government to rule, as accepted by the people, is|legitimacy|sovereignty|franchise|immunity|Acceptance by the governed gives legitimacy.
`);
add('Government','Nigerian political history',['nigerian history','colonial rule','indirect rule','independence','nationalism'],`
Nigeria became independent on|1 October 1960|1 October 1963|29 May 1999|1 January 1914|Independence from Britain came in 1960.
The amalgamation of Northern and Southern Nigeria took place in|1914|1900|1922|1946|Lord Lugard carried it out.
Nigeria became a republic in|1963|1960|1966|1979|The Republican Constitution took effect on 1 October 1963.
Indirect rule in Nigeria is most associated with|Lord Lugard|Sir Arthur Richards|Sir Hugh Clifford|John Macpherson|He governed through traditional rulers.
The first President of Nigeria was|Nnamdi Azikiwe|Tafawa Balewa|Obafemi Awolowo|Ahmadu Bello|Azikiwe became President in 1963.
The only Prime Minister of the First Republic was|Sir Abubakar Tafawa Balewa|Chief Obafemi Awolowo|Sir Ahmadu Bello|Herbert Macaulay|Balewa headed government until January 1966.
The first political party in Nigeria, the NNDP, was formed by|Herbert Macaulay|Aminu Kano|Ernest Ikoli|Michael Okpara|It was founded in 1923.
The first military coup in Nigeria occurred in|January 1966|July 1975|December 1983|August 1985|It ended the First Republic.
`);
add('Government','Federalism',['federal system','unitary system','confederation','local government'],`
In a federal system, power is|shared between central and component governments|held only at the centre|held only by local councils|given to the judiciary|Each level has its own constitutional powers.
How many states does Nigeria have?|36|30|21|40|There are 36 states and the Federal Capital Territory.
Matters on which only the federal government can legislate are on the|exclusive list|concurrent list|residual list|order paper|Defence and currency are examples.
Matters on which both federal and state governments may legislate are on the|concurrent list|exclusive list|private list|cause list|Education is an example.
A loose union in which members keep their sovereignty is a|confederation|federation|unitary state|monarchy|The centre is weak.
The tier of government closest to the people is|local government|state government|federal government|regional bloc|It handles grassroots services.
The number of local government areas in Nigeria is|774|747|500|812|The Constitution lists 774.
A system with all supreme power in one central government is|unitary|federal|confederal|bicameral|Local units only hold delegated power.
`);

/* ---------------- Literature ---------------- */
add('Literature','Figures of speech',['figure of speech','literary devices','poetic devices','simile','metaphor'],`
"The wind whispered through the trees" is an example of|personification|simile|hyperbole|irony|A human action is given to the wind.
A direct comparison using "like" or "as" is a|simile|metaphor|pun|paradox|Simile states the comparison openly.
"He is a lion in battle" is a|metaphor|simile|litotes|apostrophe|He is called a lion without "like" or "as".
Deliberate exaggeration for effect is|hyperbole|euphemism|antithesis|onomatopoeia|It overstates to stress a point.
Words that imitate sounds, such as "buzz", show|onomatopoeia|alliteration|oxymoron|metonymy|The word sounds like what it names.
"Bitter sweet" is an example of|oxymoron|synecdoche|climax|assonance|Opposite words are placed side by side.
"He passed away" used for "he died" is|euphemism|irony|sarcasm|hyperbole|A mild expression replaces a harsh one.
Repetition of the same initial consonant sound is|alliteration|assonance|rhyme|enjambment|For example, "big brown bear".
`);
add('Literature','Drama',['plays','theatre','tragedy','comedy'],`
A speech made by a character alone on stage, revealing thoughts, is a|soliloquy|dialogue|prologue|chorus|The audience hears the character's mind.
A play with a sad ending, often the fall of the hero, is a|tragedy|comedy|farce|melody|Tragedy traces a downfall.
Words meant for the audience but not other characters are an|aside|epilogue|act|allegory|An aside shares a private remark.
The main character of a play is the|protagonist|antagonist|narrator|foil|The action centres on the protagonist.
The part of a play that introduces the action is the|prologue|epilogue|denouement|climax|It comes before the main action.
The flaw that leads a tragic hero to ruin is called|hamartia|catharsis|pathos|bathos|Aristotle used this term.
A play mainly intended to make people laugh through absurd situations is a|farce|tragedy|elegy|epic|Farce relies on exaggerated situations.
Instructions on movement and setting written in a script are|stage directions|soliloquies|dialogues|stanzas|They guide actors and directors.
`);
add('Literature','Poetry',['poem','poems','verse','stanza','rhyme'],`
A fourteen-line poem is a|sonnet|ballad|ode|limerick|Sonnets have fourteen lines.
A poem mourning the dead is an|elegy|epic|ode|epigram|An elegy laments a loss.
A group of lines in a poem is a|stanza|paragraph|scene|canto of prose|Poems are divided into stanzas.
Two successive rhyming lines form a|couplet|tercet|quatrain|sestet|Couple means two.
A stanza of four lines is a|quatrain|couplet|octave|tercet|Quatrain comes from the word for four.
The running of a sentence from one line into the next is|enjambment|caesura|rhyme|refrain|The thought continues without a pause.
A long narrative poem about heroic deeds is an|epic|elegy|idyll|epitaph|Epics celebrate heroes.
A line or group of lines repeated at intervals is a|refrain|prologue|metre|diction|It works like a chorus.
`);
add('Literature','Prose',['novel','narrative','plot','characterisation','point of view'],`
The arrangement of events in a story is its|plot|theme|setting|diction|Plot links events by cause and effect.
The time and place of a story form its|setting|tone|conflict|style|Setting is where and when.
The central idea of a literary work is its|theme|plot|foil|suspense|Theme is what the work is about at depth.
A story told using "I" is in the|first person|second person|third person omniscient|dramatic voice only|The narrator takes part or speaks as self.
A narrator who knows the thoughts of all characters is|omniscient|limited|unreliable|absent|Omniscient means all-knowing.
A return to events that happened earlier is a|flashback|foreshadowing|climax|resolution|It interrupts the present action.
Hints about what will happen later are|foreshadowing|flashback|satire|parody|The writer prepares the reader.
The turning point of highest tension is the|climax|exposition|prologue|denouement|Tension peaks before the resolution.
`);

/* ---------------- English Language (lexis, structure, oral) ---------------- */
add('English Language','Concord',['subject verb agreement','agreement','grammatical concord'],`
Neither the teacher nor the students ___ aware of the change.|were|was|is|has been|With neither/nor, the verb agrees with the nearer subject, "students".
Each of the boys ___ a textbook.|has|have|are having|were having|"Each" takes a singular verb.
The principal, together with his staff, ___ attending the meeting.|is|are|were|have been|"Together with" does not change the number of the subject.
Bread and butter ___ his usual breakfast.|is|are|were|have been|The pair is thought of as one meal.
The number of candidates ___ increased this year.|has|have|are|were|"The number of" is singular.
A number of pupils ___ absent today.|are|is|was|has been|"A number of" means several and takes a plural verb.
One of the girls who ___ here is my sister.|sing|sings|is singing|has sung|"Who" refers to "girls", so the verb is plural.
Mathematics ___ my favourite subject.|is|are|were|have been|Names of subjects ending in -s are singular.
`);
add('English Language','Synonyms',['nearest in meaning','words nearest in meaning','vocabulary','lexis'],`
Choose the word nearest in meaning to the capitalised word: The witness gave a CANDID account.|frank|doubtful|lengthy|secret|Candid means open and honest.
Nearest in meaning: The chief is known for his BENEVOLENT acts.|kind|strict|clever|wealthy|Benevolent means generous and well-meaning.
Nearest in meaning: Her explanation was LUCID.|clear|boring|angry|brief|Lucid means easy to understand.
Nearest in meaning: The farmers were APPREHENSIVE about the rains.|anxious|joyful|certain|careless|Apprehensive means worried about what may happen.
Nearest in meaning: He is a DILIGENT student.|hardworking|noisy|stubborn|lucky|Diligent means careful and steady in work.
Nearest in meaning: The task was ARDUOUS.|difficult|pleasant|quick|unusual|Arduous means needing great effort.
Nearest in meaning: The manager was asked to CURTAIL expenses.|reduce|record|increase|approve|To curtail is to cut down.
Nearest in meaning: Food was ABUNDANT at the feast.|plentiful|costly|spicy|scarce|Abundant means more than enough.
`);
add('English Language','Antonyms',['opposite in meaning','opposites','words opposite in meaning'],`
Choose the word opposite in meaning to the capitalised word: Water is SCARCE in the town.|abundant|clean|costly|rare|Abundant is the opposite of scarce.
Opposite in meaning: The king was HUMBLE.|arrogant|gentle|poor|quiet|Arrogant is the opposite of humble.
Opposite in meaning: His reply was HOSTILE.|friendly|sharp|late|loud|Hostile means unfriendly.
Opposite in meaning: The decision was TEMPORARY.|permanent|sudden|hasty|partial|Permanent means lasting.
Opposite in meaning: She was RELUCTANT to go.|eager|afraid|slow|unable|Reluctant means unwilling.
Opposite in meaning: The road is now NARROW.|wide|long|rough|straight|Wide is the opposite of narrow.
Opposite in meaning: The judge ACQUITTED the man.|convicted|released|pardoned|praised|To convict is to find guilty.
Opposite in meaning: He is very EXTRAVAGANT.|thrifty|wealthy|generous|wasteful|Thrifty means careful with money.
`);
add('English Language','Tenses and prepositions',['tenses','tense','preposition','prepositions','grammar','sentence completion','phrasal verbs','idioms'],`
By next June, we ___ our examinations.|will have written|have written|wrote|are writing|A future action completed before a future time takes the future perfect.
I ___ in Enugu since 2019.|have lived|am living|lived|was living|"Since" points to the present perfect.
If I ___ you, I would apologise.|were|am|will be|have been|The unreal condition uses "were".
The man was accused ___ stealing the goat.|of|for|with|on|We say "accused of".
She is good ___ Mathematics.|at|in the|on|with|The idiom is "good at".
The meeting has been put ___ till Friday.|off|out|up with|down|"Put off" means postpone.
No sooner had we arrived ___ the rain began.|than|when|then|before|"No sooner" pairs with "than".
"To let the cat out of the bag" means to|reveal a secret|free an animal|cause a quarrel|waste money|It is an idiom for giving away a secret.
The police are looking ___ the matter.|into|after|up|over to|"Look into" means investigate.
You had better ___ now.|leave|to leave|leaving|left|"Had better" takes the bare infinitive.
`);
add('English Language','Oral English',['vowels','consonants','vowel sounds','stress','word stress','phonetics','oral forms','rhymes'],`
Which word has the same vowel sound as the one in SEAT?|key|sit|set|great|Seat and key both have the long /iː/ sound.
Which word has the same vowel sound as the one in CUT?|blood|put|cart|court|Cut and blood both have /ʌ/.
Which word has the same consonant sound as the "ch" in CHEMIST?|king|chair|chef|church|The "ch" in chemist is /k/.
Which word contains a silent "b"?|debt|cabin|robber|bubble|The b in debt is not pronounced.
Which word rhymes with HEIGHT?|bite|weight|eight|hate|Height ends in /aɪt/.
Which word begins with the /ʃ/ sound?|sure|sun|zoo|chair|"Sure" begins with the same sound as "shoe".
Choose the correct stress (capitals show the stressed syllable) for "education".|edu-CA-tion|E-du-cation|e-DU-cation|educa-TION|Words ending in -tion stress the syllable before it.
Choose the correct stress for "photography".|pho-TOG-raphy|PHO-tography|photo-GRAPH-y|photogra-PHY|Stress falls on the third syllable from the end.
Choose the correct stress for the NOUN "record".|REC-ord|re-CORD|both syllables equally|neither syllable|The noun is stressed first; the verb second.
Which word has the /θ/ sound?|thin|this|those|breathe|"Thin" has the voiceless th.
In "ADE bought a book" (emphatic stress on ADE), which question does it answer?|Who bought a book?|What did Ade buy?|Did Ade borrow a book?|How many books did Ade buy?|Stress on the name corrects or identifies the person.
In "Ngozi SOLD her phone" (stress on SOLD), which question does it answer?|Did Ngozi lose her phone?|Who sold her phone?|What did Ngozi sell?|Whose phone did Ngozi sell?|Stress on the verb contrasts the action.
`);

/* Reading text for the 2027 UTME. Facts follow published study guides; check against the book. */
const NOVEL = [];
`In Wounds to Wings, what career does Ade dream of?|Ophthalmology|Law|Engineering|Journalism|Ade wants to be an ophthalmologist and later becomes one.
Where was Ade's father taking him when he had a seizure at the wheel?|The zoo|A stadium|A church|The airport|The trip to the zoo was a celebration.
Who breaks the news of his father's death to Ade?|Uncle Deji|Mrs Bunmi|Jerry|Mr Fredrick|Uncle Deji tells Ade, who then goes to live with his family.
Which skill does Ade choose to learn while living in Uncle Deji's house?|Graphic design|Tailoring|Carpentry|Photography|He learns graphic design and saves towards a laptop.
What does Mrs Deji force Ade to become?|A street hawker|A house painter|A driver|A mechanic|His earnings are turned into foodstuff to sell.
Who in the Deji household shows Ade kindness?|Simi|David|Mrs Deji|Jerry|Simi, his cousin, is kind to him.
Who teaches Ade to plan his day in writing?|Mr Fredrick|Mr Nagoma|Barrister Jide|Jimmy|Mr Fredrick also urges him to learn a little every day.
What gets Ade thrown out of Uncle Deji's house?|A false accusation involving cocaine|Failing an examination|Stealing a laptop|Refusing to go to school|The accusation is false.
The man Ade takes to be a hotel gateman is really|Mrs Bunmi's driver|a police officer|the hotel's accountant|Ade's long-lost uncle|Mr Nagoma Maikasua is Mrs Bunmi's driver.
What helps to win Mrs Bunmi's case?|A recording Ade made without knowing it|A forged letter|Jerry's confession|A newspaper report|The recording captured Dominic boasting about a killing.
Whom does Ade recognise at the trial as the man he overheard?|Dominic Otche|Mr Fredrick|Uncle Deji|Barrister Jide|Dominic is the complainant.
What is Mrs Bunmi accused of?|Murder|Fraud only|Smuggling|Kidnapping|She is tried over the death of Miss Clara.
What does Mrs Bunmi do after the trial?|Adopts Ade as her son|Sells her hotel|Moves abroad|Sends Ade back to his uncle|She supports his study of medicine.
Whom does Ade counsel about drug addiction during a prison visit?|Jimmy|Jerry|David|Dominic|He advises replacing a bad habit with a good one.
Which old friend does Ade find in the high-risk wing of the prison?|Jerry|Jimmy|Nagoma|Fredrick|Jerry is crippled and awaiting trial.
In the final chapter, Ade restores the sight of|Mrs Deji|Mrs Bunmi|Simi|Mr Nagoma|He operates on her and forgives her.`.split('\n').forEach(l => {
  const [q,a,b,c,d,e] = l.split('|');
  NOVEL.push({ subject:'English Language', topic:'Reading text: Wounds to Wings', q, options:[a,b,c,d], e, source:'Question bank' });
});

const CLOZE_TEXT = "Every harvest season, the people of our village gather to (1) ___ the new yams. The celebration is (2) ___ by the oldest man, who offers a short prayer of (3) ___. Farmers who have worked (4) ___ during the year are praised, while the lazy are gently (5) ___. Women prepare different (6) ___, and children run (7) ___ in their new clothes. Visitors are (8) ___ warmly, for hospitality is highly (9) ___ among us. By evening, everyone returns home (10) ___ and grateful.";
const CLOZE = [
 ['celebrate','mourn','plant','conceal'],['led','chased','delayed','hidden'],['thanksgiving','complaint','warning','farewell'],
 ['hard','hardly','harden','hardness'],['rebuked','rewarded','crowned','thanked'],['dishes','tools','fields','debts'],
 ['about','into','off with','over to'],['received','refused','deceived','arrested'],['valued','mocked','taxed','doubted'],['satisfied','hungry','furious','ashamed']
].map((o,i)=>({ subject:'English Language', topic:'Cloze passage', passage:CLOZE_TEXT, passageTitle:'Cloze passage', q:`Choose the best word for gap (${i+1}).`, options:o, e:`"${o[0]}" is the word that fits both the grammar and the meaning of gap (${i+1}).`, source:'Question bank' }));

const PASSAGE = "When Mrs Okafor opened a small library in the back room of her provision shop, her neighbours thought she was wasting space that could hold more cartons of goods. For the first month only two children came, and they seemed more interested in the fan than in the books. She did not argue with anyone. Instead, she began reading one story aloud every Friday evening, stopping just before the ending and telling her listeners that they could find out what happened if they borrowed the book. Within a term the room was too small. Parents who had laughed at her now sent their children with exercise books, and a retired teacher offered to help with homework twice a week. Mrs Okafor's sales also rose, although she insisted that this had never been her aim. What pleased her most, she said, was hearing a boy who once stammered over every line read a whole page without stopping.";
const COMPREHENSION = `Why did the neighbours think Mrs Okafor was wrong at first?|They felt the space should be used for goods|They disliked children|The books were too expensive|The shop was about to close|They thought the room could hold more cartons.
How did she encourage children to borrow books?|By stopping her stories before the ending|By giving them money|By selling books cheaply|By switching on the fan|Curiosity about the ending drew them to borrow.
The statement that the room became "too small" shows that|many more people were coming|the shop had been divided|the books had grown old|the fan took up space|Attendance had grown greatly.
According to the passage, the rise in sales was|a benefit she had not set out to gain|the main reason for the library|caused by the retired teacher|a disappointment to her|She insisted it had never been her aim.
What gave Mrs Okafor the greatest satisfaction?|A boy's improvement in reading|Praise from the parents|Her higher profit|The help of the teacher|She valued the boy who could now read a whole page.`.split('\n').map(l => {
  const [q,a,b,c,d,e] = l.split('|');
  return { subject:'English Language', topic:'Comprehension', passage:PASSAGE, passageTitle:'Comprehension passage', timedBlock:true, q, options:[a,b,c,d], e, source:'Question bank' };
});

add('Literature','Literary appreciation',['literary terms','tone','mood','satire','irony'],`
Saying the opposite of what is meant is|verbal irony|simile|alliteration|euphemism|The real meaning differs from the words.
Writing that ridicules human folly in order to correct it is|satire|elegy|romance|biography|Satire uses humour and irony to reform.
The writer's attitude towards the subject is the|tone|setting|plot|metre|Tone may be serious, mocking or affectionate.
The feeling a work creates in the reader is its|mood|theme|diction|structure|Mood is the atmosphere.
A writer's choice of words is called|diction|syntax|imagery|rhythm|Diction shapes tone and meaning.
Language that appeals to the senses creates|imagery|suspense|dialogue|allegory|It helps the reader picture and feel.
A story in which characters stand for ideas is an|allegory|anecdote|epigram|ode|It carries a second, deeper meaning.
An object that stands for a larger idea is a|symbol|foil|stanza|motive of rhyme|A dove standing for peace is an example.
`);

/* ---------------- More subjects ---------------- */
add('Commerce','Trade',['home trade','foreign trade','retail','wholesale','commerce'],`
Commerce is concerned mainly with|distribution and exchange of goods and services|extraction of raw materials|manufacture of goods|growing of crops|It moves goods from producers to consumers.
Trade between two countries is called|bilateral trade|entrepot trade|home trade|retail trade|Bilateral means involving two sides.
Importing goods in order to re-export them is|entrepot trade|barter|wholesale trade|internal trade|The goods pass through a country to another market.
The middleman who buys in bulk from producers and sells to retailers is the|wholesaler|consumer|broker's clerk|hawker|He breaks bulk for retailers.
Which is a small-scale retailer?|Street hawker|Departmental store|Multiple shop|Supermarket chain|Hawkers carry small stock and little capital.
An invoice is a document that|shows details and value of goods sold|proves payment of tax|insures goods|registers a company|The seller sends it to the buyer.
A trade discount is mainly given to|encourage bulk buying or aid resale|reward late payment|cover damaged goods only|pay import duty|It lets the retailer make a margin.
The difference between visible exports and visible imports is the|balance of trade|balance of payments|terms of payment|exchange rate|Visible items are physical goods.
`);
add('Commerce','Business organisations',['business units','partnership','company','sole proprietorship','cooperative'],`
The maximum risk of a shareholder in a limited company is|the amount unpaid on the shares held|all personal property|the company's total debts|nothing at all, even on unpaid shares|Liability is limited to the shares taken.
The document that governs a company's external relationship is the|memorandum of association|articles of association|partnership deed|balance sheet|It states name, objects and capital.
The internal rules of a company are in its|articles of association|prospectus|memorandum of association|trade journal|Articles guide internal management.
A partnership agreement is usually set out in a|partnership deed|prospectus|bill of lading|debenture|It records partners' rights and duties.
A cooperative society is formed mainly to|serve the welfare of its members|maximise profit for outsiders|collect government taxes|issue currency|Members own and use it.
A public limited company may raise capital by|selling shares to the public|levying customs duty|printing money|fixing exchange rates|Its shares are offered to the public.
A sleeping partner is one who|contributes capital but does not manage|manages without capital|has left the business|audits the accounts|He takes no active part.
A public corporation is owned by|the government|private shareholders|a single family|foreign traders|It is set up by law to provide services.
`);
add('Commerce','Money, banking and insurance',['insurance','banking services','cheque','finance'],`
A cheque is drawn by the|account holder|bank manager|payee|central bank|The drawer is the person whose account is debited.
The principle requiring full disclosure of relevant facts in insurance is|utmost good faith|indemnity|subrogation|contribution|The insured must hide nothing material.
The amount paid to keep an insurance policy in force is the|premium|dividend|commission|tariff|The insured pays it to the insurer.
Indemnity means the insured is|restored to the former financial position|allowed to make a profit|paid twice the loss|excused from premium|Insurance compensates; it does not enrich.
A bank overdraft is available to holders of a|current account|fixed deposit only|savings box|share certificate|It lets the holder withdraw above the balance.
Shares on which dividend is paid first are|preference shares|ordinary shares|deferred shares|bonus notes|They rank before ordinary shares.
The market for buying and selling shares already issued is the|stock exchange|produce market|money changer's kiosk|commodity board|It is a secondary securities market.
Which risk is generally insurable?|Fire damage to a shop|Loss from poor management|Fall in demand|Loss from a gamble|Fire risk can be estimated from past data.
`);
add('Commerce','Advertising and marketing',['marketing','advertising','consumer protection','sales promotion'],`
The main aim of persuasive advertising is to|influence consumers to buy a brand|publish company accounts|reduce taxes|register a product|It tries to win customers from rivals.
The four Ps of marketing are product, price, place and|promotion|profit|people's tax|production|Promotion communicates the offer.
The agency that regulates food and drugs in Nigeria is|NAFDAC|INEC|NCC|NERC|NAFDAC registers and controls these products.
Dividing a market into groups with similar needs is|segmentation|amalgamation|liquidation|insulation|It helps firms target buyers.
A free sample given to customers is a form of|sales promotion|personal tax|hire purchase|credit control|It encourages trial.
Buying now and paying by instalments, with ownership passing after the last payment, is|hire purchase|cash sale|barter|leasing only|Ownership passes at the end.
The symbol that legally distinguishes a firm's product is its|trademark|invoice|quotation|receipt|It identifies the maker.
The standards body for Nigerian products is the|SON|CBN|FIRS|NPA|SON is the Standards Organisation of Nigeria.
`);
add('Commerce','Transport, warehousing and communication',['transport','warehousing','communication','aids to trade'],`
The cheapest means of moving bulky goods over long distances is usually|water transport|air transport|motorcycle|courier by hand|Ships carry large loads at low cost per unit.
The fastest means of carrying perishable goods abroad is|air|rail|canal|road|Air saves time.
A warehouse where goods are kept until duty is paid is a|bonded warehouse|retail shop|private home|public park|Customs controls release.
The document used in sea transport as a title to goods is the|bill of lading|waybill for taxis|proforma receipt|debit note|It is a receipt and document of title.
Pipelines are most suitable for moving|crude oil and gas|yam tubers|electronic parts|furniture|Fluids flow continuously through them.
Which is an aid to trade?|Warehousing|Farming|Mining|Fishing|It supports trade by storing goods.
The main use of warehousing is to|make goods available when needed|produce raw materials|set tax rates|print invoices|It creates time utility.
Door-to-door delivery is easiest by|road|sea|air|pipeline|Vehicles can reach most addresses.
`);

add('Geography','Map reading',['maps','map work','scale','contours','latitude','longitude'],`
Lines joining places of equal height on a map are|contours|isobars|isohyets|isotherms|Contours show relief.
Lines of latitude run|east to west|north to south|pole to pole|diagonally|They are parallels of the equator.
The latitude of the equator is|0°|23½°|66½°|90°|It divides the earth into two hemispheres.
The longitude of the Greenwich Meridian is|0°|180°|90°|45°|It is the prime meridian.
The earth rotates through 15° of longitude in|1 hour|4 minutes|24 hours|12 hours|360° in 24 hours gives 15° per hour.
Closely spaced contours indicate a|steep slope|gentle slope|plain|lake|Height changes quickly over short distance.
A scale of 1:50,000 means 1 cm on the map represents|0.5 km|5 km|50 km|0.05 km|50,000 cm equals 500 m.
Lines joining places of equal rainfall are|isohyets|isotherms|isobars|contours|Hyet refers to rain.
`);
add('Geography','Weather and climate',['weather','climate','rainfall','atmosphere'],`
The instrument for measuring rainfall is the|rain gauge|barometer|anemometer|hygrometer|It collects and measures precipitation.
Atmospheric pressure is measured with a|barometer|thermometer|wind vane|sunshine recorder|Barometers measure pressure.
The dry, dusty wind that blows over Nigeria from the north-east is the|harmattan|monsoon from the south-west|sea breeze|mistral|It comes from the Sahara.
The wind that brings most rain to Nigeria is the|south-west wind|north-east trade|polar easterly|land breeze|It picks up moisture over the Atlantic.
Temperature in the troposphere generally|falls with height|rises with height|is constant|doubles with height|This is the normal lapse rate.
The layer of the atmosphere containing most weather is the|troposphere|stratosphere|mesosphere|thermosphere|Most water vapour is there.
Wind speed is measured with an|anemometer|altimeter|seismograph|odometer|The cups spin with the wind.
The ozone layer is found mainly in the|stratosphere|troposphere|core|mantle|It absorbs ultraviolet radiation.
`);
add('Geography','Rocks and landforms',['rocks','landforms','volcano','volcanoes','weathering','earth structure','rivers'],`
Rocks formed from cooled magma or lava are|igneous|sedimentary|metamorphic|organic soil|Granite and basalt are examples.
Limestone is a|sedimentary rock|igneous rock|plutonic rock|volcanic glass|It forms from deposited material.
Marble is formed by the change of|limestone|granite|sandstone|basalt|Heat and pressure metamorphose limestone.
The outermost solid layer of the earth is the|crust|mantle|outer core|inner core|We live on the crust.
The breaking down of rocks in place is|weathering|deposition|transportation|condensation|No movement is involved.
A fan-shaped deposit at a river mouth is a|delta|gorge|waterfall|cirque|The Niger Delta is an example.
Molten rock beneath the earth's surface is|magma|lava|ash|loess|It is called lava once it reaches the surface.
An instrument that records earthquakes is the|seismograph|barograph|hygrograph|thermograph|It detects ground vibrations.
`);
add('Geography','Geography of Nigeria',['nigeria','nigerian geography','vegetation','minerals in nigeria'],`
The two main rivers of Nigeria meet at|Lokoja|Onitsha|Jebba|Yola|The Niger and Benue join at Lokoja.
Kainji Dam is on the River|Niger|Benue|Cross|Ogun|It generates hydroelectricity.
The vegetation of the far north-east of Nigeria is mainly|Sahel savanna|mangrove swamp|rain forest|montane forest|Rainfall there is very low.
Mangrove swamps are found mainly|along the southern coast|around Lake Chad's desert edge|on the Jos Plateau|in Sokoto|They grow in salty tidal water.
Tin mining in Nigeria is historically associated with|Jos|Calabar|Ibadan|Maiduguri|The Jos Plateau has tin deposits.
Coal has long been mined at|Enugu|Kano|Abeokuta|Katsina|Enugu is called the Coal City.
The lake at Nigeria's north-eastern border is|Lake Chad|Lake Victoria|Lake Volta|Lake Malawi|It is shared with neighbouring countries.
Nigeria's highest point, Chappal Waddi, is in|Taraba State|Lagos State|Kebbi State|Bayelsa State|It lies near the Cameroon border.
`);
add('Geography','Human geography',['settlement','population geography','migration','agriculture geography'],`
Movement of people from villages to towns is|rural-urban migration|emigration only|seasonal inversion|transhumance|People often seek jobs and services.
The seasonal movement of herders with livestock is|transhumance|urbanisation|commuting|deforestation|Herds move to find pasture.
The number of people per square kilometre is|population density|birth rate|dependency ratio|growth rate|Density equals population divided by area.
A settlement strung out along a road is|linear|nucleated|dispersed|circular|Buildings follow the route.
The growth in the share of people living in towns is|urbanisation|afforestation|globalisation|industrial decay|Towns expand.
Growing crops and rearing animals mainly for the family is|subsistence farming|plantation farming|commercial ranching|market gardening|Little is left for sale.
Cocoa in Nigeria is grown mainly in the|south-west|far north-east|north-west|Sahel|It needs a warm, wet climate.
An area where few people live is described as|sparsely populated|densely populated|overpopulated|conurbated|Density is low.
`);

add('CRS','Creation and the patriarchs',['creation','abraham','patriarchs','genesis','joseph'],`
According to Genesis, God rested on the|seventh day|first day|third day|fifth day|God finished creation and rested.
The first man in the Genesis account is|Adam|Noah|Abel|Seth|God formed Adam from the dust.
Who built the ark?|Noah|Moses|Abraham|Lot|He obeyed God before the flood.
God called Abraham to leave|his country and his father's house|Egypt during a famine only|Jerusalem|Babylon after the exile|Abraham went out in faith.
The son of promise born to Abraham and Sarah was|Isaac|Ishmael|Esau|Jacob|He was born in their old age.
Who sold his birthright to Jacob?|Esau|Reuben|Laban|Judah|He traded it for a meal.
Joseph was sold into Egypt because his brothers|were jealous of him|needed to send a messenger|wished him to study|were commanded by Pharaoh|Envy over his father's favour and his dreams.
The sign of God's covenant with Noah was the|rainbow|circumcision|burning bush|manna|God promised not to flood the earth again.
`);
add('CRS','Moses and the law',['moses','exodus','ten commandments','leadership in israel','joshua'],`
God spoke to Moses from the|burning bush|whirlwind over Jericho|belly of a fish|temple veil|The bush burned but was not consumed.
The first Passover recalls Israel's deliverance from|Egypt|Babylon|Assyria|Rome|The destroyer passed over marked houses.
The Ten Commandments were given at Mount|Sinai|Carmel|Zion|Tabor|Moses received them there.
Who succeeded Moses as leader?|Joshua|Caleb|Aaron|Samuel|Joshua led Israel into Canaan.
The food God provided in the wilderness was|manna|figs|loaves and fish|honey cakes from Egypt|It appeared each morning.
Who made the golden calf at the people's request?|Aaron|Moses|Miriam|Joshua|He did so while Moses was on the mountain.
The walls of which city fell after the Israelites marched round it?|Jericho|Ai|Bethel|Hebron|This happened under Joshua.
The fifth commandment in the common Protestant numbering is to|honour your father and mother|keep the Sabbath|not steal|not covet|It carries a promise of long life.
`);
add('CRS','Kings and prophets',['david','saul','solomon','elijah','prophets','kings of israel'],`
The first king of Israel was|Saul|David|Solomon|Jeroboam|Samuel anointed him.
David defeated the Philistine champion|Goliath|Sisera|Agag|Sennacherib|He used a sling and a stone.
Solomon is especially remembered for asking God for|wisdom|long life|victory in war|great wealth|God was pleased and gave him more.
The temple in Jerusalem was built by|Solomon|David|Saul|Rehoboam|David prepared; Solomon built.
Elijah challenged the prophets of Baal on Mount|Carmel|Sinai|Nebo|Hermon|Fire fell on his sacrifice.
Which prophet was swallowed by a great fish?|Jonah|Amos|Hosea|Micah|He had fled from going to Nineveh.
The prophet who condemned the oppression of the poor and called for justice to roll like waters was|Amos|Obadiah|Haggai|Nahum|Social justice is central to Amos.
Daniel was thrown into the|lions' den|fiery furnace with three friends|sea|well at Dothan|He continued to pray to God.
`);
add('CRS','Life and teaching of Jesus',['jesus','parables','miracles','gospels','sermon on the mount'],`
Jesus was born in|Bethlehem|Nazareth|Capernaum|Jericho|Matthew and Luke record this.
Jesus was baptised by|John the Baptist|Peter|James|Nicodemus|This took place in the Jordan.
The parable of the man who helped a wounded traveller is the|Good Samaritan|Prodigal Son|Sower|Talents|It teaches love for neighbour.
The Sermon on the Mount is chiefly recorded in|Matthew|Mark|John|Acts|It begins at chapter 5.
The first sign of Jesus in John's Gospel was|turning water into wine|raising Lazarus|feeding the five thousand|walking on water|It happened at Cana.
Who denied Jesus three times?|Peter|Thomas|Judas|Andrew|He denied him before the cock crowed.
In the Prodigal Son parable, the father's response to the returning son was|forgiveness and welcome|rejection|a fine|silence|It shows God's mercy.
Jesus raised Lazarus at|Bethany|Nain|Emmaus|Sychar|Lazarus was brother of Mary and Martha.
`);
add('CRS','The early church',['acts','apostles','paul','pentecost','epistles'],`
The Holy Spirit came on the disciples on the day of|Pentecost|Passover|Atonement|Tabernacles|Acts 2 records it.
The first Christian martyr was|Stephen|James|Paul|Barnabas|He was stoned.
Saul was converted on the road to|Damascus|Emmaus|Antioch|Rome|A light from heaven stopped him.
Disciples were first called Christians at|Antioch|Jerusalem|Corinth|Ephesus|Acts 11 states this.
The couple who lied about the price of their property were|Ananias and Sapphira|Aquila and Priscilla|Zechariah and Elizabeth|Felix and Drusilla|Their deceit was judged.
Paul's companion on his first missionary journey was|Barnabas|Silas only|Timothy only|Apollos|They were sent out from Antioch.
The "fruit of the Spirit" is listed in the letter to the|Galatians|Romans|Philippians|Hebrews|See Galatians chapter 5.
The great chapter on love is in|1 Corinthians 13|James 2|Acts 13|Romans 1|Paul places love above other gifts.
`);

add('IRS','Tawhid and belief',['tawhid','iman','articles of faith','belief'],`
Tawhid means|the oneness of Allah|fasting in Ramadan|giving of alms|pilgrimage to Makkah|It is the foundation of Islamic belief.
The number of articles of faith commonly taught is|six|five|three|ten|Allah, angels, books, messengers, Last Day and destiny.
Associating partners with Allah is|shirk|sabr|shukr|ihsan|It contradicts Tawhid.
The angel who brought revelation to Prophet Muhammad (SAW) was|Jibril|Mikail|Israfil|Malik|Jibril conveyed the Qur'an.
The holy book revealed to Prophet Musa (AS) is the|Tawrat|Zabur|Injil|Qur'an|The Torah was given to Musa.
The Zabur was revealed to Prophet|Dawud (AS)|Isa (AS)|Ibrahim (AS)|Nuh (AS)|It is associated with Dawud.
Belief in the Day of Judgement is belief in|Akhirah|Zakah|Hijrah|Wudu|Akhirah is the hereafter.
Al-Qadar refers to|divine decree|ritual bath|the call to prayer|charity after Ramadan|It is one of the articles of faith.
`);
add('IRS','Pillars of Islam',['salat','zakat','sawm','hajj','pillars','prayer','fasting'],`
The number of pillars of Islam is|five|six|four|seven|Shahadah, Salat, Zakah, Sawm and Hajj.
The number of obligatory daily prayers is|five|three|two|seven|Fajr, Zuhr, Asr, Maghrib and Isha.
Fasting is obligatory in the month of|Ramadan|Muharram|Rajab|Safar|It is the ninth month.
Zakat al-Fitr is paid at the end of|Ramadan|Hajj|Muharram|Rabi al-Awwal|It is given before the Eid prayer.
Ablution performed with water before prayer is|wudu|tayammum|adhan|iqamah|Wudu is ritual purification.
Dry purification used when water cannot be used is|tayammum|wudu|ghusl|tawaf|Clean earth is used.
Going round the Ka'abah is called|tawaf|sa'y|ihram|wuquf|It is done seven times.
The climax of Hajj is standing at|Arafah|Madinah|Ta'if|Badr|This takes place on 9 Dhul-Hijjah.
`);
add('IRS','Life of the Prophet',['seerah','prophet muhammad','hijrah','sira'],`
Prophet Muhammad (SAW) was born in|Makkah|Madinah|Ta'if|Jerusalem|He was born around 570 CE.
The first revelation came in the cave of|Hira|Thawr|Uhud|Arafah|He was about forty.
The first words revealed begin with the command to|read|fast|march|trade|Surah al-Alaq begins "Iqra".
His first wife was|Khadijah (RA)|Aishah (RA)|Hafsah (RA)|Zaynab (RA)|She was the first to believe in him.
The migration from Makkah to Madinah is the|Hijrah|Isra|Miraj|Fath|It took place in 622 CE.
The first battle of Islam was|Badr|Uhud|Khandaq|Hunayn|It was fought in 2 AH.
The title given to him before prophethood for honesty was|Al-Amin|Al-Faruq|As-Siddiq|Dhun-Nurayn|It means the trustworthy.
The first muezzin was|Bilal (RA)|Abu Bakr (RA)|Ali (RA)|Uthman (RA)|Bilal called the adhan.
`);
add('IRS','Qur\'an and Hadith',['quran','hadith','surah','revelation','sunnah'],`
The number of surahs in the Qur'an is|114|99|120|30|The Qur'an has 114 chapters.
The first surah of the Qur'an is|Al-Fatihah|Al-Baqarah|An-Nas|Yasin|It is recited in every unit of prayer.
The longest surah is|Al-Baqarah|Al-Kawthar|Al-Ikhlas|Al-Asr|It has 286 verses.
Surah al-Ikhlas mainly teaches|the oneness of Allah|the rules of trade|the story of Yusuf|the laws of inheritance|It affirms pure monotheism.
The record of the Prophet's sayings and actions is|Hadith|Tafsir|Tajwid|Fiqh|It is the second source of law.
The chain of narrators of a hadith is the|isnad|matn|ayah|juz|The matn is the text.
The science of correct recitation of the Qur'an is|tajwid|tawhid|tarikh|tafsir|It governs pronunciation.
The first compilation of the Qur'an into one volume was ordered by|Abu Bakr (RA)|Umar ibn Abdul-Aziz|Bilal (RA)|Mu'awiyah (RA)|Zayd ibn Thabit led the work.
`);
add('IRS','Islamic morals and history',['morals','akhlaq','caliphs','islamic history','shariah'],`
The first of the rightly guided caliphs was|Abu Bakr (RA)|Umar (RA)|Uthman (RA)|Ali (RA)|He succeeded the Prophet in 632 CE.
The second caliph was|Umar ibn al-Khattab (RA)|Ali (RA)|Uthman (RA)|Khalid (RA)|He followed Abu Bakr.
Speaking evil of a person in their absence is|ghibah|sadaqah|amanah|tawbah|Islam forbids backbiting.
Sincere repentance is called|tawbah|riba|nifaq|israf|It involves turning back to Allah.
Interest on loans, which is prohibited, is|riba|sadaqah|mahr|waqf|Riba is forbidden.
The bridal gift given by the groom is the|mahr|zakah|jizyah|khums|It belongs to the bride.
The primary source of Shariah is the|Qur'an|consensus alone|analogy alone|local custom|Other sources are read in its light.
Keeping a trust faithfully is|amanah|hasad|kibr|ghibah|Amanah means trustworthiness.
`);

add('Accounting','Bookkeeping basics',['bookkeeping','double entry','principles of accounts','accounts','financial accounting'],`
The double entry principle requires that every debit has a corresponding|credit|invoice|balance|voucher number|Each transaction affects two accounts.
The accounting equation is assets equal|capital plus liabilities|capital minus assets|income plus drawings|liabilities minus capital|Resources equal claims on them.
Cash taken by the owner for personal use is|drawings|capital|revenue|carriage|It reduces the owner's equity.
A statement listing ledger balances to check arithmetic is the|trial balance|cash book|journal|receipt|Total debits should equal credits.
The book of original entry for credit sales is the|sales day book|purchases day book|cash book|petty cash book|Credit sales are first recorded there.
An increase in an asset account is recorded on the|debit side|credit side|memorandum only|narration line|Assets carry debit balances.
Money owed to suppliers is classified as|trade payables|trade receivables|fixed assets|capital reserve|These are creditors.
A contra entry in a cash book involves|cash and bank|sales and purchases|capital and drawings|debtors and creditors|Money moves between cash and bank.
`);
add('Accounting','Books of accounts',['cash book','ledger','journal','source documents','petty cash'],`
The source document issued when goods are returned by a customer is a|credit note|debit order|receipt|quotation|It reduces what the customer owes.
The petty cash book is used to record|small payments|credit sales|share issues|purchase of buildings|It handles minor expenses.
The system where petty cash is restored to a fixed amount is the|imprest system|suspense system|reducing balance|accrual method|The float is topped up.
The ledger containing customers' accounts is the|sales ledger|purchases ledger|nominal ledger|private cash book|It is also called the debtors ledger.
Correction of errors is usually first recorded in the|journal|sales day book|receipt book|bank statement|The journal explains the entries.
A cheque that a bank refuses to pay is|dishonoured|discounted|crossed|endorsed|The bank returns it unpaid.
Discount allowed to customers is|an expense|an income|an asset|a liability|It reduces the seller's profit.
A bank reconciliation statement explains differences between the cash book and|bank statement|trial balance|sales ledger|journal|Timing differences are a common cause.
`);
add('Accounting','Final accounts',['trading account','profit and loss','balance sheet','financial statements'],`
Gross profit is sales minus|cost of goods sold|all expenses|drawings|capital|It is found in the trading account.
Net profit is gross profit plus other income minus|expenses|sales|opening capital|assets|It is the owner's final gain.
Cost of goods sold equals opening stock plus purchases minus|closing stock|sales|expenses|carriage outwards|Unsold stock is removed.
Carriage inwards is added to|purchases|sales|capital|drawings|It is part of the cost of goods bought.
The balance sheet shows the business's|financial position on a date|cash movements only|profit over many years|tax rate|It lists assets, liabilities and capital.
Which is a current asset?|Stock|Land|Motor van|Machinery|Stock is expected to be sold within a year.
Which is a non-current asset?|Building|Debtors|Bank balance|Prepaid rent|It is held for long-term use.
An expense owed but not yet paid at year end is|accrued|prepaid|capitalised|discounted|It is shown as a liability.
`);
add('Accounting','Depreciation and adjustments',['depreciation','adjustments','provisions','errors'],`
Depreciation is the|spread of an asset's cost over its useful life|increase in value of land|payment of loan interest|sale of stock|It matches cost to periods of use.
Charging the same amount of depreciation yearly is the|straight line method|reducing balance method|revaluation method|sum of digits method|The charge stays equal.
An asset costing ₦100,000 with no scrap value and a life of 5 years has yearly straight line depreciation of|₦20,000|₦25,000|₦10,000|₦50,000|100,000 divided by 5.
Rent paid in advance at year end is a|current asset|current liability|long-term loan|revenue|The benefit is still to come.
An error where a transaction is completely left out is an error of|omission|principle|commission|compensation|Neither side was recorded.
Recording a purchase of equipment as an expense is an error of|principle|omission|original entry|transposition|The wrong class of account was used.
A provision for doubtful debts is made to|allow for amounts customers may not pay|increase sales|reduce cash in hand|record drawings|It reflects prudence.
The difference on a trial balance may be held temporarily in a|suspense account|drawings account|capital account|sales account|It is cleared when errors are found.
`);
add('Accounting','Partnership and company accounts',['partnership accounts','company accounts','shares','ratios'],`
Profits of a partnership are shared in its appropriation account according to the|agreed ratio|age of partners|number of customers|bank's choice|The partnership agreement governs it.
Interest on a partner's capital is|an appropriation of profit|a trading expense|a current asset|part of sales|It is a share of profit given first.
A partner's salary is shown in the|appropriation account|trading account|cash discount column|sales ledger|It is not a business expense.
Goodwill is classified as|an intangible asset|a current liability|a tangible asset|an expense of sales|It reflects reputation and connections.
The return paid to shareholders is|dividend|interest on overdraft|rent|royalty|Dividends come from profit.
Current ratio is current assets divided by|current liabilities|fixed assets|sales|capital|It measures short-term liquidity.
Capital fixed in a company's memorandum is its|authorised capital|called-up loan|working capital|loan capital|It is the maximum it may issue.
The excess of issue price over nominal value of shares is|share premium|share discount|goodwill|retained loss|It goes to a share premium account.
`);

add('Agricultural Science','Soil science',['soil','soils','fertiliser','manure','soil fertility'],`
The best soil for most crops is|loamy soil|pure sand|heavy clay|gravel|Loam holds water and nutrients yet drains well.
The soil with the largest particles is|sandy soil|clay soil|silt|loam|Sand drains quickly.
The three main nutrients in NPK fertiliser are nitrogen, phosphorus and|potassium|calcium|sodium|iron|K is the symbol for potassium.
Decomposed plant and animal matter in soil is|humus|bedrock|laterite|gravel|It improves fertility and structure.
Lime is added to soil mainly to|reduce acidity|increase acidity|kill all bacteria|remove water|Lime neutralises acids.
Yellowing of older leaves is often due to lack of|nitrogen|oxygen|silicon|chlorine|Nitrogen is needed for chlorophyll.
Which practice helps control soil erosion?|Cover cropping|Bush burning|Overgrazing|Clearing slopes bare|Plant cover protects the soil.
The vertical section through soil layers is the|soil profile|soil texture|water table|catena map|It shows horizons.
`);
add('Agricultural Science','Crop production',['crops','crop husbandry','planting','weeds','pests'],`
Growing different crops in turn on the same land is|crop rotation|monocropping|shifting cultivation|broadcasting|It helps fertility and breaks pest cycles.
Cassava is usually propagated by|stem cuttings|seeds in a nursery|leaves|bulbs|Pieces of stem are planted.
Which is a cereal?|Maize|Cowpea|Yam|Groundnut|Cereals are grass grain crops.
Which is a legume?|Cowpea|Rice|Sorghum|Cassava|Legumes have root nodules that fix nitrogen.
A plant growing where it is not wanted is a|weed|hybrid|seedling|tuber|It competes with crops.
Removing extra seedlings to give others space is|thinning|pruning|mulching|staking|It reduces competition.
Covering the soil surface with plant material is|mulching|harrowing|ridging|budding|It conserves moisture.
Yam is mainly propagated using|setts|stem grafting|pollen|leaf cuttings|Pieces of tuber are planted.
`);
add('Agricultural Science','Animal production',['livestock','animals','poultry','fish farming','animal husbandry'],`
A young female chicken before laying is a|pullet|cockerel|capon|drake|Pullets grow into layers.
The gestation period of a cow is about|9 months|3 months|5 months|12 months|It is roughly 280 days.
Which animal is a ruminant?|Goat|Pig|Rabbit|Dog|Ruminants have a four-chambered stomach.
Rearing of fish in ponds is|aquaculture|apiculture|sericulture|horticulture|Aqua refers to water.
The keeping of bees is|apiculture|aviculture|pisciculture|viticulture|Apis is the honey bee.
A castrated male cattle raised for work or beef is a|bullock|heifer|ewe|gilt|Castration makes him docile.
Which is a source of protein in livestock feed?|Soya bean meal|Cassava flour|Molasses|Limestone|Soya is rich in protein.
Newcastle disease mainly affects|poultry|cattle|goats|fish|It is a viral disease of birds.
`);
add('Agricultural Science','Farm tools and machinery',['farm tools','farm machinery','tractor','implements'],`
The tool mainly used for clearing bush by hand is the|cutlass|watering can|hand trowel|rake|It cuts shrubs and grass.
The implement used to break soil into fine tilth after ploughing is the|harrow|combine|sprayer|baler|Harrowing breaks clods.
A hand trowel is used mainly for|transplanting seedlings|felling trees|shearing sheep|milking|It lifts seedlings with soil.
The machine that harvests and threshes grain together is the|combine harvester|planter|ridger|mower|It combines the operations.
Secateurs are used for|pruning|ploughing|weighing|irrigating|They cut small branches.
A knapsack sprayer is used to apply|liquid chemicals|seeds in rows|heavy stones|dry hay|It is carried on the back.
Regular oiling of farm tools mainly prevents|rusting|germination|erosion|lodging|Oil keeps out moisture and air.
The implement usually first used to open up land with a tractor is the|plough|planter|weigher|sheller|Ploughing turns the soil.
`);
add('Agricultural Science','Agricultural economics',['agric economics','farm records','agricultural development'],`
A record of all farm property and its value is the|inventory|weather chart|planting calendar|feed formula|It lists what the farm owns.
A major problem of agriculture in Nigeria is|poor storage facilities|too many silos|excess credit to all farmers|no available land anywhere|Much produce is lost after harvest.
Farmers may pool resources through a|cooperative society|customs union|stock exchange|court|Members share costs and credit.
The person who teaches farmers improved methods is the|extension agent|auditor|surveyor|customs officer|Extension links research and farms.
Money spent on seeds and fertiliser in one season is|variable cost|fixed cost|revenue|profit|It changes with the scale of production.
Farm profit equals total revenue minus|total cost|fixed assets|land area|yield|It is what remains after costs.
Keeping grain dry before storage mainly prevents|mould growth|photosynthesis|pollination|soil erosion|Moisture encourages fungi.
Growing crops together with rearing animals is|mixed farming|monoculture|ranching only|nomadism|Each supports the other.
`);

add('Biology','Transport and respiration',['circulatory system','blood','heart','respiration','breathing'],`
Which blood cells carry oxygen?|Red blood cells|White blood cells|Platelets|Plasma cells|Haemoglobin binds oxygen.
The chamber of the heart that pumps blood to the body is the|left ventricle|right ventricle|left atrium|right atrium|It has the thickest wall.
Platelets are important for|blood clotting|carrying oxygen|producing bile|digesting fat|They help seal wounds.
Gaseous exchange in human lungs takes place in the|alveoli|trachea|bronchi|larynx|Their thin walls and blood supply aid diffusion.
Anaerobic respiration in human muscle produces|lactic acid|ethanol|oxygen|starch|It builds up during hard exercise.
Blood is carried away from the heart by|arteries|veins|lymph nodes|nephrons|Arteries have thick muscular walls.
Which organ removes urea from the blood?|Kidney|Spleen|Pancreas|Lung|Urea leaves in urine.
In insects, gases are exchanged through|tracheae|gills|lungs|flame cells|Air enters through spiracles.
`);
add('Economics','International trade and development',['international trade','trade','development','ecowas','opec'],`
Countries gain from trade by specialising according to|comparative advantage|equal population|size of flag|political age|Each produces what it makes at lowest opportunity cost.
A tax on imported goods is a|tariff|quota|subsidy|dividend|It raises the price of imports.
A limit on the quantity of imports is a|quota|tariff|bounty|levy on income|It restricts volume.
ECOWAS is an economic community of|West African states|East Asian states|European states|all oil exporters|It was founded in 1975.
OPEC is mainly concerned with|petroleum|cocoa|gold|textiles|It coordinates oil producing members.
Reducing the official value of a currency is|devaluation|inflation targeting|revaluation|amortisation|Exports become cheaper to foreigners.
A record of all economic transactions between a country and others is the|balance of payments|budget|national debt|price index|It includes trade and capital flows.
Which is a sign of economic development?|Rising living standards|Falling literacy|Poorer health care|Less access to water|Development improves welfare.
`);
add('Government','International organisations',['united nations','african union','ecowas','commonwealth','foreign policy'],`
The headquarters of the United Nations is in|New York|Geneva|London|Addis Ababa|The main offices are in New York.
The headquarters of the African Union is in|Addis Ababa|Abuja|Nairobi|Accra|It is in Ethiopia.
The ECOWAS Commission is based in|Abuja|Lomé|Dakar|Banjul|Its headquarters is in Nigeria.
The Organisation of African Unity was formed in|1963|1945|1975|2002|It preceded the African Union.
Nigeria joined the United Nations in|1960|1945|1963|1979|It joined at independence.
The number of permanent members of the UN Security Council is|five|ten|fifteen|seven|They hold the veto.
The centrepiece of Nigeria's foreign policy has often been described as|Africa|Europe|Antarctica|South America|African interests have been emphasised.
The diplomatic head of a mission between Commonwealth countries is a|High Commissioner|Governor|Consul-General only|Speaker|Ambassador is used elsewhere.
`);
add('Literature','African literature',['african prose','oral literature','folktales','african writers'],`
The author of Things Fall Apart is|Chinua Achebe|Wole Soyinka|Ngugi wa Thiong'o|Buchi Emecheta|It was published in 1958.
The first African to win the Nobel Prize in Literature was|Wole Soyinka|Chinua Achebe|Naguib Mahfouz|Nadine Gordimer|Soyinka won in 1986.
The author of The Lion and the Jewel is|Wole Soyinka|Ola Rotimi|J. P. Clark|Ama Ata Aidoo|It is a comedy.
The Joys of Motherhood was written by|Buchi Emecheta|Flora Nwapa|Mariama Bâ|Zaynab Alkali|It follows the life of Nnu Ego.
The Gods Are Not to Blame was written by|Ola Rotimi|Wole Soyinka|Femi Osofisan|Zulu Sofola|It adapts the Oedipus story.
Stories passed on by word of mouth belong to|oral literature|autobiography|journalism|legal writing|Folktales and proverbs are examples.
A short story with animal characters teaching a moral is a|fable|sonnet|biography|memoir|The tortoise tales are examples.
Weep Not, Child was written by|Ngugi wa Thiong'o|Peter Abrahams|Ayi Kwei Armah|Cyprian Ekwensi|It is set in Kenya.
`);
