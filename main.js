import { index, store, destroy } from "./controller.mjs";

const main = () => {
    index();
    store({ nama: 'Data 11', umur: 30, alamat: 'Jl. Data 11' });
    store({ nama: 'Data 12', umur: 30, alamat: 'Jl. Data 12' });
    destroy(2);
    index();
}

main();
