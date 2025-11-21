// 1. Reverse a String
// Problem: Write a function that takes a string as an argument and returns the string reversed.

// Example:
// Input: "javascript"
// Output: "tpircsavaj"


let f_text ="javascript"

function reverse (text){
    let text2 =""
    for(let i = text.length -1 ; i>= 0 ; i--){
        text2 = text2 + text[i]
    }
    return text2
}
let s_text = reverse(f_text)
console.log(s_text)



// 2. Palindrome Check
// Problem: Write a function that checks if a given string is a palindrome (reads the same forwards and backward). It should return true if it is a palindrome and false if it is not.

// Example:
// Input: "madam"
// Output: true
// Input: "hello"
// Output: false



function check_palindrome(text){
    let count = 0
    for(let i=0 ; i < text.length ; i++){
            if(i == (text.length / 2 + 1)){
                    break
                }
            if(text [i] != text[text.length - i - 1]){
                count++
            }   
    }
    if(count > 0){
        return "false"
    }
    else{
        return "true"
    }
}


let test2 ="madam"
console.log(check_palindrome(test2))





// 3. Find the Maximum Number in an Array
// Problem: Write a function that takes an array of numbers and returns the largest number in it.

// Example:
// Input: [1, 5, 3, 9, 2]
// Output: 9

function maximum(arr){
    let max = arr[0]
    for(let i = 1; i < arr.length ; i++){
        if(arr[i] > max){
            max = arr[i]
        }
    }
    return max
}

let numbers = [1, 5, 3, 9, 2]
console.log(maximum(numbers))

// 4. Factorial Calculation
// Problem: Write a function that calculates the factorial of a given number. (The factorial of 5 is 5 * 4 * 3 * 2 * 1).

// Example:
// Input: 5
// Output: 120



function factorial(number){
    if(number == 0 || number == 1){
        return 1
    }
    else{
        let fact = 1
        for(let i = number ; i >1 ; i--){
            fact *= i
        }
        return fact
    }
    
}

let number4=5
console.log(factorial(number4))





// 5. Prime Number Check
// Problem: Write a function that takes an integer num and checks if it is a prime number. A prime number is a natural number greater than 1 that has no positive divisors other than 1 and itself. The function should return true if the number is prime and false otherwise.

// Example:
// Input: 7
// Output: true
// Input: 10
// Output: false (because it's divisible by 2 and 5)


function prime(number){
    let count = 0
    for(let i=number ; i>= 1 ; i--){
        if(number % i == 0){
            count++
        }
    }
    if(count == 2){
        return "true"
    }
    else{
        return "false"
    }
}

let number5 = 10
console.log(prime(number5))


// 6. Remove Duplicates from an Array
// Problem: Write a function that takes an array and returns a new array containing only the unique elements (no duplicates).

// Example:
// Input: [1, 2, 2, 3, 4, 4, 5]
// Output: [1, 2, 3, 4, 5]

function remove_dupl(arr1){
    let arr2 =[]
    
    for(let i=0 ; i < arr1.length ; i++){
        if(i == 0){
            arr2[i] = arr1[i]
        }
        else{
            let check=0
            for(let j=0 ; j < i ; j++){
            if (arr1[i] == arr1[j]) {
                check++
            }
            }
            if(check == 0){
                arr2[arr2.length] = arr1[i]
            }
        }
        
    }
    return arr2
}

let array6 = [1, 2, 2, 3, 4, 4, 5]
console.log(remove_dupl(array6))




// 7. Find the Missing Number in a Sequence
// Problem: You are given an array containing 99 unique numbers whose values range from 1 to 100. Write a function to find the missing number.

// Example:
// Input: An array containing all numbers from 1 to 100 except for the number 55.
// Output: 55


function find(arr){
    let missNumber
    for(let i = 0 ; i< arr.length; i++){
        if(arr[i+1] - arr[i] == 2){
            missNumber = arr[i]+1
        }
    }
    return missNumber
}

let array7 =[]

//////true//////
for (let i = 1; i <= 100; i++) {
    if (i != 55) {
        array7[array7.length] = i;
    }  
}

console.log(find(array7))



// 8. Capitalize the First Letter of Each Word
// Problem: Write a function that takes a sentence and returns a new sentence with the first letter of each word capitalized.

// Example:
// Input: "hello world from javascript"
// Output: "Hello World From Javascript"


function upper(text){
    let new_text =""
    for(let i =0; i<text.length; i++){
        if(i == 0 || text[i-1]== " "){
            let letter = text.charCodeAt(i)
            new_text += String.fromCharCode(letter -32)
        }
        else{
            new_text += text[i]
        }
    }
    return new_text
}

let sentence8 = "hello world from javascript"
console.log(upper(sentence8))



// 9. Anagram Check
// Problem: Write a function to check if two strings are anagrams of each other (contain the same characters with the same frequency).

// Example:
// Input: "listen", "silent"
// Output: true
// Input: "hello", "world"
// Output: false



