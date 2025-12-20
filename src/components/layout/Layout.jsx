import Navbar from './Navbar';
import Footer from './Footer';
import AgeGate from './AgeGate';

const Layout = ({ children }) => {
    return (
        <>
            <AgeGate />
            <Navbar />
            <main style={{ minHeight: '80vh', paddingTop: '80px' }}>
                {children}
            </main>
            <Footer />
        </>
    );
};

export default Layout;
