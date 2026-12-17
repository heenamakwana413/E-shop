import React from "react";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <>
      <section id="about">
        <div className="container d-lg-flex justify-content-between align-items-center mb-4 mt-3">
          <h1>About</h1>
          <nav
            style={{ "--bs-breadcrumb-divider": "'>'" }}
            aria-label="breadcrumb"
          >
            <ol className="breadcrumb">
              <li className="breadcrumb-item">
                <Link to="/">Home</Link>
              </li>
              <li className="breadcrumb-item active" aria-current="page">
                About
              </li>
            </ol>
          </nav>
        </div>

        <div className="container">
          <span className="bg-body-secondary text-secondary rounded-pill w-25">
            <i className="fa-solid fa-circle-info"></i>
            About Us
          </span>
          <div className="row">
            <div className="col-lg-6 col-12">
              <h2>Nemo enim ipsam voluptatem quia voluptas aspernatur</h2>
              <p>
                Temporibus autem quibusdam et aut officiis debitis aut rerum
                necessitatibus saepe eveniet ut et voluptates repudiandae sint
                et molestiae non recusandae.
              </p>
            </div>

            <div className="col-lg-6 col-12">
              <p>
                Itaque earum rerum hic tenetur a sapiente delectus, ut aut
                reiciendis voluptatibus maiores alias consequatur aut
                perferendis doloribus asperiores repellat.
              </p>

              <p>
                Amet eos ut. Officiis soluta ab id dolor non sint. Corporis
                omnis consequatur quisquam ex consequuntur quo omnis. Quo
                eligendi cum. Amet mollitia qui quidem dolores praesentium quasi
                ut et.
              </p>
            </div>
          </div>

          <div className="row mt-3 gy-2">
            <div className="col-lg-4 col-12 col-md-3">
              <div className="features-box">
                <div className="icon-box fs-5 p-3">
                  <i className="fa-brands fa-openai"></i>
                </div>
                <h4>At vero eos</h4>
                <p>
                  Nam libero tempore, cum soluta nobis est eligendi optio cumque
                  nihil impedit quo minus id quod maxime placeat.
                </p>
              </div>
            </div>

            <div className="col-lg-4 col-12 col-md-3">
              <div className="features-box">
                <div className="icon-box fs-5 p-3">
                  <i className="fa-solid fa-user-shield"></i>
                </div>
                <h4>Sed ut perspiciatis</h4>
                <p>
                  At vero eos et accusamus et iusto odio dignissimos ducimus qui
                  blanditiis praesentium voluptatum deleniti atque.
                </p>
              </div>
            </div>
            <div className="col-lg-4 col-12 col-md-3">
              <div className="features-box">
                <div className="icon-box fs-5 p-3">
                  <i className="fa-solid fa-chart-column"></i>
                </div>
                <h4>Nemo enim ipsam</h4>
                <p>
                  Neque porro quisquam est, qui dolorem ipsum quia dolor sit
                  amet, consectetur, adipisci velit, sed quia non numquam.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
