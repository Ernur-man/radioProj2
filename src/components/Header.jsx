import './header.less'
import logo from '../assets/logo.svg'
import { useEffect, useState } from 'react';

function Header(){
    const [activeWindow, setActiveWindow] = useState(false)

   window.addEventListener('click', (el)=>{
    const tag_Name = el.target.className
    if(tag_Name == "layer"){
        setActiveWindow(false)
    }
   })
    
    return (
        <header>

            {
                activeWindow && (
                    <div className='layer'>
                        <article className='modalWindow'>
                            <form>
                                <h2>Отправить заявку</h2>
                                <input type="text" placeholder='Name'/>
                                <input type="text" placeholder='Phone Number'/>
                                <button>Send</button>
                            </form>
                        </article>
                    </div>
                )
            }
            <div className="container">
                <img src={logo} alt="" /> 
                <menu>
                    <li><a href="/">Main</a></li>
                    <li><a href="#about">About us</a></li>
                    <li><a href="#services">Services</a></li>
                    <li><a href="#portfolio">Portfolio</a></li>
                    <li><a href="#contacts">Contacts    </a></li>
                </menu>
                <button onClick={()=>setActiveWindow(true)}>Оставить заявку</button>
            </div>
        </header>
    );
}

export default Header;