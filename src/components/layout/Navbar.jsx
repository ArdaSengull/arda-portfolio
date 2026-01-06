import { useState } from 'react'; // useState eklendi
import { NavLink, Link } from 'react-router-dom';
import styles from './Navbar.module.css';
import { dilKullan } from '../../context/DilContext';
import ThemeToggle from '../ui/ThemeToggle';
import LanguageSwitcher from '../ui/LanguageSwitcher';

import { FaBars, FaTimes } from 'react-icons/fa';

export default function Navbar() {
    const { cevir } = dilKullan();

    const [menuAcik, setMenuAcik] = useState(false);

    const menuyuAcKapat = () => {
        setMenuAcik(!menuAcik);
    };


    const linkeTiklandi = () => {
        setMenuAcik(false);
    };

    return (
        <nav className={styles.navbar}>
            <div className={styles.logo}>
                <Link to="/" onClick={linkeTiklandi}>Arda ŞENGÜL</Link>
            </div>

            {/* Hamburger Butonu (Sadece mobilde görünür) */}
            <div className={styles.hamburger} onClick={menuyuAcKapat}>
                {menuAcik ? <FaTimes /> : <FaBars />}
            </div>

            {/* Menü Linkleri */}
            {/* Eğer menuAcik true ise 'aktif' class'ını ekliyoruz */}
            <div className={`${styles.menu} ${menuAcik ? styles.aktif : ''}`}>
                <NavLink
                    to="/"
                    className={({ isActive }) => isActive ? styles.aktifLink : styles.link}
                    onClick={linkeTiklandi}
                >
                    {cevir('nav.home')}
                </NavLink>
                <NavLink
                    to="/hakkimda"
                    className={({ isActive }) => isActive ? styles.aktifLink : styles.link}
                    onClick={linkeTiklandi}
                >
                    {cevir('nav.about')}
                </NavLink>
                <NavLink
                    to="/yetenekler"
                    className={({ isActive }) => isActive ? styles.aktifLink : styles.link}
                    onClick={linkeTiklandi}
                >
                    {cevir('nav.skills')}
                </NavLink>
                <NavLink
                    to="/projeler"
                    className={({ isActive }) => isActive ? styles.aktifLink : styles.link}
                    onClick={linkeTiklandi}
                >
                    {cevir('nav.projects')}
                </NavLink>
                <NavLink
                    to="/iletisim"
                    className={({ isActive }) => isActive ? styles.aktifLink : styles.link}
                    onClick={linkeTiklandi}
                >
                    {cevir('nav.contact')}
                </NavLink>


                <div className={styles.mobilAction}>
                    <LanguageSwitcher />
                    <ThemeToggle />
                </div>
            </div>


            <div className={styles.desktopAction}>
                <LanguageSwitcher />
                <ThemeToggle />
            </div>
        </nav>
    );
}