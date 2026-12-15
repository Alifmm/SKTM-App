require('dotenv').config();
const path=require('path');
const express=require('express');
const cors=require('cors');
const{createClient}= require('@supabase/supabase-js');
const {encrypt, decrypt}=require('./encryption');

const supabase= createClient(process.env.SUPABASE_URL,process.env.SUPABASE_SECRET_KEY);
const app=express();
app.use(cors());
app.use(express.json())

//create pengajuan
app.post('/api/warga',async(req, res)=>{
    const{nama, nik, tanggal, keperluan}=req.body;
    if(!/^\d{16}$/.test(nik||'')){
        return res.status(400).json({message:'NIK haru 16 digit angka'})
    }
    if(!nama||!nama.trim()||!keperluan||!keperluan.trim()){
        return res.status(400).json({message:'Isi semua data'})
    }
    if(!/^\d{4}-\d{2}-\d{2}$/.test(tanggal||'')){
        return res.status(400).json({message:'Tanggal tidak valid'})
    }

    const hari=new Date(tanggal).getUTCDay();
    if(hari===0||hari===6){
         return res.status(400).json({message:'Layanan tutup pada hari Sabtu/Minggu'});
    }
    try{
        const r= await fetch(
            'https://raw.githubusercontent.com/guangrei/APIHariLibur_V2/main/holidays.json'
        );
        const holidays= await r.json();

        if(holidays[tanggal]){
            return res.status(400).json({message:'Layanan libur dikarenakan'+holidays[tanggal].summary
            });
        }
    const {error}=await supabase.from('pengajuan').insert({
        nama:nama.trim(),
        nik_encrypted:encrypt(nik),
        tanggal,
        keperluan:keperluan.trim()
    });
    if(error) throw error;

    res.status(201).json({message:'Pengajuan Tersimpan'
    });
    }catch(err){
        console.error(err.message);
        res.status(500).json({message:'Terjadi kesalahan server'});
    }
});

//nik samaran
app.get('/api/warga',async(req, res)=>{
    try{
        const{data,error}=await supabase
        .from('pengajuan')
        .select('*')
        .order('id', {ascending:false});

        if(error) throw error

        res.json(data.map(d=>{
            const nik=decrypt(d.nik_encrypted)
            return{
                id:d.id,
                nama:d.nama,
                tanggal:d.tanggal,
                keperluan:d.keperluan,
                nik:nik.slice(0,4)+'******'+nik.slice(-4)
            };
        }));
    }catch(err){
        console.error(err.message);
        res.status(500).json({message:'Gagal mengambil data'});
    }

});

//nik asli
app.get('/api/warga/:id/nik',async(req, res)=>{
    if(process.env.DEMO_MODE !=='true'){
        return res.status(403).json({message:'Akses ditolak'});
    }
    try{
        const{data,error}=await supabase
        .from('pengajuan')
        .select('nik_encrypted')
        .eq('id', req.params.id)
        .maybeSingle();
         if(error) throw error
         if(!data) return res.status(404).json({message:'Data tidak ditemukan'});

         res.json({nik: decrypt(data.nik_encrypted)});
    }catch(err){
    console.error(err.message);
        res.status(500).json({message:'Gagal mengambil NIK'});
    }

});

//Frontend ver build
const dist=path.join(__dirname,'..','dist');
app.use(express.static(dist));
app.use((req,res,next)=>{
    if(req.method!=='GET'|| 
        req.path.starstWith('/api'))return next()
        res.sendFile(path.join(dist, 'index.html'));
});



if(!process.env.VERCEL){
    app.listen(process.env.PORT || 3000, ()=>
console.log('Server Jalan'));
}
module.exports=app

