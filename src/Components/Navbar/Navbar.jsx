import { useEffect, useRef, useState } from 'react';
import './Navbar.css'
import AnchorLink from 'react-anchor-link-smooth-scroll'
import menu_open from '../../assets/menu_open.svg'
import menu_close from '../../assets/menu_close.svg'

const links = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'research', label: 'Research' },
  { id: 'experience', label: 'My Roles' },
  { id: 'services', label: 'Services' },
  { id: 'work', label: 'Work' },
  { id: 'contact', label: 'Contact' },
]

const Navbar = () => {
  const [menu, setMenu] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const openMenu = () => { menuRef.current.style.right = "0px"; }
  const closeMenu = () => { menuRef.current.style.right = "-350px"; }

  return (
    <div className={`navbar${scrolled ? ' navbar-scrolled' : ''}`}>
      <AnchorLink href='#home' className='nav-logo' aria-label="Mark Tyson, home">MARK<span className='logo-dot'>.</span>TYSON</AnchorLink>
      <img src={menu_open} onClick={openMenu} alt="Open menu" className='nav-mob-open' />

      <ul ref={menuRef} className='nav-menu'>
        <img className='nav-mob-close' onClick={closeMenu} src={menu_close} alt="Close menu" />
        {links.map((l) => (
          <li key={l.id}>
            <AnchorLink className={`anchor-link${menu === l.id ? ' active' : ''}`} offset={80} href={`#${l.id}`} onClick={() => { setMenu(l.id); closeMenu(); }}>
              {l.label}
            </AnchorLink>
          </li>
        ))}
      </ul>
      <AnchorLink className='nav-connect' offset={80} href='#contact'>Hire Me</AnchorLink>
    </div>
  )
}

export default Navbar
