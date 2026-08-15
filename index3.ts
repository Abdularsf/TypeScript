interface User{
    firstname : string,
    lastname : string,
    age : number
}
type User2 = {
    firstname : string,
    lastname : string,
    age : number
}

type Pincode = string | number ;

let pincode : Pincode = "1234"

type Employee = {
    name: string;
    startDate: Date;
};

type Manager = {
    name: string;
    department: string;
};

// type SuperManager = Employee & Manager;

type SuperManager = {
    name: string;
    startDate: Date;
    department: string;
};

function isLegal(user : User){
    if(user.age >= 18){
        return true;
    }else{
        false;
    }
}

let user2 : User= {
    firstname : "arsf",
    lastname : "arsf",
    age : 22
}