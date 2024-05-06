'use client';
import { useState, useEffect } from 'react';
import {nanoid} from 'nanoid'
import Link from 'next/link'
import AddMember from '../components/addMember';

// List of all the groups for the logged in User
function UserHome({GroupList, getGroupList, URL}){
    const [group, setgroup] = useState(null)
    const [memberModal, setMemberModal] = useState(false);

    function modaltoggle() {
        setMemberModal(!memberModal)
    }

    function handleClick(group){
        setgroup(group)
        modaltoggle()
    }

    function groupListing() {
        return (
            <>
                <ul>
                    {GroupList.map((group)=>{
                        return (
                        <li key={nanoid()}>
                            <Link href={{
                                pathname: `/groupHomePage/`, 
                                query: {id: `${encodeURI(group._id)}`}
                                }}
                            >
                                {group.Name}
                            </Link>
                            <button
                                className="bg-pink-500 text-white active:bg-pink-600 font-bold uppercase text-sm px-6 py-3 rounded shadow hover:shadow-lg outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                                type="button"
                                onClick={() => handleClick(group)}
                            >
                            Add Member
                            </button>
                        </li>
                    )})}
                </ul>
                <AddMember modaltoggle={modaltoggle} modal={memberModal} URL={URL} group={group} setgroup={setgroup}   />
            </>
        )
    }

    useEffect(() => {
        getGroupList()
    }, []);

    return (
        <div>
            {GroupList && groupListing()}
        </div>
    );
}

export default UserHome;