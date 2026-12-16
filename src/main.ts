import { Book } from "./book.js";
import { Library } from "./library.js";

const library = new Library();

const book1 = new Book({
  id: "1",
  title: "1984",
  author: "George Orwell",
  year: 1949,
  genre: "dystopian",
});
const book2 = new Book({
  id: "2",
  title: "The Hobbit",
  author: "J.R.R. Tolkien",
  year: 1937,
  genre: "fantasy",
});
const book3 = new Book({
  id: "3",
  title: "Sapiens",
  author: "Yuval Noah Harari",
  year: 2011,
  genre: "history",
});

library.add(book1);
library.add(book2);
library.add(book3);

console.log("All books:");
for (const book of library.listAll()) {
  console.log(book.getInfo());
}

library.borrow("1", "Olena");
console.log("\nAfter borrowing book 1:");
for (const book of library.listAll()) {
  console.log(book.getInfo());
}

library.return("1");
console.log("\nAfter returning book 1:");
for (const book of library.listAll()) {
  console.log(book.getInfo());
}

library.remove("3");
console.log("\nFinal list after removing book 3:");
for (const book of library.listAll()) {
  console.log(book.getInfo());
}
