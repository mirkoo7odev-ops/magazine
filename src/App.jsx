import React, { useMemo, useState } from 'react';
import {
  AppBar, Badge, Button, Chip, Container, Dialog, DialogActions, DialogContent,
  DialogTitle, IconButton, InputBase, MenuItem, Paper, Snackbar, TextField,
  Toolbar, Tooltip,
} from '@mui/material';
import {
  AddRounded, ArrowBackIosNewRounded, ArrowBackRounded, ArrowForwardIosRounded,
  ArrowForwardRounded, CheckRounded, DeleteOutlineRounded, FavoriteBorderRounded,
  FavoriteRounded, HeadphonesRounded, HomeRounded, LocalFireDepartmentRounded,
  LocalShippingOutlined, MenuRounded, PersonOutlineRounded, RemoveRounded,
  SearchRounded, ShoppingBagOutlined, ShoppingCartOutlined, StarRounded,
  VerifiedOutlined, WatchLaterOutlined, WidgetsRounded,
} from '@mui/icons-material';
import { AnimatePresence, motion } from 'framer-motion';

const img = (id, width = 700) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;
const priceValue = (price) => Number(String(price).replace(/\D/g, ''));
const formatPrice = (price) => `${new Intl.NumberFormat('ru-RU').format(price)} soʻm`;

const products = [
  { id: 1, title: 'Simsiz quloqchin AirPods Pro 2', category: 'Elektronika', image: 'photo-1606220945770-b5b6c2c55bf1', price: '2 149 000', oldPrice: '2 699 000', rating: '4.9', reviews: 248, badge: '−20%', badgeKind: 'sale', installment: '258 000 soʻm × 12 oy' },
  { id: 2, title: 'Xiaomi robot changyutgich S10', category: 'Uy-roʻzgʻor', image: 'photo-1558317374-067fb5f30001', price: '3 599 000', oldPrice: '4 299 000', rating: '4.8', reviews: 186, badge: '−16%', badgeKind: 'sale', installment: '432 000 soʻm × 12 oy' },
  { id: 3, title: 'Nike Air Max — kundalik krossovka', category: 'Kiyim va poyabzal', image: 'photo-1542291026-7eec264c27ff', price: '1 289 000', oldPrice: '1 590 000', rating: '4.7', reviews: 94, badge: '−19%', badgeKind: 'sale', installment: '155 000 soʻm × 12 oy' },
  { id: 4, title: 'Yuz uchun namlovchi krem, 50 ml', category: 'Goʻzallik', image: 'photo-1608248543803-ba4f8c70ae0b', price: '189 000', oldPrice: '249 000', rating: '4.9', reviews: 321, badge: 'Top tanlov', badgeKind: 'top', installment: '23 000 soʻm × 12 oy' },
  { id: 5, title: 'Smartfon Xiaomi Redmi Note 13', category: 'Elektronika', image: 'photo-1511707171634-5f897ff02aa9', price: '2 799 000', oldPrice: '3 199 000', rating: '4.8', reviews: 412, badge: '−13%', badgeKind: 'sale', installment: '336 000 soʻm × 12 oy' },
  { id: 6, title: 'Zamonaviy atir, uniseks 100 ml', category: 'Goʻzallik', image: 'photo-1541643600914-78b084683601', price: '399 000', oldPrice: '549 000', rating: '4.6', reviews: 137, badge: '−27%', badgeKind: 'sale', installment: '48 000 soʻm × 12 oy' },
  { id: 7, title: 'MacBook Air 13 — yengil va qulay', category: 'Elektronika', image: 'photo-1496181133206-80ce9b88a853', price: '12 490 000', oldPrice: '13 990 000', rating: '5.0', reviews: 76, badge: '−11%', badgeKind: 'sale', installment: '1 499 000 soʻm × 12 oy' },
  { id: 8, title: 'Shahar uchun qulay charm sumka', category: 'Kiyim va poyabzal', image: 'photo-1584917865442-de89df76afd3', price: '579 000', oldPrice: '729 000', rating: '4.8', reviews: 63, badge: 'Yangi', badgeKind: 'new', installment: '69 000 soʻm × 12 oy' },
];

