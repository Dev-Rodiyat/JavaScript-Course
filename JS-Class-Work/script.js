console.log('Class-Work');

const contacts = [
    {
        name : 'Anate',
        email : 'anate@gmail.com',
        phoneNumber : +2348080910750
    },
    {
        name : 'Rodiyat',
        email : 'rodiyat@gmail.com',
        phoneNumber : +2348080910750
    },
    {
        name : 'Mubarak',
        email : 'mubarak@gmail.com',
        phoneNumber : +2348080910750
    }
]

const addContact = (contact) => {
    contacts.push(contact)
}

const newContact = {
    name : 'Teddy',
    email : 'dbnmxndrewsaw',
    phoneNo : +2342945849937
}

addContact(newContact);
console.log(contacts);

const deleteContact = (name) => {
    return contacts.filter((contact) => contact.name != name)
}

const deletedContact = deleteContact('Mubarak');

console.log(deletedContact);

// Make an array of your fellow cohorts and their state of origin

const cohort5 = [
    {
        name : 'Rodiyat',
        soo : 'Kwara'
    },
    {
        name : 'Opera',
        soo : 'Ekiti'
    },
    {
        name : 'OG',
        soo : 'Ekiti'
    },
    {
        name : 'Teddy',
        soo : 'Delta'
    },
    {
        name : 'Chapo',
        soo : 'Kogi'
    },
    {
        name : 'Muby',
        soo : 'Borno'
    }
]

// Filter out the people from ogun state

// (cohort) ==> it is representing individual element in an array

const ekitiPeople = cohort5.filter((cohort) => cohort.soo == 'Ekiti')
console.log(ekitiPeople);

// List out the filtered people

ekitiPeople.forEach((cohort) => console.log('Name:', cohort.name, 'state:', cohort.soo));

const people = [
    { name: 'Rodiyat', age: 36 },
    { name: 'Opera', age: 17 },
    { name: 'Muby', age: 86 },
    { name: 'Teddy', age: 16 },
    { name: 'Chapo', age: 40 },
    { name: 'OG', age: 62 },
];

const peopleAgeVerification = people.map(person => {
    let ageGroup;

    if (person.age < 18) {
        ageGroup = 'Child';
    } else if (person.age < 50) {
        ageGroup = 'Adult';
    } else {
        ageGroup = 'Old';
    }

    return {
        ...person,
        isSenior: person.age >= 65,
        ageGroup: ageGroup
    };
});

console.log(peopleAgeVerification);










