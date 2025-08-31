// suppose amra kono ekta array er vitore koto gula manke double korte caile, setar onk kahini kora lage, like for loop calano console kora etc

const array = [10,20,252,51,25];

for(let arrays of array){
    const double =arrays * 2;
    // console.log(double)
}

// ekhane jdi tumi lokkho koro array er ekta man ke double korte koto kahini kora lagtese,
// ei kahini korar caite amra 'MAP()' use kore eta just ek line e use korte pari

const mal = [5,6,8,9,20];

const double = mal.map(x => x * 2);
console.log(double)

// mane ekhane jdi tumni dekhte cao, 'MAP()' hosce for of er choto bhai

const names = ['ABUL', 'balbul', 'cudbol'];
const length = names.map(name => name.length);
console.log(length)