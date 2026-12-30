// Show the celebration and provide a link back to a fresh invitation.
import { Link } from 'react-router';
import snoopyCuddle from '../assets/snoopy-cuddle.gif';

export default function Celebration() {
    return (
        <main>
            <title>February 14</title>
            <h1>BOOYAH!</h1>
            <img
                src={snoopyCuddle}
                width="240"
                height="240"
                alt="Boy Snoopy and girl Snoopy in a pink bow hugging beneath a pulsing heart"
            />
            <p>SEE YOU ON THE 14TH :)</p>
            <p>- RYAN</p>
            <Link className="btn" to="/">BACK</Link>
        </main>
    );
}
