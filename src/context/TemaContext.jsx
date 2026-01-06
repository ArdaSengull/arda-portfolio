import { createContext, useState, useEffect, useContext } from 'react';

const TemaContext = createContext();

export const TemaSaglayici = ({ children }) => {
    // 1. LocalStorage'dan 'tema' bilgisini oku, yoksa 'acik' (light) olsun
    const [tema, setTema] = useState(() => {
        return localStorage.getItem('tema') || 'acik';
    });

    // 2. Tema değişince HTML'e uygula ve kaydet
    useEffect(() => {
        // HTML etiketine 'data-theme' özelliği ekliyoruz
        // Eğer tema 'koyu' ise CSS bunu algılayacak
        const htmlTemaDegeri = tema === 'koyu' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', htmlTemaDegeri);

        localStorage.setItem('tema', tema);
    }, [tema]);

    const temayiDegistir = () => {
        setTema((oncekiTema) => (oncekiTema === 'acik' ? 'koyu' : 'acik'));
    };

    return (
        <TemaContext.Provider value={{ tema, temayiDegistir }}>
            {children}
        </TemaContext.Provider>
    );
};

export const temaKullan = () => useContext(TemaContext);