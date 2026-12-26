// Chapter 1 · PDF pages 7–31.
const lessons = [
  [
    "Hai cách hiểu về CNXHKH",
    "Một học thuyết, hai phạm vi",
    "Thử hình dung ba môn cùng trả lời câu hỏi xã hội chuyển biến như thế nào. Triết học Mác – Lênin cung cấp thế giới quan và phương pháp luận. Kinh tế chính trị Mác – Lênin nghiên cứu các quan hệ kinh tế. Chủ nghĩa xã hội khoa học (CNXHKH) tập trung vào lực lượng, điều kiện và con đường chính trị – xã hội của sự chuyển biến ấy.",
    "Theo nghĩa rộng, CNXHKH chỉ chủ nghĩa Mác – Lênin khi lý giải sự chuyển biến từ chủ nghĩa tư bản lên chủ nghĩa xã hội và chủ nghĩa cộng sản trên cả ba phương diện. Theo nghĩa hẹp, CNXHKH là một trong ba bộ phận hợp thành chủ nghĩa Mác – Lênin. Học phần này dùng nghĩa hẹp.",
    "Phân biệt tác phẩm · Ph. Ăngghen trình bày ba phần trong Chống Đuyrinh. V.I. Lênin viết Ba nguồn gốc và ba bộ phận cấu thành của chủ nghĩa Mác. Nguồn gốc chỉ các dòng lý luận được kế thừa, còn bộ phận chỉ cấu trúc của học thuyết đã hình thành.",
    "Nghĩa rộng|Toàn bộ hệ thống khi xét sự chuyển biến xã hội|Nghĩa hẹp|Một bộ phận, trọng tâm chính trị – xã hội",
    "Đề hỏi “có mấy cách hiểu” thì chọn hai. Đề hỏi “trong học phần này” thì chỉ chọn nghĩa hẹp."
  ],
  [
    "Hoàn cảnh ra đời",
    "Vì sao học thuyết xuất hiện vào giữa thế kỷ XIX?",
    "Đại công nghiệp phát triển ở châu Âu khiến sản xuất ngày càng mang tính xã hội, trong khi tư liệu sản xuất chủ yếu thuộc sở hữu tư nhân tư bản chủ nghĩa. Mâu thuẫn ấy biểu hiện về mặt xã hội qua xung đột giữa giai cấp công nhân và giai cấp tư sản.",
    "Những cuộc đấu tranh tiêu biểu gồm công nhân dệt ở Lyon (Pháp, 1831 và 1834), phong trào Hiến chương (Anh, 1836–1848), thợ dệt Silesia (Đức, 1844). Phong trào công nhân từng bước trở thành lực lượng chính trị độc lập và cần lý luận khoa học dẫn đường.",
    "Ba tiền đề khoa học tự nhiên gồm học thuyết tế bào, định luật bảo toàn và chuyển hóa năng lượng, học thuyết tiến hóa. Chúng góp phần củng cố cách nhìn duy vật và biện chứng về tự nhiên. Đây là cách phân nhóm thành tựu thế kỷ XIX, không hàm ý mọi công trình đều xuất bản trước 1848.",
    "Ba nguồn lý luận gồm triết học cổ điển Đức (Hêghen, Phoiơbắc), kinh tế chính trị cổ điển Anh (A. Smith, D. Ricardo) và chủ nghĩa xã hội không tưởng phê phán đầu thế kỷ XIX (Xanh Ximông, Phuriê, Ôoen). Nhóm cuối phê phán xã hội đương thời và dự báo nhiều yếu tố của xã hội mới, song chưa giải thích được quy luật vận động của chủ nghĩa tư bản, lực lượng và con đường cách mạng để thay đổi xã hội.",
    "Cách gọi trong bản PDF · Lion là Lyon, Xilêdi là Silesia, R. Oen là Robert Owen. Năm 1831 ở Lion nổi bật yêu sách kinh tế về việc làm. Năm 1834 khẩu hiệu hướng tới mục tiêu chính trị cộng hòa. Các phong trào cho thấy công nhân trở thành lực lượng chính trị độc lập và cần lý luận dẫn đường.",
    "Ba giá trị của chủ nghĩa xã hội không tưởng – phê phán · Phê phán trật tự bất công, dự báo nhiều nét của xã hội tương lai và góp phần thức tỉnh người lao động. Phân biệt các giá trị này với ba hạn chế về quy luật, lực lượng và con đường thực hiện.",
    "Điều kiện kinh tế – xã hội|Đại công nghiệp, mâu thuẫn giai cấp và phong trào công nhân|Tiền đề tư tưởng trực tiếp|Chủ nghĩa xã hội không tưởng phê phán",
    "Ôoen là người Anh nhưng thuộc nhóm chủ nghĩa xã hội không tưởng. Đừng phân loại học thuyết chỉ theo quốc tịch."
  ],
  [
    "Mác, Ăngghen và ba phát kiến",
    "Từ phê phán xã hội đến giải thích con đường biến đổi",
    "C. Mác và Ph. Ăngghen kế thừa có phê phán các thành tựu tư tưởng và tham gia phong trào công nhân. Về triết học, hai ông chuyển từ duy tâm sang duy vật. Về chính trị, từ dân chủ cách mạng sang cộng sản chủ nghĩa.",
    "① Chủ nghĩa duy vật lịch sử giải thích sự phát triển của xã hội từ đời sống vật chất và các quy luật lịch sử. ② Học thuyết giá trị thặng dư làm rõ cơ chế bóc lột lao động làm thuê trong chủ nghĩa tư bản. ③ Học thuyết về sứ mệnh lịch sử toàn thế giới của giai cấp công nhân xác định lực lượng thực hiện sự chuyển biến xã hội.",
    "Tháng 2/1848, Tuyên ngôn của Đảng Cộng sản do Mác và Ăngghen soạn thảo được công bố. Tác phẩm trình bày vai trò lịch sử của giai cấp công nhân, quan hệ giữa người cộng sản với phong trào vô sản và tinh thần đoàn kết quốc tế. Đây là cương lĩnh chính trị và dấu mốc ra đời của CNXHKH.",
    "Điều kiện cần là hoàn cảnh kinh tế – xã hội cùng các tiền đề khoa học tự nhiên và tư tưởng lý luận. Điều kiện đủ là vai trò của Mác và Ăngghen. Hai ông kế thừa có phê phán phép biện chứng của Hêghen và tư tưởng duy vật của Phoiơbắc.",
    "Ghép phát kiến với phương diện luận chứng theo thứ tự · Duy vật lịch sử → triết học. Giá trị thặng dư → kinh tế. Sứ mệnh lịch sử toàn thế giới của giai cấp công nhân → chính trị – xã hội. Phát kiến thứ ba khắc phục hạn chế lịch sử của chủ nghĩa xã hội không tưởng – phê phán.",
    "Hai phát kiến làm cơ sở|Duy vật lịch sử và giá trị thặng dư|Phát kiến thứ ba|Sứ mệnh lịch sử toàn thế giới của giai cấp công nhân",
    "Hỏi “đánh dấu sự ra đời” cần tìm tác phẩm hoặc mốc công bố. Hỏi “ai thực hiện” cần tìm giai cấp."
  ],
  [
    "Các giai đoạn phát triển",
    "Ba giai đoạn lớn, mỗi giai đoạn có một mốc chia",
    "1848–1871 · Mác và Ăngghen tổng kết các cuộc cách mạng ở châu Âu, phát triển tư tưởng về liên minh công nhân – nông dân và vấn đề giành chính quyền. Sau Công xã Paris 1871 đến 1895, hai ông rút ra bài học về bộ máy nhà nước cũ và làm rõ các giai đoạn của xã hội cộng sản trong các công trình như Phê phán Cương lĩnh Gôta của Mác (1875).",
    "Trước Cách mạng Tháng Mười Nga (1917), V.I. Lênin phát triển lý luận về đảng kiểu mới, quy luật phát triển không đều và khả năng cách mạng thắng lợi trước ở một số nước, thậm chí một nước. Từ sau cách mạng đến 1924, trọng tâm chuyển sang xây dựng chính quyền Xô viết, tổ chức kinh tế, thời kỳ quá độ và Chính sách kinh tế mới (NEP, 1921).",
    "Sau khi Lênin mất năm 1924, các đảng cộng sản vận dụng học thuyết trong điều kiện từng nước. Sau Chiến tranh thế giới thứ hai, chủ nghĩa xã hội phát triển thành hệ thống thế giới. Các hội nghị Mátxcơva 1957 và 1960 tổng kết kinh nghiệm. Từ 1991, sau biến động ở Đông Âu và sự tan rã của Liên Xô, vấn đề nổi bật là điều chỉnh mô hình và tiếp tục cải cách, đổi mới.",
    "Liên hệ Việt Nam · Đại hội VI (1986) khởi xướng Đổi mới. Cương lĩnh 1991 nêu sáu đặc trưng. Bản bổ sung, phát triển năm 2011 nêu tám. Đây là những mốc vận dụng ở Việt Nam, cần tách khỏi cách chia giai đoạn quốc tế.",
    "Các mốc dễ đảo · Quốc tế I thành lập năm 1864. Tập I bộ Tư bản xuất bản năm 1867. Sau năm 1917, Lênin nhấn mạnh hợp tác xã, công nghiệp hiện đại, điện khí hóa và kinh tế hàng hóa nhiều thành phần. NEP năm 1921 là mốc lịch sử bổ trợ. Hội nghị Mátxcơva 1957 tổng kết 9 quy luật chung, còn con số 81 năm 1960 chỉ số đảng tham dự.",
    "Đối chiếu vận dụng ở Việt Nam · Phân biệt cải cách, mở cửa ở Trung Quốc từ 1978 với Đổi mới tại Việt Nam từ 1986. Phần Việt Nam gắn độc lập dân tộc với CNXH, kết hợp đổi mới kinh tế với đổi mới chính trị, phát triển kinh tế thị trường định hướng XHCN, phát huy dân chủ, đại đoàn kết, hội nhập và vai trò lãnh đạo của Đảng.",
    "Ba trụ cột · Phát triển kinh tế là nhiệm vụ trung tâm, xây dựng Đảng là khâu then chốt, văn hóa là nền tảng tinh thần. Các con số 35, 30 và 10 năm trong sách được tính ở năm 2021, lần lượt từ 1986, 1991 và 2011.",
    "1871 · Công xã Paris|Chia hai thời kỳ của Mác và Ăngghen|1917 · Tháng Mười Nga|Chia hai thời kỳ của Lênin",
    "Việt Nam bắt đầu Đổi mới trước năm 1991. Cùng mốc 1991, đề có thể hỏi Liên Xô hoặc Cương lĩnh Việt Nam."
  ],
  [
    "Đối tượng và phương pháp",
    "Học thuyết nghiên cứu gì và nghiên cứu bằng cách nào?",
    "Đối tượng gồm các quy luật và tính quy luật chính trị – xã hội của quá trình hình thành, phát triển hình thái kinh tế – xã hội cộng sản chủ nghĩa. Còn phải xét các điều kiện, con đường, hình thức và phương pháp đấu tranh của giai cấp công nhân cùng nhân dân lao động để thực hiện quá trình đó.",
    "Phương pháp luận chung dựa trên chủ nghĩa duy vật biện chứng và chủ nghĩa duy vật lịch sử. Có năm nhóm phương pháp cụ thể cần nhận diện.",
    "① Kết hợp lôgic và lịch sử để rút ra mối liên hệ bản chất từ diễn biến thực tế. ② Khảo sát và phân tích chính trị – xã hội trong điều kiện kinh tế – xã hội cụ thể. ③ So sánh để nhận diện điểm chung và riêng. ④ Liên ngành, chẳng hạn dùng thống kê và điều tra xã hội học. ⑤ Tổng kết thực tiễn để rút kinh nghiệm và bổ sung lý luận.",
    "Đọc sát từ khóa ở trang PDF 27–28 · “Đặc trưng và đặc biệt quan trọng” gắn với kết hợp lịch sử và lôgic. “Có tính đặc thù” gắn với khảo sát, phân tích chính trị – xã hội dựa vào điều kiện kinh tế – xã hội cụ thể.",
    "Đối tượng còn bao gồm những nguyên tắc cơ bản của quá trình chuyển biến. Phân biệt với nhiệm vụ của khoa học là giúp người lao động hiểu điều kiện và bản chất sự nghiệp giải phóng, đồng thời phê phán các quan điểm chống đối học thuyết.",
    "Phương pháp luận chung|Cơ sở định hướng cách tiếp cận|Phương pháp cụ thể|Thao tác dùng để xử lý một vấn đề nghiên cứu",
    "“Duy vật lịch sử” vừa là một phát kiến, vừa thuộc nền tảng phương pháp luận. Xem đề hỏi vai trò nào."
  ],
  [
    "Ý nghĩa và hệ thống hóa",
    "Từ lý luận đến thực tiễn",
    "Về lý luận, môn học trang bị nhận thức chính trị – xã hội và phương pháp luận để giải thích quá trình chuyển biến xã hội, đồng thời giúp hiểu mối liên hệ giữa ba bộ phận của chủ nghĩa Mác – Lênin.",
    "Về thực tiễn, người học dùng kiến thức để xem xét sự kiện, đánh giá mô hình và chính sách trong bối cảnh lịch sử cụ thể, hình thành niềm tin có căn cứ và ý thức trách nhiệm khi tham gia đời sống xã hội.",
    "Tự kiểm tra · Hãy giải thích vì sao có phong trào công nhân vẫn chưa đủ để hình thành CNXHKH. Một câu trả lời đủ ý phải nối nhu cầu thực tiễn với tiền đề khoa học, lý luận và công việc nghiên cứu, hoạt động thực tiễn của Mác và Ăngghen.",
    "Giáo trình nhấn mạnh giá trị lý luận đối với giai cấp công nhân và chính đảng của mình. Trong thực tiễn Việt Nam, người học cần gắn niềm tin khoa học với trách nhiệm của thế hệ trẻ trong công nghiệp hóa, hội nhập và phát triển kinh tế tri thức.",
    "Lý luận|Hiểu quy luật, khái niệm và phương pháp luận|Thực tiễn|Vận dụng vào đánh giá và hành động trong bối cảnh cụ thể",
    "Đừng suy từ sự khủng hoảng của một mô hình cụ thể thành kết luận về toàn bộ học thuyết. Phân biệt mô hình, thực tiễn và lý luận."
  ]
];
