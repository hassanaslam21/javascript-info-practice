let student = {
name : "ali",
id : 101,

};
let product = {
price : 1000,
discountpercent : 10,
get finalprice() {
   return this.price - (this.price * this.discountpercent / 100);
},
set finalprice(newprice) {
 this.discountpercent = ((this.price - newprice) / this.price) * 100;
    
}


};  


Object.defineProperty(student, "id", {
    writable : false,
    
});
Object.defineProperty(student, "secretPin", {
    value : "1234",
    enumerable : false
});
  


student.id = 999; 
console.log(student.id);
for(let key in student)
{
console.log(key);  
}
console.log(Object.keys(student));   
console.log(product.finalprice);
product.finalprice=2000;
console.log(product.discountpercent);
console.log(product.finalprice);