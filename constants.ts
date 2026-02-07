import { RegionInfo, EcoTip, QuizQuestion } from './types';

export const NAV_LINKS = [
  { id: 'home', label: 'Trang Chủ' },
  { id: 'north', label: 'Miền Bắc' },
  { id: 'central', label: 'Miền Trung' },
  { id: 'south', label: 'Miền Nam' },
  { id: 'quiz', label: 'Thử Thách Xanh' },
  { id: 'protection', label: 'Bảo Vệ Môi Trường' },
] as const;

export const REGIONS_DATA: Record<string, RegionInfo> = {
  north: {
    id: 'north',
    title: 'Miền Bắc - Hùng Vĩ & Thơ Mộng',
    subtitle: 'Khám phá non sông gấm vóc và bề dày lịch sử ngàn năm văn hiến.',
    description: 'Miền Bắc là cái nôi văn hóa của người Việt, nơi sở hữu những cảnh quan thiên nhiên kỳ vĩ nhất. Từ những dãy núi đá vôi tai mèo hiểm trở vùng Tây Bắc, những thửa ruộng bậc thang vàng óng ả, cho đến kỳ quan vịnh biển Hạ Long huyền thoại, tất cả tạo nên một bức tranh thủy mặc lay động lòng người.',
    colorTheme: 'bg-teal-950',
    locations: [
      {
        id: 'halong',
        name: 'Vịnh Hạ Long',
        shortDescription: 'Di sản thiên nhiên thế giới 2 lần được UNESCO công nhận, nơi rồng đáp xuống với hàng nghìn đảo đá vôi kỳ vĩ.',
        imageUrl: 'https://golden-lotus-hotel.s3.ap-southeast-1.amazonaws.com/uploads/2021/04/013d407166ec4fa56eb1e1f8cbe183b9/images1089892_1.jpg',
        highlights: [
            {
                id: 'hl_sungsot',
                name: 'Hang Sửng Sốt',
                imageUrl: 'https://i.postimg.cc/5yn06kPg/Sung-Sot-Cave-3.jpg',
                description: 'Hang động rộng và đẹp bậc nhất Vịnh Hạ Long, nằm trên đảo Bồ Hòn.',
                fullDescription: `Hang Sửng Sốt (Grotte des Surprises) là một trong những hang động lộng lẫy và hoành tráng nhất của Vịnh Hạ Long, nằm ở khu vực trung tâm của Di sản Thế giới.
                
                Hành trình khám phá bắt đầu bằng việc leo 50 bậc đá len lỏi dưới tán lá rừng rậm rạp. Khi bước vào cửa hang, du khách sẽ ngay lập tức bị choáng ngợp bởi không gian rộng lớn được chia làm hai ngăn chính. Ngăn đầu tiên được ví như một nhà hát lớn với trần hang cao vút, được trang trí bằng vô vàn nhũ đá lấp lánh như những chiếc đèn chùm pha lê khổng lồ.
                
                Bước sang ngăn thứ hai qua một lối đi nhỏ, không gian mở ra mênh mông với sức chứa hàng ngàn người. Đây là nơi thiên nhiên thỏa sức điêu khắc nên những hình thù kỳ lạ: từ chú gấu biển, khủng long cho đến cây đa cổ thụ, và đặc biệt là khối đá hình "dương vật" (biểu tượng sinh thực khí) gắn liền với tín ngưỡng phồn thực của người Việt cổ. 
                
                Tại điểm cao nhất của hang là "Vườn Thượng Uyển", nơi có hồ nước ngọt trong vắt, cây cối xanh tươi và nhiều loài chim, khỉ sinh sống. Ánh sáng tự nhiên lọt qua trần hang kết hợp với đèn màu tạo nên khung cảnh huyền ảo như chốn bồng lai tiên cảnh.`,
                subImages: [
                    'https://cdn3.ivivu.com/2022/08/hang-s%E1%BB%ADng-s%E1%BB%91t-v%E1%BB%8Bnh-h%E1%BA%A1-long-ivivu.jpg',
                    'https://kenh14cdn.com/2019/7/20/h7-1563616426567475966609.jpg',
                    'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEinCP3fQmfRcvl3YYUNKAvxCkhqx5Rj9SHw0VkZIYs4xrSlm74t5WEgO6ykdMrIAl9bUlwLhQgGrMfr8cjpJctaAhiMXaiXrF0GBKv7punnz-8Zr77VxncRPrqr6gCiHOIDJazgVwnc8Eg/s1600/thach-nhu-hinh-Duong-Vat-tai-hang-Sung-Sot.jpg'
                ],
                facts: [
                    'Diện tích: Khoảng 10.000 m2.',
                    'Chiều cao trần hang: Có nơi lên tới 30m.',
                    'Năm phát hiện: 1901 bởi người Pháp.',
                    'Vị trí: Đảo Bồ Hòn, trung tâm Vịnh Hạ Long.'
                ],
                activityTip: 'Du khách phải leo 50 bậc đá dốc đứng dưới tán rừng để đến cửa hang, sau đó đi xuống 10 bậc để vào lòng hang. Hành trình tham quan kéo dài khoảng 45-60 phút đi bộ. Nên mang giày thể thao hoặc dép có độ bám tốt để tránh trơn trượt do độ ẩm cao trong hang.'
            },
            {
                id: 'hl_titop',
                name: 'Đảo Ti Tốp',
                imageUrl: 'https://static.vinwonders.com/production/dao-ti-top-banner.jpg',
                description: 'Hòn đảo có bãi tắm vầng trăng khuyết và lầu vọng cảnh ngắm toàn cảnh Vịnh.',
                fullDescription: `Đảo Ti Tốp (Titop Island) là một hòn đảo nhỏ nhưng sở hữu vị trí đắc địa và cảnh quan độc đáo bậc nhất Vịnh Hạ Long. Hòn đảo có bờ dốc đứng một bên và một bãi cát trắng mịn hình vành trăng khuyết ở bên kia.
                
                Tên gọi của đảo gắn liền với sự kiện lịch sử: Ngày 22/11/1962, Chủ tịch Hồ Chí Minh cùng nhà du hành vũ trụ Liên Xô Gherman Titov đã đến thăm đảo. Để ghi dấu tình hữu nghị Việt - Xô, Bác Hồ đã đặt tên cho đảo là Ti Tốp.
                
                Điểm nhấn quan trọng nhất của đảo là Lầu Vọng Cảnh trên đỉnh núi. Để chinh phục đỉnh Ti Tốp, du khách cần vượt qua khoảng 400 bậc thang đá. Dù hành trình khá mệt, nhưng phần thưởng là tầm nhìn Panorama 360 độ tuyệt mỹ ra toàn cảnh Vịnh Hạ Long. Đây là nơi ra đời của hầu hết các bức ảnh quảng bá du lịch Hạ Long kinh điển, nơi bạn thấy được sự hùng vĩ của hàng nghìn đảo đá nhấp nhô trên mặt biển xanh ngọc bích.`,
                subImages: [
                    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTsLnh3vBhr06WYlidZXsiyQ_cJMTJc7y3rw&s',
                    'https://static.vinwonders.com/production/dao-ti-top-1.jpg',
                    'https://static.vinwonders.com/production/dao-ti-top-2.jpg'
                ],
                facts: [
                    'Độ cao đỉnh núi: Khoảng 110m so với mực nước biển.',
                    'Số bậc thang: Khoảng 400 bậc.',
                    'Đặc điểm: Sở hữu bãi tắm duy nhất ở khu vực trung tâm vịnh.',
                    'Lịch sử: Được Bác Hồ đặt tên năm 1962.'
                ],
                activityTip: 'Để lên đỉnh núi, du khách cần chinh phục khoảng 400 bậc thang đá dốc đứng. Thời gian leo lên và xuống mất khoảng 30-40 phút. Sau khi leo núi, bạn có thể tắm biển tại bãi tắm Ti Tốp ngay dưới chân đảo, nơi có dịch vụ cho thuê ghế dù và mô tô nước.'
            }
        ],
        details: {
          overview: 'Vịnh Hạ Long (Quảng Ninh) bao gồm khoảng 1.600 hòn đảo đá vôi lớn nhỏ trên diện tích 1.553 km². Nơi đây được UNESCO hai lần công nhận là Di sản Thiên nhiên Thế giới (năm 1994 về giá trị thẩm mỹ và năm 2000 về giá trị địa chất - địa mạo). Năm 2011, Vịnh Hạ Long được tổ chức New7Wonders bầu chọn là một trong 7 Kỳ quan Thiên nhiên Mới của Thế giới.',
          history: 'Về mặt địa chất, Vịnh Hạ Long là kết quả của quá trình tiến hóa karst kéo dài hơn 500 triệu năm qua các kỷ địa chất (Ordovic, Silua...). Về lịch sử nhân văn, đây là cái nôi của người Việt cổ với các nền văn hóa nổi tiếng: Văn hóa Soi Nhụ (18.000 - 7.000 TCN), Văn hóa Cái Bèo (7.000 - 5.000 TCN) và Văn hóa Hạ Long (5.000 - 3.500 TCN). Nơi đây cũng gắn liền với các chiến công lịch sử chống ngoại xâm trên dòng sông Bạch Đằng Giang lịch sử.',
          ecology: 'Hệ sinh thái Vịnh Hạ Long vô cùng đa dạng, bao gồm: hệ sinh thái rừng kín thường xanh mưa ẩm nhiệt đới trên đảo đá vôi, hệ sinh thái hang động, hệ sinh thái tùng áng (hồ nước mặn trong lòng đảo) và hệ sinh thái rạn san hô ven bờ. Các nhà khoa học đã thống kê được gần 3.000 loài động thực vật, trong đó có nhiều loài đặc hữu quý hiếm như: Cọ Hạ Long, Thiên tuế Hạ Long, Khổ cử đài tím.',
          bestTime: 'Tháng 4 đến tháng 6 là thời điểm lý tưởng cho du khách nội địa thích tắm biển. Tháng 9 đến tháng 11 (mùa thu) là thời điểm đẹp nhất cho du khách quốc tế với trời xanh, nước biếc, không khí mát mẻ và ít mưa bão.',
          travelTips: 'Hãy trải nghiệm ngủ đêm trên du thuyền (Cruise) để ngắm hoàng hôn và bình minh trên vịnh. Chèo thuyền Kayak hoặc đi đò nan thăm làng chài Cửa Vạn là hoạt động không thể bỏ qua để cảm nhận cuộc sống sông nước.',
          ecoMessage: 'Vịnh Hạ Long đang chịu áp lực lớn từ rác thải nhựa (chai lọ, phao xốp) trôi nổi. Hãy là du khách có trách nhiệm: Tuyệt đối không mang chai nhựa dùng một lần lên tàu tham quan và không vứt rác xuống biển.'
        }
      },
      {
        id: 'ninhbinh',
        name: 'Tràng An - Ninh Bình',
        shortDescription: 'Tuyệt tác "Vịnh Hạ Long trên cạn" với hệ thống hang động xuyên thủy và núi đá vôi trầm mặc.',
        imageUrl: 'https://cdn.vntrip.vn/cam-nang/wp-content/uploads/2017/06/Trang-an-ninh-binh-1.jpg',
        highlights: [
            {
                id: 'nb_trangan',
                name: 'Khu du lịch sinh thái Tràng An',
                imageUrl: 'https://xpscntm-asset-6aaa6adb24ad2493.s3.ap-southeast-1.amazonaws.com/4177096526555/Ninh-Binh-Premium-Tour-%2528Hoa-Lu-Tam-Coc-Trang-An-Mua-Cave-Bai-Dinh-Pagoda%2529---1-Day-Tour-98bb62c8-ba0f-4864-ad5f-ffeaf8ff6414.jpeg?tr=q-70,c-at_max,w-1000,h-600',
                description: 'Hệ thống hang động xuyên thủy và các di tích lịch sử triều Đinh - Lê.',
                fullDescription: `Khu du lịch sinh thái Tràng An là trái tim của Di sản thế giới, nơi non nước mây trời hòa quyện tạo nên vẻ đẹp thoát tục. Điểm đặc biệt nhất của Tràng An chính là hệ thống hang động xuyên thủy nối liền các thung lũng ngập nước (gọi là "thung"), tạo thành một trận đồ bát quái liên hoàn, cô lập và bí ẩn.
                
                Du khách sẽ trải nghiệm ngồi trên thuyền nan truyền thống (tối đa 4 người/thuyền), được chèo bởi những người phụ nữ địa phương. Thuyền lướt nhẹ trên dòng sông Sào Khê trong vắt nhìn thấu đáy rong rêu, đi xuyên qua lòng các quả núi.
                
                Hành trình sẽ đưa bạn qua các hang động nổi tiếng như Hang Tối (dài 320m - nơi ánh sáng không lọt vào), Hang Sáng (nơi có nhũ đá óng ánh), Hang Nấu Rượu (tương truyền có mạch nước ngầm dùng để nấu rượu tiến vua). Xen kẽ giữa các hang động là các điểm di tích tâm linh linh thiêng như Đền Trình, Đền Trần (thờ Quý Minh Đại Vương) và Phủ Khống.`,
                subImages: [
                    'https://nhn.1cdn.vn/2023/02/06/ve-dep-thien-duong-trang-an.jpg',
                    'https://ik.imagekit.io/tvlk/blog/2022/12/du-lich-trang-an-2.jpg?tr=q-70,c-at_max,w-1000,h-600',
                    'https://sodulich.ninhbinh.gov.vn/uploads/images/album/trang-an/637336009760959510.jpg'
                ],
                facts: [
                    'Diện tích: 2.168 ha.',
                    'Số lượng hang động: 48 hang động xuyên thủy.',
                    'Di tích: 31 di tích lịch sử, văn hóa.',
                    'Phim trường: Nơi quay bom tấn Kong: Skull Island (2017).'
                ],
                activityTip: 'Có 3 tuyến du lịch đường thủy chính để lựa chọn. Tuyến 1 thiên về hang động (9 hang), Tuyến 2 và 3 cân bằng giữa hang động và các điểm tâm linh/check-in (như Thủy Đình, phim trường Kong Skull Island). Thời gian tham quan khoảng 3 tiếng, hãy mang theo nón lá và kem chống nắng.'
            },
            {
                id: 'nb_mua',
                name: 'Hang Múa',
                imageUrl: 'https://dreamtravel.com.vn/Uploads/images/Thuy%20%20MB%202020/hang%20mua%20nb.jpg',
                description: 'Tiểu Vạn Lý Trường Thành của Việt Nam, điểm ngắm lúa chín đẹp nhất.',
                fullDescription: `Hang Múa thực chất là một quần thể du lịch nằm dưới chân núi Múa, trong khu vực Tam Cốc. Tên gọi bắt nguồn từ truyền thuyết vua Trần khi về vùng Hoa Lư lập Am Thái Vi thường ghé đồi múa này để nghe các cung tần mỹ nữ đàn ca múa hát.
                
                Điểm nhấn của Hang Múa không phải là hang động bên dưới mà là con đường dẫn lên đỉnh núi được xây dựng mô phỏng theo kiến trúc Vạn Lý Trường Thành với 486 bậc đá trắng phau. Hai bên bậc thang là những hình trạm trổ rồng phượng tinh xảo trên đá.
                
                Đỉnh núi Múa là "đài quan sát" tự nhiên đẹp nhất Ninh Bình. Từ đây, du khách có thể phóng tầm mắt 360 độ chiêm ngưỡng toàn cảnh khu Tam Cốc. Vào mùa lúa chín (tháng 5-6), dòng sông Ngô Đồng uốn lượn như dải lụa mềm mại vắt qua những thảm lúa vàng rực rỡ, bên cạnh là những dãy núi đá vôi trùng điệp, tạo nên bức tranh thủy mặc đẹp đến nín thở.`,
                subImages: [
                    'https://www.bambooairways.com/documents/d/global/du-lich-hang-mua-1-jpg',
                    'https://thungnham.com/wp-content/uploads/2024/03/review-hang-mua-ninh-binh-chi-tiet-nhat-tu-chang-trai-minh-hoang-01-1641216727.jpg',
                    'https://vcdn1-dulich.vnecdn.net/2018/08/21/21-8-201839-301609698-w500-2654-1534827477.png?w=680&h=0&q=100&dpr=2&fit=crop&s=VpXcE5aQQIk-4zIqU69VXg'
                ],
                facts: [
                    'Số bậc thang: 486 bậc đá.',
                    'Kiến trúc: Mô phỏng Vạn Lý Trường Thành.',
                    'Biểu tượng: Tượng rồng chầu trên đỉnh núi.',
                    'Thời điểm đẹp nhất: Mùa lúa chín (tháng 5-6) và hoàng hôn.'
                ],
                activityTip: 'Đỉnh núi Múa là địa điểm ngắm hoàng hôn đẹp nhất Ninh Bình. Bạn nên leo lên vào khoảng 16h30 - 17h00 để bắt trọn khoảnh khắc mặt trời lặn sau những dãy núi đá vôi. Các bậc thang khá dốc, hãy mặc trang phục thoải mái, gọn gàng.'
            }
        ],
        details: {
          overview: 'Quần thể danh thắng Tràng An (Ninh Bình) là di sản hỗn hợp Văn hóa và Thiên nhiên duy nhất tại Đông Nam Á được UNESCO công nhận vào năm 2014. Khu vực này bao gồm ba vùng bảo tồn chính: Khu di tích lịch sử Cố đô Hoa Lư, Khu danh thắng Tràng An - Tam Cốc - Bích Động và Khu rừng nguyên sinh đặc dụng Hoa Lư.',
          history: 'Về lịch sử, Tràng An gắn liền với kinh đô Hoa Lư của nhà nước Đại Cồ Việt thế kỷ X. Với địa thế núi non hiểm trở "tiến khả công, thoái khả thủ", vua Đinh Tiên Hoàng đã chọn nơi đây làm kinh đô để dẹp loạn 12 sứ quân và chống giặc ngoại xâm. Các vách núi đá vôi được nối với nhau bằng tường thành nhân tạo, tạo nên một tòa thành thiên nhiên kiên cố.',
          ecology: 'Tràng An mang đặc trưng của hệ sinh thái núi đá vôi ngập nước (wetland limestone karst). Thảm thực vật trên núi đá vôi rất phong phú và đặc sắc. Đặc biệt, đây là nơi sinh sống của loài Voọc mông trắng (Delacour\'s langur) - loài linh trưởng đặc hữu cực kỳ quý hiếm có tên trong Sách Đỏ thế giới, cùng với phượng hoàng đất và nhiều loài chim nước.',
          bestTime: 'Thời điểm đẹp nhất để đi Tràng An là mùa xuân (tháng 1-3 âm lịch) khi thời tiết mát mẻ và có nhiều lễ hội. Hoặc cuối tháng 5 đầu tháng 6, khi lúa ở Tam Cốc chín vàng rực rỡ (Mùa vàng Tam Cốc), tạo nên cảnh sắc tuyệt đẹp.',
          travelTips: 'Hãy thưởng thức đặc sản thịt dê núi (dê thả rông trên núi đá vôi) và cơm cháy Ninh Bình. Khi đi thuyền, hãy tuân thủ hướng dẫn an toàn của người lái đò và mặc áo phao đầy đủ.',
          ecoMessage: 'Giữ gìn vệ sinh chung trên thuyền và tại các điểm dừng chân. Không bẻ cành, hái hoa sen/súng dọc đường đi. Tôn trọng sự tĩnh lặng và trang nghiêm tại các khu vực đền chùa tâm linh.'
        }
      },
      {
        id: 'sapa',
        name: 'Sa Pa - Lào Cai',
        shortDescription: 'Thị trấn trong sương lãng mạn với những thửa ruộng bậc thang kỳ vĩ và đỉnh Fansipan ngạo nghễ.',
        imageUrl: 'https://dulichchaovietnam.com/public/fileupload/source/sanpham/sapa/sapa-1.jpg',
        highlights: [
             {
                id: 'sp_fansipan',
                name: 'Đỉnh Fansipan',
                imageUrl: 'https://vcdn1-vnexpress.vnecdn.net/2019/06/26/top-1561543182-8962-1561543223.jpg?w=1200&h=0&q=100&dpr=1&fit=crop&s=mKX6s7Dni3W691GdDV0w7Q',
                description: 'Nóc nhà Đông Dương cao 3.147,3m, nơi giao thoa đất trời.',
                fullDescription: `Fansipan (Phan Xi Păng) là đỉnh núi cao nhất trong dãy Hoàng Liên Sơn, đồng thời là đỉnh núi cao nhất Việt Nam và bán đảo Đông Dương, được mệnh danh là "Nóc nhà Đông Dương".
                
                Trước đây, để chinh phục đỉnh núi, du khách phải mất 2 ngày 1 đêm leo núi đường rừng hiểm trở. Ngày nay, hệ thống cáp treo 3 dây hiện đại nhất thế giới (đạt 2 kỷ lục Guinness) đã giúp rút ngắn thời gian di chuyển xuống còn 15 phút, biến giấc mơ chạm tay vào cột mốc đỉnh núi thành hiện thực cho mọi lứa tuổi.
                
                Từ ga đến cáp treo, du khách tiếp tục hành trình tâm linh qua Bích Vân Thiền Tự, tượng Quan Thế Âm Bồ Tát, và đặc biệt là Đại Tượng Phật A Di Đà bằng đồng cao nhất Việt Nam (21,5m). Tại đỉnh núi 3.147,3m, bạn sẽ được đứng trên biển mây bồng bềnh, cảm nhận gió núi lồng lộng và niềm tự hào khi chạm tay vào cột mốc chủ quyền.`,
                subImages: [
                    'https://media-cdn-v2.laodong.vn/Storage/NewsPortal/2020/1/9/777607/Dinh-Fansipan---Anh-.jpg',
                    'https://s3-ap-southeast-1.amazonaws.com/cntatr-assets-ap-southeast-1-250226768838-55a62c9399d4d8a6/2024/11/shutterstock_2221853937-1024x683.jpg?tr=q-70,c-at_max,w-1000,h-600',
                    'https://puolotrip.com/uploads/images/2023/09/mount-Fansipan-summit-view-1-jpg.webp'
                ],
                facts: [
                    'Độ cao: 3.147,3m (đo đạc mới nhất 2019).',
                    'Kỷ lục cáp treo: Cáp treo 3 dây có độ chênh giữa ga đi và ga đến lớn nhất thế giới (1.410m).',
                    'Quần thể tâm linh: Mang kiến trúc chùa chiền Việt Nam thế kỷ 15-16.',
                    'Khí hậu: Ôn đới, có thể có tuyết rơi vào mùa đông.'
                ],
                activityTip: 'Dù đi cáp treo, bạn vẫn cần leo khoảng 600 bậc đá để chạm tay vào cột mốc đỉnh núi. Không khí trên cao loãng (lượng oxy giảm), hãy đi chậm, hít thở sâu và tránh vận động quá sức. Nhiệt độ trên đỉnh thường rất thấp (có thể dưới 0 độ C vào mùa đông), luôn mang theo áo ấm, mũ len và găng tay.'
            },
            {
                id: 'sp_catcat',
                name: 'Bản Cát Cát',
                imageUrl: 'https://static.vinwonders.com/production/ban-cat-cat-o-sa-pa.jpg',
                description: 'Ngôi làng cổ của người H’Mong đen giữa thung lũng Mường Hoa.',
                fullDescription: `Bản Cát Cát là một bản lâu đời của người H’Mong, nằm cách trung tâm thị trấn Sa Pa khoảng 2km. Bản làng nằm yên bình dưới chân dãy Hoàng Liên Sơn, giữa thung lũng Mường Hoa thơ mộng.
                
                Điểm đặc trưng nhất của Cát Cát là những ngôi nhà trình tường ba gian lợp ván gỗ pơ mu truyền thống nằm san sát nhau trên sườn đồi. Con đường bậc thang dẫn xuống bản được lát đá sạch sẽ, hai bên là những quầy hàng thổ cẩm rực rỡ sắc màu.
                
                Trung tâm bản là nơi giao nhau của ba dòng suối: suối Tiên Sa, suối Vàng và suối Bạc cùng ngọn thác Cát Cát (thác Tiên Sa) tung bọt trắng xóa. Tại đây còn bảo tồn được các nghề thủ công truyền thống như trồng lanh, dệt vải, nhuộm chàm và chế tác trang sức bạc, đồng. Du khách sẽ được thưởng thức các tiết mục văn nghệ dân gian đặc sắc tại nhà văn hóa bản.`,
                subImages: [
                    'https://static.vinwonders.com/production/cac-chuong-trinh-tai-ban.jpg',
                    'https://cdn3.ivivu.com/2024/07/ban-cat-cat-ivivu-2.jpg',
                    'https://himlamresort.vn/wp-content/uploads/2024/10/kham-pha-luat-choi-bai-ba-cay-hieu-qua-tu-chuyen-gia-lau-nam-1674-1.jpg'
                ],
                facts: [
                    'Dân tộc chủ yếu: H’Mong đen.',
                    'Nghề truyền thống: Dệt thổ cẩm, nhuộm chàm, chạm bạc.',
                    'Lịch sử: Hình thành từ giữa thế kỷ 19.',
                    'Tên gọi: Do người Pháp đặt theo tên thác Cát Cát (Cascade).'
                ],
                activityTip: 'Đường xuống bản là các bậc thang đá dốc. Dọc đường có rất nhiều cửa hàng cho thuê trang phục dân tộc H’Mong, Dao đỏ... Bạn nên thuê một bộ để chụp ảnh check-in và hóa thân thành chàng trai, cô gái bản. Hãy mua các sản phẩm thủ công (ví, túi, khăn) để ủng hộ sinh kế cho bà con.'
            }
        ],
        details: {
          overview: 'Sa Pa là một thị xã vùng cao thuộc tỉnh Lào Cai, nằm ở độ cao trung bình 1.500m - 1.800m so với mực nước biển. Nhờ địa hình cao và gần chí tuyến, Sa Pa có khí hậu cận nhiệt đới ẩm, ôn đới, mát mẻ quanh năm. Một ngày ở đây du khách có thể cảm nhận được dư vị của 4 mùa: sáng xuân, trưa hạ, chiều thu và tối đông. Sa Pa nổi tiếng với sương mù dày đặc bao phủ thị trấn ("Thành phố trong sương") và cảnh quan ruộng bậc thang kỳ vĩ.',
          history: 'Năm 1903, đoàn thám hiểm của Sở Địa lý Đông Dương phát hiện ra cảnh quan tuyệt đẹp của vùng đất loess (hoàng thổ) này và đề xuất xây dựng trạm nghỉ dưỡng. Người Pháp sau đó đã xây dựng hàng trăm biệt thự, khách sạn, biến Sa Pa thành "Kinh đô mùa hè" của miền Bắc. Nơi đây là địa bàn cư trú lâu đời của các dân tộc thiểu số như H\'Mong, Dao Đỏ, Tày, Giáy, Xa Phó với bản sắc văn hóa độc đáo.',
          ecology: 'Vườn quốc gia Hoàng Liên được công nhận là Vườn di sản ASEAN. Đây là một trong những trung tâm đa dạng sinh học bậc nhất Việt Nam với hệ thực vật phong phú (hơn 2.000 loài), đặc biệt là vương quốc của hoa đỗ quyên (hơn 30 loài) và các loài cây dược liệu quý. Hệ động vật cũng rất đa dạng với nhiều loài thú quý hiếm như vượn đen tuyền, voọc bạc má.',
          bestTime: 'Tháng 9 đến tháng 10 là mùa lúa chín vàng óng trên những thửa ruộng bậc thang - thời điểm Sa Pa đẹp rực rỡ nhất. Tháng 12 đến tháng 1 là mùa đông lạnh giá, có thể có băng tuyết (dành cho người thích săn tuyết). Tháng 3-5 là mùa hoa đỗ quyên, hoa đào, hoa mận nở rộ.',
          travelTips: 'Địa hình Sa Pa chủ yếu là đồi dốc, hãy chuẩn bị một đôi giày đi bộ thật êm ái. Luôn mang theo áo khoác ấm vì nhiệt độ ban đêm giảm sâu. Hãy thử trải nghiệm tắm lá thuốc cổ truyền của người Dao Đỏ để thư giãn và phục hồi sức khỏe.',
          ecoMessage: 'Tuyệt đối không mua kẹo bánh cho trẻ em bán hàng rong hay chèo kéo khách, hành động này vô tình khuyến khích trẻ bỏ học để đi kiếm tiền. Hạn chế sử dụng túi nilon khi mua sắm tại các chợ phiên vùng cao.'
        }
      },
      {
        id: 'hagiang',
        name: 'Hà Giang',
        shortDescription: 'Vùng đất "đá nở hoa" nơi địa đầu Tổ quốc với Cao nguyên đá Đồng Văn hùng vĩ và đèo Mã Pí Lèng.',
        imageUrl: 'https://images.baodantoc.vn/uploads/2025/Thang-5/Ngay-21/mung/mung-da-sua.jpg',
        highlights: [
            {
                id: 'hg_mapileng',
                name: 'Đèo Mã Pí Lèng',
                imageUrl: 'https://vcdn1-dulich.vnecdn.net/2019/10/09/deo-ma-pi-leng-truoc-khi-co-nha-hang-1570584875.jpg?w=1200&h=0&q=100&dpr=1&fit=crop&s=x0hIx5UChptHfGuW7KaMEA',
                description: 'Một trong "Tứ đại đỉnh đèo" hiểm trở nhất Việt Nam, nhìn xuống hẻm vực Tu Sản.',
                fullDescription: `Đèo Mã Pí Lèng (nghĩa là "Sống mũi con ngựa") dài khoảng 20km, nối liền thị trấn Đồng Văn và Mèo Vạc, nằm trên con đường Hạnh Phúc huyền thoại. Đây được mệnh danh là "Vua của các con đèo" ở Việt Nam bởi địa hình hiểm trở và cảnh quan hùng vĩ bậc nhất.
                
                Con đường này được làm bằng mồ hôi và máu của hàng vạn thanh niên xung phong thuộc 16 dân tộc trong 6 năm ròng rã (1959-1965), trong đó đoạn qua Mã Pí Lèng phải treo mình trên vách đá đục từng lỗ mìn.
                
                Từ đỉnh đèo nhìn xuống là vực sâu hun hút với dòng sông Nho Quế xanh màu ngọc bích uốn lượn như sợi chỉ. Nổi bật nhất là Hẻm Tu Sản - hẻm vực sâu nhất Đông Nam Á với vách đá dựng đứng cao 700-900m. Cảnh quan nơi đây là sự kết hợp hoàn hảo giữa sự kỳ vĩ của núi đá và sự thơ mộng của dòng sông, minh chứng cho quá trình kiến tạo địa chất hàng trăm triệu năm.`,
                subImages: [
                    'https://mia.vn/media/uploads/blog-du-lich/chinh-phuc-deo-ma-pi-leng-tu-dai-dinh-deo-cua-vung-nui-dat-bac-1642065331.jpg',
                    'https://media.baoquangninh.vn/upload/image/202408/medium/2246276_dbc095ba51cc890d10ed8189c4fda2d4.jpg',
                    'https://redbullvietnam.com/uploads/articles/66/chinh_phuc_vua_cua_cac_cung_deo_ma_pi_leng_3.jpg'
                ],
                facts: [
                    'Độ cao: Khoảng 1.200m - 1.400m.',
                    'Vị trí: Nối liền Đồng Văn và Mèo Vạc.',
                    'Hẻm Tu Sản: Hẻm vực sâu nhất Đông Nam Á (700-900m).',
                    'Lịch sử: Xây dựng hoàn toàn thủ công (1959-1965).'
                ],
                activityTip: 'Trải nghiệm đi thuyền máy hoặc chèo kayak trên sông Nho Quế để ngước nhìn lên vách đá dựng đứng của hẻm Tu Sản là điều bắt buộc. Đường xuống bến thuyền Tà Làng rất dốc và nhiều khúc cua tay áo gắt (dốc 12-14%), nếu tay lái không vững hãy thuê xe ôm bản địa chở xuống để đảm bảo an toàn.'
            },
            {
                id: 'hg_lungcu',
                name: 'Cột cờ Lũng Cú',
                imageUrl: 'https://picsum.photos/seed/lungcu/800/600',
                description: 'Điểm cực Bắc thiêng liêng của Tổ quốc, nơi lá cờ 54m2 tung bay.',
                fullDescription: `Cột cờ Lũng Cú nằm trên đỉnh núi Rồng (Long Sơn) ở độ cao 1.470m so với mực nước biển. Đây là điểm đánh dấu chủ quyền cực Bắc của Việt Nam trên đất liền.
                
                Cột cờ hiện tại được xây dựng mô phỏng theo hình dáng cột cờ Hà Nội nhưng kích thước nhỏ hơn. Thân cột cờ hình bát giác, chân bệ cột cờ có 8 tấm phù điêu đá xanh minh họa các giai đoạn lịch sử và nét văn hóa đặc sắc của cộng đồng các dân tộc Hà Giang.
                
                Trên đỉnh cột là lá cờ đỏ sao vàng rộng đúng 54m² (kích thước 9m x 6m), tượng trưng cho khối đại đoàn kết của 54 dân tộc anh em. Đứng dưới lá cờ Tổ quốc tung bay trong gió ngàn biên cương, phóng tầm mắt ra xa nhìn thấy những bản làng Lô Lô, những thửa ruộng bậc thang xen lẫn đá tai mèo, bất cứ người con đất Việt nào cũng trào dâng niềm tự hào dân tộc.`,
                subImages: [
                    'https://media-cdn-v2.laodong.vn/storage/newsportal/2023/6/27/1209800/Cot-Co-Lung-Cu.jpeg',
                    'https://mia.vn/media/uploads/blog-du-lich/cot-co-lung-cu-dau-an-thieng-thieng-noi-dia-dau-to-quoc-05-1642692185.jpg',
                    'https://media.vietnamplus.vn/images/617e297a1894638885dfa115368ad8693bfb340b5c85f0ad99a4be6a3d15a4f3acc809837d541b883c63efc12ae8e0fa/cot-co-lung-cu-2.jpg'
                ],
                facts: [
                    'Độ cao núi Rồng: 1.470m.',
                    'Diện tích lá cờ: 54m2 (9m x 6m).',
                    'Số bậc thang: 839 bậc đá lên đỉnh.',
                    'Ý nghĩa: Biểu tượng chủ quyền quốc gia.'
                ],
                activityTip: 'Sau khi chinh phục 839 bậc đá để lên đỉnh cột cờ, hãy ghé thăm bản Lô Lô Chải ngay dưới chân núi. Đây là bản làng văn hóa của người Lô Lô Chải với những ngôi nhà trình tường mái ngói âm dương cổ kính. Thưởng thức một ly cà phê tại quán "Cà phê Cực Bắc" giữa không gian bản làng yên bình là trải nghiệm rất thú vị.'
            }
        ],
        details: {
          overview: 'Hà Giang là tỉnh cực Bắc của Việt Nam, địa hình chủ yếu là núi đá vôi hiểm trở. Cao nguyên đá Đồng Văn trải rộng trên 4 huyện (Quản Bạ, Yên Minh, Đồng Văn, Mèo Vạc) được UNESCO công nhận là Công viên Địa chất Toàn cầu (UNESCO Global Geopark) đầu tiên của Việt Nam vào năm 2010. Nơi đây được ví như "Bảo tàng địa chất ngoài trời" lưu giữ lịch sử phát triển của vỏ trái đất qua hàng trăm triệu năm.',
          history: 'Hà Giang là vùng đất sinh sống lâu đời của 17 dân tộc thiểu số như H\'Mong, Tày, Dao, Nùng, Lô Lô, Giáy, Pu Péo... Mỗi dân tộc giữ gìn bản sắc văn hóa rất riêng qua trang phục, kiến trúc nhà ở và lễ hội truyền thống (Lễ hội Gầu Tào, Lễ Cấp Sắc, Chợ tình Khâu Vai). Dinh thự Vua Mèo (Nhà Vương) tại Sà Phìn là minh chứng lịch sử cho quyền lực và sự giàu có của dòng họ Vương cai quản vùng đất này đầu thế kỷ 20.',
          ecology: 'Hệ sinh thái núi đá vôi Hà Giang tuy khắc nghiệt (thiếu nước, đất canh tác ít) nhưng lại có sức sống mãnh liệt. Người dân nơi đây đã sáng tạo ra kỹ thuật "thổ canh hốc đá" - gùi từng nắm đất đổ vào hốc đá để trồng ngô. Loài hoa biểu tượng của vùng đất này là Tam Giác Mạch (Buckwheat) - loài cây lương thực cứu đói ngày xưa, nay trở thành sản phẩm du lịch chủ lực thu hút du khách.',
          bestTime: 'Tháng 10 đến tháng 12 là mùa hoa Tam Giác Mạch nở rộ, nhuộm hồng cả cao nguyên đá - thời điểm đẹp nhất trong năm. Tháng 1 đến tháng 3 là mùa xuân với hoa đào đá, hoa mận trắng và hoa cải vàng rực rỡ bên những hàng rào đá xám lạnh lẽo.',
          travelTips: 'Hà Giang là cung đường đèo dốc nguy hiểm bậc nhất Việt Nam. Nếu tự lái xe máy, hãy chắc chắn tay lái vững, kiểm tra phanh thường xuyên và tuyệt đối không đi đêm hay khi có sương mù dày đặc. Nên đi theo lịch trình vòng tròn (Hà Giang Loop): Quản Bạ - Yên Minh - Đồng Văn - Mèo Vạc - Mậu Duệ - Du Già - Hà Giang.',
          ecoMessage: 'Tuyệt đối không dẫm đạp, nằm đè lên hoa tam giác mạch của người dân trồng để chụp ảnh. Hãy mua vé vào các vườn hoa quy hoạch để ủng hộ người dân. Không cho tiền hay bánh kẹo trẻ em dọc đường để tránh tạo thói quen xấu.'
        }
      },
      {
        id: 'bangioc',
        name: 'Thác Bản Giốc',
        shortDescription: 'Thác nước xuyên quốc gia lớn thứ 4 thế giới và đẹp nhất Đông Nam Á, tựa như dải lụa trắng giữa đại ngàn.',
        imageUrl: 'https://vcdn1-dulich.vnecdn.net/2019/10/04/tha-c-ba-n-gio-c-vnexpress-5-1570193128.jpg?w=460&h=0&q=100&dpr=2&fit=crop&s=SuCR6GONlsi1xPS5qiDUiA',
        highlights: [
            {
                id: 'bg_fall',
                name: 'Thác Bản Giốc',
                imageUrl: 'https://cdn.tienphong.vn/images/a6bf4f60924201126af6849ca45a398000817fa5dd6fb0c23f843852a5fadf4d0d049d0ed26ed30d044aa2d80ba2f19b70fff13ece8562d724e58d4e6628944ba3d95e611d93a7eca23fc4ecb8e1a9fc142e01fe4e27813d7adde9e92de6431e/thac-ban-gioc-cao-bang-2jpg-11zon-8751.png',
                description: 'Thác nước tự nhiên lớn nhất Đông Nam Á, nằm trên biên giới Việt - Trung.',
                fullDescription: `Thác Bản Giốc nằm trên dòng sông Quây Sơn, là ranh giới tự nhiên giữa Việt Nam và Trung Quốc. Đây là thác nước lớn thứ 4 thế giới nằm trên đường biên giới các quốc gia. Thác có độ rộng khoảng 208m và chiều cao khoảng 60-70m.
                
                Thác được chia thành hai phần: Thác chính (thác thấp) và thác phụ (thác cao). Thác chính hùng vĩ nhất với lượng nước đổ xuống cuồn cuộn qua nhiều tầng đá vôi, tạo thành những màn sương nước trắng xóa bay cao hàng chục mét. Vào những ngày nắng đẹp, ánh mặt trời chiếu vào làn hơi nước tạo nên những dải cầu vồng lung linh huyền ảo.
                
                Dưới chân thác là mặt sông Quây Sơn rộng phẳng như gương, soi bóng núi non trùng điệp. Cảnh sắc nơi đây thay đổi theo mùa: mùa mưa nước đổ hùng vĩ bọt tung trắng xóa, mùa khô dòng nước hiền hòa xanh màu ngọc bích.`,
                subImages: [
                    'https://vcdn1-dulich.vnecdn.net/2024/05/22/thac1-1716347136-4789-1716347246.jpg?w=1200&h=0&q=100&dpr=1&fit=crop&s=HUjZjDcwEZ0y7yF2iZWIJg',
                    'https://imagevietnam.vnanet.vn//MediaUpload/Org/2022/02/25/1-resize25-10-45-58.jpg',
                    'https://cdn.tcdulichtphcm.vn/upload/2-2024/images/2024-05-26/1716693354-w1-1715749803275.jpg'
                ],
                facts: [
                    'Chiều rộng: 208m.',
                    'Xếp hạng: Thác xuyên quốc gia lớn thứ 4 thế giới.',
                    'Nguồn nước: Sông Quây Sơn.',
                    'Vị trí: Xã Đàm Thủy, huyện Trùng Khánh, Cao Bằng.'
                ],
                activityTip: 'Du khách có thể thuê bè mảng để ra gần chân thác (giá vé khoảng 50.000đ/người), cảm nhận trực tiếp hơi nước mát lạnh phả vào mặt và sự hùng vĩ của dòng thác đổ. Chú ý các cột mốc giới phân định trên sông để không vượt quá giới hạn biên giới.'
            },
            {
                id: 'bg_nguomngao',
                name: 'Động Ngườm Ngao',
                imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/1/1b/%C4%90%E1%BB%99ng_Ng%C6%B0%E1%BB%9Dm_Ngao.jpg',
                description: 'Hang động đá vôi tráng lệ với kiệt tác "Đài sen úp ngược".',
                fullDescription: `Động Ngườm Ngao (tiếng Tày nghĩa là "Động Hổ") nằm ẩn mình trong ngọn núi Gun, cách thác Bản Giốc chỉ khoảng 3km. Đây là một trong những hang động đẹp và hoang sơ nhất miền Bắc Việt Nam.
                
                Động có chiều dài 2.144m gồm 3 cửa chính. Điểm đặc biệt của Ngườm Ngao so với các hang động khác là màu sắc của thạch nhũ. Do đá vôi ở đây chứa nhiều tạp chất canxi cacbonat pha lẫn đất đá nên thạch nhũ mang màu vàng rực rỡ, lấp lánh như dát vàng.
                
                Trong lòng động là cả một thế giới thạch nhũ muôn hình vạn trạng: hình ruộng bậc thang, hình thác vàng, thác bạc, hình cột đá cô đơn... Độc đáo nhất là khối thạch nhũ hình "Đài sen úp ngược" cực kỳ tinh xảo, được coi là kiệt tác của tạo hóa. Ngoài ra, tiếng nước suối chảy róc rách trong lòng động tạo nên bản nhạc tự nhiên vui tai, mát lạnh.`,
                subImages: [
                    'https://www.vietnamairlines.com/content/dam/legacy-site-assets/SEO-images/2025%20SEO/Traffic%20TA/MB/nguom-ngao-cave/some-stalactites-take-on-familiar-shapes-lotus-blossoms-waterfalls-even-mythical-creatures.jpg',
                    'https://www.vietnamairlines.com/content/dam/legacy-site-assets/SEO-images/2025%20SEO/Traffic%20TA/MB/nguom-ngao-cave/morning-and-early-afternoon-offer-pleasant-temperatures-and-better-lighting.jpg',
                    'https://images2.thanhnien.vn/528068263637045248/2023/5/2/dong-nguom-ngao-1-16829902009791799997902.jpg'
                ],
                facts: [
                    'Chiều dài: 2.144m.',
                    'Năm khai thác du lịch: 1996.',
                    'Đặc điểm: Thạch nhũ màu vàng độc đáo.',
                    'Kiệt tác: Đài sen úp ngược.'
                ],
                activityTip: 'Nên đi giày thể thao hoặc dép quai hậu có độ bám tốt vì nền hang khá ẩm ướt và trơn trượt. Vào mùa mưa, nước suối trong hang có thể dâng cao, cần chú ý an toàn theo hướng dẫn. Nhiệt độ trong hang luôn duy trì mát mẻ (khoảng 18-20 độ C) quanh năm.'
            }
        ],
        details: {
          overview: 'Cao Bằng là vùng đất biên cương địa đầu Tổ quốc, nổi tiếng với Công viên địa chất Non nước Cao Bằng đã được UNESCO công nhận là Công viên địa chất toàn cầu năm 2018. Nơi đây sở hữu cảnh quan non nước hữu tình với hệ thống sông hồ, hang động và núi non trùng điệp, mang vẻ đẹp hoang sơ và kỳ bí.',
          history: 'Cao Bằng là cái nôi của cách mạng Việt Nam. Tại khu di tích Pác Bó (suối Lê-nin, núi Các Mác), lãnh tụ Nguyễn Ái Quốc (Hồ Chí Minh) đã trở về nước trực tiếp lãnh đạo cách mạng vào năm 1941 sau 30 năm bôn ba nước ngoài. Nơi đây cũng ghi dấu chiến thắng Chiến dịch Biên giới Thu Đông 1950 lừng lẫy, mở thông biên giới Việt - Trung.',
          ecology: 'Hệ sinh thái Cao Bằng mang đặc trưng của vùng núi đá vôi Đông Bắc, với các khu bảo tồn thiên nhiên Phia Oắc - Phia Đén, Trùng Khánh. Đặc sản nổi tiếng nhất là hạt dẻ Trùng Khánh - loại hạt dẻ to, bùi, bở và thơm ngon nhất Việt Nam do khí hậu và thổ nhưỡng đặc biệt của vùng đất biên cương này.',
          bestTime: 'Tháng 9 đến tháng 10 là thời điểm đẹp nhất khi nước sông Quây Sơn trong xanh ngọc bích (không bị đục ngầu như mùa mưa tháng 6-8) và những cánh đồng lúa chín vàng trĩu hạt dưới chân thác tạo nên khung cảnh tuyệt mỹ như tranh vẽ.',
          travelTips: 'Bắt buộc mang theo giấy tờ tùy thân (CCCD/Hộ chiếu) vì đây là khu vực vành đai biên giới, thường xuyên có trạm kiểm soát hành chính. Thử các món ăn đặc sản địa phương: Vịt quay 7 vị, Bánh cuốn Cao Bằng (ăn với nước canh xương), Hạt dẻ nướng.',
          ecoMessage: 'Bảo vệ nguồn nước sông Quây Sơn là nhiệm vụ quan trọng. Không xả rác, túi nilon xuống sông và khu vực chân thác. Giữ gìn cảnh quan hoang sơ của hang động, không bẻ hay chạm vào thạch nhũ.'
        }
      }
    ]
  },
  central: {
    id: 'central',
    title: 'Miền Trung - Con Đường Di Sản',
    subtitle: 'Nơi giao hòa giữa biển xanh, cát trắng và những giá trị lịch sử trường tồn.',
    description: 'Dải đất miền Trung đầy nắng và gió, khắc nghiệt nhưng lại được thiên nhiên ưu đãi những bãi biển đẹp nhất hành tinh, những hang động lớn nhất thế giới và những di sản văn hóa độc đáo được UNESCO vinh danh.',
    colorTheme: 'bg-orange-950',
    locations: [
      {
        id: 'hue',
        name: 'Cố Đô Huế',
        shortDescription: 'Vẻ đẹp trầm mặc, cổ kính của kinh thành xưa bên dòng sông Hương thơ mộng, nơi lưu giữ hồn thiêng sông núi.',
        imageUrl: 'https://ik.imagekit.io/tvlk/blog/2025/03/quan-the-di-tich-co-do-hue-2-1024x576.jpg?tr=q-70,c-at_max,w-1000,h-600',
        highlights: [
             {
                id: 'h_dainoi',
                name: 'Đại Nội Huế',
                imageUrl: 'https://cdn.vntrip.vn/cam-nang/wp-content/uploads/2017/03/Cong-Ngo-Mon-e1502361090463.png',
                description: 'Kinh thành vàng son một thuở của 13 đời vua nhà Nguyễn.',
                fullDescription: `Đại Nội Huế (Hoàng Thành) là vòng thành thứ hai trong quần thể Kinh thành Huế, nơi lưu giữ dấu ấn quyền lực tối cao của 13 đời vua triều Nguyễn (1802-1945). Công trình được quy hoạch theo nguyên tắc "tả nam hữu nữ", "tả văn hữu võ" và tuân thủ chặt chẽ phong thủy học phương Đông.
                
                Bước qua Ngọ Môn quan oai nghiêm (nơi diễn ra lễ Truyền Lô và lễ Ban Sóc), du khách sẽ tiến vào điện Thái Hòa - nơi đặt ngai vàng và diễn ra các buổi Đại triều. Phía sau là Tử Cấm Thành - khu vực dành riêng cho vua và hoàng gia sinh hoạt.
                
                Dù bị tàn phá nặng nề qua các cuộc chiến tranh (đặc biệt năm 1947 và 1968), Đại Nội vẫn giữ được vẻ uy nghi với các công trình tiêu biểu như Thế Miếu (thờ các vua Nguyễn), Cung Diên Thọ (nơi ở của Hoàng Thái Hậu), Hiển Lâm Các và Cửu Đỉnh. Mỗi viên gạch, mái ngói lưu ly đều kể câu chuyện về một triều đại phong kiến cuối cùng của Việt Nam.`,
                subImages: [
                    'https://static.vinwonders.com/production/dai-noi-hue-1.jpg',
                    'https://mia.vn/media/uploads/blog-du-lich/dai-noi-hue-net-dep-co-kinh-ben-dong-song-huong-tho-mong-1637860597.jpg',
                    'https://dulichconvoi.com/wp-content/uploads/2022/12/du-lich-hue8-1.jpg'
                ],
                facts: [
                    'Diện tích: Hơn 37 ha (Hoàng Thành).',
                    'Thời gian xây dựng: Bắt đầu 1804 (Vua Gia Long) - Hoàn thiện 1833 (Vua Minh Mạng).',
                    'Cổng chính: Ngọ Môn (chỉ dành cho Vua đi lối chính giữa).',
                    'Di sản: Được UNESCO công nhận năm 1993.'
                ],
                activityTip: 'Diện tích Đại Nội rất rộng, bạn nên dành ít nhất một buổi (3-4 tiếng) để tham quan. Nên đi vào buổi sáng sớm để tránh nắng gắt miền Trung. Hãy thuê hướng dẫn viên hoặc sử dụng thiết bị thuyết minh tự động (audio guide) để hiểu sâu về lịch sử và các câu chuyện thâm cung bí sử. Buổi tối có chương trình "Đêm Hoàng Cung" tái hiện các nghi thức cung đình rất đặc sắc.'
            },
            {
                id: 'h_khaidinh',
                name: 'Lăng Khải Định',
                imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQAl7BXVbm73JkW5DQfpwxpGKXvlCZy-CxpSw&s',
                description: 'Đỉnh cao kiến trúc lăng tẩm thời Nguyễn, pha trộn Đông - Tây độc đáo.',
                fullDescription: `Lăng Khải Định (Ứng Lăng) là lăng tẩm của vị vua thứ 12 triều Nguyễn. Dù có diện tích nhỏ hơn so với lăng Tự Đức hay Minh Mạng, nhưng đây là công trình tốn nhiều công sức và tiền của nhất, kéo dài tới 11 năm (1920-1931).
                
                Lăng Khải Định gây ấn tượng mạnh bởi sự pha trộn táo bạo giữa nhiều trường phái kiến trúc: Ấn Độ giáo (các trụ cổng hình tháp), Phật giáo, Roman, Gothique (phương Tây) và kiến trúc truyền thống Việt Nam. Vật liệu xây dựng tân thời như sắt, thép, xi măng, ngói Ardoise được nhập khẩu hoàn toàn từ Pháp.
                
                Tuyệt tác nằm ở Cung Thiên Định - vị trí cao nhất của lăng. Toàn bộ nội thất được trang trí bằng nghệ thuật khảm sành sứ và thủy tinh (mosaic) vô cùng tinh xảo. Đặc biệt là bức tranh "Cửu Long Ẩn Vân" trên trần nhà do nghệ nhân Phan Văn Tánh vẽ bằng chân, đến nay vẫn giữ nguyên màu sắc rực rỡ và chưa từng bị mạng nhện bám hay côn trùng xâm hại.`,
                subImages: [
                    'https://media.vietnamplus.vn/images/7255a701687d11cb8c6bbc58a6c80785f1da498a316cc9950613e2f103e314966559c56f671d2df37f6e7cdf77924324cdb57feb901aea868e56e8a402356a73/khai_dinh2.png',
                    'https://cdnphoto.dantri.com.vn/w-95dc7KbyJXDLnaMVGkJ-0Brbs=/thumb_w/1920/2024/07/11/img8834-edited-1720693633347.jpeg',
                    'https://dulichdaibang.com/theme/root/Lang%20Khai%20Dinh%207..jpg'
                ],
                facts: [
                    'Vị trí: Núi Châu Ê, cách Huế 10km.',
                    'Thời gian xây dựng: 11 năm (1920-1931).',
                    'Đặc điểm: Kiến trúc Đông - Tây kết hợp (Tân cổ điển).',
                    'Nghệ thuật: Đỉnh cao nghệ thuật khảm sành sứ Việt Nam.'
                ],
                activityTip: 'Lăng nằm trên triền núi Châu Ê, có 127 bậc tam cấp khá dốc, đòi hỏi sức khỏe tốt để leo. Hãy chú ý quan sát sự tinh xảo đến từng chi tiết của các mảnh sành sứ ghép thành bộ tranh tứ quý, bát bửu... bên trong cung Thiên Định.'
            }
        ],
        details: {
          overview: 'Huế là kinh đô cuối cùng của chế độ phong kiến Việt Nam. Thành phố này nổi tiếng với vẻ đẹp thơ mộng, buồn man mác và chiều sâu văn hóa, lịch sử. Quần thể di tích Cố đô Huế là Di sản Văn hóa Thế giới đầu tiên của Việt Nam được UNESCO công nhận vào năm 1993. Ngoài ra, Huế còn sở hữu 4 di sản khác được UNESCO vinh danh: Nhã nhạc cung đình Huế, Mộc bản triều Nguyễn, Châu bản triều Nguyễn và Thơ văn trên kiến trúc cung đình Huế.',
          history: 'Năm 1306, cuộc hôn nhân chính trị lịch sử giữa công chúa Huyền Trân (nhà Trần) và vua Chế Mân (Champa) đã sáp nhập vùng đất Châu Ô, Châu Lý (Quảng Trị, Thừa Thiên Huế ngày nay) vào Đại Việt. Từ năm 1558, chúa Nguyễn Hoàng vào trấn thủ Thuận Hóa, mở đầu cho sự nghiệp của các chúa Nguyễn ở Đàng Trong. Huế trở thành thủ phủ và sau này là kinh đô của nước Việt Nam thống nhất dưới triều Nguyễn (1802-1945).',
          ecology: 'Huế có địa hình đa dạng từ vùng núi (Bạch Mã), gò đồi, đồng bằng đến đầm phá và biển. Phá Tam Giang - Cầu Hai là hệ đầm phá nước lợ lớn nhất Đông Nam Á, nơi có nguồn lợi thủy sản phong phú và hệ sinh thái đất ngập nước quan trọng. Vườn quốc gia Bạch Mã là nơi bảo tồn nhiều loài động thực vật quý hiếm như trĩ sao, gà lôi lam mào trắng.',
          bestTime: 'Tháng 1 đến tháng 4 là mùa xuân, thời tiết đẹp nhất, cây cối xanh tươi, thích hợp tham quan di tích. Festival Huế thường được tổ chức vào tháng 4 (định kỳ 2 năm/lần). Tháng 9 đến tháng 12 là mùa mưa đặc trưng của Huế (mưa dầm dề kéo dài), tạo nên nét buồn lãng mạn nhưng hơi bất tiện cho việc di chuyển.',
          travelTips: 'Ẩm thực Huế cực kỳ phong phú và tinh tế, được chia làm ẩm thực cung đình và ẩm thực dân gian. Đừng quên thử Cơm hến, Bún bò Huế, các loại bánh (bèo, nậm, lọc), Chè Huế. Hãy trải nghiệm đi thuyền rồng nghe ca Huế trên sông Hương và thả đèn hoa đăng cầu may. Mặc trang phục lịch sự, kín đáo khi vào thăm các lăng tẩm, đền chùa.',
          ecoMessage: 'Huế là thành phố xanh quốc gia (National Green City) của Việt Nam. Hãy ủng hộ phong trào "Ngày Chủ nhật Xanh", không vứt rác bừa bãi tại các điểm di tích và dọc bờ sông Hương để giữ gìn vẻ đẹp cổ kính, sạch đẹp.'
        }
      },
      {
        id: 'hoian',
        name: 'Phố Cổ Hội An',
        shortDescription: 'Thương cảng cổ sầm uất thế kỷ 17 với những ngôi nhà vàng đặc trưng, giàn hoa giấy và đèn lồng lung linh.',
        imageUrl: 'https://mia.vn/media/uploads/blog-du-lich/du-lich-hoi-an-16-1685087137.jpeg',
        highlights: [
             {
                id: 'ha_chuacau',
                name: 'Chùa Cầu',
                imageUrl: 'https://drt.danang.vn/content/images/2024/09/chua-cau-hoi-an-7.jpg',
                description: 'Biểu tượng văn hóa, kiến trúc độc đáo "Thượng gia hạ kiều" của Hội An.',
                fullDescription: `Chùa Cầu (Lai Viễn Kiều) là biểu tượng không thể tách rời của phố cổ Hội An, được các thương nhân Nhật Bản góp tiền xây dựng vào khoảng thế kỷ 17. Cây cầu dài khoảng 18m, bắc qua một lạch nước nhỏ chảy ra sông Hoài.
                
                Kiến trúc của Chùa Cầu thuộc loại "thượng gia hạ kiều" (trên là nhà, dưới là cầu). Mái cầu lợp ngói âm dương, uốn cong mềm mại. Dù do người Nhật xây dựng, nhưng đậm nét kiến trúc Việt Nam. Điểm đặc biệt là ngôi chùa nhỏ nằm trên cầu thờ Bắc Đế Trấn Võ - vị thần bảo hộ, trị thủy, thể hiện mong ước mưa thuận gió hòa của người dân vùng sông nước.
                
                Hai đầu cầu có tượng Thần Khỉ (Linh Hầu) và Thần Chó (Thiên Khuyển) đứng chầu. Theo quan niệm của người Nhật, đây là những linh vật có khả năng trấn yểm thủy quái Namazu - nguyên nhân gây ra động đất, lũ lụt.`,
                subImages: [
                    'https://cafefcdn.com/203337114487263232/2024/3/15/chua-cau-hoi-an-18-1024x664-17103820831491729619395-1710485271064-17104852714701025008122.jpg',
                    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwgOJlwKDEH34bYXZK4wTcXpZYHIzQIueFdQ&s',
                    'https://image.thanhnien.vn/Uploaded/huydat/2022_12_28/hoi-an-1-4785.jpg'
                ],
                facts: [
                    'Tên gọi khác: Cầu Nhật Bản, Lai Viễn Kiều (Cầu đón khách phương xa).',
                    'Niên đại: Thế kỷ 17.',
                    'Thờ tự: Bắc Đế Trấn Võ.',
                    'Hình ảnh: Được in trên tờ tiền polymer 20.000 VNĐ.'
                ],
                activityTip: 'Chùa Cầu vừa trải qua đợt trùng tu lớn (hoàn thành năm 2024), màu sắc có phần tươi mới hơn nhưng vẫn giữ nguyên kết cấu cổ. Điểm check-in đẹp nhất là vào buổi tối khi đèn lồng được thắp sáng, phản chiếu xuống mặt nước lung linh huyền ảo.'
            },
            {
                id: 'ha_rungdua',
                name: 'Rừng Dừa Bảy Mẫu',
                imageUrl: 'https://res.klook.com/images/fl_lossy.progressive,q_65/c_fill,w_1080,h_608/w_66,x_12,y_12,g_south_west,l_Klook_water_br_trans_yhcmh3/activities/jogxblfcc5q5nyathiig/CoconutForestBasketBoatRide,CrabFishingwithLunchorDinner.webp',
                description: '"Miền Tây thu nhỏ" giữa lòng Hội An với trải nghiệm thuyền thúng độc đáo.',
                fullDescription: `Rừng dừa Bảy Mẫu nằm tại xã Cẩm Thanh, cách trung tâm phố cổ khoảng 3km. Tên gọi "Bảy Mẫu" xuất phát từ diện tích ban đầu khoảng 7 mẫu dừa nước, nhưng nay rừng dừa đã phát triển lên tới hơn 100 ha.
                
                Trong những năm kháng chiến chống Pháp và Mỹ, nơi đây là "vùng đất thép", căn cứ địa cách mạng quan trọng nhờ địa hình sông nước chằng chịt, kín đáo. Ngày nay, rừng dừa trở thành điểm du lịch sinh thái hấp dẫn.
                
                Trải nghiệm thú vị nhất tại đây là ngồi trên những chiếc thuyền thúng tròn, len lỏi dưới tán dừa xanh mát rượi. Bạn sẽ được xem các ngư dân biểu diễn kỹ năng "múa thúng" (xoay thúng tốc độ cao) đầy phấn khích, xem quăng chài bắt cá nghệ thuật và được tặng những món đồ chơi nhỏ xinh làm từ lá dừa (nhẫn, châu chấu, đồng hồ...).`,
                subImages: [
                    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVfPQcTlbF5S5KL8X1fwEGGvnFeHs-DZVw9g&s',
                    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrDZzKTk3bW0PHkQ3BhdpQGUe7S-2BX_S5yw&s',
                    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_vsjRMlLNkM3_ljiQBIne8NDN5adNCpSbug&s'
                ],
                facts: [
                    'Vị trí: Xã Cẩm Thanh, TP. Hội An.',
                    'Diện tích: Hơn 100 ha.',
                    'Phương tiện di chuyển: Thuyền thúng (thúng chai).',
                    'Đặc sản trải nghiệm: Múa thúng, làm đồ chơi lá dừa.'
                ],
                activityTip: 'Nên đi vào buổi chiều (khoảng 15h00 - 17h00) để tránh nắng gắt. Nếu muốn trải nghiệm cảm giác mạnh, hãy nhờ người chèo thúng thực hiện màn "xoay thúng" (thúng chai xoay tít tốc độ cao). Chuẩn bị một ít tiền lẻ để tip cho các cô chú chèo thuyền (thường là người dân địa phương làm du lịch) để cảm ơn sự nhiệt tình của họ.'
            }
        ],
        details: {
          overview: 'Phố cổ Hội An (Quảng Nam) là một đô thị cổ nằm ở hạ lưu sông Thu Bồn. Nơi đây từng là thương cảng quốc tế sầm uất bậc nhất Đông Nam Á mang tên Faifo vào thế kỷ 16-17. Hội An được UNESCO công nhận là Di sản Văn hóa Thế giới năm 1999 nhờ sự bảo tồn nguyên vẹn các giá trị kiến trúc và lối sống đô thị cổ qua hàng trăm năm.',
          history: 'Sự phát triển hưng thịnh của Hội An gắn liền với sự giao thương tấp nập của các thuyền buôn đến từ Nhật Bản, Trung Quốc, Bồ Đào Nha, Hà Lan... tạo nên sự giao thoa văn hóa Đông - Tây độc đáo trong kiến trúc, ẩm thực và tín ngưỡng. Sau khi cửa sông bị bồi lấp và chính sách "bế quan tỏa cảng" của triều Nguyễn, Hội An dần suy tàn và nhường vị trí cảng biển cho Đà Nẵng, nhờ đó mà tránh được sự đô thị hóa và tàn phá của chiến tranh, giữ được dáng vẻ cổ kính đến ngày nay.',
          ecology: 'Khu dự trữ sinh quyển thế giới Cù Lao Chàm - Hội An (cách đất liền 15km) là một phần không thể tách rời của di sản Hội An. Hệ sinh thái biển tại đây cực kỳ phong phú với hơn 300 loài san hô, thảm cỏ biển và nhiều loài hải sản quý hiếm.',
          bestTime: 'Tháng 2 đến tháng 4 là thời điểm đẹp nhất: trời mát, nắng nhẹ, ít mưa. Ngày 14 âm lịch hàng tháng là "Đêm phố cổ" - toàn bộ phố cổ tắt đèn điện, chỉ thắp đèn lồng, thả hoa đăng trên sông Hoài và tổ chức các trò chơi dân gian (như Bài Chòi).',
          travelTips: 'Hội An cấm xe máy trong khu vực phố cổ vào các khung giờ nhất định trong ngày, đi bộ hoặc xe đạp là phương tiện tốt nhất để cảm nhận nhịp sống chậm rãi. Hãy thử dịch vụ may đo quần áo "lấy ngay" nổi tiếng thế giới của Hội An. Thưởng thức ẩm thực đặc sắc: Cao Lầu, Mì Quảng, Cơm gà Bà Buội, Bánh mì Phượng.',
          ecoMessage: 'Hội An là địa phương tiên phong trong phong trào "Nói không với túi nilon" và rác thải nhựa. Nhiều cửa hàng sử dụng ống hút tre, gạo, cỏ bàng. Cù Lao Chàm cấm hoàn toàn việc mang túi nilon lên đảo. Hãy tuân thủ nghiêm ngặt quy định này để bảo vệ môi trường.'
        }
      },
      {
        id: 'danang',
        name: 'Đà Nẵng',
        shortDescription: 'Thành phố đáng sống nhất Việt Nam với những cây cầu độc đáo, bãi biển Mỹ Khê quyến rũ và bán đảo Sơn Trà xanh ngát.',
        imageUrl: 'https://hoangphuan.com/wp-content/uploads/2024/06/tour-du-lich-da-nang-1.jpg',
        highlights: [
            {
                id: 'dn_bana',
                name: 'Bà Nà Hills & Cầu Vàng',
                imageUrl: 'https://vcdn1-dulich.vnecdn.net/2025/04/14/BN1-1744276317-5431-1744598185.jpg?w=0&h=0&q=100&dpr=1&fit=crop&s=_ti5M-_n87ZjstZkL2HU8g',
                description: 'Đường lên tiên cảnh với Cầu Vàng nổi tiếng thế giới.',
                fullDescription: `Bà Nà Hills nằm trên đỉnh núi Chúa ở độ cao 1.487m so với mực nước biển, được ví như "Đường lên tiên cảnh". Khí hậu ở đây ôn hòa, một ngày có 4 mùa: sáng xuân, trưa hạ, chiều thu, tối đông.
                
                Điểm nhấn chấn động truyền thông quốc tế tại đây là Cầu Vàng (Golden Bridge), khánh thành năm 2018. Cây cầu dài 150m uốn cong như dải lụa vàng giữa lưng chừng trời, được nâng đỡ bởi đôi bàn tay khổng lồ rêu phong vươn ra từ vách núi. Tạp chí TIME đã bình chọn đây là một trong những điểm đến tuyệt vời nhất thế giới.
                
                Ngoài ra, Bà Nà còn sở hữu Làng Pháp với kiến trúc Châu Âu trung cổ lãng mạn, hầm rượu Debay cổ của Pháp xuyên trong lòng núi, và vườn hoa Le Jardin D'Amour rực rỡ sắc màu. Hệ thống cáp treo tại đây cũng đạt nhiều kỷ lục thế giới.`,
                subImages: [
                    'https://d2e5ushqwiltxm.cloudfront.net/wp-content/uploads/sites/86/2023/08/30021548/Kh%C3%A1nh-Phan.jpg',
                    'https://imagesdntrip.s3.ap-southeast-1.amazonaws.com/tour/tour-ba-na-hills-cau-vang-02.jpg',
                    'https://thanhnien.mediacdn.vn/Uploaded/nguyentu/2022_02_24/5-rbin-5884.jpg'
                ],
                facts: [
                    'Độ cao: 1.487m.',
                    'Kỷ lục: Cáp treo 1 dây dài nhất thế giới (tại thời điểm khánh thành).',
                    'Cầu Vàng: Dài 150m, 8 nhịp.',
                    'Nhiệt độ: Thấp hơn trung tâm Đà Nẵng 7-8 độ C.'
                ],
                activityTip: 'Nên đi chuyến cáp treo sớm nhất (7:00 - 7:30 sáng) để check-in Cầu Vàng khi vắng người và có mây bay lãng đãng tạo nên khung cảnh tiên cảnh. Nhiệt độ trên đỉnh núi thấp hơn thành phố khoảng 8-10 độ, luôn mang theo áo khoác nhẹ. Buổi chiều thường có sương mù dày đặc che khuất tầm nhìn.'
            },
            {
                id: 'dn_sontra',
                name: 'Bán đảo Sơn Trà',
                imageUrl: 'https://danangfantasticity.com/wp-content/uploads/2025/08/ban-dao-son-tra-thanh-pho-da-nang.jpg',
                description: 'Lá phổi xanh của Đà Nẵng, nơi ngự trị của Voọc chà vá chân nâu.',
                fullDescription: `Bán đảo Sơn Trà (còn gọi là Núi Khỉ - Monkey Mountain) nằm cách trung tâm thành phố 10km về phía Đông Bắc. Với diện tích hơn 4.400 ha, đây là khu bảo tồn thiên nhiên độc đáo có hệ sinh thái rừng giao hòa với biển, được ví như "viên ngọc quý" của Đà Nẵng.
                
                Điểm đến tâm linh nổi bật là Chùa Linh Ứng Bãi Bụt với tượng Phật Bà Quan Âm cao 67m (tương đương tòa nhà 30 tầng) hướng ra biển Đông, được xem là bức bình phong che chắn bão cho thành phố.
                
                Sơn Trà còn là vương quốc của loài "Nữ hoàng linh trưởng" - Voọc chà vá chân nâu (Pygathrix nemaeus). Đây là loài động vật đặc hữu, cực kỳ quý hiếm có tên trong Sách Đỏ. Du khách may mắn có thể bắt gặp chúng đang kiếm ăn trên các tán cây dọc đường lên đỉnh Bàn Cờ.`,
                subImages: [
                    'https://giant.vn/wp-content/uploads/2024/05/bandao.jpg',
                    'https://evento.com.vn/wp-content/uploads/2025/07/Ban-dao-Son-Tra-evento-1.jpg',
                    'https://reviewdanang.com.vn/wp-content/uploads/2024/11/Checkin-Ban-Dao-Son-Tra.png'
                ],
                facts: [
                    'Diện tích: > 4.400 ha.',
                    'Đỉnh cao nhất: Đỉnh Ốc (696m).',
                    'Động vật quý hiếm: Voọc chà vá chân nâu.',
                    'Điểm đến: Chùa Linh Ứng, Đỉnh Bàn Cờ, Cây đa ngàn năm.'
                ],
                activityTip: 'Đường lên đỉnh Bàn Cờ và Cây Đa Ngàn Năm rất dốc và quanh co. Ban quản lý hiện cấm xe tay ga lên đỉnh để đảm bảo an toàn, bạn phải đi xe số hoặc thuê xe trung chuyển. Hãy giữ im lặng và giữ khoảng cách an toàn khi quan sát Voọc, tuyệt đối không cho chúng ăn.'
            }
        ],
        details: {
          overview: 'Đà Nẵng là thành phố trực thuộc trung ương, đóng vai trò là trung tâm kinh tế, văn hóa, giáo dục, khoa học và công nghệ của khu vực miền Trung - Tây Nguyên. Được mệnh danh là "Thành phố đáng sống nhất Việt Nam", Đà Nẵng sở hữu cơ sở hạ tầng hiện đại, môi trường trong sạch, an ninh tốt và người dân thân thiện, hiếu khách.',
          history: 'Đà Nẵng có vị trí chiến lược quân sự quan trọng (cửa ngõ ra biển Đông). Năm 1858, liên quân Pháp - Tây Ban Nha nổ súng tấn công bán đảo Sơn Trà - Đà Nẵng, mở đầu cuộc xâm lược Việt Nam. Đà Nẵng cũng là nơi lưu giữ nền văn hóa Champa rực rỡ với Bảo tàng Điêu khắc Chăm lớn nhất thế giới (xây dựng năm 1915), trưng bày hàng trăm hiện vật bằng đá sa thạch và đất nung quý giá.',
          ecology: 'Đà Nẵng có độ đa dạng sinh học cao với các khu bảo tồn thiên nhiên Sơn Trà và Bà Nà - Núi Chúa. Bãi biển Mỹ Khê với bờ cát trắng mịn trải dài từng được tạp chí Forbes (Mỹ) bình chọn là một trong 6 bãi biển quyến rũ nhất hành tinh.',
          bestTime: 'Tháng 4 đến tháng 8 là mùa hè, nắng đẹp rực rỡ, thích hợp nhất để tắm biển và tham quan các điểm du lịch. Lễ hội Pháo hoa Quốc tế Đà Nẵng (DIFF) thường diễn ra vào tháng 6-7 hàng năm, thu hút hàng triệu du khách trong và ngoài nước.',
          travelTips: 'Đừng bỏ lỡ xem Cầu Rồng phun lửa và phun nước vào lúc 21:00 tối thứ 7, Chủ nhật hàng tuần. Hải sản Đà Nẵng rất tươi ngon, giá cả được niêm yết rõ ràng tại các quán bình dân lẫn nhà hàng sang trọng, ít có tình trạng "chặt chém" du khách.',
          ecoMessage: 'Tuyệt đối không cho khỉ hoang dã tại chùa Linh Ứng và bán đảo Sơn Trà ăn bánh kẹo, trái cây của người. Thức ăn của người khiến khỉ bị bệnh, béo phì và thay đổi tập tính tự nhiên (trở nên hung dữ, tấn công du khách để cướp đồ ăn).'
        }
      },
      {
        id: 'quynhon',
        name: 'Quy Nhơn - Bình Định',
        shortDescription: 'Thiên đường biển đảo hoang sơ được ví như "Maldives Việt Nam" với Eo Gió hùng vĩ và bãi biển Kỳ Co trong vắt.',
        imageUrl: 'https://www.icisequynhon.com/wp-content/uploads/2020/05/quynhon-binhdinh.jpg',
        highlights: [
            {
                id: 'qn_kyco',
                name: 'Biển Kỳ Co',
                imageUrl: 'https://scontent.iocvnpt.com/resources/portal//Images/BDH/adminbdh/DiaDiem/kyco/kyco04_637050224124696188.jpg',
                description: 'Bãi biển hoang sơ đẹp tựa Maldives với làn nước 2 màu xanh ngọc.',
                fullDescription: `Kỳ Co (thuộc xã Nhơn Lý) nằm cách trung tâm thành phố Quy Nhơn khoảng 25km. Nơi đây được mệnh danh là "Maldives của Việt Nam" nhờ vẻ đẹp hoang sơ, tinh khôi đến ngỡ ngàng.
                
                Kỳ Co có địa thế đặc biệt: ba mặt giáp núi, một mặt giáp biển, tạo thành hình cánh cung khép kín. Nước biển ở đây nổi tiếng với sự phân tầng màu sắc rõ rệt: khu vực gần bờ có màu xanh lam trong vắt nhìn thấy đáy, ra xa dần chuyển sang màu xanh đậm thẫm của đại dương.
                
                Bãi cát trắng mịn, thoai thoải và sóng rất êm, cùng với những tảng đá lớn nhỏ sắp xếp tự nhiên tạo thành những hồ bơi mini (hồ vô cực tự nhiên) rất an toàn và thú vị cho du khách ngâm mình.`,
                subImages: [
                    'https://vcdn1-dulich.vnecdn.net/2022/06/14/KyCo-1655198784-2371-1655201199.jpg?w=0&h=0&q=100&dpr=2&fit=crop&s=FyBqlrc8Y-Rwvy5HGBYcxg',
                    'https://www2.thesaigontimes.vn/wp-content/uploadsgtt/2022/04/Ky-co.jpg',
                    'https://www.elledecoration.vn/wp-content/uploads/2024/07/bienkyko.jpg'
                ],
                facts: [
                    'Vị trí: Xã Nhơn Lý, Quy Nhơn.',
                    'Đặc điểm: Nước biển 2 màu xanh ngọc và xanh dương.',
                    'Phương tiện: Cano (phổ biến) hoặc đường bộ (dốc).',
                    'Trải nghiệm: Tắm biển, lặn ngắm san hô Bãi Dứa.'
                ],
                activityTip: 'Nên mua tour trọn gói đi cano từ bến Nhơn Lý, bao gồm lặn ngắm san hô tại Bãi Dứa và ăn trưa hải sản (khoảng 450k-500k/người). Đây là cách an toàn và trọn vẹn nhất. Thời gian đẹp nhất để tắm biển và chụp ảnh là buổi sáng (8h00-11h00) khi nắng lên cao làm nước biển trong thấu đáy.'
            },
            {
                id: 'qn_eogio',
                name: 'Eo Gió',
                imageUrl: 'https://statics.vinpearl.com/eo-gio-quy-nhon-1_1703490274.jpg',
                description: 'Cung đường đi bộ ven biển đẹp nhất Việt Nam với vách đá hùng vĩ.',
                fullDescription: `Eo Gió là một eo biển nhỏ hình phễu, nơi đón gió mạnh nhất Quy Nhơn. Cảnh quan nơi đây mang vẻ đẹp hoang dại và hùng vĩ với những rặng núi đá cao trập trùng ôm trọn bãi biển đầy đá cuội.
                
                Dưới tác động của sóng và gió biển qua hàng triệu năm, các vách đá bị bào mòn tạo nên những hình thù kỳ dị, nhiều hang động như hang Ba, hang Dơi, hang Sức Khỏe... tạo nên một bảo tàng địa chất sống động.
                
                Điểm check-in nổi tiếng nhất là con đường đi bộ bằng bê tông chạy dọc theo lưng chừng núi, với hàng rào sơn đỏ trắng uốn lượn đẹp mắt. Đứng từ đây, bạn có thể nghe tiếng sóng vỗ rì rào vào vách đá và ngắm nhìn biển trời bao la, cảm giác như đang lạc bước ở đảo Jeju (Hàn Quốc).`,
                subImages: [
                    'https://top7vietnam.sgtiepthi.vn/wp-content/uploads/2022/10/Eo-gio-quy-nhon-1920x1280-1.jpg',
                    'https://bizweb.dktcdn.net/100/514/927/files/tour-du-lich-eo-gio-ky-co-cam-nang-du-lich-va-cac-tour-tron-goi-pha-van-travel-2.jpg?v=1753238780080',
                    'https://statics.vinpearl.com/eo-gio-quy-nhon-4_1703490354.jpg'
                ],
                facts: [
                    'Vị trí: Thôn Lý Lương, xã Nhơn Lý.',
                    'Đặc điểm: Eo biển hình phễu đón gió.',
                    'Điểm nhấn: Con đường đi bộ ven vách núi.',
                    'Lân cận: Tịnh xá Ngọc Hòa với tượng Phật đôi.'
                ],
                activityTip: 'Nên đi Eo Gió vào sáng sớm bình minh để ngắm mặt trời mọc tuyệt đẹp hoặc chiều mát. Buổi trưa rất nắng và nóng vì khu vực này ít cây xanh che bóng. Ngay cạnh Eo Gió là Tịnh xá Ngọc Hòa với tượng Phật Đôi Quan Thế Âm cao nhất Việt Nam (30m), một mặt vàng hướng núi, một mặt bạc hướng biển, cầu mong mưa thuận gió hòa cho ngư dân.'
            }
        ],
        details: {
          overview: 'Quy Nhơn (tỉnh Bình Định) là thành phố biển hiền hòa, nép mình bên dãy núi Phương Mai và vũng Quy Nhơn hình bán nguyệt. Nơi đây không quá ồn ào, xô bồ như Nha Trang hay Đà Nẵng mà mang vẻ đẹp yên bình, lãng mạn và chân chất của "xứ Nẫu".',
          history: 'Bình Định là vùng đất võ trời văn, quê hương của người anh hùng áo vải Quang Trung - Nguyễn Huệ và phong trào Tây Sơn hào hùng thế kỷ 18. Đây cũng từng là kinh đô Vijaya (Đồ Bàn) của vương quốc Champa từ thế kỷ 11 đến 15. Hệ thống Tháp Chàm (Tháp Đôi, Tháp Bánh Ít, Tháp Dương Long - tháp gạch cao nhất Đông Nam Á) tại Bình Định còn lại khá nhiều và đồ sộ, mang phong cách kiến trúc Bình Định đặc trưng (khỏe khoắn, hoành tráng).',
          ecology: 'Vùng biển Quy Nhơn có hệ sinh thái san hô ven bờ khá phong phú tại Hòn Khô, Kỳ Co, Cù Lao Xanh. Đầm Thị Nại là đầm nước mặn lớn nhất Bình Định, có hệ sinh thái rừng ngập mặn quan trọng, là nơi sinh sống của nhiều loài chim nước và thủy hải sản.',
          bestTime: 'Tháng 3 đến tháng 9 là mùa khô, biển êm, nắng đẹp, thích hợp nhất để du lịch biển đảo. Tháng 10 đến tháng 12 thường có mưa bão, biển động mạnh, không nên đi tour đảo bằng cano.',
          travelTips: 'Hãy thưởng thức đặc sản "Bún chả cá Quy Nhơn" (nước lèo nấu từ đầu cá thu/cá cờ ngọt thanh), Bánh xèo tôm nhảy (tôm đất tươi sống nhảy tanh tách trên chảo), Tré Bình Định, Bánh ít lá gai. Kem chống nắng và mũ rộng vành là vật bất ly thân vì nắng miền Trung rất gắt.',
          ecoMessage: 'San hô tại Kỳ Co và Hòn Khô đang bị đe dọa do lượng khách du lịch quá đông và ý thức kém. Tuyệt đối không giẫm đạp lên san hô khi lặn, không bẻ san hô mang về làm kỷ niệm. Sử dụng kem chống nắng an toàn cho san hô (reef-safe sunscreen) để giảm thiểu tác động hóa học.'
        }
      },
      {
        id: 'phongnha',
        name: 'Phong Nha - Kẻ Bàng',
        shortDescription: 'Vương quốc hang động thế giới với Sơn Đoòng kỳ vĩ, chứa đựng những bí ẩn địa chất hàng trăm triệu năm.',
        imageUrl: 'https://api.sovaba.travel/uploads/vuon_quoc_gia_phong_nha_ke_bang_80b7a52c15.jpg',
        highlights: [
            {
                id: 'pn_thienduong',
                name: 'Động Thiên Đường',
                imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzjy1A8rZ9F4uiVQmDcNRGROEJIrDFw0tfdQ&s',
                description: '"Hoàng cung trong lòng đất" với hệ thống thạch nhũ tráng lệ.',
                fullDescription: `Động Thiên Đường (Paradise Cave) được Hiệp hội Hang động Hoàng gia Anh phát hiện năm 2005, là hang động khô dài nhất châu Á với tổng chiều dài 31,4km. Hang nằm ẩn mình trong lòng Di sản Thiên nhiên Thế giới Vườn quốc gia Phong Nha - Kẻ Bàng.
                
                Cửa động nhỏ hẹp, nằm khuất sau những tán cây rừng và vách đá, chỉ vừa một người đi xuống. Tuy nhiên, khi bước vào bên trong, lòng động mở rộng thênh thang đến kinh ngạc, có nơi vòm hang cao tới 60-80m, rộng 150m, sức chứa hàng ngàn người.
                
                Hệ thống thạch nhũ và măng đá ở đây vô cùng tráng lệ, đa dạng về hình thù (Tháp Liên Hoa, Nhà Rồng, Cung Quảng Hàn, Thác Thiên Hà...) và vẫn đang trong quá trình kiến tạo (nhũ đá ướt). Hệ thống cầu gỗ lim dài 1km đi sâu vào trong động giúp du khách chiêm ngưỡng vẻ đẹp siêu thực này mà không làm tổn hại đến nền hang.`,
                subImages: [
                    'https://api.sovaba.travel/uploads/Tham_quan_Dong_Thien_Duong_04abe82bb0.png',
                    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7Qzh85Erehd5OZBRtyUQEC5Xz2_9M3I8fMA&s',
                    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpThBWPn5ky9cldyfAz5c4iA0vx4nNmy7vig&s'
                ],
                facts: [
                    'Chiều dài: 31,4 km (dài nhất Châu Á).',
                    'Chiều rộng: 30-100m, nơi rộng nhất 150m.',
                    'Chiều cao: 60-80m.',
                    'Năm phát hiện: 2005.'
                ],
                activityTip: 'Từ cổng bán vé vào chân động khoảng 1.6km, bạn nên mua vé xe điện để di chuyển. Sau đó, bạn phải leo bộ khoảng 500 bậc thang đá hoặc đi đường dốc bê tông thoai thoải để lên đến cửa động. Nhiệt độ trong hang luôn duy trì ở mức 20-21 độ C, rất mát mẻ, chênh lệch lớn với nhiệt độ bên ngoài (có thể lên tới 35-40 độ mùa hè), nên mang theo áo khoác mỏng nếu chịu lạnh kém.'
            },
            {
                id: 'pn_darkcave',
                name: 'Sông Chày - Hang Tối',
                imageUrl: 'https://cms.junglebosstours.com/assets/33c9d47c-64cd-4d22-9e33-6cf5d85a5577?width=1900&height=1266',
                description: 'Trải nghiệm du lịch mạo hiểm: Zipline, chèo Kayak và tắm bùn trong hang tối.',
                fullDescription: `Hang Tối (Dark Cave) được phát hiện năm 1990, dài 5.258m, cao 80m. Khác với Động Thiên Đường rực rỡ đèn màu, Hang Tối không có hệ thống chiếu sáng nhân tạo, giữ nguyên vẻ hoang sơ huyền bí đúng như tên gọi.
                
                Trong chiến tranh chống Mỹ, hang từng là nơi trú ẩn của bộ đội và người dân địa phương. Ngày nay, đây là điểm đến của loại hình du lịch mạo hiểm tự nhiên. Du khách sẽ đu Zipline dài 400m từ đài quan sát để đáp xuống cửa hang, sau đó bơi vào trong hang với đèn pin đội đầu.
                
                Đặc điểm thú vị nhất của Hang Tối là lớp bùn khoáng tự nhiên tinh khiết tích tụ hàng ngàn năm trong lòng hang. Lớp bùn này rất mịn và có độ nổi cao (do bão hòa khoáng chất), du khách có thể thả lỏng cơ thể nổi bồng bềnh trên mặt bùn trong bóng tối hoàn toàn - một trải nghiệm "tắm bùn" có một không hai.`,
                subImages: [
                    'https://phongnhatourist.com/wp-content/uploads/2020/03/88060507_484394255591121_5438686901894643712_n.jpg',
                    'https://image.vietgoing.com/editor/image_len1638180270.jpg',
                    'https://quangbinhtravel.vn/wp-content/uploads/2024/09/kham-pha-hang-toi.jpg'
                ],
                facts: [
                    'Chiều dài: 5.258m.',
                    'Hoạt động: Zipline 400m, Kayak, Tắm bùn.',
                    'Đặc điểm: Không có đèn điện, bùn khoáng tự nhiên.',
                    'Hệ sinh thái: Có loài Voọc Hà Tĩnh sinh sống gần cửa hang.'
                ],
                activityTip: 'Đây là tour du lịch mạo hiểm kết hợp vận động thể chất. Bạn bắt buộc phải mặc áo phao và đội mũ bảo hiểm có đèn pin. Bùn khoáng trong hang rất đặc và có lực đẩy Acsimet lớn, bạn sẽ tự nổi lên mặt bùn mà không cần bơi, một trải nghiệm cực kỳ thư giãn cho làn da. Nhớ mang theo đồ bơi (bikini/quần bơi) tối màu vì bùn có thể làm ố đồ sáng màu khó giặt sạch.'
            }
        ],
        details: {
          overview: 'Vườn quốc gia Phong Nha - Kẻ Bàng (tỉnh Quảng Bình) được UNESCO hai lần công nhận là Di sản Thiên nhiên Thế giới (năm 2003 với tiêu chí địa chất, địa mạo; năm 2015 với tiêu chí đa dạng sinh học). Nơi đây được mệnh danh là "Vương quốc hang động" với hơn 300 hang động lớn nhỏ đã được phát hiện, trong đó có Sơn Đoòng - hang động lớn nhất thế giới, Hang Én - hang động lớn thứ 3 thế giới.',
          history: 'Khối núi đá vôi Kẻ Bàng là vùng đá vôi liền khối cổ nhất châu Á, được hình thành từ cách đây hơn 400 triệu năm. Quá trình kiến tạo địa chất phức tạp và lâu dài (từ kỷ Palaeozoi) đã tạo nên những kiệt tác hang động ngầm dưới lòng đất và hệ thống sông ngầm kỳ vĩ. Trong chiến tranh Việt Nam, khu vực này (đặc biệt là phà Xuân Sơn và đường 20 Quyết Thắng ngang qua vườn quốc gia) là những trọng điểm đánh phá ác liệt của bom đạn Mỹ nhằm ngăn chặn tuyến đường chi viện Bắc - Nam.',
          ecology: 'Phong Nha - Kẻ Bàng có độ che phủ rừng lên tới 96,2%, cao nhất trong hệ thống rừng đặc dụng tại Việt Nam. Đây là nơi sinh sống của nhiều loài động vật quý hiếm nằm trong Sách Đỏ như Sao la, Mang lớn, Voọc Hà Tĩnh... Hệ thống sông ngầm và động vật hang động (như cá, tôm mù mắt) cũng là đối tượng nghiên cứu khoa học quan trọng về sự thích nghi tiến hóa.',
          bestTime: 'Tháng 4 đến tháng 8 là mùa khô, thời tiết nắng ráo, nước sông Chày và sông Son xanh trong, thích hợp nhất để tham quan hang động nước. Mùa mưa từ tháng 9 đến tháng 3 năm sau, nước sông dâng cao che lấp cửa hang, các tour du lịch hang động nước (như Phong Nha, Hang Tối, thám hiểm hang động) thường bị tạm ngưng để đảm bảo an toàn.',
          travelTips: 'Ngoài các hang phổ biến, nếu có sức khỏe tốt và tài chính dư dả, hãy thử sức với các tour thám hiểm mạo hiểm (Adventure tours) đi sâu vào vùng lõi như thám hiểm Hang Én, hệ thống hang Tú Làn hay thám hiểm Sơn Đoòng (cần đặt trước cả năm và có thể lực cực tốt).',
          ecoMessage: 'Thạch nhũ trong hang động mất hàng triệu năm để hình thành (mỗi năm chỉ dài thêm được vài mm). Tuyệt đối không chạm tay vào thạch nhũ vì mồ hôi tay chứa dầu và axit sẽ làm thạch nhũ bị "chết" (đen đi và ngừng phát triển). Không mang thức ăn vào hang động để tránh thu hút côn trùng lạ.'
        }
      }
    ]
  },
  south: {
    id: 'south',
    title: 'Miền Nam - Phóng Khoáng & Trù Phú',
    subtitle: 'Vùng đất của sông nước mênh mông, miệt vườn trĩu quả và những hòn đảo thiên đường.',
    description: 'Miền Nam Việt Nam mang vẻ đẹp bình dị, hiền hòa và phóng khoáng như chính tính cách hào sảng của con người nơi đây. Từ đô thị sầm uất đến miệt vườn sông nước Cửu Long, mỗi nơi đều để lại ấn tượng khó phai.',
    colorTheme: 'bg-blue-950',
    locations: [
      {
        id: 'hcm',
        name: 'TP. Hồ Chí Minh (Sài Gòn)',
        shortDescription: 'Hòn ngọc Viễn Đông sôi động, đầu tàu kinh tế, nơi giao thoa giữa kiến trúc cổ điển Pháp và những tòa nhà chọc trời hiện đại.',
        imageUrl: 'https://image.plo.vn/Uploaded/2026/awvbpciv/2025_04_13/tphcm-50-nam-vuon-minh-but-pha-9771-9873.jpg',
        highlights: [
            {
                id: 'sg_doclap',
                name: 'Dinh Độc Lập',
                imageUrl: 'https://vcdn1-dulich.vnecdn.net/2025/04/18/z6516648694973-259df00d1deba791e372e54b802daf3f-1744946004-1744947493.jpg?w=1200&h=0&q=100&dpr=1&fit=crop&s=gC7OZjv7APkYrENRF0QaDg',
                description: 'Chứng nhân lịch sử của ngày thống nhất đất nước 30/4/1975.',
                fullDescription: `Dinh Độc Lập (nay là Hội trường Thống Nhất) là một trong những công trình kiến trúc biểu tượng nhất của TP.HCM. Được xây dựng trên nền cũ của Dinh Norodom, công trình hiện tại do Kiến trúc sư tài ba Ngô Viết Thụ - người Việt Nam đầu tiên đoạt giải Khôi nguyên La Mã - thiết kế và khánh thành năm 1966.
                
                Kiến trúc của Dinh là sự kết hợp tài tình giữa ngôn ngữ hiện đại phương Tây (bê tông cốt thép, hình khối mạnh mẽ) và triết lý phương Đông (mặt bằng hình chữ Cát, mặt tiền hình chữ Hưng). Bên trong Dinh có hơn 100 phòng với nội thất sang trọng, phục vụ cho các hoạt động ngoại giao, giải trí và sinh hoạt của Tổng thống Việt Nam Cộng hòa.
                
                Dinh Độc Lập là nơi chứng kiến khoảnh khắc lịch sử trọng đại: Vào lúc 11h30 ngày 30/4/1975, xe tăng của Quân đội Giải phóng đã húc đổ cổng dinh, lá cờ Mặt trận Dân tộc Giải phóng miền Nam Việt Nam tung bay trên nóc dinh, đánh dấu sự kết thúc của chiến tranh và thống nhất non sông.`,
                subImages: [
                    'https://cdn.vntrip.vn/cam-nang/wp-content/uploads/2017/09/6-4.jpg',
                    'https://cdn.vntrip.vn/cam-nang/wp-content/uploads/2017/09/2-8.jpg',
                    'https://upload.wikimedia.org/wikipedia/commons/d/d0/Dinh_%C4%90%E1%BB%99c_L%E1%BA%ADp_v%C3%A0o_n%C3%A0m_2024.jpg'
                ],
                facts: [
                    'Kiến trúc sư: Ngô Viết Thụ.',
                    'Diện tích khuôn viên: 12 ha.',
                    'Số phòng: Hơn 100 phòng.',
                    'Sự kiện lịch sử: Trưa 30/4/1975 thống nhất đất nước.'
                ],
                activityTip: 'Nên mua vé tham quan bao gồm cả khu trưng bày "Từ Dinh Norodom đến Dinh Độc Lập" để hiểu rõ hơn về lịch sử biến động của vùng đất này. Đừng quên xuống tham quan khu hầm ngầm kiên cố (bunker) với hệ thống thông tin liên lạc, bản đồ chiến sự và phòng ngủ của Tổng thống vẫn còn nguyên vẹn.'
            },
             {
                id: 'sg_cuchi',
                name: 'Địa đạo Củ Chi',
                imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/0/00/W_C%E1%BB%A7_Chi_%C4%90%E1%BB%8Ba_%C4%91%E1%BA%A1o_C%E1%BB%A7_Chi_ng%E1%BB%A5y_trang.JPG',
                description: '"Thành phố ngầm" huyền thoại trong lòng đất, kỳ quan nghệ thuật quân sự.',
                fullDescription: `Địa đạo Củ Chi nằm cách trung tâm TP.HCM khoảng 70km về phía Tây Bắc. Đây là hệ thống đường hầm ngầm chằng chịt trong lòng đất với tổng chiều dài hơn 250km, được quân dân Củ Chi đào thủ công hoàn toàn bằng cuốc xẻng trong suốt thời kỳ kháng chiến chống Pháp và Mỹ (từ năm 1948).
                
                Hệ thống địa đạo được ví như một "thành phố ngầm" với 3 tầng độ sâu khác nhau (3m, 6m, 12m) có thể chịu được bom pháo hạng nặng. Bên trong có đầy đủ trạm xá, phòng ở, nhà bếp (bếp Hoàng Cầm giấu khói), kho vũ khí, giếng nước, phòng họp... giúp bộ đội bám trụ chiến đấu và sinh hoạt ngay trong vùng "đất trắng" bị oanh tạc ác liệt.
                
                Sự tồn tại của Địa đạo Củ Chi là minh chứng cho ý chí kiên cường, sự sáng tạo và sức chịu đựng phi thường của con người Việt Nam trong cuộc đấu tranh giành độc lập tự do.`,
                subImages: [
                    'https://cdn3.ivivu.com/2022/10/%C4%91%E1%BB%8Ba-%C4%91%E1%BA%A1o-c%E1%BB%A7-cho.jpg',
                    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGA-8q-dJKYwFAuWHC8ZwCb3sJ_7YlbDHjTA&s',
                    'https://i2-vnexpress.vnecdn.net/2020/09/10/dia-dao-cu-chi1-1599702941.jpg?w=1200&h=0&q=100&dpr=1&fit=crop&s=LKTqEPv664Uv2kBXnF41uw'
                ],
                facts: [
                    'Tổng chiều dài: Hơn 250 km.',
                    'Cấu trúc: 3 tầng ngầm.',
                    'Biệt danh: Vùng Đất Thép.',
                    'Đặc sản: Khoai mì (sắn) chấm muối vừng.'
                ],
                activityTip: 'Bạn sẽ được trải nghiệm chui thử một đoạn hầm ngắn (đã được nới rộng và lắp đèn cho khách du lịch) để cảm nhận sự gian khổ của cha ông. Sau khi chui hầm, hãy thưởng thức món khoai mì (sắn) luộc chấm muối vừng - món ăn chủ lực nuôi sống quân dân Củ Chi thời chiến. Khu di tích còn có trường bắn súng thể thao quốc phòng cho du khách muốn thử cảm giác bắn đạn thật.'
            }
        ],
        details: {
          overview: 'Thành phố Hồ Chí Minh (trước năm 1976 gọi là Sài Gòn) là đô thị lớn nhất, trung tâm kinh tế, văn hóa, giáo dục và đầu mối giao thông quan trọng của Việt Nam. Nằm ở vùng chuyển tiếp giữa Đông Nam Bộ và Tây Nam Bộ, thành phố có hệ thống sông ngòi chằng chịt, thuận lợi cho giao thương cảng biển. Nơi đây từng được mệnh danh là "Hòn ngọc Viễn Đông" thời Pháp thuộc.',
          history: 'Năm 1698, Lễ Thành Hầu Nguyễn Hữu Cảnh vào kinh lược phương Nam, xác lập chủ quyền và thành lập phủ Gia Định, đánh dấu sự ra đời của Sài Gòn. Trải qua hơn 300 năm hình thành và phát triển, Sài Gòn luôn là vùng đất năng động, cởi mở, nơi hội tụ và giao thoa của nhiều dòng chảy văn hóa (Việt, Hoa, Khmer, Pháp, Mỹ...). Các công trình kiến trúc Pháp cổ kính như Nhà thờ Đức Bà, Bưu điện Thành phố, Nhà hát Lớn vẫn còn hiện diện đan xen với những tòa nhà chọc trời hiện đại.',
          ecology: 'Khu dự trữ sinh quyển Cần Giờ (huyện Cần Giờ, cách trung tâm 50km) là "lá phổi xanh" của thành phố, được UNESCO công nhận năm 2000. Hệ sinh thái rừng ngập mặn Cần Giờ đóng vai trò quan trọng trong việc lọc nước, chắn sóng, chống xói mòn và là nơi sinh sống của nhiều loài thủy hải sản, khỉ đuôi dài, cá sấu hoa cà.',
          bestTime: 'TP.HCM có khí hậu nhiệt đới gió mùa cận xích đạo với hai mùa rõ rệt: mùa mưa (tháng 5-11) và mùa khô (tháng 12-4). Mùa khô là thời điểm lý tưởng nhất để tham quan, trời nắng đẹp, ít mưa. Tuy nhiên, những cơn mưa rào bất chợt vào buổi chiều mùa mưa cũng là một nét đặc trưng thú vị ("Sài Gòn chợt nắng chợt mưa").',
          travelTips: 'Giao thông Sài Gòn khá đông đúc, hãy cẩn thận tư trang khi đi dạo phố. Trải nghiệm xe buýt đường sông (Saigon Waterbus) để ngắm hoàng hôn và vẻ đẹp hiện đại của thành phố từ sông Sài Gòn là một lựa chọn tuyệt vời với giá rẻ (15k/vé). Ẩm thực đường phố Sài Gòn là thiên đường (Cơm tấm sườn bì chả, Bánh mì Huỳnh Hoa, Hủ tiếu Nam Vang, Ốc Sài Gòn).',
          ecoMessage: 'Thành phố đang nỗ lực giảm rác thải nhựa. Hãy hạn chế sử dụng hộp xốp, ly nhựa, ống hút nhựa khi mua đồ ăn mang đi (take-away). Ủng hộ các quán cà phê xanh sử dụng ly thủy tinh/inox và ống hút thân thiện môi trường.'
        }
      },
      {
        id: 'mekong',
        name: 'Miền Tây (ĐBSCL)',
        shortDescription: 'Vùng châu thổ sông Cửu Long trù phú với văn hóa chợ nổi độc đáo, vườn trái cây sai trĩu và điệu đờn ca tài tử mùi mẫn.',
        imageUrl: 'https://cdn-i2.congthuong.vn/stores/news_dataimages/thanhhuong/112016/22/08/289f35be665528403c7a60994e8061a4_cho_noi.jpg',
        highlights: [
            {
                id: 'mk_cairang',
                name: 'Chợ nổi Cái Răng',
                imageUrl: 'https://kyluc.vn/Userfiles/Upload/images/2%20NOI.jpg',
                description: 'Văn hóa chợ trên sông độc đáo, di sản văn hóa phi vật thể quốc gia.',
                fullDescription: `Chợ nổi Cái Răng (Cần Thơ) là chợ nổi lớn nhất và sầm uất nhất Đồng bằng sông Cửu Long, hình thành từ nhu cầu giao thương khi đường bộ chưa phát triển. Dù ngày nay giao thông đã thuận tiện, chợ vẫn được duy trì và phát triển thành điểm du lịch đặc sắc.
                
                Nét độc đáo nhất của chợ là phương thức quảng cáo "bẹo hàng". Người bán treo sản phẩm mình bán (khoai, bí, dưa, khóm...) lên một cây sào tre dài gọi là "cây bẹo" cắm trước mũi ghe để khách từ xa có thể nhìn thấy. Tuy nhiên, có những thứ "treo mà không bán" (quần áo của cư dân sống trên ghe) hay "bán mà không treo" (đồ ăn uống).
                
                Hòa mình vào không khí tấp nập của hàng trăm chiếc ghe xuồng lớn nhỏ, tiếng máy nổ, tiếng mái chèo khua nước và tiếng mời chào rộn rã lúc bình minh là trải nghiệm không thể quên.`,
                subImages: [
                    'https://images2.thanhnien.vn/528068263637045248/2023/12/31/h2-17040116308981801015090.jpg',
                    'https://cdn.tcdulichtphcm.vn/upload/3-2022/images/2022-07-09/1657359874-660634_orig.jpg',
                    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTW3qu9T-dIncHyAfOFVbLMtgrk0FFdqY0KAA&s'
                ],
                facts: [
                    'Vị trí: Sông Cần Thơ, quận Cái Răng.',
                    'Thời gian hoạt động: Sôi động nhất 5:00 - 9:00 sáng.',
                    'Văn hóa: "Cây bẹo" (quảng cáo hàng hóa).',
                    'Danh hiệu: Di sản văn hóa phi vật thể quốc gia.'
                ],
                activityTip: 'Nên thuê tàu du lịch từ bến Ninh Kiều đi lúc 5:00 - 5:30 sáng để kịp đón bình minh trên sông và chứng kiến cảnh chợ đông vui nhất. Trải nghiệm thú vị nhất là ăn sáng trên sông: gọi một tô hủ tiếu, bún riêu nóng hổi từ các ghe bán hàng rong và thưởng thức ngay trên chiếc thuyền tròng trành sóng nước.'
            },
            {
                id: 'mk_trasu',
                name: 'Rừng tràm Trà Sư',
                imageUrl: 'https://mia.vn/media/uploads/blog-du-lich/rung-tram-tra-su-5-1731916670.jpg',
                description: 'Thảm bèo xanh ngút ngàn, thiên đường của các loài chim nước.',
                fullDescription: `Rừng tràm Trà Sư (An Giang) là khu rừng ngập nước tiêu biểu nhất cho vùng Tây sông Hậu với diện tích 845 ha. Đây là thiên đường xanh ngắt với những cây tràm cổ thụ đứng trong nước và hệ thống bèo phủ kín mặt nước.
                
                Vào mùa nước nổi (tháng 9-11), vẻ đẹp của Trà Sư đạt đến đỉnh cao. Mặt nước được phủ kín bởi lớp bèo cám li ti và bèo tai tượng, tạo cảm giác như đi trên những tấm thảm nhung xanh mềm mại. Tắc ráng (thuyền máy) sẽ rẽ sóng đưa bạn đi sâu vào rừng, đánh thức những đàn chim đang kiếm ăn.
                
                Đây là ngôi nhà của hơn 70 loài chim (trong đó có 2 loài quý hiếm là Giang sen và Điêng điểng), cùng nhiều loài thú, bò sát và thủy sản. Cây cầu tre "Vạn bước" xuyên rừng dài nhất Việt Nam cũng là điểm check-in hấp dẫn tại đây.`,
                subImages: [
                    'https://cdn.nhandan.vn/images/1ef398c4e2fb4bf07980a2ded785b3efc6ea176cc9ca1a0eb59746da55c7d234f9799cf84d7340cd1a700412e8984e3b8b8d271d09a7cb41bb344c0702bcb2dd916c59155e9d2a01be61f6ea02b8af51/anh-1-bai-18-hdtt-sao-mai-5757.jpg',
                    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTD-9usqJBdhLpFeB7akNZb5XB6SuQTWXYFiA&s',
                    'https://images.baodantoc.vn/uploads/2021/Th%C3%A1ng_10/Ng%C3%A0y_20/Anh/Tram%20su/5-To%C3%A0n%20c%E1%BA%A3nh%20r%E1%BB%ABng%20Tr%C3%A0m%20Tr%C3%A0%20S%C6%B0-1.jpg'
                ],
                facts: [
                    'Diện tích: 845 ha.',
                    'Động vật: > 70 loài chim, trong đó có Giang sen (Sách Đỏ).',
                    'Điểm nhấn: Cầu tre dài nhất Việt Nam xuyên rừng.',
                    'Thời điểm đẹp nhất: Mùa nước nổi (tháng 9-11).'
                ],
                activityTip: 'Thuyền máy (tắc ráng) sẽ đưa bạn đi sâu vào rừng, sau đó bạn sẽ chuyển sang xuồng ba lá chèo tay để len lỏi vào khu vực chim làm tổ. Hãy giữ im lặng để không làm chim bay đi. Đừng quên leo lên Vọng gác (đài quan sát) cao 23m và dùng kính viễn vọng (tầm nhìn 25km) để ngắm toàn cảnh rừng tràm bao la và tượng Phật Di Lặc trên núi Cấm xa xa.'
            }
        ],
        details: {
          overview: 'Đồng bằng sông Cửu Long (hay còn gọi là Miền Tây) là vùng cực Nam của Tổ quốc, được bồi đắp bởi phù sa sông Tiền và sông Hậu (hai nhánh lớn của sông Mekong chảy vào Việt Nam). Đây là vùng trọng điểm sản xuất lương thực, thủy sản và trái cây lớn nhất cả nước (được ví như "Vựa lúa của Việt Nam").',
          history: 'Vùng đất phương Nam trù phú này được khai phá cách đây hơn 300 năm. Quá trình "mang gươm đi mở cõi" của cha ông ta đã biến vùng đất hoang vu sình lầy thành những cánh đồng thẳng cánh cò bay. Văn hóa Miền Tây là sự giao thoa hài hòa, đặc sắc giữa văn hóa của người Kinh, người Khmer, người Hoa và người Chăm, thể hiện rõ nét qua các lễ hội (như Lễ hội Ok Om Bok, Tết Chol Chnam Thmay) và kiến trúc chùa chiền (Chùa Dơi, Chùa Chén Kiểu).',
          ecology: 'Hệ sinh thái đất ngập nước đóng vai trò sống còn đối với khu vực này. Các vườn quốc gia như Tràm Chim (Đồng Tháp - nơi bảo tồn loài Sếu đầu đỏ quý hiếm), U Minh Thượng (Kiên Giang) và U Minh Hạ (Cà Mau) là những khu Ramsar quan trọng của thế giới, bảo tồn đa dạng sinh học đất ngập nước.',
          bestTime: 'Mùa nước nổi (tháng 9 đến tháng 11) là mùa đẹp nhất và đặc trưng nhất của miền Tây, khi nước từ thượng nguồn Mekong tràn về các cánh đồng mang theo tôm cá, bông điên điển nở vàng, bông súng nở tím. Mùa hè (tháng 6 đến tháng 8) là mùa trái cây chín rộ (chôm chôm, sầu riêng, măng cụt, nhãn), thích hợp cho du lịch sinh thái miệt vườn.',
          travelTips: 'Người miền Tây cực kỳ hiếu khách, chân chất và hào sảng. Hãy thử ở Homestay nhà dân để trải nghiệm cuộc sống sông nước thực thụ. Nghe đờn ca tài tử Nam Bộ - di sản văn hóa phi vật thể đại diện của nhân loại. Thưởng thức các món đặc sản dân dã: lẩu mắm, cá lóc nướng trui, bánh xèo miền Tây, chuột đồng nướng.',
          ecoMessage: 'ĐBSCL đang chịu ảnh hưởng nặng nề của biến đổi khí hậu (nước biển dâng, hạn mặn xâm nhập) và các đập thủy điện thượng nguồn. Rác thải nhựa trên sông rạch cũng là vấn đề nhức nhối. Hãy du lịch có trách nhiệm: không vứt rác, vỏ chai nhựa xuống kênh rạch, sông ngòi.'
        }
      },
      {
        id: 'dalat',
        name: 'Đà Lạt - Lâm Đồng',
        shortDescription: 'Thành phố ngàn hoa mộng mơ với khí hậu ôn đới mát mẻ quanh năm, những đồi thông reo và biệt thự cổ kiểu Pháp.',
        imageUrl: 'https://dulichvn.org.vn/nhaptin/uploads/images/2023/Thang12/512Da-Lat-hanh-trinh-130-nam-va-dien-mao-thanh-pho-trong-tuong-lai-1.jpg',
        highlights: [
            {
                id: 'dl_langbiang',
                name: 'Núi Langbiang',
                imageUrl: 'https://mia.vn/media/uploads/blog-du-lich/langbiang-01-1691202638.jpg',
                description: 'Nóc nhà Đà Lạt, chứng nhân cho tình yêu huyền thoại K’lang và H’biang.',
                fullDescription: `Khu du lịch núi Langbiang nằm cách trung tâm thành phố Đà Lạt 12km về phía Bắc. Đây là đỉnh núi cao nhất khu vực Đà Lạt, gồm hai ngọn chính là Núi Ông và Núi Bà. 
                
                Tên gọi Langbiang gắn liền với thiên tình sử bi thương của chàng K’lang (người Lạch) và nàng H’biang (người Chil). Do khác bộ tộc, tình yêu của họ bị ngăn cấm. Cái chết của họ đã khiến các già làng hối hận, quyết định xóa bỏ hủ tục và thống nhất các bộ tộc thành dân tộc K'Ho ngày nay. Ngọn núi cao nhất mang tên chàng và ngọn bên cạnh mang tên nàng để tưởng nhớ.
                
                Đỉnh Ra-đa (1.929m) là điểm tham quan phổ biến nhất, nơi có thể ngắm toàn cảnh thành phố trong sương, Suối Vàng, Suối Bạc. Những người ưa mạo hiểm có thể trekking chinh phục đỉnh Núi Bà cao 2.167m.`,
                subImages: [
                    'https://ik.imagekit.io/tvlk/image/imageResource/2024/04/11/1712817356995-55d88d596ea31b1309d1f687928e794a.webp',
                    'https://mia.vn/media/uploads/blog-du-lich/kham-pha-dinh-langbiang-noc-nha-cua-da-lat-4-1634525380.jpg',
                    'https://images.vietnamtourism.gov.vn/vn/images/2021/lamdong.lanbiang.jpg'
                ],
                facts: [
                    'Độ cao đỉnh Ra-đa: 1.929m.',
                    'Huyền thoại: Chuyện tình chàng K’lang và nàng H’biang.',
                    'Dân tộc bản địa: Cơ Ho (K\'Ho).',
                    'Phương tiện lên đỉnh: Xe Jeep chuyên dụng.'
                ],
                activityTip: 'Du khách không thể đi xe máy cá nhân lên đỉnh mà phải gửi xe dưới chân núi và thuê xe Jeep chuyên dụng (giá vé ghép đoàn khoảng 100k-120k/người). Cảm giác ngồi trên xe Jeep leo dốc uốn lượn qua rừng thông rất phấn khích và mạo hiểm. Trên đỉnh gió rất mạnh và lạnh, hãy giữ chặt mũ nón và mặc áo ấm.'
            },
            {
                id: 'dl_truclam',
                name: 'Thiền viện Trúc Lâm',
                imageUrl: 'https://mia.vn/media/uploads/blog-du-lich/kinh-nghiem-di-thien-vien-truc-lam-sieu-hot-ban-khong-nen-bo-lo-1-1635831045.jpeg',
                description: 'Chốn thanh tịnh giữa rừng thông soi bóng xuống hồ Tuyền Lâm.',
                fullDescription: `Thiền viện Trúc Lâm Đà Lạt là một trong 3 thiền viện lớn nhất Việt Nam thuộc phái Trúc Lâm Yên Tử, tọa lạc trên núi Phượng Hoàng, nhìn xuống hồ Tuyền Lâm xanh biếc.
                
                Được xây dựng năm 1993, kiến trúc thiền viện mang đậm nét Á Đông, hài hòa tuyệt đối với thiên nhiên. Khuôn viên chùa được bao bọc bởi rừng thông ba lá bạt ngàn và những vườn hoa rực rỡ quanh năm (hoa sim tím, bông gòn úc, phù dung...). Không gian nơi đây luôn thanh tịnh, chỉ có tiếng chuông gió leng keng và tiếng thông reo vi vu.
                
                Từ cổng chính đi xuống 140 bậc đá là hồ Tuyền Lâm - hồ nước ngọt rộng nhất Đà Lạt (320 ha). Hồ nước trong xanh, tĩnh lặng, được tạo thành bởi đập nước chắn suối Tía, là nơi lý tưởng để du ngoạn thuyền và cắm trại.`,
                subImages: [
                    'https://statics.vinpearl.com/thien-vien-truc-lam-da-lat-2_1690967479.jpg',
                    'https://vj-prod-website-cms.s3.ap-southeast-1.amazonaws.com/depositphotos75049325xl-1727661791750.jpg',
                    'https://statics.vinpearl.com/thien-vien-truc-lam-da-lat-1_1690967448.jpg'
                ],
                facts: [
                    'Năm khánh thành: 1994.',
                    'Tông phái: Thiền tông Trúc Lâm Yên Tử.',
                    'Vị trí: Núi Phượng Hoàng.',
                    'Hồ Tuyền Lâm: Hồ nước ngọt lớn nhất Đà Lạt (320 ha).'
                ],
                activityTip: 'Cách thú vị nhất để đến Thiền viện là đi cáp treo từ đồi Robin (giá vé khứ hồi khoảng 100k). Bạn sẽ được bay lơ lửng trên những rừng thông bạt ngàn. Sau khi viếng chùa, hãy đi bộ xuống bến thuyền hồ Tuyền Lâm để thuê thuyền du ngoạn vào sâu trong hồ, thăm khu du lịch Đá Tiên, Nam Qua hoặc ngắm lá phong (theo mùa).'
            }
        ],
        details: {
          overview: 'Đà Lạt là thành phố tỉnh lỵ của tỉnh Lâm Đồng, nằm trên cao nguyên Lâm Viên ở độ cao trung bình 1.500m so với mực nước biển. Nhờ độ cao này, Đà Lạt có khí hậu miền núi ôn hòa dịu mát quanh năm, nhiệt độ trung bình 18-21 độ C, khác biệt hoàn toàn với khí hậu nhiệt đới nóng ẩm của miền Nam Việt Nam. Thành phố nổi tiếng với sương mù, rừng thông, hàng ngàn loài hoa ôn đới và kiến trúc biệt thự Pháp cổ.',
          history: 'Năm 1893, bác sĩ Alexandre Yersin đã thám hiểm cao nguyên Langbiang và đề xuất với Toàn quyền Đông Dương Paul Doumer xây dựng trạm nghỉ dưỡng tại đây cho người Pháp. Đồ án xây dựng Đà Lạt được triển khai bài bản từ đầu thế kỷ 20, biến nơi đây thành "Tiểu Paris" với quy hoạch kiến trúc và cảnh quan mẫu mực. Dân cư Đà Lạt là sự hội tụ của người dân từ khắp các vùng miền (đặc biệt là người miền Bắc và miền Trung) cùng với người Pháp và các dân tộc bản địa (Lạch, Chil, Srê), tạo nên nét văn hóa "Hiền hòa, Thanh lịch, Mến khách".',
          ecology: 'Rừng thông ba lá (Pinus kesiya) là loài cây đặc trưng nhất, tạo nên vẻ đẹp và khí hậu trong lành của Đà Lạt. Đà Lạt cũng là trung tâm sản xuất rau và hoa công nghệ cao lớn nhất Việt Nam, cung cấp nông sản sạch và hoa tươi cho cả nước và xuất khẩu.',
          bestTime: 'Tháng 11 đến tháng 3 là mùa khô, thời tiết đẹp nhất, trời trong xanh, không mưa. Tháng 11 có hoa dã quỳ nở vàng rực các cung đường ngoại ô. Tháng 1-2 có hoa mai anh đào nở hồng rực rỡ khắp phố núi. Mùa mưa (tháng 5-10) thường có mưa dầm vào buổi chiều, không khí ẩm ướt và se lạnh, thích hợp cho những ai yêu sự lãng mạn và yên tĩnh.',
          travelTips: 'Đà Lạt nổi tiếng là "thành phố 3 không": không đèn đỏ (hiện nay đã lắp đặt một vài chốt ở các nút giao lớn nhưng vẫn rất ít), không xích lô, không điều hòa (trước đây, nay nhiều khách sạn đã lắp để sưởi ấm). Hãy thưởng thức sữa đậu nành nóng, bánh tráng nướng (Pizza Đà Lạt), lẩu gà lá é, lẩu bò ba toa, kem bơ. Mang theo áo ấm dày vì đêm xuống rất lạnh.',
          ecoMessage: 'Sự phát triển ồ ạt của nhà kính nông nghiệp đang làm nóng Đà Lạt (hiệu ứng nhà kính cục bộ) và gây lũ lụt ở vùng hạ lưu. Hãy ủng hộ du lịch sinh thái dưới tán rừng thay vì các điểm check-in bê tông hóa. Không xả rác tại các đồi thông hoang sơ và hồ nước.'
        }
      },
      {
        id: 'phuquoc',
        name: 'Đảo Phú Quốc',
        shortDescription: 'Đảo Ngọc thiên đường, hòn đảo lớn nhất Việt Nam với những bãi biển cát trắng mịn như kem và hoàng hôn rực rỡ.',
        imageUrl: 'https://phuquoctrip.com/files/images/vui-choi-phu-quoc/NAM%20%C4%90%E1%BA%A2O%20PH%C3%9A%20QU%E1%BB%90C-min%20(1).png',
        highlights: [
            {
                id: 'pq_baisao',
                name: 'Bãi Sao',
                imageUrl: 'https://static.vinwonders.com/production/bai-sao-phu-quoc-thumb-1.jpg',
                description: 'Bãi biển đẹp nhất Phú Quốc với cát trắng mịn như kem.',
                fullDescription: `Bãi Sao nằm ở phía Đông Nam đảo Phú Quốc, cách thị trấn Dương Đông khoảng 25km. Tên gọi "Bãi Sao" xuất phát từ truyền thuyết dân gian kể rằng ngày xưa, mỗi khi hoàng hôn buông xuống, hàng ngàn chú sao biển từ đại dương lại tràn lên bờ cát để "tắm trăng", tạo nên cảnh tượng lung linh huyền ảo.
                
                Bãi Sao được mệnh danh là "Thiên đường biển đảo" và thường xuyên lọt top các bãi biển hoang sơ đẹp nhất thế giới. Điểm đặc biệt nhất của Bãi Sao là màu cát. Cát ở đây không vàng như biển Nha Trang, cũng không vàng nâu như biển Vũng Tàu, mà có màu trắng tinh và mịn màng như kem.
                
                Bãi biển có hình cánh cung, được ôm trọn bởi hai dải núi thoai thoải, nên sóng ở đây cực kỳ êm ả, mặt nước phẳng lặng và trong vắt, mực nước nông và an toàn cho cả trẻ em.`,
                subImages: [
                    'https://ik.imagekit.io/tvlk/blog/2022/07/dHj0gcod-bai-sao-8.jpg',
                    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8xQjcA39-dLmLwz8yfYrq7EKxYoyOZvjUwA&s',
                    'https://media-cdn-v2.laodong.vn/Storage/NewsPortal/2023/1/18/1139445/Sun-1.jpg'
                ],
                facts: [
                    'Vị trí: Ấp Bãi Sao, thị trấn An Thới.',
                    'Đặc điểm cát: Trắng mịn như kem.',
                    'Hình dáng: Cánh cung.',
                    'Huyền thoại: Nơi sao biển lên "tắm trăng".'
                ],
                activityTip: 'Ở đây có cây dừa đổ và chiếc xích đu huyền thoại, là điểm check-in "sống ảo" không thể thiếu. Thời điểm đẹp nhất trong ngày là buổi sáng sớm hoặc buổi trưa khi nắng lên cao làm nước biển trong vắt thấu đáy. Hãy thử món gỏi cá trích cuốn rau rừng tại các nhà hàng ven biển - đặc sản trứ danh của Phú Quốc.'
            },
             {
                id: 'pq_rachvem',
                name: 'Làng chài Rạch Vẹm',
                imageUrl: 'https://mia.vn/media/uploads/blog-du-lich/huong-dan-duong-di-lang-chai-rach-vem-phu-quoc-1616758232.jpg',
                description: '"Vương quốc sao biển" hoang sơ và bình yên.',
                fullDescription: `Làng chài Rạch Vẹm nằm ở phía Bắc đảo, cách Dương Đông khoảng 25km. Đường đi vào làng chài đi qua bìa rừng nguyên sinh khá gập ghềnh và bụi bặm, nhưng chính điều đó đã giúp nơi đây giữ được vẻ yên bình, ít bị du lịch hóa.
                
                Đây là nơi sinh sống của khoảng 180 hộ dân chài lưới, sống trong những ngôi nhà sàn đơn sơ dựng trên biển. Rạch Vẹm được cộng đồng du lịch mệnh danh là "Vương quốc của sao biển". Vào mùa khô (tháng 11 đến tháng 4), khi nước biển rút, hàng ngàn con sao biển đỏ rực (sao biển gai đỏ) hiện rõ dưới làn nước trong vắt hoặc nằm phơi mình trên bãi cát trắng phau.
                
                Khung cảnh những cây cầu gỗ nối dài ra các nhà bè nuôi cá giữa biển trời mênh mông tạo nên nét đẹp mộc mạc, hoang sơ hiếm có.`,
                subImages: [
                    'https://mia.vn/media/uploads/blog-du-lich/lang-chai-rach-vem-vuong-quoc-sao-bien-tren-dao-ngoc-01-1611111659.jpg',
                    'https://mia.vn/media/uploads/blog-du-lich/lang-chai-rach-vem-vuong-quoc-sao-bien-tren-dao-ngoc-18-1611111661.jpg',
                    'https://phuquocxanh.com/vi/wp-content/uploads/2016/04/rach-vem-dao-phu-quoc-copy.jpg'
                ],
                facts: [
                    'Vị trí: Phía Bắc đảo Phú Quốc.',
                    'Biệt danh: Vương quốc sao biển.',
                    'Loài sao biển: Sao biển gai đỏ.',
                    'Đặc sản: Hải sản tươi sống trên nhà bè.'
                ],
                activityTip: 'Khi chụp ảnh với sao biển, tuyệt đối KHÔNG nhấc chúng lên khỏi mặt nước quá 15 giây, vì sự thay đổi nhiệt độ và mất nước đột ngột sẽ khiến chúng bị stress, tổn thương mô và chết. Hãy để chúng nằm yên trong môi trường nước tự nhiên. Rạch Vẹm cũng là nơi thưởng thức hải sản tươi sống ngon và rẻ nhất Phú Quốc ngay trên các nhà bè của ngư dân.'
            }
        ],
        details: {
          overview: 'Phú Quốc (tỉnh Kiên Giang) là hòn đảo lớn nhất Việt Nam với diện tích 589 km² (xấp xỉ diện tích đảo quốc Singapore). Năm 2021, Phú Quốc trở thành thành phố đảo đầu tiên của Việt Nam. Nơi đây sở hữu tài nguyên du lịch đẳng cấp quốc tế với những bãi biển tuyệt đẹp, rừng nguyên sinh, di tích lịch sử và hệ thống cơ sở hạ tầng nghỉ dưỡng, vui chơi giải trí sang trọng.',
          history: 'Phú Quốc có vị trí chiến lược quan trọng trên vùng biển Tây Nam. Trong lịch sử, đây từng là căn cứ nuôi chí phục thù của chúa Nguyễn Ánh (Gia Long) trong những ngày đầu chống lại nhà Tây Sơn. Trong chiến tranh Đông Dương và chiến tranh Việt Nam, thực dân Pháp và đế quốc Mỹ đã xây dựng "Trại giam tù binh Phú Quốc" (Nhà lao Cây Dừa) - nơi giam giữ hơn 40.000 tù binh cộng sản, nổi tiếng với các hình thức tra tấn tàn bạo nhất trong lịch sử.',
          ecology: 'Vườn quốc gia Phú Quốc chiếm hơn 50% diện tích đảo, bảo tồn hệ sinh thái rừng nhiệt đới hải đảo còn nguyên vẹn nhất Việt Nam. Vùng biển Phú Quốc có hệ sinh thái thảm cỏ biển và rạn san hô phong phú, là môi trường sống quan trọng của loài Bò biển (Dugong) và Đồi mồi (rùa biển) đang có nguy cơ tuyệt chủng. Đặc sản nổi tiếng toàn cầu là Nước mắm Phú Quốc (làm từ cá cơm than với độ đạm cao) và Hồ tiêu Phú Quốc (thơm, cay nồng).',
          bestTime: 'Tháng 11 đến tháng 4 năm sau là mùa khô, thời tiết đẹp nhất, biển êm, trời trong xanh, thích hợp lặn ngắm san hô và tắm biển. Mùa mưa (tháng 5-10) thường có sóng lớn ở bờ Tây (khu vực Bãi Trường), gió mạnh, nước đục hơn, tuy nhiên bãi Sao và bãi Khem ở bờ Đông vẫn khá êm ả.',
          travelTips: 'Nên thuê xe máy để tự do khám phá xuyên đảo (trục đường Bắc - Nam đảo dài khoảng 50km). Ngắm hoàng hôn rực lửa tại Sunset Sanato hoặc Dinh Cậu là trải nghiệm "must-try". Nên đi tour 4 đảo bằng cano để lặn ngắm san hô tại Hòn Móng Tay, Hòn Gầm Ghì, Hòn Mây Rút.',
          ecoMessage: 'Bảo vệ rạn san hô và thảm cỏ biển là bảo vệ nguồn lợi thủy sản và tương lai du lịch của đảo. Không mua các sản phẩm lưu niệm làm từ xác động vật biển (đồi mồi, sao biển khô, ốc tù và, san hô). Hạn chế xả rác nhựa, vì Phú Quốc đang gặp áp lực rất lớn về vấn đề xử lý rác thải sinh hoạt và du lịch.'
        }
      },
      {
        id: 'condao',
        name: 'Côn Đảo (Bà Rịa - Vũng Tàu)',
        shortDescription: 'Vùng đất thiêng liêng ghi dấu lịch sử hào hùng và là thiên đường nghỉ dưỡng sinh thái hoang sơ giữa biển khơi.',
        imageUrl: 'https://condao.com.vn/uploads/news/2023_03/toan-canh-thi-tran-con-dao_1.jpg',
        highlights: [
            {
                id: 'cd_baycanh',
                name: 'Hòn Bảy Cạnh',
                imageUrl: 'https://image.vietgoing.com/editor/image_mqf1638760489.jpg',
                description: 'Khu bảo tồn rùa biển lớn nhất Việt Nam, nơi xem rùa đẻ trứng.',
                fullDescription: `Hòn Bảy Cạnh là hòn đảo lớn thứ hai trong quần đảo Côn Đảo. Toàn bộ đảo được che phủ bởi rừng nguyên sinh nhiệt đới và rừng ngập mặn phát triển trên nền cát pha san hô chết - một hệ sinh thái độc đáo hiếm nơi nào có.
                
                Bãi Cát Lớn trên Hòn Bảy Cạnh là bãi đẻ trứng lớn nhất của rùa biển (Vích - Chelonia mydas) tại Việt Nam. Vào mùa sinh sản (tháng 4 - 10), mỗi đêm có thể có hàng chục cá thể rùa mẹ bò lên bãi cát đào tổ đẻ trứng.
                
                Tại đây có trạm kiểm lâm bảo vệ nghiêm ngặt ngày đêm. Ngoài xem rùa đẻ, du khách còn có thể lặn ngắm san hô (snorkeling) vì rạn san hô ở đây rất đa dạng (dạng bàn, dạng cành, dạng khối) và được bảo tồn gần như nguyên vẹn.`,
                subImages: [
                    'https://cdn.vntrip.vn/cam-nang/wp-content/uploads/2017/11/hai-dang-bay-canh.jpg',
                    'https://image.vietgoing.com/editor/image_kua1638760481.jpg',
                    'https://cdn.condao.express/wp-content/uploads/thoi-diem-dep-nhat-de-du-lich-hon-bay-canh-la-thang-3-den-thang-9.jpg'
                ],
                facts: [
                    'Diện tích: 683 ha.',
                    'Hệ sinh thái: Rừng ngập mặn trên cát pha san hô.',
                    'Đặc điểm: Bãi đẻ rùa biển lớn nhất Việt Nam.',
                    'Số lượng rùa: Hàng trăm cá thể rùa mẹ mỗi năm.'
                ],
                activityTip: 'Để xem rùa đẻ trứng, bạn phải mua tour sinh thái hoặc xin giấy phép của Vườn quốc gia để ngủ đêm tại trạm kiểm lâm (số lượng hạn chế). Mùa rùa đẻ cao điểm từ tháng 4 đến tháng 10. Khi xem rùa đẻ ban đêm, phải tuyệt đối tuân thủ hướng dẫn của kiểm lâm: giữ im lặng, không hút thuốc, không chiếu đèn pin hay đèn flash điện thoại vào mắt rùa (chỉ dùng đèn ánh sáng đỏ chuyên dụng của kiểm lâm).'
            },
            {
                id: 'cd_hangduong',
                name: 'Nghĩa trang Hàng Dương',
                imageUrl: 'https://hnm.1cdn.vn/2024/02/03/hd43.jpg',
                description: 'Nơi yên nghỉ linh thiêng của hàng vạn chiến sĩ cách mạng.',
                fullDescription: `Nghĩa trang Hàng Dương là nghĩa trang liệt sĩ lớn nhất tại Côn Đảo, nơi yên nghỉ của hàng vạn chiến sĩ cách mạng và người yêu nước qua nhiều thế hệ tù đày (từ năm 1862 đến 1975).
                
                Nghĩa trang rộng 190.000m², được chia làm 4 khu A, B, C, D với gần 2.000 ngôi mộ, trong đó chỉ có hơn 700 ngôi mộ xác định được tên tuổi. Nổi tiếng nhất là mộ của nữ anh hùng Lực lượng vũ trang nhân dân Võ Thị Sáu (khu B), cố Tổng bí thư Lê Hồng Phong (khu A), nhà yêu nước Nguyễn An Ninh (khu A).
                
                Khác với vẻ u ám thường thấy ở các nghĩa trang, Hàng Dương rất đẹp, thanh tịnh và trang nghiêm dưới bóng mát của những hàng dương (phi lao) cổ thụ rì rào gió biển. Đây là địa chỉ đỏ giáo dục truyền thống cách mạng cho thế hệ trẻ.`,
                subImages: [
                    'https://hnm.1cdn.vn/2024/02/03/hd45.jpg',
                    'https://cdn.tcdulichtphcm.vn/upload/3-2023/images/2023-07-20/picture-5-1689849519-553-width1467height979.jpg',
                    'https://static-images.vnncdn.net/files/publish/2023/7/4/ben-trong-nghia-trang-hang-duong-o-con-dao-605.jpg?width=0&s=AAyucJckh2rL7Py2MfxWAg'
                ],
                facts: [
                    'Diện tích: 19 ha.',
                    'Số lượng mộ: Gần 2.000 ngôi mộ.',
                    'Phân khu: 4 khu (A, B, C, D).',
                    'Nhân vật lịch sử: Võ Thị Sáu, Lê Hồng Phong, Nguyễn An Ninh.'
                ],
                activityTip: 'Một nét văn hóa tâm linh đặc biệt ở Côn Đảo là người dân và du khách thường đi viếng mộ cô Sáu và các liệt sĩ vào ban đêm (từ 22h00 - 0h00) vì tin rằng đây là giờ linh thiêng nhất. Nghĩa trang mở cửa 24/24. Hãy chuẩn bị đồ lễ (hoa trắng, trái cây, gương lược...) và ăn mặc lịch sự, kín đáo, đi nhẹ nói khẽ để tỏ lòng thành kính.'
            }
        ],
        details: {
          overview: 'Côn Đảo là một quần đảo gồm 16 hòn đảo lớn nhỏ nằm ngoài khơi tỉnh Bà Rịa - Vũng Tàu, cách Vũng Tàu 97 hải lý. Từng được biết đến là "Địa ngục trần gian" trong quá khứ, ngày nay Côn Đảo đã chuyển mình thành thiên đường du lịch nghỉ dưỡng và tâm linh, được tạp chí Lonely Planet (Mỹ) bình chọn là một trong những hòn đảo bí ẩn và quyến rũ nhất hành tinh.',
          history: 'Hệ thống Nhà tù Côn Đảo tồn tại 113 năm (1862-1975) dưới thời Pháp thuộc và Mỹ - Ngụy. Đây là nơi giam giữ, đày ải và tra tấn dã man những người tù chính trị, tử tù và những người yêu nước. Các di tích như Trại Phú Hải, Chuồng Cọp Pháp (xây dựng năm 1940), Chuồng Cọp Mỹ (xây dựng năm 1971) với các hình thức tra tấn tàn khốc là bằng chứng đanh thép cho tội ác chiến tranh và tinh thần đấu tranh bất khuất của người tù cách mạng.',
          ecology: 'Vườn quốc gia Côn Đảo là khu Ramsar thứ 6 của Việt Nam và là thành viên của Mạng lưới các khu bảo tồn rùa biển Ấn Độ Dương - Đông Nam Á (IOSEA). Hệ sinh thái tại đây hội tụ cả 4 kiểu rừng và biển hiếm có: rừng mưa nhiệt đới hải đảo, rừng ngập mặn, thảm cỏ biển và rạn san hô. Đây là nơi hiếm hoi ở Việt Nam còn tìm thấy quần thể Bò biển (Dugong) sinh sống và kiếm ăn trên các thảm cỏ biển.',
          bestTime: 'Tháng 3 đến tháng 9 là thời điểm biển êm nhất, dù là mùa mưa nhưng mưa thường chỉ kéo dài khoảng 1 tiếng rồi tạnh ngay, nắng đẹp. Đây cũng là mùa rùa đẻ trứng và lặn ngắm san hô tuyệt nhất. Tháng 10 đến tháng 2 năm sau là mùa gió chướng, biển động mạnh, sóng lớn, tàu bè ra đảo có thể bị hoãn, nhưng phía Tây và Tây Nam đảo vẫn êm đềm.',
          travelTips: 'Côn Đảo rất an toàn, an ninh cực tốt, gần như không có trộm cắp. Bạn có thể để xe máy ngoài đường cả đêm (thậm chí cắm chìa khóa) mà không mất. Hãy dành thời gian tham quan Bảo tàng Côn Đảo để có cái nhìn tổng quan về lịch sử trước khi thăm hệ thống nhà tù. Giá cả dịch vụ, ăn uống ở Côn Đảo khá cao do mọi thứ đều phải vận chuyển từ đất liền ra.',
          ecoMessage: 'Huyện Côn Đảo kiểm soát rất chặt chẽ việc rác thải nhựa. Nhiều khách sạn không phục vụ chai nước nhựa dùng một lần. Hãy mang theo bình nước cá nhân và hạn chế tối đa mang túi nilon, đồ nhựa dùng một lần ra đảo để bảo vệ môi trường sống của rùa biển và sinh vật biển.'
        }
      }
    ]
  }
};

