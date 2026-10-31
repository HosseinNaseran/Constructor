  // import React, { useState } from "react";
  import CheckoutButton from "../CheckBtn";

  export default function LogoutContent({onCancel , onConfirm}) {
    


    
    return (
      <div className="flex flex-col gap-5">
        <p>are you sure ?</p>
        <div className="flex gap-10">

      <button onClick={onCancel} className="flex-1 bg-white hover:bg-gray-50 rounded-2xl shadow py-2 px-4 cursor-pointer" >Cancel</button>
      <button onClick={onConfirm} className="flex-1 bg-red-500 hover:bg-red-600 text-white rounded-2xl shadow py-2 px-4 cursor-pointer">Confirm</button>
        </div>

      </div>
    );
  }
