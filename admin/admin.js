const $ = id => document.getElementById(id);
const UID = 'uJIf6X86ZoQtvFkbNPuyerucBqw2';
const config = {apiKey:'AIzaSyDjWLUaWez9gnaPn8pKhcP04jCClqIafKg',authDomain:'tuning-racer-circuit.firebaseapp.com',projectId:'tuning-racer-circuit',storageBucket:'tuning-racer-circuit.firebasestorage.app',messagingSenderId:'210335213179',appId:'1:210335213179:web:c09162ad962c8ab6bf24de'};
const schema = [
 ['rc_multiplier','Výdělek RC','number',1,0,10,0.1],['tt_multiplier','Výdělek TT','number',1,0,10,0.1],['ai_difficulty','Obtížnost AI (%)','number',100,50,200,1],['reward_upgrade_levels','Vylepšení za reklamu','number',3,1,10,1],['forced_ads_enabled','Automatické reklamy','boolean',true],['rewarded_ads_enabled','Odměňované reklamy','boolean',true],['event_enabled','Bonusová akce','boolean',false],['event_name','Název akce','text','Weekend Bonus',80],['maintenance_mode','Režim údržby','boolean',false],['welcome_message','Oznámení hráčům','text','',500]
];
let auth, db, ref, api, allowed=false, busy=false, loaded=false, generation=0;
function status(msg,error=false){$('status').textContent=msg;$('status').classList.toggle('error',error);}
function controls(){ $('save').disabled=!allowed||busy||!loaded; $('reload').disabled=!allowed||busy; $('defaults').disabled=!allowed||busy||!loaded; $('logout').disabled=busy; }
function setBusy(v){busy=v;controls();}
function defaults(){return Object.fromEntries(schema.map(([k,, ,v])=>[k,v]));}
function paint(data){for(const [k,,type] of schema){const el=$(k); if(type==='boolean')el.checked=data[k]===true;else el.value=data[k];}}
for(const [k,title,type,v,min,max,step] of schema){const field=document.createElement('div');field.className='field';const label=document.createElement('label');label.htmlFor=k;const el=document.createElement('input');el.id=k;el.type=type==='boolean'?'checkbox':type;if(type==='boolean'){label.append(el,document.createTextNode(title));}else{label.textContent=title;if(type==='number'){el.min=min;el.max=max;el.step=step;el.required=true;}else{el.maxLength=min;}field.append(label,el);}if(type==='boolean')field.append(label);const small=document.createElement('small');small.textContent=k;field.append(small);$('fields').append(field);}
paint(defaults());
function values(){const data={};for(const [k,,type] of schema){const e=$(k);data[k]=type==='boolean'?e.checked:type==='number'?e.valueAsNumber:e.value;}return data;}
function showLogin(){allowed=false;loaded=false;$('dashboard').hidden=true;$('login').hidden=false;$('logout').hidden=true;$('session').textContent='Nepřihlášen';$('password').value='';controls();}
async function load(){if(!allowed)return;const g=generation;loaded=false;setBusy(true);try{const snap=await api.getDocFromServer(ref);if(g!==generation)return;if(snap.exists()){const d=snap.data();paint({...defaults(),...d});$('lastSaved').textContent='Uloženo: '+(d.updatedAt?.toDate?.().toLocaleString('cs-CZ')||'čas neznámý');status('Firestore dostupný. Pracovní konfigurace načtena.');}else{paint(defaults());$('lastSaved').textContent='Zatím neuloženo – výchozí hodnoty';status('Přístup ověřen. Dokument zatím neexistuje; prvním uložením ho vytvoříš.');}loaded=true;}catch(e){if(g===generation){status('Načtení selhalo: '+(e.code||e.message),true);$('lastSaved').textContent='Načtení neověřeno';}}finally{if(g===generation)setBusy(false);}}
$('loginForm').addEventListener('submit',async e=>{e.preventDefault();$('loginBtn').disabled=true;try{await api.signInWithEmailAndPassword(auth,$('email').value.trim(),$('password').value);}catch(err){status('Přihlášení selhalo: '+(err.code||err.message),true);}finally{$('password').value='';$('loginBtn').disabled=false;}});
$('logout').addEventListener('click',async()=>{try{await api.signOut(auth);}catch(e){status('Odhlášení selhalo: '+(e.code||e.message),true);}});
$('reload').addEventListener('click',()=>{if(confirm('Načíst hodnoty ze serveru a zahodit neuložené úpravy?'))load();});
$('defaults').addEventListener('click',()=>{paint(defaults());status('Výchozí hodnoty připravené. Nejsou ještě uložené.');});
$('configForm').addEventListener('submit',async e=>{e.preventDefault();if(!allowed||!loaded||busy||auth.currentUser?.uid!==UID)return;if(!e.target.reportValidity())return;if(!confirm('Uložit pracovní konfiguraci do Firestore? Hra zatím tyto změny nepřebírá.'))return;setBusy(true);const g=generation;try{await api.setDoc(ref,{...values(),updatedAt:api.serverTimestamp(),updatedBy:UID});if(g!==generation)return;await load();}catch(err){if(g===generation)status('Uložení selhalo: '+(err.code||err.message),true);}finally{if(g===generation)setBusy(false);}});
try{
 const base='https://www.gstatic.com/firebasejs/13.4.0/';
 const [app,a,f]=await Promise.all([import(base+'firebase-app.js'),import(base+'firebase-auth.js'),import(base+'firebase-firestore.js')]);
 api={...a,...f};const firebase=app.initializeApp(config);auth=a.getAuth(firebase);db=f.getFirestore(firebase);ref=f.doc(db,'admin_config','game');await a.setPersistence(auth,a.browserSessionPersistence);
 a.onAuthStateChanged(auth,async user=>{generation++;setBusy(false);if(!user){showLogin();if(!$('status').classList.contains('error'))status('Přihlas se administrátorským účtem.');return;}if(user.uid!==UID){showLogin();status('Tento účet nemá oprávnění správce.',true);await a.signOut(auth);return;}allowed=true;$('login').hidden=true;$('dashboard').hidden=false;$('logout').hidden=false;$('session').textContent='Správce · přihlášen';await load();});
 $('loginBtn').disabled=false;
}catch(e){status('Firebase SDK nelze spustit: '+(e.code||e.message)+'. Ověř internet, HTTPS a dostupnost Google CDN.',true);}
