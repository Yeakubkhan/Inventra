import { useState } from "react";
import SearchBar from "../common/SearchBar";
import Modal from "../common/Modal";
import Button from "../common/Button";
import Pagination from "../common/Pagination";
import Dropdown from "../common/Dropdown";
import {
    Eye,
    SquarePen,
    Trash,
} from "lucide-react";

export default function AddPage() {
    const [searchQuery, setSearchQuery] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 8;
    const products = [
        { id: 1, name: "Laptop", detail: "HP Elitebook 840g6", price: 35000, contity: 21 },
        { id: 2, name: "Phone", detail: "Infinix Hot 50 Pro", price: 19000, contity: 25 },
        { id: 3, name: "LIght", detail: "Superstar Light", price: 340, contity: 45 },
        { id: 4, name: "Table", detail: "RFL Plastik Table", price: 3300, contity: 23 },
        { id: 5, name: "Charger", detail: "Sumsung Master Copy", price: 300, contity: 12 },
        { id: 6, name: "Pad", detail: "VIP Pad", price: 35, contity: 17 },
        { id: 7, name: "Laptop", detail: "HP Elitebook 840g6", price: 35000, contity: 21 },
        { id: 8, name: "Phone", detail: "Infinix Hot 50 Pro", price: 19000, contity: 25 },
        { id: 9, name: "LIght", detail: "Superstar Light", price: 340, contity: 45 },
        { id: 10, name: "Table", detail: "RFL Plastik Table", price: 3300, contity: 23 },
        { id: 11, name: "Charger", detail: "Sumsung Master Copy", price: 300, contity: 12 },
        { id: 12, name: "Pad", detail: "VIP Pad", price: 35, contity: 17 },
    ];

    // আগে ফিল্টার করুন
    const query = searchQuery.toLowerCase();

    const filteredProducts = products.filter(
        (product) =>
            product.name.toLowerCase().includes(query) ||
            product.price?.toString().includes(query)
    );

    // ফিল্টার করা ডেটার ওপর ভিত্তি করে পেজ হিসাব করুন
    const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const paginatedProducts = filteredProducts.slice(startIndex, startIndex + itemsPerPage);

    // সার্চ করার সময় পেজ নম্বর ১-এ রিসেট করার ফাংশন
    const handleSearch = (e) => {
        setSearchQuery(e.target.value);
        setCurrentPage(1);
    };
    // ১. মডাল খোলা বা বন্ধ রাখার জন্য নতুন স্টেট
    const [isModalOpen, setIsModalOpen] = useState(false);


    const handleAddProduct = (e) => {
        e.preventDefault();
        // এখানে নতুন প্রোডাক্ট সেভ করার কোড লিখবেন
        setIsModalOpen(false); // সাবমিট হলে মডাল বন্ধ হবে
    };

    return (
        <div className="p-6">
            {/* ২. সার্চবার এবং মডাল খোলার বাটন পাশাপাশি রাখা হয়েছে */}
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="p-6">
                    <SearchBar
                        value={searchQuery}
                        onChange={handleSearch}
                        placeholder="Search products..."
                    />
                </div>
                <Button onClick={() => setIsModalOpen(true)}>+ Add Product</Button>
            </div>
            <div className="px-10 py-4 border border-black">
                <h2 className="text-xl text-black font-bold pb-4">All Products Page</h2>
                <div className="overflow-x-auto text-black">
                    <table className="table">
                        {/* head */}
                        <thead className="text-black bg-blue-200">
                            <tr>
                                <th>Name</th>
                                <th>Detail</th>
                                <th>Price</th>
                                <th>Contity</th>
                                <th>Photo</th>
                                <th>Action</th>

                            </tr>
                        </thead>
                        <tbody>
                            {paginatedProducts.map((product) => (
                                <tr key={product.id}>
                                    <th>{product.name}</th>
                                    <td>{product.detail}</td>
                                    <td>{product.price}</td>
                                    <td>{product.contity}</td>
                                    <td>not found!</td>
                                    <td className="flex gap-4">
                                        <Dropdown items={[
                                            { label: <Button size="mn" variant="secondary"><Eye /> View</Button> },
                                            { label: <Button size="mn" ><SquarePen /> Edit</Button> },
                                            { label: <Button size="mn" variant="danger"><Trash /> Delete</Button> },
                                        ]} />

                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={setCurrentPage}
                />
            </div>

            {/* ৪. Modal কম্পোনেন্ট যুক্ত করা হলো */}
            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title="Add New Product"
                size="md"
            >
                <form onSubmit={handleAddProduct} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700">
                            Product Name
                        </label>
                        <input
                            type="text"
                            required
                            placeholder="Enter product name..."
                            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-[#164e63]"
                        />
                    </div>

                    <div className="flex justify-end gap-2 pt-2">
                        <button
                            type="button"
                            onClick={() => setIsModalOpen(false)}
                            className="rounded-lg border border-slate-300 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="rounded-lg bg-[#164e63] px-4 py-2 text-sm text-white hover:bg-[#164e63]/90"
                        >
                            Save
                        </button>
                    </div>
                </form>
            </Modal>
        </div>
    );
}
