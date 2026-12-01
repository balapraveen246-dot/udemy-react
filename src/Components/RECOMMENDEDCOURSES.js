import c1 from "../assets/images/c1.png"
import c2 from "../assets/images/c2.png"
import c3 from "../assets/images/c3.png"
import c4 from "../assets/images/c4.png"

function RECOMMENDEDCOURSES() {
  return (
    <div class="box">
      <div class="box__1">
        <img src={c1} alt="course1" />
        <div class="box__4__s1">
          <h4>AI Engineer Core Track: LLM Engineering, RAG, QLoRA, Agents</h4>
          <p>Akash R</p>
        </div>
        <div class="box__4__s2">
          <p class="best__seller">Bestseller</p>
          <p class="star_r">★ 4.7</p>
          <p class="rating">44,060 ratings</p>
        </div>
        <div class="box__4__s3">
          <p class="price">₹529.00 </p>
          <del class="del_price">₹799.00</del>
        </div>
      </div>
      <div class="box__2">
        <img src={c2} alt="course1" />
        <div class="box__4__s1">
          <h4>ChatGPT & AI Tools - From Beginner to Expert</h4>
          <p>Gothadaraman </p>
        </div>
        <div class="box__4__s2">
          <p class="best__seller">Premium</p>
          <p class="star_r">★ 4.6</p>
          <p class="rating">2112 ratings</p>
        </div>
        <div class="box__4__s3">
          <p class="price">₹569.00 </p>
          <del class="del_price">₹799.00</del>
        </div>
      </div>
      <div class="box__3">
        <img src={c3} alt="course1" />
        <div class="box__4__s1">
          <h4>100 Days of Code™: The Complete Python Pro Bootcamp</h4>
          <p>Kishore M</p>
        </div>
        <div class="box__4__s2">
          <p class="best__seller">Bestseller</p>
          <p class="star_r">★ 4.7</p>
          <p class="rating">38,291 ratings</p>
        </div>
        <div class="box__4__s3">
          <p class="price">₹529.00 </p>
          <del class="del_price">₹4,469.00</del>
        </div>
      </div>
      <div class="box__4">
        <img src={c4} alt="course1" />
        <div class="box__4__s1">
          <h4>AI Engineer Agentic Track: The Complete Agent & MCP Course</h4>
          <p>Saravanan T</p>
        </div>
        <div class="box__4__s2">
          <p class="best__seller">Bestseller</p>
          <p class="star_r">★ 4.7</p>
          <p class="rating">430,491 ratings</p>
        </div>
        <div class="box__4__s3">
          <p class="price">₹529.00 </p>
          <del class="del_price">₹3199.00</del>
        </div>
      </div>
    </div>
  )
}

export default RECOMMENDEDCOURSES