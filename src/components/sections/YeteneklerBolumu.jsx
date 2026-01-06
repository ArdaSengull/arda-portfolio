import React from 'react';
import styles from './Yetenekler.module.css';
import yetenekVerisi from '../../data/yetenekler.json';
import { dilKullan } from '../../context/DilContext';
import SkillBar from '../ui/SkillBar';

export default function YeteneklerBolumu() {
    const { cevir } = dilKullan();

    const veriler = Array.isArray(yetenekVerisi) ? yetenekVerisi : (yetenekVerisi.skills || []);

    return (
        <section className={styles.section}>
            <h2 className={styles.baslik}>{cevir('skills.title') || 'Yetenekler'}</h2>

            <div className={styles.grid}>
                {veriler.map((kategoriItem, index) => (
                    <div key={index} className={styles.kategoriKart}>
                        {/* JSON'daki "kategori" anahtarını başlık yapıyoruz */}
                        <h3 className={styles.kategoriBaslik}>
                            {/* Eğer kategori tam olarak "Araçlar & Diğer" ise JSON'daki 'tools' çevirisini getir */}
                            {kategoriItem.kategori === "Araçlar & Diğer"
                                ? cevir('skills.tools')
                                : kategoriItem.kategori
                            }
                        </h3>

                        <div className={styles.liste}>

                            {kategoriItem.teknolojiler.map((tekno, i) => (
                                <SkillBar
                                    key={i}

                                    name={tekno.isim}

                                    level={tekno.seviye}
                                />
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}