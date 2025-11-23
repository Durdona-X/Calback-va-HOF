// =====================================================
// ====================1-masala=========================
// const users = [
//     { name: 'Ali', age: 25 },
//     { name: 'Laylo', age: 22 },
//     { name: 'Vali', age: 28 }
//   ];
  
//   users.forEach(
//     ( users)=>{
//         console.log( users);
//   });

// Bu masalamzda ism va yosh bor uni konsolga chiqardim forEach bn

// =====================================================
// ====================2-masala=========================
// const numbers = [1, 2, 3, 4, 5];
// let doubled = [];

// numbers.forEach(num => {
//   doubled.push(num * 2);
// });

// console.log(doubled);


// =====================================================
// ====================3-masala=========================
// const products = [
//     { name: "Olma", price: 5000 },
//     { name: "Nok", price: 8000 },
//     { name: "Anor", price: 12000 }
//   ];
  
//   const newProduct = products.map( products => {
//     return {
//         name:products.name,
//         price:products.price * 1.2
//     };
    
//   })
//   console.log(newProduct);

//   Bunda mahsulotimizni oldingi narxidan 1.2 % ga oshirishimiz kerak.map orqali 
//   berdim nomi o'z holicha qoldi product.price orqali oshirilganini consolga 
//   chiqardim
// =====================================================
// ====================4-masala=========================
// const students = [
//     { name: "Ahror", grades: [85, 90, 78] },
//     { name: "Nodira", grades: [92, 88, 95] }
//   ];
  
//   const result = students.map(students => ({
//     name: students.name,
//     grades: students.grades.join()
//   }));
  
//   console.log(result);
  

// =====================================================
// ====================5-masala=========================
// const people = [
//     { name: 'Ali', age: 18 },
//     { name: 'Bobur', age: 25 },
//     { name: 'Guli', age: 17 },
//     { name: 'Davron', age: 30 }
//   ];
  
//   const adults = people.filter(person => person.age > 20);
  
//   console.log(adults);


// =====================================================
// ====================7-masala=========================
// const users = [
//     { id: 1, name: 'Ali', email: 'ali@mail.com' },
//     { id: 2, name: 'Bobur', email: 'bobur@mail.com' },
//     { id: 3, name: 'Guli', email: 'guli@mail.com' }
//   ];
  
//   const searchEmail = 'bobur@mail.com';
  
//   const user = users.find(u => u.email === searchEmail);
  
//   console.log(user);
  

// =====================================================
// ====================8-masala=========================
// const products = [
//     { id: 101, name: 'Kitob', category: 'O\'qish' },
//     { id: 102, name: 'Daftar', category: 'Yozish' },
//     { id: 103, name: 'Qalam', category: 'Yozish' }
//   ];
  
//   const targetId = 102;
  
//   const product = products.find(p => p.id === targetId);
  
//   console.log(product);


// =====================================================
// ====================9-masala=========================
// const scores = [85, 72, 68, 90, 75];
// const passingGrade = 60;

// const allPassed = scores.every(score => {
//   return score >= passingGrade;
// });

// console.log(allPassed);


// =====================================================
// ====================10-masala=========================
// const items = [
//     { name: 'Kitob', stock: 5 },
//     { name: 'Qalam', stock: 0 },
//     { name: 'Daftar', stock: 3 }
//   ];
  
//   const inStock = items.every(item => {
//      item.stock > 0;
//   });
  
//   console.log(inStock);
  

// =====================================================
// ====================11-masala=========================
// const students = [
//     { name: 'Ali', score: 75 },
//     { name: 'Bobur', score: 88 },
//     { name: 'Guli', score: 92 }
//   ];
  
//   const excellentScore = 90;
  
//   const hasExcellent = students.some(student => {
//     return student.score >= excellentScore;
//   });
  
//   console.log(hasExcellent); 
  

// =====================================================
// ====================12-masala=========================
// const responses = [
//     { id: 1, status: 'success' },
//     { id: 2, status: 'success' },
//     { id: 3, status: 'error' },
//     { id: 4, status: 'success' }
//   ];
  
//   const hasError = responses.some(response => {
//     return response.status === 'error';
//   });
  
//   console.log(hasError);

  


