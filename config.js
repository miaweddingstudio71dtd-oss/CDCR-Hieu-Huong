/* config.js - cấu hình dễ chỉnh
   Nếu anh có iframe embed chính xác từ Google Maps (Share > Embed a map),
   paste src vào mapEmbed. Nếu không, mapEmbed để trống và script sẽ
   hiển thị một bản đồ tìm kiếm bằng mapUrl.
*/
const WEDDING_CONFIG = {
  groomName: "Phạm Hiếu    ",
  brideName: " Hoàng Hương ",

  weddingDate: "11/09/2025  12:30:00",
  location: "Chủ nhật, 20/09 Ất Tỵ, Tại nhà trai",

  // link mở ngoài (mở app Google Maps trên điện thoại)
  mapUrl: "https://www.google.com/maps/place/20%C2%B058'12.4%22N+106%C2%B027'31.2%22E/@20.9700985,106.456089,1200m/data=!3m2!1e3!4b1!4m4!3m3!8m2!3d20.9700985!4d106.4586639?entry=ttu&g_ep=EgoyMDI1MTAyMi4wIKXMDSoASAFQAw%3D%3D",

  // link embed hiển thị trực tiếp trong trang
  mapEmbed: "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d5224.518401413705!2d106.456088975255!3d20.970098480664543!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjDCsDU4JzEyLjQiTiAxMDbCsDI3JzMxLjIiRQ!5e1!3m2!1svi!2s!4v1761550557771!5m2!1svi!2s",

  heroImage: "assets/hero-cover.jpg",
  doorLeft: "assets/A.png",
  doorRight: "assets/B.png",

  music: "assets/Music.mp3",

  effectImage: "assets/effect.png",
  effectEnabled: true,

  videoUrl: "https://www.youtube.com/embed/Sa_HfGwsFsY",

  gallery: [
    {src:"assets/g1.jpg"},
    {src:"assets/g2.jpg"},
    {src:"assets/g3.jpg"},
    {src:"assets/g4.jpg"},
    {src:"assets/g5.jpg"},
    {src:"assets/g6.jpg"},
    {src:"assets/g7.jpg"},
    {src:"assets/g8.jpg"},
    {src:"assets/g9.jpg"},
    {src:"assets/g10.jpg"},
	{src:"assets/g11.jpg"},
    {src:"assets/g12.jpg"},
    {src:"assets/g13.jpg"},
    {src:"assets/g14.jpg"},
	{src:"assets/g15.jpg"},
    {src:"assets/g16.jpg"}
  ],

  invitation: {
    groomSide: {
      avatar: "assets/g1.jpg",
      name: "Phạm Hiếu  ",
      parents: "Bố: Phạm Văn thường<br>Mẹ: Lê Thị Ngọc Lan",
      address: "Địa chỉ:Thôn Vang Phan - Xã Lai Khê - Tp Hải phòng"
    },
    brideSide: {
      avatar: "assets/g2.jpg",
      name: "Hoàng Hương ",
      parents: "Bố: Hoàng Văn Nên<br>Mẹ: Hoàng Thị Lý Vân",
      address: "Địa chỉ:Hoàng Tiến - Chí Linh - Hải Phòng  "
    }
  },

  qr: [
    {src: "assets/QR01.jpg", title: "LE THI NGOC LAN ", info: "STK 222333555666 -ACB"}
  ],
};
