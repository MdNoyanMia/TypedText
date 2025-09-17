
import React, { useEffect, useRef } from 'react';
import Typed from 'typed.js';


const TypedText = () => {
    const el = useRef(null);
    const typed = useRef(null);

    useEffect(() => {
        typed.current = new Typed(el.current, {
            strings: ['<span style="color: blue">Web Designer</span>  and <span style="color: teal">Frontend Developer</span> with React'],
            typeSpeed: 30,
            backSpeed: 20,
            startDelay: 1200,
            backDelay: 500,
            loop: true,
            loopCount: 10,
            showCursor: false,
            contentType: 'html'
        });
         return () => {
      typed.current.destroy(); // Clean up
    };
  }, []);

        return (
           <span ref={el} style={{ fontSize: '25px' }} />
        )
    }

export default TypedText