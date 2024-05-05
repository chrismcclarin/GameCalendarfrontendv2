'use client';
import { useState, useEffect } from 'react';
import {nanoid} from 'nanoid'

// List of all the groups for the logged in User
function GroupHomePage({GroupList, getGroupList}){
    // const [GroupList, setGroupList] = useState(null);

    // const getGroupList = async () => {
    //     let encoded = encodeURI(user.sub)
    //     const response = await fetch(URL+"group/"+encoded);
    //     const data = await response.json();
    //     setGroupList(data);
    // };

    function groupListing() {
        return (
            <ul>
                {GroupList.map((group)=>{
                    return <li key={nanoid()}>{group.Name}</li>
                })}
            </ul>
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

export default GroupHomePage;