import React, { useEffect } from 'react';
import axios from 'axios';
import '../styles/inventory.css'; 

const timeLeft = (time, index, period, type) => {
    // Convert the time strings to Date objects
    const birth_time = new Date(time);
    const curr_time = new Date();

    // Get the time in milliseconds
    let birth_time_ms = birth_time.getTime();
    let curr_time_ms = curr_time.getTime(); 
    let mins = (curr_time_ms - birth_time_ms)/60000
    console.log(mins)

    if (mins>period && type==="egg" && period>-1) {
      return 1;
    } else {
      return 0;

    }
}

const hatchEgg = (ele, index) => {
  let prob =  getProb();
  console.log(index)
  let imageDiv = document.getElementsByClassName('item')[index];
  console.log(imageDiv)
  if(imageDiv!= undefined ){
    const newsrc=`${process.env.PUBLIC_URL}/assets/${ele}_dragon${prob}.png`
    imageDiv.getElementsByTagName('img')[0].src = newsrc; 
    console.log("src changed")
    // alert('The egg was hatched!');
  }
}

const checkEggs = (it) => {
  it.forEach((item, i) => {
    console.log("bool" + timeLeft(item.time, i, item.period, item.type)==1 && item.period>-1)
    
    // if(timeLeft(item.time, i, item.period, item.type)==1 && item.period>-1 ){
    //   // hatchEgg(item.element, i)
    //   console.log("hatched")
    // }
    ;
  });
}

function getProb() {
  const randomNumber = Math.random(); // Generate a random number
  
  if (randomNumber < 0.6) {
    return 1; // Return 1 with 60% probability
  } else {
    return 2; // Return 2 with 40% probability
  }
}

let items = [
  { id: 1, element: 'nature', type:'egg', imageUrl: '/nature_egg.png', time: 'Sat Feb 21 2024 09:00:00 GMT+0530', period: 2, status: 0 },
  { id: 2, element: 'fire', type:'egg', imageUrl: '/fire_egg.png' , time: 'Sat Feb 21 2024 09:00:00 GMT+0530',  period: 2, status:0 },
  { id: 3, element: 'fire', type:'egg', imageUrl: '/water_egg.png' , time: 'Sat Feb 21 2024 09:00:00 GMT+0530',  period: 2, status:0 },
  { id: 4, element: 'earth', type:'egg', imageUrl: '/egg1.png' , time: 'Sat Feb 22 2024 09:00:00 GMT+0530',  period: 2, status:0 },
  { id: 5, element: 'earth', type:'dragon', imageUrl: '/fire_dragon2.png' , time: 'Sat Feb 22 2024 09:00:00 GMT+0530',  period: 2, status:0 },
  { id: 6, element: 'earth', type:'dragon', imageUrl: '/water_dragon1.png' , time: 'Sat Feb 22 2024 09:00:00 GMT+0530',  period: 2, status:0 },
];


let rewards = [
  { id: 1, imageUrl: '/mystery.jpg'},
  { id: 2, imageUrl: '/fire_dragon1.png' },
  { id: 3, imageUrl: '/water_dragon2.png'},
  { id: 4, imageUrl: '/mystery.jpg'},
  { id: 5, imageUrl: '/mystery.jpg'}
];

const Inventory = () => {
  
  useEffect(() => {
    // checkEggs(items)
  });

  return (
    <div className="container">
      <h1 className="inventory-header">Inventory</h1>
      <div className="item-row">
        {items.map((item, index) => (
          <div key={index} className="item">
            {/* <img  src={process.env.PUBLIC_URL +'/assets/' +item.element +'_' + item.type +'.png'} className="image"/> */}
            <img  src={process.env.PUBLIC_URL +'/assets/' +item.imageUrl } className="image"/>
              <p className="item-name">{''}</p>
          </div>
        ))}
      </div>    


      <div className="reward-row">
        {rewards.map((item, index) => (
          <div key={index} className="reward">
            <img src={process.env.PUBLIC_URL +'/assets' +item.imageUrl} className="image" />
          </div>
        ))}
        <img src={process.env.PUBLIC_URL +'/assets/gift_card.png'} style={{ width: '20%', marginLeft: '2em' }} className="image" />
      </div>    
        <h1 className="inventory-header">Collect 5 To Win</h1>
      <div>
      </div>
    </div>
  );
};

export default Inventory;
