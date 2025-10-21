import Logo from './logo';
import Navbar from './navbar';
import Langs from './langs';
import Lang from "@/app/lib/lang"
import axios from '@/app/lib/api';
import './style.css';


export default async function Header() {

    const lang = await Lang();
    const ResLogo = (await axios.get('logo')).data;
    const ResNavbar = (await axios.get(`navbar?lang=${lang}`)).data;
    const ResLangs = (await axios.get(`lang`)).data;

    return (
        <header className='header'>
            <Logo logo={ResLogo} />
            <Navbar navbar={ResNavbar} />
            <Langs langs={ResLangs} currentLang={lang} />
        </header>
    )
}
