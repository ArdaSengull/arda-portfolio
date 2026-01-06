import styles from './Iletisim.module.css';
import { dilKullan } from '../../context/DilContext';
import SocialLinks from '../ui/SocialLinks';
import ContactForm from '../ui/ContactForm';

export default function IletisimBolumu() {
    const { cevir } = dilKullan();

    return (
        <section className={styles.section}>
            <h1 className={styles.baslik}>{cevir('contact.title')}</h1>


            <ContactForm />


        </section>
    );
}