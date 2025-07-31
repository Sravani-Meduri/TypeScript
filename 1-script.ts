var customer_Idone:number = 1233;  //here var is for only numbers doesnot accept any other datatype
customer_Idone = 678;

var customer_one:string = "4567"; //here var is for only string doesnot accept any other datatype
customer_one = "Sravani";

var IsStatus:boolean = true;  ////here var is for only boolean doesnot accept any other datatype
IsStatus = false;
console.log(customer_one); 

let anyvalue : any = 45678;  //here 'any' keyword is for any datatype, no specific mention
anyvalue = "Mounica";
anyvalue = true;

let unknownvalue : unknown = "owjdo";   //here 'unknown' keyword is for any datatype, no specific mention
unknownvalue = 401;
unknownvalue = true;

//let chekcing_one : string = anyvalue; //here we can assign string to anyvalue which uses any keyword
//let chekcing_two : string = unknownvalue; //but her ewe cannot assign string to unknown value which uses unknown keyword

var customer_IDs:number[] = [1,2,3,4];
customer_IDs.push(100);
console.log(customer_IDs);

var customer_Names : string[] = ["Sravani", "Mounica", "Rahul"];
customer_Names.push("Rohith");
console.log(customer_Names);

var company_List : readonly string[] = ["TCS"];
//company_List.push("Wipro")   // we cannot push to that array since we declared as readonly

