window.STUDY_DATA = {
  meta: {
    course: "SDEV 117",
    title: "SDEV 117 Final Study Studio",
    groundingPolicy: "Every lesson, definition, example, flashcard, and quiz rationale is derived strictly from the 6 attached lecture PDFs and the SDEV 117 Final Study Guide webpage."
  },
  sources: [
    {
      id: "pdf-5",
      shortLabel: "PDF 5: Arrays & Objects",
      title: "Arrays & Objects Lecture Slides",
      type: "PDF",
      pages: "26 pages",
      scope: "Declaring arrays, indexing, Array.length, data types, for/for-of/forEach loops, push/pop, object literal notation, properties, methods, this, nested objects, bracket access."
    },
    {
      id: "pdf-6",
      shortLabel: "PDF 6: The DOM",
      title: "The Document Object Model (DOM) Lecture Slides",
      type: "PDF",
      pages: "9 pages",
      scope: "DOM tree & family terminology, selecting one/many elements, NodeList/HTMLCollection, style property, innerHTML/innerText/textContent, HTML attributes, classList/className, createElement/appendChild/insertBefore, DOM traversal."
    },
    {
      id: "pdf-4",
      shortLabel: "PDF 4: Events",
      title: "JavaScript Events & Event Handling Lecture Slides",
      type: "PDF",
      pages: "7 pages",
      scope: "Event terms, on* properties vs addEventListener(), event parameter, event.target, event.preventDefault(), window.onload, setTimeout/setInterval, focus/mouse/key events, KeyBoardEvent, event.key, event bubbling, event.stopPropagation()."
    },
    {
      id: "pdf-3",
      shortLabel: "PDF 3: Async, JSON, HTTP & APIs",
      title: "Asynchronous Programming, JSON, HTTP & Web APIs Slides",
      type: "PDF",
      pages: "21 pages",
      scope: "Synchronous vs asynchronous execution, event-based & HTTP requests (XMLHttpRequest/AJAX, Fetch API, Axios.js), 4 Fetch API steps, JSON, JSON.stringify/parse, HTTP requests/responses/verbs, browser network tab, Web APIs, endpoints, API keys, Cat API."
    },
    {
      id: "pdf-2",
      shortLabel: "PDF 2: Forms & Regex",
      title: "Web Forms, Validation & Regular Expressions Slides",
      type: "PDF",
      pages: "22 pages",
      scope: "HTML5 built-in validation attributes, reading text fields, dropdowns, radio buttons, checkboxes, manual validation steps, document.forms, regex literals & RegExp objects, RegExp.test(), special characters, character classes, multiplicities, subgroups, pipe |, Debuggex."
    },
    {
      id: "pdf-1",
      shortLabel: "PDF 1: Modern JS & Tools",
      title: "JavaScript History, ES6, Tools & Industry Outlook Slides",
      type: "PDF",
      pages: "10 pages (pp. 1–9)",
      scope: "ECMAScript versions (ES1–ES6), ES6 features, arrow/lambda functions, ES6+ yearly cadence, popular JS tools (React, Angular, Vue, jQuery, Node, Express, TypeScript), Node.js, React JS, data-driven websites, distributed web applications."
    },
    {
      id: "web-guide",
      shortLabel: "Final Study Guide",
      title: "Study Guide - Final (public.projectmindforge.com)",
      type: "Webpage",
      pages: "8 assessment sections",
      url: "https://public.projectmindforge.com/work/classes/117/assessments/final/guide",
      scope: "Preparation questions and code exercises covering Objects, Arrays, DOM Traversal & Manipulation, Event Handling, Web APIs & Asynchronous JavaScript, Web Forms & Validation, Regular Expressions, and Looking Forward: Node.js."
    }
  ],
  modules: [
    {
      id: "mod-arrays",
      order: 1,
      title: "Arrays",
      citation: "PDF 5: Arrays & Objects (pp. 1–10) · Final Study Guide (Arrays)"
    },
    {
      id: "mod-objects",
      order: 2,
      title: "Objects",
      citation: "PDF 5: Arrays & Objects (pp. 10–25) · Final Study Guide (Objects)"
    },
    {
      id: "mod-dom",
      order: 3,
      title: "DOM Traversal & Manipulation",
      citation: "PDF 6: The DOM (pp. 1–9) · Final Study Guide (DOM)"
    },
    {
      id: "mod-events",
      order: 4,
      title: "Event Handling",
      citation: "PDF 4: Events (pp. 1–7) · Final Study Guide (Event Handling)"
    },
    {
      id: "mod-async-apis",
      order: 5,
      title: "Web APIs & Asynchronous JS",
      citation: "PDF 3: Async, JSON, HTTP & APIs (pp. 1–21) · Final Study Guide (Web APIs)"
    },
    {
      id: "mod-forms",
      order: 6,
      title: "Web Forms & Validation",
      citation: "PDF 2: Forms & Regex (pp. 1–9) · Final Study Guide (Web Forms)"
    },
    {
      id: "mod-regex",
      order: 7,
      title: "Regular Expressions",
      citation: "PDF 2: Forms & Regex (pp. 9–22) · Final Study Guide (Regex)"
    },
    {
      id: "mod-modern-js",
      order: 8,
      title: "Modern JS, Tools & Node.js",
      citation: "PDF 1: Modern JS & Tools (pp. 1–9) · Final Study Guide (Node.js)"
    }
  ],
  concepts: [
    {
      id: "arrays-fundamentals",
      moduleId: "mod-arrays",
      title: "Declaring Arrays, Indexing, Length & Data Types",
      summary: "How JavaScript arrays group elements under one variable, how they are declared and indexed, how Array.length works, and what data type an array has.",
      citations: ["PDF 5: Arrays & Objects · pp. 1–5", "Final Study Guide · Arrays Q1–Q6"],
      explanations: [
        {
          heading: "What a JavaScript Array Is",
          body: "An array is a data structure that allows the developer to group together several elements under a single variable. A JavaScript array has three core properties:",
          bullets: [
            "Index-based access: elements are stored and retrieved based on a positional value called an index.",
            "length property: the size of an array is accessible using the length property.",
            "Mutable: elements can be added or removed from an array after its declaration."
          ],
          citation: "PDF 5 · pp. 1–2"
        },
        {
          heading: "Declaring Arrays & Mixed Types",
          body: "Arrays can be declared in two ways: using square bracket notation or using the constructor method on the Array type. The data types of elements in an array are not required to be the same.",
          citation: "PDF 5 · p. 2"
        },
        {
          heading: "Zero-Based Indexing, Reassignment & Array.length",
          body: "Each element in an array is given a zero-based position called an index, falling in the range [0, arr.length - 1]. Square brackets target a single element by index, and elements can be reassigned using an index (which replaces the existing element). The number of elements is accessed via Array.length, which is a property and NOT a function.",
          citation: "PDF 5 · pp. 2–4, 6"
        },
        {
          heading: "Array Data Type",
          body: "The data type of an array in JavaScript is an object (there is no separate array data type, so typeof myArray returns \"object\"). Each individual element in an array has its own data type depending on the contents at that index.",
          citation: "PDF 5 · p. 5 · Final Study Guide · Arrays Q5"
        }
      ],
      keyTerms: [
        {
          term: "Index",
          definition: "A zero-based positional value used to store, retrieve, or reassign an element in an array.",
          syntax: "arr[0]",
          citation: "PDF 5 · pp. 1, 3"
        },
        {
          term: "Array.length",
          definition: "Property returning the number of elements in an array. It is a property, not a function.",
          syntax: "myArray.length",
          citation: "PDF 5 · p. 4"
        },
        {
          term: "Mutable",
          definition: "Elements can be added to or removed from an array after its declaration.",
          citation: "PDF 5 · p. 2"
        },
        {
          term: "Array Data Type",
          definition: "Arrays have the object data type; there is no array data type in JavaScript.",
          syntax: "typeof myArray === \"object\"",
          citation: "PDF 5 · p. 5"
        }
      ],
      examples: [
        {
          title: "Valid vs. Invalid Array Declarations (Study Guide)",
          code: "let address = [1000, \"1st lane\", \"Seattle\", \"WA\", 98999];\nlet numbers = new Array(100, 20, 18, 42);\nlet mealsInvalid = {\"steak & potatoes\", \"fish & chips\", \"Spaghetti\"};",
          note: "address uses square bracket notation with mixed types (valid) and numbers uses the Array constructor (valid). Curly braces {} cannot declare an array.",
          citation: "Final Study Guide · Arrays Q1 · PDF 5 · p. 2"
        },
        {
          title: "Off-by-One Replacement Bug (Study Guide)",
          code: "let prices = [.99, 2.59, 3.99];\nlet newPrice = 9.99;\nprices[prices.length] = newPrice;",
          note: "Valid indices fall in [0, arr.length - 1], so the last element is at prices[prices.length - 1] (index 2). Using prices[prices.length] (index 3) does not replace 3.99.",
          citation: "Final Study Guide · Arrays Q3 · PDF 5 · pp. 3–4, 6"
        }
      ],
      guidePrompts: [
        {
          question: "Study Guide Arrays Q2: Which is the correct way to access array length: myArray.length, myArray.length(), myArray.size, or myArray.size()?",
          answer: "myArray.length. PDF 5 p. 4 explicitly notes that Array.length is a property, NOT a function.",
          citation: "Final Study Guide · Arrays Q2 · PDF 5 · p. 4"
        },
        {
          question: "Study Guide Arrays Q4: True or false — given an array where array.length = 50, it is possible to assign a value at an index outside the range [0, 49].",
          answer: "PDF 5 notes that indices of an array fall in [0, arr.length - 1] (p. 6) and arrays are mutable (p. 2), but does not explicitly discuss sparse assignment beyond length - 1 in the slide text.",
          unverifiedInSlides: true,
          citation: "Final Study Guide · Arrays Q4"
        }
      ]
    },
    {
      id: "arrays-iteration-methods",
      moduleId: "mod-arrays",
      title: "Looping Over Arrays, push() & pop()",
      summary: "Iterating over arrays with traditional for loops, for-of loops, and forEach(), plus mutating the end of an array with push() and pop().",
      citations: ["PDF 5: Arrays & Objects · pp. 5–10", "Final Study Guide · Arrays Q7–Q9"],
      explanations: [
        {
          heading: "Traditional for Loops",
          body: "Because array indices fall in the range [0, arr.length - 1], we often use for-loops to iterate over arrays. Each element is accessed by using the loop indexer as the current index of the array.",
          citation: "PDF 5 · p. 6"
        },
        {
          heading: "The for-of Loop",
          body: "The for-of loop simplifies array iteration compared to traditional methods like the for (let i...) loop. It executes a block of code for each element in the array.",
          citation: "PDF 5 · p. 7"
        },
        {
          heading: "The forEach() Method",
          body: "JavaScript also provides a forEach() method that can be passed an anonymous function which is called on all objects/elements in an array.",
          citation: "PDF 5 · p. 8"
        },
        {
          heading: "Adding and Removing at the End: push() & pop()",
          body: "Two built-in array methods modify the end (top-most index) of an array:",
          bullets: [
            "push(): adds new elements to the end (top-most index) of the array, increasing the array length by one.",
            "pop(): removes an element at the end (top-most index) of the array, decreasing the array length by one."
          ],
          citation: "PDF 5 · pp. 8–10"
        }
      ],
      keyTerms: [
        {
          term: "for (let i...)",
          definition: "Traditional index-based loop iterating across indices [0, arr.length - 1].",
          syntax: "for (let i = 0; i < arr.length; i++) { ... }",
          citation: "PDF 5 · pp. 6–7"
        },
        {
          term: "for...of",
          definition: "Simplified array loop that executes a block of code for each element in the array.",
          syntax: "for (let item of arr) { ... }",
          citation: "PDF 5 · p. 7"
        },
        {
          term: "forEach()",
          definition: "Array method that accepts an anonymous function and calls it on every element in the array.",
          syntax: "arr.forEach(v => { ... });",
          citation: "PDF 5 · p. 8 · Final Study Guide · Arrays Q8"
        },
        {
          term: "push() / pop()",
          definition: "push() adds to the end (length + 1); pop() removes from the end (length - 1).",
          syntax: "arr.push(value); arr.pop();",
          citation: "PDF 5 · pp. 8–10"
        }
      ],
      examples: [
        {
          title: "Tracing forEach() with an Arrow Function (Study Guide)",
          code: "let array = [1, 2, 3, 4];\nfoo(array);\n\nfunction foo(input) {\n    input.forEach(v => {\n        console.log(v ** 2);\n    });\n}",
          note: "Calls the arrow function on each element (1, 2, 3, 4), logging 1, 4, 9, and 16.",
          citation: "Final Study Guide · Arrays Q8 · PDF 5 · p. 8"
        },
        {
          title: "Printing Every Element with for and for...of",
          code: "for (let i = 0; i < arr.length; i++) {\n    console.log(arr[i]);\n}\n\nfor (let item of arr) {\n    console.log(item);\n}",
          note: "Matches the two loop styles requested on the Final Study Guide.",
          citation: "Final Study Guide · Arrays Q9 · PDF 5 · pp. 6–7"
        }
      ],
      guidePrompts: [
        {
          question: "Study Guide Arrays Q7: Fill in the blanks — add a new element to the end vs. remove the last element.",
          answer: "push() adds a new element to the end of an array; pop() removes the last element from an array.",
          citation: "Final Study Guide · Arrays Q7 · PDF 5 · pp. 8–10"
        }
      ]
    },
    {
      id: "objects-literals-properties",
      moduleId: "mod-objects",
      title: "Object Literal Notation, Properties & REPL Console",
      summary: "Defining JavaScript objects with properties and methods, accessing properties with dot-notation, and exploring objects in the REPL console.",
      citations: ["PDF 5: Arrays & Objects · pp. 10–15", "Final Study Guide · Objects Q1, Q3"],
      explanations: [
        {
          heading: "Two Parts of a JavaScript Object",
          body: "JavaScript provides object literal notation to define complex objects. JavaScript objects have two parts, and both are accessed using dot-notation:",
          bullets: [
            "Properties: variables attached to the object, representing an attribute of the object.",
            "Methods: functions attached to the object, representing actions performed on the object."
          ],
          citation: "PDF 5 · pp. 10–11"
        },
        {
          heading: "Property Data Types & Behavior",
          body: "Each property can hold a different data type, including numbers, strings, booleans, nested arrays, and nested objects. A property on an object behaves like every other variable: you can use typeof to check its type, print it to the console or add it to a web page, use it in a loop, or use it in an if-statement.",
          citation: "PDF 5 · pp. 11–12"
        },
        {
          heading: "Viewing Objects on the REPL Console",
          body: "If you are unsure what type of object you are dealing with, printing the object to the REPL console allows you to explore the object. Opening the object reveals its properties, including nested arrays or objects.",
          citation: "PDF 5 · pp. 12–14"
        }
      ],
      keyTerms: [
        {
          term: "Properties",
          definition: "Variables attached to an object representing attributes of the object.",
          citation: "PDF 5 · p. 10"
        },
        {
          term: "Methods",
          definition: "Functions attached to an object representing actions performed on the object.",
          citation: "PDF 5 · p. 11"
        },
        {
          term: "Dot-Notation",
          definition: "Standard syntax used to access both properties and methods on an object.",
          syntax: "objectName.propertyName",
          citation: "PDF 5 · p. 11"
        }
      ],
      examples: [
        {
          title: "Valid vs. Invalid Object Creation Segments (Study Guide)",
          code: "let dog1 = new Object();\ndog1.name = \"fluffy\";\ndog1.eat = function(food) { console.log(this.name + \" ate \" + food); };\n\nlet dog2 = {};\ndog2['name'] = \"fluffy\";\ndog2['eat'] = function(food) { console.log(this.name + \" ate \" + food); };\n\nlet dog3 = {\n    name: \"fluffy\",\n    eat: function(food) { console.log(this.name + \" ate \" + food); }\n};",
          note: "All three above are valid. Writing name = \"fluffy\" with an equals sign inside curly braces { ... } is invalid because object literals separate keys and values with a colon (:).",
          citation: "Final Study Guide · Objects Q1 · PDF 5 · pp. 10–11, 24"
        },
        {
          title: "Practice Object Structure (Book & Movie Review)",
          code: "const review = {\n    username: \"coder117\",\n    rating: 5,\n    favorited: true,\n    text: \"Great pacing and characters.\"\n};",
          note: "PDF 5 p. 14 asks for a book object (title, author, pages, synopsis, format, array of genres); Study Guide Objects Q3 asks for a movie review object with string, number, and boolean properties.",
          citation: "PDF 5 · p. 14 · Final Study Guide · Objects Q3"
        }
      ],
      guidePrompts: [
        {
          question: "Study Guide Objects Q1: Which of the four dog code segments will NOT successfully create a JavaScript object?",
          answer: "The third segment fails because it writes name = \"fluffy\" instead of name: \"fluffy\" inside the object literal.",
          citation: "Final Study Guide · Objects Q1"
        }
      ]
    },
    {
      id: "objects-methods-this",
      moduleId: "mod-objects",
      title: "Functions vs. Methods & The \"this\" Keyword",
      summary: "Distinguishing global functions from object methods, defining methods with anonymous functions, and applying the strict rule for using this.",
      citations: ["PDF 5: Arrays & Objects · pp. 15–20", "Final Study Guide · Objects Q2, Q5"],
      explanations: [
        {
          heading: "Function vs. Method",
          body: "The terms function and method are often used interchangeably because they describe the same idea under different contexts:",
          bullets: [
            "Function: A named section of code that can be repeatedly executed, defined directly within the global space of a script (i.e., outside of objects or other functions).",
            "Method: A function that is defined within an object."
          ],
          citation: "PDF 5 · pp. 15–17"
        },
        {
          heading: "Methods Use Anonymous Functions",
          body: "Methods are typically defined with anonymous functions directly within the object definition. Afterward, they are referenced using the name of the property they are assigned to.",
          citation: "PDF 5 · pp. 17–18"
        },
        {
          heading: "The Keyword \"this\" & Mandatory Rule",
          body: "Inside of a method, the keyword this represents the object the method was called upon. Rule: You must use the keyword \"this\" to access any property or method within a method.",
          citation: "PDF 5 · pp. 18–19"
        }
      ],
      keyTerms: [
        {
          term: "Function",
          definition: "A named section of code defined directly in the global space of a script (outside objects or other functions).",
          citation: "PDF 5 · p. 16"
        },
        {
          term: "Method",
          definition: "A function defined within an object, typically using an anonymous function assigned to a property.",
          syntax: "printBook: function() { ... }",
          citation: "PDF 5 · pp. 17–19"
        },
        {
          term: "this",
          definition: "Inside a method, represents the object the method was called upon. Required to access any property or method within a method.",
          syntax: "this.title",
          citation: "PDF 5 · pp. 18–19"
        }
      ],
      examples: [
        {
          title: "Method Accessing Object Properties with this",
          code: "let dog = {\n    name: \"fluffy\",\n    eat: function(food) {\n        console.log(this.name + \" ate \" + food);\n    }\n};",
          note: "Inside eat, this.name references the name property of the dog object upon which eat() is called.",
          citation: "Final Study Guide · Objects Q1 · PDF 5 · pp. 17–19"
        }
      ],
      guidePrompts: [
        {
          question: "Study Guide Objects Q2: When a function is included inside an object, we call it a ___. What terminology does this follow?",
          answer: "Method (PDF 5 p. 17). PDF 5 pp. 15–17 contrasts function (global space) vs. method (inside an object); if your instructor referenced a specific paradigm name in lecture, check your class notes.",
          citation: "Final Study Guide · Objects Q2 · PDF 5 · pp. 15–17"
        },
        {
          question: "Study Guide Objects Q5: What is the this keyword used for when working with objects in JavaScript?",
          answer: "Inside a method, this represents the object the method was called upon and must be used to access any property or method of that object from within the method.",
          citation: "Final Study Guide · Objects Q5 · PDF 5 · pp. 18–19"
        }
      ]
    },
    {
      id: "objects-nested-brackets",
      moduleId: "mod-objects",
      title: "Nested Objects & Square-Bracket Property Access",
      summary: "Nesting objects inside objects, chaining dot-notation, naming properties with spaces using quotes, and accessing properties via square brackets.",
      citations: ["PDF 5: Arrays & Objects · pp. 21–25", "Final Study Guide · Objects Q4, Q6"],
      explanations: [
        {
          heading: "Declaring & Accessing Nested Objects",
          body: "Objects can be nested within another object using curly { } brackets to declare a nested object as a property. Accessing properties of nested objects requires using further dots with dot-notation (for example, myObject.innerObject.property).",
          citation: "PDF 5 · pp. 21–22"
        },
        {
          heading: "Property Names with Spaces",
          body: "Property names cannot by default contain spaces. Surrounding the property name in quotes allows spaces in the name.",
          citation: "PDF 5 · pp. 22–23"
        },
        {
          heading: "Square-Bracket Property Access",
          body: "Properties with spaces cannot be accessed using dot-notation. Instead, you can access properties using square brackets. This is similar to accessing array elements by index, except the integer position is replaced with the property name.",
          citation: "PDF 5 · pp. 23–24"
        }
      ],
      keyTerms: [
        {
          term: "Nested Object Access",
          definition: "Chaining additional dots in dot-notation to reach properties inside nested objects.",
          syntax: "myObject.innerObject.property",
          citation: "PDF 5 · p. 22"
        },
        {
          term: "Quoted Property Names",
          definition: "Wrapping a property name in quotes permits spaces in the name.",
          citation: "PDF 5 · p. 23"
        },
        {
          term: "Square-Bracket Access",
          definition: "Required for property names containing spaces (and valid for regular property names too), replacing an array index with the property name string.",
          syntax: "song[\"album\"][\"coverArt\"][\"small\"]",
          citation: "PDF 5 · pp. 23–24 · Final Study Guide · Objects Q6"
        }
      ],
      examples: [
        {
          title: "Accessing Nested Objects & Arrays in movie (Study Guide)",
          code: "let movie = {\n    title: \"The Fellowship of the Ring\",\n    length: 178,\n    director: { fName: \"Peter\", lName: \"Jackson\" },\n    actors: [\"Elijah Wood\", \"Liv Tyler\", \"Christopher Lee\"],\n    story: { genre: \"Fantasy\", synopsis: \"There was a Hobbit...\" }\n};\n\nmovie.length\nmovie.story.genre\nmovie.actors[0]\nmovie.director.fName + \" \" + movie.director.lName",
          note: "Demonstrates direct property access, nested object chaining, and zero-based indexing into a nested array.",
          citation: "Final Study Guide · Objects Q4 · PDF 5 · pp. 3, 21–22"
        },
        {
          title: "Dot vs. Bracket Access on song (Study Guide)",
          code: "song.album.coverArt.small\nsong[\"album\"][\"coverArt\"][\"small\"]\nsong[\"album\"][\"coverArt\"].small",
          note: "All three expressions validly access the nested small cover art property.",
          citation: "Final Study Guide · Objects Q6 · PDF 5 · pp. 22, 24"
        }
      ],
      guidePrompts: [
        {
          question: "Study Guide Objects Q6: Which of the three expressions correctly access small cover art in song?",
          answer: "All three work: dot notation (song.album.coverArt.small), bracket notation (song[\"album\"][\"coverArt\"][\"small\"]), and mixed notation (song[\"album\"][\"coverArt\"].small).",
          citation: "Final Study Guide · Objects Q6 · PDF 5 · pp. 22–24"
        }
      ]
    },
    {
      id: "dom-tree-selection",
      moduleId: "mod-dom",
      title: "The DOM Tree, Element Selection & Array-Like Structures",
      summary: "How page elements form the Document Object Model tree, selecting single or multiple elements via document methods, and working with NodeList and HTMLCollection.",
      citations: ["PDF 6: The DOM · pp. 1–3", "Final Study Guide · DOM Q5"],
      explanations: [
        {
          heading: "The Document Object Model (DOM) & Family Terminology",
          body: "Elements on a page are assembled into a tree-like structure called the Document Object Model (DOM), where an element can be selected based on its position. Elements in the DOM are called elements or nodes and are described using family-tree terminology: Parent & children, Ancestors & descendants, and Siblings.",
          citation: "PDF 6 · pp. 1–2"
        },
        {
          heading: "Selecting One DOM Element",
          body: "Using the document object, you can retrieve a single element with:",
          bullets: [
            "getElementById(): retrieves an element by id.",
            "querySelector(): retrieves an element by a CSS selector."
          ],
          citation: "PDF 6 · p. 2"
        },
        {
          heading: "Selecting Many DOM Elements",
          body: "Using the document object, you can select multiple elements with:",
          bullets: [
            "querySelectorAll(): selects a group of elements using a CSS selector.",
            "getElementsByTagName(): selects a group of elements by tag type.",
            "getElementsByClassName(): selects a group of elements that share a CSS class."
          ],
          citation: "PDF 6 · p. 2"
        },
        {
          heading: "Array-Like Structures: NodeList & HTMLCollection",
          body: "Methods that return multiple elements from the DOM return either a NodeList or an HTMLCollection. Both structures behave like an array: they provide access to elements by index, have a length property, and use square-bracket notation.",
          citation: "PDF 6 · pp. 2–3"
        }
      ],
      keyTerms: [
        {
          term: "DOM (Document Object Model)",
          definition: "Tree-like structure assembling elements (or nodes) on a page.",
          citation: "PDF 6 · p. 1"
        },
        {
          term: "getElementById() / querySelector()",
          definition: "document methods to select a single DOM element (by id or by CSS selector).",
          syntax: "document.getElementById(\"id\") / document.querySelector(\".cls\")",
          citation: "PDF 6 · p. 2"
        },
        {
          term: "querySelectorAll() / getElementsByTagName() / getElementsByClassName()",
          definition: "document methods that select multiple elements (by CSS selector, tag type, or shared CSS class).",
          citation: "PDF 6 · p. 2"
        },
        {
          term: "NodeList & HTMLCollection",
          definition: "Array-like structures returned by multi-element DOM methods; both support index access, length property, and square-bracket notation.",
          citation: "PDF 6 · pp. 2–3"
        }
      ],
      examples: [
        {
          title: "Selecting Multiple Elements with querySelectorAll() (Study Guide)",
          code: "let paragraphs = document.querySelectorAll(\"p\");\nlet importantItems = document.querySelectorAll(\".important\");\nlet inputs = document.querySelectorAll(\"input\");",
          note: "Each returns a collection whose elements can be accessed by index or iterated over.",
          citation: "Final Study Guide · DOM Q5 · PDF 6 · pp. 2–3"
        }
      ],
      guidePrompts: []
    },
    {
      id: "dom-styles-text-attrs-classes",
      moduleId: "mod-dom",
      title: "Modifying Styles, Text, HTML Attributes & CSS Classes",
      summary: "Dynamically updating inline styles, reading/writing element text, getting/setting attributes, and toggling CSS classes with classList and className.",
      citations: ["PDF 6: The DOM · pp. 3–5", "Final Study Guide · DOM Q5, Q7"],
      explanations: [
        {
          heading: "Changing Styles with the style Property",
          body: "Styles can be applied using the element.style property. Two key format rules apply:",
          bullets: [
            "Styles that are dash-formatted in CSS become camelCase in JavaScript (e.g., fontSize).",
            "All styles are declared as strings regardless of contents."
          ],
          citation: "PDF 6 · p. 3"
        },
        {
          heading: "Changing & Reading Text",
          body: "Three properties can both assign and return nested content within an element:",
          bullets: [
            "innerHTML: assigns / returns text content AND html content.",
            "innerText: assigns / returns text content, while following text formatting.",
            "textContent: assigns / returns text content, while ignoring text formatting."
          ],
          citation: "PDF 6 · p. 4"
        },
        {
          heading: "Changing HTML Attributes",
          body: "HTML attributes can be dynamically modified using setAttribute(name, value) to assign a new value, getAttribute(name) to retrieve an attribute value, or directly assigning element.propertyName = value.",
          citation: "PDF 6 · p. 4"
        },
        {
          heading: "Changing CSS Classes Dynamically",
          body: "Two properties manage an element's CSS classes:",
          bullets: [
            "element.classList: returns a DOMTokenList representing the contents of the element's class attribute (supports methods like add() and remove()).",
            "element.className: retrieves or sets an element's class attribute as a string."
          ],
          citation: "PDF 6 · p. 5"
        }
      ],
      keyTerms: [
        {
          term: "element.style",
          definition: "Applies CSS styles using camelCase property names and string values.",
          syntax: "element.style.fontSize = \"1.2 em\";",
          citation: "PDF 6 · p. 3"
        },
        {
          term: "innerHTML / innerText / textContent",
          definition: "innerHTML includes HTML; innerText follows formatting; textContent ignores formatting.",
          citation: "PDF 6 · p. 4"
        },
        {
          term: "setAttribute() / getAttribute()",
          definition: "Methods to assign or retrieve HTML attribute values dynamically.",
          syntax: "el.setAttribute(\"src\", \"images/1.png\");",
          citation: "PDF 6 · pp. 4–5"
        },
        {
          term: "classList / className",
          definition: "classList returns a DOMTokenList (add/remove); className handles the class attribute as a string.",
          syntax: "myElement.classList.add(\"foo\");",
          citation: "PDF 6 · p. 5"
        },
        {
          term: "Math.random() & Math.floor()",
          definition: "Math.random() generates a number in [0, 1); Math.floor() rounds a number down to the next lower integer.",
          citation: "PDF 6 · p. 5"
        }
      ],
      examples: [
        {
          title: "Styles & CSS Classes Directly from Slides",
          code: "element.style.color = \"rgb(100, 22, 39)\";\nelement.style.fontSize = \"1.2 em\";\n\nmyElement.classList.add(\"foo\");\nmyElement.classList.remove(\"bar\");\nmyElement.className = \"highlight\";",
          note: "Dash-formatted CSS properties use camelCase, and classList lets you add or remove individual classes.",
          citation: "PDF 6 · pp. 3, 5"
        },
        {
          title: "Updating Paragraphs, .important Elements, and Inputs (Study Guide)",
          code: "for (let p of document.querySelectorAll(\"p\")) {\n    p.style.backgroundColor = \"yellow\";\n}\nfor (let el of document.querySelectorAll(\".important\")) {\n    el.textContent += \"!\";\n}\nfor (let input of document.querySelectorAll(\"input\")) {\n    input.classList.add(\"form-element\");\n}",
          note: "Combines querySelectorAll(), style camelCase, textContent, and classList.add().",
          citation: "Final Study Guide · DOM Q5 · PDF 6 · pp. 2–5"
        }
      ],
      guidePrompts: []
    },
    {
      id: "dom-creating-elements",
      moduleId: "mod-dom",
      title: "Creating & Inserting New DOM Elements",
      summary: "Why creating DOM elements with innerHTML should be avoided, and the three-step createElement(), configure, and appendChild()/insertBefore() workflow.",
      citations: ["PDF 6: The DOM · pp. 6–7", "Final Study Guide · DOM Q1–Q4"],
      explanations: [
        {
          heading: "Avoid Using innerHTML to Add DOM Elements",
          body: "While you can add DOM elements through plain text and the innerHTML property, this should be avoided.",
          citation: "PDF 6 · p. 6"
        },
        {
          heading: "Creating Elements with document.createElement(tag)",
          body: "document.createElement(tag) creates a new element using the type of tag provided in the parameter. Important note: Newly created elements are NOT yet added to the DOM!",
          citation: "PDF 6 · p. 6"
        },
        {
          heading: "Three-Step Insertion Workflow",
          body: "After creating a new element, it must be inserted into the DOM as a child of a preexisting element:",
          bullets: [
            "Step 1: Create new elements by specifying the tag types with document.createElement(tag).",
            "Step 2: Update the properties of the new elements (add text, add styles, add CSS classes, ...).",
            "Step 3: Insert the new elements into the DOM using element.appendChild(new) (adds as the last child of a parent element) or element.insertBefore(new, ref) (inserts relative to a preexisting child element)."
          ],
          citation: "PDF 6 · pp. 6–7"
        }
      ],
      keyTerms: [
        {
          term: "document.createElement(tag)",
          definition: "Creates a new DOM element of the specified tag type. Not attached to the DOM until inserted.",
          syntax: "let li = document.createElement(\"li\");",
          citation: "PDF 6 · p. 6"
        },
        {
          term: "element.appendChild(new)",
          definition: "Adds a DOM element node as the last child of a parent element (does not accept an HTML markup string).",
          syntax: "parent.appendChild(newChild);",
          citation: "PDF 6 · p. 6 · Final Study Guide · DOM Q2–Q3"
        },
        {
          term: "element.insertBefore(new, ref)",
          definition: "Inserts a new element into a parent relative to a preexisting child element (note: PDF 6 p. 6 describes inserting with a preexisting child ref).",
          syntax: "parent.insertBefore(newNode, refNode);",
          citation: "PDF 6 · p. 6"
        }
      ],
      examples: [
        {
          title: "Building a <ul> List with createElement() and appendChild() (Study Guide)",
          code: "let ul = document.createElement(\"ul\");\nlet items = [\"Flour\", \"Baking Soda\", \"Sugar\"];\n\nfor (let text of items) {\n    let li = document.createElement(\"li\");\n    li.textContent = text;\n    ul.appendChild(li);\n}\n\ndocument.body.appendChild(ul);",
          note: "Avoids innerHTML by creating each element node, setting its text, and appending to its parent.",
          citation: "Final Study Guide · DOM Q4 · PDF 6 · pp. 6–7"
        }
      ],
      guidePrompts: [
        {
          question: "Study Guide DOM Q3: True or false — appendChild() accepts a string of HTML markup like myElement.appendChild(\"<p>Hello</p>\").",
          answer: "False. appendChild() inserts a created DOM element node (from document.createElement()), not a plain string of HTML markup.",
          citation: "Final Study Guide · DOM Q3 · PDF 6 · p. 6"
        }
      ]
    },
    {
      id: "dom-traversal",
      moduleId: "mod-dom",
      title: "Traversing DOM Relationships",
      summary: "Moving accurately between parent, child, and sibling elements relative to a starting DOM element.",
      citations: ["PDF 6: The DOM · pp. 7–9", "Final Study Guide · DOM Q6–Q7"],
      explanations: [
        {
          heading: "Goal of DOM Traversal",
          body: "Traversing the DOM allows you to accurately move between elements within the same page relative to a starting element you selected, using common DOM relationships: Parent node, Child nodes, Sibling nodes, and Ancestor/descendant nodes.",
          citation: "PDF 6 · p. 7"
        },
        {
          heading: "Parent & Child Traversal Properties",
          body: "Move up or down the DOM tree using these element properties:",
          bullets: [
            "parentElement: accesses the parent of a DOM element.",
            "children: accesses child elements and returns an HtmlCollection of element objects.",
            "firstElementChild: returns the first child of an element.",
            "lastElementChild: returns the last child of an element."
          ],
          citation: "PDF 6 · pp. 7–8"
        },
        {
          heading: "Sibling Traversal Properties",
          body: "Sibling elements share a common parent and are accessed with:",
          bullets: [
            "nextElementSibling: returns the next sibling.",
            "previousElementSibling: returns the previous sibling."
          ],
          citation: "PDF 6 · p. 8"
        }
      ],
      keyTerms: [
        {
          term: "parentElement",
          definition: "Accesses the parent element of a DOM element.",
          citation: "PDF 6 · p. 7"
        },
        {
          term: "children",
          definition: "Returns an HtmlCollection of child element objects.",
          citation: "PDF 6 · p. 8"
        },
        {
          term: "firstElementChild / lastElementChild",
          definition: "Returns the first child or the last child element of an element.",
          citation: "PDF 6 · p. 8"
        },
        {
          term: "nextElementSibling / previousElementSibling",
          definition: "Returns the next or previous sibling element sharing a common parent.",
          citation: "PDF 6 · p. 8"
        }
      ],
      examples: [
        {
          title: "Tracing firstElementChild & textContent (Study Guide)",
          code: "let child = document.body.firstElementChild;\nif (child.textContent !== \"\") {\n    console.log(child.textContent);\n}",
          note: "Selects the first child element of <body> and logs its text content (ignoring formatting) if it is not an empty string.",
          citation: "Final Study Guide · DOM Q7 · PDF 6 · pp. 4, 8"
        }
      ],
      guidePrompts: [
        {
          question: "Study Guide DOM Q6: Name the DOM properties for parent, child, and sibling elements.",
          answer: "Parent: parentElement. Children: children, firstElementChild, lastElementChild. Siblings: nextElementSibling, previousElementSibling.",
          citation: "Final Study Guide · DOM Q6 · PDF 6 · pp. 7–8"
        }
      ]
    },
    {
      id: "events-handlers-listeners",
      moduleId: "mod-events",
      title: "Event Terms, on* Properties vs. addEventListener()",
      summary: "Core event-based programming definitions and the critical difference between setting on* event properties and calling addEventListener().",
      citations: ["PDF 4: Events · pp. 1, 6", "Final Study Guide · Event Handling Q1"],
      explanations: [
        {
          heading: "Core Event Terminology",
          body: "Event-based programming relies on four foundational concepts:",
          bullets: [
            "Event: A special occurrence as your website is running (button press, form being submitted, page loading, etc.).",
            "Event fired: The moment an event occurs.",
            "Event handler: A function that is executed when an event occurs.",
            "Event-based programming: A program characterized by code that is triggered by events."
          ],
          citation: "PDF 4 · p. 1"
        },
        {
          heading: "Registering Event Handlers: on* vs. addEventListener()",
          body: "To write an event handler, you assign a function to an appropriate event on a DOM element using one of two approaches:",
          bullets: [
            "on* properties (e.g., onclick, onblur, onkeydown): Start with the word \"on\". Can only register a SINGLE event handler for an event. If set more than once, only the last property value handles the event.",
            "addEventListener(): Omit the word \"on\" when adding the event by name (e.g., \"click\"). Allows you to register MULTIPLE event handlers, all of which execute when the event happens."
          ],
          citation: "PDF 4 · pp. 1, 6"
        }
      ],
      keyTerms: [
        {
          term: "Event / Event Fired",
          definition: "An event is a special occurrence while the site runs; event fired is the moment it occurs.",
          citation: "PDF 4 · p. 1"
        },
        {
          term: "Event Handler",
          definition: "A function that is executed when an event occurs.",
          citation: "PDF 4 · p. 1"
        },
        {
          term: "on* Properties",
          definition: "Event properties starting with \"on\" (onclick, onblur, onkeydown); only register one handler per event (later assignments overwrite earlier ones).",
          syntax: "button.onclick = handleClick;",
          citation: "PDF 4 · pp. 1, 6"
        },
        {
          term: "addEventListener()",
          definition: "Method that registers multiple handlers for the same event; omit the \"on\" prefix from the event name.",
          syntax: "button.addEventListener(\"click\", handleClick);",
          citation: "PDF 4 · pp. 1, 6"
        }
      ],
      examples: [
        {
          title: "Multiple Handlers with addEventListener() vs. Single Handler with on*",
          code: "btn.onclick = firstHandler;\nbtn.onclick = secondHandler;\n\nbtn.addEventListener(\"click\", firstHandler);\nbtn.addEventListener(\"click\", secondHandler);",
          note: "With onclick, only secondHandler runs. With addEventListener(\"click\", ...), both firstHandler and secondHandler execute.",
          citation: "PDF 4 · p. 6 · Final Study Guide · Event Handling Q1"
        }
      ],
      guidePrompts: [
        {
          question: "Study Guide Event Handling Q1: True or false — an event can have more than one handler function attached to it. If so, explain how.",
          answer: "True. Use element.addEventListener() (omitting \"on\" from the event name) to register multiple handler functions, all of which will execute when the event fires.",
          citation: "Final Study Guide · Event Handling Q1 · PDF 4 · pp. 1, 6"
        }
      ]
    },
    {
      id: "events-object-default-load",
      moduleId: "mod-events",
      title: "The event Parameter, event.target, preventDefault() & window.onload",
      summary: "Inspecting what triggered an event, canceling built-in browser actions, and running scripts cleanly once the page finishes loading.",
      citations: ["PDF 4: Events · pp. 2–3", "Final Study Guide · Event Handling Q2, Q3, Q5"],
      explanations: [
        {
          heading: "The Optional \"event\" Parameter",
          body: "The event parameter is passed to event handlers for three reasons: it enables you to force certain behaviors with the event, it can determine what happened (what key was pressed, where the mouse is located, etc.), and it can differ depending on the type of event. The event parameter can also be omitted when not needed.",
          citation: "PDF 4 · p. 2"
        },
        {
          heading: "Identifying the Source Element with event.target",
          body: "To determine what element an event was fired upon, use the event.target property. This is useful to determine what button you pressed, what textbox you just typed in, and more.",
          citation: "PDF 4 · p. 2"
        },
        {
          heading: "Preventing Default Behavior with event.preventDefault()",
          body: "Many events trigger a default action after the handler finishes, such as anchor.onclick following a link, formSubmitButton.onclick submitting a form to the hosting server, or textField.onkeypress entering the key into a text box. Calling event.preventDefault() prevents that default behavior.",
          citation: "PDF 4 · p. 3"
        },
        {
          heading: "Working with window.onload",
          body: "The window load event fires when the whole page is loaded, including the DOM and related files (stylesheets, images, etc.). Using window.onload avoids placing <script> elements inside <body>, cleaning up the HTML.",
          citation: "PDF 4 · p. 3"
        }
      ],
      keyTerms: [
        {
          term: "event Parameter",
          definition: "Optional callback parameter carrying details about what happened and methods to control event behavior.",
          citation: "PDF 4 · p. 2"
        },
        {
          term: "event.target",
          definition: "Property identifying the exact DOM element an event was fired upon.",
          citation: "PDF 4 · p. 2"
        },
        {
          term: "event.preventDefault()",
          definition: "Method that stops the browser's default action (like following a link or submitting a form).",
          syntax: "event.preventDefault();",
          citation: "PDF 4 · p. 3"
        },
        {
          term: "window.onload",
          definition: "Event fired when the entire page (DOM, stylesheets, images) has finished loading.",
          citation: "PDF 4 · p. 3"
        }
      ],
      examples: [
        {
          title: "Default Actions Prevented by event.preventDefault()",
          code: "anchor.onclick          -> follow link to a new web page\nformSubmitButton.onclick -> submit a form to the hosting server\ntextField.onkeypress     -> enter the key pressed into the text box",
          note: "Calling event.preventDefault() inside the handler cancels these default browser actions.",
          citation: "PDF 4 · p. 3"
        }
      ],
      guidePrompts: []
    },
    {
      id: "events-timers-types-bubbling",
      moduleId: "mod-events",
      title: "Timers, Focus/Mouse/Key Events & Event Bubbling",
      summary: "Scheduling delayed or repeating tasks, handling focus, mouse, and keyboard events, and stopping DOM event bubbling with stopPropagation().",
      citations: ["PDF 4: Events · pp. 3–7", "Final Study Guide · Event Handling Q4, Q6–Q9"],
      explanations: [
        {
          heading: "Timers & Intervals",
          body: "Timers perform actions with a delay and both functions accept two arguments: (1) a function to execute and (2) a time value in milliseconds:",
          bullets: [
            "window.setTimeout(fn, ms): performs a single action after a delay.",
            "window.setInterval(fn, ms): performs an action repeatedly at intervals (e.g., rocket countdown from 10 to 1, then \"Blast off!\")."
          ],
          citation: "PDF 4 · pp. 3–4"
        },
        {
          heading: "Focus, Mouse & Key Events",
          body: "Specialized DOM events respond to different user interactions:",
          bullets: [
            "Focus events: occur when the user selects or tabs to an element. Receiving focus fires onfocus; losing focus fires onblur.",
            "Mouse events: respond to mouse movements and clicks (hover effects, clicks/double-clicks, scrolling effects; clicking game setting top and left properties).",
            "Key events: respond to individual character entries from a keyboard (filtering textbox input, preventing certain characters, altering characters as typed). They receive a KeyBoardEvent object where event.key represents the entered key (such as \"a\", \"b\", \"c\")."
          ],
          citation: "PDF 4 · pp. 4–6"
        },
        {
          heading: "Event Bubbling & event.stopPropagation()",
          body: "After firing an event on the source element, events that bubble will fire off the same event for all ancestor nodes in the DOM (e.g., clicking <p> inside <section> inside <div> triggers the click handler on all three). Calling event.stopPropagation() disables event bubbling so only the first event handler executes.",
          citation: "PDF 4 · pp. 6–7"
        }
      ],
      keyTerms: [
        {
          term: "window.setTimeout()",
          definition: "Runs a function once after a delay in milliseconds.",
          syntax: "window.setTimeout(fn, 1000);",
          citation: "PDF 4 · p. 3"
        },
        {
          term: "window.setInterval()",
          definition: "Runs a function repeatedly every N milliseconds.",
          syntax: "window.setInterval(fn, 1000);",
          citation: "PDF 4 · p. 4"
        },
        {
          term: "onfocus / onblur",
          definition: "onfocus fires when an element receives focus; onblur fires when it loses focus.",
          citation: "PDF 4 · p. 4"
        },
        {
          term: "KeyBoardEvent & event.key",
          definition: "Special event object passed to key events; event.key holds the character entered (e.g., \"a\", \"b\", \"c\").",
          citation: "PDF 4 · pp. 5–6"
        },
        {
          term: "Event Bubbling & event.stopPropagation()",
          definition: "Bubbling fires the same event on all DOM ancestors; event.stopPropagation() stops it so only the first handler executes.",
          syntax: "event.stopPropagation();",
          citation: "PDF 4 · pp. 6–7"
        }
      ],
      examples: [
        {
          title: "Nested Bubbling Chain & Mousemove Handler",
          code: "<div> -> <section> -> <p>\n\ntextarea.addEventListener(\"mousemove\", function(event) {\n    console.log(\"Mouse moved over textarea\");\n});",
          note: "Clicking <p> bubbles up to <section> and <div> unless event.stopPropagation() is called. Study Guide Events Q7 & Q9 reference the mousemove event on a <textarea>.",
          citation: "PDF 4 · pp. 6–7 · Final Study Guide · Event Handling Q7, Q9"
        }
      ],
      guidePrompts: [
        {
          question: "Study Guide Event Handling Q6 & Q7: Which of mousehover, mousedragged, mousepressed, mouseclicked are valid mouse events? What does a mouse event object provide (position, mouse button, modifier keys, last keyboard key)?",
          answer: "PDF 4 p. 2 notes the event object can report where the mouse is located, and pp. 4–5 describe clicks, double-clicks, hover, and scrolling, but the exact catalog of DOM mouse event names and button/modifier properties is not enumerated in the attached PDF text — verify with your class notes.",
          unverifiedInSlides: true,
          citation: "Final Study Guide · Event Handling Q6–Q7"
        }
      ]
    },
    {
      id: "async-http-fetch",
      moduleId: "mod-async-apis",
      title: "Async Programming, HTTP Protocol & Fetch API Workflow",
      summary: "Comparing synchronous and asynchronous execution, understanding HTTP requests, responses, verbs, browser inspection, and the 4-step Fetch API workflow.",
      citations: ["PDF 3: Async, JSON, HTTP & APIs · pp. 1–5, 8–12", "Final Study Guide · Web APIs Q1–Q5, Q10"],
      explanations: [
        {
          heading: "Synchronous vs. Asynchronous Programming",
          body: "Instructions in a programming language can execute in two ways (and asynchronous programming is an advanced technique that should be approached with care):",
          bullets: [
            "Synchronous: all instructions are performed in sequence from top-to-bottom.",
            "Asynchronous: instructions can be executed simultaneous to other instructions."
          ],
          citation: "PDF 3 · pp. 1–2"
        },
        {
          heading: "Ways to Write Asynchronous Code",
          body: "PDF 3 highlights two major approaches:",
          bullets: [
            "Event-based programming: an event handler can execute at the same time as other JavaScript code.",
            "Asynchronous HTTP requests: requests for resources across a network using HTTP via XMLHttpRequest objects (old way, called AJAX / Asynchronous JavaScript & XML), the Fetch API (new API built for easy communication over HTTP), or third-party tools like Axios.js."
          ],
          citation: "PDF 3 · pp. 3–4"
        },
        {
          heading: "4 Steps to Use the Fetch API",
          body: "Working with a remote API typically follows four steps:",
          bullets: [
            "Step #1: Identify the location of an API.",
            "Step #2: Make an HTTP request to the remote API.",
            "Step #3: Get the response and parse it as JSON text.",
            "Step #4: Do something with the data returned from the API."
          ],
          citation: "PDF 3 · pp. 4–5"
        },
        {
          heading: "HTTP Requests, Responses, Inspector & Verbs",
          body: "HTTP (Hypertext Transport Protocol) is the communication protocol for most interactions on the web, broken into client request / remote server response exchanges. You can view both HTTP requests and responses in your browser via inspector -> network tab.",
          bullets: [
            "HTTP requests: for web files (html, image, css, font, ...), containing a well-formatted sequence of headers telling the server what you are trying to access.",
            "HTTP responses: sent back by the server with HTTP headers and contents of the page (HTML text, image data, CSS text, etc.).",
            "HTTP verbs: GET (requests one or more resources), POST (adds a new resource), PUT/PATCH (updates an existing resource), DELETE (deletes a resource)."
          ],
          citation: "PDF 3 · pp. 8–12"
        }
      ],
      keyTerms: [
        {
          term: "Synchronous vs. Asynchronous",
          definition: "Synchronous runs top-to-bottom in sequence; asynchronous allows instructions to execute simultaneous to other instructions.",
          citation: "PDF 3 · pp. 1–2"
        },
        {
          term: "AJAX / XMLHttpRequest / Fetch API / Axios.js",
          definition: "XMLHttpRequest is the old AJAX (Asynchronous JavaScript & XML) way; Fetch API is the new built-in API for HTTP; Axios.js is a third-party tool.",
          citation: "PDF 3 · p. 4"
        },
        {
          term: "HTTP",
          definition: "Hypertext Transport Protocol; request/response communication protocol for most web interactions.",
          citation: "PDF 3 · pp. 8–9"
        },
        {
          term: "HTTP Verbs",
          definition: "GET (request resources), POST (add new resource), PUT/PATCH (update existing resource), DELETE (delete a resource).",
          citation: "PDF 3 · p. 12"
        },
        {
          term: "inspector -> network tab",
          definition: "Browser tool used to view HTTP requests and HTTP responses.",
          citation: "PDF 3 · pp. 10–12"
        }
      ],
      examples: [
        {
          title: "HTTP Verbs Reference",
          code: "GET       -> Requests one or more resources\nPOST      -> Adds a new resource\nPUT/PATCH -> Updates an existing resource\nDELETE    -> Deletes a resource",
          note: "HTTP verbs differentiate the type of request made to a server.",
          citation: "PDF 3 · p. 12 · Final Study Guide · Web APIs Q5"
        }
      ],
      guidePrompts: [
        {
          question: "Study Guide Web APIs Q3: Name three pieces of information included in an HTTP request, and three included in an HTTP response.",
          answer: "PDF 3 pp. 10–12 explicitly notes HTTP headers, target resource/file requested, and HTTP verbs (GET/POST/PUT/PATCH/DELETE) for requests, and HTTP headers plus page contents (HTML text, image data, CSS text) for responses. Check class notes for any additional request/response fields shown in the browser Network tab screenshots.",
          unverifiedInSlides: true,
          citation: "Final Study Guide · Web APIs Q3 · PDF 3 · pp. 10–12"
        },
        {
          question: "Study Guide Web APIs Q10: Write a fetch() call to https://api.example.com/data using GET and handle the response using async / await.",
          answer: "PDF 3 pp. 4–5 details the 4 Fetch API steps (locate API, make HTTP request, parse response as JSON text, use returned data), while the specific async / await code syntax is not shown in the extracted slide text — verify your class solution code.",
          unverifiedInSlides: true,
          citation: "Final Study Guide · Web APIs Q10 · PDF 3 · pp. 4–5"
        }
      ]
    },
    {
      id: "json-format-methods",
      moduleId: "mod-async-apis",
      title: "JSON Data Interchange, JSON.stringify() & JSON.parse()",
      summary: "Why JSON is the predominant web data format, how it differs from JavaScript object literals, and converting between objects and JSON text.",
      citations: ["PDF 3: Async, JSON, HTTP & APIs · pp. 5–8", "Final Study Guide · Web APIs Q6–Q8"],
      explanations: [
        {
          heading: "What JSON Is & How It Differs from JS Objects",
          body: "JSON, short for JavaScript Object Notation, is the predominant format for data interchange on the web. The JSON format is very similar to Object Literal Notation except that all properties must be declared within quotes. Crucially, JSON and JavaScript objects are NOT the same thing.",
          citation: "PDF 3 · pp. 5–6"
        },
        {
          heading: "Generating & Parsing JSON Text",
          body: "JavaScript provides two methods to convert between objects and JSON text:",
          bullets: [
            "JSON.stringify(text): converts the input object into JSON text (used when sending an object to another program).",
            "JSON.parse(text): converts the input JSON text into a usable JavaScript object (used when JSON text is passed to our program)."
          ],
          citation: "PDF 3 · pp. 7–8"
        }
      ],
      keyTerms: [
        {
          term: "JSON",
          definition: "JavaScript Object Notation — predominant format for data interchange on the web; all properties must be declared within quotes.",
          citation: "PDF 3 · pp. 5–6"
        },
        {
          term: "JSON.stringify(text)",
          definition: "Converts an input JavaScript object into JSON text.",
          syntax: "JSON.stringify(obj)",
          citation: "PDF 3 · p. 7"
        },
        {
          term: "JSON.parse(text)",
          definition: "Converts input JSON text into a usable JavaScript object.",
          syntax: "JSON.parse(jsonText)",
          citation: "PDF 3 · p. 8"
        }
      ],
      examples: [
        {
          title: "Object Literal vs. JSON Property Rule",
          code: "JS Object Literal:  { title: \"Dune\", pages: 412 }\nJSON Text:          {\"title\": \"Dune\", \"pages\": 412}",
          note: "In JSON, all property names must be declared within quotes, and JSON is text rather than a live JavaScript object.",
          citation: "PDF 3 · p. 6 · Final Study Guide · Web APIs Q6"
        }
      ],
      guidePrompts: [
        {
          question: "Study Guide Web APIs Q8: True or false — JSON can represent either a single object or an array of objects.",
          answer: "PDF 3 pp. 5–6, 13–21 uses JSON for endpoints comprising groups of records (such as 10 cat image URLs), though the slide text does not explicitly state the single-object vs. array-of-objects JSON grammar rule — verify with class notes.",
          unverifiedInSlides: true,
          citation: "Final Study Guide · Web APIs Q8"
        }
      ]
    },
    {
      id: "web-apis-keys-testing",
      moduleId: "mod-async-apis",
      title: "Web APIs, Endpoints, API Keys & API Documentation",
      summary: "Defining APIs and Web APIs, accessing records at endpoints, authenticating developers with hexadecimal API keys, and using endpoint test utilities.",
      citations: ["PDF 3: Async, JSON, HTTP & APIs · pp. 13–21", "Final Study Guide · Web APIs Q9"],
      explanations: [
        {
          heading: "API, Web API & Endpoints",
          body: "An API (Application Programming Interface) provides access to a group of resources using a standard form of communication. A Web API is based on web standards using HTTP as the transport protocol and JSON as the data interchange format. Data is accessed at different endpoints, which comprise a group of records.",
          citation: "PDF 3 · p. 13"
        },
        {
          heading: "Types of Web APIs & Finding Public APIs",
          body: "Web APIs store many kinds of data, such as Weather API (temperatures, weather systems), Food information (calories, food properties), Sports (players, teams, stats), and Traffic (traffic patterns, trends). Directories to discover APIs include Public APIs on github.com, More Public APIs (1400+ public APIs), and Free APIs.",
          citation: "PDF 3 · pp. 13–14"
        },
        {
          heading: "Working with API Keys & Documentation",
          body: "An API key authenticates users based on a pregenerated hexadecimal value that identifies the developer and is sent with any fetch() request (example from slides: cab8736c-d9ae-381e-8e20-afe581e4cb09). When learning a new API (such as https://thecatapi.com/), always start with the documentation and use endpoint test utilities to pass query parameters and understand results.",
          citation: "PDF 3 · pp. 14–20"
        }
      ],
      keyTerms: [
        {
          term: "API / Web API",
          definition: "An API provides access to resources via standard communication; a Web API uses HTTP as transport protocol and JSON as data interchange format.",
          citation: "PDF 3 · p. 13"
        },
        {
          term: "Endpoint",
          definition: "Location where API data is accessed, comprising a group of records.",
          citation: "PDF 3 · p. 13"
        },
        {
          term: "API Key",
          definition: "Pregenerated hexadecimal value sent with fetch() requests to authenticate and identify the developer.",
          syntax: "cab8736c-d9ae-381e-8e20-afe581e4cb09",
          citation: "PDF 3 · pp. 14–15"
        }
      ],
      examples: [
        {
          title: "The Cat API Practice Details",
          code: "API site: https://thecatapi.com/\nExample hexadecimal key: cab8736c-d9ae-381e-8e20-afe581e4cb09\nBritish Longhair breed_id: \"bslo\"",
          note: "Sign up for an API key, retrieve it by email, read the documentation, test query parameters with the endpoint test utility, and use breed_id \"bslo\" when requesting British Longhair images.",
          citation: "PDF 3 · pp. 15–21"
        }
      ],
      guidePrompts: [
        {
          question: "Study Guide Web APIs Q9: What kind of authentication did we use when accessing public APIs this quarter?",
          answer: "API keys — a pregenerated hexadecimal value sent with fetch() requests to authenticate and identify the developer.",
          citation: "Final Study Guide · Web APIs Q9 · PDF 3 · pp. 14–16"
        }
      ]
    },
    {
      id: "forms-html5-reading",
      moduleId: "mod-forms",
      title: "HTML5 Built-in Validation & Reading Form Controls",
      summary: "Using HTML5 validation attributes and reading values or selection states from text fields, dropdowns, radio buttons, and checkboxes.",
      citations: ["PDF 2: Forms & Regex · pp. 1–5", "Final Study Guide · Web Forms Q1–Q6"],
      explanations: [
        {
          heading: "HTML5 Built-in Form Validation",
          body: "HTML5 added form controls with built-in validation attributes:",
          bullets: [
            "required attributes",
            "minlength, maxlength attributes",
            "min, max attributes",
            "patterns"
          ],
          citation: "PDF 2 · p. 1"
        },
        {
          heading: "Reading Text Fields & Dropdown Lists (.value)",
          body: "Use the value property to read values from text fields—including <input type=\"text\">, <input type=\"date\">, <input type=\"number\">, <input type=\"tel\">, and <textarea>—and from dropdown lists (<select>). For a dropdown list, the value comes from the selected <option> element:",
          bullets: [
            "If the <option> has a value attribute, value returns that attribute.",
            "If the value attribute is not present, value returns the text of the <option>."
          ],
          citation: "PDF 2 · pp. 1–3"
        },
        {
          heading: "Reading Radio Buttons & Checkboxes (.checked & .value)",
          body: "Use the checked property to determine whether a radio button or a checkbox is selected:",
          bullets: [
            "Radio buttons: Once identified through the checked property, read its value with the value property.",
            "Checkboxes: Since checkboxes are not grouped together, you must use the checked and value properties for each element individually."
          ],
          citation: "PDF 2 · pp. 3–5"
        }
      ],
      keyTerms: [
        {
          term: "HTML5 Validation Attributes",
          definition: "required, minlength, maxlength, min, max, and pattern attributes for built-in validation.",
          citation: "PDF 2 · p. 1"
        },
        {
          term: "value Property",
          definition: "Reads input from text/date/number/tel inputs, <textarea>, dropdown <select> (option's value attribute or text), and selected radio/checkbox controls.",
          citation: "PDF 2 · pp. 1–5"
        },
        {
          term: "checked Property",
          definition: "Determines whether a radio button or checkbox is selected.",
          citation: "PDF 2 · pp. 3–5"
        }
      ],
      examples: [
        {
          title: "Broken Radio Group vs. Selecting Grouped Radio Buttons (Study Guide)",
          code: "<input type=\"radio\" name=\"fruit1\" value=\"apple\"> Apple\n<input type=\"radio\" name=\"fruit2\" value=\"banana\"> Banana\n<input type=\"radio\" name=\"fruit3\" value=\"cherry\"> Cherry\n\nlet radios = document.querySelectorAll('input[name=\"choice\"]');",
          note: "The fruit radio inputs use three different name values (fruit1, fruit2, fruit3) instead of sharing one common name attribute. querySelectorAll() selects all radio inputs sharing name=\"choice\".",
          citation: "Final Study Guide · Web Forms Q3–Q4 · PDF 6 · p. 2"
        }
      ],
      guidePrompts: [
        {
          question: "Study Guide Web Forms Q2: What HTML5 attributes enforce minimum numeric value, required non-empty string, and maximum string length?",
          answer: "min (minimum numeric value), required (required non-empty string), and maxlength (maximum string length).",
          citation: "Final Study Guide · Web Forms Q2 · PDF 2 · p. 1"
        },
        {
          question: "Study Guide Web Forms Q5 & Q6: Which property reads text box, textarea, and dropdown values? Which checks radio buttons and checkboxes?",
          answer: "Use the value property for text boxes, textareas, and dropdowns; use the checked property to determine if a radio button is selected or a checkbox is checked.",
          citation: "Final Study Guide · Web Forms Q5–Q6 · PDF 2 · pp. 1–5"
        }
      ]
    },
    {
      id: "forms-custom-validation",
      moduleId: "mod-forms",
      title: "Manual Validation Routines & Submitting Forms via JS",
      summary: "The three steps for manual validation, intercepting default form submission, and programmatically submitting verified forms with document.forms.",
      citations: ["PDF 2: Forms & Regex · pp. 6–9", "PDF 4: Events · p. 3", "Final Study Guide · Web Forms Q7"],
      explanations: [
        {
          heading: "Manual Form Validation Steps",
          body: "To manually validate form values (strings or numbers), you must do the following:",
          bullets: [
            "Select the form element to be validated.",
            "Read the user input from the element.",
            "Display feedback to the user on bad input."
          ],
          citation: "PDF 2 · p. 6"
        },
        {
          heading: "Custom Validation Routine & Submitting Through JavaScript",
          body: "Writing a custom validation routine requires two key actions:",
          bullets: [
            "Prevent the regular submission of a form (using event.preventDefault()).",
            "Submit the form through JavaScript after verification of each field, using the document.forms property."
          ],
          citation: "PDF 2 · pp. 6–7 · PDF 4 · p. 3"
        },
        {
          heading: "RGB Form Practice Pattern",
          body: "The slide practice workflow for an RGB color form illustrates the complete setup: add error messages for form elements in HTML, hide those error messages initially in CSS, and write JavaScript validating that all fields are numbers within the range [0, 255].",
          citation: "PDF 2 · pp. 8–9"
        }
      ],
      keyTerms: [
        {
          term: "event.preventDefault()",
          definition: "Prevents the regular default submission of a form so custom validation can run first.",
          citation: "PDF 4 · p. 3 · PDF 2 · p. 7"
        },
        {
          term: "document.forms",
          definition: "Property used to submit the form programmatically through JavaScript after verifying each field.",
          citation: "PDF 2 · p. 7"
        }
      ],
      examples: [
        {
          title: "Custom Form Validation Workflow",
          code: "1. Prevent regular form submission -> event.preventDefault()\n2. Select each form element & read user input\n3. Check rules (e.g. numbers in [0, 255]) & show error feedback on bad input\n4. If all fields are valid -> submit via document.forms",
          note: "Follows the exact custom validation sequence in PDF 2 pp. 6–9.",
          citation: "PDF 2 · pp. 6–9 · Final Study Guide · Web Forms Q7"
        }
      ],
      guidePrompts: [
        {
          question: "Study Guide Web Forms Q7: How do you prevent form submission and submit it programmatically once validation passes?",
          answer: "Call event.preventDefault() to prevent regular submission, verify each field, and use the document.forms property to submit the form through JavaScript.",
          citation: "Final Study Guide · Web Forms Q7 · PDF 2 · p. 7 · PDF 4 · p. 3"
        }
      ]
    },
    {
      id: "regex-basics-special-chars",
      moduleId: "mod-regex",
      title: "Regex Purpose, Defining Patterns, RegExp.test() & Special Characters",
      summary: "What regular expressions are used for, the two ways to create regex objects in JavaScript, testing strings with RegExp.test(), and key special characters.",
      citations: ["PDF 2: Forms & Regex · pp. 9–15, 22", "Final Study Guide · Regular Expressions Q1–Q3, Q5–Q6"],
      explanations: [
        {
          heading: "What Regular Expressions Are",
          body: "Regular expressions (often abbreviated as \"regex\") are a pattern recognition language used to match complex string values—such as phone numbers, email addresses, internet URLs, social security numbers, and employee ids—and to validate complex form values directly within JavaScript.",
          citation: "PDF 2 · pp. 10–11, 22"
        },
        {
          heading: "Two Ways to Define a Regex Pattern & Testing Matches",
          body: "Regular expressions can be defined in two ways, and tested against an input string with RegExp.test(string):",
          bullets: [
            "Regex literal notation: let pattern = /abc/;",
            "RegExp object: let pattern = new RegExp('abc');",
            "Testing: RegExp.test(string) determines if the pattern matches an input string."
          ],
          citation: "PDF 2 · pp. 11–12"
        },
        {
          heading: "Important Regex Special Characters",
          body: "Characters with special meaning in a regex pattern:",
          bullets: [
            "^ : start of a string",
            "$ : end of a string",
            ". : any value except white space (PDF 2 p. 13) / any single character except newline (Final Study Guide Regex Q3)",
            "abc... : letters",
            "123... : numbers",
            "\\ : the escape character",
            "\\\\ : a backslash"
          ],
          citation: "PDF 2 · p. 13 · Final Study Guide · Regex Q3"
        }
      ],
      keyTerms: [
        {
          term: "Regex Literal Notation",
          definition: "Defining a pattern enclosed in forward slashes.",
          syntax: "let pattern = /abc/;",
          citation: "PDF 2 · p. 11"
        },
        {
          term: "RegExp Object",
          definition: "Defining a pattern via the RegExp constructor.",
          syntax: "let pattern = new RegExp('abc');",
          citation: "PDF 2 · p. 11"
        },
        {
          term: "RegExp.test(string)",
          definition: "Method that determines whether a regex pattern matches an input string.",
          syntax: "if (pattern.test(userInput)) { ... }",
          citation: "PDF 2 · p. 12 · Final Study Guide · Regex Q5–Q6"
        },
        {
          term: "^ / $ / . / \\ / \\\\",
          definition: "^ start of string; $ end of string; . wildcard character; \\ escape character; \\\\ literal backslash.",
          citation: "PDF 2 · p. 13"
        }
      ],
      examples: [
        {
          title: "Defining & Validating with RegExp.test() (Slides & Study Guide)",
          code: "let pattern = /abc/;\nlet patternObj = new RegExp('abc');\n\nif (pattern.test(userInput)) {\n    console.log(\"Valid input\");\n}",
          note: "PDF 2 p. 12 also notes complex regexes (such as webAddressPattern) can be hard to read.",
          citation: "PDF 2 · pp. 11–12, 22 · Final Study Guide · Regex Q2, Q5–Q6"
        }
      ],
      guidePrompts: []
    },
    {
      id: "regex-classes-groups-optional",
      moduleId: "mod-regex",
      title: "Character Classes, Multiplicities, Subgroups, Pipe | & Debuggex",
      summary: "Matching character sets with [...], repeating patterns with multiplicities, grouping with (...), matching alternatives with |, and debugging patterns.",
      citations: ["PDF 2: Forms & Regex · pp. 16–22", "Final Study Guide · Regular Expressions Q3–Q4"],
      explanations: [
        {
          heading: "Character Classes & Predefined Character Classes",
          body: "A regex character class represents a group of characters and is used to match one character in a string initially. You can define classes with [...] notation or use shorter predefined classes (which should be preferred when appropriate):",
          bullets: [
            "[0-9] – represents a single numeric digit",
            "[a-z] – represents lowercase letters",
            "[a-zA-Z] – represents alphabetic characters",
            "[~!@#$%^&*()] – represents most special characters",
            "[aeiou] – vowels"
          ],
          citation: "PDF 2 · pp. 16–18"
        },
        {
          heading: "Multiplicities (Quantifiers)",
          body: "A multiplicity defines how often a single character (or group of characters) appears in a string. The Final Study Guide explicitly defines three key multiplicity symbols (and PDF 2 p. 12 also shows {min,max} counts like {1,256}):",
          bullets: [
            "* : Matches zero or more of the preceding character",
            "+ : Matches one or more of the preceding character",
            "? : Matches zero or one of the preceding character"
          ],
          citation: "PDF 2 · pp. 12, 18 · Final Study Guide · Regex Q3"
        },
        {
          heading: "Subgroups (...) & Optional Elements with Pipe |",
          body: "Subgroups use (...) notation to group characters together. They are useful for creating shorter, easier-to-read patterns, applying multiplicities to the group, and identifying and replacing the contents of a group. Adding the pipe | character inside a subgroup includes optional elements, matching any element on each side of the pipe.",
          citation: "PDF 2 · pp. 18–20"
        },
        {
          heading: "Debugging Regex with Online Visualizers",
          body: "You can debug regex patterns with online tools such as https://www.debuggex.com/.",
          citation: "PDF 2 · pp. 20–21"
        }
      ],
      keyTerms: [
        {
          term: "[...] Character Class",
          definition: "Matches one character initially from a group of characters (e.g., [0-9], [a-z], [a-zA-Z], [aeiou]).",
          citation: "PDF 2 · pp. 16–17"
        },
        {
          term: "Multiplicity (*, +, ?)",
          definition: "Defines how often a character or group appears: * (0 or more), + (1 or more), ? (0 or 1).",
          citation: "PDF 2 · p. 18 · Final Study Guide · Regex Q3"
        },
        {
          term: "(...) Subgroup",
          definition: "Groups characters to simplify patterns, apply multiplicities to a group, or identify/replace group contents.",
          citation: "PDF 2 · pp. 18–19"
        },
        {
          term: "| Pipe Character",
          definition: "Includes optional elements inside a subgroup; matches any element on either side of the pipe.",
          syntax: "(Microsoft|Apple|Nvidia|AMD|Google)",
          citation: "PDF 2 · pp. 19–20 · Final Study Guide · Regex Q4"
        },
        {
          term: "Debuggex",
          definition: "Online regex visualization and debugging tool at https://www.debuggex.com/.",
          citation: "PDF 2 · pp. 20–21"
        }
      ],
      examples: [
        {
          title: "Study Guide Pattern Practice (Using Grounded Regex Tokens)",
          code: "Zip code (xxxxx or xxxxx-yyyy):   /^[0-9]{5}(-[0-9]{4})?$/\nSSN (xxx-xx-xxxx):                /^[0-9]{3}-[0-9]{2}-[0-9]{4}$/\nPassword (8-13 chars):            /^.{8,13}$/\nStarts with company name:         /^(Microsoft|Apple|Nvidia|AMD|Google)/",
          note: "Built strictly from grounded tokens: ^, $, [0-9], ., {min,max}, (...), ?, and |.",
          citation: "Final Study Guide · Regex Q4 · PDF 2 · pp. 12–13, 17–20"
        },
        {
          title: "Slide Practice Prompts (Debuggex Exercises)",
          code: "bat, cat, mat, sat            -> /^[bcms]at$/\nbaseball, football, basketball -> /^(baseball|football|basketball)$/\n4-letter name only            -> /^[a-zA-Z]{4}$/\naah, aaah, aaaah, ...         -> /^aa+h$/\nBook ISBN (10 or 13 digits)   -> /^([0-9]{10}|[0-9]{13})$/",
          note: "Directly answers the five practice prompts listed on PDF 2 p. 21.",
          citation: "PDF 2 · p. 21"
        }
      ],
      guidePrompts: [
        {
          question: "Study Guide Regex Q3: Match ., ^, $, *, +, ? with their meanings.",
          answer: ". = any single character (except newline); ^ = start of string; $ = end of string; * = zero or more of preceding character; + = one or more of preceding character; ? = zero or one of preceding character.",
          citation: "Final Study Guide · Regex Q3 · PDF 2 · p. 13"
        }
      ]
    },
    {
      id: "modern-js-es6",
      moduleId: "mod-modern-js",
      title: "ECMAScript History, ES6 Features, Arrow Functions & ES6+",
      summary: "How JavaScript relates to ECMAScript, major version milestones through ES6 (2015), key ES6 additions including arrow/lambda functions, and the ES6+ yearly update cadence.",
      citations: ["PDF 1: Modern JS & Tools · pp. 1–5"],
      explanations: [
        {
          heading: "JavaScript History & ECMAScript",
          body: "ECMAScript is a specification for the JavaScript language created by the Ecma standardization body. JavaScript is based on ECMAScript and evolved through several versions:",
          bullets: [
            "ES1 – 1997",
            "ES2 – 1998",
            "ES3 – 2000",
            "ES4 – 2008",
            "ES5 – 2009",
            "ES6 – 2015 (brought about major changes to the language)"
          ],
          citation: "PDF 1 · pp. 1–2"
        },
        {
          heading: "Major ES6 Features",
          body: "Key features introduced in ES6 include: String template literals, Arrow functions, Destructuring assignment, let and const, Spread and rest syntax, and Classes.",
          citation: "PDF 1 · p. 2"
        },
        {
          heading: "Arrow Functions (Lambda Functions)",
          body: "Arrow functions are compact function definitions that can make code much more readable and are sometimes called lambda functions. They have one of two forms: (params) => function-body or (params) => { function-body }.",
          citation: "PDF 1 · pp. 3–4"
        },
        {
          heading: "ES6+ Update Cadence",
          body: "The ECMAScript specification is now on a yearly update cadence, and browsers slowly introduce these features to support their use with web applications.",
          citation: "PDF 1 · pp. 4–5"
        }
      ],
      keyTerms: [
        {
          term: "ECMAScript",
          definition: "Specification for the JavaScript language created by the Ecma standardization body.",
          citation: "PDF 1 · p. 1"
        },
        {
          term: "ES6 (2015)",
          definition: "Version that brought major changes including template literals, arrow functions, destructuring, let/const, spread/rest syntax, and classes.",
          citation: "PDF 1 · p. 2"
        },
        {
          term: "Arrow / Lambda Functions",
          definition: "Compact function definitions making code more readable.",
          syntax: "(params) => function-body  |  (params) => { function-body }",
          citation: "PDF 1 · pp. 3–4"
        }
      ],
      examples: [
        {
          title: "Two Arrow Function Forms",
          code: "(params) => function-body\n(params) => { function-body }",
          note: "Also seen in Study Guide Arrays Q8: input.forEach(v => { console.log(v ** 2); });",
          citation: "PDF 1 · p. 3 · Final Study Guide · Arrays Q8"
        }
      ],
      guidePrompts: []
    },
    {
      id: "js-tools-node-architecture",
      moduleId: "mod-modern-js",
      title: "Popular JS Tools, Node.js, React & Modern Web Architecture",
      summary: "The JavaScript tool ecosystem, executing JS outside the browser with Node.js, data-driven database sites, and distributed web application architecture.",
      citations: ["PDF 1: Modern JS & Tools · pp. 5–9", "Final Study Guide · Looking Forward: Node.js Q1–Q4"],
      explanations: [
        {
          heading: "Popular JavaScript Tools",
          body: "PDF 1 categorizes seven widely used JavaScript tools:",
          bullets: [
            "React JS – a popular front-end framework (knowing React can open employment opportunities; reactjs.org)",
            "Angular – another popular front-end framework",
            "Vue.js – another popular front-end framework",
            "jQuery – a popular wrapper for the JavaScript library",
            "Node – a JavaScript runtime environment",
            "Express – a web server written for JavaScript",
            "TypeScript – a strongly typed JavaScript alternative"
          ],
          citation: "PDF 1 · pp. 5–7"
        },
        {
          heading: "Node.js",
          body: "Node.js is a runtime environment that executes JavaScript outside of the browser. This allows for web servers to run JS code and desktop apps to run JS code.",
          citation: "PDF 1 · pp. 5–6"
        },
        {
          heading: "Data-Driven Websites & Distributed Web Applications",
          body: "Most websites contain data records that persist information (user accounts; ecommerce items, orders, addresses, payment methods; social media accounts and posts). This data is stored in databases and dynamically inserted into a web page and read from web forms (covered further in 300–400 level BAS classes). Modern distributed web applications are built with:",
          bullets: [
            "A thin server-side layer, primarily responsible for data.",
            "A front-end written in a modern JavaScript framework (React, Angular, Vue, ...)."
          ],
          citation: "PDF 1 · pp. 7–9"
        }
      ],
      keyTerms: [
        {
          term: "Node.js",
          definition: "A runtime environment that executes JavaScript outside of the browser, enabling web servers and desktop apps to run JS code.",
          citation: "PDF 1 · pp. 5–6"
        },
        {
          term: "Express",
          definition: "A web server written for JavaScript.",
          citation: "PDF 1 · p. 5"
        },
        {
          term: "TypeScript",
          definition: "A strongly typed JavaScript alternative.",
          citation: "PDF 1 · p. 5"
        },
        {
          term: "jQuery",
          definition: "A popular wrapper for the JavaScript library.",
          citation: "PDF 1 · p. 5"
        },
        {
          term: "Distributed Web Applications",
          definition: "Modern architecture combining a thin server-side layer (primarily for data) with a front-end in a modern JS framework (React, Angular, Vue).",
          citation: "PDF 1 · p. 9"
        }
      ],
      examples: [
        {
          title: "Data-Driven Persistence Examples from Slides",
          code: "User accounts\nEcommerce: items, orders, addresses, payment methods\nSocial media: accounts, posts\n\nStored in databases -> dynamically inserted into web pages & read from web forms",
          note: "Connects client-side JS forms and APIs to upper-division BAS web development.",
          citation: "PDF 1 · pp. 7–8"
        }
      ],
      guidePrompts: [
        {
          question: "Study Guide Node.js Q1–Q3: What is Node.js? How does it differ from browser JS? Why is it used for server-side apps?",
          answer: "Node.js is a JavaScript runtime environment that executes JavaScript outside of the browser, allowing web servers (and desktop apps) to run JavaScript code.",
          citation: "Final Study Guide · Node.js Q1–Q3 · PDF 1 · pp. 5–6"
        },
        {
          question: "Study Guide Node.js Q4: What steps are required (high level) to create a new Node.js project?",
          answer: "The attached PDFs mention downloading Node and running JS outside the browser (PDF 1 p. 6), but do not list the step-by-step project initialization commands — verify against your Node.js lab or class notes.",
          unverifiedInSlides: true,
          citation: "Final Study Guide · Node.js Q4"
        }
      ]
    }
  ],
  flashcards: [
    {
      id: "fc-1",
      moduleId: "mod-arrays",
      conceptId: "arrays-fundamentals",
      front: "What are the three properties of a JavaScript array listed in the slides?",
      back: "1) Index-based access (stored/retrieved by positional index), 2) length property (size accessible via length), and 3) Mutable (elements can be added or removed after declaration).",
      citation: "PDF 5: Arrays & Objects · pp. 1–2"
    },
    {
      id: "fc-2",
      moduleId: "mod-arrays",
      conceptId: "arrays-fundamentals",
      front: "What are the two ways to declare an array in JavaScript?",
      back: "Using square bracket notation (e.g., [1, 2, 3]) or using the constructor method on the Array type (e.g., new Array(1, 2, 3)).",
      citation: "PDF 5: Arrays & Objects · p. 2 · Final Study Guide · Arrays Q1"
    },
    {
      id: "fc-3",
      moduleId: "mod-arrays",
      conceptId: "arrays-fundamentals",
      front: "Is Array.length a property or a function? How is it accessed?",
      back: "It is a property (NOT a function), accessed as myArray.length without parentheses.",
      citation: "PDF 5: Arrays & Objects · p. 4 · Final Study Guide · Arrays Q2"
    },
    {
      id: "fc-4",
      moduleId: "mod-arrays",
      conceptId: "arrays-fundamentals",
      front: "What is the data type of an array in JavaScript (typeof myArray)?",
      back: "\"object\" — there is no array data type in JavaScript. Each element inside the array has its own data type.",
      citation: "PDF 5: Arrays & Objects · p. 5 · Final Study Guide · Arrays Q5"
    },
    {
      id: "fc-5",
      moduleId: "mod-arrays",
      conceptId: "arrays-iteration-methods",
      front: "What range do valid indices of an array fall into?",
      back: "[0, arr.length - 1] (zero-based indexing from 0 up to length minus 1).",
      citation: "PDF 5: Arrays & Objects · pp. 3, 6"
    },
    {
      id: "fc-6",
      moduleId: "mod-arrays",
      conceptId: "arrays-iteration-methods",
      front: "What do push() and pop() do to an array and its length?",
      back: "push() adds new elements to the end (top-most index), increasing length by one. pop() removes an element at the end (top-most index), decreasing length by one.",
      citation: "PDF 5: Arrays & Objects · pp. 8–10 · Final Study Guide · Arrays Q7"
    },
    {
      id: "fc-7",
      moduleId: "mod-arrays",
      conceptId: "arrays-iteration-methods",
      front: "How does the forEach() method work on an array?",
      back: "forEach() is passed an anonymous function that is called on all elements/objects in the array.",
      citation: "PDF 5: Arrays & Objects · p. 8"
    },
    {
      id: "fc-8",
      moduleId: "mod-objects",
      conceptId: "objects-literals-properties",
      front: "What are the two parts of a JavaScript object, and how are both normally accessed?",
      back: "Properties (variables attached to the object representing attributes) and Methods (functions attached to the object representing actions). Both are accessed using dot-notation.",
      citation: "PDF 5: Arrays & Objects · pp. 10–11"
    },
    {
      id: "fc-9",
      moduleId: "mod-objects",
      conceptId: "objects-methods-this",
      front: "How do the slides distinguish a function from a method?",
      back: "A function is defined directly within the global space of a script (outside objects or other functions). A method is a function defined within an object.",
      citation: "PDF 5: Arrays & Objects · pp. 16–17 · Final Study Guide · Objects Q2"
    },
    {
      id: "fc-10",
      moduleId: "mod-objects",
      conceptId: "objects-methods-this",
      front: "What does the keyword \"this\" represent inside a method, and what is the rule for using it?",
      back: "Inside a method, \"this\" represents the object the method was called upon. Rule: You must use \"this\" to access any property or method within a method.",
      citation: "PDF 5: Arrays & Objects · pp. 18–19 · Final Study Guide · Objects Q5"
    },
    {
      id: "fc-11",
      moduleId: "mod-objects",
      conceptId: "objects-nested-brackets",
      front: "How do you declare and access an object property name that contains spaces?",
      back: "Surround the property name in quotes when declaring it. Because properties with spaces cannot use dot-notation, access them using square brackets (similar to array indexing, using the property name instead of an integer).",
      citation: "PDF 5: Arrays & Objects · pp. 22–24"
    },
    {
      id: "fc-12",
      moduleId: "mod-objects",
      conceptId: "objects-literals-properties",
      front: "How can you explore an unfamiliar object's properties (including nested arrays and objects)?",
      back: "Print the object to the REPL console and open it to explore its properties.",
      citation: "PDF 5: Arrays & Objects · pp. 12–14"
    },
    {
      id: "fc-13",
      moduleId: "mod-dom",
      conceptId: "dom-tree-selection",
      front: "What are elements in the DOM called, and what family-tree terms describe them?",
      back: "They are called elements or nodes, described as Parent & children, Ancestors & descendants, and Siblings.",
      citation: "PDF 6: The DOM · pp. 1–2"
    },
    {
      id: "fc-14",
      moduleId: "mod-dom",
      conceptId: "dom-tree-selection",
      front: "Which document methods select ONE element vs. MANY elements?",
      back: "One element: getElementById() and querySelector(). Many elements: querySelectorAll(), getElementsByTagName(), and getElementsByClassName().",
      citation: "PDF 6: The DOM · p. 2"
    },
    {
      id: "fc-15",
      moduleId: "mod-dom",
      conceptId: "dom-tree-selection",
      front: "What two array-like structures are returned by multi-element DOM methods, and how do they behave like arrays?",
      back: "NodeList and HTMLCollection. Both support access by index, a length property, and square-bracket notation.",
      citation: "PDF 6: The DOM · pp. 2–3"
    },
    {
      id: "fc-16",
      moduleId: "mod-dom",
      conceptId: "dom-styles-text-attrs-classes",
      front: "What two formatting rules apply when setting CSS via element.style?",
      back: "1) Dash-formatted CSS styles become camelCase (e.g., fontSize). 2) All style values are declared as strings regardless of contents.",
      citation: "PDF 6: The DOM · p. 3"
    },
    {
      id: "fc-17",
      moduleId: "mod-dom",
      conceptId: "dom-styles-text-attrs-classes",
      front: "Contrast innerHTML, innerText, and textContent.",
      back: "innerHTML assigns/returns text content AND HTML content; innerText assigns/returns text content while following text formatting; textContent assigns/returns text content while ignoring text formatting.",
      citation: "PDF 6: The DOM · p. 4"
    },
    {
      id: "fc-18",
      moduleId: "mod-dom",
      conceptId: "dom-styles-text-attrs-classes",
      front: "What is the difference between element.classList and element.className?",
      back: "element.classList returns a DOMTokenList representing the element's class attribute (with methods like add() and remove()). element.className retrieves or assigns the class attribute as a string.",
      citation: "PDF 6: The DOM · p. 5"
    },
    {
      id: "fc-19",
      moduleId: "mod-dom",
      conceptId: "dom-creating-elements",
      front: "What does document.createElement(tag) do, and is the new element automatically in the DOM?",
      back: "It creates a new element of the specified tag type. Newly created elements are NOT yet added to the DOM; they must be inserted as a child of a preexisting element (e.g., via appendChild()).",
      citation: "PDF 6: The DOM · p. 6 · Final Study Guide · DOM Q1–Q2"
    },
    {
      id: "fc-20",
      moduleId: "mod-dom",
      conceptId: "dom-traversal",
      front: "List the DOM traversal properties for parent, children, and siblings.",
      back: "Parent: parentElement. Children: children (returns HtmlCollection), firstElementChild, lastElementChild. Siblings: nextElementSibling, previousElementSibling.",
      citation: "PDF 6: The DOM · pp. 7–8 · Final Study Guide · DOM Q6"
    },
    {
      id: "fc-21",
      moduleId: "mod-events",
      conceptId: "events-handlers-listeners",
      front: "How do on* event properties differ from addEventListener()?",
      back: "on* properties include \"on\" and only register a single handler (setting it again keeps only the last one). addEventListener() omits \"on\" and allows registering multiple handlers that all execute.",
      citation: "PDF 4: Events · pp. 1, 6 · Final Study Guide · Event Handling Q1"
    },
    {
      id: "fc-22",
      moduleId: "mod-events",
      conceptId: "events-object-default-load",
      front: "What does event.target give you?",
      back: "The exact DOM element that an event was fired upon (useful to know which button was pressed or which textbox was typed in).",
      citation: "PDF 4: Events · p. 2 · Final Study Guide · Event Handling Q5"
    },
    {
      id: "fc-23",
      moduleId: "mod-events",
      conceptId: "events-object-default-load",
      front: "What does event.preventDefault() do?",
      back: "Prevents the browser's default action after an event handler completes (such as following an anchor link, submitting a form, or entering a pressed key into a textbox).",
      citation: "PDF 4: Events · p. 3 · Final Study Guide · Event Handling Q3"
    },
    {
      id: "fc-24",
      moduleId: "mod-events",
      conceptId: "events-object-default-load",
      front: "When does window.onload fire, and how does it help clean up HTML?",
      back: "It fires when the entire page is loaded (DOM and related files like stylesheets and images), allowing you to avoid placing <script> elements inside <body>.",
      citation: "PDF 4: Events · p. 3"
    },
    {
      id: "fc-25",
      moduleId: "mod-events",
      conceptId: "events-timers-types-bubbling",
      front: "Compare window.setTimeout() and window.setInterval(). What two arguments do both accept?",
      back: "setTimeout() performs a single action after a delay; setInterval() performs an action repeatedly at intervals. Both take: 1) a function to execute and 2) a time value in milliseconds.",
      citation: "PDF 4: Events · pp. 3–4 · Final Study Guide · Event Handling Q8"
    },
    {
      id: "fc-26",
      moduleId: "mod-events",
      conceptId: "events-timers-types-bubbling",
      front: "What events fire when an element gains vs. loses focus?",
      back: "Elements that receive focus fire onfocus; elements that lose focus fire onblur.",
      citation: "PDF 4: Events · p. 4"
    },
    {
      id: "fc-27",
      moduleId: "mod-events",
      conceptId: "events-timers-types-bubbling",
      front: "What event object do key events receive, and what property holds the entered character?",
      back: "Key events receive a KeyBoardEvent object, and event.key represents the value entered by the keyboard (such as \"a\", \"b\", \"c\").",
      citation: "PDF 4: Events · pp. 5–6"
    },
    {
      id: "fc-28",
      moduleId: "mod-events",
      conceptId: "events-timers-types-bubbling",
      front: "What is event bubbling and how do you disable it?",
      back: "After an event fires on the source element, bubbling fires the same event on all ancestor nodes in the DOM. Call event.stopPropagation() to disable bubbling so only the first handler executes.",
      citation: "PDF 4: Events · pp. 6–7 · Final Study Guide · Event Handling Q4"
    },
    {
      id: "fc-29",
      moduleId: "mod-async-apis",
      conceptId: "async-http-fetch",
      front: "What is the difference between synchronous and asynchronous execution?",
      back: "Synchronous: all instructions are performed in sequence from top-to-bottom. Asynchronous: instructions can be executed simultaneous to other instructions.",
      citation: "PDF 3: Async, JSON, HTTP & APIs · pp. 1–2 · Final Study Guide · Web APIs Q1"
    },
    {
      id: "fc-30",
      moduleId: "mod-async-apis",
      conceptId: "async-http-fetch",
      front: "List the three tools/ways for making asynchronous HTTP requests named in PDF 3.",
      back: "1) XMLHttpRequest objects (old AJAX way: Asynchronous JavaScript & XML), 2) Fetch API (new API built for easy HTTP communication), and 3) Third-party tools like Axios.js.",
      citation: "PDF 3: Async, JSON, HTTP & APIs · p. 4"
    },
    {
      id: "fc-31",
      moduleId: "mod-async-apis",
      conceptId: "async-http-fetch",
      front: "What are the 4 steps to work with a remote API using the Fetch API?",
      back: "Step #1: Identify the location of an API. Step #2: Make an HTTP request to the remote API. Step #3: Get the response and parse it as JSON text. Step #4: Do something with the returned data.",
      citation: "PDF 3: Async, JSON, HTTP & APIs · p. 5"
    },
    {
      id: "fc-32",
      moduleId: "mod-async-apis",
      conceptId: "json-format-methods",
      front: "How does JSON differ from JavaScript Object Literal Notation?",
      back: "All properties in JSON must be declared within quotes. JSON (JavaScript Object Notation) and JavaScript objects are not the same thing.",
      citation: "PDF 3: Async, JSON, HTTP & APIs · pp. 5–6 · Final Study Guide · Web APIs Q6"
    },
    {
      id: "fc-33",
      moduleId: "mod-async-apis",
      conceptId: "json-format-methods",
      front: "Compare JSON.stringify(text) and JSON.parse(text).",
      back: "JSON.stringify() converts an input JavaScript object into JSON text. JSON.parse() converts input JSON text into a usable JavaScript object.",
      citation: "PDF 3: Async, JSON, HTTP & APIs · pp. 7–8 · Final Study Guide · Web APIs Q7"
    },
    {
      id: "fc-34",
      moduleId: "mod-async-apis",
      conceptId: "async-http-fetch",
      front: "What does HTTP stand for in the slides, and where can you view HTTP requests and responses in the browser?",
      back: "Hypertext Transport Protocol. View both requests and responses using inspector -> network tab.",
      citation: "PDF 3: Async, JSON, HTTP & APIs · pp. 8–12 · Final Study Guide · Web APIs Q4"
    },
    {
      id: "fc-35",
      moduleId: "mod-async-apis",
      conceptId: "async-http-fetch",
      front: "Name the four HTTP verbs in the slides and what each does.",
      back: "GET: Requests one or more resources. POST: Adds a new resource. PUT/PATCH: Updates an existing resource. DELETE: Deletes a resource.",
      citation: "PDF 3: Async, JSON, HTTP & APIs · p. 12 · Final Study Guide · Web APIs Q5"
    },
    {
      id: "fc-36",
      moduleId: "mod-async-apis",
      conceptId: "web-apis-keys-testing",
      front: "What standards define a Web API, and what is an API key?",
      back: "A Web API uses HTTP as the transport protocol and JSON as the data interchange format, accessed at endpoints. An API key is a pregenerated hexadecimal value sent with fetch() requests to authenticate and identify the developer.",
      citation: "PDF 3: Async, JSON, HTTP & APIs · pp. 13–15 · Final Study Guide · Web APIs Q9"
    },
    {
      id: "fc-37",
      moduleId: "mod-forms",
      conceptId: "forms-html5-reading",
      front: "Which HTML5 built-in validation attributes are listed in PDF 2?",
      back: "required, minlength, maxlength, min, max, and patterns.",
      citation: "PDF 2: Forms & Regex · p. 1 · Final Study Guide · Web Forms Q2"
    },
    {
      id: "fc-38",
      moduleId: "mod-forms",
      conceptId: "forms-html5-reading",
      front: "What does the value property return on a dropdown (<select>) element?",
      back: "From the selected <option> element: the value attribute if present, or the text of the <option> if the value attribute is not present.",
      citation: "PDF 2: Forms & Regex · pp. 2–3 · Final Study Guide · Web Forms Q5"
    },
    {
      id: "fc-39",
      moduleId: "mod-forms",
      conceptId: "forms-html5-reading",
      front: "How do you read radio buttons vs. checkboxes in JavaScript?",
      back: "Both use the checked property to see if selected and the value property for their value. Because checkboxes are not grouped together, you must check the checked and value properties for each checkbox individually.",
      citation: "PDF 2: Forms & Regex · pp. 3–5 · Final Study Guide · Web Forms Q6"
    },
    {
      id: "fc-40",
      moduleId: "mod-forms",
      conceptId: "forms-custom-validation",
      front: "What three steps are required to manually validate form values, and how do you submit after custom validation?",
      back: "1) Select the form element, 2) Read user input, 3) Display feedback on bad input. Prevent regular submission first, then submit via JavaScript using the document.forms property after verifying each field.",
      citation: "PDF 2: Forms & Regex · pp. 6–7 · Final Study Guide · Web Forms Q7"
    },
    {
      id: "fc-41",
      moduleId: "mod-regex",
      conceptId: "regex-basics-special-chars",
      front: "What are the two ways to define a regular expression in JavaScript, and what method tests an input string?",
      back: "Regex literal notation (let pattern = /abc/;) or a RegExp object (let pattern = new RegExp('abc');). Use RegExp.test(string) to check if the pattern matches.",
      citation: "PDF 2: Forms & Regex · pp. 11–12 · Final Study Guide · Regex Q2, Q5"
    },
    {
      id: "fc-42",
      moduleId: "mod-regex",
      conceptId: "regex-basics-special-chars",
      front: "What do the regex special characters ^, $, ., \\, and \\\\ mean?",
      back: "^ = start of string; $ = end of string; . = any value except white space (slides) / any single character except newline (Study Guide); \\ = escape character; \\\\ = literal backslash.",
      citation: "PDF 2: Forms & Regex · p. 13 · Final Study Guide · Regex Q3"
    },
    {
      id: "fc-43",
      moduleId: "mod-regex",
      conceptId: "regex-classes-groups-optional",
      front: "What do the multiplicity characters *, +, and ? mean in a regular expression?",
      back: "* matches zero or more of the preceding character; + matches one or more of the preceding character; ? matches zero or one of the preceding character.",
      citation: "Final Study Guide · Regex Q3 · PDF 2 · p. 18"
    },
    {
      id: "fc-44",
      moduleId: "mod-regex",
      conceptId: "regex-classes-groups-optional",
      front: "What is a regex subgroup (...) used for, and what does the pipe | character do inside it?",
      back: "Subgroups (...) group characters to create shorter readable patterns, apply multiplicities to a group, and identify/replace group contents. The pipe | includes optional elements, matching any element on each side of the pipe.",
      citation: "PDF 2: Forms & Regex · pp. 18–20"
    },
    {
      id: "fc-45",
      moduleId: "mod-modern-js",
      conceptId: "modern-js-es6",
      front: "What is ECMAScript, when was ES6 released, and what are six ES6 features named in the slides?",
      back: "ECMAScript is the JavaScript language specification by Ecma. ES6 (2015) brought major changes: String template literals, Arrow functions (lambda functions), Destructuring assignment, let and const, Spread and rest syntax, and Classes.",
      citation: "PDF 1: Modern JS & Tools · pp. 1–4"
    },
    {
      id: "fc-46",
      moduleId: "mod-modern-js",
      conceptId: "js-tools-node-architecture",
      front: "What is Node.js and what two types of software does it allow JS code to run on?",
      back: "Node.js is a runtime environment that executes JavaScript outside of the browser, allowing web servers and desktop apps to run JS code.",
      citation: "PDF 1: Modern JS & Tools · pp. 5–6 · Final Study Guide · Node.js Q1–Q3"
    },
    {
      id: "fc-47",
      moduleId: "mod-modern-js",
      conceptId: "js-tools-node-architecture",
      front: "How are modern Distributed Web Applications built according to PDF 1?",
      back: "With a thin server-side layer primarily responsible for data, and a front-end written in a modern JavaScript framework (React, Angular, Vue, ...).",
      citation: "PDF 1: Modern JS & Tools · p. 9"
    }
  ],
  quiz: [
    {
      id: "q-1",
      moduleId: "mod-arrays",
      conceptId: "arrays-fundamentals",
      type: "mcq",
      prompt: "Which of the following is the correct way to access the length of an array?",
      options: ["myArray.length", "myArray.length()", "myArray.size", "myArray.size()"],
      correctIndex: 0,
      explanation: "The number of elements in an array is accessed using the Array.length property. PDF 5 p. 4 explicitly notes that length is NOT a function, so do not add parentheses.",
      citation: "PDF 5 · p. 4 · Final Study Guide · Arrays Q2"
    },
    {
      id: "q-2",
      moduleId: "mod-arrays",
      conceptId: "arrays-fundamentals",
      type: "mcq",
      prompt: "Which of the following is NOT a valid way to create a new JavaScript array?",
      options: [
        "let address = [1000, \"1st lane\", \"Seattle\", \"WA\", 98999];",
        "let meals = {\"steak & potatoes\", \"fish & chips\", \"Spaghetti\"};",
        "let numbers = new Array(100, 20, 18, 42);",
        "All three are valid array declarations"
      ],
      correctIndex: 1,
      explanation: "Arrays can be declared using square bracket notation ([...]) or the Array constructor (new Array(...)), and elements do not need to share the same type. Curly braces {} are not valid array syntax.",
      citation: "PDF 5 · p. 2 · Final Study Guide · Arrays Q1"
    },
    {
      id: "q-3",
      moduleId: "mod-arrays",
      conceptId: "arrays-fundamentals",
      type: "mcq",
      prompt: "The goal of the code below is to replace the last element in the prices array. What is wrong with it?",
      code: "let prices = [.99, 2.59, 3.99];\nlet newPrice = 9.99;\nprices[prices.length] = newPrice;",
      options: [
        "Array elements cannot be reassigned after declaration.",
        "prices.length is 3, which is past the last valid index (prices.length - 1, or 2), so it does not replace 3.99.",
        "newPrice must be converted to a string before assigning.",
        "Square brackets cannot be used to reassign array elements."
      ],
      correctIndex: 1,
      explanation: "Array indices are zero-based and fall in [0, arr.length - 1]. For a 3-element array, the last element is at index prices.length - 1 (index 2), not prices.length (index 3).",
      citation: "PDF 5 · pp. 3–4, 6 · Final Study Guide · Arrays Q3"
    },
    {
      id: "q-4",
      moduleId: "mod-arrays",
      conceptId: "arrays-fundamentals",
      type: "short",
      prompt: "What string does typeof myArray return for a JavaScript array?",
      placeholder: "Type the data type name...",
      acceptedAnswers: ["object", "\"object\"", "'object'"],
      displayAnswer: "object",
      explanation: "In JavaScript, the data type of an array is an object — there is no array data type.",
      citation: "PDF 5 · p. 5 · Final Study Guide · Arrays Q5"
    },
    {
      id: "q-5",
      moduleId: "mod-arrays",
      conceptId: "arrays-iteration-methods",
      type: "short",
      prompt: "What array method removes an element at the end (top-most index) of an array and decreases its length by one?",
      placeholder: "e.g., methodName()",
      acceptedAnswers: ["pop", "pop()", ".pop()", "array.pop()"],
      displayAnswer: "pop()",
      explanation: "The pop() function removes an element at the end (top-most index) of the array, decreasing the array length by one (whereas push() adds to the end).",
      citation: "PDF 5 · pp. 9–10 · Final Study Guide · Arrays Q7"
    },
    {
      id: "q-6",
      moduleId: "mod-arrays",
      conceptId: "arrays-iteration-methods",
      type: "mcq",
      prompt: "What is the output of the following code segment?",
      code: "let array = [1, 2, 3, 4];\nfoo(array);\n\nfunction foo(input) {\n    input.forEach(v => {\n        console.log(v ** 2);\n    });\n}",
      options: ["1, 2, 3, 4", "2, 4, 6, 8", "1, 4, 9, 16", "0, 1, 4, 9"],
      correctIndex: 2,
      explanation: "forEach() calls the arrow function on each element of [1, 2, 3, 4], logging each value squared (v ** 2): 1, 4, 9, and 16.",
      citation: "PDF 5 · p. 8 · PDF 1 · p. 3 · Final Study Guide · Arrays Q8"
    },
    {
      id: "q-7",
      moduleId: "mod-objects",
      conceptId: "objects-literals-properties",
      type: "mcq",
      prompt: "Which of the following object creation segments has a syntax error?",
      options: [
        "let dog = new Object(); dog.name = \"fluffy\";",
        "let dog = {}; dog['name'] = \"fluffy\";",
        "let dog = { name = \"fluffy\", eat: function(food) {} };",
        "let dog = { name: \"fluffy\", eat: function(food) {} };"
      ],
      correctIndex: 2,
      explanation: "Inside object literal curly braces { ... }, property names and values must be separated with a colon (:), not an equals sign (=).",
      citation: "PDF 5 · pp. 10–11 · Final Study Guide · Objects Q1"
    },
    {
      id: "q-8",
      moduleId: "mod-objects",
      conceptId: "objects-methods-this",
      type: "short",
      prompt: "When a function is defined within an object, what do we call it?",
      placeholder: "One word...",
      acceptedAnswers: ["method", "a method"],
      displayAnswer: "method",
      explanation: "A function defined directly in global space is called a function; a function defined within an object is called a method.",
      citation: "PDF 5 · pp. 16–17 · Final Study Guide · Objects Q2"
    },
    {
      id: "q-9",
      moduleId: "mod-objects",
      conceptId: "objects-methods-this",
      type: "short",
      prompt: "What keyword must you use inside a method to access any property or method of the object the method was called upon?",
      placeholder: "Type the keyword...",
      acceptedAnswers: ["this"],
      displayAnswer: "this",
      explanation: "Inside of a method, the keyword this represents the object the method was called upon, and you must use this to access any property or method within a method.",
      citation: "PDF 5 · pp. 18–19 · Final Study Guide · Objects Q5"
    },
    {
      id: "q-10",
      moduleId: "mod-objects",
      conceptId: "objects-nested-brackets",
      type: "short",
      prompt: "Given the movie object below, write the expression to access the genre of the movie.",
      code: "let movie = {\n    title: \"The Fellowship of the Ring\",\n    length: 178,\n    director: { fName: \"Peter\", lName: \"Jackson\" },\n    actors: [\"Elijah Wood\", \"Liv Tyler\", \"Christopher Lee\"],\n    story: { genre: \"Fantasy\", synopsis: \"There was a Hobbit...\" }\n};",
      placeholder: "e.g., movie...",
      acceptedAnswers: ["movie.story.genre", "movie[\"story\"][\"genre\"]", "movie['story']['genre']", "movie.story.genre;"],
      displayAnswer: "movie.story.genre",
      explanation: "Accessing properties of nested objects requires chaining dots with dot-notation (or using square brackets): movie.story.genre.",
      citation: "PDF 5 · pp. 21–22 · Final Study Guide · Objects Q4"
    },
    {
      id: "q-11",
      moduleId: "mod-objects",
      conceptId: "objects-nested-brackets",
      type: "mcq",
      prompt: "How must you access an object property whose name contains spaces?",
      options: [
        "Using standard dot-notation with underscores",
        "Using square-bracket notation with the quoted property name",
        "Using the this keyword only",
        "Properties cannot contain spaces even with quotes"
      ],
      correctIndex: 1,
      explanation: "Surrounding a property name in quotes allows spaces, and properties with spaces cannot be accessed with dot-notation; instead, access them with square brackets.",
      citation: "PDF 5 · pp. 22–24"
    },
    {
      id: "q-12",
      moduleId: "mod-objects",
      conceptId: "objects-nested-brackets",
      type: "mcq",
      prompt: "Which of the following correctly accesses the small cover art image in the nested song object (song -> album -> coverArt -> small)?",
      options: [
        "Only song.album.coverArt.small",
        "Only song[\"album\"][\"coverArt\"][\"small\"]",
        "Only song[\"album\"][\"coverArt\"].small",
        "All three expressions are valid"
      ],
      correctIndex: 3,
      explanation: "Dot-notation, square-bracket notation, and combinations of both validly access nested object properties.",
      citation: "PDF 5 · pp. 22, 24 · Final Study Guide · Objects Q6"
    },
    {
      id: "q-13",
      moduleId: "mod-dom",
      conceptId: "dom-tree-selection",
      type: "mcq",
      prompt: "Which two array-like structures are returned by DOM methods that select multiple elements?",
      options: [
        "Array and Object",
        "NodeList and HTMLCollection",
        "DOMTokenList and StringList",
        "ElementSet and TagCollection"
      ],
      correctIndex: 1,
      explanation: "Methods returning multiple DOM elements return either a NodeList or an HTMLCollection; both behave like arrays (index access, length property, square brackets).",
      citation: "PDF 6 · pp. 2–3"
    },
    {
      id: "q-14",
      moduleId: "mod-dom",
      conceptId: "dom-styles-text-attrs-classes",
      type: "mcq",
      prompt: "Which property assigns or returns ONLY text content while IGNORING text formatting?",
      options: ["innerHTML", "innerText", "textContent", "className"],
      correctIndex: 2,
      explanation: "innerHTML includes HTML content, innerText follows text formatting, and textContent assigns/returns text content while ignoring text formatting.",
      citation: "PDF 6 · p. 4"
    },
    {
      id: "q-15",
      moduleId: "mod-dom",
      conceptId: "dom-styles-text-attrs-classes",
      type: "mcq",
      prompt: "Which two rules apply when changing CSS styles via element.style in JavaScript?",
      options: [
        "Dash-formatted styles stay dashed, and numbers omit quotes.",
        "Dash-formatted styles become camelCase, and all styles are declared as strings.",
        "Styles must be uppercase, and only color is a string.",
        "Styles must be set via setAttribute() only."
      ],
      correctIndex: 1,
      explanation: "Dash-formatted CSS styles become camelCase (like element.style.fontSize), and all styles are declared as strings regardless of contents.",
      citation: "PDF 6 · p. 3"
    },
    {
      id: "q-16",
      moduleId: "mod-dom",
      conceptId: "dom-creating-elements",
      type: "short",
      prompt: "What method on document creates a new DOM element from a tag name parameter?",
      placeholder: "e.g., document.methodName()",
      acceptedAnswers: ["createelement", "createelement()", "document.createelement", "document.createelement()", "document.createelement(tag)"],
      displayAnswer: "document.createElement(tag)",
      explanation: "document.createElement(tag) creates a new element using the tag type provided in the parameter (note: it is not yet added to the DOM until inserted).",
      citation: "PDF 6 · p. 6 · Final Study Guide · DOM Q1"
    },
    {
      id: "q-17",
      moduleId: "mod-dom",
      conceptId: "dom-creating-elements",
      type: "mcq",
      prompt: "True or false: myElement.appendChild(\"<p>Hello <strong>World!</strong></p>\") is valid because appendChild() accepts a string of HTML markup.",
      options: [
        "True — appendChild() parses any HTML string automatically.",
        "False — appendChild() inserts a created DOM element node as the last child, not an HTML markup string."
      ],
      correctIndex: 1,
      explanation: "False. Elements should be created with document.createElement(tag), configured, and passed as DOM element nodes to appendChild(new). Adding elements via plain HTML text/innerHTML should be avoided.",
      citation: "PDF 6 · p. 6 · Final Study Guide · DOM Q2–Q3"
    },
    {
      id: "q-18",
      moduleId: "mod-dom",
      conceptId: "dom-traversal",
      type: "short",
      prompt: "What DOM property accesses the parent element of a selected element?",
      placeholder: "Type property name...",
      acceptedAnswers: ["parentelement", ".parentelement"],
      displayAnswer: "parentElement",
      explanation: "You can access the parent of a DOM element using the parentElement property.",
      citation: "PDF 6 · p. 7 · Final Study Guide · DOM Q6"
    },
    {
      id: "q-19",
      moduleId: "mod-dom",
      conceptId: "dom-traversal",
      type: "mcq",
      prompt: "What does the following code segment do?",
      code: "let child = document.body.firstElementChild;\nif (child.textContent !== \"\") {\n    console.log(child.textContent);\n}",
      options: [
        "Deletes the first child of <body> if it is empty.",
        "Selects the first child element of <body> and logs its text content if it is not an empty string.",
        "Logs the HTML markup of every child inside <body>.",
        "Selects the last child of <body> and changes its text."
      ],
      correctIndex: 1,
      explanation: "firstElementChild returns the first child element of document.body, and if its textContent is not an empty string, console.log() prints that text.",
      citation: "PDF 6 · pp. 4, 8 · Final Study Guide · DOM Q7"
    },
    {
      id: "q-20",
      moduleId: "mod-events",
      conceptId: "events-handlers-listeners",
      type: "mcq",
      prompt: "What happens if you assign two different functions to the same element's onclick property vs. registering both with addEventListener(\"click\", ...)?",
      options: [
        "Both approaches execute both functions.",
        "onclick executes only the last assigned function; addEventListener() executes all registered functions.",
        "onclick executes only the first function; addEventListener() overwrites previous handlers.",
        "addEventListener() requires keeping the \"on\" prefix (\"onclick\")."
      ],
      correctIndex: 1,
      explanation: "on* properties register only a single handler (only the last value handles the event). addEventListener() omits \"on\" and allows registering multiple handlers that all execute.",
      citation: "PDF 4 · pp. 1, 6 · Final Study Guide · Event Handling Q1"
    },
    {
      id: "q-21",
      moduleId: "mod-events",
      conceptId: "events-object-default-load",
      type: "short",
      prompt: "What method is called on the event object to stop the default browser action (like following a link or submitting a form)?",
      placeholder: "e.g., event.methodName()",
      acceptedAnswers: ["preventdefault", "preventdefault()", "event.preventdefault", "event.preventdefault()"],
      displayAnswer: "event.preventDefault()",
      explanation: "Calling event.preventDefault() prevents the browser's default action from running after the event handler completes.",
      citation: "PDF 4 · p. 3 · Final Study Guide · Event Handling Q3"
    },
    {
      id: "q-22",
      moduleId: "mod-events",
      conceptId: "events-timers-types-bubbling",
      type: "short",
      prompt: "What method is called on the event object to disable event bubbling so ancestor handlers do not fire?",
      placeholder: "e.g., event.methodName()",
      acceptedAnswers: ["stoppropagation", "stoppropagation()", "event.stoppropagation", "event.stoppropagation()"],
      displayAnswer: "event.stopPropagation()",
      explanation: "Calling event.stopPropagation() disables event bubbling and ensures only the first event handler executes.",
      citation: "PDF 4 · p. 7 · Final Study Guide · Event Handling Q4"
    },
    {
      id: "q-23",
      moduleId: "mod-events",
      conceptId: "events-object-default-load",
      type: "short",
      prompt: "What property on the event object tells you which specific DOM element the event was fired upon?",
      placeholder: "e.g., event.property",
      acceptedAnswers: ["target", "event.target"],
      displayAnswer: "event.target",
      explanation: "event.target identifies the exact element an event was fired upon (such as which button was pressed or which textbox was typed in).",
      citation: "PDF 4 · p. 2 · Final Study Guide · Event Handling Q5"
    },
    {
      id: "q-24",
      moduleId: "mod-events",
      conceptId: "events-timers-types-bubbling",
      type: "mcq",
      prompt: "Which function runs code repeatedly on an interval, and what two arguments does it accept?",
      options: [
        "window.setTimeout() — accepts a function and a time in seconds",
        "window.setInterval() — accepts a function and a time in milliseconds",
        "window.onload() — accepts an element and a delay",
        "window.setInterval() — accepts only a time in milliseconds"
      ],
      correctIndex: 1,
      explanation: "window.setInterval() performs an action repeatedly at intervals and accepts two arguments: a function to execute and a time value in milliseconds.",
      citation: "PDF 4 · p. 4 · Final Study Guide · Event Handling Q8"
    },
    {
      id: "q-25",
      moduleId: "mod-events",
      conceptId: "events-timers-types-bubbling",
      type: "mcq",
      prompt: "When an element loses focus (such as when a user tabs away from an input), which event fires?",
      options: ["onfocus", "onblur", "onload", "onkeydown"],
      correctIndex: 1,
      explanation: "Elements that receive focus fire onfocus; elements that lose focus fire onblur.",
      citation: "PDF 4 · p. 4"
    },
    {
      id: "q-26",
      moduleId: "mod-async-apis",
      conceptId: "async-http-fetch",
      type: "mcq",
      prompt: "How does asynchronous execution differ from synchronous execution?",
      options: [
        "Synchronous runs top-to-bottom in sequence; asynchronous allows instructions to execute simultaneous to other instructions.",
        "Asynchronous always executes strictly top-to-bottom; synchronous skips lines.",
        "Synchronous only works with HTTP; asynchronous only works with arrays.",
        "There is no difference between them."
      ],
      correctIndex: 0,
      explanation: "In synchronous execution, all instructions are performed in sequence from top-to-bottom. In asynchronous execution, instructions can be executed simultaneous to other instructions.",
      citation: "PDF 3 · pp. 1–2 · Final Study Guide · Web APIs Q1"
    },
    {
      id: "q-27",
      moduleId: "mod-async-apis",
      conceptId: "async-http-fetch",
      type: "mcq",
      prompt: "Which HTTP verb is used to UPDATE an existing resource on a server?",
      options: ["GET", "POST", "PUT/PATCH", "DELETE"],
      correctIndex: 2,
      explanation: "GET requests resources, POST adds a new resource, PUT/PATCH updates an existing resource, and DELETE deletes a resource.",
      citation: "PDF 3 · p. 12 · Final Study Guide · Web APIs Q5"
    },
    {
      id: "q-28",
      moduleId: "mod-async-apis",
      conceptId: "json-format-methods",
      type: "short",
      prompt: "What JavaScript method converts incoming JSON text into a usable JavaScript object?",
      placeholder: "e.g., JSON.methodName()",
      acceptedAnswers: ["json.parse", "json.parse()", "json.parse(text)"],
      displayAnswer: "JSON.parse()",
      explanation: "JSON.parse(text) converts input JSON text into a JavaScript object (while JSON.stringify() converts an object into JSON text).",
      citation: "PDF 3 · p. 8 · Final Study Guide · Web APIs Q7"
    },
    {
      id: "q-29",
      moduleId: "mod-async-apis",
      conceptId: "json-format-methods",
      type: "mcq",
      prompt: "What is the key syntactic difference between JavaScript Object Literal Notation and JSON highlighted in PDF 3?",
      options: [
        "JSON uses square brackets instead of curly braces for objects.",
        "All properties in JSON must be declared within quotes.",
        "JSON cannot store numbers.",
        "JSON and JavaScript objects are identical."
      ],
      correctIndex: 1,
      explanation: "PDF 3 p. 6 emphasizes that JSON is very similar to Object Literal Notation except all properties must be declared within quotes, and JSON and JS objects are not the same thing.",
      citation: "PDF 3 · p. 6 · Final Study Guide · Web APIs Q6"
    },
    {
      id: "q-30",
      moduleId: "mod-async-apis",
      conceptId: "web-apis-keys-testing",
      type: "short",
      prompt: "What pregenerated hexadecimal authentication value is sent with fetch() requests to identify the developer to a public API?",
      placeholder: "Two words...",
      acceptedAnswers: ["api key", "an api key", "api keys"],
      displayAnswer: "API key",
      explanation: "An API key authenticates users using a pregenerated hexadecimal value sent with fetch() requests to identify the developer.",
      citation: "PDF 3 · pp. 14–15 · Final Study Guide · Web APIs Q9"
    },
    {
      id: "q-31",
      moduleId: "mod-forms",
      conceptId: "forms-html5-reading",
      type: "mcq",
      prompt: "On a dropdown (<select>), what does the value property return if the selected <option> element does NOT have a value attribute?",
      options: [
        "undefined",
        "The text of the selected <option> element",
        "The index number of the option",
        "An empty string"
      ],
      correctIndex: 1,
      explanation: "PDF 2 p. 3 states that a dropdown's value property is the value attribute of the selected <option> if present, or the text of the <option> if the value attribute is not present.",
      citation: "PDF 2 · p. 3 · Final Study Guide · Web Forms Q5"
    },
    {
      id: "q-32",
      moduleId: "mod-forms",
      conceptId: "forms-html5-reading",
      type: "short",
      prompt: "What property do you check on a radio button or checkbox to determine if it is selected?",
      placeholder: "Type property name...",
      acceptedAnswers: ["checked", ".checked"],
      displayAnswer: "checked",
      explanation: "You use the checked property to determine whether a radio button or checkbox is selected (then read value as needed).",
      citation: "PDF 2 · pp. 3–5 · Final Study Guide · Web Forms Q6"
    },
    {
      id: "q-33",
      moduleId: "mod-forms",
      conceptId: "forms-custom-validation",
      type: "short",
      prompt: "After preventing default submission and verifying each field in a custom validation routine, what document property do the slides say you can use to submit the form through JavaScript?",
      placeholder: "e.g., document...",
      acceptedAnswers: ["document.forms", "forms"],
      displayAnswer: "document.forms",
      explanation: "PDF 2 p. 7 specifies preventing regular submission, verifying each field, and using the document.forms property to submit the form through JavaScript.",
      citation: "PDF 2 · p. 7 · Final Study Guide · Web Forms Q7"
    },
    {
      id: "q-34",
      moduleId: "mod-regex",
      conceptId: "regex-basics-special-chars",
      type: "short",
      prompt: "What method on a RegExp object determines whether a regex pattern matches an input string?",
      placeholder: "e.g., RegExp.methodName()",
      acceptedAnswers: ["test", "test()", "regexp.test", "regexp.test()", "regexp.test(string)", ".test()"],
      displayAnswer: "RegExp.test(string)",
      explanation: "You use the RegExp.test(string) method to determine if the regex pattern matches an input string.",
      citation: "PDF 2 · p. 12 · Final Study Guide · Regex Q5"
    },
    {
      id: "q-35",
      moduleId: "mod-regex",
      conceptId: "regex-classes-groups-optional",
      type: "mcq",
      prompt: "In regular expressions, what does the + multiplicity symbol mean?",
      options: [
        "Matches zero or one of the preceding character",
        "Matches zero or more of the preceding character",
        "Matches one or more of the preceding character",
        "Matches the end of a string"
      ],
      correctIndex: 2,
      explanation: "From Final Study Guide Regex Q3: + matches one or more of the preceding character (* is zero or more, ? is zero or one, $ is end of string).",
      citation: "Final Study Guide · Regex Q3 · PDF 2 · p. 18"
    },
    {
      id: "q-36",
      moduleId: "mod-regex",
      conceptId: "regex-classes-groups-optional",
      type: "mcq",
      prompt: "What character is placed inside a regex subgroup (...) to include optional alternative elements (matching any element on either side)?",
      options: ["&", "|", "^", "\\"],
      correctIndex: 1,
      explanation: "The pipe | character includes optional elements within a subgroup and matches any element on each side of the pipe.",
      citation: "PDF 2 · pp. 19–20"
    },
    {
      id: "q-37",
      moduleId: "mod-modern-js",
      conceptId: "modern-js-es6",
      type: "mcq",
      prompt: "What alternative name are ES6 arrow functions sometimes called in PDF 1?",
      options: ["Closure functions", "Lambda functions", "Callback methods", "Static functions"],
      correctIndex: 1,
      explanation: "PDF 1 p. 4 explicitly notes that arrow functions are sometimes called lambda functions.",
      citation: "PDF 1 · p. 4"
    },
    {
      id: "q-38",
      moduleId: "mod-modern-js",
      conceptId: "js-tools-node-architecture",
      type: "mcq",
      prompt: "Which statement accurately describes Node.js according to PDF 1?",
      options: [
        "A front-end UI framework like React and Angular",
        "A strongly typed alternative to JavaScript",
        "A runtime environment that executes JavaScript outside of the browser (enabling web servers and desktop apps)",
        "A wrapper for the jQuery library"
      ],
      correctIndex: 2,
      explanation: "Node.js is a runtime environment that executes JavaScript outside of the browser, allowing web servers and desktop apps to run JS code. (TypeScript is the strongly typed alternative; Express is a JS web server.)",
      citation: "PDF 1 · pp. 5–6 · Final Study Guide · Node.js Q1–Q3"
    },
    {
      id: "q-39",
      moduleId: "mod-objects",
      conceptId: "objects-literals-properties",
      type: "code",
      prompt: "Write a const review object literal representing a movie review. Include: username (string), rating (number from 1 to 5), favorited (boolean), and text (a review string).",
      placeholder: "const review = {\n  \n};",
      runnerKey: "code-review-object",
      solution: "const review = {\n  username: \"coder117\",\n  rating: 5,\n  favorited: true,\n  text: \"A memorable adventure from start to finish.\"\n};",
      explanation: "Object literal notation wraps key: value pairs inside curly braces { }. Each property can hold a different data type (strings, numbers, booleans).",
      citation: "Final Study Guide · Objects Q3 · PDF 5 · pp. 10–11"
    },
    {
      id: "q-40",
      moduleId: "mod-objects",
      conceptId: "objects-nested-brackets",
      type: "code",
      prompt: "Given the movie object preloaded below, write console.log() statements to print: (1) the movie length, (2) the movie genre, (3) the first actor listed, and (4) the director's first and last name.",
      code: "let movie = {\n  title: \"The Fellowship of the Ring\",\n  length: 178,\n  director: { fName: \"Peter\", lName: \"Jackson\" },\n  actors: [\"Elijah Wood\", \"Liv Tyler\", \"Christopher Lee\"],\n  story: { genre: \"Fantasy\", synopsis: \"There was a Hobbit that lived in the ground...\" }\n};",
      placeholder: "console.log(movie...);",
      runnerKey: "code-movie-access",
      solution: "console.log(movie.length);\nconsole.log(movie.story.genre);\nconsole.log(movie.actors[0]);\nconsole.log(movie.director.fName + \" \" + movie.director.lName);",
      explanation: "Use dot-notation chaining for nested objects (movie.story.genre, movie.director.fName) and zero-based square brackets for nested arrays (movie.actors[0]).",
      citation: "Final Study Guide · Objects Q4 · PDF 5 · pp. 3, 21–22"
    },
    {
      id: "q-41",
      moduleId: "mod-arrays",
      conceptId: "arrays-fundamentals",
      type: "code",
      prompt: "Given prices and newPrice preloaded below, write one statement using prices.length to replace the LAST element in prices with newPrice (fixing the Study Guide Arrays Q3 bug).",
      code: "let prices = [0.99, 2.59, 3.99];\nlet newPrice = 9.99;",
      placeholder: "prices[...] = newPrice;",
      runnerKey: "code-prices-replace",
      solution: "prices[prices.length - 1] = newPrice;",
      explanation: "Array indices are zero-based in [0, arr.length - 1], so the last element is at prices.length - 1 (not prices.length).",
      citation: "Final Study Guide · Arrays Q3 · PDF 5 · pp. 3–4, 6"
    },
    {
      id: "q-42",
      moduleId: "mod-arrays",
      conceptId: "arrays-iteration-methods",
      type: "code",
      prompt: "Given the items array preloaded below, write BOTH a traditional for loop (using items.length) AND a for...of loop that print every element of items with console.log().",
      code: "let items = [\"Flour\", \"Baking Soda\", \"Sugar\"];",
      placeholder: "for (let i = 0; ...) {\n  \n}\n\nfor (let item of items) {\n  \n}",
      runnerKey: "code-array-loops",
      solution: "for (let i = 0; i < items.length; i++) {\n  console.log(items[i]);\n}\n\nfor (let item of items) {\n  console.log(item);\n}",
      explanation: "Traditional for loops iterate indices across [0, arr.length - 1], while for...of executes a block directly for each element in the array.",
      citation: "Final Study Guide · Arrays Q9 · PDF 5 · pp. 6–7"
    },
    {
      id: "q-43",
      moduleId: "mod-dom",
      conceptId: "dom-creating-elements",
      type: "code",
      prompt: "Using document.createElement() and appendChild() (NO innerHTML), build a <ul> containing three <li> elements (\"Flour\", \"Baking Soda\", \"Sugar\") and append the <ul> to document.body.",
      placeholder: "let ul = document.createElement(\"ul\");\n...",
      runnerKey: "code-dom-ul",
      solution: "let ul = document.createElement(\"ul\");\nlet list = [\"Flour\", \"Baking Soda\", \"Sugar\"];\nfor (let name of list) {\n  let li = document.createElement(\"li\");\n  li.textContent = name;\n  ul.appendChild(li);\n}\ndocument.body.appendChild(ul);",
      explanation: "Create elements with document.createElement(tag), update their text property (avoiding innerHTML), and attach them into the DOM using appendChild().",
      citation: "Final Study Guide · DOM Q4 · PDF 6 · pp. 6–7"
    },
    {
      id: "q-44",
      moduleId: "mod-dom",
      conceptId: "dom-styles-text-attrs-classes",
      type: "code",
      prompt: "Using document.querySelectorAll(), write code to: (1) set backgroundColor on all <p> elements, (2) append \"!\" to the text of all .important elements, and (3) add the class \"form-element\" to all <input> elements.",
      placeholder: "for (let p of document.querySelectorAll(\"p\")) {\n  \n}",
      runnerKey: "code-dom-qsa",
      solution: "for (let p of document.querySelectorAll(\"p\")) {\n  p.style.backgroundColor = \"yellow\";\n}\nfor (let el of document.querySelectorAll(\".important\")) {\n  el.textContent += \"!\";\n}\nfor (let inp of document.querySelectorAll(\"input\")) {\n  inp.classList.add(\"form-element\");\n}",
      explanation: "querySelectorAll() selects matching DOM groups; inline styles use camelCase string values, textContent updates text, and classList.add() appends CSS classes.",
      citation: "Final Study Guide · DOM Q5 · PDF 6 · pp. 2–5"
    },
    {
      id: "q-45",
      moduleId: "mod-events",
      conceptId: "events-handlers-listeners",
      type: "code",
      prompt: "Select the <textarea> element using document.querySelector(\"textarea\") and attach a \"mousemove\" event listener using addEventListener() (remember to omit \"on\") that calls console.log(\"moved\").",
      placeholder: "let area = document.querySelector(\"textarea\");\n...",
      runnerKey: "code-event-mousemove",
      solution: "let area = document.querySelector(\"textarea\");\narea.addEventListener(\"mousemove\", function(event) {\n  console.log(\"moved\");\n});",
      explanation: "addEventListener() registers event handlers by event name without the \"on\" prefix (\"mousemove\").",
      citation: "Final Study Guide · Event Handling Q9 · PDF 4 · pp. 1, 6"
    },
    {
      id: "q-46",
      moduleId: "mod-events",
      conceptId: "events-timers-types-bubbling",
      type: "code",
      prompt: "Write a function named handleClick(event) that stops the browser's default event action AND disables event bubbling to ancestor DOM nodes.",
      placeholder: "function handleClick(event) {\n  \n}",
      runnerKey: "code-event-stop",
      solution: "function handleClick(event) {\n  event.preventDefault();\n  event.stopPropagation();\n}",
      explanation: "event.preventDefault() stops default browser actions (like form submit or link navigation), and event.stopPropagation() disables event bubbling up to ancestor nodes.",
      citation: "Final Study Guide · Event Handling Q3–Q4 · PDF 4 · pp. 3, 7"
    },
    {
      id: "q-47",
      moduleId: "mod-async-apis",
      conceptId: "json-format-methods",
      type: "code",
      prompt: "Given the book object preloaded below, convert book into JSON text stored in let jsonText using JSON.stringify(), then convert jsonText back into a JS object stored in let parsedBook using JSON.parse().",
      code: "let book = { title: \"Dune\", pages: 412 };",
      placeholder: "let jsonText = ...\nlet parsedBook = ...",
      runnerKey: "code-json-roundtrip",
      solution: "let jsonText = JSON.stringify(book);\nlet parsedBook = JSON.parse(jsonText);",
      explanation: "JSON.stringify() converts a JavaScript object into JSON text (with quoted property names), and JSON.parse() converts JSON text back into a usable JavaScript object.",
      citation: "Final Study Guide · Web APIs Q7 · PDF 3 · pp. 7–8"
    },
    {
      id: "q-48",
      moduleId: "mod-forms",
      conceptId: "forms-html5-reading",
      type: "code",
      prompt: "Write DOM code to select all radio buttons where name=\"choice\" using document.querySelectorAll(), loop through them checking the checked property, and console.log() the selected radio button's value property.",
      placeholder: "let radios = document.querySelectorAll(...);\n...",
      runnerKey: "code-forms-radios",
      solution: "let radios = document.querySelectorAll('input[name=\"choice\"]');\nfor (let radio of radios) {\n  if (radio.checked) {\n    console.log(radio.value);\n  }\n}",
      explanation: "Use querySelectorAll('input[name=\"choice\"]') to select the grouped radio inputs, identify the selected one via .checked, and read its .value property.",
      citation: "Final Study Guide · Web Forms Q4, Q6 · PDF 2 · pp. 3–4"
    },
    {
      id: "q-49",
      moduleId: "mod-regex",
      conceptId: "regex-basics-special-chars",
      type: "code",
      prompt: "Given userInput preloaded for testing, define a regex pattern for a Social Security Number (xxx-xx-xxxx) and write an if/else statement using pattern.test(userInput) that calls console.log(\"Valid\") when it matches and console.log(\"Invalid\") otherwise.",
      code: "let userInput = \"123-45-6789\";",
      placeholder: "let pattern = /.../;\nif (pattern.test(userInput)) {\n  \n}",
      runnerKey: "code-regex-ssn",
      solution: "let pattern = /^[0-9]{3}-[0-9]{2}-[0-9]{4}$/;\nif (pattern.test(userInput)) {\n  console.log(\"Valid\");\n} else {\n  console.log(\"Invalid\");\n}",
      explanation: "Anchors ^ and $ enforce exact full-string matching, [0-9] matches a single numeric digit, and RegExp.test(string) returns true or false inside an if statement.",
      citation: "Final Study Guide · Regex Q4–Q6 · PDF 2 · pp. 11–13, 17, 22"
    },
    {
      id: "q-50",
      moduleId: "mod-regex",
      conceptId: "regex-classes-groups-optional",
      type: "code",
      prompt: "Define let pattern = /.../; that matches any sentence starting with Microsoft, Apple, Nvidia, AMD, or Google (using ^, subgroups (...), and the pipe | character).",
      placeholder: "let pattern = /.../;",
      runnerKey: "code-regex-company",
      solution: "let pattern = /^(Microsoft|Apple|Nvidia|AMD|Google)/;",
      explanation: "^ anchors the match to the start of the string, (...) defines a subgroup, and | allows optional matching of any element on each side of the pipe.",
      citation: "Final Study Guide · Regex Q4 · PDF 2 · pp. 13, 18–20"
    },
    {
      id: "q-51",
      moduleId: "mod-modern-js",
      conceptId: "modern-js-es6",
      type: "code",
      prompt: "Write an ES6 arrow function assigned to const square that accepts one parameter n and returns n squared (n ** 2 or n * n).",
      placeholder: "const square = ...",
      runnerKey: "code-es6-arrow",
      solution: "const square = (n) => n ** 2;",
      explanation: "ES6 arrow functions (also called lambda functions) use either (params) => function-body or (params) => { function-body }.",
      citation: "PDF 1 · pp. 2–4 · Final Study Guide · Arrays Q8"
    }
  ],
  codePractice: {
    "arrays-fundamentals": {
      title: "Practice: Declare, Measure & Reassign an Array",
      goal: "Build a mixed-type array, inspect its length and typeof, and safely replace its last element using zero-based indexing.",
      citation: "PDF 5 · pp. 1–6 · Final Study Guide · Arrays Q1–Q5",
      runnable: true,
      steps: [
        { instruction: "Declare an array named prices using square bracket notation [ ... ] with at least 3 numbers.", hint: "let prices = [0.99, 2.59, 3.99];", pattern: "\\b(let|const|var)\\s+prices\\s*=\\s*\\[[^\\]]+\\]" },
        { instruction: "Log the array size using the length property (no parentheses!).", hint: "console.log(prices.length);", pattern: "prices\\.length(?!\\s*\\()" },
        { instruction: "Replace the last element at index prices.length - 1 with 9.99.", hint: "prices[prices.length - 1] = 9.99;", pattern: "prices\\s*\\[\\s*prices\\.length\\s*-\\s*1\\s*\\]\\s*=" },
        { instruction: "Log typeof prices to verify arrays have the \"object\" data type.", hint: "console.log(typeof prices);", pattern: "typeof\\s+prices" }
      ],
      solution: "let prices = [0.99, 2.59, 3.99];\nconsole.log(prices.length);\nprices[prices.length - 1] = 9.99;\nconsole.log(prices);\nconsole.log(typeof prices);"
    },
    "arrays-iteration-methods": {
      title: "Practice: push(), pop() & Array Loops",
      goal: "Mutate the end of an array with push()/pop() and iterate over it using for, for...of, and forEach().",
      citation: "PDF 5 · pp. 6–10 · Final Study Guide · Arrays Q7–Q9",
      runnable: true,
      preloadedCode: "let nums = [1, 2, 3, 4];",
      steps: [
        { instruction: "Add a new number to the end of nums using push().", hint: "nums.push(5);", pattern: "nums\\.push\\s*\\(" },
        { instruction: "Remove the last element from nums using pop().", hint: "nums.pop();", pattern: "nums\\.pop\\s*\\(" },
        { instruction: "Write a for...of loop logging each element in nums.", hint: "for (let n of nums) { console.log(n); }", pattern: "for\\s*\\([^)]*\\bof\\s+nums\\s*\\)" },
        { instruction: "Call nums.forEach() with an arrow function that logs v ** 2.", hint: "nums.forEach(v => { console.log(v ** 2); });", pattern: "nums\\.forEach\\s*\\(" }
      ],
      solution: "nums.push(5);\nnums.pop();\nfor (let n of nums) {\n  console.log(n);\n}\nnums.forEach(v => {\n  console.log(v ** 2);\n});"
    },
    "objects-literals-properties": {
      title: "Practice: Build a Movie Review Object Literal",
      goal: "Create an object literal with mixed data types (string, number, boolean) and read its properties with dot-notation.",
      citation: "PDF 5 · pp. 10–14 · Final Study Guide · Objects Q1, Q3",
      runnable: true,
      steps: [
        { instruction: "Declare const review = { ... } using colons (:) between property names and values.", hint: "const review = { username: \"alex\", ... };", pattern: "\\b(const|let|var)\\s+review\\s*=\\s*\\{" },
        { instruction: "Add username (string), rating (1–5 number), favorited (true/false boolean), and text (string).", hint: "username: \"alex\", rating: 5, favorited: true, text: \"Great movie!\"", pattern: "username\\s*:[\\s\\S]*rating\\s*:[\\s\\S]*favorited\\s*:\\s*(true|false)" },
        { instruction: "Access and console.log() at least one property using dot-notation (e.g., review.username).", hint: "console.log(review.username);", pattern: "review\\.[a-zA-Z_]" }
      ],
      solution: "const review = {\n  username: \"coder117\",\n  rating: 5,\n  favorited: true,\n  text: \"A classic story with great pacing.\"\n};\nconsole.log(review.username);\nconsole.log(typeof review.favorited);"
    },
    "objects-methods-this": {
      title: "Practice: Define an Object Method Using \"this\"",
      goal: "Attach an anonymous function as a method inside an object and access properties using the required this keyword.",
      citation: "PDF 5 · pp. 15–20 · Final Study Guide · Objects Q1, Q2, Q5",
      runnable: true,
      steps: [
        { instruction: "Declare a dog object with a name property (e.g., \"fluffy\").", hint: "let dog = { name: \"fluffy\", ... };", pattern: "\\b(let|const|var)\\s+dog\\s*=\\s*\\{[\\s\\S]*name\\s*:" },
        { instruction: "Add an eat method using an anonymous function(food) inside dog.", hint: "eat: function(food) { ... }", pattern: "eat\\s*:\\s*function\\s*\\(" },
        { instruction: "Inside eat, use this.name to log what the dog ate.", hint: "console.log(this.name + \" ate \" + food);", pattern: "this\\.name" },
        { instruction: "Call dog.eat(\"kibble\") using dot-notation.", hint: "dog.eat(\"kibble\");", pattern: "dog\\.eat\\s*\\(" }
      ],
      solution: "let dog = {\n  name: \"fluffy\",\n  eat: function(food) {\n    console.log(this.name + \" ate \" + food);\n  }\n};\ndog.eat(\"kibble\");"
    },
    "objects-nested-brackets": {
      title: "Practice: Nested Objects & Square-Bracket Access",
      goal: "Read deeply nested properties using dot chaining, nested array indexing, and square-bracket notation for keys with spaces.",
      citation: "PDF 5 · pp. 21–24 · Final Study Guide · Objects Q4, Q6",
      runnable: true,
      preloadedCode: "let movie = {\n  title: \"The Fellowship of the Ring\",\n  length: 178,\n  \"release year\": 2001,\n  director: { fName: \"Peter\", lName: \"Jackson\" },\n  actors: [\"Elijah Wood\", \"Liv Tyler\", \"Christopher Lee\"],\n  story: { genre: \"Fantasy\" }\n};",
      steps: [
        { instruction: "Log the nested genre using chained dot-notation (movie.story.genre).", hint: "console.log(movie.story.genre);", pattern: "movie\\.story\\.genre" },
        { instruction: "Log the first actor from the nested actors array at index 0.", hint: "console.log(movie.actors[0]);", pattern: "movie\\.actors\\s*\\[\\s*0\\s*\\]" },
        { instruction: "Log the director's first and last name from movie.director.", hint: "console.log(movie.director.fName, movie.director.lName);", pattern: "movie\\.director\\.fName[\\s\\S]*movie\\.director\\.lName" },
        { instruction: "Access the spaced property \"release year\" using square brackets.", hint: "console.log(movie[\"release year\"]);", pattern: "movie\\s*\\[\\s*[\"']release year[\"']\\s*\\]" }
      ],
      solution: "console.log(movie.story.genre);\nconsole.log(movie.actors[0]);\nconsole.log(movie.director.fName + \" \" + movie.director.lName);\nconsole.log(movie[\"release year\"]);"
    },
    "dom-tree-selection": {
      title: "Practice: Select Single & Multiple DOM Elements",
      goal: "Practice calling single-element and multi-element DOM selector methods on the document object.",
      citation: "PDF 6 · pp. 2–3 · Final Study Guide · DOM Q5",
      runnable: false,
      steps: [
        { instruction: "Select one element by ID using document.getElementById().", hint: "let header = document.getElementById(\"main-title\");", pattern: "document\\.getElementById\\s*\\(" },
        { instruction: "Select a single element by CSS selector using document.querySelector().", hint: "let firstPara = document.querySelector(\"p\");", pattern: "document\\.querySelector\\s*\\(" },
        { instruction: "Select a NodeList of all paragraphs using document.querySelectorAll(\"p\").", hint: "let allParas = document.querySelectorAll(\"p\");", pattern: "document\\.querySelectorAll\\s*\\(\\s*[\"']p[\"']\\s*\\)" },
        { instruction: "Select an HTMLCollection by class name using document.getElementsByClassName().", hint: "let important = document.getElementsByClassName(\"important\");", pattern: "document\\.getElementsByClassName\\s*\\(" }
      ],
      solution: "let header = document.getElementById(\"main-title\");\nlet firstPara = document.querySelector(\"p\");\nlet allParas = document.querySelectorAll(\"p\");\nlet important = document.getElementsByClassName(\"important\");"
    },
    "dom-styles-text-attrs-classes": {
      title: "Practice: Update Styles, Text, Attributes & CSS Classes",
      goal: "Apply camelCase inline styles, update textContent, set an HTML attribute, and add a CSS class with classList.",
      citation: "PDF 6 · pp. 3–5 · Final Study Guide · DOM Q5",
      runnable: false,
      steps: [
        { instruction: "Select an element with document.querySelector().", hint: "let el = document.querySelector(\".important\");", pattern: "document\\.querySelector(All)?\\s*\\(" },
        { instruction: "Apply a camelCase CSS style as a string (e.g., .style.fontSize = \"1.2 em\" or .style.backgroundColor = \"yellow\").", hint: "el.style.fontSize = \"1.2 em\";", pattern: "\\.style\\.(fontSize|backgroundColor|color)\\s*=\\s*[\"']" },
        { instruction: "Update text using .textContent or .innerText.", hint: "el.textContent += \"!\";", pattern: "\\.(textContent|innerText)\\s*(\\+?=)" },
        { instruction: "Add a CSS class with .classList.add() and update an attribute with .setAttribute().", hint: "el.classList.add(\"highlighted\");\nimg.setAttribute(\"src\", \"images/1.png\");", pattern: "\\.classList\\.add\\s*\\([\\s\\S]*\\.setAttribute\\s*\\(" }
      ],
      solution: "let el = document.querySelector(\".important\");\nel.style.fontSize = \"1.2 em\";\nel.textContent += \"!\";\nel.classList.add(\"highlighted\");\nel.setAttribute(\"data-ready\", \"true\");"
    },
    "dom-creating-elements": {
      title: "Practice: 3-Step createElement() & appendChild() List",
      goal: "Build Study Guide DOM Q4's <ul> list (Flour, Baking Soda, Sugar) without using innerHTML.",
      citation: "PDF 6 · pp. 6–7 · Final Study Guide · DOM Q1–Q4",
      runnable: false,
      steps: [
        { instruction: "Create a <ul> element using document.createElement(\"ul\").", hint: "let ul = document.createElement(\"ul\");", pattern: "document\\.createElement\\s*\\(\\s*[\"']ul[\"']\\s*\\)" },
        { instruction: "Create <li> elements using document.createElement(\"li\") (avoid innerHTML!).", hint: "let li = document.createElement(\"li\");", pattern: "document\\.createElement\\s*\\(\\s*[\"']li[\"']\\s*\\)" },
        { instruction: "Assign text to each <li> with .textContent or .innerText.", hint: "li.textContent = item;", pattern: "\\.(textContent|innerText)\\s*=" },
        { instruction: "Insert each <li> into the <ul> with .appendChild() and attach <ul> to document.body.", hint: "ul.appendChild(li);\ndocument.body.appendChild(ul);", pattern: "\\.appendChild\\s*\\([\\s\\S]*document\\.body\\.appendChild\\s*\\(" }
      ],
      solution: "let ul = document.createElement(\"ul\");\nlet items = [\"Flour\", \"Baking Soda\", \"Sugar\"];\nfor (let item of items) {\n  let li = document.createElement(\"li\");\n  li.textContent = item;\n  ul.appendChild(li);\n}\ndocument.body.appendChild(ul);"
    },
    "dom-traversal": {
      title: "Practice: Traverse Parent, Child & Sibling Nodes",
      goal: "Navigate relative to a starting element using parentElement, firstElementChild, lastElementChild, children, and sibling properties.",
      citation: "PDF 6 · pp. 7–8 · Final Study Guide · DOM Q6–Q7",
      runnable: false,
      steps: [
        { instruction: "Access the first child element of document.body using firstElementChild.", hint: "let child = document.body.firstElementChild;", pattern: "firstElementChild" },
        { instruction: "Access the parent of an element using parentElement.", hint: "let parent = child.parentElement;", pattern: "parentElement" },
        { instruction: "Access the next sibling using nextElementSibling (or previousElementSibling).", hint: "let next = child.nextElementSibling;", pattern: "(nextElementSibling|previousElementSibling)" },
        { instruction: "Access all child elements via the children property (or lastElementChild).", hint: "let allChildren = parent.children;", pattern: "\\.(children|lastElementChild)" }
      ],
      solution: "let child = document.body.firstElementChild;\nlet parent = child.parentElement;\nlet next = child.nextElementSibling;\nlet allChildren = parent.children;\nlet last = parent.lastElementChild;"
    },
    "events-handlers-listeners": {
      title: "Practice: Attach Multiple Handlers with addEventListener()",
      goal: "Register two click handlers on the same button using addEventListener() (omitting \"on\") so both execute.",
      citation: "PDF 4 · pp. 1, 6 · Final Study Guide · Event Handling Q1",
      runnable: false,
      steps: [
        { instruction: "Select a button element using document.querySelector(\"button\").", hint: "let btn = document.querySelector(\"button\");", pattern: "document\\.(querySelector|getElementById)\\s*\\(" },
        { instruction: "Attach a first \"click\" handler via addEventListener(\"click\", ...) without the \"on\" prefix.", hint: "btn.addEventListener(\"click\", firstHandler);", pattern: "\\.addEventListener\\s*\\(\\s*[\"']click[\"']\\s*," },
        { instruction: "Attach a second \"click\" handler via a second addEventListener(\"click\", ...) call.", hint: "btn.addEventListener(\"click\", secondHandler);", pattern: "\\.addEventListener\\s*\\(\\s*[\"']click[\"'][\\s\\S]*\\.addEventListener\\s*\\(\\s*[\"']click[\"']" }
      ],
      solution: "let btn = document.querySelector(\"button\");\nbtn.addEventListener(\"click\", function() {\n  console.log(\"First handler\");\n});\nbtn.addEventListener(\"click\", function() {\n  console.log(\"Second handler\");\n});"
    },
    "events-object-default-load": {
      title: "Practice: window.onload, event.target & preventDefault()",
      goal: "Wrap page setup in window.onload, inspect event.target, and cancel a link or form's default browser action.",
      citation: "PDF 4 · pp. 2–3 · Final Study Guide · Event Handling Q2, Q3, Q5",
      runnable: false,
      steps: [
        { instruction: "Assign a handler function to window.onload.", hint: "window.onload = function() { ... };", pattern: "window\\.onload\\s*=" },
        { instruction: "Include the event parameter inside an event handler function.", hint: "function(event) { ... }", pattern: "function\\s*[a-zA-Z0-9_]*\\s*\\(\\s*event\\s*\\)|\\(\\s*event\\s*\\)\\s*=>" },
        { instruction: "Call event.preventDefault() to cancel default navigation or form submit.", hint: "event.preventDefault();", pattern: "event\\.preventDefault\\s*\\(\\s*\\)" },
        { instruction: "Read event.target to identify which DOM element fired the event.", hint: "console.log(event.target);", pattern: "event\\.target" }
      ],
      solution: "window.onload = function() {\n  let link = document.querySelector(\"a\");\n  link.addEventListener(\"click\", function(event) {\n    event.preventDefault();\n    console.log(event.target);\n  });\n};"
    },
    "events-timers-types-bubbling": {
      title: "Practice: Timers, Key/Focus Events & stopPropagation()",
      goal: "Combine window.setTimeout()/setInterval(), event.key, and event.stopPropagation() to disable event bubbling.",
      citation: "PDF 4 · pp. 3–7 · Final Study Guide · Event Handling Q4, Q8",
      runnable: false,
      steps: [
        { instruction: "Schedule a one-time delayed action using window.setTimeout(fn, ms) (or setTimeout).", hint: "window.setTimeout(function() { console.log(\"Done\"); }, 1000);", pattern: "setTimeout\\s*\\(" },
        { instruction: "Schedule a repeating action using window.setInterval(fn, ms) (or setInterval).", hint: "window.setInterval(tick, 1000);", pattern: "setInterval\\s*\\(" },
        { instruction: "Read the keyboard character entered using event.key.", hint: "console.log(event.key);", pattern: "event\\.key" },
        { instruction: "Disable event bubbling to ancestor DOM nodes using event.stopPropagation().", hint: "event.stopPropagation();", pattern: "event\\.stopPropagation\\s*\\(\\s*\\)" }
      ],
      solution: "window.setTimeout(function() {\n  console.log(\"Delayed once\");\n}, 1000);\n\nlet timer = window.setInterval(function() {\n  console.log(\"Tick\");\n}, 1000);\n\ninput.addEventListener(\"keydown\", function(event) {\n  console.log(event.key);\n});\n\npara.addEventListener(\"click\", function(event) {\n  event.stopPropagation();\n});"
    },
    "async-http-fetch": {
      title: "Practice: Structure the 4-Step Fetch API Workflow",
      goal: "Outline an HTTP request to a remote endpoint using fetch() and handle the four steps from PDF 3 p. 5.",
      citation: "PDF 3 · pp. 4–5, 12 · Final Study Guide · Web APIs Q5, Q10",
      runnable: false,
      steps: [
        { instruction: "Step #1: Store the API URL in a variable (e.g., \"https://api.example.com/data\").", hint: "let url = \"https://api.example.com/data\";", pattern: "https?://" },
        { instruction: "Step #2: Call fetch(url) to make an HTTP request to the remote API.", hint: "fetch(url)", pattern: "fetch\\s*\\(" },
        { instruction: "Step #3: Parse the response as JSON (response.json()).", hint: "response.json()", pattern: "\\.json\\s*\\(\\s*\\)" },
        { instruction: "Step #4: Log or use the returned data.", hint: "console.log(data);", pattern: "console\\.log\\s*\\(" }
      ],
      solution: "let url = \"https://api.example.com/data\";\nfetch(url)\n  .then(function(response) {\n    return response.json();\n  })\n  .then(function(data) {\n    console.log(data);\n  });"
    },
    "json-format-methods": {
      title: "Practice: JSON.stringify() & JSON.parse()",
      goal: "Convert a JavaScript object into JSON text and parse JSON text back into a JavaScript object.",
      citation: "PDF 3 · pp. 5–8 · Final Study Guide · Web APIs Q6–Q7",
      runnable: true,
      preloadedCode: "let student = { name: \"Alex\", course: 117 };",
      steps: [
        { instruction: "Convert student into JSON text using JSON.stringify(student).", hint: "let jsonText = JSON.stringify(student);", pattern: "JSON\\.stringify\\s*\\(" },
        { instruction: "Log the JSON string to inspect the quoted property names.", hint: "console.log(jsonText);", pattern: "console\\.log\\s*\\(" },
        { instruction: "Parse the JSON text back into a usable JS object with JSON.parse().", hint: "let obj = JSON.parse(jsonText);", pattern: "JSON\\.parse\\s*\\(" }
      ],
      solution: "let jsonText = JSON.stringify(student);\nconsole.log(jsonText);\nlet obj = JSON.parse(jsonText);\nconsole.log(obj.name);"
    },
    "web-apis-keys-testing": {
      title: "Practice: Build a Cat API Endpoint Request with API Key",
      goal: "Store a hexadecimal API key and build a query URL with breed_id=\"bslo\" for British Longhair cats (PDF 3 pp. 15–21).",
      citation: "PDF 3 · pp. 14–21 · Final Study Guide · Web APIs Q9",
      runnable: true,
      steps: [
        { instruction: "Store the example hexadecimal API key in a variable.", hint: "let apiKey = \"cab8736c-d9ae-381e-8e20-afe581e4cb09\";", pattern: "\\b(let|const|var)\\s+[a-zA-Z0-9_]*[kK]ey[a-zA-Z0-9_]*\\s*=\\s*[\"']" },
        { instruction: "Include the British Longhair breed_id \"bslo\" in your endpoint URL string.", hint: "let url = \"https://api.thecatapi.com/v1/images/search?breed_id=bslo&limit=10\";", pattern: "bslo" },
        { instruction: "Log the endpoint URL and API key variable to verify both are set.", hint: "console.log(url, apiKey);", pattern: "console\\.log\\s*\\(" }
      ],
      solution: "let apiKey = \"cab8736c-d9ae-381e-8e20-afe581e4cb09\";\nlet url = \"https://api.thecatapi.com/v1/images/search?breed_id=bslo&limit=10\";\nconsole.log(url);\nconsole.log(apiKey);"
    },
    "forms-html5-reading": {
      title: "Practice: Read Text, Dropdown, Radio & Checkbox Controls",
      goal: "Read form values using .value and check selection states on radio buttons and checkboxes using .checked.",
      citation: "PDF 2 · pp. 1–5 · Final Study Guide · Web Forms Q4–Q6",
      runnable: false,
      steps: [
        { instruction: "Read a text box or dropdown's value using the .value property.", hint: "let name = document.getElementById(\"name\").value;", pattern: "\\.value\\b" },
        { instruction: "Select all grouped radio buttons where name=\"choice\" using document.querySelectorAll().", hint: "let radios = document.querySelectorAll('input[name=\"choice\"]');", pattern: "querySelectorAll\\s*\\([^)]*name\\s*=\\s*[\"']?choice" },
        { instruction: "Check whether a radio button or checkbox is selected using the .checked property.", hint: "if (radio.checked) { console.log(radio.value); }", pattern: "\\.checked\\b" }
      ],
      solution: "let name = document.getElementById(\"name\").value;\nlet radios = document.querySelectorAll('input[name=\"choice\"]');\nfor (let radio of radios) {\n  if (radio.checked) {\n    console.log(radio.value);\n  }\n}\nlet agree = document.getElementById(\"agree\");\nif (agree.checked) {\n  console.log(agree.value);\n}"
    },
    "forms-custom-validation": {
      title: "Practice: Custom RGB [0, 255] Validation & document.forms",
      goal: "Intercept form submission with event.preventDefault(), validate a numeric range [0, 255], and submit via document.forms.",
      citation: "PDF 2 · pp. 6–9 · PDF 4 · p. 3 · Final Study Guide · Web Forms Q7",
      runnable: false,
      steps: [
        { instruction: "Prevent the regular form submission using event.preventDefault().", hint: "event.preventDefault();", pattern: "event\\.preventDefault\\s*\\(\\s*\\)" },
        { instruction: "Read a field's input using .value.", hint: "let red = Number(document.getElementById(\"red\").value);", pattern: "\\.value\\b" },
        { instruction: "Check the valid range [0, 255] with an if statement.", hint: "if (red >= 0 && red <= 255) { ... }", pattern: "if\\s*\\([\\s\\S]*(0|255)" },
        { instruction: "Submit the form programmatically using document.forms.", hint: "document.forms[0].submit();", pattern: "document\\.forms" }
      ],
      solution: "function validateForm(event) {\n  event.preventDefault();\n  let red = Number(document.getElementById(\"red\").value);\n  if (red >= 0 && red <= 255) {\n    document.forms[0].submit();\n  } else {\n    console.log(\"Red must be in [0, 255]\");\n  }\n}"
    },
    "regex-basics-special-chars": {
      title: "Practice: Define & Test a Regex Pattern",
      goal: "Define patterns using both literal notation and new RegExp(), then test a string with RegExp.test().",
      citation: "PDF 2 · pp. 11–13, 22 · Final Study Guide · Regex Q2, Q5–Q6",
      runnable: true,
      steps: [
        { instruction: "Define a regex literal using /.../ notation (with ^ or $ anchors).", hint: "let pattern = /^abc$/;", pattern: "=\\s*/[^/]+/" },
        { instruction: "Define a second regex using new RegExp('...').", hint: "let pattern2 = new RegExp('abc');", pattern: "new\\s+RegExp\\s*\\(" },
        { instruction: "Write an if statement calling .test(...) on a sample string and log the result.", hint: "if (pattern.test(\"abc\")) { console.log(\"Match!\"); }", pattern: "if\\s*\\([^)]*\\.test\\s*\\(" }
      ],
      solution: "let pattern = /^abc$/;\nlet pattern2 = new RegExp('abc');\nif (pattern.test(\"abc\")) {\n  console.log(\"Matched literal pattern!\");\n}\nconsole.log(pattern2.test(\"123abc\"));"
    },
    "regex-classes-groups-optional": {
      title: "Practice: Character Classes, Multiplicities & Pipe |",
      goal: "Write and test Study Guide Q4 patterns (Zip code, SSN, or Company-name sentence) using [...], (...), |, and multiplicities.",
      citation: "PDF 2 · pp. 16–21 · Final Study Guide · Regex Q3–Q4",
      runnable: true,
      steps: [
        { instruction: "Write a regex using a character class like [0-9] or [a-zA-Z].", hint: "let zip = /^[0-9]{5}(-[0-9]{4})?$/;", pattern: "\\[[0-9a-zA-Z-]+\\]" },
        { instruction: "Include a subgroup (...) with optional pipe | or multiplicity (?, +, *, or {m,n}).", hint: "let company = /^(Microsoft|Apple|Nvidia|AMD|Google)/;", pattern: "\\([^)]*\\|[^)]*\\)|\\([^)]*\\)[?*+]" },
        { instruction: "Test your pattern(s) with .test() and console.log() the boolean result.", hint: "console.log(zip.test(\"98002-1234\"));", pattern: "\\.test\\s*\\(" }
      ],
      solution: "let zip = /^[0-9]{5}(-[0-9]{4})?$/;\nlet company = /^(Microsoft|Apple|Nvidia|AMD|Google)/;\nconsole.log(zip.test(\"98002-1234\"));\nconsole.log(company.test(\"Nvidia makes GPUs.\"));"
    },
    "modern-js-es6": {
      title: "Practice: Write Both ES6 Arrow Function Forms",
      goal: "Use let/const, string template literals, and both ES6 arrow (lambda) function forms from PDF 1 pp. 2–4.",
      citation: "PDF 1 · pp. 2–4",
      runnable: true,
      steps: [
        { instruction: "Write a single-expression arrow function: (params) => function-body.", hint: "const double = (n) => n * 2;", pattern: "=>\\s*[^{;\\n]+" },
        { instruction: "Write a block-body arrow function: (params) => { function-body }.", hint: "const greet = (name) => { return `Hello ${name}`; };", pattern: "=>\\s*\\{" },
        { instruction: "Use a string template literal (`...${...}...`) and log your function results.", hint: "console.log(`Result: ${double(5)}`);", pattern: "`[^`]*\\$\\{[^}]+\\}[^`]*`" }
      ],
      solution: "const double = (n) => n * 2;\nconst greet = (name) => {\n  return `Welcome to ES6, ${name}!`;\n};\nconsole.log(double(5));\nconsole.log(greet(\"Developer\"));"
    },
    "js-tools-node-architecture": {
      title: "Practice: Model a Data-Driven Record for Server/Client JS",
      goal: "Create a data record object (user account or ecommerce order from PDF 1 pp. 7–8) and serialize it to JSON for a thin server-side layer.",
      citation: "PDF 1 · pp. 5–9 · PDF 3 · p. 7",
      runnable: true,
      steps: [
        { instruction: "Declare a data record object (e.g., userAccount or order) with properties from PDF 1 p. 8 (items, address, or username).", hint: "const order = { items: [\"Book\"], address: \"1000 1st lane\", paymentMethod: \"Card\" };", pattern: "\\b(const|let|var)\\s+[a-zA-Z0-9_]+\\s*=\\s*\\{" },
        { instruction: "Convert the record into JSON text with JSON.stringify() for data transfer.", hint: "const payload = JSON.stringify(order);", pattern: "JSON\\.stringify\\s*\\(" },
        { instruction: "Log the serialized data record to the console.", hint: "console.log(payload);", pattern: "console\\.log\\s*\\(" }
      ],
      solution: "const order = {\n  items: [\"JavaScript Guide\"],\n  address: \"1000 1st lane, Seattle, WA\",\n  paymentMethod: \"Card\"\n};\nconst payload = JSON.stringify(order);\nconsole.log(payload);"
    }
  }
};
