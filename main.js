// Domain parts
let pronoun = ['the', 'our'];
let adj = ['great', 'big'];
let noun = ['jogger', 'racoon', 'internet', 'camiones', 'magnet'];
let domains = ['com', 'es', 'dev', 'io', 'net'];

// generate the domains

pronoun.forEach(p => {
  adj.forEach(a => {
    noun.forEach(n => {
      domains.forEach(d => {
        if(n.endsWith(d)){
            console.log(`${p}${a}${n.slice(0, -d.length)}.${d}`);
        }else{
        console.log(`${p}${a}${n}.${d}`);
        };
      });
    });
  });
});