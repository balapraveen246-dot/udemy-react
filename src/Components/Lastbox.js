import f1 from "../assets/images/f1.png"

function Lastbox(){
  return(
    <div class="last_box">
    <div class="last_box_img">
      <img src={f1} alt="Udemy"/>
      <p> © 2026 Udemy, Inc.</p>
    </div>
    <div>
      <p class="CBS">Creator Black Swan</p>
    </div>
    <div>
      <p>
        {/* <i class="fa-solid fa-globe" style="color: rgb(255, 255, 255);"></i> */}
       English</p>
    </div>
  </div>
  )
}

export default Lastbox