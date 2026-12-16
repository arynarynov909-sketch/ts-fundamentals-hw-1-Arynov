import { Book } from "./book.js";
import { Library } from "./library.js";

const library = new Library();

const book1 = new Book("1", "1984", "George Orwell", 1949, "dystopian");
const book2 = new Book("2", "The Hobbit", "J.R.R. Tolkien", 1937, "fantasy");
const book3 = new Book("3", "Sapiens", "Yuval Noah Harari", 2011, "history");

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
