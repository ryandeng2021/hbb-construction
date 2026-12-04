export default function MaterialShowroomEntry() {
  return <section className="material-entry" aria-labelledby="material-entry-title">
    <div>
      <p className="eyebrow">MATERIALS &amp; FINISHES</p>
      <h2 id="material-entry-title">Custom finishes.<br />Lower material costs.</h2>
      <p>Through custom sourcing from China, HBB construction clients can access selected premium materials at prices below comparable U.S. retail options.</p>
      <p className="saving"><strong>$85,700</strong> illustrative material savings on a 2,500 sq. ft. custom home.</p>
      <a href="/showroom/">Explore the HBB Showroom</a>
      <small>Based on an illustrative material package. Actual costs and savings vary by project.</small>
    </div>
    <a href="/showroom/" aria-label="Explore materials and finishes"><img src="/showroom/assets/cover-bathroom.png" alt="Walnut cabinetry and dark stone in a contemporary bathroom" loading="lazy" /></a>
    <style jsx>{`
      .material-entry{max-width:1600px;margin:auto;padding:70px 6vw;display:grid;grid-template-columns:.9fr 1.1fr;gap:70px;align-items:center;background:white;color:#242c27;font-family:'Cormorant Garamond',Georgia,serif}
      .eyebrow{font-size:13px;letter-spacing:.13em;color:#72766e;margin:0 0 20px}
      h2{font-family:inherit;font-size:clamp(34px,3.2vw,54px)!important;line-height:1.15;font-weight:600;color:#242c27!important;margin:0 0 22px}
      p{font-size:19px;line-height:1.7;color:#6c7067;margin:0 0 22px}
      .saving{font-size:18px;border-top:1px solid #e1e4e1;padding-top:20px}
      strong{font-size:31px;color:#52624c;font-weight:600;margin-right:7px}
      div>a{display:inline-block;background:#242c27;color:white!important;padding:12px 25px;font-size:18px;text-decoration:none}
      small{display:block;font-size:14px;color:#72766e;line-height:1.6;margin-top:15px}
      img{display:block;width:100%;aspect-ratio:1.25;object-fit:cover}
      @media(max-width:800px){.material-entry{grid-template-columns:1fr;gap:30px;padding-block:45px}img{aspect-ratio:1.5}}
    `}</style>
  </section>;
}
