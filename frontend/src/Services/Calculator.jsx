import './services.css';
import React, { useState, useEffect } from 'react';

const Calculator = () => {

const PRICE_LIST = {
    print: {
        bw: {
        regular: {
            A5: () => 0.25,
            A4: (qty) => (qty <= 5 ? 0.50 : 0.25),
            A3: (qty) => (qty <= 10 ? 1.00 : 0.60)
        },
        student: {
            A5: () => 0.15,
            A4: () => 0.20,
            A3: () => 0.40
        }
        },
        color: {
        regular: {
            A5: { low: 0.60, medium: 0.80, high: 1.00 },
            A4: { low: 0.90, medium: 1.70, high: 2.50 },
            A3: { low: 2.00, medium: 4.00, high: 6.00 }
        }
        }
    },
  
  scan: { A5: 0.50, A4: 0.50, A3: 1.00 },

  lamination: { A6: 2.00, A5: 2.50, A4: 3.50, A3: 7.00 },

  binding: {
    plastic: [
      { max: 15, price: 4.00 }, { max: 25, price: 4.50 }, { max: 50, price: 5.00 },
      { max: 100, price: 5.50 }, { max: 200, price: 8.00 }, { max: 250, price: 9.50 },
      { max: 400, price: 15.00 }
    ],
    wire: [
      { max: 15, price: 5.50 }, { max: 40, price: 6.50 }, { max: 55, price: 7.50 },
      { max: 65, price: 8.50 }, { max: 80, price: 9.50 }, { max: 100, price: 10.50 },
      { max: 120, price: 12.00 }
    ],
    spiral: [
      { max: 30, price: 5.50 }, { max: 50, price: 6.50 }, { max: 70, price: 7.50 },
      { max: 90, price: 8.50 }, { max: 110, price: 9.50 }, { max: 130, price: 10.00 },
      { max: 160, price: 12.00 }, { max: 200, price: 13.00 }, { max: 240, price: 14.00 },
      { max: 280, price: 16.00 }
    ],
    thermo: [
      { max: 50, price: 10.00 }, { max: 100, price: 12.00 }, { max: Infinity, price: 15.00 }
    ],
    hardcover: [
      { max: 100, price: 15.00 }, { max: 120, price: 22.00 }, { max: 145, price: 30.00 },
      { max: 300, price: 35.00 }
    ],
    softcover: () => 15.00
  },

    other: {
        open_own: 8.00,
        open_other: 15.00
    }
};



  useEffect(() => {
    (async () => {
        const res = await fetch('/api/prices');
        const data = await res.json();
        const formatted = {};
        
        data.forEach(item => {
          formatted[item.name] = item.data;
        });
        
        setPrices(formatted);
      })();
    }, []);


  const [serviceType, setServiceType] = useState('print');

  const [prices, setPrices] = useState(null);

  const [options, setOptions] = useState({
    format: 'A4',
    quantity: 1,
    isColor: 'bw',
    isStudent: false,
    isDoubleSided: false,
    inkFilling: 'low', 
    bindingType: 'none',
    otherService: 'none'
  });

  const handleOptionChange = (key, value) => {
    setOptions(prev => ({ ...prev, [key]: value }));
  };

  const calculateTotal = () => {

    if (!prices) return "0.00";

    const { format, quantity, isColor, isStudent, isDoubleSided, inkFilling, bindingType, otherService } = options;
    const qty = parseInt(quantity) || 0;
    if (qty <= 0 && serviceType !== 'other') return 0;

    let totalPrice = 0;

    if (serviceType === 'print') {
      if (isColor === 'bw') {
        const userType = isStudent ? 'student' : 'regular';

        const tiers = prices.print.bw[userType][format];
        const match = tiers.find(tier => tier.max === null || qty <= tier.max);
        const pricePerPage = match ? match.price : 0;

        totalPrice = qty * pricePerPage;

        if (isDoubleSided) {
          totalPrice *= isStudent ? 0.75 : 0.8;
        }

        if (inkFilling === 'high') {
          totalPrice *= 2;
        }

      } else {
          const pricePerPage = prices.print.color.regular[format][inkFilling];
          totalPrice = qty * pricePerPage;

          if (isDoubleSided) {
            totalPrice *= 2;
          }
        }
      }

    if (serviceType === 'scan') {
      totalPrice = qty * prices.scan[format];
    }

    if (serviceType === 'lamination') {
      totalPrice = qty * prices.lamination[format];
    }

    if (bindingType !== 'none') {
      let bindingPrice = 0;
      if (bindingType === 'softcover') {
        bindingPrice = prices.binding.softcover;
      } else {
        const tiers = prices.binding[bindingType];
        const match = tiers.find(tier => qty <= tier.max);
        bindingPrice = match ? match.price : 0;
      }

      if (format === 'A3' && (bindingType === 'wire' || bindingType === 'spiral')) {
        bindingPrice *= 1.5;
      }
      totalPrice += bindingPrice;
    }

    if (serviceType === 'other' && otherService !== 'none') {
      totalPrice = prices.other[otherService];
    }

    return totalPrice.toFixed(2);
  };





  return (
    <div className='calculator-container'>
      <h2>Sprawdź cenę</h2>

      <section>
        <div>
          <label>Typ usługi: </label>
          <select value={serviceType} onChange={(e) => setServiceType(e.target.value)}>
            <option value="print">Druk / Ksero</option>
            <option value="scan">Skanowanie</option>
            <option value="lamination">Laminowanie</option>
            <option value="other">Inne usługi (Otwieranie prac)</option>
          </select>
        </div>

        {serviceType !== 'other' && (
          <>
            <div>
              <label>Format: </label>
              <select value={options.format} onChange={(e) => handleOptionChange('format', e.target.value)}>
                {serviceType === 'lamination' && <option value="A6">A6</option>}
                <option value="A5">A5</option>
                <option value="A4">A4</option>
                <option value="A3">A3</option>
              </select>
            </div>

            <div>
              <label>Ilość stron: </label>
              <input 
                type="number" 
                min="1" 
                value={options.quantity} 
                onChange={(e) => handleOptionChange('quantity', e.target.value)} 
              />
            </div>
          </>
        )}

        {serviceType === 'print' && (
          <>
            <div>
              <label>Kolor: </label>
              <select value={options.isColor} onChange={(e) => handleOptionChange('isColor', e.target.value)}>
                <option value="bw">Czarno-biały</option>
                <option value="color">Kolor</option>
              </select>
            </div>

            <div>
              <label>Typ stron: </label>
              <select value={options.isDoubleSided ? 'double' : 'single'} onChange={(e) => handleOptionChange('isDoubleSided', e.target.value === 'double')}>
                <option value="single">Jednostronnie</option>
                <option value="double">Dwustronnie</option>
              </select>
            </div>

            {options.isColor === 'bw' && (
              <div>
                <label>
                  <input 
                    type="checkbox" 
                    checked={options.isStudent} 
                    onChange={(e) => handleOptionChange('isStudent', e.target.checked)} 
                  /> Status studenta (Zniżka)
                </label>
              </div>
            )}

            <div>
              <label>Wypełnienie strony: </label>
              <select value={options.inkFilling} onChange={(e) => handleOptionChange('inkFilling', e.target.value)}>
                <option value="low">Standardowe (do 50%)</option>
                <option value="medium">Średnie (dla koloru od/do)</option>
                <option value="high">Powyżej 50%</option>
              </select>
            </div>

            {options.format !== 'A3' && (
              <div>
                <label>Dodaj oprawę/bindowanie: </label>
                <select value={options.bindingType} onChange={(e) => handleOptionChange('bindingType', e.target.value)}>
                  <option value="none">Brak oprawy</option>
                  <option value="plastic">Grzbiet plastikowy (A5/A4)</option>
                  <option value="wire">Bindowanie drutowe 3:1</option>
                  <option value="spiral">Bindowanie na spiralę 4:1</option>
                  <option value="thermo">Termobindowanie</option>
                  <option value="hardcover">Oprawa twarda</option>
                  <option value="softcover">Oprawa miękka</option>
                </select>
              </div>
            )}
          </>
        )}

        {serviceType === 'other' && (
          <div>
            <label>Usługa: </label>
            <select value={options.otherService} onChange={(e) => handleOptionChange('otherService', e.target.value)}>
              <option value="none">-- Wybierz --</option>
              <option value="open_own">Korekta oprawy (prace bindowane u nas)</option>
              <option value="open_other">Korekta oprawy (prace bindowane w innym punkcie)</option>
            </select>
          </div>
        )}

        <div>
          <h3>Szacowany koszt: <span>{calculateTotal()} zł</span></h3>
        </div>
      </section>
    </div>
  );
}

export default Calculator;



