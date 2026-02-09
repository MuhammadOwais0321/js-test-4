let q_1 = [
  ["owais", `muhammad`],
  [`osman`, `ali`],
  [`irfan`, `noman`],
];
console.log(q_1);
let q_2 = [
  [0, 1, 2, 3],
  [1, 0, 1, 2],
  [2, 1, 0, 1],
];
console.log(q_2);

for (let i = 1; i <= 10; i++) {
  console.log(i);
}

let table_num = Number(prompt(`Enter a number to get table`))
let table_length = Number(prompt(`Enter till what length you want the table`))
for(let i = 0; i <= table_length ; i++){
    console.log(` ${table_num } x ${i} = ${table_num * i }`);
}
let q_5 = [ `apple`, `banana`, `mango`, `orange`,`strawberry`]
for(let i =0 ; i <q_5.length ; i++){
    console.log(`Element at index 0 is ${q_5[i]}`);
}
console.log(`Counting`);

for (let i = 1; i <= 15; i++) {
  console.log(i);
}
console.log(`Reverse counting`);

for (let i = 10; i >= 1; i--) {
  console.log(i);
}
console.log(`Even:`);

for (let i = 0; i <= 20; i++) {
  if (i % 2 == 0) {
    console.log(i);
  }
}
console.log(`Odd:`);

for (let i = 1; i <= 19; i++) {
  if (i % 2 == 1) {
    console.log(i);
  }
}
console.log(`Series:`);

for (let i = 0; i <= 20; i++) {
  if (i % 2 == 0) {
    console.log(`${i}k`);
  }
}
let q_7 = [`cake`, `apple pie`, `cookie`, `chips`, `patties`];

let search = prompt(`Welcome to ABC Bakery What do you want to ordre`);
let search1 = search.toLowerCase();
let place = q_7.indexOf(search1);
if (q_7.includes(search1)) {
  alert(`${search} is available at index ${place} in our bakery`);
} else {
  alert(`We are sorry . ${search} is not available in our bakery`);
}

let q_8 = [24, 53, 78, 91, 12];
console.log(q_8);

console.log(`the largest number is ${Math.max(...q_8)}`);
let q_9 = [24, 53, 78, 91, 12];
console.log(q_8);

console.log(`the smallest number is ${Math.min(...q_8)}`);

let q_10 = 5;
for (let i = 1; i <= 20; i++) {
  console.log(q_10 * i);
}

let c_2_q_1 = prompt(`Enter your first name`)
let c_2_q_1_2 = prompt(`Enter your last name`)
alert(`welcome ${c_2_q_1.concat(` `.concat(c_2_q_1_2))}`)
let c_2_q_2 = prompt(`Enter your favorite phone `)
 let l_of_c_2_q_2 = c_2_q_2.length
 alert(`Length of string ${l_of_c_2_q_2}`)
let c_2_q_3 = `Pakistani`;
console.log(c_2_q_3);

console.log(`index of n is ${c_2_q_3.indexOf(`n`)}`);
let c_2_q_4 = `Hello World`;
console.log(c_2_q_4);
console.log(`last index of l is ${c_2_q_4.lastIndexOf(`l`)}`);
let c_2_q_5 = `Pakistani`;
console.log(c_2_q_5);
console.log(`Character at index 3 is ${c_2_q_5.charAt(3)}`);
let c_2_q_7 = `Hyderabad`;
console.log(c_2_q_7);
console.log(`After replacement:${c_2_q_7.replace(`Hydera`, `Islama`)}`);

let c_2_q_8 = `Ali and Sami are best friends. They play cricket and football together`;
console.log(c_2_q_8);
console.log(c_2_q_8.replaceAll(`and`, `&`));
let c_2_q_9 = `472`;
console.log(c_2_q_9);
console.log(typeof c_2_q_9);
console.log(Number(c_2_q_9));
let c_2_q_9_2 = Number(c_2_q_9);
console.log(typeof c_2_q_9_2);
let c_2_q_10 = prompt(`Enter anythig to convert upperCase`)
console.log(c_2_q_10);

console.log(c_2_q_10.toUpperCase());
let c_2_q_12 = 35.36
console.log(c_2_q_12);

let c_2_q_12_2 = String(c_2_q_12).replace(`.`,``)
console.log(c_2_q_12_2);

let c_2_q_13;
let isvalid;
do{
  c_2_q_13 = prompt(`Enter username`)
  isvalid = true ;

  for(let i = 0; i <= c_2_q_13.length; i++){
    let code = c_2_q_13.charCodeAt(i)

    if( code === 33 || code === 44 || code === 46 || code === 64){
      isvalid = false;
      alert(`Please enter a valid username`);
      break;
    }
  }
} while (!isvalid);
alert("Valid Username: " + c_2_q_13);

let c_2_q_15;
do {
  c_2_q_15 = prompt(`Create password`);
  isvalid = true;
  if (c_2_q_15.length < 6) {
    alert("Password must be at least 6 characters long");
    isvalid = false;
    continue;
  }
  let first_code = c_2_q_15.charCodeAt(0);
  if (first_code >= 48 && first_code <= 57) {
    alert("Password cannot begin with a number");
    isvalid = false;
    continue;
  }
  let has_letters = false;
  let has_Number = false;
  for (i = 0; i <= c_2_q_15.length; i++) {
    let code = c_2_q_15.charCodeAt(i);

    if ((code >= 65 && code <= 90) || (code >= 97 && code <= 122)) {
      has_letters = true;
    }
    if (code >= 48 && code <= 57) {
      has_Number = true;
    }
  }
  if (!has_Number || !has_letters) {
    alert("Password must contain alphabets and numbers");
    isvalid = false;
  }
} while (!isvalid);
alert("Valid Password: " + c_2_q_15);

let c_2_q_16 = `University of Karachi`;
console.log(c_2_q_16);

console.log(c_2_q_16.split(``));
console.log(c_2_q_16.split(``).toString());
console.log(c_2_q_16.split(``).toString().replaceAll(`,`,` `));
let c_2_q_17 = prompt(`Enter a word`)
console.log( c_2_q_17.charAt(c_2_q_17.length -1));

let c_2_q_18 = prompt(`enter sentance`)
let c_2_q_19 = prompt(`Enter the word you want to know occurrence(s)`).toLowerCase()

let text_lowercase = c_2_q_18.toLowerCase()

let words = text_lowercase.split(` `)
 let count = 0;
 for(let i = 0; i < words.length ; i++){
  if(words[i] === c_2_q_19){
    count++;
  }
 }
 console.log(`text: ` + c_2_q_18);
 console.log(`There are ${count} occurrence(s) of word ${c_2_q_19}`);
 
 
