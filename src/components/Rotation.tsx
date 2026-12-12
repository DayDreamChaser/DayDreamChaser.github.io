import React, {useState} from 'react';

export default function Rotation() {
  const [angle, setAngle] = useState(30);
  const radians = angle * Math.PI / 180;
  const x = Math.cos(radians);
  const y = Math.sin(radians);
  const format = (value: number) => (Math.round(value * 100) / 100).toFixed(2);

  return (
    <figure className="rotation">
      <svg viewBox="-120 -120 240 240" fill="none" role="img" aria-label={`基向量逆时针旋转 ${angle} 度`}>
        <circle r="95" stroke="var(--line)"/>
        <path d="M-114 0H114m-4 -3 4 3 -4 3M0 114V-114m-3 4 3 -4 3 4" stroke="var(--ifm-color-content-secondary)"/>
        <g transform={`rotate(${-angle})`} stroke="var(--ifm-color-primary)" strokeWidth="2.5">
          <path d="M0 0H95m-8 -4 8 4 -8 4"/>
          <path d="M0 0V-95" strokeDasharray="5 4"/>
          <path d="M-4 -87 0 -95 4 -87"/>
        </g>
      </svg>
      <figcaption>
        <label htmlFor="rotation-angle">旋转角度　{angle}°</label>
        <input id="rotation-angle" type="range" min="-180" max="180" value={angle}
          onChange={event => setAngle(Number(event.target.value))}/>
        <output htmlFor="rotation-angle">
          第一列　({format(x)}, {format(y)})<br/>
          第二列　({format(-y)}, {format(x)})
        </output>
      </figcaption>
    </figure>
  );
}
