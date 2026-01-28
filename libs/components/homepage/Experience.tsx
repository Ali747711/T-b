import React from 'react';
import Image from 'next/image';
import { Box, Container } from '@mui/material';

const Choose2 = () => {
    return (
        <section className="choose-us-section section-padding fix">
            {/* Orqa fon rangi CSS orqali beriladi */}
            <div className="container">
                <div className="choose-us-wrapper">
                    <div className="row g-4 align-items-center">
                        
                        {/* LEFT SIDE: TEXT CONTENT */}
                        <div className="col-xl-7 col-lg-6">
                            <div className="choose-us-content">
                                <div className="section-title">
                                    <span className="sub-title wow fadeInUp">Why Choose Us</span>
                                    <h2 className="wow fadeInUp" data-wow-delay=".3s">
                                        Get The Best Travel Experience
                                    </h2>
                                </div>
                                <p className="wow fadeInUp" data-wow-delay=".3s">
                                    There are many variations of passages of available, but the majority have suffered alteration in <br/> some form, by injected humour words which do not look even slightly believable.
                                </p>
                                
                                <div className="choose-us-area">
                                    {/* Chiziq shakli */}
                                    <div className="line-shape">
                                        <Image 
                                            src="/img/line-shape2.png" 
                                            alt="shape" 
                                            width={2} 
                                            height={500} 
                                            style={{ width: 'auto', height: '100%' }}
                                        />
                                    </div>

                                    {/* ITEMS */}
                                    <div className="choose-us-items wow fadeInUp" data-wow-delay=".3s">
                                        <div className="number">01</div>
                                        <div className="content">
                                            <h4>Find and enjoy a Trip that fits Your Lifestyle with your Friends</h4>
                                            <p>Globally productize flexible potentialities via high-payoff markets. Proactively revolutionize parallel growth strategies.</p>
                                        </div>
                                    </div>

                                    <div className="choose-us-items wow fadeInUp" data-wow-delay=".5s">
                                        <div className="number">02</div>
                                        <div className="content">
                                            <h4>Travel With More Confidence</h4>
                                            <p>Globally productize flexible potentialities via high-payoff markets. Proactively revolutionize parallel growth strategies.</p>
                                        </div>
                                    </div>

                                    <div className="choose-us-items wow fadeInUp" data-wow-delay=".7s">
                                        <div className="number">03</div>
                                        <div className="content">
                                            <h4>See What you really Get from us</h4>
                                            <p>Globally productize flexible potentialities via high-payoff markets. Proactively revolutionize parallel growth strategies.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* RIGHT SIDE: IMAGE */}
                        <div className="col-xl-5 col-lg-6 wow fadeInUp" data-wow-delay=".3s">
                            <div className="choose-us-thumb">
                                <Image 
                                    src="/img/kol.jpg" 
                                    className="wow img-custom-anim-left" 
                                    alt="choose us" 
                                    width={828} 
                                    height={620}
                                    style={{ width: '100%', height: 'auto', borderRadius: '20px' }} 
                                />
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
};

export default Choose2;