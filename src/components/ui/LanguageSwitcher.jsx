import { FaGlobe } from 'react-icons/fa';
import { dilKullan } from '../../context/DilContext';
import styles from './LanguageSwitcher.module.css';

export default function LanguageSwitcher() {
    const { dil, diliDegistir } = dilKullan();

    return (
        <button
            onClick={diliDegistir}
            className={styles.langBtn}
            aria-label="Dili Değiştir"
        >
            <FaGlobe style={{ marginRight: '5px' }} />
            {dil === 'tr' ? 'EN' : 'TR'}
        </button>
    );
}