// case sensative
// interpreter
// camal case

//document.getElementById("demo").innerHTML = "Hello World from js code"; 
//document.getElementById("demo").style.color = "red";
//document.getElementById("demo").style.backgroundColor = "blue";

// To Show code js
// 1- console
// console.log(z);

// 2- alert 
// alert(z);

// 3- document.getElementById().innerHTML=
// document.getElementById('demo').innerHTML=z;

// 4- document.Write()
// document.Write(z);


// variable

var x =4;



// type
// var let const
// name : 
// 1-not start with number but we can contain with number
// 2-not reserved word
// 3-not contain special character   ===> - $


// Data type

//var x=5;  // number
//var w=4.7; // number
//var y="Ahmed"; // string
//var z= '6';  // string
//var t= true;  //boolean
//var f= false;  //boolean
//var u=  '@';
//console.log(typeof u);



// Array===> مخزن تقدر تخزن فيه اكثر من قيمه

//var names = ["ahmed","ali","mahmoud","mohamed",3.2,true];
//console.log(names[30]);
//console.log(typeof names);  //object




//object ===> مخزن اقدر اخزن فيه اكثر من قيمه وكل قيمه تحمل وصفها  

//var person = {
    //firstName : "ali",
    //lastName : "zaki",
    //color : "black"
//}
//console.log(person["lastName"]);  //barket notation
//console.log(person.salary); //dot notation
//console.log(typeof person);  //object





//undefined   === notdefined  === null

//var x=null;
//console.log(x);




// function  ===> block of statment  ===> مجموعة من الاوامر تنفذ ككتله واحده مع بعض
//parameter  ===> function ونفسه داخل argument حلقة الوصل ما بين 
// function getData(){
   // varx= 5;
    //var y= 10;
    //var z= x+y;
    //return z;
//}
//var w = getData() +20;
//console.log (w);






// if statment

 //var x= [66];

// if(x<20){
//     alert("cheap"); 
// }else if(x==20){
//     alert("cool");
// }else if(x>20){
//     alert("expensive");
// }else{
//     alert("Not A number");
// }




//switch

//var x= prompt("who is the winner of?");         

 //switch(x){
   //case "Brazil" :{
    //alert("Not Winner");
    //break;
   //}

   //case "Germany" :{
    //alert("No no no");
    //break;
   //}
   
   //case "England" :{
    //alert("lorem5432");
    //break;
   //}

   //default :{
    //alert("This is true from else");
   //}

//}




// string Method

//1-length ===> عدد الحروف اللي جوا الكلمه بتاعتك
//var y = x.length

// 2- indexof ===> بتعمل بحث (serach)
             // ===> -1 ==> في حالة عدم وجود الحرف
             //var y= x.indexOf("l",5) //9
             //var y =x.lastIndexOf("l",5); //3
             //var y = x.search("e"); //1

             //var y = x.slice(6);
             //var y = x.substring(6,11);
             //var y = x.substr(6,5);

             //var y = x.replace("/world/ig","ziad");  //case insensative

             //var y = x.tolowercase();
             //var y = x.touppercase();

             //var y = x.trim();

             //var y = x.charAt(4);



//var x = "hello world!";

//console.log(y);


//===============================>






 function vaildate(){
    var user = document.getElementById("user").value;
    var email = document.getElementById("email").value;
    var pass = document.getElementById("pass").value;
    var confirm = document.getElementById("confirm").value;
    var result = document.getElementById("result");
    
   result.style.backgroundColor = "red";
   result.style.Color = "#fff";
   result.style.padding = "10px";
   result.style.textAlign = "center";
   result.style.transition = "all 1s linear";


    if(user=="" && email=="" && pass=="" && confirm==""){
        result.innerHTML = "Enter Data In Form";
        return false;
    }else if(user.length<5 || user.length>15){
        result.innerHTML = "Enter 5-15 character in Username";
        return false;
    // }else if(email.indexOf("@,5") == -1 || email.indexOf(".com") == -1){
    //     result.innerHTML = "Enter valid Email";
    //     return false;
    // }else if(pass.length<8){
        result.innerHTML = "Enter 8 character in password";
        return false;
    }else if(pass != confirm){
        result.innerHTML = "Matched password";
        return false;
    }
 }   

   



