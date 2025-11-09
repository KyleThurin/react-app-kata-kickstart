import { Link } from 'react-router-dom';
import siteLogo from '../../assets/images/site-logo.png';
import styles from './Header.module.css'


/* TODO #4: Style the header:
This header might be easier to wrangle if you utilize Flexbox or Grid…
    - Note: You may have to adjust styles in more than one file.
    
● Assign the header a background color from your global variables so it's easier to see.
● Make it so that the header is the full width of the screen.
● Adjust the height of the header.
● Resize the site logo so it stays in the header.
● Center the header content vertically.
    ○ Put the logo image on the far left of the header.
    ○ Put the navigation on the far right.
● For good measure, throw some padding in there too to make everything line up with
the main content.
*/

export default function SiteHeader() {

    return (
        <header className={styles.header}>
            <div >
                <img className={styles.img} src={siteLogo} />
            </div>

            <nav className={styles.nav}>
                <Link className={styles.navLink} to='/'>Home</Link>
                <Link className={styles.navLink} to='/about'>About Us</Link>
            </nav>
        </header>
    )
}