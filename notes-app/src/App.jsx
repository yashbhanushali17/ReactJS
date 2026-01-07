import React, { useState } from "react";
import { X } from "lucide-react";
const App = () => {
  const [heading, setheading] = useState("");
  const [details, setdetails] = useState("");
  const [task, settask] = useState([]); //variable for store notes

  const submithandle = (e) => {
    e.preventDefault();
    const copytask = [...task]; // here it is copy of empty array of task where at first ill store my note
    copytask.push({ heading, details }); // here notes will be store in array of copy task,but we have set that note in main task coz when ill enter new note it will remove that old note from copy task
    settask(copytask);

    setheading(""); // this will again make the heading empty after submission of form and input box will be empty
    setdetails("");
  };

  //function for del note
  //idx will be recieve of particular note
  const deletenote =(idx)=>{
    const copytask=[...task] // here we create a copytask were task will be stored
    copytask.splice(idx,1) // this is start del from the index u have given and we give 1 after index that means it will del only one index note and splice is in built function for del
    settask(copytask)
  }
  return (
    <div className="h-screen lg:flex bg-black text-white">
      <form
        onSubmit={(e) => {
          submithandle(e);
        }}
        className=" lg:w-1/2 p-10 flex-col gap-4 items-start flex"
      >
        <h1 className="text-4xl font-bold">Add Notes </h1>

        {/* 1st input for  heading of notes */}

        <input
          type="text"
          className=" w-full border-2 outline-none px-5 py-2 rounded"
          placeholder="enter notes heading"
          value={heading} // at first text box of heading wil be empty
          onChange={(e) => {
            setheading(e.target.value); //this will change the value of heading from empty and u will see value in text box
          }}
        />

        {/* 2nd input for details of notes */}

        <textarea
          type="text"
          className="border-2 w-full outline-none h-30 px-5 py-2 rounded"
          placeholder="write details"
          value={details}
          onChange={(e) => {
            setdetails(e.target.value);
          }}
        />
        <button className="bg-white active:bg-gray-500 outline-none w-full text-black py-2 px-5 rounded">
          Add Notes
        </button>

        {/* <img
          className="h-60 rotate-y-180"
          src="https://static.vecteezy.com/system/resources/thumbnails/049/578/155/small/a-black-and-white-drawing-of-a-man-writing-png.png"
          alt=""
        /> */}
      </form>
      <div className="p-10 lg:border-l-2 lg:w-1/2  ">
        <h1 className="text-4xl font-bold">Recent Notes </h1>
        <div className="flex  flex-wrap items-start justify-start overflow-auto h-full gap-5 mt-5">
          {task.map(function (elem, idx) {
            return <div
                key={idx}
                className="flex flex-col relative justify-between items-start  h-50 w-40 rounded-2xl pt-5 pb-2  px-4 py-4 bg-cover bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')] text-black "
              >
              <div>
                  <h3 className="font-bold  leading-tight  text-lg">{elem.heading}</h3>
                  <p className="mt-2 leading-tight text-sm  text-gray-500 font-medium ">{elem.details}</p>
              </div>
                <button onClick={()=>{
                  deletenote(idx)
                }} className="w-full cursor-pointer active:scale-90 text-white bg-red-500 py-1 text-xs rounded">Delete</button>
              </div> 
          })}
        </div>
      </div>
    </div>
  );
};

export default App;
