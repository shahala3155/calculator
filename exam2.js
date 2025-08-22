const devices = [
    {
        id: 1, 
        name: "iPhone 14", 
        brand: "Apple", 
        price: 999, 
        inStock: 'yes', 
        features: {
            storage: "128GB", 
            batteryLife: "20"
        }
    },
    {
        id: 2, 
        name: "Galaxy S21", 
        brand: "Samsung", 
        price: 799, 
        inStock: 'No', 
        features: {
            storage: "256GB", 
            batteryLife: "22 "
        }
    },
    {
        id: 3, 
        name: "Pixel 7", 
        brand: "Google", 
        price: 599, 
        inStock: 'yes', 
        features: {
            storage: "128GB", 
            batteryLife: "24 "
        }
    },
    {
        id: 4, 
        name: "Surface Laptop 4", 
        brand: "Microsoft", 
        price: 1499, 
        inStock: 'yes', 
        features: {
            storage: "512GB", 
            batteryLife: "15"
        }
    },
    {
        id: 5, 
        name: "MacBook Air", 
        brand: "Apple", 
        price: 999, 
        inStock: 'No', 
        features: {
            storage: "256GB", 
            batteryLife: "18 "
        }
    }
];

// 1.Print all device names.

devices.forEach(devices => {
    console.log(devices.name);
});

// 2.Print all device names whose price is greater than $800.

devices.forEach(devices => {
    if (devices.price > 800) {
        console.log(devices.name);
    }
});

// 3.Print out-of-stock devices.

devices.forEach(devices => {
    if (devices.inStock.toLowerCase() === 'no') {
        console.log(devices.name);
    }
});

// 4.Find the device names with battery life greater than 20 hours.

    

// 5.Calculate the total revenue generated when all available devices are sold out.



    

const employees = [
    { id: 1, name: "John", position: "Manager", salary: 60000, hired: true },
    { id: 2, name: "Sarah", position: "Developer", salary: 50000, hired: true },
    { id: 3, name: "Tom", position: "Designer", salary: 45000, hired: false },
    { id: 4, name: "Anna", position: "Tester", salary: 40000, hired: true },
    { id: 5, name: "Jack", position: "Developer", salary: 55000, hired: false }
];


// Questions:

// 1.Print all employee positions.

const positions = employees.map(employee => employee.position);
console.log(positions);


// 2.Find the name of the employee with the highest salary.
const highestPaidEmployee = employees.reduce((max, employee) =>
    employee.salary > max.salary ? employee : max
);

console.log(highestPaidEmployee.name);

// 3.List all employees who are not hired.

 const notHiredEmployees = employees.filter(employee => !employee.hired);
 console.log(notHiredEmployees);


// 4.Write a function to add a new employee to the list.

const newEmployees = {
    id: 6,
    name: "Emily",
    position: "HR",
    salary: 48000,
    hired: true
};

function addEmployees(employeesList, newEmployees) {
    employeesList.push(newEmployees);
}
console.log(employees);



// 5.Write a function to remove an employee by their ID.


// 6.Create a function to update an employee’s salary.


// 7.List all employees with the position "Developer".

const developers = employees.filter(employee => employee.position == "Developer");
console.log(developers);


// 8.Calculate the total salary of all hired employees.


