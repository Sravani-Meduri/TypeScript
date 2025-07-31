//tuple -->valued Array
var customer_Detail1 : [number, string, boolean] = [1, "Sravani", true];
console.log(customer_Detail1[0]);
console.log(customer_Detail1[1]);
console.log(customer_Detail1[2]);
var customer_Detail2 :[number,number,string] = [6,7,"Pavan"];
var customer_Detail3 :[string, string, boolean] =["Mohit", "Kiran", false];

//fetching the values inside the array or object and converting it to variable is called destructuring

//array destructuring
var [customer_number, customer_name, customer_status] = [1, "Sravani", true];
console.log("Customer Number: ", customer_number);
console.log("Customer Name: ",customer_name);
console.log("Customer status: ",customer_status);


//object destructuring

var person = {cusname: "John", cusID: 12};
console.log(person.cusname); //normal grabbing of output in objects
console.log(person.cusID);

//destructuring
var {cusname, cusID} = person;
console.log(cusname);   //John
console.log(cusID);  //12


//object declaration more efficiently

var Student_Details : {name: string, ID: number, status: boolean, loc: string } = {
    "name" : "Ronit",
    "ID" : 23,
    "status": true,
    "loc": "Banglore"
}


var Student_Details1 : {name: string, ID: number, status: boolean, loc?: string } = {
    "name" : "Ronit",    //here ? refers to optionla parameters i.e. even if we donot assign value for taht, we will not get any error
    
    "ID" : 23,
    "status": true,
    
}




