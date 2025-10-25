const parseArgs = () => {

  const argsArray = Array.from(process.argv).slice(2);
  const parsedArgs = argsArray.map((item, index) => {
    if (item.startsWith('--')) {
      return `${item.slice(2)} is ${argsArray[index + 1]}`
    }
  }).filter(item => item !== undefined);
 
  console.log(parsedArgs.join(', '));
};

parseArgs();
