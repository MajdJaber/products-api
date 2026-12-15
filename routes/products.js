
const express = require('express');

const router = express.Router();

router.get('/', (req, res) => {
    res.send('Products route works');
});

let product = [{
    id: 1,
    name: 'Laptop',
    price: 100
},{
    id: 2,
    name: 'Phone',
    price: 200
}];
    console.log(product);




module.exports = router;
