// import readline from 'readline';

// const rl = readline.createInterface({
//     input: process.stdin,
//     output: process.stdout
// });

// let todoList = [];

// function showMenu() {
//     console.log('\nTodo List Application');
//     console.log('1. View Todo List');
//     console.log('2. Add Todo Item');
//     console.log('3. Remove Todo Item');
//     console.log('4. Exit');
//     rl.question('Choose an option: ', handleMenu);
// }

// function handleMenu(option) {
//     switch(option.trim()) {
//         case '1':
//             viewTodoList();
//             break;
//         case '2':
//             addTodoItem();
//             break;
//         case '3':
//             removeTodoItem();
//             break;
//         case '4':
//             rl.close();
//             break;
//         default:
//             console.log('Invalid option. Please try again.');
//             showMenu();
//     }
// }

// function viewTodoList() {
//     console.log('\nYour Todo List:');
//     if (todoList.length === 0) {
//         console.log('No items in the list.');
//     } else {
//         todoList.forEach((item, index) => {
//             console.log(`${index + 1}. ${item}`);
//         });
//     }
//     showMenu();
// }

// function addTodoItem() {
//     rl.question('Enter a new todo item: ', (item) => {
//         todoList.push(item.trim());
//         console.log(`'${item.trim()}' has been added to your todo list.`);
//         showMenu();
//     });
// }

// function removeTodoItem() {
//     rl.question('Enter the number of the item to remove: ', (number) => {
//         const index = parseInt(number.trim()) - 1;
//         if (index >= 0 && index < todoList.length) {
//             const removedItem = todoList.splice(index, 1);
//             console.log(`'${removedItem}' has been removed from your todo list.`);
//         } else {
//             console.log('Invalid item number. Please try again.');
//         }
//         showMenu();
//     });
// }

// showMenu(); 