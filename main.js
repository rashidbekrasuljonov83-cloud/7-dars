// const users = [
//   { id: 1, name: "Ali", age: 17, role: "admin" },
//   { id: 2, name: "Vali", age: 25, role: "user" },
//   { id: 3, name: "Soli", age: 15, role: "admin" },
//   { id: 4, name: "Gani", age: 30, role: "user" },
// ];

// const newUsers = users.filter((user) => {
//   if (user.age > 18) return user;
// });
// console.log(newUsers);

// ===============================================================================

// let newUsets = users.map((user) => {
//   return user.name;
// });

// console.log(newUsets);

// =================================================================================

// const newUsers = users.filter((user) => {
//   if (user.role > "admin") return user;
// });
// console.log(newUsers);

// =======================================================================================

// const products = [
//   { name: "Laptop", price: 1200, category: "Electronics" },
//   { name: "T-shirt", price: 20, category: "Clothes" },
//   { name: "Smartphone", price: 800, category: "Electronics" },
//   { name: "Shoes", price: 50, category: "Clothes" },
// ];

// let newProduct = products.filter((product) => {
//   if (product.category >= "Electronics") return product;
// });
// console.log(newProduct);

// ==================================================================================================

// const arzonlashganMahsulotlar = products.map((item) => {
//   return {
//     ...item,
//     price: Math.round(item.price * 0.9),
//   };
// });

// console.log(arzonlashganMahsulotlar);

// =============================================================================================================

// const names = ["ahmad", "bekzod", "dilshod", "elyor", "ozod"];

// const abs = names.map((name) => {
//   return name[0].toUpperCase() + name.slice(1);
// });

// console.log(abs);

// =============================================================================================================
// let newname = names.filter((name) => {
//   if (name.length > 5) return name;
// });
// console.log(newname);