function anagram(text1 , text2){
    if (text1.length == text2.length){
        let count =0
        for(let i = 0; i< text1.length ; i++){
            for(let j=0 ; j<text2.length; j++){
                if(text1[i] == text2[j]){
                    count++
                }
                
            }
        }
        if(count == text1.length){
            return "true"
        }
        else{
            return "false"
        }
    }
    else{
        return "false"
    }
}


let text9_1 = "listen"
let text9_2 = "silent"
console.log(anagram(text9_1,text9_2))




// 10. Chunk an Array
// Problem: Write a function that takes an array and a size number, and splits the array into subarrays of the specified size.

// Example:
// Input: [1, 2, 3, 4, 5, 6, 7], 3
// Output: [[1, 2, 3], [4, 5, 6], [7]]


function split(arr , num){
    let new_arr = []
    let end
    for(let i=0; i< arr.length; i+=num){
            let sub_arr =[]
            // edit end of sub_arr
            if((arr.length-1) < (i+num)){
                end = arr.length
            }
            else{end = i+num}
            // fill sub_arr
            for(let j =i ; j< end; j++){
                sub_arr[sub_arr.length] = arr[j]
            }
            new_arr[new_arr.length] = sub_arr    
    }
    
    return new_arr
}

let array10 = [1, 2, 3, 4, 5, 6, 7]
let z=3
console.log(split(array10,z))



// 11. Find a Pair of Numbers that Sum to a Target Value
// Problem: Write a function that takes an array of numbers and a target number, and returns the first pair of numbers from the array that sum up to the target.

// Example:
// Input: [10, 5, 2, 7, 8, 3], 10
// Output: [2, 8]


function target(arr , tar){
    let result =[]
    for(let i = 0 ; i< arr.length; i++){
        for(let j = 0 ; j< arr.length; j++){
            if(arr[i] == arr[j]){
                continue
            }
            else{
                if(arr[i] + arr[j] == tar) {
                    result[0] = arr[i]
                    result[1] = arr[j]
                    return result
                }
            }
        }
    }
    
}

let array11 = [10, 5, 2, 7, 8, 3]
let tar = 10
console.log(target(array11 , tar))






// 12. Rotate an Array to the Left
// Problem: Write a function that takes an array and a number n, and rotates the array elements to the left by n positions.

// Example:
// Input: [1, 2, 3, 4, 5], 2
// Output: [3, 4, 5, 1, 2]

function rotate(arr , num){
    let new_arr = []
    let index
    for(let i = 0;i<arr.length;i++){
        if(arr[i] == num){
            index = i
            break
        }}
    for(let j =index+1; j<arr.length;j++){
        new_arr[new_arr.length] = arr[j]
    }
    for(let z =0; z<=index;z++){
        new_arr[new_arr.length] = arr[z]
    }
    return new_arr
    
}

let array12 = [1, 2, 3, 4, 5]
let number = 2
console.log(rotate(array12,number))



// 13. Find the Intersection of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing only the elements that are common to both arrays (the intersection).

// Example:
// Input: [1, 2, 3, 4], [3, 4, 5, 6]
// Output: [3, 4]


function common(arr1 , arr2){
    let arr3 =[]
    for(let i = 0; i< arr1.length; i++){
        for(let j = 0; j< arr2.length; j++){
            if(arr1[i] == arr2[j]){
                arr3[arr3.length]=arr1[i]
            }
        }
    }
    return arr3
}

let array13_1 = [1, 2, 3, 4]
let array13_2 = [3, 4, 5, 6]
console.log(common(array13_1 , array13_2))


// 14. Count Character Frequency in a String
// Problem: Write a function that takes a string and returns an object representing a frequency map, where each key is a character and its value is the number of times it appears.

// Example:
// Input: "hello"
// Output: { h: 1, e: 1, l: 2, o: 1 }


function counter(text){
    let count = []
    let z = "{"
    for(let i=0; i<text.length;i++){
        let x = text[i]
        let y = 0
        for(let j=0; j<text.length;j++){
            if(x == text[j]){
                y++
            }
        }
        count[count.length] = y
    }
    for(let n=0; n<text.length;n++){
        if(text[n] == text[n-1]){
            continue
        }
        else{
            if(n == text.length-1 ){
                    z += text[n] + ":" + count[n]   
                }
            else{
                z += text[n] + ":" + count[n] + ","
            }
        }  
    }
    return z + "}"
}

let text14 = "hello"
console.log(counter(text14))


// 15. Flatten a Nested Array
// Problem: Write a function that flattens a nested array (an array containing elements that may themselves be arrays) into a single, flat array.

// Example:
// Input: [1, [2, 3], [4, [5, 6]]]
// Output: [1, 2, 3, 4, 5, 6]


function flatten(arr,new_arr = [] ){
    for(let i=0; i< arr.length; i++){
        if (arr[i].length > 0){
        flatten(arr[i] , new_arr)
        }
        else{
        new_arr[new_arr.length] = arr[i]
        }
    }
    return new_arr
}


