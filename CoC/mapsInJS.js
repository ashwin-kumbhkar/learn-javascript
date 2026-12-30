const firstMap = new Map()

firstMap.set("name", "Ashwin")
firstMap.set("age", 19)
firstMap.set("branch", "CSE")
firstMap.set("college", "MANIT, Bhopal")

// console.log(firstMap.get("name"));
// console.log(firstMap.delete("age"));
// console.log(firstMap);
firstMap.set("level", 78);
// console.log(firstMap);

// console.log(firstMap.has('level'));
// console.log(firstMap.has('age'));
// console.log(firstMap.size);

// firstMap.clear()

console.log(firstMap);

//loop in Map (for of)

for(const key of firstMap){
    console.log(key);
    
}

