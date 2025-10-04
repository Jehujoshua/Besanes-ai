import { MoonIcon, Star, StarIcon, SunIcon } from "lucide-react";
import { useState } from "react";
export default function App() {

  const[text, setText] = useState("");
  const handleImputChange = (e) => {
    setText(e.target.value);
  }

  const [theme, setTheme] = useState("dark");

  const handleThemeChange= (e) => {
    e.preventDefault();
    setTheme(theme == "light" ? "dark" : "light");
  }

  
  const handleSubmit = (e) => {
    e.preventDefault();
    alert(text);
    setText("");
  }
  return (
    <div className={`h-screen w-screen flex flex-col justify-center items-center ${theme == "light" ? "bg-stone-200 text-black" : "bg-stone-900 text-white"}`}>

      <div className="flex flex-col space-y-4 items-center bg-stone-700 px-10 py-10 rounded-lg">
        <input type="text" className="bg-white p-4 py-2 rounded-md"value={text} onChange={handleImputChange} />
        <div className="button">
          <button className="bg-white text-black px-6 py-2 rounded-lg"onClick={handleSubmit}>Submit</button>
          <button className=""onClick={handleThemeChange}>
            {theme === "light" ? 
              <SunIcon />
        
:             <MoonIcon />
            }
          </button>
        </div>
      </div>
    </div>
  );
  }
