const TITLES=[
["Student marks","calculate a student's total marks, percentage and division from three subjects"],
["Digit counter","check whether a number has one, two or three digits"],
["TV price calculator","calculate the net price of a television after discount, using a menu"],
["Palindrome number","check whether a number is a palindrome"],
["Prime number","check whether a number is prime"],
["Armstrong numbers","print all Armstrong numbers up to a given limit"],
["Diamond pattern","print a diamond pattern of X"],
["Decimal to binary","convert a decimal number into binary"],
["Two largest values","find the first and second maximum elements of an array"],
["Searching","search an array using linear search and binary search from a menu"],
["Insert in array","insert a new element into an array at a given position"],
["Sorting","sort an array using selection sort and bubble sort from a menu"],
["Unique & prime","read unique array elements and print the prime ones"],
["Number series","print all consecutive digit groups of a number"],
["Matrix multiply","multiply two matrices"],
["Row sums","print a matrix with the sum of each row"],
["Column sums","print a matrix with the sum of each column"],
["String series","print all consecutive character groups of a string"],
["Reversed cubes","print the series of cubes with their digits reversed"],
["Fibonacci","print the Fibonacci series up to a limit"]];
const KW=/^(?:auto|break|case|const|continue|default|do|else|for|goto|if|return|sizeof|static|struct|switch|typedef|while)$/;
const TY=/^(?:int|char|float|double|void|long|short|unsigned|signed)$/;
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
function highlight(src){
 const re=/(\/\*[\s\S]*?\*\/|\/\/.*)|("(?:\\.|[^"\\])*")|(^[ \t]*#.*)|('(?:\\.|[^'\\])+')|(\b\d+(?:\.\d+)?\b)|([A-Za-z_]\w*)(\s*\()?/gm;
 let out='',last=0,m;
 while((m=re.exec(src))){
  out+=esc(src.slice(last,m.index));last=re.lastIndex;
  const x=m[0];
  if(m[1])out+=`<span class="c">${esc(x)}</span>`;
  else if(m[2])out+=`<span class="s">${esc(x).replace(/(%[-.\d]*[a-z]|\\[nt"\\])/g,'<span class="e">$1</span>')}</span>`;
  else if(m[3])out+=`<span class="p">${esc(x)}</span>`;
  else if(m[4])out+=`<span class="s">${esc(x)}</span>`;
  else if(m[5])out+=`<span class="n">${x}</span>`;
  else{const w=m[6];
   if(KW.test(w))out+=`<span class="k">${w}</span>${esc(m[7]||'')}`;
   else if(TY.test(w))out+=`<span class="t">${w}</span>${esc(m[7]||'')}`;
   else if(m[7])out+=`<span class="f">${w}</span>${esc(m[7])}`;
   else out+=w;}
 }
 return out+esc(src.slice(last));
}
const $=id=>document.getElementById(id);
let current=0,rawCode='';
// Real file names are Program1.c ... Program20.c (capital P); Program12 ends in .C
const FILES=Array.from({length:20},(_,i)=>`programs/Program${i+1}.${i+1===12?'C':'c'}`);
const OUTFILES=Array.from({length:20},(_,i)=>`outputs/Output${i+1}.txt`);
async function getText(url){
 const r=await fetch(url);if(!r.ok)throw new Error('Cannot load '+url);
 return (await r.text()).replace(/\r\n/g,'\n').replace(/\n+$/,'');
}
const getCode=i=>getText(FILES[i]);
async function showOutput(i){
 const ps='<span class="ps">C:\\CProgramming&gt; '+FILES[i].split('/')[1].replace(/\.[cC]$/,'.exe')+'</span>\n';
 $('outlink').href=OUTFILES[i];
 let o;
 try{o=await getText(OUTFILES[i]);}catch(e){o='Sample output could not be loaded.';}
 if(i!==current)return;
 const body=esc(o).replace(/(──── screen cleared ────)/g,'<span class="cls">$1</span>');
 $('term').innerHTML=ps+body+'<span class="cur"></span>';
 $('term').scrollTop=0;
}
async function loadFile(i){
 current=i;location.hash='p'+(i+1);
 document.querySelectorAll('.menu button').forEach((b,j)=>b.classList.toggle('active',j===i));
 $('question').textContent='Write a program to '+TITLES[i][1];
 $('fname').textContent=FILES[i].split('/')[1];
 showOutput(i);
 $('prev').disabled=i===0;$('next').disabled=i===19;
 try{rawCode=await getCode(i);}catch(e){rawCode='';$('output').textContent='Cannot load file';$('gutter').textContent='';return;}
 $('output').innerHTML=highlight(rawCode);
 $('gutter').textContent=rawCode.split('\n').map((_,n)=>n+1).join('\n');
 $('codeWrap').scrollTop=0;
}
TITLES.forEach((t,i)=>{
 const li=document.createElement('li'),b=document.createElement('button');
 b.type='button';b.innerHTML=`<b>Program ${i+1}</b><span>${t[0]}</span>`;
 b.onclick=()=>loadFile(i);li.appendChild(b);$('menu').appendChild(li);
});
$('prev').onclick=()=>current>0&&loadFile(current-1);
$('next').onclick=()=>current<19&&loadFile(current+1);
$('copy').onclick=async()=>{
 try{await navigator.clipboard.writeText(rawCode);$('copy').textContent='Copied';$('copy').classList.add('done');
 setTimeout(()=>{$('copy').textContent='Copy code';$('copy').classList.remove('done');},1500);}catch(e){}
};
document.addEventListener('keydown',e=>{if(e.key==='ArrowRight')$('next').click();if(e.key==='ArrowLeft')$('prev').click();});
const start=parseInt((location.hash.match(/^#p(\d+)$/)||[])[1],10);
loadFile(start>=1&&start<=20?start-1:0);
