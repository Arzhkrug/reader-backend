const request = require('supertest');
const app = require('./app');

it('GET /:token/:category', async () => {
  const token = 's2AGvjcC99Ti4LekymTWyJmm2XsRFzBb';
  const category = 'Livres';
  
  const res = await request(app).get(`/userLibrary/${token}/${category}`);

 expect(res.statusCode).toBe(200);
 expect(res.body).toEqual([
  {
    "_id": "6895a73b5c4e75408b6a34cf",
    "user": "689367637d929ea2fcdc2fdc",
    "book": {
      "_id": "6895a7215c4e75408b6a34cb",
      "title": "Hellraiser",
      "synopsis": "Il avait enfin résolu le puzzle de la boîte de Lemarchand. Il se tenait sur le seuil d'un nouveau monde de sensations exacerbées. D'ici quelques instants, les Cénobites - qui ont passé l'éternité à la recherche de la sensualité ultime - seraient là. Ils allaient pouvoir lui révéler les secrets les plus sombres qui le transformeraient pour toujours. Mais avec les plaisirs les plus exquis viendront une douleur sans pareille. Afin d'échapper à ses tortionnaires, et de retourner dans son monde, il allait avoir besoin de l'aide de sa belle-sœur, Julia, la femme qui l'aimait. Mais par-dessus tout, il allait avoir besoin de sang...",
      "author": "Clive Barker",
      "isbn": "9782352940142",
      "note": null,
      "avis": null,
      "cover": null,
      "__v": 0
    },
    "category": "Livres",
    "__v": 0
  }
]);
});