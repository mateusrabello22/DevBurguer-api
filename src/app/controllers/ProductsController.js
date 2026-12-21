import * as Yup from 'yup'
import Category from './../models/Category.js'
import Product from './../models/Product.js'


class ProductController{
    async store(request, response){
        const schema = Yup.object({
            name: Yup.string().required(),
            price: Yup.number().required(),
            category_id: Yup.number().required(),
            offer: Yup.boolean(),
        });

  try {
        schema.validateSync(request.body, {abortEarly: false})
    } catch (error) {
        return response.status(400).json({error: error.errors})
    }


const {name, price, category_id, offer} = request.body
const {filename} = request.file

const newProduct = await  Product.create({
    name,
    price,
    category_id,
    path:filename,
    offer,
});

        return response.status(201).json({newProduct})

    } 

  
async update(request, response) {
    const schema = Yup.object({
        name: Yup.string(),
        price: Yup.number(),
        category_id: Yup.number(),
        offer: Yup.boolean().transform((value, originalValue) => {
            if (typeof originalValue === 'string') {
                const normalized = originalValue.trim().toLowerCase();

                if (normalized === 'true') return true;
                if (normalized === 'false') return false;
            }

            return value;
        }),
    });

    try {
        schema.validateSync(request.body, { abortEarly: false });
    } catch (error) {
        return response.status(400).json({ error: error.errors });
    }

    const { name, price, category_id, offer } = request.body;
    const { id } = request.params;

    let path;

    if (request.file) {
        const { filename } = request.file;
        path = filename;
    }

    const [updatedRows] = await Product.update({
        name,
        price,
        category_id,
        path,
        offer,
    }, {
        where: {
            id,
        }
    });

    if (!updatedRows) {
        return response.status(404).json({
            error: 'Produto não encontrado.'
        });
    }

    const updatedProduct = await Product.findByPk(id);

    return response.status(200).json(updatedProduct);
}



    async index (_request, response){
const products = await Product.findAll({
    include: {
        model: Category,
        as: 'category',
        attributes: ['id', 'name'],
    }
})

return response.status(200).json(products)
}
}

export default new ProductController()