import {
  Badge,
  Button,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
} from '@webf/sprinkles';

export default function Example() {
  return (
    <div class='grid w-full gap-4 @md:grid-cols-2'>
      <Card>
        <CardHeader
          title='Beginner ballet'
          description='Saturdays, 10:00 to 11:00'
        >
          <div class='mt-2 flex flex-wrap gap-2'>
            <Badge fillStyle='quiet'>Ages 6 to 9</Badge>
            <Badge variant='positive'>Places left</Badge>
          </div>
        </CardHeader>
        <CardBody class='text-foreground-muted'>
          A gentle start: posture, rhythm and the five positions.
        </CardBody>
        <CardFooter>
          <Button variant='accent'>Book a class</Button>
          <Button variant='secondary' fillStyle='outline'>
            Timetable
          </Button>
        </CardFooter>
      </Card>
      <div class='flex flex-col items-start justify-center gap-4 rounded-2xl bg-surface-inverse p-6 text-foreground-inverse'>
        <p class='m-0 font-heading text-fluid-2xl'>Your first class is free</p>
        <Button variant='highlight'>Claim it</Button>
      </div>
    </div>
  );
}
