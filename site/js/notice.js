"use strict";
const input=document.querySelector("#notice-keyword"), result=document.querySelector("#notice-results"), official=document.querySelector("#official-search");
function render(){
 const q=input.value.trim();
 result.textContent=q ? "공식 통합검색 검색어: "+q : "전체 공지를 공식 게시판에서 확인할 수 있습니다.";
 official.href=q ? "https://www.smu.ac.kr/search/search.do?"+new URLSearchParams({menu:"통합검색",qt:q}) : "https://software.smu.ac.kr/software/community/sm_notice.do";
 official.textContent=q ? "공식 대학 통합검색 열기 ↗" : "공식 상명공지 전체보기 ↗";
}
document.querySelector("#notice-search").addEventListener("submit",e=>{e.preventDefault();render()});
document.querySelector("#notice-all").addEventListener("click",()=>{input.value="";render()});
render();
