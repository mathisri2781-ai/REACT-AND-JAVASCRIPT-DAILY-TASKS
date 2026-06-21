// Palindrome
let str1 = "madam";
let isPalindrome = true;

for (let i = 0; i < str1.length / 2; i++) {
    if (str1[i] !== str1[str1.length - 1 - i]) {
        isPalindrome = false;
        break;
    }
}

console.log(isPalindrome ? "Palindrome" : "Not a Palindrome");


// Reverse String
let str2 = "hello";
let reverseStr = "";

for (let i = str2.length - 1; i >= 0; i--) {
    reverseStr += str2[i];
}

console.log(reverseStr);


// Factorial
let num1 = 5;
let factorial = 1;

for (let i = 1; i <= num1; i++) {
    factorial *= i;
}

console.log(factorial);


// Second Smallest Element
let arr1 = [5, 2, 8, 1, 9];
let firstSmall = Infinity;
let secondSmall = Infinity;

for (let i = 0; i < arr1.length; i++) {
    if (arr1[i] < firstSmall) {
        secondSmall = firstSmall;
        firstSmall = arr1[i];
    } else if (arr1[i] < secondSmall && arr1[i] !== firstSmall) {
        secondSmall = arr1[i];
    }
}

console.log(secondSmall);


// Two Sum (indices)
let nums = [2, 7, 11, 15];
let target = 9;
let result = [];

for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
        if (nums[i] + nums[j] === target) {
            result.push(i, j);
        }
    }
}

console.log(result);


// Move All Zeros to End
let arr2 = [0, 1, 0, 3, 12];
let nonZeroIndex = 0;

for (let i = 0; i < arr2.length; i++) {
    if (arr2[i] !== 0) {
        arr2[nonZeroIndex] = arr2[i];
        nonZeroIndex++;
    }
}

for (let i = nonZeroIndex; i < arr2.length; i++) {
    arr2[i] = 0;
}

console.log(arr2);


// Second Largest Element
let arr3 = [5, 2, 8, 1, 9];
let firstLarge = -Infinity;
let secondLarge = -Infinity;

for (let i = 0; i < arr3.length; i++) {
    if (arr3[i] > firstLarge) {
        secondLarge = firstLarge;
        firstLarge = arr3[i];
    } else if (arr3[i] > secondLarge && arr3[i] !== firstLarge) {
        secondLarge = arr3[i];
    }
}

console.log(secondLarge);


// Reverse Array
let arr4 = [1, 2, 3, 4, 5];
let reversedArr = [];

for (let i = arr4.length - 1; i >= 0; i--) {
    reversedArr.push(arr4[i]);
}

console.log(reversedArr);