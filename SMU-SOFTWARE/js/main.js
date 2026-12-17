'use strict';
// Navigation: each dropdown can be opened by keyboard, click, or pointer.
const nav=document.querySelector('.nav'), menu=document.querySelector('.menu-toggle');
const groups=[...document.querySelectorAll('.nav-group')];
function closeGroups(except=null){groups.forEach(g=>{if(g!==except){g.classList.remove('open');g.querySelector('button').setAttribute('aria-expanded','false')}})}
function openGroup(g){closeGroups(g);g.classList.add('open');g.querySelector('button').setAttribute('aria-expanded','true')}
groups.forEach(g=>{const trigger=g.querySelector('button');trigger.addEventListener('click',e=>{if(e.detail>0&&matchMedia('(min-width:761px) and (hover:hover)').matches){openGroup(g)}else{g.classList.contains('open')?closeGroups():openGroup(g)}});g.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&matchMedia('(min-width:761px)').matches)openGroup(g)});g.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'&&matchMedia('(min-width:761px)').matches&&!g.contains(document.activeElement))closeGroups()});});
menu?.addEventListener('click',()=>{const state=nav.classList.toggle('mobile-open');menu.setAttribute('aria-expanded',String(state));if(!state)closeGroups()});
document.addEventListener('click',e=>{if(!nav?.contains(e.target)&&!menu?.contains(e.target)){closeGroups();nav?.classList.remove('mobile-open');menu?.setAttribute('aria-expanded','false')}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const current=groups.find(g=>g.classList.contains('open'));closeGroups();if(current)current.querySelector('button').focus();else if(nav?.classList.contains('mobile-open')){nav.classList.remove('mobile-open');menu.setAttribute('aria-expanded','false');menu.focus()}}});
const topButton=document.querySelector('.top-button');function updateTop(){topButton?.classList.toggle('show',window.scrollY>360)}window.addEventListener('scroll',updateTop,{passive:true});updateTop();topButton?.addEventListener('click',()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}));
