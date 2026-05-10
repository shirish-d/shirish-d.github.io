import React from 'react';
import { Container, Navbar, Nav, Card, Row, Col } from 'react-bootstrap';

function App() {
  return (
    <>
      {/* Navigation Bar */}
      <Navbar bg="dark" variant="dark" expand="lg">
        <Container>
          <Navbar.Brand href="#home">Shirish Portfolio</Navbar.Brand>
          <Nav className="ms-auto">
            <Nav.Link href="#about">About</Nav.Link>
            <Nav.Link href="#projects">Projects</Nav.Link>
            <Nav.Link href="#contact">Contact</Nav.Link>
          </Nav>
        </Container>
      </Navbar>

      {/* About Section */}
      <Container id="about" className="my-5">
        <h2>About Me</h2>
        <p>
          I am a .NET Developer with 10 years of experience, currently working as a Project Lead.
          Skilled in ASP.NET Core, C#, SQL Server, and cloud solutions. I specialize in building
          scalable applications and leading development teams.
        </p>
      </Container>

      {/* Projects Section */}
      <Container id="projects" className="my-5">
        <h2>Projects</h2>
        <Row>
          <Col md={4}>
            <Card className="mb-4">
              <Card.Body>
                <Card.Title>E-commerce Platform</Card.Title>
                <Card.Text>
                  Led a team of 8 developers to deliver a scalable e-commerce solution using ASP.NET Core and Azure.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="mb-4">
              <Card.Body>
                <Card.Title>Healthcare Management System</Card.Title>
                <Card.Text>
                  Designed and implemented patient data processing workflows, improving efficiency by 35%.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      {/* Contact Section */}
      <Container id="contact" className="my-5">
        <h2>Contact</h2>
        <p>Email: shirish@example.com</p>
        <p><label>LinkedIn:</label>
          <span>
            <a href="https://linkedin.com/in/shirishdeshmukh92" target="_blank" rel="noopener noreferrer">linkedin.com/in/shirishdeshmukh92</a>
          </span>
        </p>
        <p><label>GitHub:</label>
          <span>
            <a href="https://github.com/shirish-d" target="_blank" rel="noopener noreferrer">github.com/shirish-d</a>
          </span>
        </p>
      </Container>
    </>
  );
}

export default App;
