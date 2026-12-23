const EventEmitter = require('events') 

const emitter = new EventEmitter()

emitter.on('order', alpha = () => {
    console.log("sending email....")
})
emitter.on('order', beta = (name, age) => {
    console.log("inventory updating...", name, age)
})
emitter.on('order', gamma = () => {
    console.log("sending notification....")
})
const notificationToDB = () => {
    console.log("notification to the delivery boy....")
}
emitter.on('order', notificationToDB)


// event emit
// emitter.emit('order')

// console.log("**********************")

// emitter.prependListener('order', () => {
//     console.log("prepend listener....")
// })
// emitter.prependOnceListener('order', () => {
//     console.log("prepend Once listener....")
// })
// emitter.off('order', notificationToDB)
// emitter.removeListener('order', notificationToDB)
// emitter.removeAllListeners('order')
// emitter.emit('order')
// console.log("*******************")
// emitter.emit('order', 'mkl',23)
// console.log(emitter.listenerCount('order'))
// console.log(emitter.listeners('order'))
// emitter.setMaxListeners(17)
// console.log(emitter.getMaxListeners('order'))


// emitter.once('onLogin',()=>{
//     console.log("you get a discount coupon")
// })
// emitter.on('onLogin',()=>{
//     console.log("you get a discount coupon")
// })

// emitter.emit('onLogin')
// console.log(emitter.eventNames())
// emitter.emit('onLogin')