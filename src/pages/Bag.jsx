import { useState } from "react";
import BagItem from "../components/BagItem";
import { bagItems, bagItems as initialBagItems, InputFields } from "../constants";
import Section from "../components/Section";
import Input from "../components/Input";
import CheckoutButton from "../components/CheckBtn";

export default function Bag() {
  const [items, setItems] = useState(initialBagItems);

  const handleQuantityChange = (id, newQuantity) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: newQuantity } : item,
      ),
    );
  };

  const handleSizeChange = (id, newSize) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, size: newSize } : item)),
    );
  };

  const handleRemove = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const totalAmount = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
    const OrderField = InputFields.filter((field)=>(field.ShowInOrder))
  return (
    <div className="w-full flex flex-col items-center">
      <Section title="Your Bag">
        <div>
          <div className="flex flex-col">
            {items.length === 0 ? (
              <p className="text-center text-gray-400 py-10">
                Your bag is empty.
              </p>
            ) : (
              items.map((item) => (
                <BagItem
                  key={item.id}
                  item={item}
                  onQuantityChange={handleQuantityChange}
                  onSizeChange={handleSizeChange}
                  onRemove={handleRemove}
                />
              ))
            )}
          </div>

          <div className="flex justify-between items-center pt-8">
            <span className="text-gray-600 font-medium">Total Amount</span>
            <span className="text-gray-700 font-semibold text-lg">
              ${totalAmount}
            </span>
          </div>
          <div className="mt-10">

            <CheckoutButton cartItems={bagItems}/>

           {/* <button className="w-full bg-orange-600 hover:bg-orange-700 disabled:bg-orange-300 
        text-white font-semibold py-4 px-6 rounded-full 
        transition-all duration-300 shadow-lg hover:shadow-xl
        cursor-pointer disabled:cursor-not-allowed">Pay</button> */}
        </div>
        </div>
      </Section>
      <Section title="Profile Customer">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {OrderField.map((field) => (
            <Input
              key={field.id}
              id={field.id}
              label={field.label}
              type={field.type}
              placeholder={field.placeholder}
              disabled ={true} 
            
            />
          ))}
        </div>
      </Section>

    
    </div>
  );
}
