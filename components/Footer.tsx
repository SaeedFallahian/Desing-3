import style from './Footer.module.css'
export default function Footer() {
  return (
    <div className={style.all}>
      <div className={style.footer}>
        <div className={style.footerCard}>
          <div>
            <h1>Curious how your branding can</h1>
            <h1>elevate your business?</h1>
          </div>
          <div>
            <p>Lets talk! book a free Lorem, ipsum dolor.</p>
            <p>Lorem ipsum dolor sit amet.</p>
          </div>
          <button>Book a coll</button>
        </div>
        <div className={style.underFooter}>
          <img src="/logo.png" alt="logo" />
          <div className={style.links}>
            <h3>Home</h3>
            <h3>Home</h3>
            <h3>Home</h3>
            <h3>Home</h3>
            <h3>Home</h3>
          </div>
          <div className={style.icons}>
            <img className={style.left} src="/top.png" alt="top" />
            <img className={style.middle} src="insta.png" alt="insta" />
            <img className={style.right} src="in.png" alt="inبب" />
          </div>
        </div>
        <div className={style.copy}>
          <h3>2025 Pixel Plus. All rights reserved.</h3>
          <h3>Serving Clients WordWide</h3>
        </div>
      </div>
    </div>
  )
}