export const QUIZ_DATA: QuizQuestion[] = [
  {
    id: 1,
    question: "Hang động tự nhiên lớn nhất thế giới nằm ở đâu tại Việt Nam?",
    options: ["Động Phong Nha", "Hang Sơn Đoòng", "Động Thiên Đường", "Tam Cốc"],
    correctAnswer: 1,
    explanation: "Hang Sơn Đoòng thuộc Vườn quốc gia Phong Nha - Kẻ Bàng (Quảng Bình) là hang động lớn nhất thế giới, được công bố vào năm 2009. Hang có thể chứa lọt cả một tòa nhà cao tầng 40 tầng."
  },
  {
    id: 2,
    question: "Loài động vật quý hiếm nào được mệnh danh là 'Nữ hoàng linh trưởng' sống tại bán đảo Sơn Trà (Đà Nẵng)?",
    options: ["Voọc mũi hếch", "Voọc chà vá chân nâu", "Vượn đen má trắng", "Khỉ đuôi dài"],
    correctAnswer: 1,
    explanation: "Voọc chà vá chân nâu (Pygathrix nemaeus) với bộ lông 5 màu rực rỡ được mệnh danh là Nữ hoàng linh trưởng, là loài đặc hữu trong Sách Đỏ và là biểu tượng bảo tồn của Đà Nẵng."
  },
  {
    id: 3,
    question: "Hành động nào sau đây GÂY HẠI nhất cho rạn san hô khi đi du lịch biển?",
    options: ["Bôi kem chống nắng hóa học", "Giẫm đạp lên san hô", "Vứt rác nhựa xuống biển", "Tất cả các ý trên"],
    correctAnswer: 3,
    explanation: "Tất cả các hành động trên đều gây hại nghiêm trọng. Kem chống nắng chứa oxybenzone làm tẩy trắng san hô, giẫm đạp làm gãy vỡ cấu trúc san hô (mất hàng chục năm để phục hồi), và rác nhựa gây ô nhiễm môi trường sống."
  },
  {
    id: 4,
    question: "Cao nguyên đá Đồng Văn (Hà Giang) được UNESCO công nhận là gì?",
    options: ["Di sản văn hóa thế giới", "Di sản thiên nhiên thế giới", "Công viên địa chất toàn cầu", "Khu dự trữ sinh quyển thế giới"],
    correctAnswer: 2,
    explanation: "Cao nguyên đá Đồng Văn được UNESCO công nhận là Công viên địa chất toàn cầu (Global Geopark) vào năm 2010, là công viên địa chất toàn cầu đầu tiên của Việt Nam."
  },
  {
    id: 5,
    question: "Thời gian phân hủy trung bình của một chai nhựa trong môi trường tự nhiên là bao lâu?",
    options: ["10 năm", "50 năm", "100 năm", "450 - 1000 năm"],
    correctAnswer: 3,
    explanation: "Chai nhựa mất từ 450 đến 1000 năm để phân hủy hoàn toàn thành hạt vi nhựa (microplastic). Vì vậy, việc hạn chế sử dụng đồ nhựa một lần là cực kỳ cấp thiết để bảo vệ trái đất."
  }
];

