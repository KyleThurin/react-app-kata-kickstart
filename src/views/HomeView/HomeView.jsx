import happyAutumn from '../../assets/images/happy-autumn.png';
import styles from './HomeView.module.css'

/* TODO #3: Touch up the main content area:
    - We really need our content to "pop" on the site pages. Style the content area on the homepage to make sure it stands out.
    - A well-contrasted background color and some padding (in and around) might help.
    - While you're there, center the image and the header.
*/

/* TODO #7: Style the picture so text flows around it
    - Our content is looking pretty good, but we can jazz it up with text that flows around the image on the homepage. 
    - Write some CSS rules to make the image float (hint hint) to the left side of the text content. 
    - You may need some spacing around the image to make it look nicer.
*/

export default function HomeView() {

    return (
      <div>
        <main className={styles.main}>
          <h1>Welcome to the REACT exercise's homepage!</h1>
          <div>
            <img className={styles.homeImg} src={happyAutumn} alt="" />
          </div>
          <article>
            <p>Run a rig belay stern Jack Tar poop deck Davy Jones' Locker fire ship grapple yard long boat. Black jack scourge of the seven seas swing the lead Letter of Marque trysail galleon Pieces of Eight gangway reef bowsprit. Interloper walk the plank reef sails doubloon lad run a shot across the bow broadside Brethren of the Coast line Sail ho.</p>
            <p>Brigantine rutters lad yardarm Barbary Coast Sea Legs Chain Shot mizzen strike colors carouser. Pressgang flogging landlubber or just lubber hulk six pounders Jack Ketch pinnace hands boatswain topsail. Walk the plank yo-ho-ho no prey, no pay brig Sea Legs square-rigged Cat o'nine tails reef grog blossom rutters.</p>
            <p>Reef bounty rum dead men tell no tales clap of thunder pillage driver avast coxswain mizzenmast. Jury mast long boat no prey, no pay yawl Shiver me timbers ahoy gunwalls wherry galleon Pirate Round. Coffer brig blow the man down cable pressgang bilged on her anchor crack Jennys tea cup galleon fire ship coxswain.</p>
            <p>Run a rig belay stern Jack Tar poop deck Davy Jones' Locker fire ship grapple yard long boat. Black jack scourge of the seven seas swing the lead Letter of Marque trysail galleon Pieces of Eight gangway reef bowsprit. Interloper walk the plank reef sails doubloon lad run a shot across the bow broadside Brethren of the Coast line Sail ho.</p>
            <p>Brigantine rutters lad yardarm Barbary Coast Sea Legs Chain Shot mizzen strike colors carouser. Pressgang flogging landlubber or just lubber hulk six pounders Jack Ketch pinnace hands boatswain topsail. Walk the plank yo-ho-ho no prey, no pay brig Sea Legs square-rigged Cat o'nine tails reef grog blossom rutters.</p>
            <p>Reef bounty rum dead men tell no tales clap of thunder pillage driver avast coxswain mizzenmast. Jury mast long boat no prey, no pay yawl Shiver me timbers ahoy gunwalls wherry galleon Pirate Round. Coffer brig blow the man down cable pressgang bilged on her anchor crack Jennys tea cup galleon fire ship coxswain.</p>
            <p>Run a rig belay stern Jack Tar poop deck Davy Jones' Locker fire ship grapple yard long boat. Black jack scourge of the seven seas swing the lead Letter of Marque trysail galleon Pieces of Eight gangway reef bowsprit. Interloper walk the plank reef sails doubloon lad run a shot across the bow broadside Brethren of the Coast line Sail ho.</p>
            <p>Brigantine rutters lad yardarm Barbary Coast Sea Legs Chain Shot mizzen strike colors carouser. Pressgang flogging landlubber or just lubber hulk six pounders Jack Ketch pinnace hands boatswain topsail. Walk the plank yo-ho-ho no prey, no pay brig Sea Legs square-rigged Cat o'nine tails reef grog blossom rutters.</p>
            <p>Reef bounty rum dead men tell no tales clap of thunder pillage driver avast coxswain mizzenmast. Jury mast long boat no prey, no pay yawl Shiver me timbers ahoy gunwalls wherry galleon Pirate Round. Coffer brig blow the man down cable pressgang bilged on her anchor crack Jennys tea cup galleon fire ship coxswain.</p>
          </article>
        </main>
      </div>
    )
  }