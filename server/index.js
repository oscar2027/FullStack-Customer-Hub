const express = require('express');
const app = express();
const mysql = require("mysql2");
const cors = require("cors");
app.use(cors({
 origin: 'http://localhost:3000', 
  origin:'*',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],        
  credentials: true 
}
));
app.use(express.json());
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "1234",
    port: 3306,
    database: "empleado"
});
db.connect((err) => {
  if (err) {
    console.error("Error de conexión a MySQL:", err);
    return;
  }
  console.log("Conexión exitosa a MySQL");
});


app.post("/create", (req,res)=>{
    const nombre = req.body.nombre;
    const correo = req.body.correo;
    
    db.query('INSERT INTO empleados (nombre, correo) VALUES (?,?)',[nombre,correo],
        (err,result)=>{
            if(err){
                console.log(err);
            }else{
                res.json({message: "Empleado registrado con exito"})
            }
        }
    )
})
app.get("/empleados/:id", (req, res) => {
    const id = req.params.id;

    // Buscamos solo donde el ID coincida
    db.query(
        "SELECT * FROM empleados WHERE id = ?", 
        [id], 
        (err, result) => {
            if (err) {
                console.error("Error al buscar el empleado:", err);
                res.status(500).send({ mensaje: "Error en el servidor" });
            } else {
                // result es un arreglo. Si encontró al empleado, lo enviamos (result[0])
                if (result.length > 0) {
                    res.status(200).send(result[0]); 
                } else {
                    res.status(404).send({ mensaje: "Empleado no encontrado" });
                }
            }
        }
    );
});

app.get("/empleados",(req,res)=>{
    db.query("SELECT * FROM empleados",
    (err,result)=>{
        if(err){
            console.log(err);
        }else{
            res.send(result)
        }
    }
);
});
app.put("/update", (req,res)=>{
    const id = req.body.id;
    const nombre = req.body.nombre;
    const correo = req.body.correo;
    
    db.query('UPDATE empleados SET nombre=?, correo=? WHERE id=?', [nombre,correo,id],
        (err,result)=>{
            if(err){
                console.log(err);
            }else{
                res.send("Empleado actualizado con exito")
            }
        }
    )
})
app.delete("/delete", (req,res)=>{
    const id = req.body.id;
 
    db.query('DELETE FROM empleados WHERE id=?', [id],
        (err,result)=>{
            if(err){
                console.log(err);
            }else{
                res.json({ message: "Empleado eliminado con exito" })
            }
        }
    )
})

// Soporta también DELETE /delete/:id para simplificar llamadas cliente
app.delete("/delete/:id", (req,res)=>{
    const id = req.params.id;

    db.query('DELETE FROM empleados WHERE id=?', [id],
        (err,result)=>{
            if(err){
                console.log(err);
            }else{
                res.json({ message: "Empleado eliminado con exito" })
            }
        }
    )
})
app.listen(3001, () => {
    console.log('Corriendo el puerto 3001');
});