export default function Hello(args) {
  return (
    <>
      <img src={args.image} alt={args.name} width="120" />
      <h1>{args.name}</h1>
      <h2>Rs. {args.price}</h2>
      <h3>Author: {args.author}</h3>
      <h3>Rating: ⭐ {args.rating}</h3>
    </>
  );
}