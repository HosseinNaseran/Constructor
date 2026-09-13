export default function Input({label , type , pHolder}){
    

    return(
          <div className="grid gap-2">
            <label className="text-gray-600">{label}</label>
            <div className="border shadow border-gray-300 rounded-3xl px-10 py-2">
              <input type={type} placeholder={pHolder} className="outline-0" />
            </div>
          </div>
    )
}