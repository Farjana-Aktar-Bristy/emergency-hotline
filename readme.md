Answer 01:
The difference between getElementById, getElementsByClassName, and (querySelector / querySelectorAll)--

getElementById-
Selects a single element by its id.
A single DOM element .
Fast and efficient for selecting elements with unique IDs.
Example:
const element = document.getElementById('myId');

getElementsByClassName-
Selects all elements with a specific class name.
A live HTMLCollection.
Useful for selecting multiple elements with the same class.
Example:
const element = document.getElementsByClassName('myClass');

querySelector-
Selects the first element that matches a CSS selector.
A single DOM element.
Flexible for selecting elements using complex CSS selectors.
Example:
const element = document.querySelector('.myClass #myId');

querySelectorAll-
Selects all elements that match a CSS selector.
A static NodeList.
Ideal for selecting multiple elements with advanced CSS selectors.
Example:
const element = document.querySelectorAll('.myClass');

Answer 02:
Steps to create and insert a new element into the DOM—

By using the document.createElement() method to create a new HTML element.
Customize the element by adding attributes, classes, IDs.
By using some methods like appendChild(), insertBefore(), or append() to add the element to the desired location in the DOM.

Example Code:
function addNewElement() {
const newDiv = document .createElement('div');
newDiv.classList.add('newDiv');
newDiv.textContent = 'This is a new div element';
document.querySelector('.container') .appendChild(newDiv);
}

Answer 03:
Event Bubbling and how does it work—

Event Bubbling is a concept of Document Object Model where an event triggered on an element propagates up through its parent and ancestor elements until it reaches the root element.It allows parent elements to respond to events triggered by their child elements.

How Event Bubbling Works:

When an event occurs on an element, it first triggers the event handler on that element. Then, the event bubbles up to its parent element, and this process continues until it reaches the root element. For example:

document.getElementById('grandparent').addEventListener('click', function(event) {
console.log('Grandparent Clicked');
});

document.getElementById('parent').addEventListener('click', function(event)
{
console.log('Parent Clicked');
});

document.getElementById('child').addEventListener('click', function(event)
{
console.log('Child Clicked');
});

Answer 04:
Event Delegation in JavaScript and its benefits—

Event Delegation is basically a pattern to handle events efficiently. Instead of adding an event listener to each and every similar element, we can add an event listener to a parent element and call an event on a particular target using the (event .target) property of the event object.

For example:
const parentDiv = document.querySelector('div');
parentDiv.addEventListener('click', function(event){

if (event.target.tagName === 'btn') {
console.log(`Button clicked: ${event.target.innerText}`);
}
});

Benefits:
It allows the parent to handle events for its children without individual listeners.
It saves memory and improves performance.
It handles dynamically added child elements without additional code.
Centralizes event handling logic, making the code cleaner and easier to maintain.

Answer 05:
Difference between preventDefault() and stopPropagation() methods—

preventDefault()
Prevents the default action of an event from occurring.
It does not return value.
Prevents form submission.
For example:

document.querySelector("btn").addEventListener("click", function(event) {
event.preventDefault();
console.log("Default action prevented!");
});

stopPropagation()
Stops the event from propagating (bubbling) up or down the DOM hierarchy.
It does not have any return type.
Stop parent click handlers.
For example:

document.querySelector(".child").addEventListener("click", function(event) {
event.stopPropagation();
console.log("Event propagation stopped!");
});
