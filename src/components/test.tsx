export const test = () => {
    const handleSubmit = (event : React.SubmitEvent<HTMLFormElement>)=> {
event.preventDefault()
const form = new FormData (event.target);

const firstName = form.get ("firstName")
const lastName = form.get ("lastName")
const email = form.get ("email")
    }
  return (
    <form onSubmit={handleSubmit}>
      <input type="text" name="firstName" />
      <input type="text" name="lastName" />
      <input type="text" name="email" />
      <button type="submit">Click</button>
    </form>
  );
};
