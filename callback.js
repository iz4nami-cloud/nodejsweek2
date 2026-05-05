const kusina = function(food) {
    return food;
}
//executer = callback = runlogic
function waiter(order, callback){
    
    console.log("roaming " + order);
    console.log(callback(order));
}

waiter("burger", kusina);