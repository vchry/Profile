import { memo } from 'react';
import PeepCrowd from '../PeepCrowd';
import Hello from '../hello/hello';
import Im from '../im/im';

import './hero.css'

const Hero = () => {
  return (
    <div className='hero'>
      <Hello className="hello" />
      <Im className="im"/>
      <PeepCrowd className="peepcrowd"/>
    </div>
  );
};

export default memo(Hero);