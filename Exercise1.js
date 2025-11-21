function createPromise() {
    let fruits = ["apple", "banana", "ichigo"];
    let promise = new Promise((resolve, reject) =>
        setTimeout(() => {resolve(fruits)}, 2000)
    );
    return promise;
}

createPromise().then(message => {
    console.log(message);
})


//1.2
function randomPromise() {
    return new Promise((resolve, reject) => {
        let success = Math.random() > 0.5;

        if(success) {
            resolve("Success!");
        } else{
            reject("Failed!");
        }
    })
}

randomPromise()
    .then(message => console.log("✓", message))
    .catch(error => console.error("✗", error));

function step1() {
    return new Promise(resolve => {

    })
}

//1.3
function step1() {
    return new Promise(resolve => {
        setTimeout(() => {
            console.log("Step 1: Preparing ingredients");
            resolve("Ingredients ready");
        }, 1000);
    });
}

function step2(previousResult) {
    return new Promise(resolve => {
        setTimeout(() => {
            console.log("Step 2: Cooking");
            resolve("Food cooked");
        }, 1000);
    });
}

function step3(previousResult) {
    return new Promise(resolve => {
        setTimeout(() => {
            console.log("Step 3: Plating");
            resolve("Meal ready!");
        }, 1000);
    });
}

step1()
    .then(step2)
    .then(step3)
    .then(final => console.log("Final result:", final));

//1.4
function loadPosts() {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve(["Post A", "Post B", "Post C"]);
        }, 1000);
    });
}

function loadComments() {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve(42);
        }, 1500);
    });
}

Promise.all([loadUsers(), loadPosts(), loadComments()])
    .then(([users, posts, comments]) => {
        console.log("Users:", users);
        console.log("Posts:", posts);
        console.log("Comments:", comments);
    });