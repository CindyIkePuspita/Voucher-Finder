import { useMemo, useState } from "react";
import "./App.css";

const vouchers = [
  {
    id: 1,
    name: "Diskon 20%",
    code: "HEMAT 20",
    description: "Diskon 20% untuk pembelian produk pilihan.",
    minSpend: 100000,
    maxDiscount: 25000,
    type: "percent",
    value: 20,
    category: "Semua Kategori",
    color: "green",
  },
  {
    id: 2,
    name: "Potongan Rp15.000",
    code: "HEMAT 15",
    description: "Potongan langsung untuk transaksi tertentu.",
    minSpend: 75000,
    maxDiscount: 15000,
    type: "fixed",
    value: 15000,
    category: "Semua Kategori",
    color: "blue",
  },
  {
    id: 3,
    name: "Gratis Ongkir",
    code: "ONGKIR 0",
    description: "Bantu hemat biaya pengiriman.",
    minSpend: 50000,
    maxDiscount: 10000,
    type: "shipping",
    value: 10000,
    category: "Semua Kategori",
    color: "orange",
  },
];

const products = [
  // ELEKTRONIK
  {
    id: 1,
    name: "Wireless Headphone",
    category: "Elektronik",
    price: 185000,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=90",
    description: "Headphone nirkabel untuk aktivitas sehari-hari.",
  },
  {
    id: 2,
    name: "Mechanical Keyboard",
    category: "Elektronik",
    price: 275000,
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=90",
    description: "Keyboard nyaman untuk belajar dan bekerja.",
  },
  {
    id: 3,
    name: "Wireless Mouse",
    category: "Elektronik",
    price: 89000,
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=900&q=90",
    description: "Mouse nirkabel praktis untuk laptop.",
  },
  {
    id: 4,
    name: "Smartwatch Sport",
    category: "Elektronik",
    price: 325000,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=90",
    description: "Jam pintar untuk mendukung aktivitas harian.",
  },

  // FASHION
  {
    id: 5,
    name: "Tas Selempang Casual",
    category: "Fashion",
    price: 95000,
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=90",
    description: "Tas simpel untuk kuliah dan bepergian.",
  },
  {
    id: 6,
    name: "Sneakers Casual",
    category: "Fashion",
    price: 225000,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=90",
    description: "Sepatu kasual untuk kegiatan sehari-hari.",
  },
  {
    id: 7,
    name: "Hoodie Basic",
    category: "Fashion",
    price: 145000,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=90",
    description: "Hoodie nyaman untuk aktivitas sehari-hari.",
  },
  {
    id: 8,
    name: "Dompet Minimalis",
    category: "Fashion",
    price: 65000,
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=900&q=90",
    description: "Dompet simpel untuk menyimpan barang penting.",
  },

  // KECANTIKAN
  {
    id: 9,
    name: "Skincare Facial Wash",
    category: "Kecantikan",
    price: 68000,
    image: "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=900&q=90",
    description: "Pembersih wajah untuk perawatan harian.",
  },
  {
    id: 10,
    name: "Sunscreen SPF50",
    category: "Kecantikan",
    price: 95000,
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=90",
    description: "Perlindungan kulit dari paparan sinar matahari.",
  },
  {
    id: 11,
    name: "Moisturizer Gel",
    category: "Kecantikan",
    price: 125000,
    image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=900&q=90",
    description: "Pelembap wajah dengan tekstur gel.",
  },
  {
    id: 12,
    name: "Lip Tint",
    category: "Kecantikan",
    price: 55000,
    image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=900&q=90",
    description: "Pewarna bibir untuk tampilan sehari-hari.",
  },

  // PERLENGKAPAN
  {
    id: 13,
    name: "Botol Minum Minimalis",
    category: "Perlengkapan",
    price: 55000,
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=90",
    description: "Botol minum praktis untuk dibawa ke kampus.",
  },
  {
    id: 14,
    name: "Backpack Laptop",
    category: "Perlengkapan",
    price: 185000,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=90",
    description: "Tas laptop untuk kebutuhan kuliah dan kerja.",
  },
  {
    id: 15,
    name: "Desk Organizer",
    category: "Perlengkapan",
    price: 78000,
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=90",
    description: "Tempat penyimpanan untuk merapikan meja belajar.",
  },
  {
    id: 16,
    name: "Lampu Meja Belajar",
    category: "Perlengkapan",
    price: 115000,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=90",
    description: "Lampu meja untuk membantu aktivitas belajar.",
  },
];

