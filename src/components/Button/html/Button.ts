import '@/assets/scss/component/_button.scss';

export interface ButtonProps {
  hierarchy?: 'primary' | 'secondary' | 'tertiary' | 'text';
  size?: 'small' | 'medium' | 'large';
  label: string;
  spanClass?: string;
  disabled?: boolean;
  icon?: string;
  iconOnly?: boolean;
  onClick?: () => void;
}

/** Primary UI component for user interaction */
export const createButton = ({ hierarchy = 'primary', size = 'large', label, spanClass, disabled = false, icon, iconOnly = false, onClick }: ButtonProps) => {
  const btn = document.createElement('button');
  btn.type = 'button';

  // 버튼안의 모든 텍스트는 span으로 감쌈
  const labelSpan = document.createElement('span');
  labelSpan.innerText = label;
  if (spanClass) {
    labelSpan.className = spanClass;
  } else if (iconOnly) {
    labelSpan.className = 'sr-only';
  }
  btn.appendChild(labelSpan);

  // disabled면 클릭이벤트 처리 안됨
  if (!disabled && onClick) {
    btn.addEventListener('click', onClick);
  }
  if (disabled) {
    btn.disabled = true;
  }

  // 버튼 class 모음
  const classes = ['pds-btn', `${size}`, `${hierarchy}`];
  // class 추가 조건
  // disabled true면 class 추가
  if (disabled) {
    classes.push('disabled');
  } else if (iconOnly) {
    // iconOnly true면 icon class 추가
    classes.push('icon');
  }
  btn.className = classes.join(' ');

  //icon 버튼 설정
  let finalIconClass = icon;

  if (iconOnly && !icon) {
    finalIconClass = 'ico-func'; //icon 기본값이 됨
  }

  if (finalIconClass) {
    const iconEl = document.createElement('i');
    iconEl.className = `svg-icon ${finalIconClass}`;
    btn.appendChild(iconEl);
  }

  return btn;
};
