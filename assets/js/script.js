// 1. Reverse a String
// Problem: Write a function that takes a string as an argument and returns the string reversed.

// Example:
// Input: "javascript"
// Output: "tpircsavaj"

function reverse(str){
    let result="";
    for(let i=str.length-1;i>=0;i--){
        result+=str[i];}
    return result;
}
console.log(reverse("javascript"));

///////////////////////////////////////////////


// 2. Palindrome Check
// Problem: Write a function that checks if a given string is a palindrome (reads the same forwards and backward). It should return true if it is a palindrome and false if it is not.

// Example:
// Input: "madam"
// Output: true
// Input: "hello"
// Output: false

function palindrome(str){
    for(let i=0;i<str.length/2;i++){
        if(str[i]==str[str.length-1-i]){
        return true;
    }
        return false;
    }

}
console.log(palindrome("madam"));
console.log(palindrome("ali"));
console.log(palindrome("racecar"));

////////////////////////////////////////////////////////

// 3. Find the Maximum Number in an Array
// Problem: Write a function that takes an array of numbers and returns the largest number in it.

// Example:
// Input: [1, 5, 3, 9, 2]
// Output: 9

arr=[6,10,17,91,0];
function maximum(num){
    let max=num[0];
    for(let i=0;i<4;i++){
        if(num[i+1]>max){
            max=num[i+1];
        }
    }
    return max;
}
console.log(maximum(arr));

/////////////////////////////////////////////////////////


// 4. Factorial Calculation
// Problem: Write a function that calculates the factorial of a given number. (The factorial of 5 is 5 * 4 * 3 * 2 * 1).

// Example:
// Input: 5
// Output: 120


function factorial(n){
    let f=1;
    for(let i=1;i<=n;i++){
        f=f*i;
    }
    return f;
}
console.log(factorial(5));
console.log(factorial(4));

//////////////////////////////////////////////////


// 5. Prime Number Check
// Problem: Write a function that takes an integer num and checks if it is a prime number. A prime number is a natural number greater than 1 that has no positive divisors other than 1 and itself. The function should return true if the number is prime and false otherwise.

// Example:
// Input: 7
// Output: true
// Input: 10
// Output: false (because it's divisible by 2 and 5)


function prime(n){
    if(n %2 !=0){
        return true;
    }
    else{
        return`false( because it's divisible by 2)`
    }
}
console.log(prime(12));
console.log(prime(4));
console.log(prime(7));

/////////////////////////////////////////


// 6. Remove Duplicates from an Array
// Problem: Write a function that takes an array and returns a new array containing only the unique elements (no duplicates).

// Example:
// Input: [1, 2, 2, 3, 4, 4, 5]
// Output: [1, 2, 3, 4, 5]

arr=[1,2,2,4,5,5,6]
function uniqueArray(arr) {
let result = [];
    for (let i = 0; i < arr.length; i++) {
        let found = false;

        for (let j = 0; j < result.length; j++) {
            if (arr[i] ===result[j] ) {
                found = true;
                break;
            }
        }

        if (!found) {
            result[result.length] = arr[i];
        }
    }

    return result;
}
console.log(uniqueArray(arr));
//////////////////////////////////////////

// 7. Find the Missing Number in a Sequence
// Problem: You are given an array containing 99 unique numbers whose values range from 1 to 100. Write a function to find the missing number.

// Example:
// Input: An array containing all numbers from 1 to 100 except for the number 55.
// Output: 55

arr=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,
    31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,56,57,58,59,60,
    61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,
    91,92,93,94,95,96,97,98,99,100];

function missing(arr){
    for(let i=1;i<arr.length;i++){
        if(arr[i]!=arr[i-1]+1){
            return arr[i-1]+1;
            }
    }
    }
console.log(missing(arr));
////////////////////////////////////////////////


// 8. Capitalize the First Letter of Each Word
// Problem: Write a function that takes a sentence and returns a new sentence with the first letter of each word capitalized.

// Example:
// Input: "hello world from javascript"
// Output: "Hello World From Javascript"







// 9. Anagram Check
// Problem: Write a function to check if two strings are anagrams of each other (contain the same characters with the same frequency).

