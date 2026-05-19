import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const port = 3000;

// supaya __dirname bisa dipakai di ES Module
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// akses folder public
app.use(express.static(path.join(__dirname, "public")));

// halaman utama
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

// endpoint service
app.get("/service", (req, res) => {

    const ipAddress = req.ip;
    const now = new Date();

    res.status(200).json({
        status: "success",
        message: "Service data retrieved successfully",
        data: {
            ip: ipAddress,
            datetime: now.toISOString(),
        },
    });
});

// endpoint button
app.get("/button", (req, res) => {

    res.send(`
        <h1>Tombol dari Server</h1>

        <button onclick="alert('Halo dari Express.js!')">
            Klik Saya
        </button>
    `);

});

// endpoint about
app.get("/about", (req, res) => {

    res.send(`
        <h1>About Me</h1>

        <p>Nama : Teddy</p>
        <p>Alamat : padang</p>
        <p>Kelas : Teknik Elektronika</p>

        <img 
            src="https://picsum.photos/200"
            alt="foto"
        />
    `);

});

// jalankan server
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});