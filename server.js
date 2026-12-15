const express = require('express');

const app = express();

const PORT = 3000;


const productsRouter = require('./routes/products');

app.use('/products', productsRouter);

app.listen(PORT, () => {
    console.log(`Server is running on port 3000`);
    console.log(product);
    
});
