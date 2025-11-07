import React, { useState } from "react";

function Miasta() {
    const miasta = [
        { id: "1", name: "Tokio", country: "Japonia", population: 13960000 },
        { id: "2", name: "Paryż", country: "Francja", population: 2141000 },
        { id: "3", name: "Londyn", country: "Wielka Brytania", population: 8980000 },
        { id: "4", name: "Warszawa", country: "Polska", population: 1795000 },
        { id: "5", name: "Kair", country: "Egipt", population: 9845000 },
    ];

    const [searchItem, setSearchItem] = useState("")
    const [idMiasta, setIdMiasta] = useState(0)

    const handleInputChange = (e) => {
        setSearchItem(e.target.value);
    };

    const filteredMiasta = miasta.filter((miasto) =>
        miasto.name.toLowerCase().includes(searchItem.trim().toLowerCase())
    );

    return (
        <div className="App">
            {idMiasta === 0 && <div>
                <h1>Stolice Świata (Web)</h1>
                <div className="wyszukiwanie">
                    <input
                        className="searching"
                        type="text"
                        value={searchItem}
                        onChange={handleInputChange}
                        placeholder="Filtruj miasta po nazwie..."
                    />
                </div>
            </div>
            }

            <div className="miasta">
                <ul>
                    {filteredMiasta.map((miasto) => (
                        <>
                            {idMiasta === 0 &&
                                <li className="miasto" key={miasto.id}>
                                    <button onClick={() => setIdMiasta(miasto.id)}>{miasto.name}</button><br/>
                                    <div className="info">
                                        {miasto.country}, Populacja:{" "}
                                        {miasto.population.toLocaleString()}
                                    </div>
                                </li>
                            }
                            {
                                idMiasta === miasto.id &&
                                <div className="wybrany">
                                    <button className="powrot" onClick={() => setIdMiasta(0)}>Powrót do listy</button>
                                    <h2>Wybrano: {miasto.name}</h2>
                                    <p>Populacja: {miasto.population}</p>
                                </div>
                            }
                        </>
                    ))}
                </ul>
            </div>
            <p className="ipsum">What is Lorem Ipsum?
                Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.</p>
        </div>
    );
}

export default Miasta;
