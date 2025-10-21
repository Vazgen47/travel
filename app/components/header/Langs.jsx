'use client'

export default function Langs({ langs,currentLang}) {
    const changeLang = (code) =>{
    const date = new Date();
        date.setFullYear(date.getFullYear() + 10);
        document.cookie = `lang =${code}; path=/; expires=${date.toUTCString()}`;
        window.location.reload();
    }


  return (
        <div className="language-dropdown">
            <div className="selected-lang">{currentLang}</div>
            <div className="dropdown-menu">
                {
                    langs.map(elem => (
                        <p key = {elem.id} onClick={() => changeLang(elem.code)}> {elem.code}</p>
                    ))
                }
            </div>
        </div>
)
}
