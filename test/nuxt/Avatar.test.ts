import { describe, it, expect } from 'vitest';
import { mountSuspended } from '@nuxt/test-utils/runtime';
import Avatar from '../../app/components/Avatar.vue';

describe('Avatar', () => {
  it('renders the component', async () => {
    const wrapper = await mountSuspended(Avatar, {
      props: {
        initial: 'A',
      },
    });
    expect(wrapper.exists()).toBe(true);
  });

  it('displays the initial', async () => {
    const wrapper = await mountSuspended(Avatar, {
      props: {
        initial: 'JD',
      },
    });
    expect(wrapper.text()).toContain('JD');
  });

  it('applies the correct background color class', async () => {
    const wrapper = await mountSuspended(Avatar, {
      props: {
        initial: 'A',
        bgColor: 'blue',
      },
    });
    expect(wrapper.classes()).toContain('avatar--blue'); // Assuming BEM-like convention
  });

  it('defaults to gray if no color provided', async () => {
    const wrapper = await mountSuspended(Avatar, {
      props: {
        initial: 'A',
      },
    });
    expect(wrapper.classes()).toContain('avatar--gray');
  });
});
