const { adder } = require("./singlexport");

var length = function(arr) {

    return 'There are ' + arr.length + ' element in this array';
};

var pi = 3.142; 

module.exports ={
    length,
    adder,
    pi
};