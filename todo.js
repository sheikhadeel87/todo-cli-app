import readline from 'readline';

const rl = readline.createInterface({
    // standard input and standardoutput    
    input: process.stdin,
    output: process.stdout
});

let todoList = [];

function showMenu() {
    console.log('************************');
    console.log('\nTodo List Application');
    console.log('1. View Todo List');
    console.log('2. Add Todo Item');
    console.log('3. Remove Todo Item');
    console.log('4. Edit Todo Item');
    console.log('5. Edit Todo Item1 ');
    console.log('6. Exit');
    console.log('************************');
    rl.question('Choose an option: ', handleMenu);
}

function handleMenu(option) {
    switch(option.trim()) {
        case '1':
            viewTodoList();
            break;
        case '2':
            addTodoItem();
            break;
        case '3':
            removeTodoItem();
            break;
        case '4':
            editTodoItem(); 
            break;  
        case '5':
            editTodoItem1(); 
            break;   
        case '6':
            rl.close();
            break;
        default:
            console.log('Invalid option. Please try again.');
            showMenu();
    }
}

function viewTodoList() {
    console.log('\nYour Todo List:');
    if (todoList.length === 0) {
        console.log('No items in the list.');
    } else {
        todoList.forEach((item, index) => {
            console.log(`${index + 1}. ${item}`);
        });
    }
    showMenu();
}

function addTodoItem() {
    rl.question('Enter a new todo item: ', (item) => {
        todoList.push(item.trim());
        console.log(`'${item.trim()}' has been added to your todo list.`);
        showMenu();
    });
}

function removeTodoItem() {
    rl.question('Enter the number of the item to remove: ', (number) => {
        const index = parseInt(number.trim()) - 1;
        if (index >= 0 && index < todoList.length) {
            const removedItem = todoList.splice(index, 1);
            console.log(`'${removedItem}' has been removed from your todo list.`);
        } else {
            console.log('Invalid item number. Please try again.');
        }
        showMenu();
    });
}

function editTodoItem() {
    rl.question('enter the number of the item to edit: ', (number) => { 
        const index = parseInt(number.trim()) - 1;
        if (index >= 0 && index < todoList.length) {
            rl.question('Enter the new todo item: ', (newItem) => {
                todoList[index] = newItem.trim();
                console.log(`Item number ${index + 1} has been updated to '${newItem.trim()}'.`);
                showMenu();
            });
        } else {
            console.log('Invalid item number. Please try again.');
            showMenu();
        }
    });
}

showMenu(); 

// function editTodoItem1() {
//     rl.question('Enter item number to edit: ', (num) => {
//         const index = Number(num) - 1;

//         if (index < 0 || index >= todoList.length) {
//             console.log('Invalid item number.');
//             return showMenu();
//         }

//         rl.question('Enter new text: ', (newText) => {
//             todoList[index] = newText.trim();
//             console.log(`Item ${index + 1} updated.`);
//             showMenu();
//         });
//     });
// }
