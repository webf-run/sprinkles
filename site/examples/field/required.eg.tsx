import { Button, DatePicker, TextField } from '@webf/sprinkles';

export default function Example() {
  return (
    <form
      class='grid w-full max-w-sm justify-items-start gap-4'
      onSubmit={(event) => event.preventDefault()}
    >
      <TextField label='Title' required />
      <DatePicker label='Publish date' required />
      <TextField label='Subtitle' description='Optional.' />
      <Button type='submit'>Save</Button>
    </form>
  );
}
