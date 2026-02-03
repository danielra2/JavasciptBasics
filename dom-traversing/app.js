// ============================================
// 20 EXERCIȚII DOM TRAVERSING & MANIPULATION
// ============================================
// Deschide dom-practice.html în browser
// Copiază câte un exercițiu în consolă și rezolvă-l
// Verifică rezultatul în pagină

console.log("🎯 20 Exerciții DOM - Începe să codezi!");
console.log("📋 Instrucțiuni: Rezolvă fiecare exercițiu și verifică rezultatul vizual în pagină");

// ============================================
// EXERCIȚIUL 1: Schimbă titlul paginii
// ============================================
// Schimbă textul din <h1> din header la "Master DOM Manipulation"
// Hint: getElementById sau querySelector + textContent

// SOLUȚIA TA:

function sol1(){
    let a= document.querySelector('.problema1');
    a.textContent="Master DOM Manipulation";
    console.log(a);
}



// ============================================
// EXERCIȚIUL 2: Adaugă o clasă nouă
// ============================================
// Adaugă clasa "highlight" la primul card de produs
// Hint: querySelector('.card') + classList.add()

// SOLUȚIA TA:

function sol2(){
    let b=document.querySelector('.card');
    b.classList.add('highlight')
    console.log(b);
}





// ============================================
// EXERCIȚIUL 3: Schimbă prețul unui produs
// ============================================
// Schimbă prețul primului produs la "1999 RON"
// Hint: querySelector('.price') + textContent

// SOLUȚIA TA:

function sol3(){
   let c= document.querySelector('.card .price');
   c.textContent="1999 RON"
   
}




// ============================================
// EXERCIȚIUL 4: Ascunde un element
// ============================================
// Ascunde al treilea card de produs
// Hint: querySelectorAll('.card')[2] + classList.add('hidden')
// sau style.display = 'none'

// SOLUȚIA TA:

function sol4(){
    let d = document.querySelectorAll('.card')[2];
    console.log(d);
    d.classList.add('hidden');
}





// ============================================
// EXERCIȚIUL 5: Schimbă culoarea de fundal
// ============================================
// Schimbă culoarea de fundal a tuturor badge-urilor la roșu
// Hint: querySelectorAll('.badge') + forEach + style.background

// SOLUȚIA TA:

function sol5(){
    let e= document.querySelectorAll('.badge');
    Array.from(e).forEach(element => {
        
        element.style.background="red";
    });
    
}




// ============================================
// EXERCIȚIUL 6: Traversing - Găsește părintele
// ============================================
// Pornind de la primul buton "Adaugă în coș", găsește și afișează 
// titlul produsului (h3) din card-ul părinte
// Hint: closest('.card') + querySelector('h3')

// SOLUȚIA TA:

function sol6(){
    let f= document.querySelector('add-to-cart1');
    let g=f.closest('.card');
    g.querySelector('h3');

    console.log(h3);
}






// ============================================
// EXERCIȚIUL 7: Modifică atribute
// ============================================
// Schimbă atributul data-category al primului card la "super-oferta"
// Hint: setAttribute() sau direct element.dataset.category

// SOLUȚIA TA:
function sol7() {
    let a =document.querySelector('.card');
    a.dataset.category = "super-oferta";
}




// ============================================
// EXERCIȚIUL 8: Adaugă un nou element
// ============================================
// Creează un nou badge cu textul "OFERTĂ" și adaugă-l în primul card
// Hint: createElement('span') + classList.add('badge') + appendChild()

// SOLUȚIA TA:

function sol8() {
    let a =document.querySelector('.card');
    let b =document.createElement('span');
    b.classList.add('badge');
    b.textContent = "OFERTĂ";
    a.appendChild(b);
}




// ============================================
// EXERCIȚIUL 9: Șterge elemente
// ============================================
// Șterge toate badge-urile cu textul "Reducere"
// Hint: querySelectorAll('.badge') + forEach + verifică textContent + remove()

// SOLUȚIA TA:

function sol9() {
    let a = document.querySelectorAll('.badge');
    a.forEach(b => {
        if (b.textContent==="Reducere") {
            b.remove();
        }
    });
}




// ============================================
// EXERCIȚIUL 10: Traversing pe tabel
// ============================================
// Găsește toate celulele (td) cu status "Activ" din tabelul de utilizatori
// și colorează-le fundalul în verde
// Hint: querySelectorAll('.user-status') + verifică textContent + style.background

// SOLUȚIA TA:

function sol10() {
    let a =document.querySelectorAll('.user-status');
    a.forEach(b => {
        if (b.textContent ==="Activ") {
            b.style.background= "lightgreen";
        }
    });
}




// ============================================
// EXERCIȚIUL 11: Manipulare formular
// ============================================
// Setează valoarea input-ului de email la "test@example.com"
// Hint: getElementById('email') + value

