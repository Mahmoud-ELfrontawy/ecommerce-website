
import { useEffect, useState } from "react";
import { IoMdMenu } from "react-icons/io";
import { IoMdArrowDropdown } from "react-icons/io";
import { Link, useLocation } from "react-router";
import { PiSignInBold } from "react-icons/pi";
import { FaUserPlus } from "react-icons/fa6";
import { v4 as uuidv4 } from 'uuid';
import { FaBars } from "react-icons/fa";
import { IoMdClose } from "react-icons/io";

const NavLinks = [
    { title: "Home", link: "/" },
    { title: "About", link: "/about" },
    { title: "Accessories", link: "/accessories" },
    { title: "Blog", link: "/blog" },
    { title: "Contact", link: "/contact" },
];

function BtmHeader() {
    const location = useLocation();

    const [categories, Setcategories] = useState([]);
    const [isCategoryOpen, SetIsCategoryOpen] = useState(false);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const toggleSidebar = () => {
        setIsSidebarOpen(!isSidebarOpen);
    };

    useEffect(() => {
        SetIsCategoryOpen(false);
    }, [location]);

    useEffect(() => {
        fetch("https://dummyjson.com/products/categories")
            .then((res) => res.json())
            .then((data) => Setcategories(data));
    }, []);

    return (
        <div className="btn-header">
            {/* Bars Icon */}
            <div className="bars">
                <FaBars onClick={toggleSidebar} />
            </div>

            <div className="container flex items-center justify-between">
                <nav className="nav flex items-center">
                    {/* Browse Category */}
                    <div className="category_nav">
                        <div
                            className="category-btn flex items-center"
                            onClick={() => {
                                SetIsCategoryOpen(!isCategoryOpen);
                            }}
                        >
                            <IoMdMenu />
                            <p>Browse Category</p>
                            <IoMdArrowDropdown />
                        </div>

                        <div
                            className={`category_nav_list ${isCategoryOpen ? "active" : ""}`}
                        >
                            {categories.map((category) => (
                                <div className="list" key={uuidv4()}>
                                    <Link to={`category/${category.slug}`}>{category.name}</Link>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Desktop Nav */}
                    <div className="nav_links">
                        {NavLinks.map((item) => (
                            <li
                                className={location.pathname === item.link ? "active" : ""}
                                key={uuidv4()}
                            >
                                <Link to={item.link}>{item.title}</Link>
                            </li>
                        ))}
                    </div>
                </nav>

                {/* Desktop Sign/Login */}
                <div className="sign_register_icon">
                    <Link to="/Login">
                        <PiSignInBold />
                    </Link>
                    <Link to="/Register">
                        <FaUserPlus />
                    </Link>
                </div>
            </div>

            {/* ✅ Sidebar */}
            <div className={`sidebar ${isSidebarOpen ? "active" : ""}`}>
                <div className="close-btn" onClick={toggleSidebar}>
                    <IoMdClose />
                </div>

                {/* Nav Links */}
                <ul className="sidebar_nav_links">
                    {NavLinks.map((item) => (
                        <li
                            className={location.pathname === item.link ? "active" : ""}
                            key={uuidv4()}
                        >
                            <Link to={item.link} onClick={toggleSidebar}>
                                {item.title}
                            </Link>
                        </li>
                    ))}
                </ul>

                {/* Sign/Login Icons */}
                <div className="sidebar_sign_register_icon">
                    <Link to="/Login" onClick={toggleSidebar}>
                        <PiSignInBold />
                    </Link>
                    <Link to="/Register" onClick={toggleSidebar}>
                        <FaUserPlus />
                    </Link>
                </div>
            </div>

        </div>
    );
}

export default BtmHeader;
