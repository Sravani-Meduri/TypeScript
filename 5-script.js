//single datatype
let student_ID = 10;
student_ID = 20;
//multiple datatype
let student_ID1 = 45;
student_ID1 = "45"; //accepts both number and string
//function
function getCustomerName() {
    return "Kiran";
}
getCustomerName();
function PrintMessage() {
    console.log("Print the given message");
}
//name should be string           //done
//cusLocation should be string    //done
// return type should be void     //done;
function playerDetail(name, Location) {
    console.log("Player details are taken:", name, Location);
}
playerDetail("Dhoni", "Ranchi");
//id should be number           //done
//cusLocation should be string    //done
//status should be boolean     //done
// return type should be non-void  better take string   //done;
function employeeDetails(id, emplocation, empstatus) {
    return `employeeDetails are taken ${id}, ${emplocation}, ${empstatus}`;
}
console.log(employeeDetails(1, "Hyderabad", false));
//typecasting from one type to another
//'as' keyword to convert one type to aonther type
var product = 1000;
var product1 = product;
product1 = "Sravani";
var product2 = "6789";
var product3 = product2;
product3 = 1234;
//product3 = "result"   /we cannot convert into string since we have declared sa nullmber using 'as' keyword
