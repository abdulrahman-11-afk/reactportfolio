import Image from "next/image";
import React from "react";

const Project = () => {
    return (
        <section
            className="flex flex-col items-center justify-center pt-16 pb-16 bg-[#0a0a0a]"
            id="projects"
        >
            <h2 className="text-3xl font-bold text-[#00bcd4] mb-12">My Projects</h2>

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 max-w-6xl w-full px-6">
                <div className="bg-[#1a1a1a] rounded-2xl shadow-lg p-4 hover:scale-105 transition-transform duration-300">
                    <Image src="/images/cart.jpg" alt="Ecommerce" className="rounded-lg w-full object-cover" width={300} height={200}/>
                    <h3 className="text-[#00bcd4] text-xl mt-4 font-semibold">
                        Ecommerce Website
                    </h3>
                    <a href="https://cart-one-chi.vercel.app/"  className="inline-block mt-3 px-4 py-2 bg-[#00bcd4] text-black rounded-lg font-medium hover:bg-[#00acc1] transition-colors">
                        View Project
                    </a>
                </div>
                <div className="bg-[#1a1a1a] rounded-2xl shadow-lg p-4 hover:scale-105 transition-transform duration-300">
                    <Image src="/images/calc.png" alt="Calculator" className="rounded-lg w-full object-cover" width={300} height={200}/>
                    <h3 className="text-[#00bcd4] text-xl mt-4 font-semibold">
                        Calculator
                    </h3>
                    <a href="https://calculator-bay-one-47.vercel.app/"  className="inline-block mt-3 px-4 py-2 bg-[#00bcd4] text-black rounded-lg font-medium hover:bg-[#00acc1] transition-colors" >
                        View Project
                    </a>
                </div>
                <div className="bg-[#1a1a1a] rounded-2xl shadow-lg p-4 hover:scale-105 transition-transform duration-300">
                    <Image src="/images/expense.png" alt="Expense Manager" className="rounded-lg w-full object-cover" width={300} height={200} />
                    <h3 className="text-[#00bcd4] text-xl mt-4 font-semibold">
                        Expense Manager
                    </h3>
                    <a href="https://expensemanager-lilac.vercel.app/" className="inline-block mt-3 px-4 py-2 bg-[#00bcd4] text-black rounded-lg font-medium hover:bg-[#00acc1] transition-colors">
                        View Project
                    </a>
                </div>
                <div className="bg-[#1a1a1a] rounded-2xl shadow-lg p-4 hover:scale-105 transition-transform duration-300">
                    <Image src="/images/banking.jpg" alt="Modern Bank App" className="rounded-lg w-full object-cover" width={300} height={200} />
                    <h3 className="text-[#00bcd4] text-xl mt-4 font-semibold">
                        Modern Bank App
                    </h3>
                    <a href="https://abdulrahman-11-afk.github.io/mybankapp/" className="inline-block mt-3 px-4 py-2 bg-[#00bcd4] text-black rounded-lg font-medium hover:bg-[#00acc1] transition-colors" >
                        View Project
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Project;
