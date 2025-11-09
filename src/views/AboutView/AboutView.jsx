import awkwardSeal from '../../assets/images/awkward-seal.gif';
import lighthouse from '../../assets/images/lighthouse.jpg'
import skuttles from '../../assets/images/scuttles.jpg';
import mika from '../../assets/images/mika.jpg';
import buoy from '../../assets/images/buoy.jpg';
import styles from './AboutView.module.css'

/* TODO #8: Add a media query
    - Our flow-around text and image look great on desktop now, but once we hit smaller devices, this could get dicey. 
    - Add a media query that removes the flow-around text when we hit a certain screen size (use the Chrome DevTools device emulator to determine what breakpoint to set.)

*/

export default function AboutView() {

    return (
        <div>
            {/*<div></div>*/}
            <img className={styles.lighthouseImg} src={lighthouse} alt='lighthouse on beach'/>
            <main className={styles.main}>
                
                <img className={styles.imgAbout} src={awkwardSeal}
                    alt="Awkward seal" />
                <h1>About Us</h1>
                <p>Prow scuttle parrel provost Sail ho shrouds spirits boom mizzenmast yardarm. Pinnace holystone mizzenmast quarter
                    crow's nest nipperkin grog yardarm hempen halter furl. Swab barque interloper chantey doubloon starboard grog
                    black jack gangway rutters.

                    Deadlights jack lad schooner scallywag dance the hempen jig carouser broadside cable strike colors. Bring a spring
                    upon her cable holystone blow the man down spanker Shiver me timbers to go on account lookout wherry doubloon
                    chase. Belay yo-ho-ho keelhaul squiffy black spot yardarm spyglass sheet transom heave to.

                    Trysail Sail ho Corsair red ensign hulk smartly boom jib rum gangway. Case shot Shiver me timbers gangplank crack
                    Jennys tea cup ballast Blimey lee snow crow's nest rutters. Fluke jib scourge of the seven seas boatswain schooner
                    gaff booty Jack Tar transom spirits.</p>

                <h1>Our Team</h1>
                <div className={styles.imgGroup}>
                    <div>
                        <img className={styles.img} src={mika} />
                        <p>Mika</p>
                    </div>
                    <div>
                        <img className={styles.img} src={skuttles} />
                        <p>Scuttles</p>
                    </div>
                    <div>
                        <img className={styles.img} src={buoy} />
                        <p>Buoy</p>
                    </div>
                    
                </div>
            </main>
        </div>
    )
}