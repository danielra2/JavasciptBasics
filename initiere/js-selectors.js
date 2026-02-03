function teorie(){
  // Script pentru testare rapidă
console.log("=== GHID TESTARE SELECTORI ===");
console.log("\n1. Selectare după ID:");
console.log('   document.getElementById("main-content")');

console.log("\n2. Selectare după clasă:");
console.log('   document.getElementsByClassName("item")');
console.log('   document.querySelectorAll(".item")');

console.log("\n3. Selectare după tag:");
console.log('   document.getElementsByTagName("button")');
console.log('   document.querySelectorAll("button")');

console.log("\n4. Selectare după atribute:");
console.log("   document.querySelectorAll(\"[data-status='pending']\")");
console.log("   document.querySelectorAll(\"input[type='text']\")");

console.log("\n5. Selectori complexi:");
console.log('   document.querySelector(".section .item.active")');
console.log('   document.querySelectorAll("#section-table tbody tr")');

console.log("\n6. Pseudo-clase:");
console.log('   document.querySelector("li:first-child")');
console.log('   document.querySelectorAll("tr:nth-child(even)")');

console.log("\n7. Combinatori:");
console.log('   document.querySelectorAll(".nested-parent > .nested-child")');
console.log('   document.querySelectorAll(".section + .section")');

console.log("\n=== Începe să testezi! ===");

let p = document.querySelector(".dn-1");
//am selectat dupa clasa
//daca sunt mai multe elemente i-l selecteaza doar pe primul

console.log(p);

//------------------------------------//

p.classList.add("test-sel");

let a = document.getElementsByClassName("section");

console.log(a);

a[1].classList.add("test-sel");
// ne da toate elementele care au numele clasei egal cu ce am bagat noi
// ca sa facem class list add trb sa specificam concret pe care element vrem sa facem

//----------------------------------------/

let b = document.querySelectorAll("section");
console.log(b);
// ne da toate elementele cu clasa sau id ul ce il bagam noi

//----------------------------------------

let c = document.getElementsByTagName("div");
console.log(c);

let d = document.querySelectorAll("div");
console.log(d);

let e = document.querySelectorAll("[data-status=\'completed\']");
console.log(e);

let f = document.querySelector(".daniel");
console.log(f);
 f.style.border = "3px solid red";

// selecteaza elementele din clasa daniel si le pune intr un chenar rosu de 3 pixeli

let g = document.querySelector("#section-data-attributes.laptop");
console.log(g);

// ia clasa cu numele laptop din sectiunea cu id "section-data-attributes"

let h = document.querySelector('input[type="email"]');
console.log(h);

// selecteaza elementele care au la input type email

let i = document.querySelectorAll('.card[data-status="pending"]');
console.log(i);

// selecteaza elemente din clasa card care au data status "pending"

let j = document.querySelectorAll(".nested-parent .nested-grandchild");
console.log(j);

let k = document.querySelector("#data-table tr.active");
console.log(k);

// selecteaza doar randurile din tabelul cu id "data table"

let l = document.querySelector('button[data-action="cancel"]');
console.log(l);

//selecteaza butoanele care au data action "cancel"

let m = document.querySelector("#remember-me");
console.log(m);

// selecteaza elemente cu id "remember me"

let n = document.querySelector("h2 + div");
console.log(n);
// selecteaza elemente care au si h2 si div (elementele cu h2 dintr un div)

let o = document.querySelector(".item.active.highlight");
console.log(o);

// LA QUERYSELECTOR, DACA SUNT MAI MULTE ELEMENTE SE SELECTEAZA DOAR PRIMUL
// QUERYSELECTOR ALL LE IA PE TOATE
//GET ELEMENTS BY LE IA PE TOATE

}


function testQuerySelectorClasa(){
  
let f = document.querySelector(".daniel");
console.log(f);
 f.style.border = "3px solid red";

// selecteaza elementele din clasa daniel si le pune intr un chenar rosu de 3 pixeli
}

function testQuerySelectorClassInId(){
  let g = document.querySelector("#section-data-attributes.laptop");
console.log(g);

// ia clasa cu numele laptop din sectiunea cu id "section-data-attributes"
}

function testQuerySelectorInputType(){
  let h = document.querySelector('input[type="email"]');
console.log(h);
h.style.border = "3px solid red";

// selecteaza elementele care au la input type email
}

function testQuerySelectorDataStatus(){
  let i = document.querySelectorAll('.card[data-status="pending"]');
console.log(i);

}

function testQuerySelectorGrandChild(){
  let j = document.querySelectorAll(".nested-parent .nested-grandchild");
console.log(j);
}

function testQuerySelectorTabel(){
  let k = document.querySelector("#data-table tr.active");
console.log(k);
k.style.border="3px solid red"

// selecteaza doar randurile din tabelul cu id "data table" si clasa active
}

function testQuerySelectorButon(){
  let l = document.querySelector('button[data-action="cancel"]');
console.log(l);
l.style.border="3px solid red"

// selecteaza tagul button care are data action "cancel"

}

function testQuerySelectorId(){
  let m = document.querySelector("#remember-me");
console.log(m);
m.style.border="3px solid red"
// selecteaza primul element cu id-ul remember me

}
function testQuerySelectorH2Div(){
  let n = document.querySelector("h2 + div");
console.log(n);
n.style.border="3px solid red"
// selecteaza primul 
}
