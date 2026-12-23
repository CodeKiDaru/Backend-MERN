const url = new URL("https://www.example.com:3000/products?id=101&category=mobile#detail")

url.searchParams.set('name', 'mkl')
console.log(url.pathname)