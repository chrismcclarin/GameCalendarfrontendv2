'use client';
import { useState, useEffect } from 'react';
import {nanoid} from 'nanoid'
import {  useSearchParams  } from 'next/navigation'

// A groups home page
function GroupHomePage(){
    const [Group, setGroup] = useState(null);
    const [UserList, setUserList] = useState(null);

    const URL = `http://localhost:4000/`;
    const Router =  useSearchParams().get('id')

    const getGroup = async () => {
        let encoded = encodeURI(Router)
        const response = await fetch(URL+"group/"+encoded);
        const data = await response.json();
        await Promise.all(data.Userlist.map(id => {
            return fetch(URL+"user/"+encodeURI(id)).then(resp => resp.json())
        })).then(list => setUserList(list.flat()))
        setGroup(data)
    };

    useEffect(() => {
        getGroup()
    }, []);

    return (
        <div>
            You found the page
        </div>
    );
}

export default GroupHomePage;