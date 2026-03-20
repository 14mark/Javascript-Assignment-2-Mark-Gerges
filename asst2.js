// Mark Gerges Shaker
// Eng.Omnia - Eng.Moustafa
// Satureday 10 am - 4 pm Session
// Assignment 2 Node js

// 1. Write a function that logs the current file path and directory. (0.5 Grade)
// • Output Example:{File:“/home/user/project/index.js”, Dir:“/home/user/project”}

//ANS

const path = require("path");
function logFilePathAndDirectory() {
  const filePath = __filename;
  const directory = __dirname;
  const result = {
    File: filePath,
    Dir: directory,
  };

  console.log(result);
  return result;
}
logFilePathAndDirectory();

//-----------------------------------------------------------------
// 2. Write a function that takes a file path and returns its file name. (0.5 Grade)
// • Input Example: /user/files/report.pdf
// • Output Example:"report.pdf"

//ANS

const path = require("path");

function getFileNameFromPath(filePath) {
  const fileName = path.basename(filePath);
  return fileName;
}

console.log(getFileNameFromPath("/user/files/report.pdf"));
console.log(getFileNameFromPath("/home/user/asst2/index.js"));

//-----------------------------------------------------------------
// 3. Write a function that builds a path from an object (0.5 Grade)
// • Input Example: { dir: "/folder", name: "app", ext: ".js"}
// • Output Example: “/folder/app.js”

//ANS

const path = require("path");

function buildPathFromObject(pathObject) {
  const fullPath = path.format(pathObject);
  return fullPath;
}
console.log(
  buildPathFromObject({ dir: "/folder", name: "Assignment 2", ext: ".js" }),
);

//-----------------------------------------------------------------
// 4. Write a function that returns the file extension from a given file path. (0.5 Grade)
// • Input Example: /docs/readme.md"
// • Output Example: “.md”

//ANS :

const path = require("path");

function getFileExtension(filePath) {
  const extension = path.extname(filePath);
  return extension;
}

console.log(getFileExtension("/docs/readme.md"));

//-----------------------------------------------------------------
// 5. Write a function that parses a given path and returns its name and ext. (0.5 Grade)
// • Input Example: /home/app/main.js
// • Output Example: { Name: “main”, Ext: “.js” }

//ANS :

const path = require("path");

function parsePathToNameAndExt(filePath) {
  const fullFileName = path.basename(filePath);
  const extension = path.extname(filePath);
  const name = fullFileName.slice(0, -extension.length);
  const result = {
    Name: name,
    Ext: extension,
  };

  return result;
}
console.log(parsePathToNameAndExt("/home/app/main.js"));

//-----------------------------------------------------------------
// 6. Write a function that checks whether a given path is absolute. (0.5 Grade)
// • Input Example: /home/user/file.txt
// • Output Example: true

//ANS :

const path = require("path");

function checkIfPathIsAbsolute(filePath) {
  const isAbsolute = path.isAbsolute(filePath);
  return isAbsolute;
}

console.log(checkIfPathIsAbsolute("/home/user/file.txt"));

//-----------------------------------------------------------------
// 7. Write a function that joins multiple segments (0.5 Grade)
// • Input:"src","components", "App.js"
// • Output Example: src/components/App.js

//ANS :

const path = require("path");

function joinMultipleSegments(...segments) {
  const combinedPath = path.join(...segments);
  return combinedPath;
}

console.log(joinMultipleSegments("src", "components", "App.js"));

//-----------------------------------------------------------------
// 8. Write a function that resolves a relative path to an absolute one. (0.5 Grade)
// • Input Example: ./index.js
// • Output Example: /home/user/project/src/index.js

//ANS :

const path = require("path");

function resolveRelativePathToAbsolute(relativePath) {
  const absolutePath = path.resolve(relativePath);
  return absolutePath;
}

console.log(resolveRelativePathToAbsolute("./index.js"));

//-----------------------------------------------------------------
// 9. Write a function that joins two paths. (0.5 Grade)
// • Input Example: /folder1, folder2/file.txt
// • Output Example: /folder1/folder2/file.txt

//ANS :

const path = require("path");

