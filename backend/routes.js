const express = require("express");
const router = express.Router();
const Plato = require("./models/platoModel");

// GET todos los platos
router.get("/platos", (req, res) => {
    Plato.listar((err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

// GET plato por ID
router.get("/platos/:id", (req, res) => {
    Plato.obtenerPorId(req.params.id, (err, row) => {
        if (err) return res.status(500).json({ error: err.message });
        if (!row) return res.status(404).json({ error: "Plato no encontrado" });
        res.json(row);
    });
});

// POST crear plato
router.post("/platos", (req, res) => {
    const plato = req.body;
    Plato.crear(plato, (err, id) => {
        if (err) return res.status(400).json({ error: err.message });
        res.status(201).json({ id });
    });
});

// PUT actualizar plato
router.put("/platos/:id", (req, res) => {
    const plato = req.body;
    Plato.actualizar(req.params.id, plato, (err, changes) => {
        if (err) return res.status(400).json({ error: err.message });
        if (!changes) return res.status(404).json({ error: "Plato no encontrado" });
        res.json({ message: "Plato actualizado" });
    });
});

// DELETE eliminar plato
router.delete("/platos/:id", (req, res) => {
    Plato.eliminar(req.params.id, (err, changes) => {
        if (err) return res.status(400).json({ error: err.message });
        if (!changes) return res.status(404).json({ error: "Plato no encontrado" });
        res.json({ message: "Plato eliminado" });
    });
});

module.exports = router;
