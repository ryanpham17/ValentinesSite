// Show the invitation and start loading the celebration GIF in the background.
import { useRef } from 'react';
import { Link } from 'react-router';
import snoopyHug from '../assets/snoopy-hug.gif';
import snoopyCuddle from '../assets/snoopy-cuddle.gif';
import NoButton from './NoButton.jsx';

export default function Invitation() {
    // No needs the position of Yes so it can choose a clear spot to land.
    const yesButtonRef = useRef(null);

    return (
        <main>
            <title>Valentine’s Day</title>
            <link rel="prefetch" href={snoopyCuddle} as="image" />
            <h1>WILL YOU BE MY VALENTINE?</h1>
            <img
                src={snoopyHug}
                width="360"
                height="360"
                alt="Snoopy hugging a red heart as little hearts float around him"
            />
            <div className="buttons">
                <Link className="btn" ref={yesButtonRef} to="/yes">
                    YES
                </Link>
                <NoButton yesButtonRef={yesButtonRef} />
            </div>
        </main>
    );
}
