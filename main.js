
class Kendaraan {
    constructor(nama, jenis) {
        this.nama = nama;
        this.jenis = jenis;
    }

    info() {
        return `${this.jenis} | ${this.nama}`;
    }
}

class Mobil extends Kendaraan {
    constructor(nama, jumlahKursi) {
        super(nama, "Mobil");
        this.jumlahKursi = jumlahKursi;
    }

    info() {
        return `${super.info()}, Jumlah Kursi: ${this.jumlahKursi}`;
    }
}

class Motor extends Kendaraan {
    constructor(nama, tipe) {
        super(nama, "Motor");
        this.tipe = tipe;
    }

    info() {
        return `${super.info()}, Tipe: ${this.tipe}`;
    }
}

class Pelanggan {
    constructor(nama, nomorTelepon) {
        this.nama = nama;
        this.nomorTelepon = nomorTelepon;
        this.kendaraanDisewa = null;
    }

    sewaKendaraan(kendaraan) {
        this.kendaraanDisewa = kendaraan;
        console.log(`${this.nama} menyewa ${kendaraan.info()}`);
    }

    info() {
        return `${this.nama} (${this.nomorTelepon}) - Sewa: ${this.kendaraanDisewa ? this.kendaraanDisewa.info() : "Belum sewa"}`;
    }
}

class SistemTransportasi {
    constructor() {
        this.daftarPelanggan = [];
    }

    tambahTransaksi(pelanggan, kendaraan) {
        pelanggan.sewaKendaraan(kendaraan);
        this.daftarPelanggan.push(pelanggan);
    }

    tampilkanDaftarPelanggan() {
        console.log("\nDaftar Pelanggan yang Sedang Menyewa:");
        this.daftarPelanggan.forEach((p, i) => {
            console.log(`${i + 1}. ${p.info()}`);
        });
    }
}

let sistem = new SistemTransportasi();

let mobil1 = new Mobil("Toyota Avanza", 7);
let motor1 = new Motor("Yamaha NMAX", "Matic");
let motor2 = new Motor("Surya bapak", "Gear");

let pelanggan1 = new Pelanggan("Ridwan", "08123456789");
let pelanggan2 = new Pelanggan("Sari", "08987654321");

sistem.tambahTransaksi(pelanggan1, mobil1);
sistem.tambahTransaksi(pelanggan1, motor2);
sistem.tambahTransaksi(pelanggan2, motor1);

sistem.tampilkanDaftarPelanggan();
