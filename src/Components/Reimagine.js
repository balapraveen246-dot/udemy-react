import c9 from "../assets/images/c9.png"
import c10 from "../assets/images/c10.png"
import c11 from "../assets/images/c11.png"

function Reimagine(){
  return(
    <div>
    <div class="box_career_hp">
      <h1 class="box_career_h">Ready to reimagine your career?</h1>
      <p>Get the skills and real-world experience employers want with Career Accelerators.</p>
    </div>
    <div class="box_career">
      <div class="box__1_c9">
        <img src={c9} alt="course1"/>
        <div class="box__4__s1">
          <h4>Cloud Engineer</h4>
        </div>
        <div class="box__4__s2">
          <p class="star_r_career">★ 4.7</p>
          <p class="rating_career">332k ratings</p>
          <p class="Total_hr">29 Total hours</p>
        </div>
      </div>
      <div class="box__2_c10">
        <img src={c10} alt="course1"/>
        <div class="box__4__s1">
          <h4>Data scientist</h4>
        </div>
        <div class="box__4__s2">
          <p class="star_r_career">★ 4.5</p>
          <p class="rating_career">228k ratings</p>
          <p class="Total_hr">47.1 Total hours</p>
        </div>
      </div>
      <div class="box__3_c11">
        <img src={c11}alt="course1"/>
        <div class="box__4__s1">
          <h4>Digital Marketer</h4>
        </div>
        <div class="box__4__s2">
          <p class="star_r_career">★ 4.6</p>
          <p class="rating_career">4k ratings</p>
          <p class="Total_hr">28.4 Total hours</p>
        </div>
      </div>
    </div>
  </div>
  )
}

export default Reimagine