// SOLUȚIA TA:

function sol11() {
    let a = document.getElementById('email');
    a.value = "test@example.com";
}




// ============================================
// EXERCIȚIUL 12: Clonare element
// ============================================
// Clonează primul card de produs și adaugă-l la sfârșitul grid-ului
// Hint: querySelector('.card').cloneNode(true) + appendChild()

// SOLUȚIA TA:

function sol12() {
    let a =document.querySelector('.card');
    let b =a.cloneNode(true);
    let c =document.getElementById('products-grid');
    c.appendChild(b);
}




// ============================================
// EXERCIȚIUL 13: Traversing complex
// ============================================
// Pornind de la secțiunea cu id "produse", găsește toate titlurile 
// produselor (h3) și afișează-le într-un array
// Hint: querySelector('#produse') + querySelectorAll('.product-title') + map

// SOLUȚIA TA:

function sol13() {
    let a =document.querySelector('#produse');
    let b =a.querySelectorAll('.product-title');
    let c =Array.from(b).map(d => d.textContent);
    console.log(c);
}




// ============================================
// EXERCIȚIUL 14: Modifică stiluri multiple
// ============================================
// Pentru al doilea card, schimbă culoarea textului la alb și 
// fundalul la albastru închis
// Hint: querySelectorAll('.card')[1] + style.color + style.background

// SOLUȚIA TA:

function sol14(){
    let a =document.querySelectorAll('.card')[1];
    a.style.color ="white";
    a.style.background = "darkblue";
}




// ============================================
// EXERCIȚIUL 15: Filtrare și modificare
// ============================================
// Găsește toate card-urile cu data-category="electronice" și
// adaugă-le un border roșu de 3px
// Hint: querySelectorAll('[data-category="electronice"]') + style.border

// SOLUȚIA TA:

function sol15() {
    let a= document.querySelectorAll('.card[data-category="electronice"]');
    a.forEach(b => {
        b.style.border="3px solid red";
    });
}




// ============================================
// EXERCIȚIUL 16: Inserare înainte de element
// ============================================
// Creează un paragraf nou cu textul "Produse în ofertă!" și 
// inserează-l ÎNAINTE de grid-ul de produse
// Hint: createElement('p') + insertBefore() sau before()

// SOLUȚIA TA:

function sol16() {
    let a=document.createElement('p');
    a.textContent ="Produse în ofertă!";
    let b =document.getElementById('products-grid');
    b.before(a);
}




// ============================================
// EXERCIȚIUL 17: Traversing pe liste imbricate
// ============================================
// Găsește toate elementele <li> care conțin text "React" și 
// schimbă-le culoarea textului la portocaliu
// Hint: querySelectorAll('li') + filter după textContent + style.color

// SOLUȚIA TA:

function sol17() {
    let a = document.querySelectorAll('li');
    a.forEach(b =>{
        if (b.textContent.includes("React")) {
            b.style.color = "orange";
        }
    });
}




// ============================================
// EXERCIȚIUL 18: Numără și afișează
// ============================================
// Numără câte produse au badge-ul "Nou" și afișează rezultatul
// în consolă cu un mesaj: "Există X produse noi"
// Hint: querySelectorAll pentru cards + filter după badge + length

// SOLUȚIA TA:






// ============================================
// EXERCIȚIUL 19: Modifică mai multe proprietăți
// ============================================
// Pentru ultimul card din galeria de imagini:
// - Schimbă emoji-ul la "⭐"
// - Adaugă un border galben de 5px
// - Mărește font-size la 5em
// Hint: querySelector + nth-child sau querySelectorAll + ultimul element

// SOLUȚIA TA:

function sol19() {
    let a= document.querySelectorAll('.image-placeholder');
    let b = a[a.length - 1];
    b.textContent = "⭐";
    b.style.border = "5px solid yellow";
    b.style.fontSize = "5em";
}




// ============================================
// EXERCIȚIUL 20: Creare card complet nou
// ============================================
// Creează un card nou complet funcțional cu:
// - Un badge "FRESH"
// - Titlu: "Monitor 4K"
// - Descriere: "27 inch, IPS, 144Hz"
// - Preț: "1500 RON"
// - Buton "Adaugă în coș"
// Apoi adaugă-l în grid-ul de produse
// Hint: createElement pentru fiecare element + appendChild

// SOLUȚIA TA:

function sol20() {
    let a = document.getElementById('products-grid');
    let b = document.createElement('div');
    b.className = 'card';
    b.innerHTML = `<span class="badge">FRESH</span> <h3 class="product-title">Monitor 4K</h3> <p class="product-description">27 inch, IPS, 144Hz</p><p class="price">1500 ron</p>
        <button class="add-to-cart">Adauga sn cos</button>
    `;
    a.appendChild(b);
}