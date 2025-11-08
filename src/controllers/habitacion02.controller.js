const carros = [
	{ id: 1, marca: 'Toyota' },
	{ id: 2, marca: 'Nissan' },
	{ id: 3, marca: 'Chevrolet' }
];
const index = (req, res) => {
	res.render('carros/index02',{ carros });
}

const show = (req, res) => {
	const {id} = req.params;
	const carro = carros.find(carros => carros.id === parseInt(id));
	if (!carro){
		res.status(404).send('Carro no encontrado');
	} else {
	res.render('carros/show02', { carro });
	}
}
const create = (req, res) => {
	res.render('carros/create02');
}
const store =(req,res) => {
	const{ marca } = req.body;
	const nuevocarro = {
		id: carros.length + 1,
		marca
	};
	carros.push(nuevocarro);
	res.redirect('/carros');
}
module.exports = {
	index,
	show,
	create,
	store
}