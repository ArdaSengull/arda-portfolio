import React from 'react';
import styles from './Modal.module.css';
import { dilKullan } from '../../context/DilContext';
import { FaGithub, FaTimes } from 'react-icons/fa';

const Modal = ({ proje, resimSrc, kapatFonksiyonu }) => {
    const { cevir } = dilKullan();

    if (!proje) return null;

    return (
        <div className={styles.modalOverlay} onClick={kapatFonksiyonu}>
            <div className={styles.modalIcerik} onClick={e => e.stopPropagation()}>
                <button className={styles.kapatBtn} onClick={kapatFonksiyonu}>
                    <FaTimes />
                </button>

                <img src={resimSrc} className={styles.modalResim} alt="" />

                <h2>{cevir(`projects.items.${proje.key}.baslik`)}</h2>
                <p>{cevir(`projects.items.${proje.key}.detay`)}</p>

                <div className={styles.modalLinkler}>
                    <a href={proje.githubLink} target="_blank" rel="noreferrer" className={styles.githubLink}>
                        <FaGithub /> {cevir('projects.view_code')}
                    </a>
                </div>
            </div>
        </div>
    );
};

export default Modal;