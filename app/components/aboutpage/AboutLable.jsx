import './AboutLable.css'
export default function AboutLable({heading}) {
  return (
    <div className='about-lable'>
        <h3>{heading.title}</h3>
        <p className='descr'>{heading.descr}</p>
    </div>
  )
}