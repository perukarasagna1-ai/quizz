import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import User from '../models/User.js';
import Category from '../models/Category.js';
import Quiz from '../models/Quiz.js';
import Question from '../models/Question.js';
import { extraTechQuizzes } from './extraTechQuizzes.js';
import { extraGeneralQuizzes } from './extraGeneralQuizzes.js';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/quizmaster';

const categories = [
  { name: 'Programming', slug: 'programming', description: 'Test your general programming concepts and logic', icon: 'Code2', color: 'from-blue-500 to-cyan-500' },
  { name: 'HTML & CSS', slug: 'html-css', description: 'Web design fundamentals and styling challenges', icon: 'Layout', color: 'from-orange-500 to-red-500' },
  { name: 'JavaScript', slug: 'javascript', description: 'Master the language of the web', icon: 'Braces', color: 'from-yellow-500 to-amber-500' },
  { name: 'Python', slug: 'python', description: 'Explore Python programming from basics to advanced', icon: 'Terminal', color: 'from-green-500 to-emerald-500' },
  { name: 'Java', slug: 'java', description: 'Object-oriented programming with Java', icon: 'Coffee', color: 'from-red-500 to-rose-500' },
  { name: 'General Knowledge', slug: 'general-knowledge', description: 'Broaden your horizons with diverse topics', icon: 'Globe', color: 'from-purple-500 to-violet-500' },
  { name: 'Science', slug: 'science', description: 'Physics, Chemistry, Biology and more', icon: 'FlaskConical', color: 'from-teal-500 to-cyan-500' },
  { name: 'Mathematics', slug: 'mathematics', description: 'Numbers, formulas, and problem solving', icon: 'Calculator', color: 'from-indigo-500 to-blue-500' },
  { name: 'Computer Fundamentals', slug: 'computer-fundamentals', description: 'Core concepts of computer science', icon: 'Monitor', color: 'from-slate-500 to-gray-600' },
  { name: 'Artificial Intelligence', slug: 'artificial-intelligence', description: 'AI, ML, and deep learning concepts', icon: 'Brain', color: 'from-pink-500 to-rose-500' },
  { name: 'Databases & SQL', slug: 'databases-sql', description: 'Relational SQL, NoSQL, indexing, and data modeling', icon: 'Database', color: 'from-emerald-500 to-teal-600' },
  { name: 'Cybersecurity', slug: 'cybersecurity', description: 'Network defense, cryptography, and web security', icon: 'ShieldCheck', color: 'from-rose-600 to-red-700' },
  { name: 'Geography & World', slug: 'geography', description: 'Continents, oceans, capitals, and natural wonders', icon: 'Compass', color: 'from-sky-500 to-blue-600' },
  { name: 'History & Civilizations', slug: 'history', description: 'Ancient empires, revolutions, and world milestones', icon: 'Landmark', color: 'from-amber-600 to-orange-700' },
  { name: 'Business & Finance', slug: 'business-finance', description: 'Economics, investing, startups, and strategy', icon: 'TrendingUp', color: 'from-lime-500 to-green-600' },
  { name: 'English & Literature', slug: 'english-literature', description: 'Grammar, vocabulary, literary devices, and classics', icon: 'BookOpen', color: 'from-fuchsia-500 to-purple-600' },
];