function joinTwoPaths(path1, path2) {
  const combinedPath = path.join(path1, path2);
  return combinedPath;
}

console.log(joinTwoPaths("/folder1", "folder2/file.txt"));

//-----------------------------------------------------------------
// 10. Write a function that deletes a file asynchronously. (0.5 Grade)
// • Input Example: /path/to/file.txt
// • Output Example: The file.txt is deleted.

//ANS :

const fs = require("fs");
const path = require("path");

function deleteFileAsynchronously(filePath) {
  fs.unlink(filePath, (error) => {
    if (error) {
      console.log("Error deleting file:", error.message);
    } else {
      const fileName = path.basename(filePath);
      console.log(`The ${fileName} is deleted.`);
    }
  });
}

console.log("Creating a test file...");
fs.writeFileSync("test-file.txt", "This is test content");
console.log("Test file created!");

deleteFileAsynchronously("test-file.txt");

//-----------------------------------------------------------------
// 11. Write a function that creates a folder synchronously. (1 Grade)
// • Output Example: “Success”

//ANS :

const fs = require("fs");

function createFolderSynchronously(folderPath) {
  try {
    fs.mkdirSync(folderPath, { recursive: true });
    return "Success";
  } catch (error) {
    console.log("Error creating folder:", error.message);
    return "Error";
  }
}

console.log(createFolderSynchronously("my-folder"));

//-----------------------------------------------------------------
// 12. Create an event emitter that listens for a "start" event and logs a welcome message. (0.5 Grade)
// • Output Example: Welcome event triggered!

//ANS :

// const EventEmitter = require("events");
// const emitter = new EventEmitter();
// emitter.on("start", () => {
//   console.log("Welcome event triggered!");
// });

// emitter.emit("start");

//-----------------------------------------------------------------
// 13. Emit a custom "login" event with a username parameter. (0.5 Grade)
// • Input Example:"Ahmed"
// • Output Example: “User logged in: Ahmed”

//ANS :

const EventEmitter = require("events");
const emitter = new EventEmitter();
emitter.on("login", (username) => {
  console.log(`User logged in: ${username}`);
});

emitter.emit("login", "Mark");

//-----------------------------------------------------------------
// 14. Read a file synchronously and log its contents. (1 Grade)
// • Input Example:"./notes.txt"
// • Output Example: the file content => “This is a note.”

//ANS :

const fs = require("fs");

function readFileSynchronously(filePath) {
  try {
    const fileContent = fs.readFileSync(filePath, "utf8");

    console.log('the file content => "' + fileContent + '"');

    return fileContent;
  } catch (error) {
    console.log("Error reading file:", error.message);
  }
}

fs.writeFileSync("./notes.txt", "This is a note.");
readFileSynchronously("./notes.txt");

//-----------------------------------------------------------------
// 15. Write asynchronously to a file. (1 Grade)
// • Input: path:"./async.txt", content:"Async save"

//ANS :

const fs = require("fs");

function writeAsynchronously(filePath, content) {
  fs.writeFile(filePath, content, (error) => {
    if (error) {
      console.log("Error writing file:", error.message);
    } else {
      console.log(`File written successfully to ${filePath}`);
      console.log(`Content: "${content}"`);
    }
  });
}

writeAsynchronously("./async.txt", "Async save");

//-----------------------------------------------------------------
// 16. Check if a directory exists. (0.5 Grade)
// • Input Example: "./notes.txt"
// • Output Example: true

//Ans :

const fs = require("fs");

function checkIfDirectoryExists(directoryPath) {
  const exists = fs.existsSync(directoryPath);
  return exists;
}

console.log(checkIfDirectoryExists("./notes.txt"));

//-----------------------------------------------------------------
// 17. Write a function that returns the OS platform and CPU architecture. (0.5 Grade)
// • Output Example: {Platform: “win32”, Arch: “x64”}

//ANS :

const os = require("os");

function getOSPlatformAndArch() {
  const platform = os.platform();
  const architecture = os.arch();
  const result = {
    Platform: platform,
    Arch: architecture,
  };

  return result;
}

console.log(getOSPlatformAndArch());
