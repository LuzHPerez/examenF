const pool = require('./mysql');

const store=async (telefono, direccion, nit, precio) => {
    const sql = 'INSERT INTO cliente(telefono, direccion, nit, precio) VALUES (?, ?, ?, ?)';
    try {
        const [result] = await pool.query(sql, [telefono, direccion, nit, precio]);
        return result;
    } catch (error) {  
        console.error('Error al insertar el cliente:', error); 
        throw error;
    }
};
const findAll = async () => {

    const sql = 'SELECT * FROM cliente';
    try {
        const [rows] = await pool.query(sql);
        return rows;
    } catch (error) {
        console.error('Error al obtener los clientes:', error);
        throw error;
    }
};
const findById = async (id) => {
    const sql = 'SELECT * FROM cliente WHERE ID_CLIENTE = ?';
    try {
        const [rows] = await pool.query(sql, [id]);
        return rows[0];
    } catch (error) {
        console.error('Error al obtener el cliente por ID:', error);
        throw error;
    }
};
const update=async (id, telefono, direccion, nit, precio) => {
    const sql = 'UPDATE cliente SET telefono = ?, direccion = ?, nit = ?, precio = ? WHERE ID_CLIENTE = ?';
    try {
        const [result] = await pool.query(sql, [telefono, direccion, nit, precio, id]);
        return result;
    } catch (error) {
        console.error('Error al actualizar el cliente:', error);
        throw error;
    }
};

const destroy=async (id) => {
    const sql = 'DELETE FROM cliente WHERE ID_CLIENTE = ?';
    try {
        const [result] = await pool.query(sql, [id]);
        return result;
    }
    catch (error) {
        console.error('Error al eliminar el cliente:', error);
        throw error;
    }
};
module.exports = {
    store,
    findAll,
    findById,
    update,
    destroy
}; 
