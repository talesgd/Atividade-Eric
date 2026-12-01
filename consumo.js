fetch('https://jsonplaceholder.typicode.com/posts')
  .then(resposta => resposta.json())
  .then(json => {
    json.forEach((elemento) => {
      console.log(`${elemento.id}: ${elemento.title}`);
    });
  });