const categories = [
  "Semua",
  "Elektronik",
  "Fashion",
  "Kecantikan",
  "Perlengkapan",
];

const eligibilityOptions = [
  "Semua Produk",
  "Memenuhi Syarat",
  "Belum Memenuhi Syarat",
];

const rupiah = (value) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);

function App() {
  const [selectedVoucher, setSelectedVoucher] = useState(vouchers[0]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Semua");
  const [eligibilityFilter, setEligibilityFilter] = useState("Semua Produk");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [copiedCode, setCopiedCode] = useState("");

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        category === "Semua" || product.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [search, category]);

  const eligibleCount = filteredProducts.filter(
    (product) => product.price >= selectedVoucher.minSpend
  ).length;

  const notEligibleCount = filteredProducts.length - eligibleCount;

  const sortedProducts = useMemo(() => {
    return [...filteredProducts].sort((a, b) => {
      const aEligible = a.price >= selectedVoucher.minSpend;
      const bEligible = b.price >= selectedVoucher.minSpend;

      return Number(bEligible) - Number(aEligible);
    });
  }, [filteredProducts, selectedVoucher.minSpend]);

  const displayedProducts = useMemo(() => {
    if (eligibilityFilter === "Memenuhi Syarat") {
      return sortedProducts.filter(
        (product) => product.price >= selectedVoucher.minSpend
      );
    }

    if (eligibilityFilter === "Belum Memenuhi Syarat") {
      return sortedProducts.filter(
        (product) => product.price < selectedVoucher.minSpend
      );
    }

    return sortedProducts;
  }, [sortedProducts, eligibilityFilter, selectedVoucher.minSpend]);

  const calculateDiscount = (product, voucher) => {
    if (!product || !voucher) return 0;

    if (voucher.type === "percent") {
      return Math.min(
        product.price * (voucher.value / 100),
        voucher.maxDiscount
      );
    }

    if (voucher.type === "fixed") {
      return Math.min(voucher.value, product.price);
    }

    return 0;
  };

  const handleCopy = async (code) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
      setTimeout(() => setCopiedCode(""), 1800);
    } catch {
      setCopiedCode("");
      alert("Kode voucher: " + code);
    }
  };

  return (
    <div className="app">
      <header className="navbar">
        <a className="brand" href="#beranda">
          <span className="brand-icon">V</span>
          <span>
            voucher<span className="brand-highlight">finder</span>
          </span>
        </a>

        <nav className="nav-links">
          <a href="#beranda" className="active">Beranda</a>
          <a href="#voucher">Voucher</a>
          <a href="#produk">Cari Produk</a>
        </nav>

        <a href="#voucher" className="nav-button">
          Jelajahi Voucher <span>↗</span>
        </a>
      </header>

      <main>
        <section className="hero" id="beranda">
          <div className="hero-content">
            <span className="eyebrow">
              <span className="eyebrow-dot"></span>
              BELANJA LEBIH CERDAS
            </span>

            <h1>
              Temukan produk yang cocok dengan{" "}
              <span>voucher-mu.</span>
            </h1>

            <p>
              Tidak perlu lagi mencari produk satu per satu.
              Temukan produk yang memenuhi syarat voucher dan ketahui
              berapa banyak yang bisa kamu hemat.
            </p>

            <div className="hero-actions">
              <a href="#produk" className="primary-button">
                Cari Produk Sekarang <span>→</span>
              </a>
              <a href="#voucher" className="text-button">
                Lihat Voucher
              </a>
            </div>

            <div className="hero-note">
              <span>✓</span> Informasi syarat voucher lebih jelas
              <span className="note-divider">·</span>
              <span>✓</span> Simulasi diskon lebih mudah
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-orbit orbit-one"></div>
            <div className="visual-orbit orbit-two"></div>

            <div className="visual-ticket">
              <span className="ticket-label">SPECIAL PROMO</span>
              <strong>20%</strong>
              <span className="ticket-bottom">DISKON BELANJA</span>
              <div className="ticket-cut cut-left"></div>
              <div className="ticket-cut cut-right"></div>
            </div>

            <div className="floating-card floating-top">
              <span className="floating-icon">✓</span>
              <div>
                <strong>Voucher cocok!</strong>
                <small>Produk memenuhi syarat</small>
              </div>
            </div>

            <div className="floating-card floating-bottom">
              <span className="saving-icon">↓</span>
              <div>
                <strong>Lebih hemat</strong>
                <small>Simulasi potongan harga</small>
              </div>
            </div>

            <span className="sparkle sparkle-one">✦</span>
            <span className="sparkle sparkle-two">✧</span>
          </div>
        </section>

        <section className="stats">
          <div><strong>01</strong><span>Pilih voucher</span></div>
          <div><strong>02</strong><span>Temukan produk</span></div>
          <div><strong>03</strong><span>Cek potongan harga</span></div>
        </section>

        <section className="section voucher-section" id="voucher">
          <div className="section-heading">
            <div>
              <span className="section-kicker">PILIH PROMO</span>
              <h2>Voucher tersedia</h2>
              <p>
                Pilih voucher untuk melihat kelayakan produk
                berdasarkan persyaratannya.
              </p>
            </div>

            <span className="item-count">
              {vouchers.length} voucher tersedia
            </span>
          </div>

          <div className="voucher-grid">
            {vouchers.map((voucher) => (
              <article
                key={voucher.id}
                className={`voucher-card ${voucher.color} ${
                  selectedVoucher.id === voucher.id ? "selected" : ""
                }`}
              >
                <div className="voucher-top">
                  <span className="voucher-symbol">
                    {voucher.type === "shipping" ? "↗" : "%"}
                  </span>

                  {selectedVoucher.id === voucher.id && (
                    <span className="selected-label">Dipilih ✓</span>
                  )}
                </div>

                <h3>{voucher.name}</h3>
                <p>{voucher.description}</p>

                <div className="voucher-condition">
                  Min. belanja {rupiah(voucher.minSpend)}
                </div>

                <div className="voucher-footer">
                  <div>
                    <small>KODE VOUCHER</small>
                    <strong>{voucher.code}</strong>
                  </div>

                  <button
                    className="choose-voucher"
                    onClick={() => {
                      setSelectedVoucher(voucher);
                      setSelectedProduct(null);
                    }}
                  >
                    {selectedVoucher.id === voucher.id ? "Terpilih" : "Pilih"}
                  </button>
                </div>

                <button
                  className="copy-code"
                  onClick={() => handleCopy(voucher.code)}
                >
                  {copiedCode === voucher.code ? "Kode disalin ✓" : "Salin kode"}
                </button>
              </article>
            ))}
          </div>
        </section>

        <section className="section product-section" id="produk">
          <div className="section-heading">
            <div>
              <span className="section-kicker">PEMERIKSAAN VOUCHER</span>
              <h2>Temukan produk pilihanmu</h2>
              <p>
                Periksa produk yang memenuhi maupun belum memenuhi
                persyaratan voucher{" "}
                <strong>{selectedVoucher.code}</strong>.
              </p>
            </div>

            <span className="item-count">
              {filteredProducts.length} produk ditemukan
            </span>
          </div>

          <div className="filter-panel">
            <div className="search-box">
              <span>⌕</span>
              <input
                type="text"
                placeholder="Cari nama produk..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>

            <div className="category-list">
              {categories.map((item) => (
                <button
                  key={item}
                  className={
                    category === item ? "category active-category" : "category"
                  }
                  onClick={() => setCategory(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="voucher-summary">
            <div className="summary-heading">
              <div>
                <span className="section-kicker">RINGKASAN KECOCOKAN</span>
                <h3>Hasil pemeriksaan voucher</h3>
                <p>
                  Berdasarkan voucher <strong>{selectedVoucher.code}</strong>{" "}
                  dan produk yang sedang ditampilkan.
                </p>
              </div>

              <span className="summary-total">
                {filteredProducts.length} produk
              </span>
            </div>

            <div className="summary-grid">
              <div className="summary-card summary-eligible">
                <span className="summary-icon">✓</span>
                <div>
                  <strong>{eligibleCount}</strong>
                  <span>Memenuhi syarat</span>
                </div>
              </div>

              <div className="summary-card summary-ineligible">
                <span className="summary-icon">!</span>
                <div>
                  <strong>{notEligibleCount}</strong>
                  <span>Belum memenuhi syarat</span>
                </div>
              </div>
            </div>
          </div>

          <div className="eligibility-filter">
            <span className="eligibility-filter-label">Tampilkan produk:</span>

            <div className="category-list">
              {eligibilityOptions.map((option) => (
                <button
                  key={option}
                  className={
                    eligibilityFilter === option
                      ? "category active-category"
                      : "category"
                  }
                  onClick={() => setEligibilityFilter(option)}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <p className="sort-note">
            Produk yang memenuhi syarat ditampilkan lebih dahulu.
          </p>

          <div className="product-grid">
            {displayedProducts.map((product) => {
              const isEligible =
                product.price >= selectedVoucher.minSpend;

              const discount = isEligible
                ? calculateDiscount(product, selectedVoucher)
                : 0;

              const reason = isEligible
                ? "Produk memenuhi minimum belanja voucher."
                : `Belum memenuhi minimum belanja ${rupiah(
                    selectedVoucher.minSpend
                  )}. Kurang ${rupiah(
                    selectedVoucher.minSpend - product.price
                  )}.`;

              return (
                <article className="product-card" key={product.id}>
                  <div className="product-image">
                    <img
                      className="product-photo"
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      onError={(event) => {
                        event.currentTarget.style.visibility = "hidden";
                      }}
                    />

                    <span
                      className={`eligible-badge ${
                        isEligible ? "" : "not-eligible"
                      }`}
                    >
                      {isEligible
                        ? "✓ Memenuhi syarat"
                        : "✕ Belum memenuhi syarat"}
                    </span>
                  </div>

                  <div className="product-info">
                    <span className="product-category">
                      {product.category}
                    </span>

                    <h3>{product.name}</h3>
                    <p>{product.description}</p>

                    <strong className="product-price">
                      {rupiah(product.price)}
                    </strong>

                    <div className="product-saving">
                      {isEligible
                        ? selectedVoucher.type === "shipping"
                          ? `Potongan ongkir hingga ${rupiah(selectedVoucher.value)}`
                          : `Hemat hingga ${rupiah(discount)}`
                        : "Voucher belum bisa digunakan"}

                      <div
                        className={
                          isEligible
                            ? "eligibility-reason eligible-text"
                            : "eligibility-reason"
                        }
                      >
                        {reason}
                      </div>
                    </div>

                    <button
                      className="detail-button"
                      onClick={() => setSelectedProduct(product)}
                    >
                      Lihat simulasi <span>→</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {displayedProducts.length === 0 && (
            <div className="empty-state">
              <span>⌕</span>
              <h3>
                {filteredProducts.length === 0
                  ? "Produk belum ditemukan"
                  : "Tidak ada produk dalam kategori ini"}
              </h3>
              <p>
                {filteredProducts.length === 0
                  ? "Coba kata kunci atau kategori lain."
                  : "Coba pilih status kelayakan yang berbeda atau ganti voucher."}
              </p>

              <button
                onClick={() => {
                  setSearch("");
                  setCategory("Semua");
                  setEligibilityFilter("Semua Produk");
                }}
              >
                Atur ulang filter
              </button>
            </div>
          )}
        </section>

        {selectedProduct && (
          <div
            className="modal-backdrop"
            onClick={() => setSelectedProduct(null)}
          >
            <div
              className="simulation-modal"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                className="modal-close"
                onClick={() => setSelectedProduct(null)}
              >
                ×
              </button>

              {(() => {
                const isEligible =
                  selectedProduct.price >= selectedVoucher.minSpend;

                const discount = isEligible
                  ? calculateDiscount(selectedProduct, selectedVoucher)
                  : 0;

                const isShipping = selectedVoucher.type === "shipping";
                const finalPrice = selectedProduct.price - discount;

                return (
                  <>
                    <span className="section-kicker">SIMULASI VOUCHER</span>

                    <h2>Perkiraan pembayaran</h2>

                    <div
                      className="modal-product"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "12px",
                        margin: "16px 0",
                      }}
                    >
                      <img
                        src={selectedProduct.image}
                        alt={selectedProduct.name}
                        style={{
                          width: "76px",
                          height: "76px",
                          objectFit: "contain",
                          borderRadius: "12px",
                          backgroundColor: "#f7f8f5",
                          padding: "6px",
                        }}
                      />
                      <strong>{selectedProduct.name}</strong>
                    </div>

                    <div className="simulation-row">
                      <span>Harga produk</span>
                      <strong>{rupiah(selectedProduct.price)}</strong>
                    </div>

                    <div className="simulation-row">
                      <span>
                        {isShipping
                          ? "Potongan ongkir"
                          : `Voucher ${selectedVoucher.code}`}
                      </span>

                      <strong className="discount-value">
                        {!isEligible
                          ? "Tidak tersedia"
                          : isShipping
                            ? `Maks. ${rupiah(selectedVoucher.value)}`
                            : `-${rupiah(discount)}`}
                      </strong>
                    </div>

                    <div className="simulation-total">
                      <span>Total harga produk</span>
                      <strong>{rupiah(finalPrice)}</strong>
                    </div>

                    <p className="simulation-note">
                      {!isEligible
                        ? `Produk belum memenuhi minimum belanja ${rupiah(
                            selectedVoucher.minSpend
                          )}. Kamu masih perlu menambah belanja sebesar ${rupiah(
                            selectedVoucher.minSpend - selectedProduct.price
                          )}.`
                        : isShipping
                          ? `Produk memenuhi syarat voucher gratis ongkir. Potongan ongkir maksimal ${rupiah(
                              selectedVoucher.value
                            )}. Biaya pengiriman belum dimasukkan dalam perhitungan.`
                          : `Produk memenuhi syarat voucher. Kamu mendapatkan potongan sebesar ${rupiah(
                              discount
                            )}.`}

                      {" "}Simulasi menggunakan data contoh Voucher Finder,
                      bukan transaksi resmi Tokopedia.
                    </p>
                  </>
                );
              })()}
            </div>
          </div>
        )}
      </main>

      <footer className="footer">
        <a className="brand footer-brand" href="#beranda">
          <span className="brand-icon">V</span>
          <span>
            voucher<span className="brand-highlight">finder</span>
          </span>
        </a>

        <p>
          Temukan produk yang sesuai, gunakan voucher dengan lebih mudah.
        </p>

        <span>
          © 2026 Voucher Finder · Proyek pengembangan aplikasi
        </span>
      </footer>
    </div>
  );
}

export default App;