import React, { useEffect, useState } from 'react'
import { ToastContainer, toast } from "react-toastify";


const urlData = [

  {
    Label: "Illustration",
    value: "illustration",
    url: "https://api.dicebear.com/7.x/avataaars/svg?seed=",

  },
  {
    Label: "Cartoon",
    value: "cartoon",
    url: "https://api.dicebear.com/7.x/adventurer/svg?seed=",

  },
  {
    Label: "Sketchy",
    value: "sketchy",
    url: "https://api.dicebear.com/7.x/croodles/svg?seed=",

  },
  {
    Label: "Robots",
    value: "robots",
    url: "https://api.dicebear.com/7.x/bottts/svg?seed=",
  },
  {
    Label: "Art",
    value: "art",
    url: "https://api.dicebear.com/7.x/pixel-art/svg?seed=",
  },
  // {
  //   Label: "Male",
  //   value: "male",
  //   url: "https://randomuser.me/api/portraits/men"

  // },
  // {
  //   Label: "Female",
  //   value: "female",
  //   url: "https://randomuser.me/api/portraits/women",
  // }
];
const App = () => {
  const [option, setOption] = useState("robots");
  const [src, setSrc] = useState(null);
  const imageGenerator = () => {
    const r = Math.floor(Math.random() * 99 + 1);
    return r;
  };
  const generate = () => {
    const obj = urlData.find((item) => item.value === option);
    const url = obj.url;
    // console.log(obj);
    if (option === "male" || option === "female") {
      const image12 = `${url}/${imageGenerator().png}`;
      setSrc(image12);
    }
    const imageAvatar = Date.now();
    const imageUrl = `${url}${imageAvatar}`;
    setSrc(imageUrl);
  };
  const handleChange = (e) => {
    const val = e.target.value;
    setOption(val);
  };
  const imageCopy = (url) => {
    navigator.clipboard.writeText(url);
    toast.success("image url copied"),
      { position: "top-center" }
  };
  const imageDownload = () => {
    let a = document.createElement("a");
    a.href = src;
    a.download = src;
    a.target = _blank;
    a.click();
    a.remove();
  }
  useEffect(() => {
    generate();
  }, [option]);
  return (
    <div className='flex justify-center items-center h-screen bg-blue-800'>
      <div className='w-[400px] h-[450px] bg-amber-500 rounded-2xl p-10'>
        <div className='flex flex-col items-center gap-3 '>
          <img src={src || "avt.png"}
            alt=''
            className='h-32 w-32 rounded-full border-4 border-blue-800 object-cover'
          />
          <div className='w-full flex flex-col items-center'>
            <h1 className='text-2xl font-bold'>avatar Generator</h1>
            <p className='font-semibold'>Loren ipsm dolor sit amet</p>
          </div>
          <div className='w-full space-y-2'>
            <select className='bg-slate-700 w-full text-white p-2 rounded'
              value={option}
              onChange={handleChange}
            >
              {urlData.map((item, index) => (
                <option key={index} value={item.value}>
                  {item.Label}
                </option>
              )
              )};

            </select>
            <div className='bg-slate-700 w-full text-white p-2 rounded'>

              Hello
            </div>

          </div>
          <div className='flex gap-2 w-full'>
            <button className=' flex-1 bg-blue-800 p-2 rounded-xl text-white 
            hover:scale-105 transition-105 transition-transform' onClick={generate}>
              change</button>
            <button className=' flex-1 bg-green-800 p-2 rounded-xl text-white hover:scale-105 transition-105 transition-transform'
              onClick={imageDownload}
            >
              downloade</button>

            <button className=' flex-1 bg-gray-800 p-2 rounded-xl text-white  hover:scale-105 transition-105 transition-transform'
              onClick={() => imageCopy(src)}
            >
              copy</button>

          </div>
        </div>
      </div>
      <ToastContainer />
    </div>
  );
};

export default App;
