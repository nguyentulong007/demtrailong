// ==========================================================================
// Dữ liệu bộ bài "Đêm Cạn Ly" — 250 Câu hỏi cực vui cho Hội Nhậu & Phạt 1–3 ly
// ==========================================================================

window.PARTY_DECK_DATA = {
  categories: [
    { id: 'all', label: 'Tất cả chủ đề', icon: '🍻' },
    { id: 'funny', label: 'Cười Xỉu & Quê Độ', icon: '😂' },
    { id: 'mostlikely', label: 'Ai Trong Bàn Này...', icon: '🫵' },
    { id: 'neverhave', label: 'Chưa Bao Giờ Tôi...', icon: '🥂' },
    { id: 'secrets', label: 'Bóc Phốt & Bí Mật', icon: '🕵️' },
    { id: 'wild', label: 'Hỏi Xoáy & Tới Bến', icon: '🔥' }
  ],

  questions: [
    // ========================================================================
    // 1. CƯỜI XỈU & QUÊ ĐỘ (funny: n1 - n50)
    // ========================================================================
    {
      id: 'n1',
      category: 'funny',
      depth: 'Nhẹ đô',
      text: 'Pha quê độ đi vào lòng đất nhất đời bạn từng xảy ra ở nơi đông người là chuyện gì?',
      hint: 'Kể càng chi tiết, cả bàn cười càng lớn!'
    },
    {
      id: 'n2',
      category: 'funny',
      depth: 'Khá cay',
      text: 'Món đồ vô dụng nhất hoặc "phí tiền nhất" mà bạn từng mua chỉ vì lúc đó thấy thích (hoặc lúc hơi ngà ngà say)?',
      hint: 'Khai thật giá tiền luôn nhé!'
    },
    {
      id: 'n3',
      category: 'funny',
      depth: 'Khá cay',
      text: 'Tin nhắn gửi nhầm tai hại nhất cuộc đời bạn là gửi cho ai và nội dung là gì?',
      hint: 'Nói xấu sếp rồi gửi thẳng vào nhóm công ty hay nhắn nhầm cho crush?'
    },
    {
      id: 'n4',
      category: 'funny',
      depth: 'Tới bến',
      text: 'Trò lầy lội hoặc mất kiểm soát nhất bạn từng làm lúc say mà sáng hôm sau bạn bè kể lại bạn chỉ muốn độn thổ?',
      hint: 'Ai trong bàn từng chứng kiến thì được quyền bổ sung chi tiết!'
    },
    {
      id: 'n5',
      category: 'funny',
      depth: 'Nhẹ đô',
      text: 'Lý do xin nghỉ làm hoặc cúp học "xạo ke" nhất bạn từng bịa ra mà vẫn trót lọt?',
      hint: 'Bật mí bí kíp cho cả bàn học hỏi nào!'
    },
    {
      id: 'n6',
      category: 'funny',
      depth: 'Nhẹ đô',
      text: 'Lần gọi nhầm tên người khác hoặc nhận nhầm người lạ rồi vẫy tay nhiệt tình buồn cười nhất của bạn?',
      hint: 'Sau đó bạn xử lý tình huống kiểu gì?'
    },
    {
      id: 'n7',
      category: 'funny',
      depth: 'Khá cay',
      text: 'Kiểu tóc, bộ đồ hoặc phong cách thời trang "thảm họa" nhất thời trẻ trâu của bạn trông như thế nào?',
      hint: 'Ai còn ảnh cũ trên máy mà dám mở cho xem thì được cả bàn vỗ tay!'
    },
    {
      id: 'n8',
      category: 'funny',
      depth: 'Nhẹ đô',
      text: 'Thảm họa nấu ăn kinh khủng nhất bạn từng tạo ra là món gì, và ai là nạn nhân phải ăn nó?',
      hint: 'Đừng nói là luộc trứng cũng cháy nhé!'
    },
    {
      id: 'n9',
      category: 'funny',
      depth: 'Khá cay',
      text: 'Lần bạn giả vờ cực kỳ tự tin như thể mình biết rất rõ một chuyện, nhưng thật ra trong đầu hoàn toàn trống rỗng?',
      hint: 'Diễn xuất đỉnh cao nhất đời bạn!'
    },
    {
      id: 'n10',
      category: 'funny',
      depth: 'Tới bến',
      text: 'Lần gần nhất bạn tự tìm kiếm tên mình trên Google hoặc Facebook xem mình có "nổi tiếng" không là khi nào?',
      hint: 'Thú nhận thật — không ai phán xét đâu!'
    },
    {
      id: 'n11',
      category: 'funny',
      depth: 'Nhẹ đô',
      text: 'Tình huống tréo ngoe nhất khi bạn lỡ quên tên một người đã gặp 3–4 lần nhưng vẫn phải đứng nói chuyện như thân lắm?',
      hint: 'Chiêu gọi "ê", "bạn ơi", "anh/chị ơi" quen thuộc!'
    },
    {
      id: 'n12',
      category: 'funny',
      depth: 'Khá cay',
      text: 'Màn tỏ tình hoặc thả thính thất bại thảm hại nhất (hoặc sến nhất) mà giờ nghĩ lại bạn chỉ muốn xóa ký ức?',
      hint: 'Kể cho cả bàn lấy kinh nghiệm tránh né!'
    },
    {
      id: 'n13',
      category: 'funny',
      depth: 'Nhẹ đô',
      text: 'Con vật hoặc thứ vô hại nào lại khiến bạn hét toáng lên và chạy mất dép?',
      hint: 'Gián biết bay, thằn lằn, hay chuột?'
    },
    {
      id: 'n14',
      category: 'funny',
      depth: 'Khá cay',
      text: 'Kỷ niệm nhớ đời nhất khi bạn ngủ gật ở nơi cực kỳ không nên ngủ (lớp học, cuộc họp, trên xe buýt quá trạm...)?',
      hint: 'Lúc tỉnh dậy bạn ở đâu?'
    },
    {
      id: 'n15',
      category: 'funny',
      depth: 'Tới bến',
      text: 'Chiếc status hoặc ảnh đại diện "sầu đời / đạo lý" nhất thời cấp 2–3 của bạn từng viết câu gì?',
      hint: 'Ai còn nhớ đúng nguyên văn sẽ nhận tràng pháo tay!'
    },
    {
      id: 'n16',
      category: 'funny',
      depth: 'Nhẹ đô',
      text: 'Lần bạn hớ nặng nhất khi đọc nhầm, nghe nhầm hoặc hiểu nhầm ý người khác khiến cả đám cười bò?',
      hint: 'Càng ngây thơ càng buồn cười!'
    },
    {
      id: 'n17',
      category: 'funny',
      depth: 'Khá cay',
      text: 'Pha "trượt tay" thả tim hoặc bấm like ảnh từ 5 năm trước của crush/người lạ lúc đang đi stalk?',
      hint: 'Lúc đó bạn có khóa trang cá nhân luôn không?'
    },
    {
      id: 'n18',
      category: 'funny',
      depth: 'Nhẹ đô',
      text: 'Món ăn hoặc cách kết hợp đồ ăn "dị" nhất mà bạn cực kỳ thích nhưng ai nhìn thấy cũng lắc đầu?',
      hint: 'Ví dụ: cơm chan trà đá, chấm trái cây với tương ớt...'
    },
    {
      id: 'n19',
      category: 'funny',
      depth: 'Khá cay',
      text: 'Lần đi du lịch hoặc đi chơi nào của bạn gặp combo sự cố xui xẻo hài hước nhất từ đầu đến cuối?',
      hint: 'Quên giấy tờ, trễ xe, mưa bão hay lạc đường?'
    },
    {
      id: 'n20',
      category: 'funny',
      depth: 'Tới bến',
      text: 'Lời nói dối ngớ ngẩn nhất hồi nhỏ bạn từng tin sái cổ cho đến tận khi lớn mới biết mình bị lừa?',
      hint: 'Nuốt hạt dưa mọc cây trong bụng hay nhặt ở bãi rác về?'
    },
    {
      id: 'n21',
      category: 'funny',
      depth: 'Nhẹ đô',
      text: 'Lần bạn làm rơi đồ, vấp ngã hoặc đâm sầm vào cửa kính quê nhất trước mặt người lạ?',
      hint: 'Sau khi đứng dậy bạn có giả vờ như không có chuyện gì xảy ra không?'
    },
    {
      id: 'n22',
      category: 'funny',
      depth: 'Khá cay',
      text: 'Bạn từng nói chuyện một mình, tự diễn kịch trước gương hoặc tập phỏng vấn giả tưởng ở nhà chưa? Kịch bản gần nhất là gì?',
      hint: 'Ai cũng từng là diễn viên Oscar trong phòng tắm!'
    },
    {
      id: 'n23',
      category: 'funny',
      depth: 'Nhẹ đô',
      text: 'Chiếc biệt danh hồi đi học mà bạn ghét cay ghét đắng nhưng đến giờ bạn cũ vẫn hay lôi ra trêu?',
      hint: 'Khai ra ngay để hội nhậu này lưu lại dùng luôn!'
    },
    {
      id: 'n24',
      category: 'funny',
      depth: 'Khá cay',
      text: 'Lần đi hát karaoke nào bạn từng tự tin cầm mic nhưng hát xong cả phòng im lặng hoặc cười lăn?',
      hint: 'Bài tủ hay bài "phá hit" của bạn là gì?'
    },
    {
      id: 'n25',
      category: 'funny',
      depth: 'Tới bến',
      text: 'Lần bạn cố tỏ ra ngầu lòi trước mặt người mình thích nhưng kết quả lại thành trò hề?',
      hint: 'Càng cố ngầu thường càng dễ vấp!'
    },
    {
      id: 'n26',
      category: 'funny',
      depth: 'Nhẹ đô',
      text: 'Pha "não cá vàng" đỉnh cao nhất của bạn (cầm điện thoại đi tìm điện thoại, đeo kính đi tìm kính...)?',
      hint: 'Kể pha gần nhất khiến chính bạn cũng phải cạn lời.'
    },
    {
      id: 'n27',
      category: 'funny',
      depth: 'Khá cay',
      text: 'Lần bạn vào nhầm nhà vệ sinh, nhầm xe, nhầm lớp hoặc nhầm bàn nhậu rồi ngồi rất tự nhiên?',
      hint: 'Mất mấy giây bạn mới nhận ra có gì đó sai sai?'
    },
    {
      id: 'n28',
      category: 'funny',
      depth: 'Nhẹ đô',
      text: 'Tài lẻ vô tri nhất mà bạn có (như ngoáy mũi bằng lưỡi, giả giọng ai đó, ngủ mọi tư thế...)?',
      hint: 'Kể tên tài lẻ đó — nếu muốn có thể biểu diễn 3 giây!'
    },
    {
      id: 'n29',
      category: 'funny',
      depth: 'Khá cay',
      text: 'Lần bạn cố mặc cả mua đồ nhưng lại bị người bán "thao túng tâm lý" mua luôn gấp đôi dự định?',
      hint: 'Trình độ đi chợ của bạn mấy điểm trên 10?'
    },
    {
      id: 'n30',
      category: 'funny',
      depth: 'Tới bến',
      text: 'Lần bạn quên tắt mic hoặc quên tắt camera khi học/họp online khiến người khác nghe thấy hoặc thấy cảnh khó đỡ?',
      hint: 'Ai đã chứng kiến khoảnh khắc định mệnh đó?'
    },
    {
      id: 'n31',
      category: 'funny',
      depth: 'Nhẹ đô',
      text: 'Thói quen kỳ quặc nhất của bạn khi đi vệ sinh hoặc trước khi đi ngủ là gì?',
      hint: 'Đọc thành phần chai dầu gội hay phải kiểm tra khóa cửa 5 lần?'
    },
    {
      id: 'n32',
      category: 'funny',
      depth: 'Khá cay',
      text: 'Lần ăn uống mất hình tượng nhất đời bạn (sặc nước phun ra bàn, rớt đồ ăn vào áo trắng, ăn cay chảy nước mắt...)?',
      hint: 'Lúc đó bạn đang đi với ai?'
    },
    {
      id: 'n33',
      category: 'funny',
      depth: 'Nhẹ đô',
      text: 'Giấc mơ kỳ cục, vô lý và buồn cười nhất bạn từng mơ gần đây là gì?',
      hint: 'Đừng ngại kể dù nó chẳng ăn nhập gì với nhau!'
    },
    {
      id: 'n34',
      category: 'funny',
      depth: 'Khá cay',
      text: 'Lần bạn đặt đồ ăn online lúc 1 giờ sáng nhưng ngủ quên mất để shipper gọi cháy máy (hoặc đặt nhầm địa chỉ công ty)?',
      hint: 'Cái kết của đơn hàng hôm đó ra sao?'
    },
    {
      id: 'n35',
      category: 'funny',
      depth: 'Tới bến',
      text: 'Pha "tự hủy" khi nói xấu ai đó mà không ngờ người ta đang đứng ngay sau lưng (hoặc có người quen của họ ngồi cạnh)?',
      hint: 'Mức độ lạnh sống lưng lúc đó là mấy độ C?'
    },
    {
      id: 'n36',
      category: 'funny',
      depth: 'Nhẹ đô',
      text: 'Kỷ niệm bị bố mẹ mắng hoặc rượt chạy buồn cười nhất hồi còn nhỏ của bạn là vì tội gì?',
      hint: 'Cúp học chơi net, làm vỡ đồ quý hay đi chơi về muộn?'
    },
    {
      id: 'n37',
      category: 'funny',
      depth: 'Khá cay',
      text: 'Lần bạn cố đọc tiếng Anh (hoặc tiếng nước ngoài) trước đám đông nhưng phát âm thành một nghĩa hoàn toàn khác?',
      hint: 'Kể lại nguyên văn từ đó xem cả bàn có nhịn cười nổi không!'
    },
    {
      id: 'n38',
      category: 'funny',
      depth: 'Nhẹ đô',
      text: 'Lần bạn lười đến mức sáng tạo ra một cách giải quyết "thiên tài" khiến ai nghe cũng bó tay?',
      hint: 'Sự lười biếng là động lực của phát minh!'
    },
    {
      id: 'n39',
      category: 'funny',
      depth: 'Khá cay',
      text: 'Kỷ niệm chụp ảnh "sống ảo" khổ sở nhất đời bạn nhưng cuối cùng xem lại vẫn chẳng dùng được tấm nào?',
      hint: 'Tạo dáng 100 kiểu xóa hết 99 kiểu!'
    },
    {
      id: 'n40',
      category: 'funny',
      depth: 'Tới bến',
      text: 'Lần bạn say nhất đời bạn đã làm gì: gọi điện khóc lóc, tặng tiền cho bạn, đi lạc, hay giảng đạo lý suốt 2 tiếng?',
      hint: 'Hệ người say của bạn là hệ nào?'
    },
    {
      id: 'n41',
      category: 'funny',
      depth: 'Nhẹ đô',
      text: 'Bộ phim, bài hát hoặc trend mạng xã hội nào rất "nhảm" nhưng bạn vẫn xem đi xem lại mà thấy cuốn lạ kỳ?',
      hint: 'Thú nhận gu giải trí "guilty pleasure" của bạn đi!'
    },
    {
      id: 'n42',
      category: 'funny',
      depth: 'Khá cay',
      text: 'Lần đi xem phim rạp nào bạn gặp pha khó đỡ nhất (ngủ ngáy trong rạp, đi nhầm phòng chiếu, hay giật mình đổ bắp nước)?',
      hint: 'Lúc đó bạn đi cùng ai?'
    },
    {
      id: 'n43',
      category: 'funny',
      depth: 'Nhẹ đô',
      text: 'Lần bạn mặc ngược áo, đi hai chiếc tất khác màu hoặc quên kéo khóa quần suốt nửa ngày mà không ai nhắc?',
      hint: 'Ai là người cuối cùng nói cho bạn biết?'
    },
    {
      id: 'n44',
      category: 'funny',
      depth: 'Khá cay',
      text: 'Lời khuyên ngốc nghếch nhất bạn từng nghe theo (hoặc từng khuyên bạn bè) rồi nhận cái kết dở khóc dở cười?',
      hint: 'Chuyên gia tư vấn tình cảm nhưng bản thân thì ế!'
    },
    {
      id: 'n45',
      category: 'funny',
      depth: 'Tới bến',
      text: 'Lần bạn đi hẹn hò (first date) kỳ cục hoặc hài hước nhất trong lịch sử tình trường của bạn?',
      hint: 'Kể không cần nêu tên người kia cũng được!'
    },
    {
      id: 'n46',
      category: 'funny',
      depth: 'Nhẹ đô',
      text: 'Bạn từng bị ai đó trên mạng hoặc ngoài đời hiểu nhầm nghề nghiệp hay độ tuổi theo cách buồn cười nhất là gì?',
      hint: 'Bị gọi bằng chú/cô lúc còn trẻ hay bị tưởng là học sinh cấp 3?'
    },
    {
      id: 'n47',
      category: 'funny',
      depth: 'Khá cay',
      text: 'Lần bạn tự tin khoe tài (chơi game, thể thao, nấu ăn, lái xe...) nhưng vừa khoe xong 5 giây thì thất bại ngay lập tức?',
      hint: 'Quy luật "gáy sớm ăn gì" chưa bao giờ sai!'
    },
    {
      id: 'n48',
      category: 'funny',
      depth: 'Nhẹ đô',
      text: 'Nếu cuộc đời bạn được dựng thành một bộ phim hài, cảnh mở đầu hài hước nhất nên là cảnh nào?',
      hint: 'Đặt luôn tên bộ phim hài về chính bạn đi!'
    },
    {
      id: 'n49',
      category: 'funny',
      depth: 'Khá cay',
      text: 'Lần bạn cố nhịn cười trong tình huống cực kỳ nghiêm túc nhưng cuối cùng vẫn phì cười không kìm được?',
      hint: 'Càng nghiêm túc lại càng buồn cười gấp 10!'
    },
    {
      id: 'n50',
      category: 'funny',
      depth: 'Tới bến',
      text: 'Một câu chuyện thật 100% về bạn nghe vô lý như bịa mà đến giờ kể lại vẫn ít người tin?',
      hint: 'Cả bàn cùng nghe và chấm xem câu chuyện có hợp lý không!'
    },

    // ========================================================================
    // 2. AI TRONG BÀN NÀY... (mostlikely: n51 - n100)
    // ========================================================================
    {
      id: 'n51',
      category: 'mostlikely',
      depth: 'Nhẹ đô',
      text: 'Ai trong bàn này là người có khả năng "sập nguồn" (gục trước) sớm nhất đêm nay?',
      hint: 'Đếm 1-2-3 cả bàn cùng chỉ tay — người bị chọn nhiều nhất tự bào chữa hoặc uống!'
    },
    {
      id: 'n52',
      category: 'mostlikely',
      depth: 'Khá cay',
      text: 'Ai trong bàn này dễ nhắn tin cho người yêu cũ nhất sau khi uống quá 5 ly?',
      hint: 'Nhớ tịch thu điện thoại của người bị chỉ nhiều nhất đêm nay!'
    },
    {
      id: 'n53',
      category: 'mostlikely',
      depth: 'Nhẹ đô',
      text: 'Ai trong bàn này hay nói "tới nơi rồi, 5 phút nữa có mặt" nhưng thật ra lúc đó mới đang chọn đồ ở nhà?',
      hint: 'Chuyên gia giờ dây thun của cả nhóm!'
    },
    {
      id: 'n54',
      category: 'mostlikely',
      depth: 'Khá cay',
      text: 'Ai trong bàn này dễ "bỏ bạn theo người yêu" nhất mỗi khi vừa có bồ mới?',
      hint: 'Chỉ thẳng mặt không cần nể nang!'
    },
    {
      id: 'n55',
      category: 'mostlikely',
      depth: 'Nhẹ đô',
      text: 'Ai trong bàn này là "thánh diệt mồi" — uống thì chậm nhưng gắp đồ ăn nhanh như chớp?',
      hint: 'Kiểm tra lại tốc độ đũa từ đầu buổi tới giờ nào!'
    },
    {
      id: 'n56',
      category: 'mostlikely',
      depth: 'Khá cay',
      text: 'Ai trong bàn này có khả năng trở thành đại gia giàu nhất nhóm trong 5 năm tới (nhưng liệu có khao cả nhóm không)?',
      hint: 'Người được chỉ phải hứa một câu thật kêu nhé!'
    },
    {
      id: 'n57',
      category: 'mostlikely',
      depth: 'Tới bến',
      text: 'Ai trong bàn này hay tỏ ra mạnh miệng "hôm nay không say không về" nhưng 30 phút sau đã đòi về sớm?',
      hint: 'Bằng chứng từ các kèo trước vẫn còn đó!'
    },
    {
      id: 'n58',
      category: 'mostlikely',
      depth: 'Nhẹ đô',
      text: 'Ai trong bàn này dễ bị lạc đường nhất ngay cả khi cầm Google Maps trên tay?',
      hint: 'Mù đường bẩm sinh nhưng vẫn rất tự tin dẫn đoàn!'
    },
    {
      id: 'n59',
      category: 'mostlikely',
      depth: 'Khá cay',
      text: 'Ai trong bàn này là "chiến thần hóng drama" — chuyện gì trong thiên hạ cũng biết đầu tiên?',
      hint: 'Tờ báo di động của hội bạn!'
    },
    {
      id: 'n60',
      category: 'mostlikely',
      depth: 'Tới bến',
      text: 'Ai trong bàn này hay khóc nhè hoặc giảng đạo lý sâu sắc nhất mỗi khi ngà ngà say?',
      hint: 'Triết gia bàn nhậu đích thực!'
    },
    {
      id: 'n61',
      category: 'mostlikely',
      depth: 'Nhẹ đô',
      text: 'Ai trong bàn này có khả năng quên ví hoặc quên mang tiền mặt/điện thoại hết pin đúng lúc tính tiền nhất?',
      hint: 'Cả bàn nhìn sang người đó xem nào!'
    },
    {
      id: 'n62',
      category: 'mostlikely',
      depth: 'Khá cay',
      text: 'Ai trong bàn này dễ yêu từ cái nhìn đầu tiên rồi tối về đã nghĩ luôn tên con?',
      hint: 'Trái tim mong manh dễ rung động nhất nhóm!'
    },
    {
      id: 'n63',
      category: 'mostlikely',
      depth: 'Nhẹ đô',
      text: 'Ai trong bàn này là người chụp ảnh dìm hàng bạn bè có tâm nhất nhưng chụp ảnh đẹp thì cực kỳ rung tay?',
      hint: 'Thủ phạm chuyên lưu ảnh xấu của cả nhóm!'
    },
    {
      id: 'n64',
      category: 'mostlikely',
      depth: 'Tới bến',
      text: 'Ai trong bàn này có khả năng kết hôn sớm nhất — và ai sẽ là người ở vậy nuôi mèo lâu nhất?',
      hint: 'Chọn hẳn 2 gương mặt tiêu biểu luôn nhé!'
    },
    {
      id: 'n65',
      category: 'mostlikely',
      depth: 'Khá cay',
      text: 'Ai trong bàn này hay nói "tháng này quyết tâm tiết kiệm" nhưng hôm sau đã săn sale 10 đơn hàng?',
      hint: 'Khách hàng VIP của mọi sàn thương mại điện tử!'
    },
    {
      id: 'n66',
      category: 'mostlikely',
      depth: 'Nhẹ đô',
      text: 'Ai trong bàn này dễ cãi nhau với nhân viên tổng đài, shipper hoặc bạn cùng phòng nhất vì tính thẳng như ruột ngựa?',
      hint: 'Người không bao giờ chịu thiệt một câu!'
    },
    {
      id: 'n67',
      category: 'mostlikely',
      depth: 'Khá cay',
      text: 'Ai trong bàn này hay rủ kèo nhiệt tình nhất trong group chat nhưng đến sát giờ lại bận đột xuất?',
      hint: 'Chuyên gia "bơm kèo rồi lặn"!'
    },
    {
      id: 'n68',
      category: 'mostlikely',
      depth: 'Tới bến',
      text: 'Ai trong bàn này có lịch sử tìm kiếm Google hoặc bộ sưu tập ảnh trong điện thoại "khó giải thích" nhất?',
      hint: 'Không cần kiểm tra — nhìn mặt là đoán ra ngay!'
    },
    {
      id: 'n69',
      category: 'mostlikely',
      depth: 'Nhẹ đô',
      text: 'Ai trong bàn này là "cây hài" chỉ cần mở miệng chưa cần kể chuyện đã khiến người khác buồn cười?',
      hint: 'Linh hồn giải trí của cả bàn nhậu!'
    },
    {
      id: 'n70',
      category: 'mostlikely',
      depth: 'Khá cay',
      text: 'Ai trong bàn này hay tư vấn tình cảm cực kỳ sắc sảo cho bạn bè nhưng chuyện tình của mình lại rối như tơ vò?',
      hint: 'Bác sĩ không tự chữa được cho mình!'
    },
    {
      id: 'n71',
      category: 'mostlikely',
      depth: 'Nhẹ đô',
      text: 'Ai trong bàn này hay lỡ miệng kể toạc ra bí mật mà cả nhóm vừa dặn "giữ kín nha"?',
      hint: 'Cái loa phát thanh uy tín của hội!'
    },
    {
      id: 'n72',
      category: 'mostlikely',
      depth: 'Tới bến',
      text: 'Ai trong bàn này có tửu lượng "đáng gờm" nhất — uống từ đầu tới cuối mặt vẫn tỉnh bơ?',
      hint: 'Chủ tịch hội đồng cạn ly!'
    },
    {
      id: 'n73',
      category: 'mostlikely',
      depth: 'Khá cay',
      text: 'Ai trong bàn này dễ bị người yêu (hoặc vợ/chồng tương lai) "nắm đầu" nhất và răm rắp nghe lời?',
      hint: 'Hội trưởng hội sợ nóc nhà tương lai!'
    },
    {
      id: 'n74',
      category: 'mostlikely',
      depth: 'Nhẹ đô',
      text: 'Ai trong bàn này sẽ là người đầu tiên đòi đi tăng 2 karaoke hoặc ăn đêm sau kèo nhậu này?',
      hint: 'Năng lượng vô cực sau 11 giờ đêm!'
    },
    {
      id: 'n75',
      category: 'mostlikely',
      depth: 'Khá cay',
      text: 'Ai trong bàn này hay tỏ ra hướng nội ít nói lúc đầu nhưng uống 2 ly vào là nói không ai chen nổi?',
      hint: 'Càng có men càng hướng ngoại toàn phần!'
    },
    {
      id: 'n76',
      category: 'mostlikely',
      depth: 'Nhẹ đô',
      text: 'Ai trong bàn này hay xem bói, tarot, tử vi hoặc thần số học nhất mỗi khi gặp chuyện tình cảm?',
      hint: 'Hệ tâm linh gọi tên ai đây?'
    },
    {
      id: 'n77',
      category: 'mostlikely',
      depth: 'Tới bến',
      text: 'Ai trong bàn này có khả năng quay lại với người yêu cũ cao nhất dù từng thề sống thề chết là "không bao giờ"?',
      hint: 'Cả bàn cùng chỉ tay xác nhận!'
    },
    {
      id: 'n78',
      category: 'mostlikely',
      depth: 'Nhẹ đô',
      text: 'Ai trong bàn này hay ngủ quên bỏ lỡ hẹn sáng nhất?',
      hint: 'Đặt 10 cái báo thức nhưng vẫn tắt sạch trong vô thức!'
    },
    {
      id: 'n79',
      category: 'mostlikely',
      depth: 'Khá cay',
      text: 'Ai trong bàn này có gu người yêu khó hiểu hoặc "lạ đời" nhất nhóm?',
      hint: 'Nhắc lại tiêu chuẩn chọn người yêu của người đó xem nào!'
    },
    {
      id: 'n80',
      category: 'mostlikely',
      depth: 'Nhẹ đô',
      text: 'Ai trong bàn này là người đáng tin cậy nhất để gọi điện lúc 2 giờ sáng khi bạn gặp rắc rối?',
      hint: 'Khoảnh khắc ấm lòng giữa bàn nhậu!'
    },
    {
      id: 'n81',
      category: 'mostlikely',
      depth: 'Khá cay',
      text: 'Ai trong bàn này hay "sĩ diện" nhất — càng bị khích càng uống hăng không chịu thua?',
      hint: 'Chỉ cần khen một câu là tự giác cạn ly!'
    },
    {
      id: 'n82',
      category: 'mostlikely',
      depth: 'Tới bến',
      text: 'Ai trong bàn này dễ nổi tiếng bất đắc dĩ trên TikTok hoặc Facebook vì một hành động ngớ ngẩn nào đó?',
      hint: 'Gương mặt chuẩn meme của cả nhóm!'
    },
    {
      id: 'n83',
      category: 'mostlikely',
      depth: 'Nhẹ đô',
      text: 'Ai trong bàn này lúc đi du lịch nhóm luôn là người lo hết lịch trình, đặt phòng, tính tiền cho cả đám?',
      hint: 'Hướng dẫn viên kiêm kế toán trưởng của nhóm!'
    },
    {
      id: 'n84',
      category: 'mostlikely',
      depth: 'Khá cay',
      text: 'Ai trong bàn này chuyên gia "đã xem không trả lời" tin nhắn trong group chat nhưng lại comment cực nhanh trên Facebook?',
      hint: 'Đọc xong để đó 3 ngày sau mới thả mỗi cái icon!'
    },
    {
      id: 'n85',
      category: 'mostlikely',
      depth: 'Tới bến',
      text: 'Ai trong bàn này có khả năng say quá rồi tự nhiên bao luôn chầu nhậu hoặc tặng đồ cho bạn bè?',
      hint: 'Nếu đúng thì tối nay nhớ rót đầy cho người đó nhé!'
    },
    {
      id: 'n86',
      category: 'mostlikely',
      depth: 'Nhẹ đô',
      text: 'Ai trong bàn này nấu ăn ngon nhất — và ai là người không nên bao giờ bước vào bếp?',
      hint: 'Chỉ mặt cả "đầu bếp" lẫn "kẻ hủy diệt gian bếp"!'
    },
    {
      id: 'n87',
      category: 'mostlikely',
      depth: 'Khá cay',
      text: 'Ai trong bàn này dễ nghỉ việc ngang nhất chỉ vì một ngày đẹp trời thấy "hết vui"?',
      hint: 'Tinh thần tự do bất chấp tất cả!'
    },
    {
      id: 'n88',
      category: 'mostlikely',
      depth: 'Nhẹ đô',
      text: 'Ai trong bàn này hay tranh mic hát karaoke từ đầu buổi đến cuối buổi không cho ai chen vô?',
      hint: 'Ca sĩ độc quyền của hội nhậu!'
    },
    {
      id: 'n89',
      category: 'mostlikely',
      depth: 'Khá cay',
      text: 'Ai trong bàn này dễ bị lừa mua hàng sale giả hoặc tin vào mấy kèo "đầu tư nhẹ nhàng" nhất?',
      hint: 'Trái tim quá ngây thơ giữa dòng đời!'
    },
    {
      id: 'n90',
      category: 'mostlikely',
      depth: 'Tới bến',
      text: 'Ai trong bàn này có khả năng "đứng hình mất 5 giây" nhanh nhất khi gặp crush bất ngờ ngoài đường?',
      hint: 'Mặt đỏ tai nóng, tay chân thừa thãi!'
    },
    {
      id: 'n91',
      category: 'mostlikely',
      depth: 'Nhẹ đô',
      text: 'Ai trong bàn này lúc nào cũng mang theo đủ thứ lỉnh kỉnh trong túi như túi thần kỳ của Doraemon?',
      hint: 'Khăn giấy, thuốc đau đầu, sạc dự phòng, kẹo cao su đều có đủ!'
    },
    {
      id: 'n92',
      category: 'mostlikely',
      depth: 'Khá cay',
      text: 'Ai trong bàn này hay nói "tao không ăn đâu, đang giảm cân" nhưng cuối cùng lại ăn nhiều nhất?',
      hint: 'Giảm cân là chuyện của ngày mai!'
    },
    {
      id: 'n93',
      category: 'mostlikely',
      depth: 'Nhẹ đô',
      text: 'Ai trong bàn này giỏi "cứu bồ" và xử lý tình huống chữa cháy nhanh nhất mỗi khi nhóm gặp sự cố?',
      hint: 'Bộ não bình tĩnh nhất bàn!'
    },
    {
      id: 'n94',
      category: 'mostlikely',
      depth: 'Tới bến',
      text: 'Ai trong bàn này hay "lươn lẹo" né ly rượu khéo nhất từ đầu buổi tới giờ?',
      hint: 'Cả bàn kiểm tra lại ly của người bị chỉ ngay lập tức!'
    },
    {
      id: 'n95',
      category: 'mostlikely',
      depth: 'Khá cay',
      text: 'Ai trong bàn này dễ sống sót lâu nhất nếu cả nhóm bị lạc trên một hoang đảo?',
      hint: 'Và ai là người sẽ than đói đầu tiên sau 2 tiếng?'
    },
    {
      id: 'n96',
      category: 'mostlikely',
      depth: 'Nhẹ đô',
      text: 'Ai trong bàn này chụp ảnh đẹp có tâm nhất, đi chơi chung là chắc chắn có ảnh đăng cả tháng?',
      hint: 'Nhiếp ảnh gia vàng của cả nhóm!'
    },
    {
      id: 'n97',
      category: 'mostlikely',
      depth: 'Khá cay',
      text: 'Ai trong bàn này hay kể cùng một câu chuyện cũ 10 lần mỗi khi uống rượu nhưng lần nào cũng kể hào hứng như mới?',
      hint: 'Băng cát-xét tự tua lại mỗi cuộc nhậu!'
    },
    {
      id: 'n98',
      category: 'mostlikely',
      depth: 'Tới bến',
      text: 'Ai trong bàn này trông bề ngoài hiền lành tử tế nhất nhưng thật ra lại có nhiều bí mật bất ngờ nhất?',
      hint: 'Nước sâu tĩnh lặng chính là người này!'
    },
    {
      id: 'n99',
      category: 'mostlikely',
      depth: 'Nhẹ đô',
      text: 'Ai trong bàn này chắc chắn sẽ nhớ rõ hết mọi chuyện lầy lội đêm nay để sáng mai lôi ra trêu từng người?',
      hint: 'Camera chạy bằng cơm của bàn nhậu!'
    },
    {
      id: 'n100',
      category: 'mostlikely',
      depth: 'Tới bến',
      text: 'Ai trong bàn này xứng đáng nhận danh hiệu "Chủ xị đáng yêu nhất" đêm nay?',
      hint: 'Vỗ tay chúc mừng — và người được chọn nâng ly đáp lễ nhé!'
    },

    // ========================================================================
    // 3. CHƯA BAO GIỜ TÔI... (neverhave: n101 - n150)
    // ========================================================================
    {
      id: 'n101',
      category: 'neverhave',
      depth: 'Nhẹ đô',
      text: 'Chưa bao giờ tôi giả vờ có điện thoại gọi tới để chuồn khỏi một cuộc nói chuyện nhàm chán!',
      hint: 'Người bốc bài (và ai trong bàn ĐÃ TỪNG làm) tự giác thú nhận hoặc nâng ly!'
    },
    {
      id: 'n102',
      category: 'neverhave',
      depth: 'Khá cay',
      text: 'Chưa bao giờ tôi uống say đến mức sáng hôm sau phải nhắn tin hỏi bạn "hôm qua tao có làm gì mất mặt không?"!',
      hint: 'Ai đã từng trải qua cảm giác hồi hộp chờ bạn rep thì giơ tay!'
    },
    {
      id: 'n103',
      category: 'neverhave',
      depth: 'Khá cay',
      text: 'Chưa bao giờ tôi lập nick phụ (hoặc mượn máy bạn) chỉ để vào xem trang cá nhân của một ai đó!',
      hint: 'Thám tử mạng gọi tên những ai trong bàn này?'
    },
    {
      id: 'n104',
      category: 'neverhave',
      depth: 'Nhẹ đô',
      text: 'Chưa bao giờ tôi nói "đi ngủ đây" nhưng thực tế vẫn lướt điện thoại thêm 2 tiếng nữa!',
      hint: 'Khả năng cao 90% bàn nhậu này dính đòn!'
    },
    {
      id: 'n105',
      category: 'neverhave',
      depth: 'Tới bến',
      text: 'Chưa bao giờ tôi nhắn tin hoặc gọi điện cho người yêu cũ trong lúc hơi có men rượu!',
      hint: 'Khai thật đi — lần đó kết cục thế nào?'
    },
    {
      id: 'n106',
      category: 'neverhave',
      depth: 'Nhẹ đô',
      text: 'Chưa bao giờ tôi giả vờ không nhìn thấy người quen ngoài đường chỉ vì hôm đó lười đứng lại chào hỏi!',
      hint: 'Đeo khẩu trang, cúi mặt bấm điện thoại rồi đi lướt qua!'
    },
    {
      id: 'n107',
      category: 'neverhave',
      depth: 'Khá cay',
      text: 'Chưa bao giờ tôi trốn về sớm khỏi một buổi tiệc mà không chào ai (kiểu "biến mất như ninja")!',
      hint: 'Nghệ thuật tẩu thoát không dấu vết!'
    },
    {
      id: 'n108',
      category: 'neverhave',
      depth: 'Nhẹ đô',
      text: 'Chưa bao giờ tôi ăn vụng đồ ăn của bạn cùng phòng hoặc người nhà rồi giả vờ ngây thơ không biết gì!',
      hint: 'Miếng bánh trong tủ lạnh bỗng dưng bốc hơi!'
    },
    {
      id: 'n109',
      category: 'neverhave',
      depth: 'Khá cay',
      text: 'Chưa bao giờ tôi đi làm (hoặc đi học) trong tình trạng vẫn còn dư âm say từ đêm hôm trước!',
      hint: 'Đôi mắt lờ đờ nhưng vẫn gật gù rất nghiêm túc!'
    },
    {
      id: 'n110',
      category: 'neverhave',
      depth: 'Tới bến',
      text: 'Chưa bao giờ tôi thích thầm một người bạn thân hoặc đồng nghiệp nhưng giấu kín tới tận lúc hết thích!',
      hint: 'Ai đã từng thì kể nhẹ chút xíu hoặc cạn ly!'
    },
    {
      id: 'n111',
      category: 'neverhave',
      depth: 'Nhẹ đô',
      text: 'Chưa bao giờ tôi vừa đi vừa cười một mình ngoài đường vì nghĩ tới một chuyện buồn cười trong đầu!',
      hint: 'Người đi đường nhìn sang đầy nghi vấn!'
    },
    {
      id: 'n112',
      category: 'neverhave',
      depth: 'Khá cay',
      text: 'Chưa bao giờ tôi chụp màn hình tin nhắn của người khác gửi sang nhóm chat khác để cùng "phân tích"!',
      hint: 'Hội đồng phân tích tin nhắn 24/7!'
    },
    {
      id: 'n113',
      category: 'neverhave',
      depth: 'Nhẹ đô',
      text: 'Chưa bao giờ tôi bấm hủy lời mời kết bạn hoặc thu hồi tin nhắn trong hoảng loạn chỉ sau 2 giây!',
      hint: 'Tim đập chân run chỉ mong đối phương chưa kịp đọc!'
    },
    {
      id: 'n114',
      category: 'neverhave',
      depth: 'Tới bến',
      text: 'Chưa bao giờ tôi lỡ lén đổ bớt rượu/bia đi hoặc uống nước lọc giả làm rượu trong một cuộc nhậu!',
      hint: 'Khai thật chiêu gian lận bàn nhậu đi nào!'
    },
    {
      id: 'n115',
      category: 'neverhave',
      depth: 'Khá cay',
      text: 'Chưa bao giờ tôi giả vờ đồng ý khen một món quà hoặc bộ đồ dù trong lòng thấy nó siêu xấu!',
      hint: 'Kỹ năng ngoại giao bậc thầy!'
    },
    {
      id: 'n116',
      category: 'neverhave',
      depth: 'Nhẹ đô',
      text: 'Chưa bao giờ tôi mở tủ lạnh ra nhìn chằm chằm 30 giây rồi đóng lại mà chẳng lấy gì!',
      hint: 'Kiểm tra xem thức ăn có tự sinh ra không!'
    },
    {
      id: 'n117',
      category: 'neverhave',
      depth: 'Khá cay',
      text: 'Chưa bao giờ tôi đăng story chỉ với mục đích duy nhất là để MỘT người cụ thể vào xem (và cứ 5 phút kiểm tra lượt xem một lần)!',
      hint: 'Ai dính câu này cười rất rõ luôn nha!'
    },
    {
      id: 'n118',
      category: 'neverhave',
      depth: 'Tới bến',
      text: 'Chưa bao giờ tôi đi hẹn hò với một người chỉ qua ảnh trên mạng rồi lúc gặp ngoài đời bị "sốc nhẹ"!',
      hint: 'Kể trải nghiệm lịch sử đó xem nào!'
    },
    {
      id: 'n119',
      category: 'neverhave',
      depth: 'Nhẹ đô',
      text: 'Chưa bao giờ tôi xin nghỉ làm vì lý do "bị ốm" nhưng thật ra chỉ muốn nằm ở nhà ngủ hoặc đi chơi!',
      hint: 'Bệnh "lười mãn tính" tái phát đột xuất!'
    },
    {
      id: 'n120',
      category: 'neverhave',
      depth: 'Khá cay',
      text: 'Chưa bao giờ tôi tự cãi thắng lại một cuộc tranh luận cũ từ 3 năm trước trong lúc đang tắm!',
      hint: 'Lúc đó mới nghĩ ra câu phản biện cực gắt!'
    },
    {
      id: 'n121',
      category: 'neverhave',
      depth: 'Nhẹ đô',
      text: 'Chưa bao giờ tôi hát ầm ĩ trong phòng tắm hoặc khi chạy xe máy ngoài đường như đang tổ chức liveshow!',
      hint: 'Ca sĩ đường phố giấu mặt!'
    },
    {
      id: 'n122',
      category: 'neverhave',
      depth: 'Khá cay',
      text: 'Chưa bao giờ tôi nói xấu sếp hoặc thầy cô rồi bị giật mình thót tim vì tưởng họ đi ngang qua!',
      hint: 'Nói xấu sau lưng cần độ cảnh giác cao!'
    },
    {
      id: 'n123',
      category: 'neverhave',
      depth: 'Tới bến',
      text: 'Chưa bao giờ tôi ngủ quên luôn ở nhà bạn hoặc quán karaoke sau một chầu nhậu tới bến!',
      hint: 'Tỉnh dậy thấy mình đang đắp áo khoác ở chỗ lạ!'
    },
    {
      id: 'n124',
      category: 'neverhave',
      depth: 'Nhẹ đô',
      text: 'Chưa bao giờ tôi hứa "xem nốt tập này rồi đi ngủ" và kết quả là thức tới 4 giờ sáng!',
      hint: 'Lời nói dối kinh điển với chính bản thân!'
    },
    {
      id: 'n125',
      category: 'neverhave',
      depth: 'Khá cay',
      text: 'Chưa bao giờ tôi bị cảnh sát giao thông tuýt còi và cố dùng gương mặt ngây thơ nhất để xin xỏ!',
      hint: 'Trình bày hoàn cảnh có thành công không?'
    },
    {
      id: 'n126',
      category: 'neverhave',
      depth: 'Nhẹ đô',
      text: 'Chưa bao giờ tôi đi mua đồ giảm giá chỉ vì thấy rẻ chứ không hề có nhu cầu dùng!',
      hint: 'Không mua thấy có lỗi với bản thân, mua xong để đóng bụi!'
    },
    {
      id: 'n127',
      category: 'neverhave',
      depth: 'Khá cay',
      text: 'Chưa bao giờ tôi giả vờ ngủ say trên xe khách hoặc lúc ở nhà để khỏi phải nói chuyện hoặc làm việc nhà!',
      hint: 'Diễn viên nhắm mắt chuyên nghiệp!'
    },
    {
      id: 'n128',
      category: 'neverhave',
      depth: 'Tới bến',
      text: 'Chưa bao giờ tôi bị "bơ đẹp" tin nhắn hơn 1 tuần nhưng vẫn cố tự trấn an rằng chắc người ta bận lắm!',
      hint: 'Cả bàn cùng chạm ly đồng cảm nào!'
    },
    {
      id: 'n129',
      category: 'neverhave',
      depth: 'Nhẹ đô',
      text: 'Chưa bao giờ tôi làm rơi đồ ăn xuống đất nhưng áp dụng "quy tắc 5 giây" nhặt lên ăn tiếp!',
      hint: 'Nhanh tay thì vi khuẩn chưa kịp tới!'
    },
    {
      id: 'n130',
      category: 'neverhave',
      depth: 'Khá cay',
      text: 'Chưa bao giờ tôi đọc xong tin nhắn từ thanh thông báo mà cố tình không ấn vào để không hiện "đã xem"!',
      hint: 'Bí thuật đọc trộm tin nhắn quốc dân!'
    },
    {
      id: 'n131',
      category: 'neverhave',
      depth: 'Tới bến',
      text: 'Chưa bao giờ tôi bị bố mẹ hoặc người yêu bắt quả tang lúc đang nói dối đi chơi khuya!',
      hint: 'Pha xử lý lúc bị lộ đó như thế nào?'
    },
    {
      id: 'n132',
      category: 'neverhave',
      depth: 'Nhẹ đô',
      text: 'Chưa bao giờ tôi cười hùa theo câu chuyện của người khác dù thật ra chẳng nghe rõ họ vừa nói gì!',
      hint: 'Gật đầu cười lớn cho qua chuyện!'
    },
    {
      id: 'n133',
      category: 'neverhave',
      depth: 'Khá cay',
      text: 'Chưa bao giờ tôi đi ăn buffet hoặc lẩu nướng đến mức ăn xong phải cởi bớt khuy quần mới thở nổi!',
      hint: 'Quyết tâm ăn cho "lấy lại vốn"!'
    },
    {
      id: 'n134',
      category: 'neverhave',
      depth: 'Nhẹ đô',
      text: 'Chưa bao giờ tôi để hơn 100 tin nhắn chưa đọc hoặc hơn 1000 email rác trong điện thoại!',
      hint: 'Nhìn màn hình toàn chấm đỏ mà vẫn thấy bình thường!'
    },
    {
      id: 'n135',
      category: 'neverhave',
      depth: 'Tới bến',
      text: 'Chưa bao giờ tôi đi nhậu với hội bạn mà quên mất mình đã đậu xe ở đâu!',
      hint: 'Đi vòng quanh bãi xe bấm tìm xe trong vô vọng!'
    },
    {
      id: 'n136',
      category: 'neverhave',
      depth: 'Khá cay',
      text: 'Chưa bao giờ tôi bị ai đó "ghost" (biến mất không lời từ biệt) — hoặc chính tôi từng ghost người khác!',
      hint: 'Khai thật bạn ở phe bị ghost hay phe đi ghost!'
    },
    {
      id: 'n137',
      category: 'neverhave',
      depth: 'Nhẹ đô',
      text: 'Chưa bao giờ tôi đăng ký thẻ tập gym cực kỳ quyết tâm rồi đi tập được đúng 3 buổi sau đó bỏ luôn!',
      hint: 'Nhà tài trợ vàng cho phòng gym!'
    },
    {
      id: 'n138',
      category: 'neverhave',
      depth: 'Khá cay',
      text: 'Chưa bao giờ tôi cố tình đi ngang qua chỗ làm, lớp học hoặc quán quen của crush chỉ để "tình cờ" chạm mặt!',
      hint: 'Sự tình cờ được lên kịch bản kỹ lưỡng!'
    },
    {
      id: 'n139',
      category: 'neverhave',
      depth: 'Tới bến',
      text: 'Chưa bao giờ tôi nhận lời thách đố ngớ ngẩn trên bàn nhậu rồi hối hận ngay sau khi thực hiện!',
      hint: 'Kể lại màn thách đố đó xem nào!'
    },
    {
      id: 'n140',
      category: 'neverhave',
      depth: 'Nhẹ đô',
      text: 'Chưa bao giờ tôi vào quán cà phê chỉ để chụp ảnh sống ảo còn đồ uống thì uống đúng 2 ngụm!',
      hint: 'Check-in là chính, uống nước là phụ!'
    },
    {
      id: 'n141',
      category: 'neverhave',
      depth: 'Khá cay',
      text: 'Chưa bao giờ tôi vừa khóc vừa ăn ngon lành hoặc xem video hài để tự dỗ mình!',
      hint: 'Buồn thì buồn nhưng bụng vẫn phải no!'
    },
    {
      id: 'n142',
      category: 'neverhave',
      depth: 'Nhẹ đô',
      text: 'Chưa bao giờ tôi quên sinh nhật của một người bạn cực kỳ thân thiết và phải chúc muộn trong hoảng hốt!',
      hint: 'Ai trong bàn từng là nạn nhân thì nhắc nhẹ ngay!'
    },
    {
      id: 'n143',
      category: 'neverhave',
      depth: 'Tới bến',
      text: 'Chưa bao giờ tôi thích hai người cùng một lúc mà không biết nên chọn ai!',
      hint: 'Khai thật đi — trái tim rộng lớn quá!'
    },
    {
      id: 'n144',
      category: 'neverhave',
      depth: 'Khá cay',
      text: 'Chưa bao giờ tôi giấu bố mẹ chuyện điểm kém, nợ môn, hoặc chuyện vừa tiêu hết tiền lương ngay giữa tháng!',
      hint: 'Mùng 10 đã ăn mì gói nhưng vẫn bảo con ổn!'
    },
    {
      id: 'n145',
      category: 'neverhave',
      depth: 'Nhẹ đô',
      text: 'Chưa bao giờ tôi thức dậy trễ đến mức đánh răng rửa mặt thay đồ lập kỷ lục trong đúng 3 phút!',
      hint: 'Tốc độ ánh sáng mỗi sáng thứ Hai!'
    },
    {
      id: 'n146',
      category: 'neverhave',
      depth: 'Khá cay',
      text: 'Chưa bao giờ tôi cố tỏ ra không quan tâm nhưng thật ra trong lòng lại để ý chuyện đó suốt cả tuần!',
      hint: 'Ngoài mặt "kệ đi", trong lòng "sao lại thế nhỉ"!'
    },
    {
      id: 'n147',
      category: 'neverhave',
      depth: 'Tới bến',
      text: 'Chưa bao giờ tôi phải nhờ bạn bè giả làm người yêu (hoặc gọi điện giả bộ có việc gấp) để thoát khỏi một buổi hẹn chán ngắt!',
      hint: 'Đồng đội cứu bồ uy tín nhất!'
    },
    {
      id: 'n148',
      category: 'neverhave',
      depth: 'Nhẹ đô',
      text: 'Chưa bao giờ tôi lỡ cười lớn ngay giữa nơi yên tĩnh như thư viện, rạp phim hay phòng họp!',
      hint: 'Càng im lặng thì não lại càng nghĩ ra chuyện buồn cười!'
    },
    {
      id: 'n149',
      category: 'neverhave',
      depth: 'Khá cay',
      text: 'Chưa bao giờ tôi giữ lại đồ của người yêu cũ (áo, gấu bông, quà...) chỉ vì nó đẹp và vẫn dùng tốt!',
      hint: 'Người thì cũ nhưng đồ thì vẫn xịn!'
    },
    {
      id: 'n150',
      category: 'neverhave',
      depth: 'Tới bến',
      text: 'Chưa bao giờ tôi tuyên bố "từ nay bỏ nhậu" nhưng đúng 3 ngày sau bạn gọi một câu lại có mặt ngay lập tức!',
      hint: 'Ai đang ngồi ở bàn này chắc chắn dính câu này!'
    },

    // ========================================================================
    // 4. BÓC PHỐT & BÍ MẬT NHÓM (secrets: n151 - n200)
    // ========================================================================
    {
      id: 'n151',
      category: 'secrets',
      depth: 'Khá cay',
      text: 'Ấn tượng đầu tiên thật sự (và hơi phũ) của bạn về người ngồi bên trái bạn lúc mới quen là gì?',
      hint: 'Khai thật đi — giờ thân rồi nên cười xòa được mà!'
    },
    {
      id: 'n152',
      category: 'secrets',
      depth: 'Nhẹ đô',
      text: 'Một tật xấu siêu dễ thương nhưng cực kỳ khó đỡ của một người trong bàn này mà bạn để ý từ lâu?',
      hint: 'Kể tên luôn cho nóng!'
    },
    {
      id: 'n153',
      category: 'secrets',
      depth: 'Khá cay',
      text: 'Có điều gì bạn từng nói dối cả hội bạn này (như lý do bận không đi chơi) mà hôm nay mới dám thú nhận?',
      hint: 'Hôm đó thật ra bạn đang ở nhà nằm ngủ hay đi hẹn hò?'
    },
    {
      id: 'n154',
      category: 'secrets',
      depth: 'Tới bến',
      text: 'Ai trong bàn này từng làm bạn hơi "ghét nhẹ" hồi mới gặp nhưng cuối cùng lại thành cạ cứng?',
      hint: 'Chân ái tình bạn hay bắt đầu bằng màn chướng mắt nhau!'
    },
    {
      id: 'n155',
      category: 'secrets',
      depth: 'Nhẹ đô',
      text: 'Trong điện thoại bạn hiện tại, ảnh dìm hàng xấu nhất mà bạn đang lưu là của ai trong bàn này?',
      hint: 'Không cần mở, chỉ cần mô tả xem độ "sát thương" tới đâu!'
    },
    {
      id: 'n156',
      category: 'secrets',
      depth: 'Khá cay',
      text: 'Chuyện đi học hoặc đi làm lầy lội nhất mà bạn chưa bao giờ kể với bố mẹ (nhưng hội bạn thì biết hết)?',
      hint: 'Một bí mật chỉ lưu hành nội bộ!'
    },
    {
      id: 'n157',
      category: 'secrets',
      depth: 'Tới bến',
      text: 'Nếu phải đổi mật khẩu điện thoại cho 1 người trong bàn này giữ 1 ngày, bạn tin tưởng giao cho ai nhất — và sợ giao cho ai nhất?',
      hint: 'Nêu rõ lý do khiến bạn "rùng mình" với người kia!'
    },
    {
      id: 'n158',
      category: 'secrets',
      depth: 'Nhẹ đô',
      text: 'Kỷ niệm đi chơi chung nào của hội mình khiến bạn cười đau bụng nhất mỗi khi nhớ lại?',
      hint: 'Ôn lại pha huyền thoại của nhóm!'
    },
    {
      id: 'n159',
      category: 'secrets',
      depth: 'Khá cay',
      text: 'Có biệt danh bí mật nào bạn lưu tên một người trong bàn này trong danh bạ điện thoại không?',
      hint: 'Đọc lên cho chính chủ nghe xem họ có bất ngờ không!'
    },
    {
      id: 'n160',
      category: 'secrets',
      depth: 'Tới bến',
      text: 'Bạn có từng kể xấu sếp, đồng nghiệp hoặc thầy cô với người ngồi đối diện — và câu chê "chất" nhất lúc đó là gì?',
      hint: 'Những buổi nói xấu giúp tình bạn thêm keo sơn!'
    },
    {
      id: 'n161',
      category: 'secrets',
      depth: 'Nhẹ đô',
      text: 'Điều gì ở người ngồi bên phải bạn khiến bạn phục sát đất nhưng ít khi khen thẳng mặt?',
      hint: 'Khen một câu thật lòng cho họ phổng mũi nào!'
    },
    {
      id: 'n162',
      category: 'secrets',
      depth: 'Khá cay',
      text: 'Lần gần nhất bạn tắt thông báo (mute) group chat của hội mình vì mọi người nhắn tin quá nhiều là khi nào?',
      hint: 'Hay là đang mute ngay lúc này luôn?'
    },
    {
      id: 'n163',
      category: 'secrets',
      depth: 'Tới bến',
      text: 'Có lần nào bạn định giấu chuyện đang hẹn hò ai đó nhưng cuối cùng vẫn bị hội bạn này phát hiện ra một cách thần kỳ?',
      hint: 'Không gì qua mắt được đội ngũ thám tử của nhóm!'
    },
    {
      id: 'n164',
      category: 'secrets',
      depth: 'Nhẹ đô',
      text: 'Nếu nhóm mình cùng đi thi một gameshow truyền hình, bạn nghĩ nhóm sẽ bị loại ngay vòng 1 vì lý do gì?',
      hint: 'Cãi nhau nội bộ hay cười quá không chơi nổi?'
    },
    {
      id: 'n165',
      category: 'secrets',
      depth: 'Khá cay',
      text: 'Một pha "tự luyến" đáng yêu nhất mà bạn từng thấy ở một thành viên trong bàn này?',
      hint: 'Soi gương mọi lúc mọi nơi hay tự khen mình đẹp trai/xinh gái?'
    },
    {
      id: 'n166',
      category: 'secrets',
      depth: 'Tới bến',
      text: 'Có tin đồn hoặc chuyện hiểu lầm nào về bản thân bạn mà đến tận bây giờ vẫn có người tưởng là thật không?',
      hint: 'Nhân dịp có rượu, lên tiếng đính chính ngay!'
    },
    {
      id: 'n167',
      category: 'secrets',
      depth: 'Nhẹ đô',
      text: 'Thói quen kỳ lạ khi đi ăn uống chung của nhóm mình (như chia đồ, gọi món, chụp ảnh đồ ăn...) mà bạn thấy hài nhất?',
      hint: 'Đồ ăn ra 10 phút chưa ai được đụng đũa vì phải chụp ảnh!'
    },
    {
      id: 'n168',
      category: 'secrets',
      depth: 'Khá cay',
      text: 'Bạn có từng giả vờ đồng ý một địa điểm ăn uống của nhóm dù trong lòng chán ngán món đó lắm rồi không?',
      hint: 'Khai ra món bạn không muốn ăn nhất để lần sau né!'
    },
    {
      id: 'n169',
      category: 'secrets',
      depth: 'Tới bến',
      text: 'Ai trong bàn này là người nắm giữ nhiều "bằng chứng đen tối" về bạn nhất?',
      hint: 'Nhớ đối xử thật tốt với người giữ kho tư liệu đó!'
    },
    {
      id: 'n170',
      category: 'secrets',
      depth: 'Nhẹ đô',
      text: 'Nếu nhóm mình phải ở chung một căn nhà suốt 1 tháng, bạn nghĩ quy tắc đầu tiên bị phá vỡ sẽ là quy tắc nào?',
      hint: 'Chắc chắn là quy tắc rửa bát hoặc giờ đi ngủ!'
    },
    {
      id: 'n171',
      category: 'secrets',
      depth: 'Khá cay',
      text: 'Một pha "sống ảo" hơi lố của chính bạn trên mạng xã hội mà giờ nhìn lại bạn thấy buồn cười nhất?',
      hint: 'Đăng caption triết lý sâu xa nhưng ảnh chỉ chụp ly trà sữa!'
    },
    {
      id: 'n172',
      category: 'secrets',
      depth: 'Tới bến',
      text: 'Có bao giờ bạn từng nghe lỏm được một câu chuyện cực kỳ thú vị của người lạ ở quán cà phê hay quán nhậu chưa? Kể lại đi!',
      hint: 'Đài phát thanh lén lút!'
    },
    {
      id: 'n173',
      category: 'secrets',
      depth: 'Nhẹ đô',
      text: 'Trong hội mình, nếu mỗi người là một nhân vật hoạt hình hoặc một loài thú cưng, người ngồi đối diện bạn sẽ là con gì?',
      hint: 'Giải thích thật thuyết phục để cả bàn chấm điểm!'
    },
    {
      id: 'n174',
      category: 'secrets',
      depth: 'Khá cay',
      text: 'Lần gần nhất bạn "chém gió" hơi quá đà trong một cuộc trò chuyện cho thêm phần kịch tính là chuyện gì?',
      hint: 'Thêm mắm thêm muối cho câu chuyện hấp dẫn!'
    },
    {
      id: 'n175',
      category: 'secrets',
      depth: 'Tới bến',
      text: 'Trong công việc hoặc học tập, mánh khóe "đối phó" đỉnh cao nhất bạn từng dùng mà sếp/thầy cô không hề hay biết?',
      hint: 'Bí quyết sinh tồn công sở và giảng đường!'
    },
    {
      id: 'n176',
      category: 'secrets',
      depth: 'Nhẹ đô',
      text: 'Món đồ nào bạn từng mượn của bạn bè rồi "quên trả" luôn đến mức giờ nó thành đồ của bạn lúc nào không hay?',
      hint: 'Cái bật lửa, cái áo khoác hay cuốn sách từ 2 năm trước?'
    },
    {
      id: 'n177',
      category: 'secrets',
      depth: 'Khá cay',
      text: 'Nếu bạn được xem lén tin nhắn trong 1 phút của MỘT người trong bàn này (chỉ giả sử thôi), bạn tò mò về ai nhất?',
      hint: 'Nói thật xem ai là "ẩn số" thú vị nhất bàn!'
    },
    {
      id: 'n178',
      category: 'secrets',
      depth: 'Nhẹ đô',
      text: 'Câu cửa miệng mà một người trong bàn này nói đi nói lại nhiều nhất đến mức ai cũng thuộc lòng?',
      hint: 'Thử nhại lại đúng giọng điệu câu đó xem nào!'
    },
    {
      id: 'n179',
      category: 'secrets',
      depth: 'Tới bến',
      text: 'Bạn từng có lần nào định bỏ kèo nhậu hôm nay để ở nhà nằm dài nhưng phút chót lại đổi ý tới đây không?',
      hint: 'May mà tới, không là bỏ lỡ bao nhiêu chuyện vui rồi!'
    },
    {
      id: 'n180',
      category: 'secrets',
      depth: 'Khá cay',
      text: 'Có lần nào bạn làm hỏng đồ của ai đó (hoặc ở nhà/công ty) rồi lẳng lặng đặt lại chỗ cũ như chưa từng có gì xảy ra?',
      hint: 'Khôi phục hiện trường hoàn hảo!'
    },
    {
      id: 'n181',
      category: 'secrets',
      depth: 'Nhẹ đô',
      text: 'Ai trong bàn này có giọng cười dễ lây nhất — nghe họ cười là cả bàn không nhịn nổi theo?',
      hint: 'Hiệu ứng âm thanh tự nhiên của hội!'
    },
    {
      id: 'n182',
      category: 'secrets',
      depth: 'Khá cay',
      text: 'Bí mật nhỏ về sở thích ăn uống hoặc sinh hoạt ở nhà của bạn mà bạn chưa từng kể với ai trong bàn này?',
      hint: 'Ví dụ: ngủ phải ôm gối ôm cũ rích, hay thích ăn mì sống...'
    },
    {
      id: 'n183',
      category: 'secrets',
      depth: 'Tới bến',
      text: 'Nếu phải chọn 1 người trong bàn này để đi "cùng hội cùng thuyền" làm một trò nghịch ngợm, bạn rủ ai đầu tiên?',
      hint: 'Đồng phạm ăn ý nhất của bạn!'
    },
    {
      id: 'n184',
      category: 'secrets',
      depth: 'Nhẹ đô',
      text: 'Lần nào cả nhóm cùng nhau đi chơi mà xảy ra pha "đói meo râu" hoặc lạc đường buồn cười nhất?',
      hint: 'Nhắc lại kỷ niệm "khổ chung mới vui" của nhóm!'
    },
    {
      id: 'n185',
      category: 'secrets',
      depth: 'Khá cay',
      text: 'Có lúc nào bạn từng thấy ghen tị vui vui với một điểm siêu xịn nào đó của một người trong bàn này không?',
      hint: 'Ví dụ: ăn mãi không béo, ngủ đâu cũng được, hay gặp toàn may mắn!'
    },
    {
      id: 'n186',
      category: 'secrets',
      depth: 'Tới bến',
      text: 'Một pha "đổi mặt nhanh như chớp" đỉnh cao nhất của bạn (đang cằn nhằn bỗng chuyển sang giọng siêu ngọt khi nghe điện thoại)?',
      hint: 'Kỹ năng diễn xuất đáng nể!'
    },
    {
      id: 'n187',
      category: 'secrets',
      depth: 'Nhẹ đô',
      text: 'Nếu bạn bất ngờ trúng số 10 tỷ vào sáng mai, bạn sẽ khao hội nhậu này món gì đầu tiên?',
      hint: 'Cả bàn nhớ ghi âm lời hứa này lại làm bằng chứng!'
    },
    {
      id: 'n188',
      category: 'secrets',
      depth: 'Khá cay',
      text: 'Trong tất cả các quán nhậu/quán ăn nhóm từng đi, quán nào bạn thấy chán nhất nhưng vẫn đi vì anh em rủ?',
      hint: 'Nói ra để lần sau đổi quán xịn hơn!'
    },
    {
      id: 'n189',
      category: 'secrets',
      depth: 'Tới bến',
      text: 'Có điều gì bạn từng rất muốn "khuyên thật" một người trong bàn này (về tình yêu, công việc hay thói quen) mà sợ nói ra họ tự ái?',
      hint: 'Góp ý vui vẻ, chân thành rồi chạm ly hòa giải!'
    },
    {
      id: 'n190',
      category: 'secrets',
      depth: 'Nhẹ đô',
      text: 'Một khoảnh khắc nhỏ nào của hội bạn này từng khiến bạn cảm thấy "may quá đời này quen được tụi nó"?',
      hint: 'Cho không khí bàn nhậu thêm chút ấm áp!'
    },
    {
      id: 'n191',
      category: 'secrets',
      depth: 'Khá cay',
      text: 'Số tiền lớn nhất bạn từng chi trong một đêm đi chơi/nhậu nhẹt là bao nhiêu — và hôm sau nhìn tài khoản bạn thấy sao?',
      hint: 'Đêm nay vui hết mình, sáng mai ăn mì gói!'
    },
    {
      id: 'n192',
      category: 'secrets',
      depth: 'Tới bến',
      text: 'Bạn từng có lần nào lỡ nói lộ bí mật của chính mình lúc say rồi sáng dậy mới hốt hoảng nhớ ra không?',
      hint: 'Men rượu là liều thuốc nói thật mạnh nhất!'
    },
    {
      id: 'n193',
      category: 'secrets',
      depth: 'Nhẹ đô',
      text: 'Ai trong bàn này có tài "kể chuyện bình thường cũng thành hài kịch" đỉnh nhất?',
      hint: 'Đề nghị người đó góp thêm 1 câu chuyện cười nhẹ sau lượt này!'
    },
    {
      id: 'n194',
      category: 'secrets',
      depth: 'Khá cay',
      text: 'Nếu phải giao toàn bộ việc chọn người yêu (mai mối) cho một người trong bàn này, bạn dám tin ai nhất?',
      hint: 'Chọn sai là ế thêm 5 năm đấy nhé!'
    },
    {
      id: 'n195',
      category: 'secrets',
      depth: 'Nhẹ đô',
      text: 'Kế hoạch đi du lịch nhóm mà hội mình bàn đi bàn lại suốt cả năm trời nhưng vẫn chưa đi được là đi đâu?',
      hint: 'Đêm nay chốt lịch luôn hay lại "để tháng sau"?'
    },
    {
      id: 'n196',
      category: 'secrets',
      depth: 'Tới bến',
      text: 'Có lần nào bạn cố tình trêu chọc hoặc bày trò chọc quê một người trong bàn này mà đến giờ họ vẫn chưa biết bạn là chủ mưu?',
      hint: 'Đầu thú ngay để hưởng khoan hồng!'
    },
    {
      id: 'n197',
      category: 'secrets',
      depth: 'Khá cay',
      text: 'Trong điện thoại bạn, ứng dụng nào chiếm thời gian sử dụng (Screen Time) nhiều nhất đến mức bạn hơi ngại khoe?',
      hint: 'TikTok 5 tiếng một ngày hay game cày xuyên đêm?'
    },
    {
      id: 'n198',
      category: 'secrets',
      depth: 'Nhẹ đô',
      text: 'Nếu hội mình lập một ban nhạc, ai sẽ làm ca sĩ chính, ai đánh trống, ai làm quản lý thu tiền và ai chỉ đứng cổ vũ?',
      hint: 'Phân vai hợp lý nhất cho cả bàn đi nào!'
    },
    {
      id: 'n199',
      category: 'secrets',
      depth: 'Khá cay',
      text: 'Một lời hứa bạn từng hứa với cả nhóm từ lâu nhưng tới nay vẫn đang "treo" chưa thực hiện?',
      hint: 'Bị nhắc bài rồi nhé — khao bữa sau hay uống phạt?'
    },
    {
      id: 'n200',
      category: 'secrets',
      depth: 'Tới bến',
      text: 'Nếu 10 năm nữa cả bàn này vẫn ngồi nhậu với nhau như hôm nay, bạn đoán lúc đó ai sẽ thay đổi nhiều nhất và ai vẫn y hệt bây giờ?',
      hint: 'Nâng ly chúc cho tình bạn 10 năm không đổi!'
    },

    // ========================================================================
    // 5. HỎI XOÁY & TỚI BẾN (wild: n201 - n250)
    // ========================================================================
    {
      id: 'n201',
      category: 'wild',
      depth: 'Khá cay',
      text: 'Chọn 1 trong 2: Cả đời không được uống trà sữa/cà phê nữa HAY cả đời không được ăn lẩu nướng và đồ nhậu nữa?',
      hint: 'Phải chọn 1, không được chọn cả hai!'
    },
    {
      id: 'n202',
      category: 'wild',
      depth: 'Tới bến',
      text: 'Nếu bắt buộc phải gửi 1 tin nhắn "Em/Anh nhớ người ấy quá" cho người yêu cũ gần nhất hoặc uống ngay 3 ly, bạn chọn phương án nào?',
      hint: 'Chỉ hỏi giả định thôi — nhưng trả lời thật lòng nhé!'
    },
    {
      id: 'n203',
      category: 'wild',
      depth: 'Nhẹ đô',
      text: 'Chọn 1 trong 2: Có siêu năng lực đọc được suy nghĩ người khác (nhưng không tắt được) HAY có siêu năng lực tàng hình 10 phút mỗi ngày?',
      hint: 'Bạn sẽ làm gì đầu tiên với siêu năng lực đó?'
    },
    {
      id: 'n204',
      category: 'wild',
      depth: 'Tới bến',
      text: 'Điểm "red flag" (cờ đỏ) buồn cười hoặc kỳ lạ nhất của một người khiến bạn lập tức muốn chạy ngay sau buổi hẹn đầu tiên?',
      hint: 'Ví dụ: nhai cơm phát tiếng to, nói về người yêu cũ suốt 2 tiếng...'
    },
    {
      id: 'n205',
      category: 'wild',
      depth: 'Khá cay',
      text: 'Chọn 1 trong 2: Sống 1 tháng không có Wi-Fi/4G HAY sống 1 tháng không được nói chuyện với bất kỳ ai ngoài đời?',
      hint: 'Thử thách sinh tồn thời đại số!'
    },
    {
      id: 'n206',
      category: 'wild',
      depth: 'Tới bến',
      text: 'Nếu một người yêu cũ bỗng dưng nhắn tin mời đi ăn cưới của họ vào tuần sau, bạn sẽ đi ăn thật hoành tráng hay gửi phong bì rồi ở nhà?',
      hint: 'Thậm chí có rủ cả bàn nhậu này đi cùng cho đông vui không?'
    },
    {
      id: 'n207',
      category: 'wild',
      depth: 'Nhẹ đô',
      text: 'Nếu bạn được quay ngược thời gian về 5 năm trước gặp chính mình trong đúng 30 giây, bạn sẽ nói câu gì?',
      hint: 'Mua Bitcoin, tránh xa một người nào đó, hay học chăm hơn?'
    },
    {
      id: 'n208',
      category: 'wild',
      depth: 'Khá cay',
      text: 'Chọn 1 trong 2: Lương tăng gấp đôi nhưng phải làm việc với người sếp cực kỳ khó tính HAY lương vừa đủ nhưng sếp siêu hiền và được nghỉ sớm mỗi ngày?',
      hint: 'Chọn tiền hay chọn sức khỏe tinh thần?'
    },
    {
      id: 'n209',
      category: 'wild',
      depth: 'Tới bến',
      text: 'Kiểu thả thính nào bạn thấy "sến rện" nhất nhưng thú thật là nếu đúng người đẹp trai/xinh gái nói thì bạn vẫn đổ?',
      hint: 'Tiêu chuẩn kép trong tình yêu là có thật!'
    },
    {
      id: 'n210',
      category: 'wild',
      depth: 'Nhẹ đô',
      text: 'Nếu ngày mai cả thế giới bỗng mất hết điện trong 1 tuần, bạn nghĩ món đồ nào bạn sẽ nhớ nhất (trừ điện thoại)?',
      hint: 'Điều hòa, tủ lạnh hay máy nước nóng?'
    },
    {
      id: 'n211',
      category: 'wild',
      depth: 'Khá cay',
      text: 'Chọn 1 trong 2: Chỉ được ăn 1 món duy nhất bạn thích nhất suốt 1 năm HAY mỗi bữa phải ăn ngẫu nhiên món người khác chọn?',
      hint: 'Món bạn sẽ chọn nếu theo phương án 1 là gì?'
    },
    {
      id: 'n212',
      category: 'wild',
      depth: 'Tới bến',
      text: 'Bạn từng có "tiêu chuẩn người yêu" cao ngất trời hồi 18 tuổi ra sao — và hiện tại tiêu chuẩn đó đã giảm xuống còn những gì?',
      hint: 'Từ "cao 1m8 giàu có" xuống còn "biết thở và tử tế"!'
    },
    {
      id: 'n213',
      category: 'wild',
      depth: 'Nhẹ đô',
      text: 'Nếu động vật bỗng biết nói tiếng người, bạn nghĩ thú cưng (hoặc con vật gần nhà bạn) sẽ bóc phốt bạn chuyện gì đầu tiên?',
      hint: 'Chắc chắn là chuyện lười dọn phòng hoặc hát dở!'
    },
    {
      id: 'n214',
      category: 'wild',
      depth: 'Khá cay',
      text: 'Chọn 1 trong 2: Bị lộ toàn bộ ảnh trong thư viện điện thoại cho cả bàn xem HAY bị lộ toàn bộ lịch sử tìm kiếm 1 tháng qua?',
      hint: 'Cái nào khiến bạn toát mồ hôi hơn?'
    },
    {
      id: 'n215',
      category: 'wild',
      depth: 'Tới bến',
      text: 'Quan điểm gây tranh cãi (unpopular opinion) nhất của bạn về đồ ăn hoặc tình yêu mà hễ nói ra là dễ bị cả bàn phản đối?',
      hint: 'Ví dụ: không ăn hành, ăn phở không chanh, hay thích ăn pizza dứa!'
    },
    {
      id: 'n216',
      category: 'wild',
      depth: 'Nhẹ đô',
      text: 'Nếu sáng mai thức dậy bạn bất ngờ hoán đổi cơ thể với một người trong bàn này 1 ngày, bạn chọn ai và sẽ làm gì?',
      hint: 'Đừng bày trò phá hoại hình tượng của người ta nhé!'
    },
    {
      id: 'n217',
      category: 'wild',
      depth: 'Khá cay',
      text: 'Chọn 1 trong 2: Luôn luôn đến muộn 20 phút mọi cuộc hẹn suốt đời HAY luôn luôn phải dậy lúc 5 giờ sáng mỗi ngày?',
      hint: 'Cơn ác mộng của hội cú đêm!'
    },
    {
      id: 'n218',
      category: 'wild',
      depth: 'Tới bến',
      text: 'Trong chuyện tình cảm, bạn thuộc kiểu "yêu hết mình bất chấp" hay "tỉnh táo phân tích như chơi chứng khoán"?',
      hint: 'Cả bàn cùng xác nhận xem bạn tự chấm có đúng không!'
    },
    {
      id: 'n219',
      category: 'wild',
      depth: 'Nhẹ đô',
      text: 'Nếu được mời 3 người bất kỳ (người nổi tiếng, nhân vật lịch sử hoặc nhân vật phim) ngồi nhậu chung bàn này tối nay, bạn mời ai?',
      hint: 'Đội hình bàn nhậu trong mơ của bạn!'
    },
    {
      id: 'n220',
      category: 'wild',
      depth: 'Khá cay',
      text: 'Chọn 1 trong 2: Được nhận ngay 500 triệu hôm nay HAY tung đồng xu 50/50 để nhận 10 tỷ (hoặc 0 đồng)?',
      hint: 'Kiểm tra độ liều lĩnh của bạn ngay trên bàn nhậu!'
    },
    {
      id: 'n221',
      category: 'wild',
      depth: 'Tới bến',
      text: 'Câu tán tỉnh hoặc tin nhắn làm quen "khó đỡ" nhất mà ai đó từng gửi cho bạn?',
      hint: 'Đọc lại nguyên văn cho cả bàn chấm điểm độ mượt!'
    },
    {
      id: 'n222',
      category: 'wild',
      depth: 'Nhẹ đô',
      text: 'Nếu bạn có quyền tạo ra 1 điều luật hài hước áp dụng cho cả thành phố trong 24 giờ, bạn sẽ ban hành luật gì?',
      hint: 'Ví dụ: Thứ Hai hàng tuần mọi người được nghỉ ở nhà ngủ!'
    },
    {
      id: 'n223',
      category: 'wild',
      depth: 'Khá cay',
      text: 'Chọn 1 trong 2: Mất sạch toàn bộ danh bạ điện thoại HAY mất sạch toàn bộ ảnh chụp từ trước đến giờ?',
      hint: 'Mất kỷ niệm hay mất liên lạc đau hơn?'
    },
    {
      id: 'n224',
      category: 'wild',
      depth: 'Tới bến',
      text: 'Nếu đối phương của bạn cực kỳ hoàn hảo mọi mặt nhưng lại ghét cay ghét đắng hội bạn nhậu này, bạn xử lý sao?',
      hint: 'Trả lời cẩn thận — cả hội đang nhìn thẳng vào bạn đấy!'
    },
    {
      id: 'n225',
      category: 'wild',
      depth: 'Nhẹ đô',
      text: 'Món ăn nào trên bàn nhậu hôm nay xứng đáng nhận giải "Ngôi sao của đêm" — và món nào bạn có thể ăn một mình hết cả đĩa?',
      hint: 'Chấm điểm mồi nhậu đêm nay luôn!'
    },
    {
      id: 'n226',
      category: 'wild',
      depth: 'Khá cay',
      text: 'Chọn 1 trong 2: Hát sai tông suốt đời mỗi lần cầm mic HAY nhảy cực kỳ cứng đờ mỗi lần nghe nhạc?',
      hint: 'Hay là hiện tại bạn đã có sẵn cả hai rồi?'
    },
    {
      id: 'n227',
      category: 'wild',
      depth: 'Tới bến',
      text: 'Điều điên rồ nhất trong danh sách "nhất định phải thử trước khi già" của bạn là gì?',
      hint: 'Nhảy dù, đi xuyên Việt một mình, hay nghỉ việc đi chu du 6 tháng?'
    },
    {
      id: 'n228',
      category: 'wild',
      depth: 'Nhẹ đô',
      text: 'Nếu bạn phải sống trong một bộ phim hoạt hình hoặc phim truyền hình suốt 1 tháng, bạn chọn bộ phim nào?',
      hint: 'Đừng chọn phim kinh dị nhé!'
    },
    {
      id: 'n229',
      category: 'wild',
      depth: 'Khá cay',
      text: 'Chọn 1 trong 2: Biết chính xác ngày mình sẽ trở nên giàu có HAY biết chính xác người mình sẽ cưới là ai?',
      hint: 'Tình duyên hay tiền bạc hấp dẫn bạn hơn?'
    },
    {
      id: 'n230',
      category: 'wild',
      depth: 'Tới bến',
      text: 'Nếu phải dùng một tên bài hát Việt Nam để mô tả tình trạng tình duyên hiện tại của bạn, đó là bài nào?',
      hint: 'Cả bàn cùng hát đệm 1 câu theo tên bài hát đó luôn!'
    },
    {
      id: 'n231',
      category: 'wild',
      depth: 'Nhẹ đô',
      text: 'Bạn sẽ chọn ở đâu nếu bị mắc kẹt 24 tiếng cùng cả hội bạn này: trong siêu thị khổng lồ, trên du thuyền, hay trong quán karaoke?',
      hint: 'Chọn nơi nào để cả hội quậy vui nhất!'
    },
    {
      id: 'n232',
      category: 'wild',
      depth: 'Khá cay',
      text: 'Chọn 1 trong 2: Không bao giờ phải rửa bát dọn phòng nữa HAY không bao giờ bị tắc đường suốt đời?',
      hint: 'Hai ước mơ lớn nhất của người trưởng thành!'
    },
    {
      id: 'n233',
      category: 'wild',
      depth: 'Tới bến',
      text: 'Khi đi hẹn hò buổi đầu tiên, bạn nghĩ ai nên trả tiền — hay chia đôi, hay ai rủ người đó mời?',
      hint: 'Chủ đề bảo đảm cả bàn tranh luận sôi nổi!'
    },
    {
      id: 'n234',
      category: 'wild',
      depth: 'Nhẹ đô',
      text: 'Nếu có một nút bấm giúp bạn lập tức giỏi xuất sắc MỘT kỹ năng bất kỳ (hát hay, nói 5 thứ tiếng, nấu ăn 5 sao, bơi lội...), bạn chọn gì?',
      hint: 'Kỹ năng nào ngầu nhất khi đem ra khoe?'
    },
    {
      id: 'n235',
      category: 'wild',
      depth: 'Khá cay',
      text: 'Chọn 1 trong 2: Uống bia/rượu mãi không bao giờ say HAY ăn bao nhiêu đồ ngon cũng không bao giờ tăng cân?',
      hint: 'Câu hỏi khó nhất đêm nay cho tín đồ ăn nhậu!'
    },
    {
      id: 'n236',
      category: 'wild',
      depth: 'Tới bến',
      text: 'Bạn tin vào "tình bạn thuần khiết giữa nam và nữ" không — hay sớm muộn một trong hai cũng sẽ có chút rung động?',
      hint: 'Nêu quan điểm thẳng thắn của bạn xem cả bàn chia làm mấy phe!'
    },
    {
      id: 'n237',
      category: 'wild',
      depth: 'Nhẹ đô',
      text: 'Nếu đột nhiên được tặng 1 vé máy bay khứ hồi đi bất kỳ đâu vào tối mai (đã bao hết chi phí), bạn sẽ bay đi đâu ngay lập tức?',
      hint: 'Có rủ ai trong bàn này đi cùng không?'
    },
    {
      id: 'n238',
      category: 'wild',
      depth: 'Khá cay',
      text: 'Chọn 1 trong 2: Mọi người đều nghe được suy nghĩ của bạn mỗi khi bạn nói dối HAY mặt bạn lập tức đỏ bừng mỗi khi bạn thấy ai đó đẹp?',
      hint: 'Cách nào dễ bị phát hiện hơn?'
    },
    {
      id: 'n239',
      category: 'wild',
      depth: 'Tới bến',
      text: 'Điều gì ở một buổi tiệc nhậu khiến bạn thấy vui nhất: mồi ngon, nhạc hay, trò chơi cuốn hay câu chuyện bóc phốt?',
      hint: 'Chấm điểm không khí đêm nay của hội mình mấy điểm trên 10!'
    },
    {
      id: 'n240',
      category: 'wild',
      depth: 'Nhẹ đô',
      text: 'Nếu bạn mở một quán nhậu riêng cho hội bạn, bạn sẽ đặt tên quán là gì và món "signature" của quán là món nào?',
      hint: 'Tên quán càng lầy càng dễ hút khách!'
    },
    {
      id: 'n241',
      category: 'wild',
      depth: 'Khá cay',
      text: 'Chọn 1 trong 2: Quên sạch mọi mật khẩu tài khoản hiện tại HAY chỉ được dùng điện thoại cục gạch đen trắng trong 3 tháng?',
      hint: 'Cơn ác mộng thời hiện đại!'
    },
    {
      id: 'n242',
      category: 'wild',
      depth: 'Tới bến',
      text: 'Nếu crush (hoặc người yêu) nhắn "đang buồn quá" đúng lúc bạn đang ngồi giữa tăng nhậu cực vui với anh em, bạn sẽ về ngay hay rủ họ ra ngồi chung?',
      hint: 'Câu hỏi kiểm tra độ cân bằng giữa tình yêu và tình bạn!'
    },
    {
      id: 'n243',
      category: 'wild',
      depth: 'Nhẹ đô',
      text: 'Giữa việc đi biển nắng gió, lên núi săn mây lạnh buốt, hay nằm điều hòa trong resort ăn ngủ cả ngày — gu đi chơi của bạn là gì?',
      hint: 'Xem bàn này có cùng tần số du lịch không!'
    },
    {
      id: 'n244',
      category: 'wild',
      depth: 'Khá cay',
      text: 'Chọn 1 trong 2: Bị bắt nói thật 100% trong vòng 24 giờ HAY phải đồng ý "OK" với mọi yêu cầu hợp lý của hội bạn trong 12 giờ?',
      hint: 'Chọn phương án nào ít rủi ro hơn với bạn?'
    },
    {
      id: 'n245',
      category: 'wild',
      depth: 'Tới bến',
      text: 'Nếu có máy quay lén quay lại toàn bộ buổi nhậu tối nay để dựng thành vlog hài, tiêu đề giật gân nhất cho video đó sẽ là gì?',
      hint: 'Đặt tiêu đề chuẩn YouTube triệu view nào!'
    },
    {
      id: 'n246',
      category: 'wild',
      depth: 'Nhẹ đô',
      text: 'Bạn thích kiểu nhậu nào nhất: ngồi vỉa hè gió mát ồn ào, quán ấm cúng nói chuyện sâu, hay tụ tập tại nhà tự nấu ăn chơi boardgame?',
      hint: 'Gợi ý cho địa điểm kèo tiếp theo của nhóm!'
    },
    {
      id: 'n247',
      category: 'wild',
      depth: 'Khá cay',
      text: 'Chọn 1 trong 2: Chỉ được nói chuyện bằng giọng thì thầm suốt 1 tuần HAY phải hét to mọi câu nói suốt 2 ngày?',
      hint: 'Hình dung cảnh đi gọi món ở quán phở!'
    },
    {
      id: 'n248',
      category: 'wild',
      depth: 'Tới bến',
      text: 'Điều "táo bạo nhưng vui" nhất bạn từng làm thời thanh xuân mà sau này kể lại cho con cháu chắc chắn tụi nó sẽ mắt tròn mắt dẹt?',
      hint: 'Tuổi trẻ phải có ít nhất một lần chơi hết mình!'
    },
    {
      id: 'n249',
      category: 'wild',
      depth: 'Nhẹ đô',
      text: 'Nếu tối nay được trao cúp "MVP Bàn Nhậu" cho người chơi nhiệt tình và mang lại nhiều tiếng cười nhất, bạn bầu cho ai?',
      hint: 'Bầu chọn công tâm — không được tự bầu cho mình!'
    },
    {
      id: 'n250',
      category: 'wild',
      depth: 'Tới bến',
      text: 'Chốt câu hỏi huyền thoại: Hãy nói 1 lời chúc thật chất và thật bựa cho cả bàn nhậu đêm nay trước khi mọi người cùng nâng ly!',
      hint: 'Nói xong cả bàn hô lớn 1-2-3 DZÔ! 🍻'
    }
  ],

  // 100% hình phạt tính bằng ly bia/rượu (Random 1–3 ly), không có hình phạt hành động
  drinkFates: [
    {
      cups: 1,
      badge: '🍻',
      title: 'Uống 1 ly bia/rượu',
      desc: 'Một ly mở màn nhẹ nhàng — không kể thì cạn 1 ly cho vui nhà vui cửa!'
    },
    {
      cups: 1,
      badge: '🍺',
      title: 'Phạt nhẹ 1 ly đầy',
      desc: 'Giữ bí mật lần này giá chỉ 1 ly thôi, 100% không chừa bọt nhé!'
    },
    {
      cups: 1,
      badge: '🥂',
      title: 'Đổi chuyện vui lấy 1 ly',
      desc: 'Ngại khai? Vậy nâng 1 ly lên cho cả bàn cùng hò "1-2-3 dzô!"'
    },
    {
      cups: 1,
      badge: '🍻',
      title: 'Nạp 1 ly lấy khí thế',
      desc: 'Uống gọn 1 ly rồi chuẩn bị tinh thần cho vòng tiếp theo!'
    },
    {
      cups: 2,
      badge: '🍻🍻',
      title: 'Phạt 2 ly liên tiếp',
      desc: 'Né câu hỏi vui này là mất ngay 2 ly — không mặc cả nhé!'
    },
    {
      cups: 2,
      badge: '🍺🍺',
      title: 'Uống 2 ly đầy ắp',
      desc: 'Một ly vì bí mật quá xịn, một ly vì không chịu chia sẻ với anh em!'
    },
    {
      cups: 2,
      badge: '🥂🥂',
      title: 'Cạn sạch 2 ly',
      desc: 'Cả bàn đếm 1-2-3 dzô để tiễn ngay 2 ly cực mượt!'
    },
    {
      cups: 2,
      badge: '🍻🍻',
      title: 'Chốt kèo 2 ly',
      desc: 'Không khai thì uống 2 ly — luật bàn nhậu đã định sẵn rồi!'
    },
    {
      cups: 3,
      badge: '🍻🍻🍻',
      title: 'Phạt nặng 3 ly — Tới bến!',
      desc: 'Ba ly đầy! Đêm nay anh em hết mình — cạn sạch 3 ly không lươn lẹo!'
    },
    {
      cups: 3,
      badge: '🍺🍺🍺',
      title: 'Cạn trọn 3 ly liên tiếp',
      desc: 'Bí mật này chắc chắn siêu chấn động mới đáng giá tận 3 ly!'
    },
    {
      cups: 3,
      badge: '🥂🥂🥂',
      title: 'Combo hủy diệt: 3 ly!',
      desc: 'Cả bàn vỗ tay cổ vũ nào — 3 ly cho độ chịu chơi tối nay!'
    }
  ]
};
