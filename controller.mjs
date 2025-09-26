import users from './data.mjs';

const index = () => {
    users.forEach(user => {
        console.log(user);
    });
}

const store = (user) => {
    users.push(user);
    console.log('New user added');
}

const destroy = (idx) => {
    users.splice(idx, 1);
    console.log('User deleted');
}

export { index, store, destroy };
