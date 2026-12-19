function validateform(){
    let name_=document.forms["myform"]["name"].value;
    let email_=document.forms["myform"]["email"].value;
    let pass_=document.forms["myform"]["pass"].value;
    let cont_=document.forms["myform"]["cont"].value;

    if(name_==""){
        alert("Must be filled");
        return false;
    }
    else if(email_==""){
        alert("Please enter email");
        return false;
    }
    // else if(pass_.length!=10){
    //     alert("Number should be 10");
    //     return false;
    // }
    else if(cont_.length!=10){
        alert("Number should be 10");
        return false;
    }
    return true;
}