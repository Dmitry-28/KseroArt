import './services.css';
import { useState } from 'react';
import Calculator from './Calculator';

const Services = () => {

    const [isOpen, setIsOpen] = useState([
        {id: 'sec_0', open: false}, 
        {id: 'sec_1', open: false}, 
        {id: 'sec_2', open: false}, 
        {id: 'sec_3', open: false}, 
        {id: 'sec_4', open: false}, 
        {id: 'sec_5', open: false}, 
        {id: 'sec_6', open: false}
    ]);

    function clickOnAkordeon(id) {
        setIsOpen(prev => prev.map(el => el.id === `sec_${id}` ? {...el, open: !el.open} : el))
    }

    return (
        <div className='services-container'>
            <h1>Cennik</h1>
            <div>
                <section className={`akordeon ${isOpen[0].open ? 'is-active' : ''}`} onClick={() => clickOnAkordeon(0)}>
                    <h2>Druk i ksero</h2>
                    { isOpen[0].open && (
                        <div>
                            <div>
                                <h3>Czarno-białe</h3>
                                <p>Od 0.20 zł za stronę</p>
                            </div>
                            <div>
                                <h3>Kolor</h3>
                                <p>Od 0.60 zł za stronę</p>
                            </div>
                        </div>
                    )}
                </section>
                <section className={`akordeon ${isOpen[1].open ? 'is-active' : ''}`} onClick={() => clickOnAkordeon(1)}>
                    <h2>Skanowanie</h2>
                    {isOpen[1].open && (
                        <p>Od 0.50 zł za stronę</p>
                    )}
                </section>
                <section className={`akordeon ${isOpen[2].open ? 'is-active' : ''}`} onClick={() => clickOnAkordeon(2)}>
                    <h2>Bindowanie</h2>
                    {isOpen[2].open && (
                        <div>
                            <div>
                                <h3>Grzbiet plastikowy (A5 i A4)</h3>
                                <p>Od 4.00 zł</p>
                            </div>
                            <div>
                                <h3>Drutowe 3:1 (A5 i A4)</h3>
                                <p>Od 5.50 zł</p>
                            </div>
                            <div>
                                <h3>Na spiralę 4:1 (A5 i A4)</h3>
                                <p>Od 5.50 zł</p>
                            </div>
                            <div>
                                <h3>Termobindowanie</h3>
                                <p>Od 10.00 zł</p>
                            </div>
                        </div>
                    )}
                </section>
                <section className={`akordeon ${isOpen[3].open ? 'is-active' : ''}`} onClick={() => clickOnAkordeon(3)}>
                    <h2>Oprawa prac i dokumentacji</h2>
                    {isOpen[3].open && (
                        <p>Od 15.00 zł</p>  
                    )}
                </section>
                <section className={`akordeon ${isOpen[4].open ? 'is-active' : ''}`} onClick={() => clickOnAkordeon(4)}>
                    <h2>Laminowanie</h2>
                    {isOpen[4].open && (
                        <p>Od 2.00 zł</p>  
                    )}
                </section>
                <section className={`akordeon ${isOpen[5].open ? 'is-active' : ''}`} onClick={() => clickOnAkordeon(5)}>
                    <h2>Inne usługi</h2>
                    {isOpen[5].open && (
                        <div>
                            <div>
                                <h3>Korekta oprawy (prace bindowane u nas) </h3>
                                <p>8.00 zł</p>
                            </div>
                            <div>
                                <h3>Korekta oprawy (prace bindowane w innym punkcie)</h3>
                                <p>15.00 zł</p>
                            </div>
                        </div>
                    )}
                </section>
                <section className={`akordeon ${isOpen[6].open ? 'is-active' : ''}`} onClick={() => clickOnAkordeon(6)}>
                    <h2>Pozostałe usługi</h2>
                    {isOpen[6].open && (
                        <div>
                            <p id='info-about-cost'><b>*Cena ustalana indywidualnie</b></p>
                            <p>Wizytówki</p>
                            <p>Zaproszenia</p>
                            <p>Ulotki</p>
                            <p>Artykuły biurowe</p>
                        </div>  
                    )}
                </section>
            </div>

            <Calculator/>
        </div>
    )
};

export default Services;