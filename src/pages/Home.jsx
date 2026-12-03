import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PRODUCTS, CATEGORIES } from '../data/products';
import Newsletter from '../components/Newsletter';

export default function Home() {
  const [filter, setFilter] = useState('New In');

  return (
    <main>
      <style>{`
        .hero { height: 90vh; position: relative; background: #000; color: #fff; display: flex; align-items: flex-end; padding-bottom: 100px; overflow: hidden; }
        .hero-img { position: absolute; top: 0; left: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0.8; }
        .hero-content { position: relative; z-index: 2; max-width: 700px; }
        .hero h1 { font-size: clamp(60px, 10vw, 120px); margin: 20px 0; }
        .hero-btns { display: flex; gap: 15px; }

        .cat-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 20px; margin-top: 40px; }
        .cat-card { position: relative; aspect-ratio: 4/5; overflow: hidden; background: #ddd; }
        .cat-card img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.6s ease; }
        .cat-card:hover img { transform: scale(1.05); }
        .cat-info { position: absolute; bottom: 30px; left: 30px; color: #fff; }
        
        .product-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 20px; margin-top: 40px; }
        .prod-img-box { background: #EBEBEB; aspect-ratio: 1; display: flex; align-items: center; justify-content: center; position: relative; }
        .prod-img-box img { width: 80%; transform: rotate(-15deg); }
        .filter-bar { display: flex; gap: 10px; margin-top: 20px; flex-wrap: wrap; }
        .filter-bar button { padding: 10px 24px; border: 1px solid #ddd; border-radius: 50px; background: none; font-weight: 700; cursor: pointer; }
        .filter-bar button.active { background: var(--dark); color: var(--white); border-color: var(--dark); }

        .story-split { display: grid; grid-template-columns: 1fr 1fr; margin-top: 100px; min-height: 600px; }
        .story-content { background: var(--dark); color: #fff; padding: 100px 60px; display: flex; flex-direction: column; justify-content: center; }
        .stats { display: flex; gap: 40px; margin-top: 40px; border-top: 1px solid #333; padding-top: 40px; }
        .stat-item strong { display: block; font-size: 48px; color: var(--lime); }
        .stat-item span { font-size: 10px; font-weight: 800; opacity: 0.6; }

        .banner-grid { display: grid; grid-template-columns: 1fr 1fr; }
        .banner-item { position: relative; aspect-ratio: 16/10; overflow: hidden; }
        .banner-item img { width: 100%; height: 100%; object-fit: cover; }
        .banner-text { position: absolute; bottom: 40px; left: 40px; color: #fff; }

        @media (max-width: 768px) {
          .story-split, .banner-grid { grid-template-columns: 1fr; }
          .hero h1 { font-size: 60px; }
        }
      `}</style>

      {/* HERO */}
      <section className="hero">
        <img src="/assets/input_file_15.png" alt="Runner" className="hero-img" />
        <div className="container hero-content">
          <span className="eyebrow">AUTUMN / WINTER '26 COLLECTION</span>
          <h1>Chase<br />Every Second.</h1>
          <p>Race-day gear, trail-tested essentials, and everyday kit — curated by runners, worn on every terrain.</p>
          <div className="hero-btns">
            <button className="btn btn-lime">SHOP NEW ARRIVALS</button>
            <Link to="/about" className="btn btn-outline">READ OUR STORY</Link>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="container" style={{padding: '100px 40px'}}>
        <span className="section-label">01 — SHOP BY CATEGORY</span>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end'}}>
          <h2>Every discipline. Every distance.</h2>
          <Link to="#" style={{fontSize: '12px', fontWeight: 800}}>VIEW ALL →</Link>
        </div>
        <div className="cat-grid">
          {CATEGORIES.map(cat => (
            <div key={cat.title} className="cat-card">
              <img src={cat.img} alt={cat.title} />
              <div className="cat-info">
                <h3>{cat.title}</h3>
                <p style={{fontSize: '12px', opacity: 0.8}}>{cat.desc}</p>
                <div style={{marginTop: '15px', fontWeight: 800, fontSize: '11px', borderBottom: '1px solid #fff', display: 'inline-block'}}>SHOP →</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* NEW ARRIVALS */}
      <section className="container" style={{paddingBottom: '100px'}}>
        <span className="section-label">02 — JUST LANDED</span>
        <h2>New arrivals for the run.</h2>
        <div className="filter-bar">
          {['New In', 'Best Sellers', 'Race Day', 'Trail'].map(f => (
            <button key={f} className={filter === f ? 'active' : ''} onClick={() => setFilter(f)}>{f}</button>
          ))}
        </div>
        <div className="product-grid">
          {PRODUCTS.map(p => (
            <div key={p.id}>
              <div className="prod-img-box">
                <span style={{position: 'absolute', top: 15, left: 15, background: p.badge==='NEW'?'#000':'#FF4D00', color:'#fff', fontSize: '10px', padding: '4px 8px', fontWeight: 800}}>{p.badge}</span>
                <img src={p.image} alt={p.name} />
              </div>
              <div style={{paddingTop: '15px'}}>
                <span style={{fontSize: '10px', fontWeight: 800, color: '#777'}}>{p.brand}</span>
                <h4 style={{fontSize: '16px', margin: '5px 0'}}>{p.name}</h4>
                <span style={{fontWeight: 800}}>{p.price}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* STORY SPLIT */}
      <section className="story-split">
        <div style={{overflow: 'hidden'}}><img src="/assets/input_file_16.png" style={{width: '100%', height: '100%', objectFit: 'cover'}} /></div>
        <div className="story-content">
          <span style={{color: 'var(--lime)', fontWeight: 800, fontSize: '12px'}}>OUR STORY</span>
          <h2 style={{fontSize: '48px', marginTop: '20px'}}>Built by runners.<br />Worn on every terrain.</h2>
          <p style={{marginTop: '25px', opacity: 0.8}}>PACELINE opened in 2015 with one goal — to become an all-inclusive hub for runners. Twenty seasons in, we still hand-pick every shoe.</p>
          <div className="stats">
            <div className="stat-item"><strong>10+</strong><span>YEARS IN SPORT</span></div>
            <div className="stat-item"><strong>40+</strong><span>BRANDS STOCKED</span></div>
            <div className="stat-item"><strong>1</strong><span>STORE IN GLASGOW</span></div>
          </div>
          <Link to="/about" className="btn btn-outline" style={{marginTop: '40px', alignSelf: 'flex-start'}}>READ THE FULL STORY →</Link>
        </div>
      </section>

      {/* BANNERS */}
      <section className="banner-grid">
        <div className="banner-item">
          <img src="/assets/input_file_14.png" />
          <div className="banner-text">
            <h2>Men's Running</h2>
            <Link to="#" style={{color: 'var(--lime)', borderBottom: '1px solid var(--lime)', fontWeight: 800, fontSize: '12px', marginTop: '10px', display: 'inline-block'}}>SHOP NOW →</Link>
          </div>
        </div>
        <div className="banner-item">
          <img src="/assets/input_file_13.png" />
          <div className="banner-text">
            <h2>Women's Running</h2>
            <Link to="#" style={{color: 'var(--lime)', borderBottom: '1px solid var(--lime)', fontWeight: 800, fontSize: '12px', marginTop: '10px', display: 'inline-block'}}>SHOP NOW →</Link>
          </div>
        </div>
      </section>

      <Newsletter />
    </main>
  );
}
