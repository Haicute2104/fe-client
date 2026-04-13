export const getProducts = async () => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/product`, {
    cache: "no-store", // luôn lấy data mới
  });

  if (!res.ok) throw new Error("Failed to fetch");

  return res.json();
};