// document.getElementById("getValuesBtn").addEventListener("click", function () {
//   // Select input fields by ID
//   const username = document.querySelector("#username").value;
//   const email = document.querySelector("#email").value;

//   // Select checked checkboxes using querySelectorAll and :checked
//   const checkedBoxes = document.querySelectorAll('input[name="hobbies"]:checked');
//   const hobbies = [];
//    Array.from(checkedBoxes).forEach(function(checkbox) {
//      hobbies.push(checkbox.value);
//    });

//    // Select checked radio button using querySelector and :checked
//   const planRadio = document.querySelector('input[name="plan"]:checked');
//   const plan = planRadio.value;


//   // Output the results (you can replace this with any action you need)
//   console.log("Username:", username);
//   console.log("Email:", email);
//   console.log("Selected Hobbies:", hobbies);
//   console.log("Plan:", plan);
// });

document.getElementById("myForm").addEventListener("submit", function (event) {
    event.preventDefault(); // Stop the form from submitting normally

    const form = event.target;           // Reference to the form
    const elements = form.elements;      // All form controls

    // Text inputs
    const username = elements.username.value;
    const email = elements.email.value;

    // Radio button (plan)
    let plan = "";
    if (elements.plan.value) {
        plan = elements.plan.value;
    }

    // Checkboxes (hobbies) -- get all with name 'hobbies'
    const hobbies = [];
    for (let h of elements.hobbies) {
        if (h.checked) {
            hobbies.push(h.value);
        }
    }

    // Display the collected values
    console.log("Username:", username);
    console.log("Email:", email);
    console.log("Plan:", plan);
    console.log("Hobbies:", hobbies);
});

// document.getElementById("result").addEventListener("click", function() {
//     let checkboxes = document.querySelectorAll("input[type='checkbox']");
//     let theCheckedBoxes = [];
//     for (let box of checkboxes) {
//         if (box.checked) {
//             theCheckedBoxes.push(box.value);
//         }
//     }
//     console.log(theCheckedBoxes);
// });