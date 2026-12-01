import c5 from "../assets/images/c5.png"
import c6 from "../assets/images/c6.png"
import c7 from "../assets/images/c7.png"
import c8 from "../assets/images/c8.png"

function Transform() {
  return (
    <div class="box">
      <div class="box__1">
        <img src={c5} alt="course1" />
        <div class="box__4__s1">
          <h4>Digital Marketing Mega Course For 2026 | 104 Courses in 1</h4>
          <p>Semmozhi selvam SP</p>
        </div>
        <div class="box__4__s2">
          <p class="best__seller">Bestseller</p>
          <p class="star_r">★ 4.5</p>
          <p class="rating">970 ratings</p>
        </div>
        <div class="box__4__s3">
          <p class="price">₹569.00 </p>
          <del class="del_price">₹799.00</del>
        </div>
      </div>
      <div class="box__2">
        <img src={c6} alt="course1" />
        <div class="box__4__s1">
          <h4>[NEW] AWS Certified Cloud Practitioner 2026 (CLF-C02)</h4>
          <p>Manoj N</p>
        </div>
        <div class="box__4__s2">
          <p class="best__seller">Bestseller</p>
          <p class="star_r">★ 4.6</p>
          <p class="rating">1,156 ratings</p>
        </div>
        <div class="box__4__s3">
          <p class="price">₹549.00 </p>
          <del class="del_price">₹799.00</del>
        </div>
      </div>
      <div class="box__3">
        <img src={c7} alt="course1" />
        <div class="box__4__s1">
          <h4>Machine Learning, Data Science & AI Engineering with Python</h4>
          <p>Sri Ranganathan T</p>
        </div>
        <div class="box__4__s2">
          <p class="best__seller">Premium</p>
          <p class="star_r">★ 4.7</p>
          <p class="rating">36,796 ratings</p>
        </div>
        <div class="box__4__s3">
          <p class="price">₹529.00 </p>
          <del class="del_price">₹4,469.00</del>
        </div>
      </div>
      <div class="box__4">
        <img src={c8} alt="course1" />
        <div class="box__4__s1">
          <h4>Microsoft Excel: Beginner to Advanced in 2026!</h4>
          <p>Sathiya V</p>
        </div>
        <div class="box__4__s2">
          <p class="best__seller">Bestseller</p>
          <p class="star_r">★ 4.7</p>
          <p class="rating">323 ratings</p>
        </div>
        <div class="box__4__s3">
          <p class="price">₹529.00 </p>
          <del class="del_price">₹799.00</del>
        </div>
      </div>
    </div>
  )
}

export default Transform