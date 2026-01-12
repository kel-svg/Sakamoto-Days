import { useState } from 'react';
import './Planets.css';
import planets from './data/data';

export default function Planets() {
  const [activePlanet, setActivePlanet] = useState(0);

  const tabButtonHandler = (planetNum) => {
    setActivePlanet(planetNum);
  };

  const tabButtons = () => {
    return (
      <div className='tabButtons'>
        <button onClick={() => tabButtonHandler(0)} type='button'>Sakamoto</button>
        <button onClick={() => tabButtonHandler(1)} type='button'>Nagumo</button>
        <button onClick={() => tabButtonHandler(2)} type='button'>Shishiba</button>
      </div>
    );
  };

  const leftImages = () => {
    return (
      <div>
        {activePlanet === 0 && <img alt='mercury' className='planet' src={planets.mercury} />}
        {activePlanet === 1 && <img alt='venus' className='planet' src={planets.venus} />}
        {activePlanet === 2 && <img alt='earth' className='planet' src={planets.earth} />}
      </div>
    );
  };

  const rightDescriptions = () => {
    return (
      <div className='descriptions'>
        {activePlanet === 0 && (
          <>
            <div className='description_title'>Taro Sakamoto</div>
            <div className='description_list'>
              <ul>
                <li>Is the main protagonists of the series.</li>
                <li>Formerly the best assassin in the world, he now runs a convenience store with his wife and child.</li>
                <li>After a bounty is placed on his head, Sakamoto is thrust back into the world of assassins, alongside his new allies Shin and Lu.</li>
              </ul>
            </div>
          </>
        )}

        {activePlanet === 1 && (
          <>
            <div className='description_title'>Nagumo</div>
            <div className='description_list'>
              <ul>
                <li> is a major supporting character in Sakamoto Days and an old friend of Taro Sakamoto.</li>
                <li>He is also a member of the Order, a group consisting of the strongest assassins in the JAA. </li>
                <li> He is first seen paying a visit to Sakamoto to inform him of his bounty.</li>
              </ul>
            </div>
          </>
        )}

        {activePlanet === 2 && (
          <>
            <div className='description_title'>Shishiba</div>
            <div className='description_list'>
              <ul>
                <li> is a member of the Order, a group of the strongest assassins in the JAA.</li>
                <li>Before joining the Order, he was a rogue assassin until he met Satoru Yotsumura and eventually became his student.</li>
                <li> He is also the mentor of Osaragi.</li>
              </ul>
            </div>
          </>
        )}
      </div>
    );
  };

  return (
    <div className='planets_section'>
      {tabButtons()}
      <div className='main'>
        {leftImages()}
        {rightDescriptions()}
      </div>
    </div>
  );
};