import { RangeSlider, type RangeSliderValue } from '@webf/sprinkles';
import { createSignal } from 'solid-js';

const Start: RangeSliderValue = { start: 25, end: 75 };

export default function Example() {
  const [current, setCurrent] = createSignal(Start);
  const [final, setFinal] = createSignal(Start);

  return (
    <div class='grid w-full max-w-sm gap-3'>
      <RangeSlider
        label='Cookies to buy'
        value={current()}
        onValueChange={setCurrent}
        onValueChangeEnd={setFinal}
      />
      <p class='m-0 text-sm text-foreground-muted'>
        onValueChange: {JSON.stringify(current())}
        <br />
        onValueChangeEnd: {JSON.stringify(final())}
      </p>
    </div>
  );
}
