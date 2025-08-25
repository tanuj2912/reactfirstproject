const HeroSection = () =>{
    return(
        <main className="hero container">
            <div className="hero-content">
                <h1>YOUR FEET DESERVE THE BEST</h1>
                <p>YOUR FEET DESERVE THE BEST AND WE'RE HERE TO HELP YOUR WITH OUR SHOES. YOUR FEET DESERVE THE BEST AND WE'RE HERE TO HELP TO HELP YOU WITH OUR SHOES.</p>

                <div className="hero-btn" >
                    <button>Shop Now</button>
                    <button className="secondary-btn">Category</button>
                </div>

                <div className="shopping">
                    <p>Also Available On</p>

                    <div className="brand-icon">
                        <img src="./public/amazon.png" alt="" />
                         <img src="./public/flipkart.png" alt="" />
                    </div>
                </div>


            </div>


            <div className="her0-image">
                 <img src="./public/hero-image.png" alt="" />
            </div>
        </main>
    );
};

export default HeroSection;