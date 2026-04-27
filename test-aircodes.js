import aircodes from 'aircodes';
console.log(aircodes.getAirportByIata('TEB'));
console.log(aircodes.findAirport(a => a.country === 'US').length);

