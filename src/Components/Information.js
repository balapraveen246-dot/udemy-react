import a2 from "../assets/images/a2.png"

function Information() {
  return (
    <div class="card_2">
      <div class="card_2_s1">
        <h1 class="card_2_s1_h1">Build your career with a Personal Plan subscription</h1>
        <p class="card_2_s1_p1">Subscribers save an average of ₹4,000+ in their first month, stop paying per course. Join
          5 lakh+ learners,
          starting at ₹500/month.</p>
        <div class="card_2_s1_1">
          <table class="card_2_table">
            <tr>
              <td class="card_2_table_data">
                {/* <i class="fa-solid fa-star" style="color: rgb(255, 212, 59);"></i> */}
              </td>
              <td class="card_2_table_data">Get access to 28,000+ top-rated courses</td>
              <td class="card_2_table_data">
                {/* <i class="fa-regular fa-credit-card" style="color: #dedb08;"></i> */}
              </td>
              <td class="card_2_table_data">Dev, IT, Business, Design and 50+ more topics</td>
            </tr>
            <tr>
              <td>
                {/* <i class="fa-solid fa-lightbulb" style="color: rgb(255, 212, 59);"></i> */}
              </td>
              <td class="card_2_table_data">Learn from 9,000+ expert instructors</td>
              <td>
                {/* <i class="fa-solid fa-trophy" style="color: rgb(255, 212, 59);"></i>  */}
              </td>
              <td class="card_2_table_data">Certification prep for AWS, Microsoft, PMI, and more</td>
            </tr>
          </table>
        </div>
        <button class="card_2_btn">Sudscribe now</button>
        <p class="card_2_lm">Learn more</p>
      </div>
      <div>
        <img class="card_2_img" src={a2} alt="card_2_img" />
      </div>
    </div>
  )
}

export default Information