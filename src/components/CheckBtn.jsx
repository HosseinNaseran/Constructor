export default function CheckoutButton() {
  
  

  const handlePayment = () => {
    
    console.log("paying...");
  };

  return (
    <button
      onClick={handlePayment}
      className="w-full bg-blue-600 hover:bg-blue-700 
        text-white font-semibold py-4 px-6 rounded-full 
        transition-all duration-300 shadow-lg hover:shadow-xl 
        cursor-pointer"
    >
      Pay
    </button>
  );
}