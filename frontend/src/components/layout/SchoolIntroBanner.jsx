import "./SchoolIntroBanner.css";

import schoolPhoto from "../../assets/images/school-campus.jpg";

function SchoolIntroBanner() {
  return (
    <section
      className="school-intro-banner"
      aria-labelledby="school-banner-title"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.45), rgba(0, 0, 0, 0.45)), url("${schoolPhoto}")`,
      }}
    >
      <div className="school-intro-banner__content">
        <h1 id="school-banner-title">Ms Kim Dung</h1>
        <p>Giáo viên trường THCS Huỳnh Tấn Phát</p>
      </div>
    </section>
  );
}

export default SchoolIntroBanner;
