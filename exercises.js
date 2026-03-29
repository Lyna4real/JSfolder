let aString="googoo-gagaa-lala-lala"
function camelize(smth){
   let arr=smth.split('-');
   return(arr.map(upperCaser).join(''))
}
function upperCaser(word, i){
   if(i===0){
      return(word);
   } else{
      return(word.charAt(0).toUpperCase()+word.slice(1))
   }
}
console.log(camelize(aString));