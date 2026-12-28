const snapUser = {};

snapUser.name = "Ashwin";
snapUser.username = "ashhwinnn";
snapUser.snapScore = 1500;
snapUser.bestFriend = "Trace"

// console.log(snapUser);

const userTwo = {};

userTwo.fullName = "Trace";
userTwo.userName = "tracegod";
userTwo.kd = 1802;
userTwo.buddy = "Ashwin"

// console.log(userTwo);

// const users = {snapUser, userTwo}
// const users = {{}, snapUser, userTwo} {} //is the target rest is source

// const users = Object.assign(snapUser, userTwo)
const users = {...snapUser, ...userTwo}

// console.log(users);

const multiObjects = {

    obj1: {
        keyOne: "valOne"
    },
    obj2: {
        keyTwo: "valTwo"
    },
    obj3: {
        keyThree: "valThree"
    },
    obj4: {
        keyFour: "valFour"
    },
    obj5: {
        keyFive: "valFive"
    }
}


console.log(Object.keys(multiObjects)); //gives an array of keys
console.log(Object.values(multiObjects)); //gives an array of values
console.log(Object.entries(multiObjects)); //gives an array of values

console.log(snapUser.hasOwnProperty("isLoggerIn")); //asks if it is present

