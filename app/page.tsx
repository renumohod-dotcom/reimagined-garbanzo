const pieces = [
  { name: 'Everyday Elegance', type: 'Kurtas & Co-ords', image: 'https://images.unsplash.com/photo-1583391733956-6c78276477e5?auto=format&fit=crop&w=900&q=85', tag: 'EASY EVERYDAY' },
  { name: 'The Occasion Edit', type: 'Festive & Occasion Wear', image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=85', tag: 'CELEBRATE IN STYLE' },
  { name: 'Softly Traditional', type: 'Sarees & Ethnic Wear', image: 'https://images.unsplash.com/photo-1610189012906-4c3c5d6c8c5b?auto=format&fit=crop&w=900&q=85', tag: 'TIMELESS CLASSICS' },
];

export default function Home() {
  return (
    <main>
      <div className="announcement">A little elegance, made for every day.</div>
      <header className="header">
        <a className="brand" href="#home">RENU <span>MOHOD</span><small>STYLE • PERSONAL PORTFOLIO</small></a>
        <nav><a href="#about">About</a><a href="#collection">Collection</a><a href="#contact">Contact</a></nav>
        <a className="header-cta" href="#contact">LET’S CONNECT <span>↗</span></a>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="eyebrow">A PERSONAL PORTFOLIO & STYLE SHOWCASE</p>
          <h1>Every woman<br/>deserves to feel <em>beautiful.</em></h1>
          <p className="intro">A thoughtfully curated space celebrating women’s clothing, timeless silhouettes and the confidence that comes from wearing what feels like you.</p>
          <div className="hero-actions"><a className="button dark" href="#collection">EXPLORE THE EDIT <span>↗</span></a><a className="text-link" href="#about">Get to know me <span>→</span></a></div>
          <div className="hero-note"><span className="note-line"/> PERSONAL STYLE. EVERYDAY CONFIDENCE.</div>
        </div>
        <div className="hero-art">
          <div className="hero-photo" role="img" aria-label="Elegant traditional women's fashion" />
          <div className="photo-caption"><span>THE BEAUTY OF</span><strong>BEING YOU.</strong></div>
          <div className="round-stamp">STYLE<br/>WITH<br/>GRACE <span>✳</span></div>
        </div>
      </section>

      <section className="intro-strip"><span>01 / THE PHILOSOPHY</span><p>Style is more than what we wear. It is how we <em>show up</em> in the world.</p><span>MADE TO INSPIRE</span></section>

      <section className="about section" id="about">
        <div className="section-label">A NOTE ABOUT ME <span>— 02</span></div>
        <div className="about-grid"><div><h2>Thoughtful by nature.<br/><em>Inspired by style.</em></h2></div><div className="about-copy"><p>Hello, I’m <strong>Renu Mohod</strong>, an Assistant Professor with an appreciation for creativity, culture and personal expression. This portfolio brings together my interest in women’s fashion and the beauty of clothing that feels both comfortable and confident.</p><p>From everyday essentials to graceful traditional looks, the showcase celebrates versatile styles for different moments and moods.</p><div className="signature">Renu Mohod</div></div></div>
      </section>

      <section className="collection section" id="collection">
        <div className="section-label">THE STYLE SHOWCASE <span>— 03</span></div>
        <div className="collection-heading"><h2>Pieces to love.<br/><em>Styles to live in.</em></h2><p>A glimpse of women’s wear styles and categories. Add your own designs, product photos and details to make this collection yours.</p></div>
        <div className="cards">{pieces.map((piece, index) => <article className="piece" key={piece.name}><div className="piece-image"><img src={piece.image} alt={piece.name} /><span>{piece.tag}</span><b>0{index + 1}</b></div><div className="piece-info"><div><h3>{piece.name}</h3><p>{piece.type}</p></div><span className="arrow">↗</span></div></article>)}</div>
        <p className="disclaimer">Showcase imagery is illustrative. Replace these sample photos and categories with your own garments and collection details.</p>
      </section>

      <section className="quote-band"><span>THE RENU MOHOD EDIT</span><p>“Wear what makes you feel <em>like yourself.</em>”</p><span>CONFIDENCE IS ALWAYS IN STYLE</span></section>

      <section className="contact section" id="contact">
        <div className="section-label">SAY HELLO <span>— 04</span></div>
        <div className="contact-grid"><div><h2>Let’s start a<br/><em>conversation.</em></h2><p>For enquiries, collaborations or a conversation about the collection, feel free to get in touch.</p></div><div className="contact-details"><a href="mailto:renu.mohod@ghrua.edu.in"><span>EMAIL</span>renu.mohod@ghrua.edu.in <b>↗</b></a><a href="tel:+918830361952"><span>PHONE</span>+91 88303 61952 <b>↗</b></a><div className="profile-detail"><span>NAME & DESIGNATION</span>Renu Mohod · Assistant Professor</div></div></div>
      </section>
      <footer><a className="brand" href="#home">RENU <span>MOHOD</span><small>STYLE • PERSONAL PORTFOLIO</small></a><p>© {new Date().getFullYear()} Renu Mohod. All rights reserved.</p><a href="#home">BACK TO TOP ↑</a></footer>
    </main>
  );
}
