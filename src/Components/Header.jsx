import 'boxicons/css/boxicons.min.css';

const Header = () => {

    // Function to toggle the mobile menu
    const toggleMobileMenu = () => {
        // Get the mobile menu element and toggle its visibility
        const mobileMenu = document.getElementById('mobileMenu');
        // If the menu is hidden, show it; if it's visible, hide it
        if (mobileMenu.classList.contains('hidden')) {
            mobileMenu.classList.remove('hidden');
        } else {
            mobileMenu.classList.add('hidden');
        }
    };
    return (
        <header className="flex flex justify-between items-center py-4 p-x lg:px-20">
            <h1 data-aos="fade-down"
     data-aos-easing="linear"
     data-aos-duration="1500" className="text-3xl md:text-4xl lg:text-5xl font-light m-0">
                MD DILKASH
            </h1>
            {/* Destop Navigation*/}
            <nav className="hidden md:flex items-center gap-12">
                <a data-aos="fade-down"
     data-aos-easing="linear"
     data-aos-duration="1000" className="text-base tracking-wider transition-color
            hover:text-gray-300 z-50" href="#">COMPANY</a>

                <a data-aos="fade-down"
     data-aos-easing="linear"
     data-aos-duration="1500" className="text-base tracking-wider transition-color
            hover:text-gray-300 z-50" href="#">FEATURES</a>
                <a data-aos="fade-down"
     data-aos-easing="linear"
     data-aos-duration="2000" className="text-base tracking-wider transition-color
            hover:text-gray-300 z-50" href="#">RESOURCES</a>
                <a  data-aos="fade-down"
     data-aos-easing="linear"
     data-aos-duration="2500"className="text-base tracking-wider transition-color
            hover:text-gray-300 z-50" href="#">DOCS</a>
            </nav>
            <button className="hidden md:block bg-[#a7a7a7] text-black py-3
        px-8 rounded-full border-none font-medium transition-all 
        duration-500 hover:bg-white cursor-pointer z-50">
                SIGN IN
            </button>
            {/* Mobile Navigation */}
            <button onClick={toggleMobileMenu} className='md:hidden text-3xl p-2 z-50'>
                <i className='bx bx-menu'></i>
            </button>
            {/* Mobile  Menu */}
            <div id='mobileMenu' className=' hidden fixed top-16 botton-0 right-0
            left-0 p-5 md:hidden z-40 bg-block bg-opacity-70
            backdrop-blur-md'>
                <nav className='flex flex-col gap-6 items-center'>
                    <a className="text-base tracking-wider transition-color
            hover:text-gray-300 z-50" href="#">COMPANY</a>

                    <a className="text-base tracking-wider transition-color
            hover:text-gray-300 z-50" href="#">FEATURES</a>
                    <a className="text-base tracking-wider transition-color
            hover:text-gray-300 z-50" href="#">RESOURCES</a>
                    <a className="text-base tracking-wider transition-color
            hover:text-gray-300 z-50" href="#">DOCS</a>
                </nav>
            </div>
        </header>
    )
}

export default Header