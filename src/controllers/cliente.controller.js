const model = require('../models/clientes');

const create = (req, res) => {
    res.render('clientes/create');
};

const store = async (req, res) => {
    const { telefono, direccion, nit, precio } = req.body;
    try {
        const result = await model.store(telefono, direccion, nit, precio);
        res.render('clientes/create', { mensaje: 'Cliente creado con exito!.', clienteId: result.insertId });
    } catch (error) {
        res.render('clientes/create', { error: 'Error al crear el cliente' });
    }
};

const index = async (req, res) => {
    try {
        const clientes = await model.findAll();
        res.render('clientes/index', { clientes });
    } catch (error) {
        res.render('clientes/index', { error: 'Error al obtener los clientes' });
    }
};

const show = async (req, res) => {
    const { id } = req.params;
    try {
        const cliente = await model.findById(id);
        res.render('clientes/show', { cliente });
    } catch (error) {
        res.render('clientes/show', { error: 'Error al obtener el cliente' });
    }
};

const edit = async (req, res) => {
    const { id } = req.params;
    try {
        const cliente = await model.findById(id);
        res.render('clientes/edit', { cliente });
    } catch (error) {
        res.render('clientes/edit', { error: 'Error al cargar el formulario de edición' });
    }
};

const update = async (req, res) => {
    const { id } = req.params;
    const { telefono, direccion, nit, precio } = req.body;
    try {
        await model.update(id, telefono, direccion, nit, precio);
        res.redirect('/clientes');
    } catch (error) {
        res.render('clientes/edit', { error: 'Error al actualizar el cliente' });
    }
};

const destroy = async (req, res) => {
    const { id } = req.params;
    try {
        await model.destroy(id);
        res.redirect('/clientes');
    } catch (error) {
        res.render('clientes/index', { error: 'Error al eliminar el cliente' });
    }
};

module.exports = {
    create,
    store,
    index,
    show,
    edit,
    update,
    destroy
};