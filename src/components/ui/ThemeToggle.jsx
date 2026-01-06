import { FaSun, FaMoon } from 'react-icons/fa';
import { temaKullan } from '../../context/TemaContext';
import styles from './ThemeToggle.module.css';

export default function ThemeToggle() {
    const { tema, temayiDegistir } = temaKullan();

    return (
        <button
            onClick={temayiDegistir}
            className={styles.toggleBtn}
            aria-label="Temayı Değiştir"
        >
            {tema === 'acik' ? <FaMoon /> : <FaSun />}
        </button>
    );
}