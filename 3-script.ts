 //* Enum is a kind of special class which represents the group of the constant value.
  
 //* By default enum start to initilize the variable with the 0 and then it will increase the count.

 enum customer_group_1{
    Millan,
    Clerk,
    Wlliam,
    Sanda

 }
 console.log("Millan number is:" , customer_group_1.Millan)  //0
 console.log("Clerk number is:" , customer_group_1.Clerk)   //1
 console.log("Wlliam number is:" , customer_group_1.Wlliam)  //2
 console.log("Sanda number is:" , customer_group_1.Sanda)   //3
  
 //we can assign individual values as well


 enum customer_group_2{
    Millan = 101,
    Clerk = 178,
    Wlliam= 56,
    Sanda=78

 }

 console.log("Millan number is:" , customer_group_2.Millan)  //101
 console.log("Clerk number is:" , customer_group_2.Clerk)   //178
 console.log("Wlliam number is:" , customer_group_2.Wlliam)  //56
 console.log("Sanda number is:" , customer_group_2.Sanda) //78

 enum customer_group_3{
    William = "IND",
    Clerk = "AUS",
    Buttler = "ENG",
    Russel = "INDIES"
 }

 console.log("William country code is:", customer_group_3.William);
 console.log("Clerk country code is:", customer_group_3.Clerk);
 console.log("Buttler country code is:", customer_group_3.Buttler);
 console.log("Russel country code is:", customer_group_3.Russel);

 var data = "IND" //think that data is coming from database
 if(data=="IND"){

 }

 if(data==customer_group_3.William){   //this is more readable than teh above one(we use this in real time)

      
 }


 //Another example
 enum EmpRoles{
    Admin=1,
    user =2,
    viewer=3

 }

 var myroleID = 1;
 //suppose we want to open the page if the myroleID is admin

 if(myroleID==EmpRoles.Admin){
    console.log("User can access teh web page");
 }


 enum alertMessages{
    Success = "Operation completed successfully.",
    Error = "An error occurred during the operation.",
    Warning = "Please check your input.",
    Info = "This is an informational message."
}



var apiMessage = "Operation completed successfully";    // api


if(apiMessage == alertMessages.Success){
    console.log("Operation completed successfully.");
}


//----------------------------------------------------------------------------------------------
//type
//type is the  keyword in Typescript useful for creates the custom name.
//type can used in any data type like string , number , boolean , undefined , null ( these 3 are primitives means once you declared you cannot change)
  //and also used in complex data types like array, objects also

  var customer_name : string = "Sravani";
  type name = string;
  var customer_name1 :name = "Mounica";

  type age = number;
  var person_age : number = 20;
  var person_age1 : age = 34;
  console.log(person_age);
  console.log(person_age1);

  type salary = number;
  type status = boolean;

  var person2_sal : salary = 56700;
  var person2_status = true;
  var person2_age : age = 30;
  console.log(person2_sal);
  console.log(person2_status);
  console.log(person2_age);

  //we cannot use inheritance concept using type, i.e. we cannot give ref to class
  type Person_info ={
    pname : string,
    page : number,
    psalary :number;
    pstatus : boolean

  }

  var customer_Detail4 : Person_info = {
    "pname" : "Dhoni",
    "page": 41,
    "psalary" :10809090,
    "pstatus" : true

  }
  console.log(customer_Detail4);


  //Interface  --> By using this, we can give refernce in the class
  //Interface is nothing but the contract where we are going to provide methods into it.

  interface IPersonInformation {
    pname : string,
    page : number,
    psalary :number;
    pstatus : boolean

  }

  var customer_Detail5 : IPersonInformation={
    pname:"Virat",
    page:38,
    psalary:123456789,
    pstatus : true
  }

  console.log(customer_Detail5);
  console.log(customer_Detail5.psalary);



  

  
  



