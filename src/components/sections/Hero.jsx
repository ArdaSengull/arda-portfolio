import styles from './Hero.module.css';
import profilVerisi from '../../data/profile.json';
import { dilKullan } from '../../context/DilContext';
// Sadece FaDownload kaldı, diğer ikonları sildik çünkü artık SocialLinks içinde varlar.
import { FaDownload } from 'react-icons/fa';

import varsayilanResim from '../../assets/profil.jpg';

// CV Dosyası Importu (Aynen koruyoruz)
import cvDosyasi from '../../assets/cv.pdf';

// YENİ: Sosyal Medya Bileşenini Çağırıyoruz
import SocialLinks from '../ui/SocialLinks';

export default function Hero() {
    const { cevir } = dilKullan();

    return (
        <section className={styles.hero}>

            <div className={styles.resimCercevesi}>
                <img
                    src={varsayilanResim}
                    alt={profilVerisi.name}
                    className={styles.profilResmi}
                    onError={(e) => { e.target.src = "https://via.placeholder.com/150"; }}
                />
            </div>


            <h1 className={styles.baslik}>{cevir('hero.name')}</h1>
            <h2 className={styles.unvan}>{cevir('hero.title')}</h2>


            <p className={styles.aciklama}>{cevir('hero.description')}</p>


            <div className={styles.butonGrubu}>
                <a
                    href={cvDosyasi}
                    download="Arda_Sengul_CV.pdf"
                    className={styles.cvButonu}
                >
                    <FaDownload style={{ marginRight: '8px' }} />
                    {cevir('hero.downloadCV')}
                </a>
            </div>



        </section>
    );
}