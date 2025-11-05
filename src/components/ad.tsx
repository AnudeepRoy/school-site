
import { ArrowForward } from "@mui/icons-material";

export default function Ad () {
    return (
        <div className="ad relative">
            <p>Admission is Open, Grab your seat now <ArrowForward /></p>
            <img 
                className="logo-left"
                alt="logo-left"
                src={'/assets/abstract.svg'}
                loading={'lazy'}
            />
            <img 
                className="logo-right"
                alt="logo-right"
                src={'/assets/abstract.svg'}
                
                loading={'lazy'}
            />
             <img 
                className="globe-left"
                alt="globe-left"
                src={'/assets/design1.svg'}
                loading={'lazy'}
            />
           <img 
                className="globe-right"
                alt="globe-right"
                src={'/assets/design1.svg'}
                loading={'lazy'}
            />
        </div>
    )
}