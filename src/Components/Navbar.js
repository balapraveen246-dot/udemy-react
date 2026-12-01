function Navbar() {
  return (
    <div className="navbar">
      <div className="navbar__s1">
        <img src="https://frontends.udemycdn.com/frontends-homepage/staticx/udemy/images/v7/logo-udemy.svg" alt="Udemy"
          width="91" height="34" loading="lazy"></img>
      </div>
      <div className="navbar__s2">
        <p className="navbar__s2_E1">Find Courses</p>
        <p className="navbar__s2_E2">Get Certified</p>
        <p className="navbar__s2_E3">Subscribe</p>
      </div>
      <div className="navbar__s3">
        <i className="fa-solid fa-magnifying-glass"></i>
        <input type="text" placeholder="Search for Anything"></input>
      </div>
      <div className="navbar__s4">
        <p className="navbar__s4_E1">Udemy business</p>
        <p className="navbar__s4_E2">Teach on Udemy</p>
        <p className="navbar__s4_E3">My Learning</p>
        {/* <i className="fa-regular fa-heart" style={{ color: 'rgb(0, 0, 0)' }}></i>
      <i className="fa-solid fa-cart-arrow-down" style={{ color: 'rgb(0, 0, 0)' }}></i>
      <i className="fa-regular fa-bell" style={{ color: 'rgb(0, 0, 0)' }}></i> */}
        <button className="navbar__s4_E4">sign up</button>
      </div>
    </div>
  )
}

export default Navbar