const categories = [
  { name: 'Barchasi', icon: <WidgetsRounded />, tone: '#efe8ff' },
  { name: 'Elektronika', icon: <HeadphonesRounded />, tone: '#e9edff' },
  { name: 'Uy-roʻzgʻor', icon: <HomeRounded />, tone: '#fff1dc' },
  { name: 'Kiyim va poyabzal', icon: <ShoppingBagOutlined />, tone: '#ffe8ef' },
  { name: 'Goʻzallik', icon: <FavoriteBorderRounded />, tone: '#ffeced' },
  { name: 'Dam olish', icon: <WatchLaterOutlined />, tone: '#e4f5ef' },
];

const promos = [
  { eyebrow: 'HAFTA TAKLIFI', title: 'Yaxshi xaridlar —\nyaxshi kayfiyat', copy: 'Sevimli mahsulotlaringiz 50% gacha chegirma bilan', action: 'Chegirmalarni ko‘rish', images: ['photo-1606220945770-b5b6c2c55bf1', 'photo-1608248543803-ba4f8c70ae0b', 'photo-1542291026-7eec264c27ff'] },
  { eyebrow: 'YANGI MAVSUM', title: 'Uyingizga\nyangicha nafas', copy: 'Uy uchun eng kerakli buyumlar — qulay narxlarda', action: 'Tanlovni ko‘rish', images: ['photo-1558317374-067fb5f30001', 'photo-1584917865442-de89df76afd3', 'photo-1496181133206-80ce9b88a853'] },
  { eyebrow: 'TEXNIKA VAQTI', title: 'Har kuningizni\nyengillashtiring', copy: 'Texnika olamidagi qulay narxlarni kashf qiling', action: 'Batafsil', images: ['photo-1511707171634-5f897ff02aa9', 'photo-1496181133206-80ce9b88a853', 'photo-1606220945770-b5b6c2c55bf1'] },
];

function Brand({ onClick }) {
  return <a className="brand" href="#top" onClick={onClick} aria-label="xorazmly.uz bosh sahifa"><span className="brand-mark">x</span><span>xorazmly<span className="brand-dot">.</span>uz</span></a>;
}

function ProductCard({ product, index, favorite, onFavorite, onAdd, onOpen }) {
  return (
    <motion.article className="product-card" layout initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} transition={{ duration: 0.28, delay: (index % 4) * 0.045 }} whileHover={{ y: -5 }}>
      <div className="product-image-wrap">
        <button type="button" className="product-photo-button" onClick={() => onOpen(product)} aria-label={`${product.title} tafsilotlarini ochish`}><img className="product-image" src={img(product.image, 640)} alt="" loading="lazy" /></button>
        <span className={`product-badge ${product.badgeKind}`}>{product.badge}</span>
        <IconButton className={`favorite-button ${favorite ? 'is-favorite' : ''}`} aria-label="Sevimlilarga qo‘shish" onClick={(event) => { event.stopPropagation(); onFavorite(product.id); }}>
          {favorite ? <FavoriteRounded /> : <FavoriteBorderRounded />}
        </IconButton>
      </div>
      <div className="product-info">
        <div className="rating-line"><StarRounded className="star-icon" /><strong>{product.rating}</strong><span>({product.reviews})</span></div>
        <button className="product-title product-open" onClick={() => onOpen(product)}>{product.title}</button>
        <div className="price-row"><strong>{product.price}</strong><span>soʻm</span></div>
        <div className="old-price">{product.oldPrice} soʻm</div>
        <div className="installment"><span>{product.installment}</span></div>
        <Button className="add-cart" fullWidth onClick={() => onAdd(product)}><ShoppingCartOutlined /> Savatga</Button>
      </div>
    </motion.article>
  );
}