// Example:
// Input: "listen", "silent"
// Output: true
// Input: "hello", "world"
// Output: false

let world1="listen";
let world2="silent";
function check(word1, word2) {
    if (word1.length !== word2.length) {
        return false;
    }
    let counts = {};
    for (let i = 0; i < word1.length; i++) {
        let char = word1[i];
        if (counts[char] === undefined) {
            counts[char] = 1;
        } else {
            counts[char]++;
        }
    }
    for (let i = 0; i < word2.length; i++) {
        let char = word2[i];
        if (counts[char] === undefined) {
            return false;
        } else {
            counts[char]--;
            if (counts[char] < 0) {
                return false;
            }
        }
    }
    return true;
}

console.log(check(world1,world2));
console.log(check("hello", "world"));   

/////////////////////////////////


// 10. Chunk an Array
// Problem: Write a function that takes an array and a size number, and splits the array into subarrays of the specified size.

// Example:
// Input: [1, 2, 3, 4, 5, 6, 7], 3
// Output: [[1, 2, 3], [4, 5, 6], [7]]


function chunkArray(arr, size) {
    let result = [];
    let chunk = [];

    for (let i = 0; i < arr.length; i++) {
        chunk[chunk.length] = arr[i];

        if (chunk.length === size) {
            result[result.length] = chunk;
            chunk = [];
        }
    }

    if (chunk.length > 0) {
        result[result.length] = chunk;
    }

    return result;
}
console.log(chunkArray([1, 2, 3, 4, 5, 6], 2));
console.log(chunkArray([1, 2, 3, 4, 5], 2));

////////////////////////////////////////////////////////

// 11. Find a Pair of Numbers that Sum to a Target Value
// Problem: Write a function that takes an array of numbers and a target number, and returns the first pair of numbers from the array that sum up to the target.

// Example:
// Input: [10, 5, 2, 7, 8, 3], 10
// Output: [2, 8]

let arr=[10, 5, 2, 7, 8, 3];
let target=10;
let result=[];
function find(arr,target){
    for(let i=0;i<arr.length;i++){
        let f_num=arr[i];
        for(let j=i+1;j<arr.length;j++){
            if(arr[i]+arr[j]==target){
                return[arr[i],arr[j]];
            }
        }
    }
    return null;
}
console.log(find(arr,target));

////////////////////////////////////////

// 12. Rotate an Array to the Left
// Problem: Write a function that takes an array and a number n, and rotates the array elements to the left by n positions.

// Example:
// Input: [1, 2, 3, 4, 5], 2
// Output: [3, 4, 5, 1, 2]

function rotate(arr, n) {
    let result = [];
    let len = arr.length;
    n = n % len; 
    for (let i = 0; i < len; i++) {
        let newIndex = (i + n) % len;
        result[i] = arr[newIndex];
    }
    return result;
}
console.log(rotate([1, 2, 3, 4, 5], 2));


let result_arr=[];
let k=0;
function intersection(fist_arr,second_arr){
    for(let i=0;i<fist_arr.length;i++){
        for(let j=0;j<second_arr.length;j++){
            if(fist_arr[i]==second_arr[j]){
                result_arr[k]=fist_arr[i];
                k++;
            }
        }
    }
    return result_arr;
}
console.log(intersection([1,2,3,4],[3,4,5,6]));
///////////////////

// 13. Find the Intersection of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing only the elements that are common to both arrays (the intersection).

// Example:
// Input: [1, 2, 3, 4], [3, 4, 5, 6]
// Output: [3, 4]
let fist_arr=[1, 2, 3, 4];
let second_arr=[3, 4, 5, 6];
let result_arr=[];
let t=0;
function Intersection(fist_arr,second_arr){
    for(let i=0;i<fist_arr.length;i++){
        for(let j=0;j<second_arr.length;j++){
            if(fist_arr[i]==second_arr[j]){
                result_arr[t]=fist_arr[i];
                t++;
            }
        }
    }
    return result_arr;
}
console.log(Intersection(fist_arr,second_arr));

///////////////////////////////////////////////////


// 15. Flatten a Nested Array
// Problem: Write a function that flattens a nested array (an array containing elements that may themselves be arrays) into a single, flat array.

