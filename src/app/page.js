'use client'

import { useState, useEffect } from 'react';
import { useUser as Auth} from '@auth0/nextjs-auth0/client';
import "./globals.css"
import CreateGroup from './components/createGroup';
import UserHome from './userHome/UserHomePage';

function App(){
  const bgform = {
    Name: "",
    Players: [
        {
            Player: "Evan",
            Winner: false,
            New: false,
            Score: 0,
            Faction: "",
            Picked: false
        },
        {
            Player: "Chris",
            Winner: false,
            New: false,
            Score: 0,
            Faction: "",
            Picked: false
        },
        {
            Player: "Kevin",
            Winner: false,
            New: false,
            Score: 0,
            Faction: "",
            Picked: false
        },
        {
            Player: "Eric",
            Winner: false,
            New: false,
            Score: 0,
            Faction: "",
            Picked: false
        },
        {
            Player: "",
            Winner: false,
            New: false,
            Score: 0,
            Faction: "",
            Picked: false
        },
        {
            Player: "",
            Winner: false,
            New: false,
            Score: 0,
            Faction: "",
            Picked: false
        },
    ],
    Groupwin: false,
    GameComments: "",
    url: "",
    theme: "",
    startDate: ""
  };

  // backend url
  const URL = `http://localhost:4000/`;

  // date to control the date with the calendar
  const [date, setDate] = useState();
  // bglist controls the data from the database
  const [totalbgList, setTotalBgList] = useState(null);
  // grouplist is the list of groups associated with a user
  const [GroupList, setGroupList] = useState(null);
  // grabs basic list for sorted list component.
  const [bgList, setBgList] = useState(null);
  // updates the form so that can be sent to the database.
  const [newbg, setNewbg] = useState(bgform);
  // what information is shown in the card data.
  const [show, setShow] = useState(null)
  // User information
  const { user, error, isLoading } = Auth();
  // open and close the create group modal
  const [groupModal, setGroupModal] = useState(false);

  const getGroupList = async () => {
      let encoded = encodeURI(user.sub)
      const response = await fetch(URL+"groupList/"+encoded);
      const data = await response.json();
      setGroupList(data);
  };

  const getTotalBgList = async () => {
    const response = await fetch(URL+"bg/");
    const data = await response.json();
    setTotalBgList(data);
  };


  const createNewBg = async (bg) => {
    // make post request to create game
    await fetch(URL, {
      method: "POST",
      headers: {
          "Content-Type": "Application/json",
      },
      body: JSON.stringify(bg),
    });
    // update list of bg
    getTotalBgList();
  };

  const updateTotalBgList = async (bg, id) => {
    await fetch(URL + id, {
        method: 'PUT',
        headers: {
            'Content-Type': 'Application/json',
        },
        body: JSON.stringify(bg),
    });
    getTotalBgList();
  }

  const deleteBg = async (id) => {
    await fetch(URL + id, {
        method: 'DELETE',
    })
    getTotalBgList();
  }

  const handleChange = (event) => {
    setNewbg({...newbg, [event.target.id]: event.target.value})
  }

  const onSubmit = () => {
    createNewBg(newbg);
    setNewbg(bgform)
  }

  const showComponent = (event) => {
    event.preventDefault();
    const id = bg.find(ele => ele._id === event.target.value)
    setShow(id)
    setDate(null)
  }

  function modaltoggle() {
    setGroupModal(!groupModal)
  }

  if (isLoading) return (
    <div className="App">
      <p>Landing pages</p>
    </div>
  )

  if (error) return <div>{error.message}</div>;

  if (user) {return (
      <div className="App">
        {/* a create group button and the modal of the form */}
        <button
        className="bg-pink-500 text-white active:bg-blue-600 font-bold uppercase text-sm px-6 py-3 rounded shadow hover:shadow-lg outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
        type="button"
        onClick={() => modaltoggle()}
        >
        Create new Group
        </button>
        <CreateGroup user={user} URL={URL} modal={groupModal} modaltoggle={modaltoggle} getGroupList={getGroupList}/>
        
        {/* show list of groups here */}
        <UserHome getGroupList={getGroupList} GroupList={GroupList} URL={URL}/>
      </div>
    )}
  }


export default App;



  // Call for the total list
  // useEffect(() => {
  //   getTotalBgList()
  // }, []);





// import {distance, closest} from 'fastest-levenshtein'
// import * as papa from 'papaparse'
// import BGG from "../output.csv"

  // const [ text, setText ] = useState();

  // const load = function(){
  //     fetch('./output.csv' )
  //         .then( response => response.text() )
  //         .then( responseText => {
  //           let data = papa.parse(responseText, {header:true});
  //           let titles = data.data.map((x)=> x.game_title)
  //           setText(titles)
  //           // console.log(titles)
  //         })
  // };
  // useEffect(() => {
  //   load()
  // }, []);

  // function findClosestMatch(event) {
  //   setNewbg({...newbg, [event.target.id]: event.target.value})
  //   let text2 = text.filter((x)=> typeof(x)=="string")
  //   let text3 = text2.filter((z) => distance(event.target?.value, z) < 6)
  //   let text4 = text2.filter((z) => new RegExp('^' + event.target.value, "gi").test(z))
  //   console.log(text4.sort())
  // }
