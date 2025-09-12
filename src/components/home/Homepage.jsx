import React from 'react';
import { Link } from 'react-router-dom';



import tourismvideo from '../../assets/videos/waterfall.mp4';
import './Homepage.css';
function Homepage(){
    return(
        <div className='homepage'>
            <video className='big-video' autoPlay loop muted playsInline>
                <source src={tourismvideo}type="video/mp4" />
                 {/* fallback text */}
                Your browser does not support the video tag.

                
            </video>
            <header className='header'>
                <div className='logo'>🌍Bro&Sis Tours</div>
                <nav>
                    <ul>
                        <li><Link to="/"  >Home</Link></li>
                        <li><Link to="/packages" >Packages</Link></li>
                        <li><Link to="/about" >About</Link></li>
                        <li><Link to="/contact" >Cantact</Link></li>
                    </ul>
                </nav>
            </header>
            <div className='hero-box'>
                <h1>Explore the World with us</h1>
                <p>Find the best Holiday packeges,Tours and destinations with Bro &amp; Sis Tours</p>

                <div className='search-box'>
                    <input type="text" placeholder="Search destinations..." />
                    <button>search</button>
                </div>
                <div className='packages'>
                    <div className='package'>🏔️ Mountains</div>
                    <div className='package'>🏖️ Beaches</div>
                    <div className='package'>🏙️ Cities</div>
                    <div className='package'>🌲 Nature </div>
                </div>
            </div>
            
        </div>
    )
}
export default Homepage;