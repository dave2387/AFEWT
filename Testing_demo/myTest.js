// function leapYear(y){
//     let flag = false;
//     if(y%400==0 || (y%4==0 && y%100!=0)){
//         flag = true;
//     }
//     return flag;
// }

function clinetLogic(a,b){
    if(a%2!=0){
        if(a<0){
            a = a;
        }
        else{
            a = -1*a;
        }
    }
    if(b%2==0){
        if(b<0){
            b = -1*b;
        }
        else{
            b = b;
        }
    }

    let ans = a+b;
    if(ans % 2 !=0){
        if(ans<0){
            ans = ans;
        }
        else{
            ans = -1*ans;
        }
    }
    return ans;
}
module.exports = clinetLogic;