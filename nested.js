const family = {
    name: 'mondol',
    quantity: 120,
    mother: {
        age: 40,
        work: 'houseWife',
        father: {
            name: 'jabed bhai',
            age : 45
        }
    }
}
console.log(family.mother.father.age);

// etake chain bole

// suppose ami collage e ekta sobar list banassi, ekhn hoteo pare sekhane karo karo baba prithibite nai, ekhn tar jonno seta object theke check korte hole amader "?" use korte hobe : 

const family2 = {
    name: 'mondol',
    quantity: 120,
    mother: {
        age: 40,
        work: 'houseWife',

    }
}
console.log(family2.mother.father?.age);