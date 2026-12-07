// client/src/components/common/Loader.jsx
export default function Loader() {
  return (
    <div className="flex justify-center items-center h-64">
      <div className="border-4 border-blue-500 border-dashed rounded-full w-12 h-12 animate-spin"></div>
    </div>
  );
}
