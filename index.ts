function greet(firstName: string){
    console.log("hello" + firstName);
}

greet("arsf");

function first_element(arr: number[] ){
    if(arr.length > 0){
        return arr[0] ;
    }else{
        return null;
    }
}
console.log(first_element([0]));

// function sum(a:number,b:number){
//     return a + b;
// }

// let a = 5;
// let b = 5;

// console.log(sum(a,b));
