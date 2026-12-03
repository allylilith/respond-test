import preview from '../.storybook/preview';
import { Button } from '../components';

const meta = preview.meta({
  title: 'Components/Button',
  component: Button,
  args: { children: 'Connect channel' },
});

export const Primary = meta.story({});
export const Secondary = meta.story({ args: { variant: 'secondary', children: 'Skip for now' } });
export const Ghost = meta.story({ args: { variant: 'ghost', children: 'Learn more' } });
export const Small = meta.story({ args: { size: 'sm' } });
export const Loading = meta.story({ args: { loading: true, children: 'Connecting…' } });
export const Disabled = meta.story({ args: { disabled: true } });
export const FullWidth = meta.story({ args: { fullWidth: true }, parameters: { layout: 'padded' } });
