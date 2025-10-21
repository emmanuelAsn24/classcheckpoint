import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import { Card, Container } from "react-bootstrap";

class App extends React.Component {
  state = {
    person: {
      fullName: "Emmanuel ASN",
      bio: "22 years old, student at GoMyCode",
      imgSrc: "jeune.jpg",
      profession: "Full Stack Developer",
    },
    show: false,
  };

  toggleShow = () => {
    this.setState({ show: !this.state.show });
  };

  render() {
    const cardStyle = {
      width: "18rem",
      borderRadius: "15px",
      overflow: "hidden",
      background: "linear-gradient(135deg, #1E3C72, #2A5298)", // nice blue gradient
      color: "#fff",
      boxShadow: "0 8px 20px rgba(0,0,0,0.5)",
      transition: "transform 0.3s ease, box-shadow 0.3s ease, background 0.5s ease",
      cursor: "pointer",
      textAlign: "center",
    };

    const imgStyle = {
      height: "250px",
      objectFit: "cover",
      width: "100%",
      transition: "transform 0.3s ease",
    };

    const bodyStyle = {
      padding: "15px",
      background: "rgba(0,0,0,0.5)",
      borderTop: "2px solid rgba(255,255,255,0.3)",
    };

    return (
      <Container className="d-flex flex-column align-items-center justify-content-center min-vh-100" style={{ background: "linear-gradient(45deg, #fbc2eb, #a6c1ee)", transition: "background 1s linear" }}>
        <button
          className="mb-4 btn btn-primary"
          onClick={this.toggleShow}
        >
          {this.state.show ? "Hide Profile" : "Show Profile"}
        </button>

        {this.state.show && (
          <Card
            style={cardStyle}
            className="profile-card"
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.08)";
              e.currentTarget.style.boxShadow = "0 12px 30px rgba(0,0,0,0.7)";
              e.currentTarget.style.background =
                "linear-gradient(135deg, #FF416C, #FF4B2B)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.5)";
              e.currentTarget.style.background =
                "linear-gradient(135deg, #1E3C72, #2A5298)";
            }}
          >
            <Card.Img
              variant="top"
              src={this.state.person.imgSrc}
              style={imgStyle}
            />
            <Card.Body style={bodyStyle}>
              <Card.Title style={{ fontSize: "1.5rem", fontWeight: "700" }}>
                {this.state.person.fullName}
              </Card.Title>
              <Card.Text style={{ fontSize: "1rem", lineHeight: "1.4" }}>
                <h5>{this.state.person.bio}</h5>
                <h6>{this.state.person.profession}</h6>
              </Card.Text>
            </Card.Body>
          </Card>
        )}
      </Container>
    );
  }
}

export default App;
