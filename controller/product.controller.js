import productModel from "../model/product.model.js"

const createProduct = async (req, res) => {
    try {
        const response = await productModel.create(req.body)
        res.status(200).json({ data: response })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

const fetchProduct = async (req, res) => {
    try {

        console.log(req.params)
        const response = await productModel.find()
        res.status(200).json({ data: response })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

const updateProduct = async (req, res) => {
    try {
        const { id } = req.params
        console.log(req.params)
        const response = await productModel.findByIdAndUpdate(id, req.body, { new: true })
        res.status(200).json({ data: response })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params
        const response = await productModel.findByIdAndDelete(id)
        res.status(200).json({ data: response })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

export {
    createProduct,
    fetchProduct,
    updateProduct,
    deleteProduct
}