function ProductDetail({ product, favorite, onFavorite, onAdd, onBack }) {
  return (
    <section className="detail-page">
      <div className="breadcrumbs"><button onClick={onBack}>Bosh sahifa</button><span>/</span><span>{product.category}</span><span>/</span><span>{product.title}</span></div>
      <div className="detail-layout">
        <div className="detail-gallery">
          <div className="detail-main-image"><img src={img(product.image, 1000)} alt={product.title} /></div>
          <div className="detail-thumbnails"><div className="detail-thumb selected"><img src={img(product.image, 240)} alt="Mahsulot ko‘rinishi" /></div><div className="detail-thumb"><img src={img(product.image, 260)} alt="Mahsulot ko‘rinishi" /></div><div className="detail-thumb detail-thumb-note"><VerifiedOutlined /><span>Sifat tekshirilgan</span></div></div>
        </div>
        <div className="detail-description">
          <span className="detail-category">{product.category}</span>
          <h1>{product.title}</h1>
          <div className="detail-rating"><StarRounded className="star-icon" /><strong>{product.rating}</strong><span>{product.reviews} ta sharh</span><i /> <span>Mahsulot kodi: XM-{String(product.id).padStart(4, '0')}</span></div>
          <p className="detail-copy">Kundalik foydalanish uchun qulay va sifatli tanlov. Ushbu mahsulot xorazmly.uz doʻkonida tekshiruvdan oʻtgan va ehtiyotkorlik bilan qadoqlanadi.</p>
          <div className="detail-features"><div><VerifiedOutlined /><span><strong>Sifat kafolati</strong><small>Buyurtmadan oldin tekshiriladi</small></span></div><div><LocalShippingOutlined /><span><strong>Qulay yetkazib berish</strong><small>Toshkent boʻylab 1–2 kunda</small></span></div></div>
          <div className="detail-description-bottom"><h3>Mahsulot haqida</h3><p>{product.title} — {product.category.toLowerCase()} turkumidagi ommabop mahsulot. Narx va mavjudlik buyurtma rasmiylashtirilishidan oldin tasdiqlanadi.</p></div>
        </div>
        <aside className="detail-buy-card">
          <span className="detail-availability"><i /> Sotuvda mavjud</span>
          <div className="detail-price">{formatPrice(priceValue(product.price))}</div>
          <div className="detail-old-price">{product.oldPrice} soʻm</div>
          <div className="detail-installment">{product.installment}</div>
          <Button className="detail-add-button" variant="contained" fullWidth onClick={() => onAdd(product)}><ShoppingCartOutlined /> Savatga qoʻshish</Button>
          <Button className={`detail-favorite-button ${favorite ? 'is-favorite' : ''}`} fullWidth startIcon={favorite ? <FavoriteRounded /> : <FavoriteBorderRounded />} onClick={() => onFavorite(product.id)}>{favorite ? 'Sevimlilarda' : 'Sevimlilarga qoʻshish'}</Button>
          <div className="detail-delivery"><LocalShippingOutlined /><span><strong>Yetkazib berish</strong><small>Toshkent — 1–2 kun, boshqa hududlar — 2–5 kun</small></span></div>
        </aside>
      </div>
    </section>
  );
}

