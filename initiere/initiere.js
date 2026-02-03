

function suma(a, b) {
    return a + b;
}

//functie ce calculeaza suma cifrelor unui numar
function sumaCifrelor(numar){
   let suma=0;
    while(numar!=0){
        suma+=numar%10;
        numar=Math.floor(numar/10);

    }

    return suma;
}



//functie ce face suma unui array

function sumaCifreArray(lista){
    let suma=0;

    // for(let i=0;i<lista.length;i++){
    //     suma+=lista[i];
    // }

    lista.forEach(element => {
        suma+=element;
    });
    return suma;
}




let masina1={
    marca:"test",
    model:"test2",
    an:1993,
    rulata:true
}

let masina2={
    marca:"Audi",
    model:"A4",
    an:2009,
    rulata:true
}
let masina3={
    marca:"Bmw",
    model:"E90",
    an:2008,
    rulata:true
}

let masina4={
    marca:"Volkswagen",
    model:"Golf",
    an:2012,
    rulata:true
}

let masina5={
    marca:"Ford",
    model:"Focus",
    an:2015,
    rulata:true
}

let masina6={
    marca:"Mercedes-Benz",
    model:"C-Class",
    an:2018,
    rulata:true
}

let masina7={
    marca:"Dacia",
    model:"Logan",
    an:2020,
    rulata:true
}

let masina8={
    marca:"Renault",
    model:"Megane",
    an:2016,
    rulata:true
}

let masina9={
    marca:"Toyota",
    model:"Corolla",
    an:2019,
    rulata:false
}

let masina10={
    marca:"Opel",
    model:"Astra",
    an:2014,
    rulata:true
}

let masini=[];


masini.push(masina1);
masini.push(masina2);
masini.push(masina3);
masini.push(masina4);
masini.push(masina5);
masini.push(masina6);
masini.push(masina7);
masini.push(masina8);
masini.push(masina9);
masini.push(masina10);


function afisareMasini(arr){
    arr.forEach(element=>{
        console.log(element.marca)
    });
}








