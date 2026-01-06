import React, { useState } from 'react';
import styles from './ContactForm.module.css';
import { dilKullan } from '../../context/DilContext';

export default function ContactForm() {
    const { cevir } = dilKullan();
    const [gonderildi, setGonderildi] = useState(false);

    const formuGonder = (e) => {
        e.preventDefault();
        setGonderildi(true);

        setTimeout(() => {
            setGonderildi(false);
            e.target.reset();
        }, 3000);
    };

    return (
        <div className={styles.formKutusu}>
            <form onSubmit={formuGonder}>
                <div className={styles.formGrup}>
                    <label className={styles.etiket}>{cevir('contact.name')}</label>
                    <input type="text" required className={styles.input} />
                </div>

                <div className={styles.formGrup}>
                    <label className={styles.etiket}>{cevir('contact.email')}</label>
                    <input type="email" required className={styles.input} />
                </div>

                <div className={styles.formGrup}>
                    <label className={styles.etiket}>{cevir('contact.subject')}</label>
                    <input type="text" required className={styles.input} />
                </div>

                <div className={styles.formGrup}>
                    <label className={styles.etiket}>{cevir('contact.message')}</label>
                    <textarea required className={styles.textarea}></textarea>
                </div>

                <button type="submit" className={styles.buton}>
                    {cevir('contact.send')}
                </button>

                {gonderildi && (
                    <div className={styles.basariMesaji}>
                        {cevir('contact.success')}
                    </div>
                )}
            </form>
        </div>
    );
}