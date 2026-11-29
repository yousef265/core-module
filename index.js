// Part 1: Node.js Core Modules
// ***********************
// 1. Write a function that logs the current file path and directory.?
// ----ANSWER----

// const getPathDirection = () => {
//     console.log("dir:", __dirname); //direction name
//     console.log("file:", __filename); //file name
// };
// getPathDirection();

// ***********************
// 2. Write a function that takes a file path and returns its file name.?
// ----ANSWER----

// const path = require("path");

// const getFileName = (filePath) => path.basename(filePath);
// console.log(getFileName(__filename));

// ***********************
// 3. Write a function that builds a path from an object?
// ----ANSWER----

// const path = require("path");

// const fullPath = (obj) => path.format(obj);

// const separatedPath = path.parse(__filename);
// console.log("separatedPath : ", separatedPath);
// console.log("fullPath : ", fullPath(separatedPath));

// ***********************
// 4. Write a function that returns the file extension from a given file path?
// ----ANSWER----

// const path = require("path");

// const getExtension = (filePath) => path.extname(filePath);
// console.log(getExtension(__filename));

// ***********************
// 5. Write a function that parses a given path and returns its name and ext.?
// ----ANSWER----

// const path = require("path");

// const getPathDetails = (filePath) => {
//     const { name, ext } = path.parse(filePath);
//     return { name, ext };
// };
// console.log(getPathDetails(__filename));

// ***********************
// 6. Write a function that checks whether a given path is absolute.?
// ----ANSWER----

// const path = require("path");

// const isAbsolute = (filePath) => path.isAbsolute(filePath);

// isAbsolute(path.basename(__filename)) ? console.log("true : absolute") : console.log("false : relative");
// isAbsolute(__filename) ? console.log("true : absolute") : console.log("false : relative");

// ***********************
// 7. Write a function that joins multiple segments?
// ----ANSWER----

// const path = require("path");

// const getPath = (...str) => path.join(...str);

// console.log(getPath("src", "components", "App.js"));

// ***********************
// 8. Write a function that resolves a relative path to an absolute one.?
// ----ANSWER----

// const path = require("path");

// const getAbsolutePath = (relativePath) => path.resolve(relativePath);

// const relativePath = path.basename(__filename);

// console.log("relative Path : ", relativePath);
// console.log("absolute Path : ", getAbsolutePath(relativePath));

// ***********************
// 9. Write a function that joins two paths.?
// ----ANSWER----

// const path = require("path");

// const getJoinPath = (...paths) => path.join(...paths);

// console.log(getJoinPath("/folder1", "folder2/file.txt "));

// ***********************
// 10. Write a function that deletes a file asynchronously.?
// ----ANSWER----

// const fs = require("node:fs");

// const deleteFile = (filePath) => {
//     fs.unlink(filePath, (error) => {
//         if (error) return console.log(error);
//         console.log(`The ${filePath} is deleted.`);
//     });
// };

// deleteFile("Data/removeFile.txt");

// ***********************
// 11. Write a function that creates a folder synchronously.?
// ----ANSWER----

// const fs = require("node:fs");

// const createFolder = (path) => {
//     try {
//         fs.mkdirSync(path);
//         console.log("Folder created successfully");
//     } catch (error) {
//         console.log({ error });
//     }
// };
// createFolder("Data/createFolder");

// ***********************
// 12. Create an event emitter that listens for a "start" event and logs a welcome message.?
// ----ANSWER----
// import { EventEmitter } from "events";

// const event1 = new EventEmitter();
// event1.on("start", () => console.log("Welcome event triggered"));
// event1.emit("start");

// ***********************
// 13. Emit a custom "login" event with a username parameter.?
// ----ANSWER----
// import { EventEmitter } from "events";

// const event1 = new EventEmitter();
// event1.on("login", (userName) => console.log(`User logged in: ${userName}`));
// event1.emit("login", "Yousef");

// ***********************
// 14. Read a file synchronously and log its contents. ?
// ----ANSWER----
// const fs = require("node:fs");

// const readFile = (filePath) => {
//     try {
//         return fs.readFileSync(filePath, { encoding: "utf-8" });
//     } catch (error) {
//         console.log(error);
//     }
// };

// const fileContent = readFile("Data/readFile.txt");
// console.log({ fileContent });

// ***********************
// 15. Write asynchronously to a file.?
// ----ANSWER----
// const fs = require("node:fs");

// const writeFileContent = (filePath, content) => {
//     fs.writeFile(filePath, content, (error) => {
//         if (error) return console.log(error);
//         console.log("File Written Successfully");
//     });
// };

// writeFileContent("Data/writeFile.txt", "Test Content");

// ***********************
// 16. Check if a directory exists.?
// ----ANSWER----
// const fs = require("node:fs");

