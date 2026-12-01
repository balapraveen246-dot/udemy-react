import b1 from "../assets/images/b1.png"
import b2 from "../assets/images/b2.png"
import b3 from "../assets/images/b3.png"

function Certified(){
  return(
    <div class="Get_certified_box">
    <div class="Get_certified_box_s1">
      <h1 class="Get_certified_box_s1_h1">Get certified and get ahead in your career</h1>
      <p class="Get_certified_box_s1_p">Prep for certifications with comprehensive courses, practice tests, and special
        offers on exam vouchers.</p>
      <h3 class="Get_certified_box_s1_h3">Explore certification and vouchers</h3>
    </div>
    <div class="Get_certified_box_s2">
      <div class="Get_certified_box_s2_img1">
        <img src={b1} alt="CompTIA"/>
        <h3>CompTIA</h3>
        <p>Cloud, Networking, Cybersecurity</p>
      </div>
      <div class="Get_certified_box_s2_img1">
        <img src={b2} alt="AWS"/>
        <h3>AWS</h3>
        <p>Cloud, AI, Coding, Networking</p>
      </div>
      <div class="Get_certified_box_s2_img1">
        <img src={b3} alt="CompTIA"/>
        <h3>CompTIA</h3>
        <p>Project and Program Management</p>
      </div>
    </div>
  </div>
  )
}

export default Certified