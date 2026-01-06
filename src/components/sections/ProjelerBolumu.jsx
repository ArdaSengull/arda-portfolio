import React, { useState } from 'react';
import styles from './Projeler.module.css';
import projeVerisi from '../../data/projeler.json';
import { dilKullan } from '../../context/DilContext';
import ProjectCard from '../ui/ProjectCard';
import Modal from '../ui/Modal';

export default function ProjelerBolumu() {
    const { cevir } = dilKullan();
    const [filtre, setFiltre] = useState('Hepsi');
    const [seciliProje, setSeciliProje] = useState(null);


    // JSON'dan gelen ismi alıp assets klasöründeki gerçek dosya yoluna çeviriyoruz ve eşleşen resmi o kartın içine yansıtıyoruz.
    const resimGetir = (resimAdi) => {
        return new URL(`../../assets/${resimAdi}`, import.meta.url).href;
    };

    const gorunurProjeler = filtre === 'Hepsi'
        ? projeVerisi
        : projeVerisi.filter(p => p.kategori === filtre);

    return (
        <section className={styles.section}>
            <h1 className={styles.baslik}>{cevir('projects.title')}</h1>

            <div className={styles.filtreKapsayici}>
                {['Hepsi', 'Java', 'React'].map(kat => (
                    <button
                        key={kat}
                        onClick={() => setFiltre(kat)}
                        className={filtre === kat ? styles.aktifButon : styles.buton}
                    >
                        {kat === 'Hepsi' ? cevir('projects.all') : kat}
                    </button>
                ))}
            </div>

            <div className={styles.grid}>
                {gorunurProjeler.map((proje) => (
                    <ProjectCard
                        key={proje.id}
                        proje={proje}
                        resimSrc={resimGetir(proje.resim)}
                        tiklamaFonksiyonu={setSeciliProje}
                    />
                ))}
            </div>

            {seciliProje && (
                <Modal
                    proje={seciliProje}
                    resimSrc={resimGetir(seciliProje.resim)}
                    kapatFonksiyonu={() => setSeciliProje(null)}
                />
            )}
        </section>
    );
}