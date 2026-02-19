
import {Link} from 'react-router-dom'
import '../App.css'

function NavComponent() {
  return (
    <div className='flex flex-column justify-start gap-3 text-2xl p-5 font-semibold bg-rose-200  text-pink-900  '>
        <Link to='/'>Home</Link>
        <Link to='/about'>About</Link>
        <Link to='/users'>Users</Link>   
     </div>
  )
}

export default NavComponent