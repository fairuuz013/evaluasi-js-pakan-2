/// resto 
// clien minta tambah menu yang baru jajanan dan ayam geprek
// let menu = ['Ayam  goreng ', 'Ayama bakar ', 'Soto ayam ', 'Nasi goreng ', 'Soto mie ', 'Bakso rudal ']
// menu.push ('Telor gulung ')
// console.log(menu)


let menu = ['Pisang Goreng ', 'Ayam Geprek ', 'Nasi Goreng ', 'Mie Ayam ', 'Sate Ayam']     // PAKE PUSH 
menu.push ('Taican ', 'Buger', 'Pasta ', ' roti 300k ')
console.log(menu)

// si fufu mau ganti menu sate ayam nah
menu.pop ()
console.log(menu)

// karna si fufu ini katanya menu pisang goreng itu cuman cuci uafsdsa
menu.shift ()
console.log (menu)

// // si fufu ini mau nambahin menu buat ganti pisang goreng 
 menu.unshift ('Pisang Bakar ')
 console.log (menu)

// si fufu ini ngga suka sama menu mie ayam sama sate mau di ganti bakso rudal 
menu.splice (3,4, 'Bakso rudal')
console.log (menu)

// karna si fufu mau menu nya itu bisa ke highlight di mau menu pisang goreng nya doang 
// console.log(menu.slice(0,1)) 