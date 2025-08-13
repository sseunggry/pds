import type { Meta, StoryObj } from '@storybook/html';

import { fn } from '@storybook/test';

import type { ButtonProps } from './Button';
import { createButton } from './Button';

// More on how to set up stories at: https://storybook.js.org/docs/writing-stories#default-export
const meta = {
  title: 'Example/Button',
  tags: ['autodocs'],
  render: (args) => {
    // You can either use a function to create DOM elements or use a plain html string!
    // return `<div>${label}</div>`;
    return createButton(args);
  },
  argTypes: {
    label: { control: 'text' },
    disabled: { control: 'boolean' },
    onClick: { action: 'onClick' },
    hierarchy: {
      control: { type: 'select' },
      options: ['primary', 'secondary', 'tertiary', 'text'],
    },
    size: {
      control: { type: 'select' },
      options: ['small', 'medium', 'large'],
    },
    iconOnly: {
      control: 'boolean',
      description: '<strong>아이콘만 있음</strong>',
    },
    icon: {
      control: 'text',
      description: '<strong>아이콘과 텍스트를 함께 사용</strong> <br> 아이콘 class명을 입력하세요 (예: ico-sch)',
    },
  },
  // Use `fn` to spy on the onClick arg, which will appear in the actions panel once invoked: https://storybook.js.org/docs/essentials/actions#action-args
  args: { onClick: fn() },
} satisfies Meta<ButtonProps>;

export default meta;
type Story = StoryObj<ButtonProps>;

// 예시
export const Default: Story = {
  args: {
    hierarchy: 'primary',
    label: '버튼',
  },
};
export const TextWithIcon: Story = {
  args: {
    hierarchy: 'text',
    label: '아이콘버튼',
    icon: 'ico-sch',
  },
};
export const IconOnly: Story = {
  args: {
    label: '아이콘버튼',
    iconOnly: true,
    icon: 'ico-angle up',
  },
};
