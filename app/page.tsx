import Upside from "@/components/Upside";
import style from './page.module.css'
import Downside from "@/components/Downside";
import Footer from "@/components/Footer";
export default function Home (){



  return(
    <div className={style.all}>
      <h1 className={style.provide}  >Services we provide</h1>
    < Upside/>
    <Downside/>
    <Footer/>
    </div>
  )
}