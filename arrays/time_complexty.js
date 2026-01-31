


// O(1) - Constant Time Complexity
// The time taken to retrieve the first element of an array does not depend on the size of the array.
// it is gonna take of time does not matter array size is 10 or 1000 or 1000000
const getFirstElement = (array) => {
    return array[0];
}


getFirstElement([1, 2, 3, 4, 5]); // this is always return the first element in constant time O(1) 



// O(n) - Linear Time Complexity
// The time taken to sum all elements in an array grows linearly with the size of the array.
// if array size is 10 it will take 10 operations, if array size is 1000 it will take 1000 operations and so on.

const sumALlElements = (array) => {
    let sum = 0;
    for (let i = 0; i < array.length; i++) {
        sum += array[i];
    }
    return sum;
}


sumALlElements([1, 2, 3, 4, 5]); // this is always return the sum of all elements in linear time O(n) 
console.log(sumALlElements([1, 2, 3, 4, 5]));



// O(n^2) - Quadratic Time Complexity
// The time taken to count all pairs in an array grows quadratically with the size of the array.
// if array size is 10 it will take 100 operations, if array size is 1000 it will take 1,000,000 operations and so on.

const countPairs = (array) => {
    let count = 0;
    for (let i = 0; i < array.length; i++) {
        // this can be / this pattern can be applicable  in N of scenrios/questions

        // this loop will also run n times where n is the length of the array
        for (let j = 0; j < array.length; j++) {
            console.log("*********************************")
            console.log(`count ${count}`)
            console.log("*********************************")
            console.log("=================================")
            console.log(`I ${i} , J ${j}`)
            console.log("=================================")
            count++;
        }
    }
    return count;
}

// countPairs([1, 2, 3, 4, 5]);
// console.log(countPairs([1, 2, 3, 4, 5])); // this is always return the count of pairs in quadratic time O(n^2)


// example
const readByIndex = (array, index) => {
    const val = array[index];
    return val
}

console.log(readByIndex([10, 20, 30, 40, 50], 2)); // O(1)

const replaceByIndex = (array, index, value) => {
    array[index] = value;
    return array;
}
console.log(replaceByIndex([10, 20, 30, 40, 50], 2, 99)); // O(1)



// example of O(n)
const demoSearch = (array, target) => {
    const has  = array.includes(target); // this will search from start to end
    return has;
}