function CartPage({ items, onQuantity, onRemove, onShop }) {
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const subtotal = items.reduce((total, item) => total + priceValue(item.product.price) * item.quantity, 0);
  const savings = items.reduce((total, item) => total + Math.max(0, priceValue(item.product.oldPrice) - priceValue(item.product.price)) * item.quantity, 0);
  return (
    <section className="cart-page">
      <div className="breadcrumbs"><button onClick={onShop}>Bosh sahifa</button><span>/</span><span>Savat</span></div>
      <div className="cart-heading"><div><span className="section-kicker">XARIDLARINGIZ</span><h1>Savat</h1></div><span className="cart-item-count">{items.reduce((sum, item) => sum + item.quantity, 0)} ta mahsulot</span></div>
      {!items.length ? <div className="cart-empty"><span className="empty-cart-icon"><ShoppingCartOutlined /></span><h2>Savatingiz hozircha boʻsh</h2><p>Yoqtirgan mahsulotlaringizni savatga qoʻshing — ular shu yerda koʻrinadi.</p><Button variant="contained" onClick={onShop}>Xaridni davom ettirish <ArrowForwardRounded /></Button></div> : <div className="cart-layout">
        <div className="cart-items">{items.map(({ product, quantity }) => <article className="cart-item" key={product.id}>
          <button className="cart-item-image" onClick={() => onShop(product)}><img src={img(product.image, 320)} alt={product.title} /></button>
          <div className="cart-item-info"><span className="detail-category">{product.category}</span><button className="cart-item-title" onClick={() => onShop(product)}>{product.title}</button><span className="cart-item-stock"><i /> Sotuvda mavjud</span><div className="cart-mobile-price">{formatPrice(priceValue(product.price))}</div></div>
          <div className="quantity-control"><button aria-label="Miqdorni kamaytirish" onClick={() => onQuantity(product.id, quantity - 1)}><RemoveRounded /></button><span>{quantity}</span><button aria-label="Miqdorni oshirish" onClick={() => onQuantity(product.id, quantity + 1)}><AddRounded /></button></div>
          <strong className="cart-line-price">{formatPrice(priceValue(product.price) * quantity)}</strong>
          <IconButton className="remove-item" aria-label="Mahsulotni oʻchirish" onClick={() => onRemove(product.id)}><DeleteOutlineRounded /></IconButton>
        </article>)}</div>
        <aside className="cart-summary"><h2>Buyurtma xulosasi</h2><div><span>Mahsulotlar</span><strong>{formatPrice(subtotal)}</strong></div><div><span>Yetkazib berish</span><strong className="free-delivery">Buyurtmada</strong></div><div className="cart-savings"><span>Tejovingiz</span><strong>− {formatPrice(savings)}</strong></div><div className="cart-total"><span>Jami</span><strong>{formatPrice(subtotal)}</strong></div><Button className="checkout-button" variant="contained" fullWidth onClick={() => { setSubmitted(false); setCheckoutOpen(true); }}>Buyurtmani rasmiylashtirish <ArrowForwardRounded /></Button><p className="checkout-note"><VerifiedOutlined /> Yetkazib berish ma’lumotlari keyingi bosqichda kerak boʻladi</p><button className="continue-shopping" onClick={onShop}><ArrowBackRounded /> Xaridni davom ettirish</button></aside>
      </div>}
      <Dialog open={checkoutOpen} onClose={() => setCheckoutOpen(false)} fullWidth maxWidth="sm" className="checkout-dialog">
        {submitted ? <><DialogTitle>Rahmat!</DialogTitle><DialogContent><p className="checkout-success">Buyurtma formasi tayyor. Bu hozircha namoyish rejimi, ma’lumotlar yuborilmadi.</p></DialogContent><DialogActions><Button type="button" onClick={() => setCheckoutOpen(false)}>Yopish</Button></DialogActions></> : <>
          <DialogTitle>Buyurtmani rasmiylashtirish</DialogTitle>
          <form onSubmit={(event) => { event.preventDefault(); setSubmitted(true); }}>
            <DialogContent className="checkout-fields"><p className="checkout-dialog-copy">Bogʻlanish va yetkazib berish ma’lumotlarini kiriting.</p><TextField label="Ism va familiya" required fullWidth autoComplete="name" /><TextField label="Telefon raqami" required fullWidth type="tel" autoComplete="tel" placeholder="+998 90 123 45 67" /><TextField label="Yetkazib berish manzili" required fullWidth multiline minRows={2} autoComplete="street-address" /><TextField select label="Toʻlov usuli" defaultValue="cash" fullWidth><MenuItem value="cash">Yetkazilganda naqd pul</MenuItem><MenuItem value="card">Yetkazilganda karta</MenuItem></TextField><p className="checkout-demo-note">Namoyish formasi: haqiqiy buyurtma yoki toʻlov yuborilmaydi.</p></DialogContent>
            <DialogActions className="checkout-actions"><Button type="button" onClick={() => setCheckoutOpen(false)}>Bekor qilish</Button><Button type="submit" variant="contained">Davom etish</Button></DialogActions>
          </form>
        </>}
      </Dialog>
    </section>
  );
}

