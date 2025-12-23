import { useState } from 'react';
import './App.css';

const App = () => {
  const [zombieFighters, setZombieFighters] = useState([
    {
      id: 1,
      name: 'Survivor',
      price: 12,
      strength: 6,
      agility: 4,
      img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/0c2d6b.png',
    },
    {
      id: 2,
      name: 'Scavenger',
      price: 10,
      strength: 5,
      agility: 5,
      img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/033a16.png',
    },
    {
      id: 3,
      name: 'Shadow',
      price: 18,
      strength: 7,
      agility: 8,
      img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/262c36.png',
    },
    {
      id: 4,
      name: 'Tracker',
      price: 14,
      strength: 7,
      agility: 6,
      img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/3c1e70.png',
    },
    {
      id: 5,
      name: 'Sharpshooter',
      price: 20,
      strength: 6,
      agility: 8,
      img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/4b2900.png',
    },
    {
      id: 6,
      name: 'Medic',
      price: 15,
      strength: 5,
      agility: 7,
      img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/5a1e02.png',
    },
    {
      id: 7,
      name: 'Engineer',
      price: 16,
      strength: 6,
      agility: 5,
      img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/5e103e.png',
    },
    {
      id: 8,
      name: 'Brawler',
      price: 11,
      strength: 8,
      agility: 3,
      img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/67060c.png',
    },
    {
      id: 9,
      name: 'Infiltrator',
      price: 17,
      strength: 5,
      agility: 9,
      img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/ac3220.png',
    },
    {
      id: 10,
      name: 'Leader',
      price: 22,
      strength: 7,
      agility: 6,
      img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/e41f26.png',
    },
  ]);
  const [team, setTeam] = useState([]);
  // We COULD track money without a state variable, this is called out in 
  // the lab exercise.
  const [money, setMoney] = useState(100);

  // Helper function to calculate total strength.
  const calculateTotalStrength = (team) => {
    let totalStrength = 0;
    team.forEach(fighter => totalStrength += fighter.strength);
    return totalStrength;
  };

  // Or using reduce()...
  // const calculateTotalStrength = (team) => {
  //   return team.reduce((acc, fighter) => acc + fighter.strength, 0);
  // };

  // Helper function to calculate total agility.
  const calculateTotalAgility = (team) => {
    let totalStrength = 0;
    team.forEach(fighter => totalStrength += fighter.agility);
    return totalStrength;
  };

  // Or again, using reduce()...
  // const calculateTotalAgility = (team) => {
  //   return team.reduce((acc, fighter) => acc + fighter.agility, 0);
  // };

  // Or, you could use one function to handle the calculation of any stat.
  // const calculateTotalStat = (team, stat) => {
  //   let totalStat = 0;
  //   team.forEach(fighter => totalStat += fighter[stat]);
  //   return totalStat;
  // };
  //
  // Same as above, with reduce() instead.
  // const calculateTotalStat = (team, stat) => {
  //   return team.reduce((acc, fighter) => acc + fighter[stat], 0);
  // };

  const handleAddFighter = (fighter) => {
    // handle the user not having enough money for the fighter.
    if (money < fighter.price ) {
      console.log('Not enough money!');
      return;
    };

    // Add the new fighter to a temporary array.
    const newTeam = [...team, fighter];
    
    // Filter the fighter out of the existing zombieFighters array into
    // a new temporary array.
    const newZombieFighters = zombieFighters.filter(
      (zombieFighter) => zombieFighter.id !== fighter.id
    );

    // Update state.
    setTeam(newTeam);
    setZombieFighters(newZombieFighters);
    setMoney(money - fighter.price);    
  };

  const handleRemoveFighter = (fighter) => {

    // Filter the fighter out of the existing team array into
    // a new temporary array.
    const newTeam = team.filter(
      (teamMember) => teamMember.id !== fighter.id
    );

    // Add the fighter back to the zombieFighters list
    const newZombieFighters = [...zombieFighters, fighter];

    // Update state.
    setTeam(newTeam);
    setZombieFighters(newZombieFighters);
    setMoney(money + fighter.price);
  }

  const totalAgility = calculateTotalAgility(team);
  const totalStrength = calculateTotalStrength(team);

  return (
    <>
      <h1>Zombie Fighters</h1>
      <h2>Money: {money}</h2>
      <h2>Team Strength: {totalStrength}</h2>
      <h2>Team Agility: {totalAgility}</h2>
      <h2>Team</h2>
      {team.length > 0 ? (
        <ul>
          {team.map((fighter, index) => (
            <li key={index}>
              <img src={fighter.img} alt={fighter.name} />
              <p><strong>{fighter.name}</strong></p>
              <p>Price: {fighter.price}</p>
              <p>Strength: {fighter.strength}</p>
              <p>Agility: {fighter.agility}</p>
              <button onClick={() => handleRemoveFighter(fighter)}>
                Remove
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p>Pick some team members</p>
      )}
      <h2>Fighters</h2>
      <ul>
        {zombieFighters.map((fighter, index) => (
          <li key={index}>
            <img src={fighter.img} alt={fighter.name} />
            <p><strong>{fighter.name}</strong></p>
            <p>Price: {fighter.price}</p>
            <p>Strength: {fighter.strength}</p>
            <p>Agility: {fighter.agility}</p>
            <button onClick={() => handleAddFighter(fighter)}>Add</button>
          </li>
        ))}
      </ul>
    </>
  );
};

export default App;
