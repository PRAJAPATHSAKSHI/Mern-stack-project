function greet(name, callback) {
    console.log("Hello " + name);
    callback();
}

function done() {
    console.log("Task Completed");
}

greet("Sakshi", done);