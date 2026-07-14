import './hero.css';
import heroImg from '../assets/heroImg.png';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';

function Hero() {

    const [content, setContent] = useState({ });

    useEffect(() => {
            (async () => {
                const res = await fetch('/api/contentData');
                const data = await res.json();
                const formatted = {};
    
                data.forEach(item => {
                    formatted[item.set_name] = item.value;
                });
    
                setContent(formatted);
            })();
        }, []);

        const phoneHref = content.phone
            ? `tel:${content.phone.replace(/[^\d+]/g, '')}`
            : '#';
  
  return (
    <div className='hero-container'>
        <img src={heroImg} alt="zaoszczędzimy twój cenny czas" />
        <section className='services'>
            <p>• Druk</p>
            <p>• Ksero</p>
            <p>• Skanowanie</p>
            <p>• Oprawa prac</p>
        </section>
        <section className='contact'>
            <p>📍 {content.address}</p>
            <p>🕒  {content.working_hours}</p>
            <p>☎️ {content.phone}</p>
        </section>
        {content.announcement && (
            <section className='announcement'>
                <p>{content.announcement}</p>
            </section>
        )}
        <section className='fast-contact'>
            <Link className='send-file-link' to="/send-file"><button>Prześlij plik</button></Link>
            <a className='tel' href={phoneHref}>Zadzwoń</a>
        </section>
    </div>
  )
}

export default Hero;