// Example:
// Input: [1, [2, 3], [4, [5, 6]]]
// Output: [1, 2, 3, 4, 5, 6]

function flattenArray(arr) {
    let result = [];
    for (let i = 0; i < arr.length; i++) {
        if (Array.isArray(arr[i])) {
            let flattened = flattenArray(arr[i]);
            for (let j = 0; j < flattened.length; j++) {
                result[result.length] = flattened[j];
            }
        } else {
            result[result.length] = arr[i];
        }
    }
    return result;
}
console.log(flattenArray(arr[1, [2, 3], [4, [5, 6]]]));






///////////////////////////

// 16. Find the Longest Word in a Sentence
// Problem: Write a function that takes a sentence and returns the longest word in it. If there are multiple words with the same maximum length, return the first one that appears.

// Example:
// Input: "The quick brown fox jumped over the lazy dog"
// Output: "jumped"

function longest(sentence){
    let long_world="";
    let world="";
    for(let i=0;i<sentence.length;i++){
        let char_world=sentence[i];
        if(char_world!=" "){
            world+=char_world;
        }else{
            if(world.length>long_world.length){
                long_world=world;
            }
            world= "";
        }
    }
        if(world.length>long_world.length){
        long_world=world;
        }
    return long_world;
}
console.log(longest("The quick brown fox jumped over the lazy dog"));
////////////////////////

// 17. Find the Most Frequent Element in an Array
// Problem: Write a function that takes an array of numbers or strings and returns the most frequently occurring element.

// Example:
// Input: [1, 2, 3, 2, 2, 4, 5, 2]
// Output: 2
// Input: ['a', 'b', 'c', 'a', 'b', 'a']
// Output: 'a'

let arr=[1,2,3,4,5,2,5,1,2,3,3,3,3]
function Frequent(arr) {
    let mostElement = arr[0];
    let maxCount = 0;
    for (let i = 0; i < arr.length; i++) {
        let count = 0;
        for (let j = 0; j < arr.length; j++) {
            if (arr[i] === arr[j]) {
                count++;
            }
        }
        if (count > maxCount) {
            maxCount = count;
            mostElement = arr[i];
        }
    }
    return mostElement;
}
console.log(Frequent(arr))
console.log(Frequent(['a', 'b', 'c', 'a', 'b', 'a']));

//////////////////////////////////////////////////



// 19. Find the First Non-Repeating Character
// Problem: Write a function that takes a string and finds the first character that does not repeat.

// Example:
// Input: "swiss"
// Output: "w"
// Input: "aabbcc"
// Output: null (or a suitable message)

let str="swiss";
function firstNonRepeatingChar(str) {
    for (let i = 0; i < str.length; i++) {
        let count = 0;
        for (let j = 0; j < str.length; j++) {
            if (str[i] === str[j]) {
                count++;
            }
        }
        if (count === 1) {
            return str[i];
        }
    }
        return null; 
}

console.log(firstNonRepeatingChar(str));
console.log(firstNonRepeatingChar("aabbcc"));
console.log(firstNonRepeatingChar("alooosheeee"));

///////////////////////////////////////


// 20. Symmetric Difference of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing the elements that are present in one of the arrays, but not in both.

// Example:
// Input: [1, 2, 3], [3, 4, 5]
// Output: [1, 2, 4, 5]

let first_array=[1, 2, 3];
let second_array=[3, 4, 5];
function  differente(first_array,second_array){
    let index= 0;
    let result_array=[];
    for(let i=0;i<first_array.length;i++){
        let elementIsFound=false;
        for(let j=0;j<second_array.length;j++){
            if(first_array[i] == second_array[j]){
                elementIsFound=true;
                break;
            }
        }
        
        if(!elementIsFound){
            result_array[index]=first_array[i];
            index++;
        }
    }

    for(let i=0;i<second_array.length;i++){
        let elementIsFound=false;
        for(let j=0;j<first_array.length;j++){
            if(second_array[i]==first_array[j]){
                elementIsFound=true;
                break;
            }
        }
        
        if(!elementIsFound){
            result_array[index]=second_array[i];
            index++;
        }
    }
    return result_array;
}
console.log(differente(first_array,second_array));
