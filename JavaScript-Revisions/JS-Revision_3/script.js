const fruits = ['Apple', 'Banana', 'Orange', '', 'Watermelon', 'Pawpaw'];

const removeFn = () => {
    fruits.pop()
}
removeFn()
console.log(fruits);

const replaceFn = () => {
    fruits[1] = 'Kiwi'
}
replaceFn()
console.log(fruits);


const person = {
    name: 'Alice',
    age: 30,
    location: 'Nigeria'
}

const accessFn = () => {
    console.log(person.name);
    console.log(person.age);
    console.log(person.location);
    
    console.log(person['name']);
    console.log(person['location']);
    console.log(person['age']);

    return
}
accessFn()


const updateFn = () => {
    person.age = 25

    person.profession = 'Developer'

    return
}
updateFn()
console.log(person);

const returnFn = () => {
    return Object.entries(person)
}
const entriesFn = returnFn()
console.log(entriesFn);

const preventFn = () => {
    Object.seal(person)

    person[location] = 'Ogun State, Nigeria.'

    person.gender = 'Female'

    return
}
preventFn();
console.log(person);


const contacts = [
    {
        name: 'Opera',
        email: 'opera@gmail.com',
        phoneNo: '07123456789'
    },
    {
        name: 'Chapo',
        email: 'chapo@gmail.com',
        phoneNo: '08123456789'
    },
    {
        name: 'Teddy',
        email: 'teddy@gmail.com',
        phoneNo: '09123456789'
    }
]

const newContact = {
    name: 'Muby',
    email: 'muby@gmail.com',
    phoneNo: '09123456789'
}


const addContact = (contact) => {
    contacts.push(contact)
}
addContact(newContact)
console.log(contacts);

// const addContact = contacts.map((contact) => {contact.push(newContact)})
// console.log(contacts);

const deleteContact = contacts.filter((contact) => {contact.name = 'Chapo'})
console.log(contacts);

const findContact = contacts.find((contact) => {contact.name = 'Teddy'})
console.log(contacts);

const listContact = contacts.forEach((contact) => {contact})
console.log(contacts);
console.log(listContact);

const updateContact = contacts.map((contact) => {
    if(contact.name = 'Opera') {
        contact.email = 'operafab@gmail.com'
    }
    return
})

console.log(updateContact);

const displayContact = contacts.map((contact) => {
    if(contact.name = 'Teddy') {
        return contact
    }
})
console.log(displayContact);


const cohorts = [
    {
        name: 'Opera',
        SOO: 'Ekiti'
    },
    {
        name: 'Chapo',
        SOO: 'Kogi'
    },
    {
        name: 'OG',
        SOO: 'Ekiti'
    },
    {
        name: 'Rodiyat',
        SOO: 'Kwara'
    },
    {
        name: 'Teddy',
        SOO: 'Delta'
    },
    {
        name: 'Muby',
        SOO: 'Borno'
    }
]

const ekitiCohort = cohorts.filter((cohort) => {cohort[SOO] = 'Ekiti'})
console.log(ekitiCohort);

const listCohort = ekitiCohort.forEach((cohort) => {cohort})
console.log(listCohort);


const people = [
    {name: 'Aliyu', age: 45},
    {name: 'Soliu', age: 35},
    {name: 'Abdullah', age: 25},
    {name: 'Noheem', age: 20},
    {name: 'Seyi', age: 15}
]

const ageGroupProperty = people.map((person) => {
    let ageGroup;

    if(person.age < 18) {
        ageGroup = 'Child'
    } else if (person.age < 50) {
        ageGroup = 'Adult'
    } else {
        ageGroup = 'Old'
    }
    
    return {
        ...person,
        isSenior: person.age >= 65,
        ageGroup: ageGroup
    }
})


console.log(ageGroupProperty);