export default function App() {
  const [view, setView] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activeCategory, setActiveCategory] = useState('Barchasi');
  const [search, setSearch] = useState('');
  const [favorites, setFavorites] = useState([]);
  const [cart, setCart] = useState({});
  const [slide, setSlide] = useState(0);
  const [toast, setToast] = useState('');
  const promo = promos[slide];
  const cartCount = Object.values(cart).reduce((total, quantity) => total + quantity, 0);
  const cartItems = products.filter((product) => cart[product.id]).map((product) => ({ product, quantity: cart[product.id] }));
  const visibleProducts = useMemo(() => products.filter((product) => {
    const matchesCategory = activeCategory === 'Barchasi' || product.category === activeCategory;
    const matchesSearch = `${product.title} ${product.category}`.toLowerCase().includes(search.toLowerCase().trim());
    return matchesCategory && matchesSearch;
  }), [activeCategory, search]);

  const toggleFavorite = (id) => setFavorites((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  const addToCart = (product) => {
    setCart((current) => ({ ...current, [product.id]: (current[product.id] || 0) + 1 }));
    setToast(`${product.title} savatga qo‘shildi`);
  };
  const showHome = (product) => {
    setSelectedProduct(product || null);
    setView(product ? 'product' : 'home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const changeQuantity = (id, quantity) => setCart((current) => {
    if (quantity < 1) {
      const next = { ...current };
      delete next[id];
      return next;
    }
    return { ...current, [id]: quantity };
  });
  const removeFromCart = (id) => setCart((current) => {
    const next = { ...current };
    delete next[id];
    return next;
  });

  return (
    <div id="top">
      <div className="topline"><Container maxWidth="xl" className="topline-inner"><span>Oʻzbekiston boʻylab tez va ishonchli yetkazib berish</span><span className="topline-right"><span>Yordam</span><i aria-hidden="true" /> <span>+998 71 200 00 00</span></span></Container></div>
      <AppBar position="sticky" elevation={0} className="main-header">
        <Container maxWidth="xl">
          <Toolbar disableGutters className="header-toolbar">
            <Brand onClick={(event) => { event.preventDefault(); showHome(); }} />
            <Button className="catalog-button" startIcon={<MenuRounded />} onClick={() => { if (view !== 'home') showHome(); else document.getElementById('categories-heading')?.scrollIntoView({ behavior: 'smooth', block: 'center' }); }}>Katalog</Button>
            <Paper component="form" elevation={0} className="search-box" onSubmit={(event) => event.preventDefault()}>
              <SearchRounded className="search-icon" />
              <InputBase type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Mahsulotlarni izlash..." inputProps={{ 'aria-label': 'Mahsulotlarni izlash' }} />
              <span className="search-shortcut">⌘ K</span>
            </Paper>
            <div className="header-actions">
              <Tooltip title="Kirish"><IconButton className="header-action"><PersonOutlineRounded /></IconButton></Tooltip>
              <span className="action-label">Kirish</span>
              <div className="action-spacer" />
              <Tooltip title="Sevimlilar"><IconButton className="header-action" onClick={() => setToast(`Sevimlilar: ${favorites.length} ta mahsulot`)}><Badge badgeContent={favorites.length} color="primary"><FavoriteBorderRounded /></Badge></IconButton></Tooltip>
              <span className="action-label">Sevimlilar</span>
              <div className="action-spacer" />
              <Tooltip title="Savat"><IconButton className="header-action" onClick={() => { setView('cart'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}><Badge badgeContent={cartCount} color="primary"><ShoppingCartOutlined /></Badge></IconButton></Tooltip>
              <span className="action-label">Savat</span>
            </div>
          </Toolbar>
          <div className="subnav"><span className="delivery"><span className="delivery-dot" aria-hidden="true" /> Toshkent <span className="muted">· Yetkazib berish</span></span><nav><a href="#deals"><LocalFireDepartmentRounded aria-hidden="true" /> Aksiyalar</a><a href="#products">Eng koʻp sotilganlar</a><a href="#products">Yangi kelganlar</a><a href="#footer">Sovgʻa tanlash</a></nav><span className="installment-note">Boʻlib toʻlash <span>0·0·12</span></span></div>
        </Container>
      </AppBar>

      <main>
        <Container maxWidth="xl">
          {view === 'product' && selectedProduct ? <ProductDetail product={selectedProduct} favorite={favorites.includes(selectedProduct.id)} onFavorite={() => toggleFavorite(selectedProduct.id)} onAdd={addToCart} onBack={() => showHome()} /> : view === 'cart' ? <CartPage items={cartItems} onQuantity={changeQuantity} onRemove={removeFromCart} onShop={showHome} /> : <>
          <section className="hero-section" id="deals" aria-label="Hafta taklifi">
            <div className="hero-copy">
              <div className="hero-eyebrow"><span aria-hidden="true" /> {promo.eyebrow}</div>
              <h1>{promo.title.split('\n').map((line) => <span key={line}>{line}</span>)}</h1>
              <p>{promo.copy}</p>
              <Button variant="contained" className="hero-button" endIcon={<ArrowForwardRounded />} onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}>{promo.action}</Button>
              <div className="hero-controls"><button aria-label="Oldingi aksiya" onClick={() => setSlide((slide + promos.length - 1) % promos.length)}><ArrowBackIosNewRounded /></button><button aria-label="Keyingi aksiya" onClick={() => setSlide((slide + 1) % promos.length)}><ArrowForwardIosRounded /></button><div className="hero-dots">{promos.map((item, index) => <button key={item.eyebrow} aria-label={`${index + 1}-aksiya`} className={slide === index ? 'active' : ''} onClick={() => setSlide(index)} />)}</div></div>
            </div>
            <div className="hero-art">
              <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
              <span className="floating-tag"><LocalFireDepartmentRounded /> 50% gacha</span>
              <AnimatePresence mode="wait">
                <motion.div key={slide} className="hero-product-set" initial={{ opacity: 0, scale: .94, x: 16 }} animate={{ opacity: 1, scale: 1, x: 0 }} exit={{ opacity: 0, scale: .97, x: -14 }} transition={{ duration: .35 }}>
                  <div className="hero-product hero-product-main"><img src={img(promo.images[0], 760)} alt="Hafta taklifidagi mahsulot" /></div>
                  <div className="hero-product hero-product-small small-one"><img src={img(promo.images[1], 400)} alt="Tanlangan mahsulot" /></div>
                  <div className="hero-product hero-product-small small-two"><img src={img(promo.images[2], 360)} alt="Yana bir foydali xarid" /></div>
                  <div className="hero-price-card"><span>Hafta taklifi</span><strong>−20%</strong></div>
                </motion.div>
              </AnimatePresence>
              <div className="sparkle sparkle-one" aria-hidden="true">✦</div><div className="sparkle sparkle-two" aria-hidden="true">✳</div>
            </div>
          </section>

          <section className="category-section" aria-labelledby="categories-heading">
            <div className="section-heading compact-heading"><div><span className="section-kicker">SIZ UCHUN</span><h2 id="categories-heading">Kategoriyalar</h2></div><button className="text-link" onClick={() => { setActiveCategory('Barchasi'); setSearch(''); }}>Barchasi <ArrowForwardRounded /></button></div>
            <div className="category-list">
              {categories.map((category, index) => <motion.button key={category.name} className={`category-tile ${activeCategory === category.name ? 'selected' : ''}`} onClick={() => setActiveCategory(category.name)} whileHover={{ y: -4 }} whileTap={{ scale: .97 }} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * .04 }}><span className="category-icon" style={{ background: category.tone }}>{category.icon}</span><span>{category.name}</span></motion.button>)}
            </div>
          </section>

          <section className="products-section" id="products" aria-labelledby="products-heading">
            <div className="section-heading products-heading"><div><span className="section-kicker">YAXSHI NARX, YAXSHI TANLOV</span><h2 id="products-heading">Bugungi top mahsulotlar</h2><p>Odamlar sevib tanlagan mahsulotlar</p></div><button className="all-products" onClick={() => { setActiveCategory('Barchasi'); setSearch(''); }}>Barcha mahsulotlar <ArrowForwardRounded /></button></div>
            <div className="filter-row"><div className="filter-chips"><Chip label="Ommabop" className="filter-chip active-chip" /><Chip label="Chegirmalar" className="filter-chip" onClick={() => setToast('Chegirmadagi mahsulotlar tanlandi')} /><Chip label="Tez yetkazish" className="filter-chip" onClick={() => setToast('Tez yetkaziladigan mahsulotlar')} /></div><span className="result-count">{visibleProducts.length} ta mahsulot</span></div>
            {visibleProducts.length ? <motion.div layout className="product-grid"><AnimatePresence mode="popLayout">{visibleProducts.map((product, index) => <ProductCard key={product.id} product={product} index={index} favorite={favorites.includes(product.id)} onFavorite={toggleFavorite} onAdd={addToCart} onOpen={showHome} />)}</AnimatePresence></motion.div> : <div className="empty-state"><SearchRounded /><strong>Hech narsa topilmadi</strong><span>Boshqa soʻz bilan qidirib koʻring.</span></div>}
          </section>

          <section className="benefits-row">
            <div className="benefit"><span className="benefit-icon purple"><ShoppingBagOutlined /></span><span><strong>Qulay xarid</strong><small>Uyda turib buyurtma bering</small></span></div>
            <div className="benefit"><span className="benefit-icon yellow"><CheckRounded /></span><span><strong>Ishonchli sifat</strong><small>Har bir mahsulot tekshirilgan</small></span></div>
            <div className="benefit"><span className="benefit-icon green"><ArrowForwardRounded /></span><span><strong>Tez yetkazib berish</strong><small>Buyurtmangiz eshigingizgacha</small></span></div>
          </section>
          </>}
        </Container>
      </main>

      <footer id="footer"><Container maxWidth="xl" className="footer-inner"><Brand onClick={(event) => { event.preventDefault(); showHome(); }} /><span>Yaxshi xaridlar — xorazmly.uz bilan.</span><span className="footer-copy">© 2025 xorazmly.uz</span></Container></footer>
      <Snackbar open={Boolean(toast)} autoHideDuration={2600} onClose={() => setToast('')} message={toast} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }} />
    </div>
  );
}
