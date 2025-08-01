//* Enum is a kind of special class which represents the group of the constant value.
//* By default enum start to initilize the variable with the 0 and then it will increase the count.
var customer_group_1;
(function (customer_group_1) {
    customer_group_1[customer_group_1["Millan"] = 0] = "Millan";
    customer_group_1[customer_group_1["Clerk"] = 1] = "Clerk";
    customer_group_1[customer_group_1["Wlliam"] = 2] = "Wlliam";
    customer_group_1[customer_group_1["Sanda"] = 3] = "Sanda";
})(customer_group_1 || (customer_group_1 = {}));
console.log("Millan number is:", customer_group_1.Millan); //0
console.log("Clerk number is:", customer_group_1.Clerk); //1
console.log("Wlliam number is:", customer_group_1.Wlliam); //2
console.log("Sanda number is:", customer_group_1.Sanda); //3
//we can assign individual values as well
var customer_group_2;
(function (customer_group_2) {
    customer_group_2[customer_group_2["Millan"] = 101] = "Millan";
    customer_group_2[customer_group_2["Clerk"] = 178] = "Clerk";
    customer_group_2[customer_group_2["Wlliam"] = 56] = "Wlliam";
    customer_group_2[customer_group_2["Sanda"] = 78] = "Sanda";
})(customer_group_2 || (customer_group_2 = {}));
console.log("Millan number is:", customer_group_2.Millan); //101
console.log("Clerk number is:", customer_group_2.Clerk); //178
console.log("Wlliam number is:", customer_group_2.Wlliam); //56
console.log("Sanda number is:", customer_group_2.Sanda); //78
var customer_group_3;
(function (customer_group_3) {
    customer_group_3["William"] = "IND";
    customer_group_3["Clerk"] = "AUS";
    customer_group_3["Buttler"] = "ENG";
    customer_group_3["Russel"] = "INDIES";
})(customer_group_3 || (customer_group_3 = {}));
console.log("William country code is:", customer_group_3.William);
console.log("Clerk country code is:", customer_group_3.Clerk);
console.log("Buttler country code is:", customer_group_3.Buttler);
console.log("Russel country code is:", customer_group_3.Russel);
var data = "IND"; //think that data is coming from database
if (data == "IND") {
}
if (data == customer_group_3.William) { //this is more readable than teh above one(we use this in real time)
}
//Another example
var EmpRoles;
(function (EmpRoles) {
    EmpRoles[EmpRoles["Admin"] = 1] = "Admin";
    EmpRoles[EmpRoles["user"] = 2] = "user";
    EmpRoles[EmpRoles["viewer"] = 3] = "viewer";
})(EmpRoles || (EmpRoles = {}));
var myroleID = 1;
//suppose we want to open the page if the myroleID is admin
if (myroleID == EmpRoles.Admin) {
    console.log("User can access teh web page");
}
var alertMessages;
(function (alertMessages) {
    alertMessages["Success"] = "Operation completed successfully.";
    alertMessages["Error"] = "An error occurred during the operation.";
    alertMessages["Warning"] = "Please check your input.";
    alertMessages["Info"] = "This is an informational message.";
})(alertMessages || (alertMessages = {}));
var apiMessage = "Operation completed successfully"; // api
if (apiMessage == alertMessages.Success) {
    console.log("Operation completed successfully.");
}
//----------------------------------------------------------------------------------------------
//type
//type is the  keyword in Typescript useful for creates the custom name.
//type can used in any data type like string , number , boolean , undefined , null ( these 3 are primitives means once you declared you cannot change)
//and also used in complex data types like array, objects also
var customer_name = "Sravani";
var customer_name1 = "Mounica";
var person_age = 20;
var person_age1 = 34;
console.log(person_age);
console.log(person_age1);
var person2_sal = 56700;
var person2_status = true;
var person2_age = 30;
console.log(person2_sal);
console.log(person2_status);
console.log(person2_age);
var customer_Detail4 = {
    "pname": "Dhoni",
    "page": 41,
    "psalary": 10809090,
    "pstatus": true
};
console.log(customer_Detail4);
var customer_Detail5 = {
    pname: "Virat",
    page: 38,
    psalary: 123456789,
    pstatus: true
};
console.log(customer_Detail5);
console.log(customer_Detail5.psalary);
