// let title = document.querySelector('#title');

// console.log(title.id);

// const title = {
//     tag: "h1",
//     id: "title",
//     className:"title",
//     textContent:"salom mir"
// }
// console.log(title.tag);



// const obj = {
//     state: 'orindan turgam'
// }
// console.log(obj.name);
// obj.name = ' Otirgan';
// title.textContent = 'Axror'

// let taom = prompt('write taom')
// let price = +prompt('write price')
// for (let taom >stop     )
// let title = document.getElementById("title");


// if (userText) {
//   title.textContent = userText;
// }


  
  const wrapper = document.querySelector('.wrapper');
  const summ = document.querySelector('.summa');
  let summa = 0 
  function zakaz() {
    let taom = prompt("Taom nomi (yoki 'stop' deb yozing" );
  
    if (taom ==='stop' || taom == null ) {
    return false ;
   }
   let narxi = +prompt('taom price: ');
   summa += narxi
  const title = document.createElement('h2');
  const price = document.createElement('p');

   title.textContent = taom;
   price.textContent = ` Narxi: ${narxi} som `;
   summ.textContent = `Umumiy: ${summa} som`;

   wrapper.appendChild(title);
   wrapper.append(price);

  return true ;
  }
  
  while (true) {
  let davomEt = zakaz();
  if (!davomEt) {
    alert("Buyurtma qabul qilish to‘xtatildi.");
    break;
  }
}
