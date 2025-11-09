import linkedInLogo from '../../assets/images/linkedin-logo.png';
import styles from './Footer.module.css'

/* TODO #6: Tackle the footer: Part 1

The relationship of the footer to the main content may be wonky (or maybe not?) but if so, we'll fix that later. 
Just focus on styling the footer for now.
    Note: Hmmm… This might be a job for… Oh, Idk… Flexbox or Grid?

● Give the footer a background color with a high contrast, then adjust the font color so it's visible.
● Resize the content so that it fits inside the footer.
● Center the content vertically inside the footer.
    ○ Put the copyright notice to the far left of the footer.
    ○ Put the LinkedIn logo on the far right.
● Add some padding to make it match the site header and main content spacing

*/

export default function SiteFooter() {

    return (
        <footer className={styles.footer}>
            <p>&copy; Web Dev, { new Date().getFullYear() }</p>
            <a href="https://linkedin.com" target="_blank">
                <img className={styles.footerImg} src={linkedInLogo} alt="linkedin-logo" />
            </a>
        </footer>
    )
}