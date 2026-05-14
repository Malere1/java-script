// 1. Create the object
let book = {
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    year: 1925,
    genre: "Novel"
};

console.log("Title:", book.title);
console.log("Author:", book.author);
console.log("Year:", book["year"]);
book.pages = 180;
console.log("\nAfter adding pages:", book);

book.year = 1926;
console.log("\nAfter updating year:", book);

delete book.genre;
console.log("\nAfter deleting genre:", book);

console.log("\nLooping through properties:");
for (let key in book) {
  console.log(key + ": " + book[key]);
}

console.log("\nAll keys:", Object.keys(book));
console.log("All values:", Object.values(book));
console.log("\nHas author?", "author" in book);
console.log("Has genre?", "genre" in book);

