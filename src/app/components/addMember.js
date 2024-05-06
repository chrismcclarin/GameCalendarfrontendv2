'use client'
import {nanoid} from 'nanoid'
import { useState } from 'react';

function AddMember({URL, group, modaltoggle, modal, setgroup}){
    const [userSearch, setuserSearch] = useState("")
    const [userinfo, setuserinfo] = useState()



    const addGroupMember = async (data) => {
        if(group.Userlist.includes(data[0].user_id))
            return alert("Already in the group")
        
    };

    const handleChange = (event) => {
        setuserSearch(event.target.value)   
    }

    const onSubmit = (event) => {
        // event.preventDefault();
        if(group.Userlist.includes(userSearch.user_id)){
            setuserSearch()
            modaltoggle()
            alert("Already in the group")
        }
        updateGroup(userSearch, group);
        setuserSearch()
        modaltoggle()
    }
    const updateGroup = async (user) => {
        let encoded = encodeURI(user)
        const response = await fetch(URL+"adduser/"+encoded);
        const data = await response.json();
        if(group.Userlist.includes(data[0].user_id)){
            alert("Already in group")
            return;
        } else{
            await fetch(URL+"group/"+group._id+"/"+data[0].email, {
                method: "Put",
                headers: {
                    "Content-Type": "Application/json",
                },
                body: JSON.stringify(group),
            });
        }
    }
    // console.log(group)

    // useEffect(() => {
    //     getUserInfo()
    //   }, []);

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
                            Add Member
                        </h3>
                    </div>
                    <form className="relative p-6 flex-auto">
                        <div className="mb-3 pt-0">
                            <input id="Name" onChange={(e)=>handleChange(e)} value={userSearch} type="text" placeholder="Emai" className="px-3 py-3 placeholder-blueGray-300 text-black relative bg-white bg-white rounded text-sm border-0 shadow outline-none focus:outline-none focus:ring w-full"/>
                        </div>
                        <div className="flex items-center justify-end p-6 border-t border-solid border-blueGray-200 rounded-b">
                            <button
                                className="bg-emerald-500 text-white active:bg-emerald-600 font-bold uppercase text-sm px-6 py-3 rounded shadow hover:shadow-lg outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                                type="button"
                                onClick={(e)=>onSubmit(e)}
                            >
                                Create Group
                            </button>
                        </div>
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

export default AddMember;