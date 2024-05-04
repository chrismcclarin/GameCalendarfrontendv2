'use client'
import {nanoid} from 'nanoid'
import { useState, useEffect, useMemo } from 'react';

function CreateGroup({user, getGroupList, URL, modal, modaltoggle}){
    
    const [userinfo, setuserinfo] = useState(null)


    const groupForm = {
        Name: "",
        Userlist: [
            {user_name: "", 
            email: user.email, 
            user_id : user.sub}
        ],
        group_id: nanoid()
    }


    const [newGroup, setNewGroup] = useState(groupForm)

    const getUserInfo = async () => {
        let encoded = encodeURI(user.sub)
        const response = await fetch(URL+"user/"+encoded);
        const data = await response.json();
        setuserinfo(data[0]);
    };

    const handleChange = (event) => {
        setNewGroup({...newGroup, [event.target.id]: event.target.value})
      }
    
      const onSubmit = (event) => {
        event.preventDefault();        
        createNewGroup(newGroup);
        setNewGroup(groupForm)
        modaltoggle()
      }
    const createNewGroup = async (group) => {
        if (userinfo.username){
            group.Userlist[0].user_name = userinfo.username
            await fetch(URL+"group/", {
            method: "POST",
            headers: {
                "Content-Type": "Application/json",
            },
            body: JSON.stringify(group),
            });
        }
        getGroupList();
    }

    useEffect(() => {
        getUserInfo()
      }, []);

if (modal) return (
        <div
            className="justify-center items-center flex overflow-x-hidden overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none"
        >
            <div className="relative w-auto my-6 mx-auto max-w-sm">
                {/*content*/}
                <div className="border-0 rounded-lg shadow-lg relative flex flex-col w-full bg-white outline-none focus:outline-none">
                    {/*header*/}
                    <div className="flex items-start justify-between p-5 border-b border-solid border-blueGray-200 rounded-t">
                        <h3 className="text-3xl text-black font-semibold">
                            Create a new Group
                        </h3>
                    </div>
                    <form className="relative p-6 flex-auto">
                        <div className="mb-3 pt-0">
                            <input id="Name" onChange={(e)=>handleChange(e)} value={newGroup.Name} type="text" placeholder="Group Name" className="px-3 py-3 placeholder-blueGray-300 text-black relative bg-white bg-white rounded text-sm border-0 shadow outline-none focus:outline-none focus:ring w-full"/>
                        </div>
                        {userinfo?.username && (
                        <div className="flex items-center justify-end p-6 border-t border-solid border-blueGray-200 rounded-b">
                            <button
                                className="bg-emerald-500 text-white active:bg-emerald-600 font-bold uppercase text-sm px-6 py-3 rounded shadow hover:shadow-lg outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                                type="button"
                                onClick={(e)=>onSubmit(e)}
                            >
                                Create Group
                            </button>
                        </div>)}
                    </form>
                        <button
                            className="text-red-500 background-transparent font-bold uppercase px-6 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button"
                            onClick={modaltoggle}
                        >
                            Close
                        </button>
                </div>
            </div>
        </div>
        
    )
}

export default CreateGroup;