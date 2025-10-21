import AboutLable from '@/app/components/aboutpage/AboutLable';
import AboutTeam from '@/app/components/aboutpage/AboutTeam';
import Lang from '@/app/lib/lang';
import axios from '@/app/lib/api';
export default async function About() {
    const lang = await Lang();
    const resLable = (await axios.get(`aboutpage_lable?lang=${lang}`)).data[0];
    const resHeading = (await axios.get(`aboutpage_team_heading?lang=${lang}`)).data[0];
    const resTeam = (await axios.get(`aboutpage_team?lang=${lang}`)).data;
  return (
    <div className='About'>
        <AboutLable heading={resLable}/>
        <AboutTeam heading={resHeading} team={resTeam}/>
    </div>
  )
}