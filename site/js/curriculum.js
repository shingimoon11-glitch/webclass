'use strict';
// Local data works both from file:// and Live Server.
let grade=0;
const buttons=[...document.querySelectorAll('[data-grade]')], semester=document.querySelector('#semester'), search=document.querySelector('#course-search'), results=document.querySelector('#course-results');
search.value=new URLSearchParams(location.search).get('q')||'';
function make(tag,text,cls){const el=document.createElement(tag);if(text!==undefined)el.textContent=text;if(cls)el.className=cls;return el}
function render(){const term=Number(semester.value), keyword=search.value.trim().toLowerCase();const filtered=COURSES.filter(c=>(!grade||c.grade===grade)&&(!term||c.semester===term)&&(!keyword||`${c.name} ${c.code}`.toLowerCase().includes(keyword))).sort((a,b)=>a.grade-b.grade||a.semester-b.semester||a.code.localeCompare(b.code));results.replaceChildren();document.querySelector('#course-count').textContent=`총 ${filtered.length}개 교과목 항목`;
if(!filtered.length){results.append(make('p','검색 결과가 없습니다. 검색 조건을 변경해 주세요.','note'));return}
for(let g=1;g<=4;g++)for(let s=1;s<=2;s++){const group=filtered.filter(c=>c.grade===g&&c.semester===s);if(!group.length)continue;results.append(make('h3',`${g}학년 ${s}학기`,'semester-title'));const wrap=make('div',undefined,'table-scroll'), table=make('table'),head=make('thead'),tr=make('tr');table.setAttribute('aria-label',`${g}학년 ${s}학기 교육과정`);['교과목명','학수번호','이수구분','학점','시간'].forEach(h=>{const th=make('th',h);th.scope='col';tr.append(th)});head.append(tr);table.append(head);const body=make('tbody');group.forEach(c=>{const tr=make('tr');[c.name,c.code,c.type,c.credit,c.hours].forEach(v=>tr.append(make('td',v)));body.append(tr)});table.append(body);wrap.append(table);results.append(wrap)} }
function selectGrade(g){grade=g;buttons.forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.grade)===g)));render()}
buttons.forEach(b=>b.addEventListener('click',()=>selectGrade(Number(b.dataset.grade))));semester.addEventListener('change',render);search.addEventListener('input',render);document.querySelector('#reset-course').addEventListener('click',()=>{semester.value='0';search.value='';selectGrade(0)});render();
