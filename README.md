# Favorite Month Checker

A small JavaScript practice project that asks the user for their favorite month and prints a seasonal message to the browser console using a `switch` statement.

## What It Does

The user is prompted for their favorite month. Based on the season that month falls in, the program logs one of four messages to the console (open with **F12**). Any input that doesn't match a known month falls through to a default message.

## Setup

### 1. Create a Project Folder

Create a folder named `switch`. Everything for this project lives inside it.

### 2. Add the HTML File

Inside the folder, create a file called `index.html`. This acts as the container that loads your JavaScript. Paste in the following:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <script src="switch.js" defer></script>
    <title>Favorite Month Checker</title>
</head>
<body>
    <h1>Check Your Favorite Month by clicking F12 to see the information.</h1>
</body>
</html>
```

### 3. Add the JavaScript File

Create a file called `switch.js` in the same folder.

- Ask the user for their favorite month using `prompt()`.
- Store the input in a variable called `favMonth` and convert it to lowercase.

```js
const favMonth = prompt("What is your favorite month?").toLowerCase();
```

### 4. Add the Switch Statement

Use a `switch` statement to match the month to its season and log the matching message:

| Season | Months | Message |
| --- | --- | --- |
| Spring | March, April, May | `Spring is nice with everything blooming.` |
| Summer | June, July, August | `You enjoy the summer months!` |
| Fall | September, October, November | `Fall is fun with all of the pretty colors.` |
| Winter | December, January, February | `You love the winter months!` |
| Anything else | e.g. `"5"` or `"Jan"` | `Other months are interesting too!` |

### 5. Test the Program

- Open `index.html` in your browser and press **F12** to open the console.
- Try each of the twelve months.
- Try some invalid input (numbers, abbreviations, typos) to confirm the default message appears.

## Checkpoints

Confirm each of these works before submitting:

- Winter months output `You love the winter months!`
- Spring months output `Spring is nice with everything blooming.`
- Summer months output `You enjoy the summer months!`
- Fall months output `Fall is fun with all of the pretty colors.`
- Other or invalid input (for example `"5"` instead of May, or `"Jan"` instead of January) outputs `Other months are interesting too!`

## Deploy to GitHub

1. Go to [github.com](https://github.com) and sign in.
2. Upload your `switch` folder to your repository using **Add file → Upload files**.
3. Drag and drop the folder to add it to your repo.
4. Click **Commit changes**.
5. Find your live URL: `https://[username].github.io/switch/index.html`
6. Submit your link to the Canvas drop box.

## Files

```
switch/
├── index.html
└── switch.js
```