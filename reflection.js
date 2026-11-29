/* Stillword Reflection Paths — private, offline-first, non-scored guided conversations. */
'use strict';
const REFLECTION_THEMES=[
 {id:'trust',title:'Trust & uncertainty',match:/trust|faith|believ|obey|surrender|impossible|provision|steps|sovereign|only believe/i,ref:'Proverbs 3:5',prompt:'When you cannot see the outcome, where does your mind go first?',choices:[
  {label:'I look for a practical next step',next:'When action seems possible, what helps you know when to act and when to wait?',follow:['Seek counsel and consider the consequences','Pray before deciding','Make a small decision and learn from it','Ask for more time to reflect'],note:'Taking action can be faithful, but speed alone does not prove wisdom.'},
  {label:'I prefer to wait and observe',next:'When you wait, what are you hoping to gain?',follow:['Clearer information','Peace about the decision','Agreement with someone I trust','A sense of the right timing'],note:'Waiting can create space for discernment; it can also become avoidance. What distinguishes the two for you?'},
  {label:'I pray and seek direction',next:'What would help you recognise an answer without assuming every feeling is guidance?',follow:['Revisit the Scripture','Speak with someone wise','Consider practical responsibilities','Allow uncertainty to remain'],note:'Prayer invites dependence, and Scripture keeps our interpretation accountable.'},
  {label:'I talk it through with someone',next:'What do you value most in that conversation?',follow:['Someone who listens first','An honest challenge','A clear recommendation','Prayer and encouragement'],note:'Support can deepen discernment, while the final responsibility for a decision remains our own.'}
 ]},
 {id:'humility',title:'Humility & service',match:/serv|call|ministry|work|fish|catch|glory|pride|humbl|increase|decrease|leader|chosen/i,ref:'John 3:30',prompt:'What is most difficult when you are asked to serve without being recognised?',choices:[
  {label:'Feeling unseen',next:'What would help you remain faithful when your effort goes unnoticed?',follow:['Remember why I began','Speak honestly about my needs','Pray for contentment','Celebrate someone else’s work'],note:'Faithfulness matters even when it is not visible, but honest communication also matters.'},
  {label:'Losing control of the outcome',next:'What would make it easier to entrust an outcome to someone else?',follow:['Agree on responsibilities','Know the other person’s strengths','Accept imperfection','Leave room for feedback'],note:'Service can require both accountability and the humility to release control.'},
  {label:'Comparing myself with others',next:'When comparison appears, what practice could redirect your attention?',follow:['Name something to be grateful for','Ask what I can learn','Focus on my own calling','Encourage the other person'],note:'Comparison can obscure the particular work entrusted to each person.'},
  {label:'Saying yes when I need boundaries',next:'What boundary would help you serve sustainably?',follow:['Clarify the scope','Say no to another task','Ask for support','Reserve time for rest'],note:'Love and service need not mean ignoring wise limits.'}
 ]},
 {id:'mercy',title:'Mercy & relationships',match:/love|enemy|mercy|judge|forgiv|reproach|family|compassion|sick|clean/i,ref:'Luke 6:36',prompt:'When someone disappoints you, what response comes most naturally?',choices:[
  {label:'I want to understand their reason',next:'What do you need before you can listen generously?',follow:['Space to settle my feelings','Their perspective','An acknowledgement of harm','A calm conversation'],note:'Understanding someone does not require excusing harmful behaviour.'},
  {label:'I withdraw to process it',next:'How can you communicate your need for space without leaving the other person guessing?',follow:['Agree on a time to talk','Say what I need clearly','Write down my thoughts','Invite a gentle check-in'],note:'Taking time can be thoughtful when it is paired with clear communication.'},
  {label:'I address it immediately',next:'What would help directness become both truthful and compassionate?',follow:['Ask a question first','Choose a calmer moment','Use specific observations','Listen before deciding'],note:'Truth and mercy work best together.'},
  {label:'I try to let it go quickly',next:'How do you know whether you have forgiven or merely avoided a difficult discussion?',follow:['Notice if resentment returns','Clarify what needs repair','Pray about the hurt','Talk about future expectations'],note:'Forgiveness and restoration are related but not identical.'}
 ]},
 {id:'word',title:'Scripture & discernment',match:/word|truth|doctrine|prophe|bible|teach|wisdom|hear|recognis|judge biblically|discern/i,ref:'Psalm 119:105',prompt:'When a passage challenges something you already believe, what do you tend to do?',choices:[
  {label:'Read the surrounding context',next:'Which context would you explore first?',follow:['The whole chapter','The original audience','Other relevant passages','The author’s purpose'],note:'A verse becomes clearer when read in its literary and historical setting.'},
  {label:'Look for another explanation',next:'How do you decide whether an explanation is trustworthy?',follow:['Compare it with Scripture','Consider the author’s assumptions','Ask a knowledgeable teacher','Check several interpretations'],note:'Alternative explanations can be useful without being equally well supported.'},
  {label:'Discuss it with someone',next:'What kind of discussion helps you learn rather than simply defend a position?',follow:['Honest questions','Careful reading together','Space to disagree','A willingness to revise'],note:'A good conversation tests interpretations against the text.'},
  {label:'Sit with the discomfort',next:'What could help reflection become deeper understanding?',follow:['Write the question down','Return to the text later','Pray for wisdom','Seek a trusted commentary'],note:'Unresolved questions need not be rushed, but they deserve continued inquiry.'}
 ]},
 {id:'hope',title:'Hope & new life',match:/jesus|christ|saviour|salvation|born again|resurrect|heaven|kingdom|light|water|messiah|life|holy spirit|spirit/i,ref:'John 14:27',prompt:'Where do you most need the hope of Christ to shape your ordinary life?',choices:[
  {label:'In the way I see myself',next:'What reminder from Scripture would help you practise grace toward yourself?',follow:['My worth is not my performance','I can acknowledge a mistake','Growth can be gradual','I can ask for help'],note:'Hope is more than positive feeling; it shapes a faithful response to truth.'},
  {label:'In a relationship',next:'What would it look like to carry hope into that relationship?',follow:['Listen more patiently','Speak with honesty','Offer forgiveness','Set a healthy boundary'],note:'Christian hope may change how we treat people without guaranteeing their response.'},
  {label:'In an unresolved situation',next:'What is within your responsibility today?',follow:['Take one small action','Pray without rushing','Ask for counsel','Accept what I cannot control'],note:'Hope and uncertainty can coexist.'},
  {label:'In how I use my time',next:'What small change would reflect your priorities?',follow:['Make space for Scripture','Serve someone quietly','Rest intentionally','Reconnect with a loved one'],note:'Hope is often expressed through ordinary, repeated choices.'}
 ]},
 {id:'worship',title:'Prayer & worship',match:/pray|worship|sabbath|fast|lord.s day|temple|offering|father.s business/i,ref:'John 4:24',prompt:'What most often gets in the way of meaningful prayer or worship?',choices:[
  {label:'A busy or distracted mind',next:'What might help you be more present?',follow:['A short quiet routine','Write down my concerns','Read a passage first','Pray aloud with someone'],note:'Attention can be cultivated without making prayer a performance.'},
  {label:'Uncertainty about what to say',next:'What would make starting a prayer easier?',follow:['Begin with thanksgiving','Use words from a Psalm','Be honest about confusion','Keep it brief and sincere'],note:'Honest words matter more than polished words.'},
  {label:'Feeling spiritually distant',next:'What first step could you take without pretending to feel differently?',follow:['Read a short passage','Ask for help in prayer','Talk with a trusted person','Simply begin again'],note:'A season of distance is an invitation to seek, not proof of failure.'},
  {label:'Turning devotion into routine',next:'How could a familiar practice become more attentive?',follow:['Pause to reflect','Ask a fresh question','Make space for silence','Apply one thing I learned'],note:'Regularity can support depth when we remain attentive.'}
 ]},
 {id:'growth',title:'Learning & growth',match:/grow|child|learn|journey|follow|step|walk|strength|tempt/i,ref:'Philippians 1:6',prompt:'When personal growth feels slow, what helps you keep going?',choices:[
  {label:'Remembering previous progress',next:'What evidence of growth would be meaningful to you?',follow:['A changed response','More patience','A difficult conversation','Greater consistency'],note:'Growth is often easier to recognise in hindsight than in the moment.'},
  {label:'Having someone encourage me',next:'What kind of encouragement feels most helpful?',follow:['A specific observation','An honest question','Practical help','Prayer together'],note:'Encouragement is strongest when it is truthful and concrete.'},
  {label:'Building a simple habit',next:'What makes a habit sustainable for you?',follow:['A small first step','A regular time','A shared commitment','Permission to begin again'],note:'Consistency need not become a measure of spiritual worth.'},
  {label:'Revisiting why it matters',next:'Which purpose would make your next step clearer?',follow:['Faithfulness to God','Care for someone','A personal conviction','A responsibility I accepted'],note:'A meaningful purpose can give direction to ordinary practice.'}
 ]}
];
function reflectionTheme(lesson){return REFLECTION_THEMES.find(x=>x.match.test(lesson.title))||REFLECTION_THEMES[4]}
const reflectionStore=()=>Array.isArray(data.reflectionEntries)?data.reflectionEntries:[];
const reflectionToday=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
let reflectionDraft=null;
let reflectionWindow=14;
function reflectionLesson(){const pick=document.getElementById('reflection-lesson');return RPG.find(x=>x.date===pick?.value)||RPG[0]}
function reflectionSetStatus(v){const el=document.getElementById('reflection-status');if(el)el.textContent=v}
function reflectionCopy(person,field,value){if(reflectionDraft?.[person])reflectionDraft[person][field]=value}
function reflectionParticipant(){
 const p=reflectionDraft.people[reflectionDraft.person];
 const theme=reflectionDraft.theme;
 const area=document.getElementById('reflection-flow');
 let html='<div class="reflection-heading"><span>REFLECTION '+(reflectionDraft.person+1)+' OF 2</span><span>'+escapeHTML(p.name)+'</span></div><div class="reflection-steps">'+[0,1,2].map((x)=>'<i class="'+(x<=reflectionDraft.step?'active':'')+'"></i>').join('')+'</div>';
 if(reflectionDraft.step===0){
  html+='<div class="reflection-prompt"><small>FIRST THOUGHT</small><h3>'+escapeHTML(theme.prompt)+'</h3><p>Choose what feels closest to your experience. There is no correct answer.</p></div><div class="reflection-choices">'+theme.choices.map((c,i)=>'<button type="button" data-reflection-choice="'+i+'" class="'+(p.choice===i?'chosen':'')+'"><span>'+escapeHTML(c.label)+'</span><span aria-hidden="true">›</span></button>').join('')+'</div>';
 }else if(reflectionDraft.step===1){
  const choice=theme.choices[p.choice];
  html+='<div class="reflection-prompt"><small>A THOUGHT FROM YOUR ANSWER</small><h3>'+escapeHTML(choice.next)+'</h3><p>'+escapeHTML(choice.note)+'</p></div><div class="reflection-choices">'+choice.follow.map((c,i)=>'<button type="button" data-reflection-follow="'+i+'" class="'+(p.follow===i?'chosen':'')+'"><span>'+escapeHTML(c)+'</span><span aria-hidden="true">›</span></button>').join('')+'</div><button type="button" class="btn secondary" id="reflection-back">← Back to first thought</button>';
 }else{
  const choice=theme.choices[p.choice];
  html+='<div class="reflection-prompt"><small>YOUR OWN WORDS</small><h3>'+escapeHTML(choice.note)+'</h3><p>What does your response reveal about what you value, fear or hope for? How does the passage challenge or affirm it?</p></div><label for="reflection-note">Your reflection (optional)</label><textarea id="reflection-note" rows="5" maxlength="1600" placeholder="Something I am noticing…">'+escapeHTML(p.note||'')+'</textarea><div class="reflection-actions"><button type="button" class="btn" id="reflection-person-done">'+(reflectionDraft.person===0?'Hide answer and pass device →':'Reveal both journeys →')+'</button><button type="button" class="btn secondary" id="reflection-back">← Back</button></div>';
 }
 area.innerHTML=html;
 area.querySelectorAll('[data-reflection-choice]').forEach(btn=>btn.onclick=()=>{p.choice=Number(btn.dataset.reflectionChoice);p.follow=null;reflectionDraft.step=1;reflectionParticipant()});
 area.querySelectorAll('[data-reflection-follow]').forEach(btn=>btn.onclick=()=>{p.follow=Number(btn.dataset.reflectionFollow);reflectionDraft.step=2;reflectionParticipant()});
 const back=document.getElementById('reflection-back');if(back)back.onclick=()=>{reflectionDraft.step--;reflectionParticipant()};
 const done=document.getElementById('reflection-person-done');if(done)done.onclick=()=>{p.note=document.getElementById('reflection-note').value.trim();if(reflectionDraft.person===0){reflectionDraft.person=1;reflectionDraft.step=0;reflectionInterlude()}else reflectionReveal()};
}
function reflectionInterlude(){
 const area=document.getElementById('reflection-flow');
 area.innerHTML='<div class="reflection-prompt"><small>ANSWERS HIDDEN</small><h3>Pass the device to '+escapeHTML(reflectionDraft.people[1].name)+'.</h3><p>The first person’s responses are hidden until both have finished. Please don’t use the Back button to view them.</p></div><button id="reflection-ready" class="btn" type="button">I’m ready to answer →</button>';
 document.getElementById('reflection-ready').onclick=reflectionParticipant;
}
function reflectionReveal(){
 const {theme,people,lesson}=reflectionDraft;
 const show=p=>{const c=theme.choices[p.choice];return '<div class="reflection-result"><strong>'+escapeHTML(p.name)+'</strong><p>'+escapeHTML(c.label)+'</p><small>Follow-up: '+escapeHTML(c.follow[p.follow])+'</small>'+(p.note?'<blockquote>'+escapeHTML(p.note)+'</blockquote>':'')+'</div>'};
 const different=people[0].choice!==people[1].choice;
 document.getElementById('reflection-flow').innerHTML='<div class="reflection-prompt"><small>REVEAL · TWO PERSPECTIVES</small><h3>What did you discover?</h3><p>'+escapeHTML(lesson.passage)+' · '+escapeHTML(theme.title)+'</p></div><div class="reflection-results">'+people.map(show).join('')+'</div><div class="reflection-reading"><strong>Discuss together</strong><p>'+(different?'You began from different instincts. What experiences might explain that difference?':'You began from a similar instinct. Were your reasons the same?')+'</p><p>What in the Scripture challenges or supports your responses? Where might you need to listen more closely to one another?</p></div><label for="reflection-shared">One takeaway we want to remember (optional)</label><textarea id="reflection-shared" rows="3" maxlength="1600" placeholder="What we want to carry forward…"></textarea><label class="reflection-consent"><input id="reflection-retain" type="checkbox" checked><span>Save both people’s choices and written answers in this browser for future read-backs. This is not uploaded to Supabase.</span></label><div class="reflection-actions"><button id="reflection-finish" class="btn" type="button">Save this conversation</button><button id="reflection-discard" class="btn secondary" type="button">Finish without saving</button></div>';
 document.getElementById('reflection-finish').onclick=()=>{
  const retain=document.getElementById('reflection-retain').checked;
  if(!retain){reflectionDraft=null;reflectionSetStatus('Finished without saving private responses.');reflectionRenderIdle();return}
  const entry={id:(Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,9)),date:reflectionToday(),savedAt:new Date().toISOString(),lesson:lesson.date,title:lesson.title,passage:lesson.passage,theme:theme.id,people:people.map(p=>({name:p.name,choice:p.choice,follow:p.follow,note:p.note||''})),shared:document.getElementById('reflection-shared').value.trim()};
  data.reflectionEntries=[...reflectionStore(),entry];persist();
  reflectionDraft=null;reflectionSetStatus('Reflection saved privately on this device.');reflectionRenderIdle();reflectionRenderReview();reflectionRenderHistory();
 };
 document.getElementById('reflection-discard').onclick=()=>{reflectionDraft=null;reflectionSetStatus('Session ended. No answers were saved.');reflectionRenderIdle()};
}
function reflectionRenderIdle(){
 const area=document.getElementById('reflection-flow');if(!area)return;
 area.innerHTML='<div class="reflection-prompt"><small>READY TO BEGIN</small><h3>Start with a question. Follow where the conversation leads.</h3><p>Choose a lesson above. Each person selects a perspective, explores a follow-up, and writes an optional reflection. Then reveal your answers together.</p></div>';
}
function reflectionBegin(){
 const l=reflectionLesson();const t=reflectionTheme(l);
 const a=document.getElementById('reflection-person-a').value.trim().slice(0,40)||'Person A';
 const b=document.getElementById('reflection-person-b').value.trim().slice(0,40)||'Person B';
 reflectionDraft={lesson:l,theme:t,people:[{name:a,choice:null,follow:null,note:''},{name:b,choice:null,follow:null,note:''}],person:0,step:0};
 reflectionSetStatus('Each person answers privately. No responses are stored until you choose Save.');
 reflectionParticipant();
 document.getElementById('reflection-flow').scrollIntoView({block:'start',behavior:'smooth'});
}
function reflectionWindowEntries(days){
 const today=new Date();const start=new Date(today.getFullYear(),today.getMonth(),today.getDate()-days+1).getTime();
 return reflectionStore().filter(e=>e&&Array.isArray(e.people)&&Date.parse(e.date+'T12:00:00')>=start).sort((a,b)=>a.savedAt.localeCompare(b.savedAt));
}
function reflectionRenderReview(){
 const area=document.getElementById('reflection-review-output');if(!area)return;
 const entries=reflectionWindowEntries(reflectionWindow);
 const total=entries.length, responses=entries.flatMap(e=>e.people.map(p=>({...p,entry:e})));
 if(!total){area.innerHTML='<div class="reflection-reading"><strong>Nothing to read back yet</strong><p>Complete a guided reflection and choose Save. Your answers will appear here when you return.</p></div>';return}
 const counts={};for(const e of entries)counts[e.theme]=(counts[e.theme]||0)+1;
 const ordered=Object.entries(counts).sort((a,b)=>b[1]-a[1]);
 const primary=REFLECTION_THEMES.find(t=>t.id===ordered[0][0])||REFLECTION_THEMES[0];
 const primaryEntries=entries.filter(e=>e.theme===primary.id);
 const dominantChoices={};for(const e of primaryEntries)for(const p of e.people){dominantChoices[p.choice]=(dominantChoices[p.choice]||0)+1}
 const leadChoiceIndex=Object.entries(dominantChoices).sort((a,b)=>b[1]-a[1])[0]?.[0];
 const leadChoice=primary.choices[Number(leadChoiceIndex)]||primary.choices[0];
 const same=entries.filter(e=>e.people[0].choice===e.people[1].choice).length;
 const different=total-same;
 const snippets=responses.filter(p=>p.note?.trim()).slice(-4).reverse();
 const wide=entries.filter(e=>e.shared?.trim()).slice(-3).reverse();
 const longer=entries.length>=2;
 const food= longer
   ?'Across these conversations, '+primary.title.toLowerCase()+' came up most often. When your responses differ, what might each person be protecting, valuing, or hoping for? When they agree, are the reasons really the same? Return to the passages you studied and choose one small, shared practice for the coming fortnight.'
   :'You have started a meaningful record. What did each answer reveal about how you approach '+primary.title.toLowerCase()+'? What would you like to revisit after more conversations?';
 const escaped=escapeHTML;
 area.innerHTML='<div class="reflection-review-meta"><span>'+total+' SAVED CONVERSATION'+(total===1?'':'S')+'</span><span>'+reflectionWindow+'-DAY READ-BACK</span></div>'+
 '<h3>Your conversation patterns</h3><p>The most revisited theme was <strong>'+escaped(primary.title)+'</strong> ('+ordered[0][1]+' session'+(ordered[0][1]===1?'':'s')+'). You chose the same initial perspective in '+same+' session'+(same===1?'':'s')+' and different ones in '+different+'. These are observations, not personality scores.</p>'+
 '<div class="reflection-reading"><strong>Big food for thought</strong><p>'+escaped(food)+'</p><p class="tiny">Reflection grounded in the answers you saved. It does not assess your faith, relationship, or motives.</p></div>'+
 (snippets.length?'<h4>In your own words</h4>'+snippets.map(p=>'<blockquote class="reflection-quote">“'+escaped(p.note.slice(0,320))+'”<small>'+escaped(p.name)+' · '+escaped(p.entry.date)+'</small></blockquote>').join(''):'<p class="muted">No free-text reflections saved during this period.</p>')+
 (wide.length?'<h4>Shared takeaways</h4>'+wide.map(e=>'<p class="reflection-takeaway">'+escaped(e.shared)+'</p>').join(''):'')+
 '<div class="reflection-reading"><strong>One question to carry forward</strong><p>'+escaped(leadChoice.next)+'</p></div>'+
 '<p class="tiny">This is a local, rules-based read-back—not an AI-generated psychological analysis. It updates when you save new responses; nothing runs while the app is closed.</p>';
}
function reflectionRenderHistory(){
 const el=document.getElementById('reflection-history');if(!el)return;
 const entries=reflectionStore().slice().reverse().slice(0,20);
 el.innerHTML=entries.length?entries.map(e=>'<div class="reflection-history-row"><div><strong>'+escapeHTML(e.title||'Reflection')+'</strong><small>'+escapeHTML(e.date)+' · '+escapeHTML((e.people||[]).map(p=>p.name).join(' & '))+'</small></div><button type="button" data-delete-reflection="'+escapeHTML(e.id)+'" aria-label="Delete saved reflection">Delete</button></div>').join(''):'<p class="muted tiny">Nothing saved yet. Your conversations will appear here.</p>';
 el.querySelectorAll('[data-delete-reflection]').forEach(b=>b.onclick=()=>{
  if(!confirm('Delete this saved conversation and both sets of answers permanently from this device?'))return;
  data.reflectionEntries=reflectionStore().filter(e=>e.id!==b.dataset.deleteReflection);persist();reflectionRenderHistory();reflectionRenderReview();
 });
}
function reflectionInit(){
 const select=document.getElementById('reflection-lesson');if(!select)return;
 if(!select.options.length)select.innerHTML=RPG.map(r=>'<option value="'+r.date+'">Day '+r.day+' · '+escapeHTML(r.title)+'</option>').join('');
 select.value='2027-01-01';
 const field=document.getElementById('reflection-theme');const update=()=>{const l=reflectionLesson();const t=reflectionTheme(l);field.textContent=t.title+' · '+l.passage};
 select.onchange=update;update();
 document.getElementById('reflection-start').onclick=reflectionBegin;
 document.getElementById('reflection-window').onchange=e=>{reflectionWindow=Number(e.target.value)===30?30:14;reflectionRenderReview()};
 reflectionRenderIdle();reflectionRenderReview();reflectionRenderHistory();
}
reflectionInit();
