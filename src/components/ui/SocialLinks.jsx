import React from 'react';
import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa';
import { dilKullan } from '../../context/DilContext';
import styles from './SocialLinks.module.css';

export default function SocialLinks() {
    const { cevir } = dilKullan();

    return (
        <div className={styles.container}>
            <a href={cevir('social.github')} target="_blank" rel="noreferrer" className={styles.icon}>
                <FaGithub />
            </a>
            <a href={cevir('social.linkedin')} target="_blank" rel="noreferrer" className={styles.icon}>
                <FaLinkedin />
            </a>
            <a href={cevir('social.instagram')} target="_blank" rel="noreferrer" className={styles.icon}>
                <FaInstagram />
            </a>
        </div>
    );
}