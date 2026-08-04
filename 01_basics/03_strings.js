const gamename=new String('anshjj')
//console.log(gamename[0]);
//console.log(gamename.__proto__);

const newString=gamename.substring(0,4)  //we  cannot give negative values here. It will always start with 0
//console.log(newString);


const anotherString=gamename.slice(-8,3)
console.log(anotherString);

const newStringOne="  amshjj   "
//console.log(newStringOne);
console.log(newStringOne.trim());


const url="https://anshuman.com/anshuman%20dubey"

console.log(url.replace('%20','-'));
