'use client';
import { useState, useEffect } from 'react';
import {nanoid} from 'nanoid'
import {  useSearchParams  } from 'next/navigation'

import { Calendar, dateFnsLocalizer } from 'react-big-calendar'
import format from 'date-fns/format'
import parse from 'date-fns/parse'
import startOfWeek from 'date-fns/startOfWeek'
import getDay from 'date-fns/getDay'
import enUS from 'date-fns/locale/en-US'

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

const locales = {
  'en-US': enUS,
}

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek,
  getDay,
  locales,
})

const MyCalendar = (props) => (
  <div>
    <Calendar
      localizer={localizer}
      events={myEventsList}
      startAccessor="start"
      endAccessor="end"
      style={{ height: 500 }}
    />
  </div>
)

    return (
        <div>
            <Calendar
            localizer={localizer}
            startAccessor="start"
            endAccessor="end"
            style={{ height: 500 }}
            />
        </div>
    );
}

export default GroupHomePage;