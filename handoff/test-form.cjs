const {readFileSync}=require('node:fs');
const {runInNewContext}=require('node:vm');
const assert=require('node:assert/strict');

function createHarness(lang, query='') {
  const timers=[], recordings=[];
  function element(id='',value='') {
    const attrs=new Map(), listeners=new Map();
    return {id,value,dataset:{},hidden:false,checked:false,textContent:'',disabled:false,focused:false,
      addEventListener(type,handler){listeners.set(type,handler);},
      emit(type){let prevented=false;listeners.get(type)?.({preventDefault(){prevented=true;}});return prevented;},
      setAttribute(k,v){attrs.set(k,v);},getAttribute(k){return attrs.get(k);},removeAttribute(k){attrs.delete(k);},
      focus(){this.focused=true;},append(child){this.child=child;},querySelector(){return this.button;}
    };
  }
  const service=element('prototype-service'),goal=element('goal'),name=element('name'),contact=element('prototype-contact');
  const choices=['research','campaign','seo'].map(value=>element('',value));
  const groups=choices.map(choice=>{
    const khan=element();
    const count=element();
    khan.querySelectorAll=()=>choice.checked?[choice]:[];
    khan.querySelector=()=>count;
    choice.closest=()=>khan;
    return khan;
  });
  service.querySelectorAll=selector=>selector==='details'?groups:choices;
  const serviceError=element('prototype-service-error');
  serviceError.hidden=true;
  const status=element(),submit=element(),failure=element(),next=element(),challenge=element(),choose=element();
  const back=element(),mode=element();
  challenge.dataset.projectRoute='challenge';choose.dataset.projectRoute='service';
  const stages=['route','service','details'].map(label=>{const node=element();node.dataset.projectStage=label;node.hidden=label!=='route';node.button=element();return node;});
  const map=new Map([[service.id,service],[goal.id,goal],[name.id,name],[contact.id,contact],['form-mode',mode]]);
  for(const node of [service,goal,name,contact])map.set(node.id+'-error',element(node.id+'-error'));
  const form=element('project-form');map.set(form.id,form);
  form.querySelector=s=>({'#prototype-service':service,'#prototype-service-error':serviceError,'#prototype-contact':contact,'[data-project-status]':status,'button[type="submit"]':submit,'[data-project-failure]':failure,'[data-project-next]':next})[s];
  form.querySelectorAll=s=>({'input[required], textarea[required]':[goal,name,contact],'[data-project-stage]':stages,'[data-project-route]':[challenge,choose],'[data-project-back]':[back]})[s];
  form.reset=()=>{for(const node of [goal,name,contact])node.value='';for(const choice of choices)choice.checked=false;failure.checked=false;};
  const context={window:{setTimeout:cb=>timers.push(cb),MatafDemoForms:{notice(){},submit(...args){recordings.push(args);}}},document:{documentElement:{lang},getElementById:id=>map.get(id),createElement:()=>element()},URLSearchParams,location:{search:query},fetch(){throw Error('unexpected network call');},localStorage:{setItem(){throw Error('unexpected storage write');}}};
  runInNewContext(readFileSync('prototype-form-copy.js','utf8'),context);
  runInNewContext(readFileSync('prototype-form.js','utf8'),context);
  return {recordings,service,choices,groups,serviceError,goal,name,contact,status,submit,failure,next,challenge,choose,back,mode,form,timers,stages,copy:context.window.MATAF_PROTOTYPE_FORM[lang]};
}
for(const lang of ['fa','en','ar','ru']){
 const h=createHarness(lang,'?mode=meeting');
 assert.equal(h.mode.textContent,h.copy.meeting);
 h.challenge.emit('click');assert.equal(h.stages[2].hidden,false);
 assert(h.form.emit('submit'));assert.equal(h.goal.getAttribute('aria-invalid'),'true');
 h.goal.value='demo challenge';h.goal.emit('input');h.name.value='test';h.contact.value='bad';
 h.form.emit('submit');assert.equal(h.contact.getAttribute('aria-invalid'),'true');
 h.contact.value='+۹۸ ۹۱۲ ۱۲۳ ۴۵۶۷';h.form.emit('submit');
 assert.equal(h.recordings.length,1);
 assert.equal(h.recordings[0][0],'project');
 assert.equal(h.recordings[0][3].route,'challenge');
 assert.equal(h.goal.value,'demo challenge');
 const selected=createHarness(lang,'?service=seo');assert.equal(selected.choices[2].checked,true);
 assert.equal(selected.groups[2].open,true);
 selected.choices[2].checked=false;
 selected.next.emit('click');assert.equal(selected.serviceError.hidden,false);
 for(const choice of selected.choices) choice.checked=true;
 selected.service.emit('change');assert.equal(selected.serviceError.hidden,true);
 selected.next.emit('click');selected.goal.value='keep';
 selected.back.emit('click');assert(selected.choices.every(choice=>choice.checked));
 selected.next.emit('click');assert.equal(selected.goal.value,'keep');
 console.log(lang+': project path, selection, validation, demo registration passed');
}
