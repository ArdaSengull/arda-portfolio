import React from 'react';
import styles from './Hakkimda.module.css';
import { dilKullan } from '../../context/DilContext';

export default function HakkimdaBolumu() {
    const { cevir } = dilKullan();

    return (
        <section className={styles.section}>
            <h1 className={styles.baslik}>{cevir('nav.about')}</h1>

            <div className={styles.container}>


                <div className={styles.bioKismi}>
                    <h2 className={styles.altBaslik}>{cevir('about.bioTitle')}</h2>
                    <p style={{ lineHeight: '1.6', fontSize: '1.1rem' }}>
                        {cevir('about.bioText')}
                    </p>
                </div>


                <div>
                    <h2 className={styles.altBaslik}>{cevir('about.eduTitle')}</h2>
                    <div className={styles.kart}>
                        <div className={styles.okulAdi}>{cevir('about.schoolName')}</div>
                        <div className={styles.bolum}>{cevir('about.department')}</div>
                        <div className={styles.tarih}>2022 - {cevir('about.present')}</div>
                        <p>{cevir('about.eduDesc')}</p>
                    </div>
                </div>


                <div>
                    <h2 className={styles.altBaslik}>{cevir('about.expTitle')}</h2>
                    <div className={styles.kart}>
                        <div className={styles.sirketAdi}>Fmbl & Java Projects</div>
                        <div className={styles.pozisyon}>{cevir('about.intern')}</div>
                        <div className={styles.tarih}>2024 {cevir('about.summer')}</div>
                        <p>{cevir('about.expDesc')}</p>
                    </div>
                </div>


                <div>
                    <h2 className={styles.altBaslik}>{cevir('about.interestTitle')}</h2>
                    <ul className={styles.ilgiListesi}>
                        {/* Opsiyonel zincirleme (?.) ile dizi kontrolü yapıyoruz */}
                        {Array.isArray(cevir('about.interests')) && cevir('about.interests').map((hobi, index) => (
                            <li key={index} className={styles.ilgiKarti}>
                                {hobi}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}