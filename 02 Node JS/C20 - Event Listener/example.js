const EventEmitter = require('events'); 

const eventEmitter = new EventEmitter();

eventEmitter.on('userRegistered', (user) => {
    console.log(`Creating account for ${user.name}`);
});

eventEmitter.on('userRegistered', (user) => {
    console.log(`Sending email to ${user.email}`);
});

eventEmitter.on('userRegistered', (user) => {
    console.log(`Logging registration of ${user.name}`);
});

// Register a user
const user = {
    name: 'Manas',
    email: 'manas@example.com'
};

eventEmitter.emit('userRegistered', user);