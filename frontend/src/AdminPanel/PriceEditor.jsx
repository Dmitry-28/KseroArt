const PriceEditor = ({ data, onChange, path = [] }) => {

    function updateValue(value) {
        onChange(path, value);
    }

    const names = {
        scan: "Skanowanie",
        print: "Druk",
        binding: "Bindowanie",
        lamination: "Laminowanie",
        other: "Usługa",

        wire: "Grzbiet drutowy",
        spiral: "Grzbiet spiralny",
        thermo: "Termobindowanie",
        plastic: "Grzbiet plastikowy",
        hardcover: "Twarda oprawa",
        softcover: "Miękka oprawa",

        regular: "Zwykły",
        student: "Studencki",

        bw: "Czarno-biały",
        color: "Kolorowy",

        low: "Niskie pokrycie",
        medium: "Średnie pokrycie",
        high: "Wysokie pokrycie",

        max: "Do (stron)",
        price: "Cena (zł)",

        open_own: "Oprawione u nas",
        open_other: "Oprawione w innym punkcie",
    }

    if (typeof data === "number") {
        return (
            <input
                type="number"
                value={data}
                step="0.01"
                onChange={(e) => updateValue(Number(e.target.value))}
            />
        );
    }

    if (typeof data === "string") {
        return (
            <input
                value={data}
                onChange={(e) => updateValue(e.target.value)}
            />
        );
    }

    if (Array.isArray(data)) {
        return (
            <div>
                {data.map((item, index) => (
                    <PriceEditor
                        key={index}
                        data={item}
                        path={[...path, index]}
                        onChange={onChange}
                    />
                ))}
            </div>
        );
    }

    if (typeof data === "object" && data !== null) {
        return (
            <div>
                {Object.entries(data).map(([key, value]) => (
                    <div key={key} data-key={key}>
                        <p>{names[key] || key}</p>

                        <PriceEditor
                            data={value}
                            path={[...path, key]}
                            onChange={onChange}
                        />
                    </div>
                ))}
            </div>
        );
    }

    if (data === null) {
        return (
            <input
                type="text"
                placeholder="Bez limitu"
                value=""
                disabled
                onChange={(e) => {

                    const value =
                        e.target.value === ""
                            ? null
                            : Number(e.target.value);

                    updateValue(value);
                }}
            />
        );
    }

    return null;
};

export default PriceEditor;