const express = require('express');
const db = require('./database');
const app = express();
const PORT = 3000;
app.use(express.json());

app.post('/voucher/tambah', (req, res) =>{
     const{ nama_game, nomial_dm, harga, status } = req.body;
    //2. siapkan perintah sql untuk memasukan data (tanda tanya ? itu untuk keamanan)
    const queryInsert = `INSERT INTO voucher (nama_game, nomial_dm, harga, status) VALUES (?, ?, ?, ?)`;

    // 3. Suruh MySQL menjalankan perintah di atas
    db.query(queryInsert, [nama_game, nomial_dm, harga, status], (err, result) => {
        if (err) {
            console.error('gagal masukin data nih:', err.message);
            //kalaur eror, kirim respon status 500 (server error)
            return res.status(500).json({ success: false, message: 'gagal menyimpan item' });
        }

        const teksAktivitas = `admin menambhkan item baru : ${nama_game} (${nomial_dm})`;
        const queryLog = `INSERT INTO logs (aktivitas) VALUE (?)`;

        db.query(queryLog, [teksAktivitas], (errLog) => {
            if (errLog) {
                console.error('gagal mencatata log aktivitas:', errLog.message);
            } else {
                console.log('catatan aktivitas berhasil disimpen ke log');
            }
        })

        //4. kalau sukses, kirim respon status 201 (created) balik ke user
        res.status(201).json({
            success: true,
            message: 'mantap item baru berhasil disimpen ke database!',
            dataId: result.insertId //ini id otmatis dari mysql
        });
    });
});

app.get('/voucher/list', (req, res) => {

    // 2. PERINTAH SQL (Minta MySQL ngambil semua isi tabel)
    const querySelect = `SELECT * FROM voucher`;

    // 3. JEMBATAN EKSEKUSI (Express berangkat nyamperin MySQL)
    db.query(querySelect, (err, results) => {

        // 4. SATPAM EROR (Antisipasi kalau database ngambek)       
        if (err) {
            console.error('gagal ambil data:', err.message);

            return res.status (500).json({ succes: false, message: 'gagal mengambil data dari databse'});
        }

        // 5. SURAT BALASAN (Kirim variabel 'results' berisi data ke user)
        res.status(200).json({
            succes: true,
            message: 'mantap semua data item berhasil diambil',
            total_barang: results.length,
            data: results // <--- Di sini isi kumpulan barangnya!
        });
    });
});

app.put('/voucher/edit/:id', (req, res) => {
    const { id } = req.params;

    const { nama_game, nomial_dm, harga, status } = req.body;

    const queryUpdate = `UPDATE voucher SET nama_game = ?, nomial_dm = ?, harga = ?, status = ? WHERE id = ?`;

    db.query(queryUpdate, [nama_game, nomial_dm, harga, status, id], (err, result) => {
        if(err) {
            console.error('gagal update data:', err.message);
        return res.status(500).json({ succes: false, message: 'gagal mengupdate data'});
        }
        res.status(200).json({
            succes: true,
            message: `MANTAP! Item dengan ID ${id} berhasil diubah!`
        });
    });
});

app.delete('/voucher/hapus/:id', (req, res) => {

    const { id } = req.params;

    const queryDelete = `DELETE FROM voucher WHERE id = ?`;

    db.query(queryDelete, [id], (err, result) => {
        if (err) {
            console.error('gagal hapus data:', err.message);
            return res.status(500).json({ succes: false, message: 'gagal menghapus data'});
        } 

        res.status(200).json({
            succes: true,
            message: `BOOM! Item dengan ID ${id} resmi dihapus dari dunia database!`
        });
    });

});


app.listen(PORT, ()=>{
    console.log(`server kamu resmi berjalan di http://localhost:${PORT}`);
})