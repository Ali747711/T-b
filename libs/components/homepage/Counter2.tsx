import React from 'react';

const Counter2 = () => {
    return (
        // CSS fayldagi .counter-section-2 klassi ishlaydi
        <section className="counter-section-2">
            <div className="container-fluid">
                <div className="counter-wrapper-2">
                    
                    {/* 1-element */}
                    <div className="counter-item-2 wow fadeInUp" data-wow-delay=".2s">
                        <div className="counter-content">
                            <h2><span className="count">26</span>+</h2>
                            <p>Years Experiences</p>
                        </div>
                    </div>

                    {/* 2-element */}
                    <div className="counter-item-2 wow fadeInUp" data-wow-delay=".4s">
                        <div className="counter-content">
                            <h2><span className="count">3</span>.6k+</h2>
                            <p>Yearly Customers</p>
                        </div>
                    </div>

                    {/* 3-element */}
                    <div className="counter-item-2 wow fadeInUp" data-wow-delay=".6s">
                        <div className="counter-content">
                            <h2><span className="count">46</span>+</h2>
                            <p>Visitors daily</p>
                        </div>
                    </div>

                    {/* 4-element */}
                    <div className="counter-item-2 wow fadeInUp" data-wow-delay=".8s">
                        <div className="counter-content">
                            <h2><span className="count">56</span>+</h2>
                            <p>Awards & honors</p>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Counter2;