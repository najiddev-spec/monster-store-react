import React, { useState, useEffect } from "react";
import Btn from "../../../components/btn";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowRight, ImagePlus, CircleX } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import {
  addProduct,
  updateProduct,
} from "../../../features/products/productSlice";

function AddProduct() {
  const dispatch = useDispatch();

  const { id } = useParams();
  const navigate = useNavigate();

  const products = useSelector((state) => state.products);

  const initialForm = {
    image: "",
    name: "",
    description: "",
    price: "",
    stock: "",
  };

  const [formData, setFormData] = useState(initialForm);
  const [image, setImage] = useState(null);
  
  const editingProduct = products.find((product) => product.id === Number(id));
  
  useEffect(() => {
    if (editingProduct) {
      setFormData({
        image: editingProduct.image,
        name: editingProduct.name,
        description: editingProduct.description,
        price: editingProduct.price,
        stock: editingProduct.stock,
      });

      setImage(editingProduct.image);
    }
  }, [editingProduct]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleReset = () => {
    setFormData(initialForm);
    setImage(null);
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();

    if(id){
      const updatedProduct={
        id:Number(id),
        ...formData,
      }
    
    dispatch(updateProduct(updatedProduct));

    alert("Product Updated Successfully!");
    }else{
    const newProduct = {
      id: Date.now(),
      ...formData,
    };

    dispatch(addProduct(newProduct));
    alert("Product Added Successfully!!");
  }
    setFormData(initialForm);
    setImage(null);
    
    navigate("/Admin")
  };

  const handleImage = (file) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      alert("Please select an image");
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setImage(reader.result);

      setFormData((prev) => ({
        ...prev,
        image: reader.result,
      }));
    };

    reader.readAsDataURL(file);
  };
  return (
    <div className="ml-[25vh] p-3.75 text-taupe-800">
      <h3 className="font-extrabold text-3xl mb-2">CREATE NEW RECORD</h3>
      <form className="mt-2" onSubmit={handleSubmit}>
        <div className="flex gap-7 mt-5">
          <div className="border-2 w-full p-4 pt-5">
            <label for="name" className="font-bold">
              PRODUCT NAME
            </label>
            <input
              type="text"
              required
              name="name"
              id="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g., ULTRA PARADISE 500ML"
              className="text-sm mt-2 mb-5 p-3 w-full border-2 border-taupe-800 focus:border-[#30AA49] outline-none"
            />

            <label for="description" className="block font-bold mb-2">
              DESCRIPTION
            </label>
            <textarea
              name="description"
              id="description"
              value={formData.description}
              onChange={handleChange}
              className="w-full h-52.5 border-2 border-taupe-800 p-4 resize-none focus:border-[#30AA49] outline-none"
              placeholder="Highlight technical features, flavor profiles, and caffeine content..."
            />

            <div className="flex gap-5 mt-5">
              <div className="w-1/2">
                <label for="price" className="font-bold">
                  PRICE (INR)
                </label>
                <br />
                <div className="relative mt-2">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600">
                    ₹
                  </span>

                  <input
                    type="number"
                    name="price"
                    required
                    id="price"
                    value={formData.price}
                    onChange={handleChange}
                    placeholder="0.00"
                    className="w-full border-2 border-taupe-800 pl-8 p-3 focus:border-[#30AA49] outline-none"
                  />
                </div>
              </div>
              <div className="w-1/2">
                <label for="stock" className="font-bold">
                  STOCK LEVEL
                </label>
                <br />
                <input
                  type="number"
                  required
                  name="stock"
                  id="stock"
                  value={formData.stock}
                  onChange={handleChange}
                  placeholder="0"
                  className=" mt-2 mb-5 w-full p-3 border-2 border-taupe-800 focus:border-[#30AA49] outline-none"
                />
              </div>
            </div>
          </div>
          <div className="w-1/2">
            <div className="border-2 p-4 mb-5">
              <label for="image" className="font-bold">
                PRODUCT IMAGE
              </label>
              {image ? (
                <div className="w-full h-full  flex justify-center items-center mt-4 relative ">
                  <img
                    src={image}
                    alt="Product preview"
                    className=" object-cover rounded-lg border"
                  />

                  <button
                    type="button"
                    onClick={() => setImage(null)}
                    className="absolute -top-2 -right-2
                    
                    bg-white
                    
                       duration-300
                       cursor-pointer  hover:text-red-500"
                  >
                    <CircleX strokeWidth={1} />
                  </button>
                </div>
              ) : (
                <label
                  htmlFor="image"
                  className="flex justify-center items-center text-sm mt-2 mb-5 p-3 h-72
               border-2 border-dotted border-taupe-600
               hover:border-[#30AA49] cursor-pointer
               transition-colors"
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    handleImage(e.dataTransfer.files[0]);
                  }}
                >
                  <input
                    type="file"
                    name="image"
                    required
                    id="image"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => handleImage(e.target.files[0])}
                  />

                  <div className="flex flex-col gap-3 justify-center items-center">
                    <ImagePlus />

                    <p className="text-gray-600 text-xs">
                      DRAG ASSETS HERE OR CLICK TO BROWSE
                    </p>
                  </div>
                </label>
              )}
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleReset}
                className="cursor-pointer px-4 py-2 border border-taupe-800 mr-5 hover:bg-taupe-800 hover:text-white duration-300"
              >
                CANCEL
              </button>
              <button
                type="submit"
                className="cursor-pointer px-4 py-2 border border-taupe-800 bg-taupe-800 text-white hover:text-[#30AA49] duration-300 "
              >
                <div className="flex">
                  {id? "UPDATE PRODUCT":"ADD PRODUCT"}
                  <span>
                    <ArrowRight />
                  </span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}

export default AddProduct;
