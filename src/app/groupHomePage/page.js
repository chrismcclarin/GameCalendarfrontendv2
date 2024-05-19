'use client';
import { useState, useEffect, useCallback } from 'react';
import {nanoid} from 'nanoid'
import {  useSearchParams  } from 'next/navigation'
import { areIntervalsOverlapping } from "date-fns";


// Calendar imports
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
    });

// calender functions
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
    // console.log(new Date("5/13/2024 10:00:00"))

    const [date, setDate] = useState()
    const [view, setView] = useState()
    
    const onNavigate = useCallback((newDate) => setDate(newDate), [setDate])
    const onView = useCallback((newView) => setView(newView), [setView])

    const testEvent = {
        title: "test",
        start: new Date("5/13/2024 10:00:00"),
        end: new Date("5/13/2024 12:00:00"),
        allDay: false,
    }
    const testEvent2 = {
        title: "test",
        start: new Date("5/13/2024 11:00:00"),
        end: new Date("5/13/2024 13:30:00"),
        allDay: false,
    }
    let myEventsList = [testEvent]



    //overlap testing functions
    let overlap = areIntervalsOverlapping(
        { start: testEvent.start, end: testEvent.end },
        { start: testEvent2.start, end: testEvent2.end},
        {inclusive: false}
    )
    function overlapInterval(){
        let OverlapEvent={
            title: "testOverlap",
            start: null,
            end: null,
            allDay: false,
        }
        if(overlap){
            OverlapEvent.start = testEvent.start > testEvent2.start ? testEvent.start : testEvent2.start;
            // (testEvent.start > testEvent2.start) ? OverlapEvent.start = testEvent.start : OverlapEvent.start = testEvent2.start

            // OverlapEvent.start = testEvent2.start
            // if (testEvent.start > testEvent2.start){
            //     OverlapEvent.start = testEvent.start
            // }
            // (testEvent.end < testEvent2.end) ? OverlapEvent.end = testEvent.end : OverlapEvent.end = testEvent2.end
            OverlapEvent.end = testEvent.end < testEvent2.end ? testEvent.end : testEvent2.end;
            // OverlapEvent.end = testEvent2.end
            // if (testEvent.end < testEvent2.end){
            //     OverlapEvent.end = testEvent.end
            // }
        
    }
    return OverlapEvent
}
    // console.log(
    //     overlapInterval()
    // )



    // multiple calendars. 1 for the user, and 1 for the group. 
    // Button to add events, (modal)
    // in that button, we push the event to back end with user id and group id
    // then in back end(possibly) we grab all events with the same group id and compare them to find any overlaps, those overlaps become the group events.
    // we have an array that holds all user events
    // we have an array to hold all group events.
    // button that swaps between user and group calendars {swap, setSwap = {true}, if (swap){calendar1}, if (!swap){calendar2}} or 1 calendar div, but events prop = swapFunction=>{if swap{eventlist1}, if !swap{eventlist2}}
    // 

    return (
        <div>
            <Calendar
            localizer={localizer}
            startAccessor="start"
            endAccessor="end"
            events={myEventsList}
            onNavigate={onNavigate}
            onView={onView}
            view={view}
            style={{ height: 550 }}
            />
        </div>
    );
}

export default GroupHomePage;