export default function ProjectVisual({ type = "retail" }) {
  return (
    <div role="img" aria-label="Ilustrasi aplikasi dengan data contoh" className={`project-visual project-visual-${type}`}>
      <div className="mock-browser">
        <div className="mock-browser-top">
          <div className="mock-dots"><i /><i /><i /></div>
          <span>tokofile / produk</span>
        </div>

        {type === "retail" && (
          <div className="mock-dashboard">
            <aside>
              <b>TOKOPRO</b>
              <span>Ringkasan</span><span>Penjualan</span><span>Inventory</span><span>Laporan</span>
            </aside>
            <div className="retail-summary">
              <div className="mock-heading-row"><h4>Ringkasan harian</h4><em>CONTOH</em></div>
              <div className="mock-stats">
                <div><small>Revenue</small><strong>Rp24,8 jt</strong></div>
                <div><small>Pesanan</small><strong>1.248</strong></div>
                <div><small>Margin</small><strong>31,4%</strong></div>
              </div>
              <div className="mock-chart"><i /><i /><i /><i /><i /><i /><i /><i /></div>
            </div>
          </div>
        )}

        {type === "education" && (
          <div className="mock-education">
            <div className="exam-sidebar">
              <b>NEONUJI</b>
              <div className="exam-progress"><i /></div>
              <small>Soal 18 / 40</small>
            </div>
            <div className="exam-card">
              <span>MATEMATIKA · SOAL 18</span>
              <h4>Jika 3x + 6 = 21, berapa nilai x?</h4>
              <div className="answers">{[3, 4, 5, 6].map(n => <i key={n}>{n}</i>)}</div>
              <div className="mock-action">Soal berikutnya →</div>
            </div>
          </div>
        )}

        {type === "automotive" && (
          <div className="mock-automotive">
            <div className="booking-hero">
              <span>BOOKING SERVIS</span>
              <h4>Servis tanpa<br />antre.</h4>
              <div className="mock-action">Pesan servis</div>
            </div>
            <div className="booking-phone">
              <div className="phone-notch" />
              <small>Hari ini</small>
              <strong>09:30</strong>
              <p>Servis rutin</p>
              <i />
              <p>Teknisi siap</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
