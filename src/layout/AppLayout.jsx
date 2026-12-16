import { useState } from "react";
import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/Container";
import Form from "react-bootstrap/Form";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { Link, Outlet, useNavigate } from "react-router-dom";

const AppLayout = () => {
  const [keyword, setKeyword] = useState("");
  const navigate = useNavigate();
  const searchByKeyword = (event) => {
    event.preventDefault();
    const searchKeyword = keyword.trim();
    const searchParams = new URLSearchParams({ q: searchKeyword });
    navigate(searchKeyword ? `/movies?${searchParams}` : "/movies");
    setKeyword("");
  };
  return (
    <div>
      <Navbar
        expand="lg"
        data-bs-theme="dark"
        style={{ backgroundColor: "#000000" }}
      >
        <Container fluid>
          <img
            width={30}
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjGk5g00BgxAC8aoPmj1DpGgNqKIqt2F2JPvMS1epIOg&s=10"
          />
          <Navbar.Toggle aria-controls="navbarScroll" />
          <Navbar.Collapse id="navbarScroll">
            <Nav
              className="me-auto my-2 my-lg-0"
              style={{ maxHeight: "100px" }}
              navbarScroll
            >
              <Nav.Link as={Link} to="/">
                Home
              </Nav.Link>
              <Nav.Link as={Link} to="/movies">
                movies
              </Nav.Link>
            </Nav>
            <Form className="d-flex" onSubmit={searchByKeyword}>
              <Form.Control
                type="search"
                placeholder="Search"
                className="me-2"
                aria-label="Search"
                value={keyword}
                onChange={(event) => {
                  setKeyword(event.target.value);
                }}
              />
              <Button variant="outline-danger">Search</Button>
            </Form>
          </Navbar.Collapse>
        </Container>
      </Navbar>
      <Outlet />
    </div>
  );
};

export default AppLayout;
