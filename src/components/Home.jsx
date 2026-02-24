import React, { useEffect } from 'react';
import { fetchUsers } from '../redux/Users/userSlice';
import { useDispatch, useSelector } from 'react-redux';

const Home = () => {
  const { users, loading, error } = useSelector((state) => state.users)
  console.log("users", users, loading)
  const dispatch = useDispatch()
  // useEffect(() => {
  //   dispatch(fetchUsers())
  // }, [dispatch])

  return <div className='ui raised very padded text container segment blue inverted' style={{ marginTop: "80px" }}>
    <button type='button' onClick={() => dispatch(fetchUsers())}>fetch</button>
    <div className='ui header'></div>
    <p className='ui text'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Excepturi sapiente quam dicta accusamus tenetur vel? Recusandae, ipsam laboriosam nobis quas cupiditate tenetur, velit, maxime vitae natus pariatur fugiat aliquam ratione!</p>
  </div>
}

export default Home;