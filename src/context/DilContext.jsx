import { createContext, useState, useEffect, useContext } from 'react';
import trVerisi from '../data/locales/tr.json';
import enVerisi from '../data/locales/en.json';

const DilContext = createContext();

const diller = {
    tr: trVerisi,
    en: enVerisi
};

export const DilSaglayici = ({ children }) => {
    // 1. LocalStorage'dan dili oku, yoksa 'tr' olsun
    const [dil, setDil] = useState(() => {
        return localStorage.getItem('dil') || 'tr';
    });

    // 2. Dil değişince kaydet
    useEffect(() => {
        localStorage.setItem('dil', dil);
    }, [dil]);

    const diliDegistir = () => {
        setDil((onceki) => (onceki === 'tr' ? 'en' : 'tr'));
    };


    // Kullanım: cevir('nav.home') -> "Ana Sayfa"
    const cevir = (anahtar) => {
        const parcalar = anahtar.split('.');
        let deger = diller[dil];

        parcalar.forEach((parca) => {
            if (deger) deger = deger[parca];
        });

        return deger || anahtar; // Bulamazsa anahtarın kendisini döndür
    };

    return (
        <DilContext.Provider value={{ dil, diliDegistir, cevir }}>
            {children}
        </DilContext.Provider>
    );
};

export const dilKullan = () => useContext(DilContext);