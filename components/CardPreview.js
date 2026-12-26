import {
  ArrowLeft, CalendarDays, Check, ChevronRight, GraduationCap, ChefHat, Clock3, Cross, Leaf,
  MoreHorizontal, Play, Scissors, SkipForward, Volume2
} from "lucide-react";
import ProductPreview from "./ProductPreview";
import "./showcase.css";

function TeacherDesk() {
  const lessons = [
    ["08.00", "Matematika", "X IPA 1", "32"],
    ["10.00", "Bahasa Inggris", "XI IPS 2", "28"],
    ["13.00", "Biologi", "X IPA 3", "30"]
  ];
  return <div className="teacher-desk">
    <div className="teacher-bar"><GraduationCap/> SEKOLAHVERSE <span>Beranda　　 Kelas　　 Tugas</span><b>RA</b></div>
    <div className="teacher-content">
      <div className="teacher-greeting">
        <span>Rabu, 14 Oktober</span>
        <strong>Selamat pagi,<br/>Bu Rani.</strong>
        <span>3 kelas hari ini</span>
      </div>
      <div className="teacher-classes">
        <b>Jadwal mengajar</b>
        {lessons.map(([time, subject, room, total]) => <div key={time}>
          <span>{time}</span><div><b>{subject}</b><small>{room} · {total} siswa</small></div><ChevronRight/>
        </div>)}
      </div>
    </div>
  </div>;
}

function Herd() {
  return <>
    <div className="herd-panel">
      <div className="herd-top"><Leaf/> TOKOFILE Farm <span>Ringkasan　 Ternak　 Produksi</span></div>
      <div className="herd-data">
        <div className="herd-count">Populasi ternak <strong>348 <small>ekor</small></strong>
          <div/><span>● Sapi perah　 ● Pedet　 ● Lainnya</span>
        </div>
        <div className="herd-row"><b>ID ternak</b><b>Kandang</b><b>Status</b></div>
        {["FH-024", "FH-025", "FH-026"].map((cow,i) =>
          <div className="herd-row" key={cow}>{cow}<span>Blok A0{i+1}</span><span>Sehat</span></div>
        )}
      </div>
    </div>
    <div className="milk-chart">Produksi susu <strong>960 L <small>↗ 6,2%</small></strong>
      <div>{[40,60,46,70,58,83,97].map((v,i)=><i key={i} style={{height:v+"%"}}/>)}</div>
      <span>Sen　 Sel　 Rab　 Kam　 Jum　 Sab　 Min</span>
    </div>
  </>;
}

const orders = [
  ["08.30", "Menunggu", "Paket sarapan", "Bubur ayam", "Sate telur", "Teh hangat", 40],
  ["09.15", "Dimasak", "Nasi kotak", "Ayam bakar", "Tumis buncis", "Sambal matah", 120],
  ["10.00", "Siap kirim", "Snack box", "Risoles", "Lapis legit", "Lemper ayam", 65]
];

function Kitchen() {
  return <div className="kitchen-panel">
    <div className="kitchen-bar"><ChefHat/> Catering OS <span>Dapur　　 Pesanan　　 Stok</span><Clock3/> 08.12</div>
    <div className="kitchen-title">Produksi hari ini <small>225 porsi</small></div>
    <div className="kitchen-orders">
      {orders.map(([time,status,meal,a,b,c,count],i)=>
        <div key={time}>
          <strong>{status}</strong>
          <div className="order-ticket">
            <span>#{821+i}　　 {time}</span><b>{meal}</b>
            <small>{count} porsi</small>
            {[a,b,c].map((dish,j)=><div key={dish}><i>{j<i*2 && <Check/>}</i>{dish}</div>)}
          </div>
        </div>)}
    </div>
  </div>;
}

function Clinic() {
  return <>
    <div className="therapy-phone">
      <div className="phone-status">09.41 <i/> ▮▮▮</div>
      <div className="therapy-top"><ArrowLeft/> Klinik Terapis <MoreHorizontal/></div>
      <strong>Pilih jadwal</strong>
      <div className="therapy-type"><Cross/>Fisioterapi · 45 menit</div>
      <b>Juni 2026</b>
      <div className="therapy-grid">{["Sen","Sel","Rab","Kam","Jum","Sab","Min",1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21].map(d=><span key={d}>{d}</span>)}</div>
      <b>Waktu tersedia</b>
      <div className="therapy-times"><span>10.00</span><span>11.30</span><span>14.00</span></div>
      <div className="therapy-submit">Konfirmasi jadwal</div>
    </div>
    <div className="therapy-confirm"><CalendarDays/><div><b>Jadwal terkonfirmasi</b><span>Senin, 15 Juni · 10.00 WIB</span></div></div>
  </>;
}

function VideoEditor() {
  return <div className="clip-editor">
    <div className="clip-top"><Scissors/> TokoClip <span>Jelajah Nusantara.mp4</span><b>Ekspor ↑</b></div>
    <div className="clip-work">
      <div className="clip-media">Media <div/><div/></div>
      <div className="clip-screen"><div>Menjelajahi tanah Jawa</div><Play/><SkipForward/> 00:12 / 00:48 <Volume2/></div>
      <div className="clip-words">Subtitle <p>00:08　 Di balik kabut</p><p>00:12　 Menjelajahi tanah Jawa</p><p>00:18　 Di kaki gunung</p></div>
    </div>
    <div className="clip-track">
      <div>00:00　　　 00:10　　　 00:20　　　 00:30　　　 00:40</div>
      <div className="clip-frames"/><div className="clip-audio"/>
    </div>
  </div>;
}

const scenes = {
  sekolahverse: [TeacherDesk, "Agenda guru dan jadwal kelas"],
  "tokofile-farm": [Herd, "Populasi ternak dan produksi susu"],
  "catering-production-os": [Kitchen, "Tiket produksi dan status pesanan dapur"],
  "klinik-terapis": [Clinic, "Pemesanan sesi fisioterapi di ponsel"],
  tokoclip: [VideoEditor, "Editor video dengan subtitle dan timeline"]
};

export default function CardPreview({ product }) {
  const scene = scenes[product.id];
  if (!scene) return <ProductPreview product={product}/>;
  const [Scene, description] = scene;
  return <div className="preview scene" data-product={product.id} role="img" aria-label={"Ilustrasi " + description}>
    <div aria-hidden="true"><Scene/></div>
  </div>;
}
