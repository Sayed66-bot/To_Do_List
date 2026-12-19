let form = document.querySelector("#todoForm");
let input = document.querySelector("#taskInput");
let taskList = document.querySelector("#taskList");

// Form Submit Event (Button click এবং Enter tap দুটোই কাজ করবে)
form.addEventListener("submit", (e) => {
    e.preventDefault(); // Enter চাপলে যেন পেজ Reload না হয়

    let taskText = input.value.trim();

    // Step 4: খালি ইনপুট আটকানো
    if (taskText === "") return;

    // Step 2: <li> এবং <span> তৈরি
    let li = document.createElement("li");
    let span = document.createElement("span");
    span.innerText = taskText;

    // Task Complete feature (দাগ দেওয়া)
    span.addEventListener("click", () => {
        span.classList.toggle("completed");
    });

    // Step 5: Delete Button তৈরি
    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.className = "delete-btn";

    deleteBtn.addEventListener("click", () => {
        li.remove();
    });

    // Elements যুক্ত করা
    li.appendChild(span);
    li.appendChild(deleteBtn);

    // Step 3: <ul> এর ভেতরে <li> বসানো
    taskList.appendChild(li);

    // ইনপুট খালি করা
    input.value = "";
});