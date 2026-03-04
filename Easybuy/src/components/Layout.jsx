import Navbar from './Navbar';

const Layout = ({ children }) => {
  console.log("Layout is rendering...");
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="container mx-auto p-4">
        {/* If this line is missing, the screen stays white */}
        {children} 
      </main>
    </div>
  );
};

export default Layout;