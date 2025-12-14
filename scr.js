// 1 задание
const student = {  name: "Ivan",  
    age: 21,  
    skills: ["js", "css"] };

const { name, age,...restKeys}  = student;
console.log(name, age);


const { skills } = restKeys;
console.log(skills);

function printStudent({ name, age }) {
    console.log("Student " + name + ", age " + age);
}

const student1 = {
    name: "Ivan",
    age: 21,
    skills: ["js", "css"]
};

printStudent(student);

// 2 задание
function sumAndMultiply(...nums) {
    let sum = 0

    for (let i = 1; i < nums.length; i++) {
    sum += nums[i]
    }

    return nums[0] * sum
}

console.log(sumAndMultiply(2, 3, 4, 5))




// 3 задание
const arrayFirst = [4, 5, 6]
const arraySecond = [1, 2]
const arrayThird = [9, 10]
const arrayFourth = [3]
const arrayFiveth = [7, 8]

let newArray = [...arraySecond, ...arrayFourth, ...arrayFirst, ...arrayFiveth, ...arrayThird
]

console.log(newArray)
