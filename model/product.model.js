import { model, Schema } from "mongoose"

const productSchema = new Schema({
    title: {
        type: String,
        required: true,
        trim: true,
        lowercase: true
    },
    price: {
        type: Number,
        required: true
    },
    discount: {
        type: Number,
        required: true,
        default: 0
    }
})

const productModel = model('Product', productSchema)
export default productModel