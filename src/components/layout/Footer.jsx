import styles from './Footer.module.css';
import profilVerisi from '../../data/profile.json';


import SocialLinks from '../ui/SocialLinks';

export default function Footer() {
    const yil = new Date().getFullYear();

    return (
        <footer className={styles.footer}>
            <p className={styles.text}>
                © {yil} {profilVerisi.name}. Tüm hakları saklıdır.
            </p>


            <div className={styles.social}>
                <SocialLinks />
            </div>
        </footer>
    );
}