// const isFound = (dirPath) => fs.existsSync(dirPath);

// if (isFound("Data")) {
//     console.log("true : Directory exists");
// } else {
//     console.log("false : Directory does not exist");
// }

// ***********************
// 17. Write a function that returns the OS platform and CPU architecture.?
// ----ANSWER----

// const os = require("node:os");

// const getOSData = () => {
//     return {
//         Platform: os.platform(),
//         Arch: os.arch(),
//     };
// };
// const { Arch, Platform } = getOSData();

// console.log({ Arch });
// console.log({ Platform });

// ***********************
// 18. Use a readable stream to read a file in chunks and log each chunk.?
// ----ANSWER----
// const fs = require("node:fs");
// const readStream = fs.createReadStream("./Data/readFile.txt", { encoding: "utf-8", highWaterMark: 3 });

// readStream.on("data", (chunk) => console.log({ chunk }));

// ***********************
// 19. Use readable and writable streams to copy content from one file to another. ?
// ----ANSWER----

// const fs = require("node:fs");
// const readStream = fs.createReadStream("./Data/readFile.txt", { encoding: "utf-8", highWaterMark: 3 });
// const writeStream = fs.createWriteStream("./Data/writeFile.txt");
// readStream.on("data", (chunk) => writeStream.write(chunk));

// readStream.on("end", () => {
//     console.log("Successfully Written Stream");
//     writeStream.end();
// });

// ***********************
// 20. Create a pipeline that reads a file, compresses it, and writes it to another file.?
// ----ANSWER----
// const fs = require("node:fs");
// const { createGzip } = require("node:zlib");
// const zip = createGzip();
// const readStream = fs.createReadStream("./Data/readFile.txt", { encoding: "utf-8", highWaterMark: 3 });
// const writeStream = fs.createWriteStream("./Data/compressFile.gz");
// readStream.pipe(zip).pipe(writeStream);

// writeStream.on("finish", () => console.log("File compressed successfully"));

// ***********************
// Part2: Simple CRUD Operations Using HTTP
// ***********************
// Postman share Link
// https://security-pilot-26034213-s-team.postman.co/workspace/415791da-7c64-466a-adbf-b24e9755268b
// ***********************

import http from "http";
import fs from "node:fs";

const filePath = "./Data/users.json";

const getUsers = () => JSON.parse(fs.readFileSync(filePath, { encoding: "utf-8" }));

const storeUsers = (users) => fs.writeFileSync(filePath, JSON.stringify(users));

const getRequestBody = (req) => {
    return new Promise((resolve) => {
        let inputData = "";
        req.on("data", (chunk) => (inputData += chunk));

        req.on("end", () => resolve(JSON.parse(inputData)));
    });
};

const server = http.createServer(async (req, res) => {
    const { url, method } = req;

    const write = (msg) => res.end(msg);

    if (url === "/user") {
        const users = getUsers();
        // 1)Create an API that adds a new user to your users stored in a JSON file?
        if (method === "POST") {
            const userData = await getRequestBody(req);
            const userExisted = users.find(({ email }) => email === userData.email);
            if (userExisted) return write("User already exists");

            users.push(userData);
            storeUsers(users);
            return write(JSON.stringify(users));
        }

        // 4)Create an API that gets all users from the JSON file?

        if (method === "GET") return write(JSON.stringify(users));
    } else if (url.startsWith("/user/")) {
        const userId = Number(url.split("/")[2]);

        if (!Number.isInteger(userId) || userId <= 0) return write("Invalid URL ID");

        const users = getUsers();

        // 5)Create an API that gets User by ID?
        if (method === "GET") {
            const user = users.find(({ id }) => id === userId);
            if (!user) return write("User Not Found");
            return write(JSON.stringify(user));
        }

        // 3)Create an API that deletes a User by ID. The user id should be retrieved from the URL?

        if (method === "DELETE") {
            const userIndex = users.findIndex(({ id }) => id === userId);

            if (userIndex === -1) return write("User Not Found");

            users.splice(userIndex, 1);
            storeUsers(users);
            return write(JSON.stringify(users));
        }

        //2)Create an API that updates an existing user's name, age, or email by their ID. The user ID should be retrieved from the URL?

        if (method === "PATCH") {
            const userData = await getRequestBody(req);

            const userIndex = users.findIndex(({ id }) => id === userId);

            if (userIndex === -1) return write("User Not Found");

            users[userIndex] = { ...users[userIndex], ...userData, id: userId };
            storeUsers(users);

            return write(JSON.stringify(users));
        }
    }
    return write("Route Not Found");
});

server.listen(5000, () => {
    console.log("Server is running on http://localhost:5000");
});
