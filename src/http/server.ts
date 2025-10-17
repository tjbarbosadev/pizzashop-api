import Elysia from 'elysia';

const PORT = 3000;

const app = new Elysia();
app.get('/', () => {
  return 'Hello World';
});

app.listen(PORT, () => {
  console.log(`🔥 HTTP server running on http://localhost:${PORT}`);
});