export const ECO_TIPS: EcoTip[] = [
  {
    title: 'Nói Không Với Nhựa',
    content: 'Mang theo bình nước cá nhân, túi vải và hộp đựng thức ăn. Từ chối ống hút nhựa và túi nilon tại các cửa hàng.',
    iconName: 'Trash2'
  },
  {
    title: 'Tiết Kiệm Năng Lượng',
    content: 'Tắt điều hòa, đèn khi rời phòng khách sạn. Ưu tiên đi bộ, xe đạp hoặc phương tiện công cộng để giảm khí thải CO2.',
    iconName: 'Zap'
  },
  {
    title: 'Tôn Trọng Tự Nhiên',
    content: 'Không chạm vào san hô, không cho động vật hoang dã ăn, không hái hoa bẻ cành. Giữ khoảng cách an toàn với động vật.',
    iconName: 'Sprout'
  },
  {
    title: 'Lan Tỏa Thông Điệp',
    content: 'Chia sẻ hình ảnh đẹp về du lịch xanh. Nhắc nhở người khác nếu thấy họ xả rác. Tham gia các hoạt động nhặt rác tại địa phương.',
    iconName: 'HeartHandshake'
  }
];

export const PROTECTION_CONTENT = {
  reality: {
    title: "Thực Trạng Môi Trường",
    description: "Việt Nam đang đứng thứ 4 thế giới về lượng rác thải nhựa đổ ra biển. Các điểm du lịch nổi tiếng đang bị quá tải, ô nhiễm không khí và nguồn nước. Rừng ngập mặn và rạn san hô đang suy giảm nghiêm trọng do khai thác du lịch quá mức và biến đổi khí hậu.",
    stats: [
      { label: "Rác nhựa biển", value: "0.28 - 0.73", unit: "Triệu tấn/năm" },
      { label: "Suy giảm san hô", value: "20%", unit: "Trong 15 năm qua" },
      { label: "Rừng bị mất", value: "Hàng ngàn", unit: "Hecta mỗi năm" }
    ]
  },
  consequences: {
    title: "Hậu Quả Nghiêm Trọng",
    items: [
      "Mất đi vẻ đẹp cảnh quan tự nhiên, giảm sức hút du lịch quốc gia.",
      "Ảnh hưởng trực tiếp đến sức khỏe cộng đồng và sinh kế người dân địa phương.",
      "Biến đổi khí hậu gây ra bão lũ, sạt lở đất, hạn hán thường xuyên hơn.",
      "Suy giảm đa dạng sinh học, tuyệt chủng các loài động thực vật quý hiếm."
    ]
  },
  prevention: {
    title: "Giải Pháp & Phòng Chống",
    steps: [
      { title: "Phân Loại Rác", desc: "Phân loại rác hữu cơ, vô cơ và tái chế ngay tại nguồn. Vứt rác đúng nơi quy định, không xả rác bừa bãi." },
      { title: "Du Lịch Bền Vững", desc: "Ưu tiên chọn các cơ sở lưu trú xanh, tour du lịch sinh thái có trách nhiệm với môi trường và cộng đồng." },
      { title: "Trồng Cây Xanh", desc: "Tham gia các hoạt động trồng rừng, phủ xanh đồi trọc để chống xói mòn, giữ nước và lọc không khí." },
      { title: "Giáo Dục", desc: "Tuyên truyền, giáo dục trẻ em và cộng đồng về tầm quan trọng của việc bảo vệ môi trường sống xanh - sạch - đẹp." }
    ]
  }
};