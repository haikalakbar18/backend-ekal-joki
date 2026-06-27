const mysql = require ('mysql2');
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'db_ekal_topup'
});

db.connect((err) => {
    if(err){
            console.error('waduh error nih:', err.message);
            return;
    }
    
    console.log('manatap udah connect ya ke mysql');
});

module.exports = db;