import { useState } from "react";

    function App () {
        const [patente, setPatente] = 
        useState ("");
        const [resultado, setResultado] =
        useState (null);

        const autos = [
            { patente: "ABC123", estado: "reparacion" },
            { patente: "XYZ789", estado: "listo"}
        ];

        const buscar = () => {
            const auto = autos.find (
                (a) => a.patente.toLowerCase() === patente.toLowerCase()
            );
            setResultado (auto || "no-encontrado");
        }

        return (
            <div style={{ 
                display: "Flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "start",
                height: "100vh",
                fontFamily: "Arial",
            }} >   
            <h1 style={{marginTop:"10vw", marginBottom:"15vw", fontSize: "4vw"}}>Estado de tu vehiculo</h1>

            <p style={{fontSize: "2vw"}}>Ingresa tu patente para ver el estado</p>


            <div>
                <input
                    value={patente}
                    onChange={(e) =>
                        setPatente(e.target.value)
                    }
                    placeholder="Ingresa tu patente"
                    style={{fontSize: "2vw", padding: "2vw", marginRight:"1vw", marginTop:"1vw", height: "2vw", width: "18vw", borderRadius: "10%", textAlign: "center"}}
                />
                <button onClick={buscar} style={{height: "4vw", width: "15vw", fontSize: "2vw"}}
                >Consultar</button>
            </div>
            
            <div style= {{ marginTop: "2vw" }}>
                {resultado && resultado !== "no-encontrado" && (
                    <p>
                        Estado: {""}
                        {resultado.estado === "reparacion"
                        ? "En reparacion" 
                        : "Listo para retirar"}
                    </p>
                )}

                {resultado === "no-encontrado" && (
                    <p>No se encontro la patente</p>
                )}
            </div>
        </div>
    );
}

export default App;