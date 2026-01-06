import React from 'react';
import styles from './ProjectCard.module.css';
import { dilKullan } from '../../context/DilContext';
import ardaWearResim from '../../assets/arda-wear.png';

const ProjectCard = ({ proje, resimSrc, tiklamaFonksiyonu }) => {
    const { cevir } = dilKullan();

    return (
        <div className={styles.kart} onClick={() => tiklamaFonksiyonu(proje)}>
            <img
                src={resimSrc || ardaWearResim}
                className={styles.resim}
                alt={cevir(`projects.items.${proje.key}.baslik`)}
            />
            <div className={styles.icerik}>
                <h2 className={styles.projeBaslik}>{cevir(`projects.items.${proje.key}.baslik`)}</h2>
                <p className={styles.aciklama}>{cevir(`projects.items.${proje.key}.aciklama`)}</p>
                <div className={styles.etiketler}>
                    {proje.teknolojiler && proje.teknolojiler.map((tech, i) => (
                        <span key={i} className={styles.etiket}>{tech}</span>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ProjectCard;