const quizzesData = [
  // Programming
  {
    title: 'Programming Basics',
    description: 'Fundamental programming concepts for beginners',
    categorySlug: 'programming',
    difficulty: 'easy',
    duration: 10,
    questions: [
      { questionText: 'What is a variable in programming?', options: ['A fixed value that never changes', 'A named storage location for data', 'A type of loop', 'A function parameter only'], correctAnswer: 1, explanation: 'A variable is a named storage location that holds data which can be modified during program execution.' },
      { questionText: 'Which of the following is NOT a programming paradigm?', options: ['Object-Oriented', 'Functional', 'Procedural', 'Transitional'], correctAnswer: 3, explanation: 'Transitional is not a recognized programming paradigm.' },
      { questionText: 'What does "debugging" mean?', options: ['Adding new features', 'Finding and fixing errors in code', 'Compiling a program', 'Writing documentation'], correctAnswer: 1, explanation: 'Debugging is the process of finding and resolving bugs or errors in code.' },
      { questionText: 'What is an algorithm?', options: ['A programming language', 'A step-by-step procedure to solve a problem', 'A type of data structure', 'A hardware component'], correctAnswer: 1, explanation: 'An algorithm is a finite set of well-defined instructions to solve a specific problem.' },
      { questionText: 'Which symbol is commonly used for comments in most languages?', options: ['@ (at sign)', '// (double slash)', '<< (double arrow)', '** (double asterisk)'], correctAnswer: 1, explanation: '// is used for single-line comments in many languages like C, Java, JavaScript.' },
      { questionText: 'What is a "loop" in programming?', options: ['A one-time execution block', 'A structure that repeats code', 'A way to define variables', 'A type of error'], correctAnswer: 1, explanation: 'A loop is a control structure that repeats a block of code while a condition is true.' },
      { questionText: 'What does IDE stand for?', options: ['Internet Development Engine', 'Integrated Development Environment', 'Internal Data Exchange', 'Intelligent Design Editor'], correctAnswer: 1, explanation: 'IDE stands for Integrated Development Environment — a software suite for coding.' },
      { questionText: 'What is a "function" in programming?', options: ['A variable type', 'A reusable block of code that performs a task', 'A loop variant', 'A file format'], correctAnswer: 1, explanation: 'A function is a reusable block of code designed to perform a particular task.' },
      { questionText: 'What is the purpose of a conditional statement?', options: ['To repeat code', 'To make decisions based on conditions', 'To define variables', 'To import libraries'], correctAnswer: 1, explanation: 'Conditional statements (if/else) allow the program to make decisions.' },
      { questionText: 'What is "syntax" in programming?', options: ['The logic of a program', 'The rules governing code structure', 'The speed of execution', 'The user interface'], correctAnswer: 1, explanation: 'Syntax refers to the set of rules that define the structure of a programming language.' },
    ],
  },
  {
    title: 'Data Structures Fundamentals',
    description: 'Core data structures every programmer should know',
    categorySlug: 'programming',
    difficulty: 'medium',
    duration: 15,
    questions: [
      { questionText: 'What is the time complexity of accessing an element in an array by index?', options: ['O(n)', 'O(1)', 'O(log n)', 'O(n²)'], correctAnswer: 1, explanation: 'Array access by index is O(1) — constant time — because elements are stored contiguously.' },
      { questionText: 'Which data structure uses FIFO (First In, First Out)?', options: ['Stack', 'Queue', 'Tree', 'Graph'], correctAnswer: 1, explanation: 'A Queue follows FIFO — the first element added is the first one removed.' },
      { questionText: 'Which data structure uses LIFO (Last In, First Out)?', options: ['Queue', 'Array', 'Stack', 'Linked List'], correctAnswer: 2, explanation: 'A Stack follows LIFO — the last element added is the first one removed.' },
      { questionText: 'What is a linked list?', options: ['An array with fixed size', 'A sequence of nodes where each points to the next', 'A type of tree', 'A sorting algorithm'], correctAnswer: 1, explanation: 'A linked list is a linear data structure where elements are connected via pointers.' },
      { questionText: 'What is the worst-case time complexity of binary search?', options: ['O(n)', 'O(n²)', 'O(log n)', 'O(1)'], correctAnswer: 2, explanation: 'Binary search halves the search space each step, giving O(log n) complexity.' },
      { questionText: 'Which data structure is best for implementing recursion?', options: ['Queue', 'Array', 'Stack', 'Hash Table'], correctAnswer: 2, explanation: 'Recursion uses a call stack internally, making Stack the natural choice.' },
      { questionText: 'What is a hash table?', options: ['A sorted array', 'A key-value pair data structure', 'A type of tree', 'A linked list variant'], correctAnswer: 1, explanation: 'A hash table stores data as key-value pairs with average O(1) lookup time.' },
      { questionText: 'What is the height of a balanced binary tree with n nodes?', options: ['O(n)', 'O(log n)', 'O(n²)', 'O(1)'], correctAnswer: 1, explanation: 'A balanced binary tree has height O(log n), ensuring efficient operations.' },
      { questionText: 'Which sorting algorithm has the best average-case time complexity?', options: ['Bubble Sort — O(n²)', 'Selection Sort — O(n²)', 'Merge Sort — O(n log n)', 'Insertion Sort — O(n²)'], correctAnswer: 2, explanation: 'Merge Sort consistently achieves O(n log n) in all cases.' },
      { questionText: 'What is a graph in computer science?', options: ['A visual chart', 'A collection of nodes connected by edges', 'A type of array', 'A file format'], correctAnswer: 1, explanation: 'A graph consists of vertices (nodes) and edges (connections) between them.' },
    ],
  },
  // HTML & CSS
  {
    title: 'HTML Essentials',
    description: 'Core HTML concepts and elements',
    categorySlug: 'html-css',
    difficulty: 'easy',
    duration: 8,
    questions: [
      { questionText: 'What does HTML stand for?', options: ['Hyper Text Markup Language', 'High Tech Modern Language', 'Hyper Transfer Markup Language', 'Home Tool Markup Language'], correctAnswer: 0, explanation: 'HTML stands for Hyper Text Markup Language.' },
      { questionText: 'Which tag is used for the largest heading?', options: ['<heading>', '<h6>', '<h1>', '<head>'], correctAnswer: 2, explanation: '<h1> is the largest heading tag in HTML, ranging from h1 to h6.' },
      { questionText: 'Which attribute specifies the URL for a link?', options: ['src', 'href', 'link', 'url'], correctAnswer: 1, explanation: 'The href attribute in the <a> tag specifies the destination URL.' },
      { questionText: 'Which tag is used to create an unordered list?', options: ['<ol>', '<li>', '<ul>', '<list>'], correctAnswer: 2, explanation: '<ul> creates an unordered (bulleted) list in HTML.' },
      { questionText: 'What is the correct HTML element for inserting a line break?', options: ['<break>', '<lb>', '<br>', '<newline>'], correctAnswer: 2, explanation: '<br> is the self-closing tag used for line breaks.' },
      { questionText: 'Which HTML element defines the title of a document?', options: ['<meta>', '<title>', '<header>', '<head>'], correctAnswer: 1, explanation: '<title> defines the page title shown in the browser tab.' },
      { questionText: 'What is the purpose of the <div> tag?', options: ['To create a link', 'To define a division or section', 'To add an image', 'To format text'], correctAnswer: 1, explanation: '<div> is a container used to group and structure content.' },
      { questionText: 'Which input type creates a checkbox?', options: ['<input type="check">', '<input type="checkbox">', '<input type="box">', '<checkbox>'], correctAnswer: 1, explanation: 'type="checkbox" creates a checkbox input element.' },
      { questionText: 'What does the <img> tag require?', options: ['href attribute', 'src attribute', 'link attribute', 'text content'], correctAnswer: 1, explanation: 'The <img> tag requires the src attribute to specify the image source.' },
      { questionText: 'Which tag is used for creating a table row?', options: ['<td>', '<table>', '<tr>', '<th>'], correctAnswer: 2, explanation: '<tr> defines a row in an HTML table.' },
    ],
  },
  {
    title: 'CSS Mastery',
    description: 'Advanced CSS styling and layout techniques',
    categorySlug: 'html-css',
    difficulty: 'medium',
    duration: 12,
    questions: [
      { questionText: 'Which CSS property is used to change text color?', options: ['font-color', 'text-color', 'color', 'foreground'], correctAnswer: 2, explanation: 'The "color" property sets the text color in CSS.' },
      { questionText: 'What is the CSS box model order from inside to outside?', options: ['Margin, Border, Padding, Content', 'Content, Padding, Border, Margin', 'Padding, Content, Border, Margin', 'Content, Border, Padding, Margin'], correctAnswer: 1, explanation: 'The box model goes: Content → Padding → Border → Margin.' },
      { questionText: 'Which display value makes an element a flex container?', options: ['display: block', 'display: inline', 'display: flex', 'display: grid'], correctAnswer: 2, explanation: 'display: flex creates a flexible box layout container.' },
      { questionText: 'What does "z-index" control?', options: ['Element width', 'Stack order of elements', 'Font size', 'Opacity'], correctAnswer: 1, explanation: 'z-index determines the stack order (front-to-back) of positioned elements.' },
      { questionText: 'Which CSS property creates rounded corners?', options: ['corner-radius', 'border-radius', 'border-curve', 'round-corner'], correctAnswer: 1, explanation: 'border-radius creates rounded corners on elements.' },
      { questionText: 'What is a CSS media query used for?', options: ['Querying databases', 'Making responsive designs', 'Adding animations', 'Importing fonts'], correctAnswer: 1, explanation: 'Media queries apply styles based on device characteristics like width.' },
      { questionText: 'Which position value removes an element from the normal flow?', options: ['static', 'relative', 'absolute', 'sticky'], correctAnswer: 2, explanation: 'position: absolute removes the element from normal document flow.' },
      { questionText: 'What does the CSS "opacity" property do?', options: ['Changes font weight', 'Controls transparency', 'Sets border width', 'Adjusts margin'], correctAnswer: 1, explanation: 'opacity controls the transparency level, from 0 (invisible) to 1 (opaque).' },
      { questionText: 'Which CSS Grid property defines columns?', options: ['grid-rows', 'grid-template-columns', 'grid-columns', 'column-template'], correctAnswer: 1, explanation: 'grid-template-columns defines the number and size of grid columns.' },
      { questionText: 'What is CSS specificity order (lowest to highest)?', options: ['ID, Class, Element', 'Element, Class, ID', 'Class, Element, ID', 'Element, ID, Class'], correctAnswer: 1, explanation: 'Specificity: Element selectors < Class selectors < ID selectors.' },
    ],
  },
  // JavaScript
  {
    title: 'JavaScript Fundamentals',
    description: 'Core JavaScript concepts for web development',
    categorySlug: 'javascript',
    difficulty: 'easy',
    duration: 10,
    questions: [
      { questionText: 'Which keyword declares a block-scoped variable in JS?', options: ['var', 'let', 'variable', 'define'], correctAnswer: 1, explanation: '"let" declares a block-scoped variable, introduced in ES6.' },
      { questionText: 'What is the output of typeof null?', options: ['"null"', '"undefined"', '"object"', '"boolean"'], correctAnswer: 2, explanation: 'typeof null returns "object" — this is a known JavaScript quirk.' },
      { questionText: 'Which method adds an element to the end of an array?', options: ['push()', 'pop()', 'shift()', 'unshift()'], correctAnswer: 0, explanation: 'push() adds one or more elements to the end of an array.' },
      { questionText: 'What is a closure in JavaScript?', options: ['A way to close a browser', 'A function with access to its outer scope', 'A type of loop', 'An error handler'], correctAnswer: 1, explanation: 'A closure is a function that retains access to variables from its outer scope.' },
      { questionText: 'What does === check in JavaScript?', options: ['Value only', 'Type only', 'Value and type', 'Reference'], correctAnswer: 2, explanation: '=== is the strict equality operator — it checks both value and type.' },
      { questionText: 'Which method converts a JSON string to an object?', options: ['JSON.stringify()', 'JSON.parse()', 'JSON.convert()', 'JSON.toObject()'], correctAnswer: 1, explanation: 'JSON.parse() parses a JSON string and returns a JavaScript object.' },
      { questionText: 'What is the purpose of "async/await"?', options: ['To style elements', 'To handle asynchronous operations', 'To create loops', 'To define classes'], correctAnswer: 1, explanation: 'async/await provides a cleaner syntax for handling Promises.' },
      { questionText: 'Which event fires when the DOM is fully loaded?', options: ['onload', 'DOMContentLoaded', 'onready', 'DOMLoaded'], correctAnswer: 1, explanation: 'DOMContentLoaded fires when the HTML document has been fully parsed.' },
      { questionText: 'What is the spread operator?', options: ['...', '>>>', '<<<', '***'], correctAnswer: 0, explanation: 'The spread operator (...) expands iterable elements.' },
      { questionText: 'Which method creates a new array with filtered elements?', options: ['map()', 'filter()', 'reduce()', 'find()'], correctAnswer: 1, explanation: 'filter() creates a new array with elements that pass a test.' },
    ],
  },
  {
    title: 'Advanced JavaScript',
    description: 'Deep dive into advanced JS concepts',
    categorySlug: 'javascript',
    difficulty: 'hard',
    duration: 15,
    questions: [
      { questionText: 'What is event delegation?', options: ['Assigning events to every child element', 'Using a parent to handle child events via bubbling', 'Removing all event listeners', 'Creating custom events'], correctAnswer: 1, explanation: 'Event delegation uses event bubbling to handle events at a parent level.' },
      { questionText: 'What is the event loop in JavaScript?', options: ['A for loop for events', 'A mechanism that handles async callbacks', 'A DOM traversal method', 'A CSS animation'], correctAnswer: 1, explanation: 'The event loop processes the callback queue after the call stack is empty.' },
      { questionText: 'What is a Promise in JavaScript?', options: ['A guaranteed return value', 'An object representing eventual completion of async operation', 'A type of function', 'A variable declaration'], correctAnswer: 1, explanation: 'A Promise represents the eventual result of an asynchronous operation.' },
      { questionText: 'What is prototypal inheritance?', options: ['Class-based inheritance', 'Objects inheriting directly from other objects', 'Importing modules', 'Variable scoping'], correctAnswer: 1, explanation: 'In prototypal inheritance, objects inherit directly from other objects via the prototype chain.' },
      { questionText: 'What does Object.freeze() do?', options: ['Deletes an object', 'Makes an object immutable', 'Copies an object', 'Converts to JSON'], correctAnswer: 1, explanation: 'Object.freeze() prevents any modifications to an object\'s properties.' },
      { questionText: 'What is a WeakMap?', options: ['A Map with string keys only', 'A Map where keys are weakly referenced objects', 'A Map with limited size', 'A Map without values'], correctAnswer: 1, explanation: 'WeakMap holds weak references to keys, allowing garbage collection.' },
      { questionText: 'What is the temporal dead zone?', options: ['A time-based function', 'Period where let/const variables exist but cannot be accessed', 'A memory leak pattern', 'A deprecated feature'], correctAnswer: 1, explanation: 'The TDZ is the period between entering scope and variable declaration with let/const.' },
      { questionText: 'What does Symbol() create?', options: ['A string', 'A unique and immutable primitive value', 'An object', 'A number'], correctAnswer: 1, explanation: 'Symbol() creates a unique, immutable primitive value often used as object keys.' },
      { questionText: 'What is a generator function?', options: ['A function that creates classes', 'A function that can pause and resume execution', 'A function that generates random numbers', 'A constructor function'], correctAnswer: 1, explanation: 'Generator functions (function*) can pause with yield and resume later.' },
      { questionText: 'What is the purpose of Proxy in JavaScript?', options: ['Network requests', 'Intercepting and customizing operations on objects', 'Error handling', 'DOM manipulation'], correctAnswer: 1, explanation: 'Proxy creates an object that intercepts operations like get, set, etc.' },
    ],
  },
  // Python
  {
    title: 'Python Basics',
    description: 'Get started with Python programming',
    categorySlug: 'python',
    difficulty: 'easy',
    duration: 10,
    questions: [
      { questionText: 'What is the correct file extension for Python?', options: ['.python', '.py', '.pt', '.pyt'], correctAnswer: 1, explanation: 'Python files use the .py extension.' },
      { questionText: 'How do you print "Hello" in Python?', options: ['echo("Hello")', 'print("Hello")', 'console.log("Hello")', 'printf("Hello")'], correctAnswer: 1, explanation: 'print() is the built-in function for output in Python.' },
      { questionText: 'Which keyword is used to define a function in Python?', options: ['func', 'function', 'def', 'define'], correctAnswer: 2, explanation: 'The "def" keyword is used to define functions in Python.' },
      { questionText: 'What type is the value 3.14 in Python?', options: ['int', 'float', 'double', 'decimal'], correctAnswer: 1, explanation: '3.14 is a float (floating-point number) in Python.' },
      { questionText: 'How do you create a list in Python?', options: ['list = (1,2,3)', 'list = [1,2,3]', 'list = {1,2,3}', 'list = <1,2,3>'], correctAnswer: 1, explanation: 'Lists are created using square brackets [ ] in Python.' },
      { questionText: 'What does len() do in Python?', options: ['Calculates length', 'Creates a list', 'Loops through items', 'Converts type'], correctAnswer: 0, explanation: 'len() returns the number of items in an object.' },
      { questionText: 'Which operator is used for exponentiation in Python?', options: ['^', '**', 'exp()', '//'], correctAnswer: 1, explanation: '** is the exponentiation operator in Python (e.g., 2**3 = 8).' },
      { questionText: 'What is a dictionary in Python?', options: ['An ordered list', 'A key-value pair collection', 'A type of function', 'An immutable sequence'], correctAnswer: 1, explanation: 'A dictionary stores data as key-value pairs using {} syntax.' },
      { questionText: 'How do you write a single-line comment in Python?', options: ['// comment', '/* comment */', '# comment', '-- comment'], correctAnswer: 2, explanation: 'Python uses # for single-line comments.' },
      { questionText: 'What is the output of bool(0)?', options: ['True', 'False', 'None', 'Error'], correctAnswer: 1, explanation: 'bool(0) returns False because 0 is a falsy value in Python.' },
    ],
  },
  // Java
  {
    title: 'Java Essentials',
    description: 'Core Java programming concepts',
    categorySlug: 'java',
    difficulty: 'medium',
    duration: 12,
    questions: [
      { questionText: 'What is the entry point of a Java program?', options: ['start() method', 'main() method', 'init() method', 'run() method'], correctAnswer: 1, explanation: 'The main() method with signature public static void main(String[] args) is the entry point.' },
      { questionText: 'Which keyword prevents a class from being inherited?', options: ['static', 'private', 'final', 'abstract'], correctAnswer: 2, explanation: 'The "final" keyword prevents a class from being subclassed.' },
      { questionText: 'What is the difference between == and .equals()?', options: ['No difference', '== compares references, .equals() compares values', '== compares values, .equals() compares references', 'They work the same for all types'], correctAnswer: 1, explanation: '== checks reference equality while .equals() checks value equality for objects.' },
      { questionText: 'What is an interface in Java?', options: ['A class with all methods implemented', 'A contract with abstract methods', 'A type of variable', 'A design pattern'], correctAnswer: 1, explanation: 'An interface defines a contract of abstract methods that implementing classes must fulfill.' },
      { questionText: 'Which collection allows duplicate elements?', options: ['Set', 'List', 'Map', 'HashSet'], correctAnswer: 1, explanation: 'List allows duplicate elements while Set does not.' },
      { questionText: 'What is polymorphism?', options: ['Having multiple constructors', 'Objects taking many forms through inheritance', 'Creating multiple classes', 'Using multiple variables'], correctAnswer: 1, explanation: 'Polymorphism allows objects to be treated as instances of their parent class.' },
      { questionText: 'What does "try-catch" do?', options: ['Creates a loop', 'Handles exceptions', 'Defines a class', 'Imports packages'], correctAnswer: 1, explanation: 'try-catch blocks handle exceptions to prevent program crashes.' },
      { questionText: 'What is a constructor in Java?', options: ['A method that returns a value', 'A special method called when an object is created', 'A static method', 'A variable type'], correctAnswer: 1, explanation: 'A constructor initializes a new object and has the same name as the class.' },
      { questionText: 'Which access modifier makes a member accessible only within the class?', options: ['public', 'protected', 'private', 'default'], correctAnswer: 2, explanation: 'private restricts access to within the declaring class only.' },
      { questionText: 'What is the JVM?', options: ['Java Virtual Machine', 'Java Variable Method', 'Java Visual Monitor', 'Java Version Manager'], correctAnswer: 0, explanation: 'JVM (Java Virtual Machine) executes Java bytecode on any platform.' },
    ],
  },
  // General Knowledge
  {
    title: 'World Facts',
    description: 'Test your knowledge about the world',
    categorySlug: 'general-knowledge',
    difficulty: 'easy',
    duration: 8,
    questions: [
      { questionText: 'What is the capital of Japan?', options: ['Beijing', 'Seoul', 'Tokyo', 'Bangkok'], correctAnswer: 2, explanation: 'Tokyo is the capital city of Japan.' },
      { questionText: 'Which planet is known as the Red Planet?', options: ['Venus', 'Mars', 'Jupiter', 'Saturn'], correctAnswer: 1, explanation: 'Mars is called the Red Planet due to iron oxide on its surface.' },
      { questionText: 'Who painted the Mona Lisa?', options: ['Michelangelo', 'Leonardo da Vinci', 'Raphael', 'Donatello'], correctAnswer: 1, explanation: 'Leonardo da Vinci painted the Mona Lisa in the early 16th century.' },
      { questionText: 'What is the largest ocean on Earth?', options: ['Atlantic Ocean', 'Indian Ocean', 'Pacific Ocean', 'Arctic Ocean'], correctAnswer: 2, explanation: 'The Pacific Ocean is the largest and deepest ocean on Earth.' },
      { questionText: 'Which element has the chemical symbol "O"?', options: ['Gold', 'Osmium', 'Oxygen', 'Oganesson'], correctAnswer: 2, explanation: 'O is the chemical symbol for Oxygen.' },
      { questionText: 'How many continents are there?', options: ['5', '6', '7', '8'], correctAnswer: 2, explanation: 'There are 7 continents: Asia, Africa, North America, South America, Antarctica, Europe, Australia.' },
      { questionText: 'What is the speed of light approximately?', options: ['300,000 km/s', '150,000 km/s', '500,000 km/s', '1,000,000 km/s'], correctAnswer: 0, explanation: 'Light travels at approximately 300,000 kilometers per second.' },
      { questionText: 'Which country has the most population?', options: ['India', 'USA', 'China', 'Indonesia'], correctAnswer: 0, explanation: 'India surpassed China as the most populous country.' },
      { questionText: 'What is the currency of the United Kingdom?', options: ['Euro', 'Dollar', 'Pound Sterling', 'Franc'], correctAnswer: 2, explanation: 'The UK uses the Pound Sterling (GBP) as its currency.' },
      { questionText: 'Which is the longest river in the world?', options: ['Amazon', 'Nile', 'Mississippi', 'Yangtze'], correctAnswer: 1, explanation: 'The Nile River, at approximately 6,650 km, is the longest river.' },
    ],
  },
  // Science
  {
    title: 'Science Exploration',
    description: 'Explore key scientific concepts',
    categorySlug: 'science',
    difficulty: 'medium',
    duration: 12,
    questions: [
      { questionText: 'What is the powerhouse of the cell?', options: ['Nucleus', 'Ribosome', 'Mitochondria', 'Golgi apparatus'], correctAnswer: 2, explanation: 'Mitochondria generate most of the cell\'s ATP energy supply.' },
      { questionText: 'What is the chemical formula for water?', options: ['CO2', 'H2O', 'NaCl', 'O2'], correctAnswer: 1, explanation: 'Water is composed of two hydrogen atoms and one oxygen atom: H₂O.' },
      { questionText: 'What force keeps planets in orbit around the Sun?', options: ['Magnetic force', 'Nuclear force', 'Gravity', 'Friction'], correctAnswer: 2, explanation: 'Gravitational force keeps planets in orbit around the Sun.' },
      { questionText: 'What is the atomic number of Carbon?', options: ['4', '6', '8', '12'], correctAnswer: 1, explanation: 'Carbon has an atomic number of 6 (6 protons).' },
      { questionText: 'Which gas do plants absorb from the atmosphere?', options: ['Oxygen', 'Nitrogen', 'Carbon Dioxide', 'Hydrogen'], correctAnswer: 2, explanation: 'Plants absorb CO₂ during photosynthesis.' },
      { questionText: 'What is the SI unit of force?', options: ['Joule', 'Watt', 'Newton', 'Pascal'], correctAnswer: 2, explanation: 'The Newton (N) is the SI unit of force.' },
      { questionText: 'What is DNA short for?', options: ['Deoxyribonucleic Acid', 'Dinitrogen Acid', 'Dynamic Nuclear Assembly', 'Dual Nucleotide Array'], correctAnswer: 0, explanation: 'DNA stands for Deoxyribonucleic Acid.' },
      { questionText: 'What is the boiling point of water at sea level?', options: ['90°C', '100°C', '110°C', '120°C'], correctAnswer: 1, explanation: 'Water boils at 100°C (212°F) at standard atmospheric pressure.' },
      { questionText: 'Which planet has the most moons?', options: ['Jupiter', 'Saturn', 'Uranus', 'Neptune'], correctAnswer: 1, explanation: 'Saturn has the most confirmed moons in our solar system.' },
      { questionText: 'What is photosynthesis?', options: ['Animal respiration', 'Converting light to chemical energy in plants', 'Rock formation', 'Water evaporation'], correctAnswer: 1, explanation: 'Photosynthesis converts light energy into chemical energy (glucose) in plants.' },
    ],
  },
  // Mathematics
  {
    title: 'Math Challenge',
    description: 'Test your mathematical skills',
    categorySlug: 'mathematics',
    difficulty: 'medium',
    duration: 15,
    questions: [
      { questionText: 'What is the value of π (pi) to two decimal places?', options: ['3.12', '3.14', '3.16', '3.18'], correctAnswer: 1, explanation: 'Pi (π) is approximately 3.14159...' },
      { questionText: 'What is the square root of 144?', options: ['10', '11', '12', '14'], correctAnswer: 2, explanation: '√144 = 12 because 12 × 12 = 144.' },
      { questionText: 'What is 15% of 200?', options: ['25', '30', '35', '40'], correctAnswer: 1, explanation: '15% of 200 = 0.15 × 200 = 30.' },
      { questionText: 'What is the next prime number after 7?', options: ['8', '9', '10', '11'], correctAnswer: 3, explanation: '11 is the next prime after 7 (8, 9, 10 are all composite).' },
      { questionText: 'What is the area of a triangle with base 10 and height 6?', options: ['60', '30', '16', '20'], correctAnswer: 1, explanation: 'Area = ½ × base × height = ½ × 10 × 6 = 30.' },
      { questionText: 'What is the sum of angles in a triangle?', options: ['90°', '180°', '270°', '360°'], correctAnswer: 1, explanation: 'The sum of interior angles in any triangle is always 180°.' },
      { questionText: 'What is 2⁵?', options: ['16', '25', '32', '64'], correctAnswer: 2, explanation: '2⁵ = 2×2×2×2×2 = 32.' },
      { questionText: 'What is the LCM of 4 and 6?', options: ['8', '12', '24', '2'], correctAnswer: 1, explanation: 'LCM(4,6) = 12 (the smallest number divisible by both).' },
      { questionText: 'If x + 5 = 12, what is x?', options: ['5', '6', '7', '8'], correctAnswer: 2, explanation: 'x = 12 - 5 = 7.' },
      { questionText: 'What is the derivative of x²?', options: ['x', '2x', 'x²', '2'], correctAnswer: 1, explanation: 'The derivative of x² is 2x (power rule).' },
    ],
  },
  // Computer Fundamentals
  {
    title: 'Computer Basics',
    description: 'Essential computer science knowledge',
    categorySlug: 'computer-fundamentals',
    difficulty: 'easy',
    duration: 10,
    questions: [
      { questionText: 'What does CPU stand for?', options: ['Central Processing Unit', 'Computer Personal Unit', 'Central Program Utility', 'Core Processing Unit'], correctAnswer: 0, explanation: 'CPU stands for Central Processing Unit — the brain of the computer.' },
      { questionText: 'Which is a type of volatile memory?', options: ['Hard Drive', 'SSD', 'RAM', 'ROM'], correctAnswer: 2, explanation: 'RAM (Random Access Memory) is volatile — it loses data when powered off.' },
      { questionText: 'What does HTTP stand for?', options: ['Hyper Text Transfer Protocol', 'High Tech Transfer Program', 'Hyper Terminal Transfer Protocol', 'Home Text Transfer Protocol'], correctAnswer: 0, explanation: 'HTTP stands for Hyper Text Transfer Protocol.' },
      { questionText: 'What is an operating system?', options: ['A web browser', 'Software that manages hardware and software resources', 'A programming language', 'An antivirus program'], correctAnswer: 1, explanation: 'An OS manages hardware resources and provides services for software.' },
      { questionText: 'What is 1 byte equal to?', options: ['4 bits', '8 bits', '16 bits', '32 bits'], correctAnswer: 1, explanation: '1 byte = 8 bits.' },
      { questionText: 'Which of these is an input device?', options: ['Monitor', 'Printer', 'Keyboard', 'Speaker'], correctAnswer: 2, explanation: 'A keyboard is an input device that sends data to the computer.' },
      { questionText: 'What is the binary number system based on?', options: ['Base 8', 'Base 10', 'Base 2', 'Base 16'], correctAnswer: 2, explanation: 'Binary uses base 2 with only digits 0 and 1.' },
      { questionText: 'What does URL stand for?', options: ['Uniform Resource Locator', 'Universal Reference Link', 'Unified Resource Location', 'Universal Resource Locator'], correctAnswer: 0, explanation: 'URL stands for Uniform Resource Locator.' },
      { questionText: 'Which network topology connects all devices to a central hub?', options: ['Ring', 'Bus', 'Star', 'Mesh'], correctAnswer: 2, explanation: 'Star topology connects all devices to a central hub or switch.' },
      { questionText: 'What is the full form of LAN?', options: ['Large Area Network', 'Local Area Network', 'Linear Access Network', 'Linked Area Network'], correctAnswer: 1, explanation: 'LAN stands for Local Area Network.' },
    ],
  },
  // Artificial Intelligence
  {
    title: 'AI Fundamentals',
    description: 'Introduction to Artificial Intelligence concepts',
    categorySlug: 'artificial-intelligence',
    difficulty: 'medium',
    duration: 12,
    questions: [
      { questionText: 'What is Artificial Intelligence?', options: ['A type of hardware', 'Simulation of human intelligence by machines', 'A database system', 'A network protocol'], correctAnswer: 1, explanation: 'AI is the simulation of human intelligence processes by computer systems.' },
      { questionText: 'What is Machine Learning?', options: ['Programming explicit rules', 'A subset of AI where systems learn from data', 'Manual data processing', 'Hardware optimization'], correctAnswer: 1, explanation: 'ML is a subset of AI where algorithms improve through experience/data.' },
      { questionText: 'What is a neural network modeled after?', options: ['Computer circuits', 'The human brain', 'The internet', 'Database tables'], correctAnswer: 1, explanation: 'Neural networks are inspired by the structure of the human brain.' },
      { questionText: 'What is supervised learning?', options: ['Learning without data', 'Learning with labeled training data', 'Learning by exploration', 'Self-modifying code'], correctAnswer: 1, explanation: 'Supervised learning uses labeled data to train models.' },
      { questionText: 'What is Natural Language Processing (NLP)?', options: ['A programming language', 'AI that understands and generates human language', 'A database query language', 'A network protocol'], correctAnswer: 1, explanation: 'NLP enables computers to understand, interpret, and generate human language.' },
      { questionText: 'What is deep learning?', options: ['Learning from deep databases', 'ML using neural networks with many layers', 'A type of search algorithm', 'Deep analysis of data'], correctAnswer: 1, explanation: 'Deep learning uses multi-layered neural networks to learn complex patterns.' },
      { questionText: 'What is reinforcement learning?', options: ['Learning from labeled data', 'Learning through trial, error, and rewards', 'Memorizing data', 'Copying human behavior'], correctAnswer: 1, explanation: 'RL agents learn by interacting with an environment and receiving rewards/penalties.' },
      { questionText: 'What is a chatbot?', options: ['A hardware device', 'An AI program that simulates conversation', 'A database tool', 'A network router'], correctAnswer: 1, explanation: 'A chatbot is an AI application that conducts conversation via text or voice.' },
      { questionText: 'What does GPT stand for?', options: ['General Processing Technology', 'Generative Pre-trained Transformer', 'Global Protocol Transfer', 'Generic Programming Tool'], correctAnswer: 1, explanation: 'GPT stands for Generative Pre-trained Transformer.' },
      { questionText: 'What is computer vision?', options: ['Monitor display technology', 'AI field enabling computers to interpret images', 'A VR headset', 'A camera type'], correctAnswer: 1, explanation: 'Computer vision enables computers to derive information from images and videos.' },
    ],
  },
  // --- Additional Quizzes so every category has Easy, Medium, and Hard ---
  // Programming (Hard)
  {
    title: 'Algorithms & System Design',
    description: 'Dynamic programming, concurrency, and scalable architecture',
    categorySlug: 'programming',
    difficulty: 'hard',
    duration: 15,
    questions: [
      { questionText: 'What is memoization in dynamic programming?', options: ['Deleting unused memory', 'Caching results of expensive function calls', 'Running functions in parallel', 'Sorting an array in place'], correctAnswer: 1, explanation: 'Memoization stores results of subproblems so they are not recomputed.' },
      { questionText: 'Which algorithm finds the shortest path in a weighted graph with non-negative edges?', options: ['DFS', 'BFS', "Dijkstra's Algorithm", "Kruskal's Algorithm"], correctAnswer: 2, explanation: "Dijkstra's algorithm finds shortest paths from a source in graphs with non-negative weights." },
      { questionText: 'What does CAP theorem state about distributed data stores?', options: ['Consistency, Availability, Partition tolerance — pick at most two', 'Cache, API, Persistence are mandatory', 'Concurrency Always Produces deadlock', 'Clients Always Poll servers'], correctAnswer: 0, explanation: 'During a network partition, a distributed store must choose between Consistency and Availability.' },
      { questionText: 'What is the average-case time complexity of QuickSort?', options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'], correctAnswer: 1, explanation: 'QuickSort runs in O(n log n) on average.' },
      { questionText: 'Which problem is NP-complete?', options: ['Binary Search', 'Merge Sort', 'Travelling Salesman Decision Problem', 'Finding maximum in an array'], correctAnswer: 2, explanation: 'The Travelling Salesman Decision Problem is a classic NP-complete problem.' },
      { questionText: 'What is a deadlock?', options: ['A fast loop', 'Two or more threads waiting forever for each other’s locks', 'A memory leak', 'A syntax error'], correctAnswer: 1, explanation: 'Deadlock occurs when threads hold resources and wait circularly for resources held by others.' },
      { questionText: 'Which data structure powers a Trie?', options: ['Prefix tree of characters', 'Circular buffer', 'Adjacency matrix', 'Doubly linked list'], correctAnswer: 0, explanation: 'A Trie is a prefix tree commonly used for fast autocomplete and dictionary lookups.' },
      { questionText: 'What is idempotency in API design?', options: ['Encrypting payloads', 'Making multiple identical requests produce the same state as one', 'Caching responses on CDN', 'Rate limiting clients'], correctAnswer: 1, explanation: 'An idempotent operation yields the same side effects whether called once or multiple times.' },
      { questionText: 'What is consistent hashing primarily used for?', options: ['Password storage', 'Distributing keys across nodes with minimal remapping on resize', 'Sorting logs', 'Compressing images'], correctAnswer: 1, explanation: 'Consistent hashing minimizes key movement when servers are added or removed.' },
      { questionText: 'Which traversal of a Binary Search Tree yields sorted order?', options: ['Pre-order', 'In-order', 'Post-order', 'Level-order'], correctAnswer: 1, explanation: 'In-order traversal (Left, Root, Right) visits BST nodes in ascending order.' },
    ],
  },
  // HTML & CSS (Hard)
  {
    title: 'Modern CSS Architecture & Accessibility',
    description: 'Deep dive into Grid, stacking contexts, and WCAG accessibility',
    categorySlug: 'html-css',
    difficulty: 'hard',
    duration: 14,
    questions: [
      { questionText: 'Which CSS property creates a new stacking context without using z-index?', options: ['opacity: 0.99', 'color: red', 'margin: 10px', 'font-size: 16px'], correctAnswer: 0, explanation: 'An opacity value less than 1 creates a new stacking context.' },
      { questionText: 'What does aria-live="polite" instruct screen readers to do?', options: ['Ignore the element', 'Announce updates when the user is idle', 'Interrupt immediately', 'Hide content visually'], correctAnswer: 1, explanation: 'aria-live="polite" queues announcements until the screen reader finishes its current speech.' },
      { questionText: 'What does minmax(200px, 1fr) do inside CSS Grid?', options: ['Fixes width at 200px', 'Allows track to shrink to 200px and grow to share free space', 'Creates 200 columns', 'Sets height only'], correctAnswer: 1, explanation: 'minmax(200px, 1fr) sets a minimum of 200px and a maximum of 1fr.' },
      { questionText: 'Which pseudo-class matches an element only when keyboard-navigated?', options: [':hover', ':focus-visible', ':active', ':visited'], correctAnswer: 1, explanation: ':focus-visible applies focus styles primarily for keyboard navigation.' },
      { questionText: 'What is the purpose of the :where() CSS pseudo-class?', options: ['Increases specificity to ID level', 'Groups selectors with zero specificity', 'Selects hidden elements', 'Imports stylesheets'], correctAnswer: 1, explanation: ':where() always has 0 specificity, making overrides easy.' },
      { questionText: 'Which HTML attribute links a <label> explicitly to an <input>?', options: ['name', 'for', 'target', 'ref'], correctAnswer: 1, explanation: 'The "for" attribute on <label> matches the "id" of the associated form control.' },
      { questionText: 'What does contain: layout style; enable in CSS?', options: ['Faster browser rendering by isolating subtrees', 'Automatic dark mode', 'Flexbox wrapping', 'Font smoothing'], correctAnswer: 0, explanation: 'CSS containment hints to the browser that an element subtree is independent for layout/style.' },
      { questionText: 'Which unit scales relative to the root html font size?', options: ['em', 'rem', 'vw', 'ch'], correctAnswer: 1, explanation: 'rem stands for root em, relative to the <html> element font-size.' },
      { questionText: 'What is the minimum WCAG AA contrast ratio for normal body text?', options: ['2.5:1', '3.0:1', '4.5:1', '7.0:1'], correctAnswer: 2, explanation: 'WCAG AA requires at least a 4.5:1 contrast ratio for normal text.' },
      { questionText: 'What does <picture> with <source> allow in HTML5?', options: ['Playing audio', 'Art direction and responsive image formats', 'Drawing 3D graphics', 'Embedding PDFs'], correctAnswer: 1, explanation: '<picture> lets browsers pick the best image source based on media queries or format support.' },
    ],
  },
  // JavaScript (Medium)
  {
    title: 'Intermediate JavaScript & DOM',
    description: 'Master array methods, promises, ES6 modules, and DOM APIs',
    categorySlug: 'javascript',
    difficulty: 'medium',
    duration: 12,
    questions: [
      { questionText: 'Which method transforms every element of an array and returns a new array?', options: ['forEach()', 'map()', 'some()', 'every()'], correctAnswer: 1, explanation: 'map() returns a new array containing the results of calling a function on every element.' },
      { questionText: 'What does Promise.all() do if one promise rejects?', options: ['Ignores the error', 'Immediately rejects with that error', 'Waits for all and returns partial values', 'Retries automatically'], correctAnswer: 1, explanation: 'Promise.all() short-circuits and rejects as soon as any input promise rejects.' },
      { questionText: 'What is destructuring in ES6?', options: ['Deleting object keys', 'Unpacking values from arrays or properties from objects', 'Minifying code', 'Clearing the DOM'], correctAnswer: 1, explanation: 'Destructuring lets you unpack values from arrays or objects into distinct variables.' },
      { questionText: 'Which method prevents an event from bubbling up the DOM tree?', options: ['event.preventDefault()', 'event.stopPropagation()', 'event.cancel()', 'event.returnFalse()'], correctAnswer: 1, explanation: 'stopPropagation() stops the event from bubbling to parent elements.' },
      { questionText: 'What does Array.prototype.reduce() return?', options: ['Always an array', 'A single accumulated value', 'A boolean', 'Undefined'], correctAnswer: 1, explanation: 'reduce() executes a reducer function on each element, resulting in a single output value.' },
      { questionText: 'What is the difference between localStorage and sessionStorage?', options: ['localStorage persists across browser restarts; sessionStorage clears when tab closes', 'sessionStorage is larger', 'localStorage only stores numbers', 'No difference'], correctAnswer: 0, explanation: 'sessionStorage is scoped to the page session/tab, while localStorage persists.' },
      { questionText: 'What does the optional chaining operator (?.) do?', options: ['Throws an error on null', 'Safely accesses nested properties without throwing if null/undefined', 'Creates a ternary expression', 'Converts types'], correctAnswer: 1, explanation: '?. short-circuits and returns undefined if a reference is nullish.' },
      { questionText: 'Which statement exports a single default value from an ES module?', options: ['module.exports =', 'export default', 'export const', 'require()'], correctAnswer: 1, explanation: 'export default exports the primary value of an ES module.' },
      { questionText: 'What does fetch() return?', options: ['A JSON string directly', 'A Promise that resolves to a Response object', 'An XMLHttpRequest', 'A boolean'], correctAnswer: 1, explanation: 'fetch() returns a Promise resolving to the HTTP Response.' },
      { questionText: 'What is debouncing used for?', options: ['Running a function on every pixel scroll', 'Delaying execution until after a pause in rapid events', 'Encrypting cookies', 'Cloning objects'], correctAnswer: 1, explanation: 'Debouncing limits how often a function runs during rapid input like typing.' },
    ],
  },
  // Python (Medium & Hard)
  {
    title: 'Intermediate Python & OOP',
    description: 'List comprehensions, classes, exceptions, and file handling',
    categorySlug: 'python',
    difficulty: 'medium',
    duration: 12,
    questions: [
      { questionText: 'What is a list comprehension in Python?', options: ['A concise way to create lists from iterables', 'A sorting function', 'A database query', 'A type of loop error'], correctAnswer: 0, explanation: 'List comprehensions provide a compact syntax like [x*2 for x in nums].' },
      { questionText: 'What is __init__ in a Python class?', options: ['A destructor', 'The initializer method called when creating an instance', 'A static variable', 'A module import'], correctAnswer: 1, explanation: '__init__ initializes attributes of a newly created object.' },
      { questionText: 'What is the difference between a list and a tuple?', options: ['Lists are immutable, tuples are mutable', 'Lists are mutable, tuples are immutable', 'Tuples cannot hold strings', 'Lists cannot be indexed'], correctAnswer: 1, explanation: 'Lists can be modified after creation; tuples are immutable.' },
      { questionText: 'What does the "with" statement do when opening files?', options: ['Loops over lines', 'Automatically closes the file when the block exits', 'Deletes the file', 'Compresses the file'], correctAnswer: 1, explanation: 'with uses a context manager to ensure resources like files are closed cleanly.' },
      { questionText: 'What does *args allow in a Python function?', options: ['Keyword arguments only', 'A variable number of positional arguments', 'Type enforcement', 'Pointer arithmetic'], correctAnswer: 1, explanation: '*args collects extra positional arguments into a tuple.' },
      { questionText: 'Which data structure stores unique unordered elements?', options: ['list', 'tuple', 'set', 'dict'], correctAnswer: 2, explanation: 'A set stores unique elements without duplicates.' },
      { questionText: 'What does enumerate() return?', options: ['Only values', 'Index-value pairs as an iterator', 'Sorted items', 'Sum of elements'], correctAnswer: 1, explanation: 'enumerate() yields (index, value) pairs while iterating.' },
      { questionText: 'What is a lambda function?', options: ['A multi-line class method', 'A small anonymous single-expression function', 'An async coroutine', 'A package manager'], correctAnswer: 1, explanation: 'lambda creates small anonymous functions inline.' },
      { questionText: 'Which block runs whether an exception occurs or not?', options: ['except', 'else', 'finally', 'catch'], correctAnswer: 2, explanation: 'The finally block always executes after try/except.' },
      { questionText: 'What does pip stand for in Python?', options: ['Python Install Program', 'Pip Installs Packages', 'Package Index Protocol', 'Python Internal Parser'], correctAnswer: 1, explanation: 'pip is Python’s standard package installer.' },
    ],
  },
  {
    title: 'Advanced Python & Concurrency',
    description: 'Decorators, generators, GIL, metaclasses, and asyncio',
    categorySlug: 'python',
    difficulty: 'hard',
    duration: 15,
    questions: [
      { questionText: 'What is the Global Interpreter Lock (GIL) in CPython?', options: ['A security firewall', 'A mutex that allows only one thread to execute Python bytecode at a time', 'A database lock', 'A garbage collector'], correctAnswer: 1, explanation: 'The GIL serializes Python bytecode execution in CPython threads.' },
      { questionText: 'What does a Python decorator do?', options: ['Styles terminal output', 'Wraps a function or class to extend its behavior', 'Compiles C extensions', 'Allocates RAM'], correctAnswer: 1, explanation: 'Decorators take a callable and return a modified or wrapped callable.' },
      { questionText: 'Why are generators memory-efficient?', options: ['They store values on disk', 'They yield items lazily one at a time', 'They compress integers', 'They use C arrays'], correctAnswer: 1, explanation: 'Generators compute and yield values on demand instead of storing the whole sequence in memory.' },
      { questionText: 'Which module is best for CPU-bound parallelism in Python?', options: ['threading', 'multiprocessing', 'asyncio', 'json'], correctAnswer: 1, explanation: 'multiprocessing spawns separate processes, bypassing the GIL for CPU-bound work.' },
      { questionText: 'What does __slots__ do in a Python class?', options: ['Creates UI slots', 'Restricts instance attributes and reduces memory overhead', 'Enables multiple inheritance', 'Serializes to JSON'], correctAnswer: 1, explanation: '__slots__ avoids creating a per-instance __dict__, saving memory.' },
      { questionText: 'What is a metaclass in Python?', options: ['An abstract base class', 'A class whose instances are classes', 'A module wrapper', 'A dataclass field'], correctAnswer: 1, explanation: 'A metaclass defines how classes themselves are constructed (default is type).' },
      { questionText: 'Which keyword pauses an async coroutine until an awaitable completes?', options: ['yield', 'await', 'defer', 'sleep'], correctAnswer: 1, explanation: 'await suspends coroutine execution until the awaited task resolves.' },
      { questionText: 'What does functools.lru_cache provide?', options: ['Thread pooling', 'Memoization with Least Recently Used eviction', 'Disk caching', 'HTTP caching'], correctAnswer: 1, explanation: 'lru_cache caches function return values to speed up repeated calls.' },
      { questionText: 'What is the difference between deepcopy() and copy()?', options: ['deepcopy copies nested objects recursively; copy is shallow', 'copy is slower', 'deepcopy only works on strings', 'No difference'], correctAnswer: 0, explanation: 'Shallow copy copies references to nested objects; deepcopy duplicates everything recursively.' },
      { questionText: 'Which dunder method enables an object to be used in a "with" statement?', options: ['__iter__ and __next__', '__enter__ and __exit__', '__call__ and __del__', '__get__ and __set__'], correctAnswer: 1, explanation: 'Context managers implement __enter__ and __exit__.' },
    ],
  },
  // Java (Easy & Hard)
  {
    title: 'Java Basics for Beginners',
    description: 'Variables, loops, arrays, and introductory OOP in Java',
    categorySlug: 'java',
    difficulty: 'easy',
    duration: 10,
    questions: [
      { questionText: 'Which data type stores whole numbers in Java?', options: ['float', 'int', 'boolean', 'char'], correctAnswer: 1, explanation: 'int is used to store integer values in Java.' },
      { questionText: 'How do you print a line in Java?', options: ['print("Hi")', 'System.out.println("Hi");', 'console.log("Hi");', 'echo "Hi";'], correctAnswer: 1, explanation: 'System.out.println() prints text followed by a new line.' },
      { questionText: 'Which keyword creates a new object in Java?', options: ['create', 'make', 'new', 'init'], correctAnswer: 2, explanation: 'The "new" keyword instantiates a class.' },
      { questionText: 'What is the size of a boolean in logical terms?', options: ['true or false', '0 to 255', '32-bit float', '16-bit char'], correctAnswer: 0, explanation: 'A boolean holds either true or false.' },
      { questionText: 'Which symbol ends most Java statements?', options: [':', '.', ';', ','], correctAnswer: 2, explanation: 'Semicolons (;) terminate statements in Java.' },
      { questionText: 'Which keyword is used for inheritance in Java?', options: ['implements', 'inherits', 'extends', 'super'], correctAnswer: 2, explanation: 'A class uses "extends" to inherit from a superclass.' },
      { questionText: 'What is the index of the first element in a Java array?', options: ['1', '0', '-1', 'Depends on type'], correctAnswer: 1, explanation: 'Java arrays are zero-indexed.' },
      { questionText: 'Which loop always runs at least once?', options: ['for', 'while', 'do-while', 'enhanced for'], correctAnswer: 2, explanation: 'do-while checks the condition after executing the loop body.' },
      { questionText: 'What is String in Java?', options: ['A primitive type', 'A class representing an immutable sequence of characters', 'A numeric array', 'An operator'], correctAnswer: 1, explanation: 'String is a class in java.lang whose objects are immutable.' },
      { questionText: 'Which file extension is used for compiled Java bytecode?', options: ['.java', '.class', '.jar', '.exe'], correctAnswer: 1, explanation: 'javac compiles .java source files into .class bytecode files.' },
    ],
  },
  {
    title: 'Advanced Java & Multithreading',
    description: 'Streams, concurrency, JVM memory model, and generics',
    categorySlug: 'java',
    difficulty: 'hard',
    duration: 15,
    questions: [
      { questionText: 'What does the "volatile" keyword guarantee in Java?', options: ['Atomicity of compound operations', 'Visibility of variable changes across threads', 'Thread-safe collections', 'Garbage collection'], correctAnswer: 1, explanation: 'volatile ensures reads and writes go directly to main memory, providing visibility.' },
      { questionText: 'Which functional interface accepts one argument and returns a boolean?', options: ['Function<T,R>', 'Consumer<T>', 'Predicate<T>', 'Supplier<T>'], correctAnswer: 2, explanation: 'Predicate<T> has test(T t) returning boolean.' },
      { questionText: 'What is type erasure in Java generics?', options: ['Removing unused variables', 'Replacing generic type parameters with bounds/Object at compile time', 'Deleting null references', 'Clearing the heap'], correctAnswer: 1, explanation: 'Java generics exist at compile time and are erased to raw types/bounds in bytecode.' },
      { questionText: 'Which class avoids synchronization overhead for concurrent counters?', options: ['Integer', 'AtomicInteger', 'Vector', 'Hashtable'], correctAnswer: 1, explanation: 'AtomicInteger uses lock-free CAS operations for thread-safe updates.' },
      { questionText: 'What is the difference between HashMap and ConcurrentHashMap?', options: ['ConcurrentHashMap allows thread-safe concurrent access without locking the entire map', 'HashMap is thread-safe', 'ConcurrentHashMap allows null keys', 'No difference'], correctAnswer: 0, explanation: 'ConcurrentHashMap uses fine-grained locking/CAS for safe concurrency.' },
      { questionText: 'Which Java 8+ feature enables lazy functional pipelines on collections?', options: ['Annotations', 'Stream API', 'Serialization', 'Reflection'], correctAnswer: 1, explanation: 'The Stream API supports filter, map, reduce, and lazy evaluation.' },
      { questionText: 'Where are Java objects allocated in JVM memory?', options: ['Program Counter', 'Heap', 'Native Stack only', 'CPU Registers only'], correctAnswer: 1, explanation: 'Objects are allocated on the JVM Heap and reclaimed by Garbage Collection.' },
      { questionText: 'What does CompletableFuture allow?', options: ['Synchronous file I/O', 'Composable asynchronous programming', 'Manual memory freeing', 'Bytecode editing'], correctAnswer: 1, explanation: 'CompletableFuture supports non-blocking chaining with thenApply, thenCompose, etc.' },
      { questionText: 'What is a Java record (introduced in Java 16)?', options: ['A database driver', 'A concise immutable data carrier class', 'An audio API', 'A logging framework'], correctAnswer: 1, explanation: 'Records automatically generate constructor, getters, equals, hashCode, and toString.' },
      { questionText: 'Which Garbage Collector was designed for very low pause times on large heaps?', options: ['Serial GC', 'ZGC', 'PermGen', 'ReferenceCounting'], correctAnswer: 1, explanation: 'ZGC (Z Garbage Collector) performs concurrent work to keep pause times sub-millisecond.' },
    ],
  },
  // General Knowledge (Medium & Hard)
  {
    title: 'History, Culture & Capitals',
    description: 'Explore world history, landmarks, and geography',
    categorySlug: 'general-knowledge',
    difficulty: 'medium',
    duration: 10,
    questions: [
      { questionText: 'What is the capital city of Australia?', options: ['Sydney', 'Melbourne', 'Canberra', 'Perth'], correctAnswer: 2, explanation: 'Canberra is the capital of Australia.' },
      { questionText: 'In which year did humans first land on the Moon?', options: ['1965', '1969', '1972', '1975'], correctAnswer: 1, explanation: 'Apollo 11 landed on the Moon on July 20, 1969.' },
      { questionText: 'Which ancient civilization built Machu Picchu?', options: ['Maya', 'Aztec', 'Inca', 'Roman'], correctAnswer: 2, explanation: 'Machu Picchu was built by the Inca Empire in the 15th century.' },
      { questionText: 'Which country is known as the Land of the Rising Sun?', options: ['China', 'South Korea', 'Japan', 'Thailand'], correctAnswer: 2, explanation: 'Japan is traditionally called the Land of the Rising Sun.' },
      { questionText: 'Who wrote the play "Hamlet"?', options: ['Charles Dickens', 'William Shakespeare', 'Leo Tolstoy', 'Mark Twain'], correctAnswer: 1, explanation: 'William Shakespeare wrote Hamlet around 1600.' },
      { questionText: 'Which strait separates Europe from Africa at its narrowest point?', options: ['Bering Strait', 'Strait of Gibraltar', 'Strait of Hormuz', 'Strait of Malacca'], correctAnswer: 1, explanation: 'The Strait of Gibraltar separates Spain and Morocco.' },
      { questionText: 'What is the smallest independent country in the world by area?', options: ['Monaco', 'San Marino', 'Vatican City', 'Liechtenstein'], correctAnswer: 2, explanation: 'Vatican City covers about 0.49 square kilometers.' },
      { questionText: 'Which musical instrument has 88 keys?', options: ['Harpsichord', 'Accordion', 'Standard Piano', 'Organ'], correctAnswer: 2, explanation: 'A standard modern piano has 88 keys (52 white, 36 black).' },
      { questionText: 'Which desert is the largest hot desert in the world?', options: ['Gobi', 'Kalahari', 'Sahara', 'Arabian'], correctAnswer: 2, explanation: 'The Sahara is the largest hot desert, spanning North Africa.' },
      { questionText: 'Who was the first woman to win a Nobel Prize?', options: ['Rosalind Franklin', 'Marie Curie', 'Ada Lovelace', 'Jane Addams'], correctAnswer: 1, explanation: 'Marie Curie won the Nobel Prize in Physics in 1903.' },
    ],
  },
  {
    title: 'Global Affairs & World Records',
    description: 'Challenging trivia on treaties, economics, and history',
    categorySlug: 'general-knowledge',
    difficulty: 'hard',
    duration: 12,
    questions: [
      { questionText: 'Which treaty ended World War I between Germany and the Allied Powers?', options: ['Treaty of Paris', 'Treaty of Versailles', 'Treaty of Utrecht', 'Treaty of Vienna'], correctAnswer: 1, explanation: 'The Treaty of Versailles was signed in June 1919.' },
      { questionText: 'Where is the headquarters of the International Court of Justice located?', options: ['Geneva', 'Brussels', 'The Hague', 'Vienna'], correctAnswer: 2, explanation: 'The ICJ sits at the Peace Palace in The Hague, Netherlands.' },
      { questionText: 'Which country has the longest coastline in the world?', options: ['Russia', 'Indonesia', 'Canada', 'Australia'], correctAnswer: 2, explanation: 'Canada has the longest coastline at over 202,000 km.' },
      { questionText: 'Who is credited with inventing the World Wide Web in 1989?', options: ['Vint Cerf', 'Tim Berners-Lee', 'Alan Turing', 'Linus Torvalds'], correctAnswer: 1, explanation: 'Tim Berners-Lee invented the World Wide Web at CERN.' },
      { questionText: 'Which currency is the oldest still in continuous use?', options: ['US Dollar', 'Swiss Franc', 'British Pound Sterling', 'Japanese Yen'], correctAnswer: 2, explanation: 'The British Pound Sterling dates back over 1,200 years.' },
      { questionText: 'Which mountain range separates Europe and Asia?', options: ['Alps', 'Andes', 'Ural Mountains', 'Caucasus only'], correctAnswer: 2, explanation: 'The Ural Mountains form a primary physiographic boundary between Europe and Asia.' },
      { questionText: 'In which city was the United Nations Charter signed in 1945?', options: ['New York', 'San Francisco', 'London', 'Geneva'], correctAnswer: 1, explanation: 'The UN Charter was signed in San Francisco on June 26, 1945.' },
      { questionText: 'Which element has the highest melting point of all pure metals?', options: ['Iron', 'Titanium', 'Tungsten', 'Platinum'], correctAnswer: 2, explanation: 'Tungsten melts at 3,422°C, the highest of any pure metal.' },
      { questionText: 'Which ancient library was one of the largest in the classical world?', options: ['Library of Ashurbanipal', 'Library of Alexandria', 'Library of Pergamum', 'Bodleian Library'], correctAnswer: 1, explanation: 'The Royal Library of Alexandria in Egypt was renowned across the ancient world.' },
      { questionText: 'Which ocean trench is the deepest point on Earth?', options: ['Tonga Trench', 'Java Trench', 'Mariana Trench', 'Puerto Rico Trench'], correctAnswer: 2, explanation: 'Challenger Deep in the Mariana Trench reaches nearly 11,000 meters.' },
    ],
  },
  // Science (Easy & Hard)
  {
    title: 'Everyday Science Basics',
    description: 'Fun foundational questions on nature, space, and matter',
    categorySlug: 'science',
    difficulty: 'easy',
    duration: 8,
    questions: [
      { questionText: 'Which star is closest to Earth?', options: ['Sirius', 'Alpha Centauri', 'The Sun', 'Polaris'], correctAnswer: 2, explanation: 'The Sun is the closest star to Earth.' },
      { questionText: 'What are the three common states of matter?', options: ['Hot, Cold, Warm', 'Solid, Liquid, Gas', 'Rock, Water, Wind', 'Atom, Cell, Organ'], correctAnswer: 1, explanation: 'Solid, liquid, and gas are the three classical states of matter.' },
      { questionText: 'Which organ pumps blood throughout the human body?', options: ['Lungs', 'Liver', 'Heart', 'Kidney'], correctAnswer: 2, explanation: 'The heart circulates blood through the cardiovascular system.' },
      { questionText: 'What gas do humans need to breathe to survive?', options: ['Nitrogen', 'Oxygen', 'Carbon Monoxide', 'Helium'], correctAnswer: 1, explanation: 'Humans require oxygen for cellular respiration.' },
      { questionText: 'How long does it take Earth to orbit the Sun once?', options: ['24 hours', '30 days', 'About 365.25 days', '7 days'], correctAnswer: 2, explanation: 'One Earth orbit takes approximately 365.25 days (1 year).' },
      { questionText: 'What instrument is used to view tiny cells?', options: ['Telescope', 'Microscope', 'Barometer', 'Thermometer'], correctAnswer: 1, explanation: 'A microscope magnifies microscopic objects like cells.' },
      { questionText: 'Which vitamin is primarily produced when skin is exposed to sunlight?', options: ['Vitamin C', 'Vitamin D', 'Vitamin B12', 'Vitamin K'], correctAnswer: 1, explanation: 'Sunlight triggers Vitamin D synthesis in the skin.' },
      { questionText: 'What is the freezing point of pure water at sea level?', options: ['0°C', '10°C', '32°C', '100°C'], correctAnswer: 0, explanation: 'Pure water freezes at 0°C (32°F).' },
      { questionText: 'Which metal is liquid at room temperature?', options: ['Aluminum', 'Mercury', 'Copper', 'Zinc'], correctAnswer: 1, explanation: 'Mercury is a metal that remains liquid at room temperature.' },
      { questionText: 'What sense organ detects sound waves?', options: ['Eye', 'Nose', 'Ear', 'Skin'], correctAnswer: 2, explanation: 'The ear converts sound vibrations into nerve signals.' },
    ],
  },
  {
    title: 'Advanced Physics & Molecular Biology',
    description: 'Quantum mechanics, thermodynamics, and genetics',
    categorySlug: 'science',
    difficulty: 'hard',
    duration: 15,
    questions: [
      { questionText: 'What does the Second Law of Thermodynamics state about an isolated system?', options: ['Energy is destroyed over time', 'Total entropy never decreases', 'Temperature always reaches zero', 'Mass equals velocity'], correctAnswer: 1, explanation: 'Entropy in an isolated system tends to increase or stay constant.' },
      { questionText: 'Which enzyme synthesizes mRNA from a DNA template?', options: ['DNA Ligase', 'RNA Polymerase', 'Helicase', 'Amylase'], correctAnswer: 1, explanation: 'RNA Polymerase transcribes DNA into RNA.' },
      { questionText: 'What particle mediates the electromagnetic force?', options: ['Gluon', 'Photon', 'W Boson', 'Graviton'], correctAnswer: 1, explanation: 'Photons are the force-carrying gauge bosons for electromagnetism.' },
      { questionText: 'What is the Heisenberg Uncertainty Principle about?', options: ['Heat flow', 'Fundamental limit to knowing position and momentum simultaneously', 'Radioactive half-life', 'Wave refraction'], correctAnswer: 1, explanation: 'The more precisely position is known, the less precisely momentum can be determined.' },
      { questionText: 'In CRISPR-Cas9, what is Cas9?', options: ['A sugar molecule', 'An RNA-guided endonuclease enzyme that cuts DNA', 'A lipid bilayer', 'A ribosome subunit'], correctAnswer: 1, explanation: 'Cas9 acts as molecular scissors guided by RNA to a target DNA sequence.' },
      { questionText: 'What is the half-life of a radioactive isotope?', options: ['Time for all atoms to decay', 'Time for half of the nuclei in a sample to decay', 'Half of its atomic mass', 'Time to double in mass'], correctAnswer: 1, explanation: 'Half-life is the time required for 50% of radioactive nuclei to decay.' },
      { questionText: 'Which law relates voltage, current, and resistance?', options: ["Faraday's Law", "Ohm's Law", "Kepler's Law", "Boyle's Law"], correctAnswer: 1, explanation: "Ohm's Law states V = I × R." },
      { questionText: 'What type of bond holds the two strands of a DNA double helix together?', options: ['Ionic bonds', 'Hydrogen bonds between base pairs', 'Metallic bonds', 'Disulfide bridges'], correctAnswer: 1, explanation: 'Complementary nitrogenous bases pair via hydrogen bonds.' },
      { questionText: 'What phenomenon proves light has wave-like properties?', options: ['Interference and diffraction', 'Mass attraction', 'Conduction', 'Thermal expansion'], correctAnswer: 0, explanation: 'Double-slit interference and diffraction demonstrate wave behavior.' },
      { questionText: 'Which organelle modifies, sorts, and packages proteins for secretion?', options: ['Lysosome', 'Golgi apparatus', 'Peroxisome', 'Centrosome'], correctAnswer: 1, explanation: 'The Golgi apparatus processes and packages proteins from the ER.' },
    ],
  },
  // Mathematics (Easy & Hard)
  {
    title: 'Arithmetic & Basic Algebra',
    description: 'Build speed and confidence with foundational math',
    categorySlug: 'mathematics',
    difficulty: 'easy',
    duration: 10,
    questions: [
      { questionText: 'What is 12 × 8?', options: ['84', '92', '96', '104'], correctAnswer: 2, explanation: '12 × 8 = 96.' },
      { questionText: 'What is 144 ÷ 12?', options: ['10', '11', '12', '14'], correctAnswer: 2, explanation: '144 divided by 12 is 12.' },
      { questionText: 'What is 3/4 expressed as a percentage?', options: ['50%', '65%', '75%', '80%'], correctAnswer: 2, explanation: '3/4 = 0.75 = 75%.' },
      { questionText: 'If a rectangle has length 8 and width 5, what is its perimeter?', options: ['13', '26', '40', '20'], correctAnswer: 1, explanation: 'Perimeter = 2 × (8 + 5) = 26.' },
      { questionText: 'What is 7²?', options: ['14', '42', '49', '56'], correctAnswer: 2, explanation: '7 × 7 = 49.' },
      { questionText: 'Solve for x: 2x = 18', options: ['6', '8', '9', '16'], correctAnswer: 2, explanation: 'x = 18 / 2 = 9.' },
      { questionText: 'Which number is an even prime number?', options: ['1', '2', '4', '6'], correctAnswer: 1, explanation: '2 is the only even prime number.' },
      { questionText: 'What is 0.5 + 0.25?', options: ['0.30', '0.75', '0.85', '1.00'], correctAnswer: 1, explanation: '0.5 + 0.25 = 0.75.' },
      { questionText: 'How many degrees are in a right angle?', options: ['45°', '90°', '180°', '360°'], correctAnswer: 1, explanation: 'A right angle measures 90 degrees.' },
      { questionText: 'What is the greatest common divisor (GCD) of 12 and 18?', options: ['2', '3', '6', '9'], correctAnswer: 2, explanation: '6 is the largest number dividing both 12 and 18.' },
    ],
  },
  {
    title: 'Calculus, Linear Algebra & Probability',
    description: 'Derivatives, integrals, matrices, and Bayes theorem',
    categorySlug: 'mathematics',
    difficulty: 'hard',
    duration: 18,
    questions: [
      { questionText: 'What is the derivative of sin(x)?', options: ['-sin(x)', 'cos(x)', '-cos(x)', 'tan(x)'], correctAnswer: 1, explanation: 'd/dx[sin(x)] = cos(x).' },
      { questionText: 'What is ∫ 3x² dx?', options: ['6x + C', 'x³ + C', '3x³ + C', 'x² + C'], correctAnswer: 1, explanation: 'The antiderivative of 3x² is x³ + C.' },
      { questionText: 'A square matrix A is invertible if and only if its determinant is:', options: ['Equal to 0', 'Non-zero', 'Negative', 'Equal to 1'], correctAnswer: 1, explanation: 'A matrix is non-singular (invertible) iff det(A) ≠ 0.' },
      { questionText: 'What is lim(x→0) [sin(x)/x]?', options: ['0', '1', '∞', 'Undefined'], correctAnswer: 1, explanation: 'The fundamental trigonometric limit sin(x)/x as x → 0 equals 1.' },
      { questionText: 'If two fair dice are rolled, what is the probability of getting a sum of 7?', options: ['1/12', '1/6', '1/9', '5/36'], correctAnswer: 1, explanation: 'There are 6 favorable outcomes out of 36: 6/36 = 1/6.' },
      { questionText: 'What are eigenvalues of an identity matrix Iₙ?', options: ['All 0', 'All 1', '1 through n', 'Complex conjugates'], correctAnswer: 1, explanation: 'Since Ix = 1x for any vector x, every eigenvalue is 1.' },
      { questionText: 'What is the derivative of e^(2x)?', options: ['e^(2x)', '2e^(2x)', '2xe^(2x)', 'e^x'], correctAnswer: 1, explanation: 'By the chain rule, d/dx[e^(2x)] = 2e^(2x).' },
      { questionText: 'In statistics, what is the variance of a constant random variable?', options: ['1', '0', 'Equal to the constant', 'Undefined'], correctAnswer: 1, explanation: 'A constant has zero spread, so its variance is 0.' },
      { questionText: 'Which theorem connects differentiation and integration?', options: ["Pythagorean Theorem", "Fundamental Theorem of Calculus", "Bayes' Theorem", "Central Limit Theorem"], correctAnswer: 1, explanation: 'The Fundamental Theorem of Calculus links derivatives and definite integrals.' },
      { questionText: 'What is the dot product of two orthogonal vectors?', options: ['1', '-1', '0', 'Undefined'], correctAnswer: 2, explanation: 'Orthogonal (perpendicular) vectors have a dot product of 0.' },
    ],
  },
  // Computer Fundamentals (Medium & Hard)
  {
    title: 'Operating Systems & Networking',
    description: 'Processes, TCP/IP, DNS, and memory management',
    categorySlug: 'computer-fundamentals',
    difficulty: 'medium',
    duration: 12,
    questions: [
      { questionText: 'Which protocol resolves domain names like google.com to IP addresses?', options: ['DHCP', 'DNS', 'FTP', 'SMTP'], correctAnswer: 1, explanation: 'DNS (Domain Name System) translates domain names into IP addresses.' },
      { questionText: 'What is the difference between a process and a thread?', options: ['Processes share the same memory by default; threads do not', 'Threads share the same process address space; processes have separate memory', 'Threads cannot run concurrently', 'No difference'], correctAnswer: 1, explanation: 'Threads within the same process share memory, making context switches lighter.' },
      { questionText: 'Which port does HTTPS use by default?', options: ['21', '80', '443', '22'], correctAnswer: 2, explanation: 'HTTPS uses TCP port 443 by default.' },
      { questionText: 'What is virtual memory?', options: ['Cloud storage', 'Using disk space to extend apparent RAM via paging', 'GPU memory', 'ROM cache'], correctAnswer: 1, explanation: 'Virtual memory maps virtual addresses to physical RAM and swap/page space.' },
      { questionText: 'Which protocol provides reliable, ordered delivery of packets?', options: ['UDP', 'TCP', 'ICMP', 'ARP'], correctAnswer: 1, explanation: 'TCP guarantees ordered, reliable delivery with acknowledgments.' },
      { questionText: 'What is the role of a router?', options: ['Amplifying audio', 'Forwarding packets between different networks', 'Compiling code', 'Rendering web pages'], correctAnswer: 1, explanation: 'Routers direct IP packets across networks.' },
      { questionText: 'What is a MAC address?', options: ['An Apple computer serial', 'A unique hardware identifier on a network interface card', 'An IPv6 subnet', 'A firewall rule'], correctAnswer: 1, explanation: 'A Media Access Control (MAC) address uniquely identifies a network adapter.' },
      { questionText: 'Which scheduling algorithm gives each process a fixed time slice in turns?', options: ['First-Come First-Served', 'Round Robin', 'Shortest Job First', 'LIFO'], correctAnswer: 1, explanation: 'Round Robin assigns a fixed time quantum to each process cyclically.' },
      { questionText: 'What does SSD stand for?', options: ['Super Speed Disk', 'Solid State Drive', 'System Storage Device', 'Serial Storage Disk'], correctAnswer: 1, explanation: 'SSD stands for Solid State Drive.' },
      { questionText: 'What does SSH provide?', options: ['Unencrypted web browsing', 'Encrypted remote shell access', 'Email delivery', 'DNS caching'], correctAnswer: 1, explanation: 'SSH (Secure Shell) provides encrypted remote login and command execution.' },
    ],
  },
  {
    title: 'Computer Architecture & Cybersecurity',
    description: 'CPU pipelining, cache hierarchy, TLS, and cryptography',
    categorySlug: 'computer-fundamentals',
    difficulty: 'hard',
    duration: 15,
    questions: [
      { questionText: 'Which CPU cache level is fastest and smallest?', options: ['L1 Cache', 'L2 Cache', 'L3 Cache', 'Main RAM'], correctAnswer: 0, explanation: 'L1 cache sits closest to the CPU core and has the lowest latency.' },
      { questionText: 'What is pipelining in a CPU?', options: ['Connecting multiple monitors', 'Overlapping fetch, decode, and execute stages of multiple instructions', 'Compressing RAM', 'Network tunneling'], correctAnswer: 1, explanation: 'Instruction pipelining improves throughput by executing stages in parallel.' },
      { questionText: 'What is asymmetric (public-key) cryptography?', options: ['Using the same key to encrypt and decrypt', 'Using a public key to encrypt/verify and a private key to decrypt/sign', 'Hashing without keys', 'Plaintext encoding'], correctAnswer: 1, explanation: 'Asymmetric encryption uses mathematically linked public and private key pairs.' },
      { questionText: 'What does SQL Injection exploit?', options: ['Weak CSS rules', 'Unsanitized user input concatenated into database queries', 'Slow CPU clocks', 'Expired SSL certificates'], correctAnswer: 1, explanation: 'SQL injection occurs when untrusted input alters SQL query structure.' },
      { questionText: 'What is a page fault in virtual memory?', options: ['A crashed browser tab', 'An interrupt when a program accesses a memory page not currently in RAM', 'A broken hard drive sector', 'A syntax error'], correctAnswer: 1, explanation: 'The OS handles a page fault by loading the needed page from disk into RAM.' },
      { questionText: 'What does the TLS handshake primarily establish?', options: ['HTML layout', 'Server identity and shared symmetric session keys', 'Database indexes', 'CPU clock speed'], correctAnswer: 1, explanation: 'TLS authenticates endpoints and negotiates encrypted session keys.' },
      { questionText: 'What is the purpose of a salt when hashing passwords?', options: ['Making passwords shorter', 'Defeating precomputed rainbow tables and identical-hash detection', 'Compressing databases', 'Speeding up login'], correctAnswer: 1, explanation: 'A unique random salt ensures identical passwords produce completely different hashes.' },
      { questionText: 'What is endianness?', options: ['Network bandwidth', 'The byte order (Big vs Little) used to store multi-byte data', 'CPU temperature limit', 'Disk partition format'], correctAnswer: 1, explanation: 'Endianness defines whether the most or least significant byte is stored first.' },
      { questionText: 'What is Cross-Site Scripting (XSS)?', options: ['Injecting malicious scripts into trusted web pages viewed by other users', 'Stealing Wi-Fi signals', 'Flooding a server with ping packets', 'Copying CSS files'], correctAnswer: 0, explanation: 'XSS lets attackers execute arbitrary JavaScript in a victim’s browser.' },
      { questionText: 'What does RAID 1 provide?', options: ['Striping only', 'Disk mirroring for redundancy', 'CPU overclocking', 'Network load balancing'], correctAnswer: 1, explanation: 'RAID 1 mirrors data identically across two or more drives.' },
    ],
  },
  // Artificial Intelligence (Easy & Hard)
  {
    title: 'Introduction to AI & Smart Tech',
    description: 'Beginner-friendly guide to everyday AI and core terms',
    categorySlug: 'artificial-intelligence',
    difficulty: 'easy',
    duration: 8,
    questions: [
      { questionText: 'Which of these is a common everyday example of AI?', options: ['A mechanical pencil', 'Voice assistants like Siri or Alexa', 'A wooden ruler', 'A light switch'], correctAnswer: 1, explanation: 'Voice assistants use speech recognition and NLP powered by AI.' },
      { questionText: 'What do AI models learn from?', options: ['Data', 'Electricity only', 'Monitor size', 'Keyboard layouts'], correctAnswer: 0, explanation: 'Machine learning models discover patterns from training data.' },
      { questionText: 'What is an image recognition system used for?', options: ['Playing music', 'Identifying objects or faces in photos', 'Sending emails', 'Sorting spreadsheets'], correctAnswer: 1, explanation: 'Image recognition classifies and detects visual objects.' },
      { questionText: 'Who proposed the famous Turing Test in 1950?', options: ['Elon Musk', 'Alan Turing', 'Isaac Newton', 'Steve Jobs'], correctAnswer: 1, explanation: 'Alan Turing proposed the imitation game (Turing Test) to evaluate machine intelligence.' },
      { questionText: 'What does a recommendation system on Netflix or YouTube do?', options: ['Deletes videos', 'Suggests content based on your viewing history', 'Fixes Wi-Fi', 'Edits movies'], correctAnswer: 1, explanation: 'Recommendation engines predict items you may like from past interactions.' },
      { questionText: 'What is spam filtering an example of?', options: ['Hardware repair', 'AI text classification', '3D rendering', 'File compression'], correctAnswer: 1, explanation: 'Email spam filters classify messages as spam or not spam.' },
      { questionText: 'What does LLM stand for in modern AI?', options: ['Low Latency Memory', 'Large Language Model', 'Linear Logic Machine', 'Local Learning Module'], correctAnswer: 1, explanation: 'LLM stands for Large Language Model.' },
      { questionText: 'Which field focuses on machines navigating and interacting physically?', options: ['Robotics', 'Typography', 'Accounting', 'Cartography'], correctAnswer: 0, explanation: 'Robotics combines engineering and AI for physical machines.' },
      { questionText: 'What is "training" in machine learning?', options: ['Charging a laptop', 'Teaching a model patterns using sample data', 'Printing code', 'Rebooting a server'], correctAnswer: 1, explanation: 'Training adjusts model parameters to minimize prediction errors on data.' },
      { questionText: 'Self-driving cars rely heavily on which AI capability?', options: ['Computer Vision and sensor fusion', 'Spreadsheet macros', 'HTML styling', 'Audio mixing'], correctAnswer: 0, explanation: 'Autonomous vehicles use computer vision, LiDAR, and radar to perceive surroundings.' },
    ],
  },
  {
    title: 'Deep Learning & Transformer Architecture',
    description: 'Attention mechanisms, backpropagation, RAG, and optimization',
    categorySlug: 'artificial-intelligence',
    difficulty: 'hard',
    duration: 15,
    questions: [
      { questionText: 'What mechanism allows Transformers to weigh relationships between all tokens in a sequence?', options: ['Max Pooling', 'Self-Attention', 'K-Means Clustering', 'Decision Trees'], correctAnswer: 1, explanation: 'Self-attention computes pairwise relevance scores across all sequence positions.' },
      { questionText: 'What problem do residual (skip) connections solve in deep networks?', options: ['Over-tokenization', 'Vanishing gradients and degradation in very deep networks', 'Lack of disk space', 'Slow Wi-Fi'], correctAnswer: 1, explanation: 'Skip connections allow gradients to flow directly across layers.' },
      { questionText: 'What does Backpropagation compute?', options: ['Token embeddings', 'Gradients of the loss function with respect to each weight', 'Confusion matrices', 'Learning rate schedules'], correctAnswer: 1, explanation: 'Backpropagation applies the chain rule to compute weight gradients.' },
      { questionText: 'What is Retrieval-Augmented Generation (RAG)?', options: ['Training from scratch', 'Retrieving external relevant context to ground an LLM response', 'Pruning neural weights', 'Quantizing tensors'], correctAnswer: 1, explanation: 'RAG fetches relevant documents at inference time and injects them into the prompt.' },
      { questionText: 'What is overfitting in machine learning?', options: ['Model is too small', 'Model memorizes training noise and performs poorly on unseen data', 'Training finishes too fast', 'Dataset is too large'], correctAnswer: 1, explanation: 'Overfitting occurs when a model fits training data closely but fails to generalize.' },
      { questionText: 'Which activation function outputs max(0, x)?', options: ['Sigmoid', 'Tanh', 'ReLU', 'Softmax'], correctAnswer: 2, explanation: 'ReLU (Rectified Linear Unit) is defined as f(x) = max(0, x).' },
      { questionText: 'What does Softmax do in a classification output layer?', options: ['Removes negative labels', 'Converts logits into a probability distribution summing to 1', 'Normalizes pixel brightness', 'Drops random neurons'], correctAnswer: 1, explanation: 'Softmax exponentiates and normalizes logits into probabilities.' },
      { questionText: 'What is LoRA (Low-Rank Adaptation) used for?', options: ['Image compression', 'Parameter-efficient fine-tuning of large models', 'Sorting datasets', 'Encrypting weights'], correctAnswer: 1, explanation: 'LoRA freezes base weights and trains small low-rank adapter matrices.' },
      { questionText: 'What does Adam optimizer combine?', options: ['BFS and DFS', 'Momentum and RMSProp adaptive learning rates', 'Dropout and BatchNorm', 'PCA and SVD'], correctAnswer: 1, explanation: 'Adam tracks both first-moment (momentum) and second-moment (RMSProp) estimates.' },
      { questionText: 'Why are positional encodings needed in Transformers?', options: ['To compress text', 'Because self-attention is permutation-invariant without order info', 'To speed up GPUs', 'To remove punctuation'], correctAnswer: 1, explanation: 'Transformers process tokens in parallel, so positional encodings inject sequence order.' },
    ],
  },
  // Databases & SQL (Easy, Medium, Hard)
  {
    title: 'SQL Basics & Queries',
    description: 'Learn SELECT, WHERE, INSERT, and relational table basics',
    categorySlug: 'databases-sql',
    difficulty: 'easy',
    duration: 10,
    questions: [
      { questionText: 'What does SQL stand for?', options: ['Structured Question List', 'Structured Query Language', 'Simple Query Logic', 'System Queue Language'], correctAnswer: 1, explanation: 'SQL stands for Structured Query Language.' },
      { questionText: 'Which SQL command retrieves data from a table?', options: ['GET', 'FETCH', 'SELECT', 'READ'], correctAnswer: 2, explanation: 'SELECT is used to query and retrieve rows from a database.' },
      { questionText: 'Which clause filters rows in a SQL query?', options: ['ORDER BY', 'WHERE', 'GROUP BY', 'LIMIT'], correctAnswer: 1, explanation: 'WHERE filters records that satisfy a given condition.' },
      { questionText: 'What is a Primary Key?', options: ['A duplicate column', 'A unique identifier for each row in a table', 'An optional comment', 'A table backup'], correctAnswer: 1, explanation: 'A primary key uniquely identifies each record and cannot be NULL.' },
      { questionText: 'Which keyword sorts query results?', options: ['SORT BY', 'ORDER BY', 'ARRANGE', 'GROUP BY'], correctAnswer: 1, explanation: 'ORDER BY sorts results in ASC or DESC order.' },
      { questionText: 'Which SQL statement adds new rows into a table?', options: ['ADD INTO', 'INSERT INTO', 'UPDATE', 'CREATE ROW'], correctAnswer: 1, explanation: 'INSERT INTO inserts new records into a table.' },
      { questionText: 'What does COUNT(*) return?', options: ['Sum of numbers', 'Total number of rows', 'Average value', 'Maximum value'], correctAnswer: 1, explanation: 'COUNT(*) returns the total number of rows in the result set.' },
      { questionText: 'Which SQL keyword removes duplicate values from results?', options: ['UNIQUE', 'DISTINCT', 'DIFFERENT', 'SINGLE'], correctAnswer: 1, explanation: 'SELECT DISTINCT returns only unique values.' },
      { questionText: 'Which command deletes an entire table structure and its data?', options: ['DELETE TABLE', 'REMOVE TABLE', 'DROP TABLE', 'CLEAR TABLE'], correctAnswer: 2, explanation: 'DROP TABLE removes both the data and the table definition.' },
      { questionText: 'Which database type stores data as JSON-like documents?', options: ['PostgreSQL', 'MongoDB', 'SQLite', 'Oracle'], correctAnswer: 1, explanation: 'MongoDB is a document-oriented NoSQL database.' },
    ],
  },
  {
    title: 'Relational Joins & Normalization',
    description: 'JOINs, foreign keys, GROUP BY, and normal forms',
    categorySlug: 'databases-sql',
    difficulty: 'medium',
    duration: 12,
    questions: [
      { questionText: 'Which JOIN returns only matching rows from both tables?', options: ['LEFT JOIN', 'RIGHT JOIN', 'INNER JOIN', 'FULL OUTER JOIN'], correctAnswer: 2, explanation: 'INNER JOIN returns rows where there is a match in both tables.' },
      { questionText: 'Which clause filters groups created by GROUP BY?', options: ['WHERE', 'HAVING', 'FILTER', 'ORDER BY'], correctAnswer: 1, explanation: 'HAVING filters aggregated groups after GROUP BY.' },
      { questionText: 'What is a Foreign Key?', options: ['A key from another database vendor', 'A column referencing the Primary Key of another table', 'An encrypted index', 'A temporary variable'], correctAnswer: 1, explanation: 'A foreign key enforces referential integrity between two tables.' },
      { questionText: 'What is database normalization primarily used for?', options: ['Increasing duplication', 'Reducing data redundancy and update anomalies', 'Slowing queries down', 'Encrypting backups'], correctAnswer: 1, explanation: 'Normalization organizes tables to minimize redundancy and dependency issues.' },
      { questionText: 'What does LEFT JOIN return when there is no match in the right table?', options: ['Drops the left row', 'Includes the left row with NULLs for right columns', 'Throws an error', 'Duplicates the row'], correctAnswer: 1, explanation: 'LEFT JOIN keeps all left-table rows and fills unmatched right columns with NULL.' },
      { questionText: 'What does an index improve in a database?', options: ['Insert speed', 'Read/lookup query speed', 'Disk capacity', 'Network latency'], correctAnswer: 1, explanation: 'Indexes speed up data retrieval at the cost of extra storage and write overhead.' },
      { questionText: 'What does ACID stand for in transactions?', options: ['Access, Control, Index, Data', 'Atomicity, Consistency, Isolation, Durability', 'Async, Cache, Input, Delete', 'Array, Class, Interface, Doc'], correctAnswer: 1, explanation: 'ACID guarantees reliable transaction processing.' },
      { questionText: 'Which SQL operator tests for NULL values?', options: ['= NULL', 'IS NULL', '== NULL', 'EQUALS NULL'], correctAnswer: 1, explanation: 'SQL requires IS NULL or IS NOT NULL because NULL is not equal to anything.' },
      { questionText: 'What is a composite key?', options: ['A key made of two or more columns', 'A JSON key', 'A hashed key', 'A foreign key without constraints'], correctAnswer: 0, explanation: 'A composite key combines multiple columns to uniquely identify a row.' },
      { questionText: 'Which command combines result sets of two SELECT queries without duplicates?', options: ['JOIN', 'UNION', 'MERGE', 'APPEND'], correctAnswer: 1, explanation: 'UNION combines results and removes duplicate rows (UNION ALL keeps duplicates).' },
    ],
  },
  {
    title: 'Database Internals & Optimization',
    description: 'B-Trees, query plans, MVCC, sharding, and isolation levels',
    categorySlug: 'databases-sql',
    difficulty: 'hard',
    duration: 15,
    questions: [
      { questionText: 'Which data structure do most relational databases use for standard indexes?', options: ['Stack', 'B+ Tree', 'Queue', 'Singly Linked List'], correctAnswer: 1, explanation: 'B+ Trees keep keys sorted and minimize disk I/O for range and point queries.' },
      { questionText: 'What is MVCC (Multi-Version Concurrency Control)?', options: ['Backing up schemas', 'Allowing readers and writers to work concurrently via row snapshots without blocking', 'Sharding across regions', 'Compressing logs'], correctAnswer: 1, explanation: 'MVCC keeps multiple versions of rows so reads don’t block writes.' },
      { questionText: 'Which isolation level prevents dirty, non-repeatable, and phantom reads?', options: ['Read Uncommitted', 'Read Committed', 'Repeatable Read', 'Serializable'], correctAnswer: 3, explanation: 'Serializable is the strictest SQL isolation level.' },
      { questionText: 'What is horizontal sharding?', options: ['Adding more CPU to one server', 'Partitioning rows across multiple independent database nodes', 'Adding more columns', 'Creating views'], correctAnswer: 1, explanation: 'Sharding distributes subsets of rows across separate database servers.' },
      { questionText: 'What is a covering index?', options: ['An index encrypted with TLS', 'An index containing all columns needed by a query so table lookup is skipped', 'An index on every column', 'A primary key alias'], correctAnswer: 1, explanation: 'A covering index satisfies the query directly from the index (Index-Only Scan).' },
      { questionText: 'What does WAL (Write-Ahead Logging) ensure?', options: ['Faster CSS', 'Durability and crash recovery by logging changes before applying to data pages', 'Automatic sharding', 'NoSQL schema inference'], correctAnswer: 1, explanation: 'WAL records changes sequentially before modifying heap pages.' },
      { questionText: 'What is the N+1 query problem?', options: ['A syntax error', 'Executing 1 query for parent rows plus N separate queries for child rows', 'Running out of connections', 'Deadlocking two tables'], correctAnswer: 1, explanation: 'The N+1 problem happens when ORMs lazy-load relations in a loop.' },
      { questionText: 'When can an index NOT be used effectively on a VARCHAR column?', options: ['Exact equality match', 'Leading wildcard like LIKE "%term"', 'Prefix match LIKE "term%"', 'ORDER BY on that column'], correctAnswer: 1, explanation: 'A leading wildcard prevents B-Tree prefix traversal.' },
      { questionText: 'What is eventual consistency?', options: ['Data is never consistent', 'Replicas converge to the same state asynchronously over time', 'All writes block until all regions confirm', 'Only one replica exists'], correctAnswer: 1, explanation: 'Eventually consistent systems prioritize availability and converge asynchronously.' },
      { questionText: 'Which command inspects how a SQL engine plans to execute a query?', options: ['DEBUG', 'EXPLAIN', 'TRACE', 'ANALYZE SCHEMA'], correctAnswer: 1, explanation: 'EXPLAIN (and EXPLAIN ANALYZE) shows the query execution plan.' },
    ],
  },
  // Cybersecurity (Easy, Medium, Hard)
  {
    title: 'Cybersecurity Awareness Basics',
    description: 'Passwords, phishing, 2FA, and safe browsing habits',
    categorySlug: 'cybersecurity',
    difficulty: 'easy',
    duration: 8,
    questions: [
      { questionText: 'What is phishing?', options: ['A network speed test', 'Fraudulent messages tricking users into revealing sensitive info', 'Encrypting a hard drive', 'Updating software'], correctAnswer: 1, explanation: 'Phishing uses deceptive emails or sites to steal credentials or data.' },
      { questionText: 'What does 2FA stand for?', options: ['Two-Firewall Access', 'Two-Factor Authentication', 'Two-File Archive', 'Trusted Fast Auth'], correctAnswer: 1, explanation: 'Two-Factor Authentication requires two independent verification methods.' },
      { questionText: 'Which password is strongest?', options: ['password123', 'john1998', '9$kP!v2#Lm8@qR', 'qwerty'], correctAnswer: 2, explanation: 'Long, random passwords mixing symbols, numbers, and mixed case resist brute force.' },
      { questionText: 'What does the padlock icon (HTTPS) in a browser indicate?', options: ['The site has no bugs', 'Traffic between your browser and the site is encrypted in transit', 'The site is owned by the government', 'Your PC has antivirus'], correctAnswer: 1, explanation: 'HTTPS encrypts communication using TLS.' },
      { questionText: 'What is malware?', options: ['Hardware cooling paste', 'Malicious software designed to harm or exploit systems', 'A web browser', 'A cloud backup'], correctAnswer: 1, explanation: 'Malware includes viruses, ransomware, spyware, and trojans.' },
      { questionText: 'What is ransomware?', options: ['Free software', 'Malware that encrypts files and demands payment for decryption', 'A password manager', 'A VPN protocol'], correctAnswer: 1, explanation: 'Ransomware locks victims out of their files until a ransom is paid.' },
      { questionText: 'Why should you keep software and OS updated?', options: ['Only for new wallpapers', 'To patch known security vulnerabilities', 'To slow down old devices', 'To delete cookies'], correctAnswer: 1, explanation: 'Security updates fix exploitable flaws discovered in software.' },
      { questionText: 'What does a VPN primarily do?', options: ['Increases monitor refresh rate', 'Encrypts your internet traffic through a secure tunnel', 'Removes all ads permanently', 'Replaces your CPU'], correctAnswer: 1, explanation: 'A VPN creates an encrypted tunnel for your network traffic.' },
      { questionText: 'What should you do on public Wi-Fi?', options: ['Disable firewall', 'Avoid entering sensitive banking credentials without HTTPS/VPN', 'Share folders openly', 'Reuse passwords'], correctAnswer: 1, explanation: 'Public Wi-Fi can be sniffed; use HTTPS/VPN and protect sensitive accounts.' },
      { questionText: 'What is social engineering?', options: ['Building social media apps', 'Manipulating people into giving up confidential access or info', 'Network cabling', 'Writing unit tests'], correctAnswer: 1, explanation: 'Social engineering exploits human psychology rather than software bugs.' },
    ],
  },
  {
    title: 'Network & Application Security',
    description: 'OWASP Top 10, firewalls, JWTs, and authentication security',
    categorySlug: 'cybersecurity',
    difficulty: 'medium',
    duration: 12,
    questions: [
      { questionText: 'What does CSRF stand for?', options: ['Client-Side Request Format', 'Cross-Site Request Forgery', 'Central Security Routing Function', 'Certificate Revocation File'], correctAnswer: 1, explanation: 'CSRF tricks an authenticated user’s browser into sending unintended requests.' },
      { questionText: 'Which HTTP cookie flag prevents JavaScript from reading the cookie via document.cookie?', options: ['Secure', 'HttpOnly', 'Path', 'Max-Age'], correctAnswer: 1, explanation: 'HttpOnly blocks client-side script access to cookies, mitigating XSS token theft.' },
      { questionText: 'What is the Principle of Least Privilege?', options: ['Giving every user admin rights', 'Granting users only the minimum access needed for their task', 'Disabling all logins', 'Sharing one root account'], correctAnswer: 1, explanation: 'Least privilege limits blast radius if an account is compromised.' },
      { questionText: 'What does a Web Application Firewall (WAF) inspect?', options: ['CPU voltage', 'HTTP/HTTPS traffic for common web exploits like SQLi and XSS', 'Monitor pixels', 'Hard drive sectors'], correctAnswer: 1, explanation: 'A WAF filters malicious HTTP application-layer traffic.' },
      { questionText: 'What is a DDoS attack?', options: ['Guessing one password', 'Flooding a target with traffic from many distributed systems to disrupt service', 'Stealing a laptop', 'Updating DNS records'], correctAnswer: 1, explanation: 'Distributed Denial of Service overwhelms bandwidth or server resources.' },
      { questionText: 'Why should passwords be hashed with bcrypt or Argon2 instead of SHA-256 alone?', options: ['bcrypt/Argon2 are intentionally slow and salted to resist GPU cracking', 'SHA-256 is reversible', 'bcrypt produces shorter strings', 'SHA-256 cannot hash numbers'], correctAnswer: 0, explanation: 'Key-stretching algorithms like bcrypt/Argon2 add work factor and salt.' },
      { questionText: 'What is CORS (Cross-Origin Resource Sharing)?', options: ['A password cracker', 'A browser security mechanism controlling cross-origin HTTP requests', 'A Linux firewall', 'An encryption cipher'], correctAnswer: 1, explanation: 'CORS lets servers specify which origins may access their resources from browsers.' },
      { questionText: 'What is a Zero-Day vulnerability?', options: ['A bug fixed 10 years ago', 'A flaw unknown to the vendor with no patch yet available', 'A scheduled maintenance window', 'An expired token'], correctAnswer: 1, explanation: 'Zero-day means attackers discover or exploit a flaw before a patch exists.' },
      { questionText: 'What is rate limiting used to mitigate?', options: ['Monitor glare', 'Brute-force login attempts and API abuse', 'Disk fragmentation', 'Color contrast issues'], correctAnswer: 1, explanation: 'Rate limiting caps how many requests a client can make in a time window.' },
      { questionText: 'Which header helps mitigate clickjacking?', options: ['Content-Type', 'X-Frame-Options', 'Accept-Encoding', 'User-Agent'], correctAnswer: 1, explanation: 'X-Frame-Options (or CSP frame-ancestors) prevents a site from being embedded in unauthorized iframes.' },
    ],
  },
  {
    title: 'Cryptography & Threat Engineering',
    description: 'PKI, Diffie-Hellman, memory exploits, and zero-trust',
    categorySlug: 'cybersecurity',
    difficulty: 'hard',
    duration: 15,
    questions: [
      { questionText: 'What does Perfect Forward Secrecy (PFS) guarantee in TLS?', options: ['Keys never expire', 'Compromising a long-term server private key cannot decrypt past recorded sessions', 'Zero latency', 'No certificates needed'], correctAnswer: 1, explanation: 'PFS uses ephemeral key exchange (e.g., ECDHE) per session.' },
      { questionText: 'What does AES-GCM provide that plain AES-CBC does not?', options: ['Authenticated Encryption (confidentiality + integrity tag)', 'Asymmetric public keys', 'Quantum computing resistance', 'Compression'], correctAnswer: 0, explanation: 'GCM is an AEAD mode providing both encryption and authentication.' },
      { questionText: 'What is a Buffer Overflow vulnerability?', options: ['Too many browser tabs', 'Writing data past the boundary of an allocated memory buffer', 'Slow SQL queries', 'Expired DNS cache'], correctAnswer: 1, explanation: 'Buffer overflows can corrupt adjacent memory or overwrite return addresses.' },
      { questionText: 'What does ASLR (Address Space Layout Randomization) defend against?', options: ['Phishing emails', 'Memory corruption exploits relying on predictable memory addresses', 'DDoS floods', 'SQL injection'], correctAnswer: 1, explanation: 'ASLR randomizes stack, heap, and library base addresses in memory.' },
      { questionText: 'What is SSRF (Server-Side Request Forgery)?', options: ['Browser cookie theft', 'Tricking a server into making HTTP requests to internal/unintended destinations', 'Spoofing MAC addresses', 'Cracking Wi-Fi WPA2'], correctAnswer: 1, explanation: 'SSRF can expose internal metadata services or private network endpoints.' },
      { questionText: 'What is the core principle of Zero Trust Architecture?', options: ['Trust everything inside the office LAN', 'Never trust, always verify every request regardless of network location', 'Disable encryption internally', 'Use a single shared password'], correctAnswer: 1, explanation: 'Zero Trust authenticates and authorizes every user, device, and workload continuously.' },
      { questionText: 'In PKI, what does a Certificate Authority (CA) do?', options: ['Stores user passwords', 'Digitally signs certificates to bind public keys to verified identities', 'Blocks spam', 'Hosts DNS'], correctAnswer: 1, explanation: 'CAs issue signed X.509 certificates establishing a chain of trust.' },
      { questionText: 'What is a timing side-channel attack?', options: ['Crashing a clock service', 'Inferring secrets by measuring tiny differences in execution time', 'Changing system timezone', 'Flooding NTP'], correctAnswer: 1, explanation: 'Non-constant-time comparisons (like naive string compare on HMACs) leak bytes via timing.' },
      { questionText: 'What does Content-Security-Policy (CSP) primarily defend against?', options: ['Buffer overflows', 'Cross-Site Scripting (XSS) and unauthorized script execution', 'ARP spoofing', 'Ransomware on USB'], correctAnswer: 1, explanation: 'CSP restricts which scripts, styles, and resources the browser is allowed to load/run.' },
      { questionText: 'What is Kerberoasting targeting?', options: ['Linux SSH keys', 'Active Directory service account TGS tickets encrypted with weak passwords', 'Browser extensions', 'TLS 1.3 certificates'], correctAnswer: 1, explanation: 'Kerberoasting requests Kerberos TGS tickets to crack service account hashes offline.' },
    ],
  },
  // Geography & World (Easy, Medium, Hard)
  {
    title: 'World Continents & Landmarks',
    description: 'Famous monuments, oceans, and countries around the globe',
    categorySlug: 'geography',
    difficulty: 'easy',
    duration: 8,
    questions: [
      { questionText: 'Which is the largest continent by land area?', options: ['Africa', 'North America', 'Asia', 'Europe'], correctAnswer: 2, explanation: 'Asia is the largest continent, covering ~30% of Earth’s land area.' },
      { questionText: 'In which country is the Eiffel Tower located?', options: ['Italy', 'Spain', 'France', 'Germany'], correctAnswer: 2, explanation: 'The Eiffel Tower stands in Paris, France.' },
      { questionText: 'Which country is famous for the Great Barrier Reef?', options: ['Brazil', 'Australia', 'Indonesia', 'Mexico'], correctAnswer: 1, explanation: 'The Great Barrier Reef lies off the coast of Queensland, Australia.' },
      { questionText: 'What is the capital of France?', options: ['Lyon', 'Marseille', 'Paris', 'Nice'], correctAnswer: 2, explanation: 'Paris is the capital of France.' },
      { questionText: 'Which desert covers much of northern Africa?', options: ['Mojave', 'Sahara', 'Atacama', 'Thar'], correctAnswer: 1, explanation: 'The Sahara Desert spans across North Africa.' },
      { questionText: 'Mount Everest lies in which mountain range?', options: ['Andes', 'Rockies', 'Alps', 'Himalayas'], correctAnswer: 3, explanation: 'Mount Everest is in the Himalayas on the Nepal–Tibet border.' },
      { questionText: 'Which country has the maple leaf on its national flag?', options: ['USA', 'Canada', 'Norway', 'Ireland'], correctAnswer: 1, explanation: 'Canada’s flag features a red 11-pointed maple leaf.' },
      { questionText: 'Which ocean is between North America and Europe?', options: ['Indian Ocean', 'Pacific Ocean', 'Atlantic Ocean', 'Southern Ocean'], correctAnswer: 2, explanation: 'The Atlantic Ocean separates the Americas from Europe and Africa.' },
      { questionText: 'In which country are the Pyramids of Giza located?', options: ['Peru', 'Egypt', 'Jordan', 'Greece'], correctAnswer: 1, explanation: 'The Pyramids of Giza are near Cairo, Egypt.' },
      { questionText: 'Which continent is also a single country?', options: ['Antarctica', 'Australia', 'South America', 'Europe'], correctAnswer: 1, explanation: 'Australia is both a country and a continent.' },
    ],
  },
  {
    title: 'Capitals, Rivers & Borders',
    description: 'Test your knowledge of world capitals, rivers, and time zones',
    categorySlug: 'geography',
    difficulty: 'medium',
    duration: 12,
    questions: [
      { questionText: 'What is the capital of Brazil?', options: ['Rio de Janeiro', 'São Paulo', 'Brasília', 'Salvador'], correctAnswer: 2, explanation: 'Brasília became Brazil’s capital in 1960.' },
      { questionText: 'Which river flows through Cairo?', options: ['Tigris', 'Euphrates', 'Nile', 'Congo'], correctAnswer: 2, explanation: 'The Nile flows north through Egypt and Cairo.' },
      { questionText: 'Which European city is divided by the Bosphorus Strait between Europe and Asia?', options: ['Athens', 'Istanbul', 'Bucharest', 'Sofia'], correctAnswer: 1, explanation: 'Istanbul straddles both Europe and Asia across the Bosphorus.' },
      { questionText: 'What is the capital of South Korea?', options: ['Busan', 'Incheon', 'Seoul', 'Daegu'], correctAnswer: 2, explanation: 'Seoul is the capital of South Korea.' },
      { questionText: 'Which South American country speaks Portuguese as its official language?', options: ['Argentina', 'Colombia', 'Brazil', 'Peru'], correctAnswer: 2, explanation: 'Brazil’s official language is Portuguese.' },
      { questionText: 'Which sea has the lowest elevation on Earth’s land surface along its shores?', options: ['Red Sea', 'Dead Sea', 'Black Sea', 'Caspian Sea'], correctAnswer: 1, explanation: 'The Dead Sea shoreline is over 400 meters below sea level.' },
      { questionText: 'Which country is known as the Land of Fire and Ice?', options: ['Finland', 'Iceland', 'New Zealand', 'Chile'], correctAnswer: 1, explanation: 'Iceland features both volcanoes and glaciers.' },
      { questionText: 'Which U.S. state is the largest by area?', options: ['Texas', 'California', 'Montana', 'Alaska'], correctAnswer: 3, explanation: 'Alaska is the largest U.S. state by area.' },
      { questionText: 'Which African country is completely surrounded by South Africa?', options: ['Eswatini', 'Lesotho', 'Botswana', 'Namibia'], correctAnswer: 1, explanation: 'Lesotho is an enclave entirely surrounded by South Africa.' },
      { questionText: 'Which imaginary line passes through Greenwich, London?', options: ['Equator', 'Tropic of Cancer', 'Prime Meridian', 'International Date Line'], correctAnswer: 2, explanation: 'The Prime Meridian (0° longitude) passes through Greenwich.' },
    ],
  },
  {
    title: 'Physical Geography & Geopolitics',
    description: 'Tectonic plates, enclaves, straits, and extreme topography',
    categorySlug: 'geography',
    difficulty: 'hard',
    duration: 14,
    questions: [
      { questionText: 'Which two countries are doubly landlocked (surrounded only by other landlocked countries)?', options: ['Bolivia and Paraguay', 'Liechtenstein and Uzbekistan', 'Andorra and Nepal', 'Laos and Bhutan'], correctAnswer: 1, explanation: 'Only Liechtenstein and Uzbekistan are doubly landlocked.' },
      { questionText: 'The Atacama Desert, the driest non-polar desert, is primarily in which country?', options: ['Morocco', 'Chile', 'Namibia', 'Mongolia'], correctAnswer: 1, explanation: 'The Atacama Desert lies along northern Chile.' },
      { questionText: 'Which strait connects the Persian Gulf to the Gulf of Oman?', options: ['Strait of Malacca', 'Strait of Hormuz', 'Bab-el-Mandeb', 'Dardanelles'], correctAnswer: 1, explanation: 'The Strait of Hormuz connects the Persian Gulf and the Gulf of Oman.' },
      { questionText: 'What is the highest capital city in the world by elevation (seat of government)?', options: ['Quito', 'Bogotá', 'La Paz', 'Addis Ababa'], correctAnswer: 2, explanation: 'La Paz, Bolivia sits at ~3,650 meters above sea level.' },
      { questionText: 'Which tectonic boundary creates deep ocean trenches like the Mariana Trench?', options: ['Divergent boundary', 'Convergent subduction zone', 'Transform fault', 'Hotspot only'], correctAnswer: 1, explanation: 'Subduction at convergent plate boundaries forms deep ocean trenches.' },
      { questionText: 'Which lake is the deepest freshwater lake in the world?', options: ['Lake Superior', 'Lake Tanganyika', 'Lake Baikal', 'Lake Victoria'], correctAnswer: 2, explanation: 'Lake Baikal in Siberia reaches 1,642 meters deep.' },
      { questionText: 'Which country spans the most time zones when including overseas territories?', options: ['Russia', 'United States', 'France', 'United Kingdom'], correctAnswer: 2, explanation: 'France spans 12 time zones due to its overseas departments and territories.' },
      { questionText: 'What is the name of the supercontinent that existed ~250 million years ago?', options: ['Gondwana', 'Laurasia', 'Pangaea', 'Rodinia'], correctAnswer: 2, explanation: 'Pangaea was the late Paleozoic / early Mesozoic supercontinent.' },
      { questionText: 'Which river carries the largest volume of water on Earth?', options: ['Nile', 'Amazon', 'Yangtze', 'Congo'], correctAnswer: 1, explanation: 'The Amazon River has the largest discharge volume of any river.' },
      { questionText: 'Which mountain’s summit is the farthest point from Earth’s center due to the equatorial bulge?', options: ['Mount Everest', 'K2', 'Mount Chimborazo', 'Kilimanjaro'], correctAnswer: 2, explanation: 'Mount Chimborazo in Ecuador sits near the equator, making its peak farthest from Earth’s center.' },
    ],
  },
  // History & Civilizations (Easy, Medium, Hard)
  {
    title: 'Ancient Civilizations & Wonders',
    description: 'Egypt, Greece, Rome, and great historical discoveries',
    categorySlug: 'history',
    difficulty: 'easy',
    duration: 8,
    questions: [
      { questionText: 'Which river was vital to Ancient Egyptian civilization?', options: ['Amazon', 'Nile', 'Danube', 'Thames'], correctAnswer: 1, explanation: 'The Nile provided fertile soil and water for Ancient Egypt.' },
      { questionText: 'Who was the first President of the United States?', options: ['Abraham Lincoln', 'Thomas Jefferson', 'George Washington', 'John Adams'], correctAnswer: 2, explanation: 'George Washington served as the first U.S. President (1789–1797).' },
      { questionText: 'In which city was the Colosseum built?', options: ['Athens', 'Rome', 'Cairo', 'London'], correctAnswer: 1, explanation: 'The Colosseum is an ancient amphitheater in Rome, Italy.' },
      { questionText: 'Which ancient civilization is known as the birthplace of democracy?', options: ['Ancient Rome', 'Ancient Greece (Athens)', 'Babylon', 'Persia'], correctAnswer: 1, explanation: 'Classical Athens pioneered direct citizen democracy.' },
      { questionText: 'Who invented the movable-type printing press in Europe around 1440?', options: ['Galileo Galilei', 'Johannes Gutenberg', 'Isaac Newton', 'Marco Polo'], correctAnswer: 1, explanation: 'Johannes Gutenberg introduced the mechanical movable-type press in Europe.' },
      { questionText: 'Which famous wall was built across northern China to protect against invasions?', options: ['Hadrian’s Wall', 'Great Wall of China', 'Berlin Wall', 'Western Wall'], correctAnswer: 1, explanation: 'The Great Wall of China spans thousands of kilometers across northern China.' },
      { questionText: 'Which ship sank on its maiden voyage in April 1912?', options: ['Lusitania', 'Titanic', 'Bismarck', 'Mayflower'], correctAnswer: 1, explanation: 'RMS Titanic sank in the North Atlantic on April 15, 1912.' },
      { questionText: 'Who discovered gravity’s universal law after famously observing a falling apple?', options: ['Albert Einstein', 'Isaac Newton', 'Nikola Tesla', 'Charles Darwin'], correctAnswer: 1, explanation: 'Sir Isaac Newton formulated the law of universal gravitation.' },
      { questionText: 'Which queen ruled Egypt during the time of Julius Caesar?', options: ['Nefertiti', 'Cleopatra VII', 'Hatshepsut', 'Victoria'], correctAnswer: 1, explanation: 'Cleopatra VII was the last active ruler of the Ptolemaic Kingdom of Egypt.' },
      { questionText: 'What writing system used picture symbols in Ancient Egypt?', options: ['Cuneiform', 'Hieroglyphics', 'Runes', 'Cyrillic'], correctAnswer: 1, explanation: 'Egyptian hieroglyphics used logographic and alphabetic symbols.' },
    ],
  },
  {
    title: 'Renaissance, Revolutions & Modern Era',
    description: 'From the Industrial Revolution to 20th-century milestones',
    categorySlug: 'history',
    difficulty: 'medium',
    duration: 12,
    questions: [
      { questionText: 'In which country did the Industrial Revolution begin in the 18th century?', options: ['France', 'Germany', 'Great Britain', 'United States'], correctAnswer: 2, explanation: 'The Industrial Revolution began in Great Britain around the 1760s.' },
      { questionText: 'In what year did the French Revolution begin?', options: ['1776', '1789', '1815', '1848'], correctAnswer: 1, explanation: 'The French Revolution began in 1789 with the storming of the Bastille.' },
      { questionText: 'Who was the first person to circumnavigate the Earth (expedition completed by Elcano)?', options: ['Christopher Columbus', 'Ferdinand Magellan’s expedition', 'Vasco da Gama', 'James Cook'], correctAnswer: 1, explanation: 'Magellan launched the expedition in 1519; Juan Sebastián Elcano completed it in 1522.' },
      { questionText: 'In which year did the Berlin Wall fall?', options: ['1979', '1985', '1989', '1993'], correctAnswer: 2, explanation: 'The Berlin Wall fell on November 9, 1989.' },
      { questionText: 'Which empire was ruled by Suleiman the Magnificent?', options: ['Mughal Empire', 'Ottoman Empire', 'Persian Empire', 'Roman Empire'], correctAnswer: 1, explanation: 'Suleiman the Magnificent led the Ottoman Empire at its 16th-century peak.' },
      { questionText: 'What did the Magna Carta (1215) establish?', options: ['Universal suffrage', 'That even the King was subject to the law', 'Colonial independence', 'Paper currency'], correctAnswer: 1, explanation: 'Magna Carta placed legal limits on royal power in England.' },
      { questionText: 'Who led India’s non-violent independence movement?', options: ['Subhas Chandra Bose', 'Mahatma Gandhi', 'Rani Lakshmibai', 'Tipu Sultan'], correctAnswer: 1, explanation: 'Mahatma Gandhi championed Satyagraha (non-violent resistance).' },
      { questionText: 'Which trade route connected China with the Mediterranean world?', options: ['Amber Road', 'Silk Road', 'Spice Strait', 'Trans-Saharan Trail'], correctAnswer: 1, explanation: 'The Silk Road linked East Asia and the Mediterranean for centuries.' },
      { questionText: 'Who painted the ceiling of the Sistine Chapel?', options: ['Leonardo da Vinci', 'Michelangelo', 'Botticelli', 'Titian'], correctAnswer: 1, explanation: 'Michelangelo painted the Sistine Chapel ceiling between 1508 and 1512.' },
      { questionText: 'In what year did World War II end?', options: ['1943', '1944', '1945', '1947'], correctAnswer: 2, explanation: 'World War II ended in 1945.' },
    ],
  },
  {
    title: 'World History Deep Dive',
    description: 'Empires, treaties, and pivotal turning points in history',
    categorySlug: 'history',
    difficulty: 'hard',
    duration: 15,
    questions: [
      { questionText: 'Which Peace treaty in 1648 ended the Thirty Years’ War and shaped modern state sovereignty?', options: ['Peace of Augsburg', 'Peace of Westphalia', 'Treaty of Tordesillas', 'Congress of Vienna'], correctAnswer: 1, explanation: 'The Peace of Westphalia (1648) established principles of territorial sovereignty.' },
      { questionText: 'Who was the founder of the Mongol Empire?', options: ['Kublai Khan', 'Genghis Khan', 'Tamerlane', 'Attila'], correctAnswer: 1, explanation: 'Temüjin, known as Genghis Khan, united the Mongol tribes in 1206.' },
      { questionText: 'Which Mesopotamian king created one of the earliest written legal codes?', options: ['Nebuchadnezzar II', 'Hammurabi', 'Sargon of Akkad', 'Cyrus the Great'], correctAnswer: 1, explanation: 'The Code of Hammurabi dates to around 1750 BCE in Babylon.' },
      { questionText: 'What was the Meiji Restoration in Japan (1868)?', options: ['A feudal isolation policy', 'Rapid modernization and restoration of imperial rule', 'A naval blockade', 'A religious schism'], correctAnswer: 1, explanation: 'The Meiji Restoration transformed Japan into an industrialized nation-state.' },
      { questionText: 'Which 1494 treaty divided newly discovered lands outside Europe between Spain and Portugal?', options: ['Treaty of Utrecht', 'Treaty of Tordesillas', 'Treaty of Ghent', 'Edict of Nantes'], correctAnswer: 1, explanation: 'The Treaty of Tordesillas drew a meridian line dividing the non-European world.' },
      { questionText: 'Which Byzantine Emperor commissioned the Hagia Sophia and the Corpus Juris Civilis?', options: ['Constantine I', 'Justinian I', 'Basil II', 'Heraclius'], correctAnswer: 1, explanation: 'Justinian I codifed Roman law and built the Hagia Sophia in 537 CE.' },
      { questionText: 'The Bretton Woods Conference (1944) created which two major institutions?', options: ['NATO and EU', 'IMF and World Bank', 'UN and WHO', 'WTO and OPEC'], correctAnswer: 1, explanation: 'Bretton Woods established the International Monetary Fund and the World Bank.' },
      { questionText: 'Which African kingdom was famed for the scholarly city of Timbuktu under Mansa Musa?', options: ['Songhai Empire', 'Mali Empire', 'Kingdom of Kush', 'Aksum'], correctAnswer: 1, explanation: 'Mansa Musa ruled the Mali Empire in the 14th century.' },
      { questionText: 'What triggered the start of World War I in July 1914?', options: ['Invasion of Poland', 'Assassination of Archduke Franz Ferdinand', 'Sinking of the Lusitania', 'Treaty of Brest-Litovsk'], correctAnswer: 1, explanation: 'Franz Ferdinand’s assassination in Sarajevo triggered the July Crisis.' },
      { questionText: 'Which Indian dynasty’s golden age saw Aryabhata advance mathematics and astronomy?', options: ['Maurya Dynasty', 'Gupta Empire', 'Chola Dynasty', 'Delhi Sultanate'], correctAnswer: 1, explanation: 'The Gupta Empire (4th–6th century CE) was a golden age of science and arts.' },
    ],
  },
  // Business & Finance (Easy, Medium, Hard)
  {
    title: 'Personal Finance & Money Basics',
    description: 'Budgeting, saving, compound interest, and credit basics',
    categorySlug: 'business-finance',
    difficulty: 'easy',
    duration: 8,
    questions: [
      { questionText: 'What is a budget?', options: ['A type of tax', 'A plan for managing income and expenses', 'A stock market index', 'A bank penalty'], correctAnswer: 1, explanation: 'A budget tracks expected income and planned spending/saving.' },
      { questionText: 'What does ROI stand for?', options: ['Rate of Inflation', 'Return on Investment', 'Ratio of Income', 'Risk of Interest'], correctAnswer: 1, explanation: 'ROI measures the percentage gain or loss relative to an investment’s cost.' },
      { questionText: 'What is compound interest?', options: ['Interest only on principal', 'Interest earned on both principal and previously accumulated interest', 'A fixed monthly fee', 'Tax on savings'], correctAnswer: 1, explanation: 'Compound interest grows exponentially because interest earns interest.' },
      { questionText: 'What is an emergency fund used for?', options: ['Luxury vacations', 'Unexpected expenses like medical bills or job loss', 'Daily coffee', 'Cryptocurrency speculation'], correctAnswer: 1, explanation: 'An emergency fund provides a financial safety net for unforeseen events.' },
      { questionText: 'What does "profit" equal?', options: ['Revenue + Expenses', 'Revenue − Expenses', 'Assets × Liabilities', 'Income ÷ Tax'], correctAnswer: 1, explanation: 'Profit is what remains after subtracting expenses from revenue.' },
      { questionText: 'What is a stock (share)?', options: ['A loan to a friend', 'Partial ownership in a corporation', 'A type of debit card', 'A government fine'], correctAnswer: 1, explanation: 'Buying stock gives you fractional equity ownership in a company.' },
      { questionText: 'What does diversification in investing reduce?', options: ['Total returns always', 'Company-specific (unsystematic) risk', 'Inflation', 'Tax rates'], correctAnswer: 1, explanation: 'Spreading investments across assets reduces exposure to any single failure.' },
      { questionText: 'What is inflation?', options: ['Prices falling over time', 'A general rise in prices reducing purchasing power', 'Zero interest rates', 'Corporate profit'], correctAnswer: 1, explanation: 'Inflation erodes what each unit of currency can buy over time.' },
      { questionText: 'Which financial statement shows a company’s revenues and expenses over a period?', options: ['Balance Sheet', 'Income Statement', 'Audit Log', 'Bank Receipt'], correctAnswer: 1, explanation: 'The Income Statement (P&L) reports revenue, expenses, and net income.' },
      { questionText: 'What does B2B stand for in business?', options: ['Back to Basics', 'Business to Business', 'Bank to Buyer', 'Brand to Budget'], correctAnswer: 1, explanation: 'B2B refers to commerce conducted between businesses.' },
    ],
  },
  {
    title: 'Economics, Accounting & Startups',
    description: 'Supply & demand, balance sheets, SaaS metrics, and valuation',
    categorySlug: 'business-finance',
    difficulty: 'medium',
    duration: 12,
    questions: [
      { questionText: 'What is the fundamental accounting equation?', options: ['Assets = Liabilities + Equity', 'Revenue = Assets − Debt', 'Profit = Cash + Inventory', 'Equity = Liabilities × Assets'], correctAnswer: 0, explanation: 'A balance sheet always balances Assets = Liabilities + Shareholders’ Equity.' },
      { questionText: 'What does CAC stand for in startup metrics?', options: ['Current Asset Cost', 'Customer Acquisition Cost', 'Cash Allocation Cycle', 'Compound Annual Capital'], correctAnswer: 1, explanation: 'CAC measures the average cost to acquire a new paying customer.' },
      { questionText: 'What happens to equilibrium price when demand rises and supply stays constant?', options: ['Price falls', 'Price rises', 'Price stays zero', 'Supply disappears'], correctAnswer: 1, explanation: 'Higher demand with fixed supply creates upward pressure on price.' },
      { questionText: 'What is Gross Margin?', options: ['Total cash in bank', '(Revenue − Cost of Goods Sold) / Revenue', 'Net income after tax', 'Total debt'], correctAnswer: 1, explanation: 'Gross margin measures production profitability before operating expenses.' },
      { questionText: 'What is an IPO?', options: ['Internal Payroll Order', 'Initial Public Offering when a private company sells shares to the public', 'International Patent Office', 'Interest Payment Option'], correctAnswer: 1, explanation: 'An IPO lists a company’s shares on a public stock exchange.' },
      { questionText: 'What does EBITDA stand for?', options: ['Earnings Before Interest, Taxes, Depreciation, and Amortization', 'Equity Balance In Total Debt Assets', 'Estimated Business Income Tax Deduction', 'Economic Base Index'], correctAnswer: 0, explanation: 'EBITDA is a common proxy for operating cash flow performance.' },
      { questionText: 'What is a "moat" in business strategy (popularized by Warren Buffett)?', options: ['Office security', 'A durable competitive advantage protecting market share', 'A startup loan', 'Short-term discounting'], correctAnswer: 1, explanation: 'An economic moat shields profits from competitors over the long run.' },
      { questionText: 'What does LTV > 3× CAC indicate for a SaaS business?', options: ['Bankruptcy risk', 'Healthy unit economics', 'Overstaffing', 'Negative cash flow always'], correctAnswer: 1, explanation: 'Customer Lifetime Value being at least 3× acquisition cost is a standard healthy benchmark.' },
      { questionText: 'What is opportunity cost?', options: ['Cost of opening a store', 'The value of the next best alternative forgone when making a choice', 'Sales tax', 'Shipping fees'], correctAnswer: 1, explanation: 'Opportunity cost measures what you give up by picking one option over another.' },
      { questionText: 'Which market structure has a single seller with no close substitutes?', options: ['Perfect competition', 'Oligopoly', 'Monopoly', 'Monopolistic competition'], correctAnswer: 2, explanation: 'A monopoly is dominated by a single supplier.' },
    ],
  },
  {
    title: 'Corporate Finance & Macroeconomics',
    description: 'WACC, DCF valuation, monetary policy, and derivatives',
    categorySlug: 'business-finance',
    difficulty: 'hard',
    duration: 15,
    questions: [
      { questionText: 'What does WACC represent in corporate finance?', options: ['Weighted Average Cost of Capital', 'Weekly Asset Cash Count', 'Working Capital Coverage', 'World Accounting Credit Code'], correctAnswer: 0, explanation: 'WACC is a firm’s blended cost of debt and equity financing.' },
      { questionText: 'In Discounted Cash Flow (DCF) valuation, what happens to Present Value if the discount rate increases?', options: ['Present Value increases', 'Present Value decreases', 'Present Value stays identical', 'Cash flows double'], correctAnswer: 1, explanation: 'Higher discount rates reduce the present value of future cash flows.' },
      { questionText: 'What does a central bank typically do to cool high inflation?', options: ['Lower interest rates', 'Raise policy interest rates (tighten monetary policy)', 'Print unlimited currency', 'Eliminate bank reserves'], correctAnswer: 1, explanation: 'Higher interest rates curb borrowing and aggregate demand.' },
      { questionText: 'What is a Call Option?', options: ['An obligation to buy a bond', 'A contract giving the right, not obligation, to buy an asset at a strike price', 'A corporate dividend', 'A bank overdraft'], correctAnswer: 1, explanation: 'A call option grants the holder the right to buy the underlying asset.' },
      { questionText: 'What does the Sharpe Ratio measure?', options: ['Total revenue growth', 'Risk-adjusted return per unit of volatility', 'Debt-to-equity ratio', 'Dividend yield'], correctAnswer: 1, explanation: 'Sharpe Ratio = (Portfolio Return − Risk-Free Rate) / Standard Deviation.' },
      { questionText: 'What is an inverted yield curve often interpreted as?', options: ['Guaranteed hyper-growth', 'A potential leading indicator of economic recession', 'Zero default risk', 'Rising corporate taxes'], correctAnswer: 1, explanation: 'An inverted yield curve occurs when short-term yields exceed long-term yields.' },
      { questionText: 'In CAPM, what does Beta (β) measure?', options: ['Company profit margin', 'Systematic risk / sensitivity of an asset to overall market movements', 'Inflation rate', 'Book value'], correctAnswer: 1, explanation: 'Beta > 1 means the stock tends to move more volatilely than the market.' },
      { questionText: 'What is Free Cash Flow (FCF)?', options: ['Net Income + Dividends', 'Operating Cash Flow minus Capital Expenditures (CapEx)', 'Total Revenue', 'Cash borrowed from banks'], correctAnswer: 1, explanation: 'FCF is cash generated after accounting for capital expenditures.' },
      { questionText: 'What is moral hazard in economics?', options: ['Illegal insider trading', 'Taking greater risks because another party bears the cost of failure', 'High tariffs', 'Price ceiling'], correctAnswer: 1, explanation: 'Moral hazard arises when insulation from consequences encourages riskier behavior.' },
      { questionText: 'What is Enterprise Value (EV)?', options: ['Market Cap only', 'Market Cap + Total Debt − Cash & Cash Equivalents', 'Total Assets', 'Annual Revenue × 2'], correctAnswer: 1, explanation: 'EV represents the theoretical takeover price of an entire business.' },
    ],
  },
  // English & Literature (Easy, Medium, Hard)
  {
    title: 'English Grammar & Vocabulary',
    description: 'Parts of speech, synonyms, idioms, and everyday usage',
    categorySlug: 'english-literature',
    difficulty: 'easy',
    duration: 8,
    questions: [
      { questionText: 'Which word is a synonym for "abundant"?', options: ['Scarce', 'Plentiful', 'Empty', 'Tiny'], correctAnswer: 1, explanation: 'Abundant means existing in large quantities; plentiful.' },
      { questionText: 'Identify the adjective in: "The quick fox jumped."', options: ['The', 'quick', 'fox', 'jumped'], correctAnswer: 1, explanation: '"quick" describes the noun "fox", making it an adjective.' },
      { questionText: 'Choose the correctly spelled word:', options: ['Recieve', 'Receive', 'Receeve', 'Recive'], correctAnswer: 1, explanation: '"Receive" follows the "i before e, except after c" rule.' },
      { questionText: 'What is an antonym of "optimistic"?', options: ['Hopeful', 'Cheerful', 'Pessimistic', 'Bright'], correctAnswer: 2, explanation: 'Pessimistic is the opposite of optimistic.' },
      { questionText: 'Which punctuation mark ends a direct question?', options: ['Period (.)', 'Exclamation mark (!)', 'Question mark (?)', 'Comma (,)'], correctAnswer: 2, explanation: 'Direct questions end with a question mark.' },
      { questionText: 'What does the idiom "break the ice" mean?', options: ['Freeze water', 'Start a friendly conversation in an awkward situation', 'End a friendship', 'Drop a glass'], correctAnswer: 1, explanation: 'Breaking the ice eases tension and starts conversation.' },
      { questionText: 'Which pronoun correctly completes: "Between you and ___"?', options: ['I', 'me', 'myself', 'we'], correctAnswer: 1, explanation: 'Prepositions like "between" take object pronouns ("me").' },
      { questionText: 'What is a noun?', options: ['An action word', 'A word naming a person, place, thing, or idea', 'A describing word', 'A joining word'], correctAnswer: 1, explanation: 'Nouns name people, places, things, or concepts.' },
      { questionText: 'Choose the correct plural of "child":', options: ['childs', 'childes', 'children', 'childrens'], correctAnswer: 2, explanation: '"Children" is the irregular plural of "child".' },
      { questionText: 'What does "benevolent" mean?', options: ['Cruel', 'Kind and well-meaning', 'Loud', 'Careless'], correctAnswer: 1, explanation: 'Benevolent means charitable and kind.' },
    ],
  },
  {
    title: 'Literary Devices & Classic Authors',
    description: 'Metaphors, irony, poetry forms, and famous novels',
    categorySlug: 'english-literature',
    difficulty: 'medium',
    duration: 12,
    questions: [
      { questionText: 'What literary device compares two unlike things using "like" or "as"?', options: ['Metaphor', 'Simile', 'Alliteration', 'Hyperbole'], correctAnswer: 1, explanation: 'A simile uses "like" or "as" to make a comparison.' },
      { questionText: 'Who wrote the dystopian novel "1984"?', options: ['Aldous Huxley', 'George Orwell', 'Ray Bradbury', 'H.G. Wells'], correctAnswer: 1, explanation: 'George Orwell published "1984" in 1949.' },
      { questionText: 'How many lines does a traditional Shakespearean sonnet have?', options: ['10', '12', '14', '16'], correctAnswer: 2, explanation: 'A sonnet consists of 14 lines, usually in iambic pentameter.' },
      { questionText: 'What is "personification"?', options: ['Exaggerating wildly', 'Giving human traits to non-human things', 'Repeating consonant sounds', 'Using a pseudonym'], correctAnswer: 1, explanation: 'Personification attributes human qualities to animals, objects, or ideas.' },
      { questionText: 'Who wrote "Pride and Prejudice"?', options: ['Charlotte Brontë', 'Emily Brontë', 'Jane Austen', 'Mary Shelley'], correctAnswer: 2, explanation: 'Jane Austen published Pride and Prejudice in 1813.' },
      { questionText: 'What is "dramatic irony"?', options: ['A loud argument on stage', 'When the audience knows something crucial that characters do not', 'A funny pun', 'A sad ending'], correctAnswer: 1, explanation: 'Dramatic irony builds tension when viewers know hidden facts.' },
      { questionText: 'Who is the author of "To Kill a Mockingbird"?', options: ['Harper Lee', 'Toni Morrison', 'John Steinbeck', 'F. Scott Fitzgerald'], correctAnswer: 0, explanation: 'Harper Lee won the Pulitzer Prize for To Kill a Mockingbird.' },
      { questionText: 'What is "alliteration"?', options: ['Rhyming end words', 'Repetition of initial consonant sounds in nearby words', 'Contradictory terms together', 'Referencing mythology'], correctAnswer: 1, explanation: 'Alliteration repeats initial sounds (e.g., "Peter Piper picked...").' },
      { questionText: 'Who wrote "The Odyssey" and "The Iliad"?', options: ['Virgil', 'Sophocles', 'Homer', 'Euripides'], correctAnswer: 2, explanation: 'The Greek epics The Iliad and The Odyssey are attributed to Homer.' },
      { questionText: 'What is an "oxymoron"?', options: ['A long monologue', 'A figure of speech combining contradictory terms like "bittersweet"', 'A subtle hint', 'A 3-line poem'], correctAnswer: 1, explanation: 'An oxymoron pairs opposing words together.' },
    ],
  },
  {
    title: 'Rhetoric, Linguistics & World Literature',
    description: 'Advanced literary theory, syntax, and global classics',
    categorySlug: 'english-literature',
    difficulty: 'hard',
    duration: 15,
    questions: [
      { questionText: 'Which meter consists of an unstressed syllable followed by a stressed syllable (da-DUM)?', options: ['Trochee', 'Iamb', 'Dactyl', 'Anapest'], correctAnswer: 1, explanation: 'An iamb is unstressed-stressed, as in iambic pentameter.' },
      { questionText: 'Who wrote "One Hundred Years of Solitude", a landmark of magical realism?', options: ['Jorge Luis Borges', 'Gabriel García Márquez', 'Isabel Allende', 'Pablo Neruda'], correctAnswer: 1, explanation: 'Gabriel García Márquez published One Hundred Years of Solitude in 1967.' },
      { questionText: 'What is "synecdoche"?', options: ['Using a part to represent the whole (e.g., "all hands on deck")', 'Repeating a word at the end of clauses', 'A play on homophones', 'Switching narrative POV'], correctAnswer: 0, explanation: 'Synecdoche substitutes a part for the whole (or vice versa).' },
      { questionText: 'In linguistics, what does "pragmatics" study?', options: ['Word spelling only', 'How context contributes to meaning in communication', 'Vocal cord anatomy', 'Alphabet origins'], correctAnswer: 1, explanation: 'Pragmatics examines implied meaning in real conversational context.' },
      { questionText: 'Who wrote "Crime and Punishment"?', options: ['Leo Tolstoy', 'Anton Chekhov', 'Fyodor Dostoevsky', 'Nikolai Gogol'], correctAnswer: 2, explanation: 'Fyodor Dostoevsky published Crime and Punishment in 1866.' },
      { questionText: 'What is "anaphora" in rhetoric?', options: ['Ending sentences identically', 'Repeating a word or phrase at the start of successive clauses', 'Reversing word order', 'Asking a question and answering it'], correctAnswer: 1, explanation: 'Anaphora repeats opening phrases (e.g., "I have a dream...").' },
      { questionText: 'Which modernist novel by James Joyce takes place on a single day (June 16, 1904) in Dublin?', options: ['Dubliners', 'Ulysses', 'Finnegans Wake', 'A Portrait of the Artist'], correctAnswer: 1, explanation: 'Ulysses chronicles Leopold Bloom’s day in Dublin.' },
      { questionText: 'What is a "bildungsroman"?', options: ['A detective mystery', 'A coming-of-age novel tracking moral and psychological growth', 'A historical play', 'A collection of fables'], correctAnswer: 1, explanation: 'A bildungsroman focuses on a protagonist’s formative journey to maturity.' },
      { questionText: 'What is "chiasmus"?', options: ['Repeating sounds', 'Reversing grammatical structures in successive phrases (ABBA)', 'Omitting conjunctions', 'A tragic flaw'], correctAnswer: 1, explanation: 'Chiasmus mirrors structures in reverse, like "Ask not what your country can do for you..."' },
      { questionText: 'Who wrote the tragic flaw (hamartia) theory of tragedy in "Poetics"?', options: ['Plato', 'Aristotle', 'Socrates', 'Horace'], correctAnswer: 1, explanation: 'Aristotle analyzed tragedy and hamartia in his treatise Poetics.' },
    ],
  },
];

export async function seedIfEmpty() {
  const existingCategories = await Category.countDocuments();
  if (existingCategories > 0) return;

  console.log('Database is empty, seeding initial QuizMaster data...');
  await runSeed();
}

async function runSeed() {
  // Clear existing data
  await User.deleteMany({});
  await Category.deleteMany({});
  await Quiz.deleteMany({});
  await Question.deleteMany({});

  // Create admin user
  const admin = await User.create({
    name: 'Admin',
    email: 'admin@quizmaster.com',
    password: 'admin123',
    role: 'admin',
  });

  // Create demo user
  await User.create({
    name: 'Demo User',
    email: 'demo@quizmaster.com',
    password: 'demo123',
    role: 'user',
  });

  // Create categories
  const createdCategories = {};
  for (const cat of categories) {
    const created = await Category.create(cat);
    createdCategories[cat.slug] = created;
  }

  // Create quizzes and questions
  const allQuizzes = [...quizzesData, ...extraTechQuizzes, ...extraGeneralQuizzes];
  let totalQuizzes = 0;
  let totalQuestions = 0;

  for (const quizData of allQuizzes) {
    const category = createdCategories[quizData.categorySlug];
    if (!category) continue;

    const quiz = await Quiz.create({
      title: quizData.title,
      description: quizData.description,
      category: category._id,
      difficulty: quizData.difficulty,
      duration: quizData.duration,
      questionCount: quizData.questions.length,
      createdBy: admin._id,
      tags: [category.name.toLowerCase(), quizData.difficulty],
    });

    const questionDocs = quizData.questions.map((q, index) => ({
      quiz: quiz._id,
      questionText: q.questionText,
      options: q.options,
      correctAnswer: q.correctAnswer,
      explanation: q.explanation || '',
      order: index,
    }));

    await Question.insertMany(questionDocs);
    await Category.findByIdAndUpdate(category._id, { $inc: { quizCount: 1 } });

    totalQuizzes++;
    totalQuestions += quizData.questions.length;
  }

  console.log(`✅ Seeded ${Object.keys(createdCategories).length} categories, ${totalQuizzes} quizzes, ${totalQuestions} questions`);
}

async function seedDatabase() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');
    await runSeed();
    console.log('Admin: admin@quizmaster.com / admin123 | Demo: demo@quizmaster.com / demo123');
    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
}

const __filename = fileURLToPath(import.meta.url);
if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(__filename)) {
  seedDatabase();
}