let array15 = [1, [2, 3], [4, [5, 6]]]
console.log(flatten(array15))




// 16. Find the Longest Word in a Sentence
// Problem: Write a function that takes a sentence and returns the longest word in it. If there are multiple words with the same maximum length, return the first one that appears.

// Example:
// Input: "The quick brown fox jumped over the lazy dog"
// Output: "jumped"



function long(sentence){
    let max_size= 0
    let longer_word = ""
    let local_size
    let local_word
    for(let i =0; i< sentence.length; i++){
        local_size=0
        local_word = ""
        if((i==0 || sentence[i-1]) == " "){
            for(j=(i) ; j< sentence.length ; j++){
                if(sentence[j] == " "){break}
                else{
                    local_size++
                    local_word += sentence[j]
                }
            }
        }
        if(local_size > max_size){
            max_size = local_size
            longer_word = local_word
        }
    }
    return longer_word
}

let sentence16 = "The quick brown fox jumped over the lazy dog"
console.log(long(sentence16))





// 17. Find the Most Frequent Element in an Array
// Problem: Write a function that takes an array of numbers or strings and returns the most frequently occurring element.

// Example:
// Input: [1, 2, 3, 2, 2, 4, 5, 2]
// Output: 2
// Input: ['a', 'b', 'c', 'a', 'b', 'a']
// Output: 'a'


function frequency(arr){
    let max_repeat = 0
    let element
    let local_repeat
    let local_element
    for(let i = 0; i<arr.length; i++){
        local_element = arr[i]
        local_repeat = 0
        for(let j = 0; j<arr.length; j++){
            if(local_element == arr[j]){
                local_repeat ++
            }
        }
        if(local_repeat > max_repeat){
            max_repeat = local_repeat
            element = local_element
        }
        
    }
    return element
}

let array17 = ['a', 'b', 'c', 'a', 'b', 'a']
console.log(frequency(array17))




// 18. Sort an Array of Objects by a Property
// Problem: You have an array of objects, where each object represents a person with a name and age. Write a function to sort the array by age in ascending order (from youngest to oldest) without using Array.prototype.sort.

// Example:
// Input: [{ name: "Alice", age: 30 }, { name: "Bob", age: 25 }, { name: "Charlie", age: 35 }]
// Output: [{ name: "Bob", age: 25 }, { name: "Alice", age: 30 }, { name: "Charlie", age: 35 }]
// Solution: (Using Bubble Sort algorithm)



function sort(arr){
    for(let i=0 ; i< arr.length -1; i++){
        if(arr[i].age > arr[i+1].age){
            let z = arr[i]
            arr[i] = arr[i+1]
            arr[i+1] = z
        }
    }
    return arr
}

let array18 = [{ name: "Alice", age: 45 }, { name: "Bob", age: 25 }, { name: "Charlie", age: 35 }]
console.log(sort(array18))




// 19. Find the First Non-Repeating Character
// Problem: Write a function that takes a string and finds the first character that does not repeat.

// Example:
// Input: "swiss"
// Output: "w"
// Input: "aabbcc"
// Output: null (or a suitable message)


function non_repeat(text){
    let repeat = 0
    let ele
    let ele_repeat
    let no_rep_ele =""
    for(let i=0; i<text.length;i++){
        ele_repeat = 0
        ele = text[i] 
        for(let j=0; j<text.length;j++){
            if(ele == text[j]){
                ele_repeat ++
            }
        }
        if(ele_repeat == 1){
            repeat = ele_repeat
            no_rep_ele = ele
            return no_rep_ele
        }
    }
    
    if(ele_repeat != 1){
        return "null"
    }
}

let text19 = "swiss"
console.log(non_repeat(text19))



// 20. Symmetric Difference of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing the elements that are present in one of the arrays, but not in both.

// Example:
// Input: [1, 2, 3], [3, 4, 5]
// Output: [1, 2, 4, 5]

function no_common(arr1 , arr2){
    let new_arr = []
    let check
    // check elements that in arr1 not in arr2
    for(let i=0; i< arr1.length; i++){
        check = 0
        for(let j=0; j< arr2.length; j++){
            if(arr1[i] != arr2[j]){
                continue
            }
            else{
                check++
            }
        }
        if(check == 0){
            new_arr[new_arr.length] = arr1[i]
        }
    }

    // check elements that in arr2 not in arr1
    for(let i=0; i< arr2.length; i++){
        check = 0
        for(let j=0; j< arr1.length; j++){
            if(arr2[i] != arr1[j]){
                continue
            }
            else{
                check++
            }
        }
        if(check == 0){
            new_arr[new_arr.length] = arr2[i]
        }
    }
    return new_arr
}

let array20_1 = [1, 2, 3]
let array20_2 = [3, 4, 5]
console.log(no_common(array20_1,array20_2))