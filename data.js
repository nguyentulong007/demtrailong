// ==========================================================================
// Dữ liệu bộ bài "Đêm Trải Lòng" — 200 Câu hỏi tâm sự khó nói & Hình phạt / 1-3 cốc rượu
// ==========================================================================

window.LOVE_DECK_DATA = {
  categories: [
    { id: 'all', label: 'Tất cả chủ đề', icon: '✦' },
    { id: 'unspoken', label: 'Điều chưa từng nói', icon: '🌙' },
    { id: 'vulnerable', label: 'Ghen tuông & Tổn thương', icon: '🥀' },
    { id: 'future', label: 'Kỳ vọng & Tương lai', icon: '🕯️' },
    { id: 'healing', label: 'Sâu lắng & Chữa lành', icon: '🤍' },
    { id: 'spark', label: 'Táo bạo & Rung động', icon: '🍷' }
  ],

  questions: [
    // ========================================================================
    // 1. ĐIỀU CHƯA TỪNG NÓI (unspoken: u1 - u40)
    // ========================================================================
    {
      id: 'u1',
      category: 'unspoken',
      depth: 'Rất khó nói',
      text: 'Có điều gì ở đối phương khiến bạn từng nhiều lần muốn góp ý, nhưng cuối cùng lại chọn im lặng vì sợ làm họ buồn?',
      hint: 'Hãy nói bằng giọng nhẹ nhất có thể, và người nghe chỉ cần lắng nghe trước khi giải thích.'
    },
    {
      id: 'u2',
      category: 'unspoken',
      depth: 'Sâu sắc',
      text: 'Đã bao giờ bạn ở ngay cạnh đối phương mà trong lòng vẫn thấy cô đơn chưa? Khi ấy bạn đã mong họ làm gì?',
      hint: 'Đừng ngại thừa nhận cảm giác thật của mình.'
    },
    {
      id: 'u3',
      category: 'unspoken',
      depth: 'Rất khó nói',
      text: 'Có lời nói dối vô hại nào bạn từng nói với đối phương mà đến giờ họ vẫn chưa biết không?',
      hint: 'Một bí mật nhỏ được nói ra đúng lúc sẽ giúp hai người nhẹ lòng hơn.'
    },
    {
      id: 'u4',
      category: 'unspoken',
      depth: 'Sâu sắc',
      text: 'Trong chuyện tình của hai ta, có khoảnh khắc nào bạn từng thoáng nghĩ đến việc dừng lại chưa? Điều gì đã giữ bạn ở lại?',
      hint: 'Thành thật không phải để làm nhau đau, mà để hiểu nhau đã cố gắng thế nào.'
    },
    {
      id: 'u5',
      category: 'unspoken',
      depth: 'Nhẹ nhàng',
      text: 'Có thói quen nhỏ nào của đối phương từng làm bạn khó chịu lúc mới yêu, nhưng bây giờ lại thấy thương hoặc quen mất rồi?',
      hint: 'Kể lại thật tự nhiên nhé.'
    },
    {
      id: 'u6',
      category: 'unspoken',
      depth: 'Sâu sắc',
      text: 'Nếu đêm nay được nói ra một nỗi bất an lớn nhất mà bạn vẫn giấu trong lòng khi yêu đối phương, đó là gì?',
      hint: 'Nói ra để đối phương biết cách ôm lấy nỗi sợ đó cùng bạn.'
    },
    {
      id: 'u7',
      category: 'unspoken',
      depth: 'Rất khó nói',
      text: 'Có khi nào bạn cảm thấy mình đang phải cố gắng gồng lên để trở thành phiên bản mà đối phương thích không?',
      hint: 'Bạn có đang được là chính mình hoàn toàn không?'
    },
    {
      id: 'u8',
      category: 'unspoken',
      depth: 'Sâu sắc',
      text: 'Điều gì bạn luôn khao khát đối phương chủ động làm cho mình, nhưng chưa bao giờ dám mở lời đòi hỏi?',
      hint: 'Bởi vì đôi khi ta chỉ muốn người ấy tự hiểu.'
    },
    {
      id: 'u9',
      category: 'unspoken',
      depth: 'Nhẹ nhàng',
      text: 'Lần gần nhất bạn giấu nước mắt hoặc sự tủi thân để đối phương không phải lo lắng là khi nào?',
      hint: 'Kể cho nhau nghe câu chuyện phía sau khoảnh khắc đó.'
    },
    {
      id: 'u10',
      category: 'unspoken',
      depth: 'Rất khó nói',
      text: 'Bạn có bao giờ so sánh tình yêu hiện tại với một mối tình cũ hoặc hình mẫu nào đó trong đầu không?',
      hint: 'Trả lời thật lòng — hoặc chọn một ly rượu để thú nhận.'
    },
    {
      id: 'u11',
      category: 'unspoken',
      depth: 'Sâu sắc',
      text: 'Có điều gì về bản thân mà bạn vẫn sợ rằng nếu đối phương hiểu quá rõ, họ sẽ không còn yêu bạn như trước nữa?',
      hint: 'Phần yếu đuối nhất đôi khi lại là nơi cần được yêu thương nhất.'
    },
    {
      id: 'u12',
      category: 'unspoken',
      depth: 'Nhẹ nhàng',
      text: 'Ấn tượng đầu tiên thật sự của bạn về đối phương là gì — kể cả những suy nghĩ "không được đẹp lắm" lúc mới gặp?',
      hint: 'Không được nói giảm nói tránh nhé!'
    },
    {
      id: 'u13',
      category: 'unspoken',
      depth: 'Rất khó nói',
      text: 'Có tin nhắn nào bạn đã gõ rất dài để gửi cho đối phương, rồi cuối cùng lại xóa sạch không dám bấm gửi?',
      hint: 'Nội dung tin nhắn đó từng viết về chuyện gì?'
    },
    {
      id: 'u14',
      category: 'unspoken',
      depth: 'Sâu sắc',
      text: 'Bạn có từng giả vờ đồng ý với một quyết định của đối phương chỉ để tránh tranh cãi, dù trong lòng không hề thoải mái?',
      hint: 'Kể lại một lần cụ thể mà bạn nhớ rõ nhất.'
    },
    {
      id: 'u15',
      category: 'unspoken',
      depth: 'Sâu sắc',
      text: 'Có điều gì bạn từng kể với bạn thân về mối quan hệ này nhưng lại chưa bao giờ nói trực tiếp với đối phương?',
      hint: 'Hôm nay hãy để người trong cuộc được nghe trước nhé.'
    },
    {
      id: 'u16',
      category: 'unspoken',
      depth: 'Rất khó nói',
      text: 'Bạn có từng cảm thấy tự ti về ngoại hình, công việc hay xuất thân của mình khi đứng cạnh đối phương không?',
      hint: 'Nỗi tự ti nào vẫn thỉnh thoảng ghé thăm bạn?'
    },
    {
      id: 'u17',
      category: 'unspoken',
      depth: 'Nhẹ nhàng',
      text: 'Món quà, buổi hẹn hay bất ngờ nào của đối phương từng làm bạn hụt hẫng một chút nhưng bạn vẫn cười khen đẹp?',
      hint: 'Cười nhẹ rồi thú nhận thật tình nhé!'
    },
    {
      id: 'u18',
      category: 'unspoken',
      depth: 'Sâu sắc',
      text: 'Có một phiên bản nào của đối phương lúc mới yêu mà đến bây giờ bạn thỉnh thoảng vẫn rất nhớ không?',
      hint: 'Nhắc lại để cả hai cùng tìm lại cảm giác ấy.'
    },
    {
      id: 'u19',
      category: 'unspoken',
      depth: 'Rất khó nói',
      text: 'Bạn có từng nghi ngờ rằng đối phương yêu bạn vì thói quen hơn là vì rung động thật sự không?',
      hint: 'Điều gì đã khiến suy nghĩ ấy xuất hiện trong đầu bạn?'
    },
    {
      id: 'u20',
      category: 'unspoken',
      depth: 'Sâu sắc',
      text: 'Trong những lúc bạn im lặng nhất, điều bạn thật sự muốn đối phương làm là để bạn yên hay kiên nhẫn ở bên?',
      hint: 'Nói rõ "hướng dẫn sử dụng" trái tim bạn lúc mệt mỏi.'
    },
    {
      id: 'u21',
      category: 'unspoken',
      depth: 'Nhẹ nhàng',
      text: 'Có bí mật ngốc nghếch nào bạn từng làm để gây chú ý với đối phương hồi mới quen mà đến giờ họ chưa biết?',
      hint: 'Một chút thú nhận đáng yêu giữa đêm.'
    },
    {
      id: 'u22',
      category: 'unspoken',
      depth: 'Rất khó nói',
      text: 'Bạn có từng giấu một khoản chi tiêu, một sai lầm hay một rắc rối cá nhân vì sợ đối phương đánh giá mình không?',
      hint: 'Nếu đã sẵn sàng, hãy chia sẻ một phần câu chuyện.'
    },
    {
      id: 'u23',
      category: 'unspoken',
      depth: 'Sâu sắc',
      text: 'Có lúc nào bạn thấy áp lực vì kỳ vọng của đối phương đặt lên bạn quá lớn không?',
      hint: 'Nói thật để cả hai cùng giảm bớt gánh nặng vô hình.'
    },
    {
      id: 'u24',
      category: 'unspoken',
      depth: 'Sâu sắc',
      text: 'Nếu biết chắc đối phương sẽ không giận bất kể bạn nói gì, câu đầu tiên bạn muốn thú nhận ngay bây giờ là gì?',
      hint: 'Cơ hội miễn nhiễm giận dỗi duy nhất trong đêm nay!'
    },
    {
      id: 'u25',
      category: 'unspoken',
      depth: 'Rất khó nói',
      text: 'Bạn có từng thấy mệt mỏi khi phải làm người "hiểu chuyện" hoặc người chủ động nhường nhịn trong mối quan hệ này?',
      hint: 'Đừng ngại nói rằng bạn cũng muốn được nuông chiều.'
    },
    {
      id: 'u26',
      category: 'unspoken',
      depth: 'Nhẹ nhàng',
      text: 'Có thói quen nhỏ nào của chính bạn mà bạn biết chắc đối phương hơi khó chịu nhưng vẫn chưa sửa được?',
      hint: 'Tự thú trước khi bị đối phương "bóc phốt"!'
    },
    {
      id: 'u27',
      category: 'unspoken',
      depth: 'Sâu sắc',
      text: 'Lần gần nhất bạn cảm thấy mình chưa được đối phương lắng nghe đúng nghĩa là trong câu chuyện nào?',
      hint: 'Bạn đã mong đối phương phản hồi thế nào lúc đó?'
    },
    {
      id: 'u28',
      category: 'unspoken',
      depth: 'Rất khó nói',
      text: 'Có điều gì về gia đình hoặc bạn bè của đối phương khiến bạn từng cảm thấy ngại ngùng hoặc khó hòa nhập không?',
      hint: 'Chia sẻ thật khéo léo để đối phương hiểu và bảo vệ cảm xúc của bạn.'
    },
    {
      id: 'u29',
      category: 'unspoken',
      depth: 'Sâu sắc',
      text: 'Bạn có bao giờ cố tỏ ra mạnh mẽ trước mặt đối phương dù bên trong chỉ muốn òa khóc như một đứa trẻ?',
      hint: 'Lý do gì khiến bạn ngại để lộ sự yếu đuối?'
    },
    {
      id: 'u30',
      category: 'unspoken',
      depth: 'Nhẹ nhàng',
      text: 'Có bài hát, bộ phim hay dòng trạng thái nào bạn từng đăng ẩn ý về đối phương nhưng họ hoàn toàn không nhận ra?',
      hint: 'Bật mí ngay để đối phương biết mình từng "vô tâm" ra sao!'
    },
    {
      id: 'u31',
      category: 'unspoken',
      depth: 'Rất khó nói',
      text: 'Có khi nào bạn cảm thấy tình yêu này lấy đi một phần không gian riêng hoặc sở thích cá nhân mà bạn từng rất yêu?',
      hint: 'Cả hai đều cần khoảng thở riêng để yêu nhau lâu dài.'
    },
    {
      id: 'u32',
      category: 'unspoken',
      depth: 'Sâu sắc',
      text: 'Điều gì về quá khứ của bạn mà bạn nghĩ đối phương vẫn chưa hiểu hết lý do vì sao nó ảnh hưởng đến bạn hôm nay?',
      hint: 'Chia sẻ ở mức bạn cảm thấy an toàn nhất.'
    },
    {
      id: 'u33',
      category: 'unspoken',
      depth: 'Sâu sắc',
      text: 'Bạn có từng thử tưởng tượng cuộc sống của mình sẽ ra sao nếu ngày đó hai ta không gặp nhau không?',
      hint: 'Nghĩ lại bạn thấy nhẹ nhõm hay sợ hãi nhiều hơn?'
    },
    {
      id: 'u34',
      category: 'unspoken',
      depth: 'Rất khó nói',
      text: 'Có lời hứa nào đối phương từng nói bâng quơ rồi quên mất, nhưng bạn vẫn âm thầm nhớ đến tận bây giờ?',
      hint: 'Nhắc nhẹ để đối phương có cơ hội bù đắp nhé.'
    },
    {
      id: 'u35',
      category: 'unspoken',
      depth: 'Nhẹ nhàng',
      text: 'Trong hai người, bạn thật sự nghĩ ai là người yêu nhiều hơn — và vì sao bạn lại nghĩ như vậy?',
      hint: 'Trả lời theo cảm nhận thật, không cần khách sáo.'
    },
    {
      id: 'u36',
      category: 'unspoken',
      depth: 'Sâu sắc',
      text: 'Có điều gì bạn từng ước đối phương hỏi bạn nhiều hơn trong những ngày bình thường không?',
      hint: 'Đôi khi chỉ một câu hỏi đúng lúc cũng đủ làm ấm cả một ngày.'
    },
    {
      id: 'u37',
      category: 'unspoken',
      depth: 'Rất khó nói',
      text: 'Lần gần nhất bạn cảm thấy hơi xa cách với đối phương là khi nào, và nguyên nhân sâu xa theo bạn là gì?',
      hint: 'Nhìn thẳng vào khoảng cách là cách nhanh nhất để kéo nó gần lại.'
    },
    {
      id: 'u38',
      category: 'unspoken',
      depth: 'Sâu sắc',
      text: 'Bạn có từng sợ rằng mình đang làm đối phương thất vọng ở một khía cạnh nào đó trong cuộc sống không?',
      hint: 'Hãy hỏi lại đối phương xem họ có thật sự nghĩ vậy không.'
    },
    {
      id: 'u39',
      category: 'unspoken',
      depth: 'Nhẹ nhàng',
      text: 'Có điều gì đối phương nghĩ là bạn rất thích, nhưng thật ra bạn chỉ chiều theo vì thấy họ vui thôi không?',
      hint: 'Một món ăn, một quán quen, hay một thói quen chung nào đó?'
    },
    {
      id: 'u40',
      category: 'unspoken',
      depth: 'Sâu sắc',
      text: 'Nếu phải tóm gọn cảm giác thật nhất của bạn về mối quan hệ này trong 1 tháng gần đây bằng một câu chân thật, bạn sẽ nói gì?',
      hint: 'Không cần hoa mỹ, chỉ cần đúng với lòng mình.'
    },

    // ========================================================================
    // 2. GHEN TUÔNG & TỔN THƯƠNG (vulnerable: v1 - v40)
    // ========================================================================
    {
      id: 'v1',
      category: 'vulnerable',
      depth: 'Rất khó nói',
      text: 'Lần cãi nhau hoặc câu nói nào của đối phương từng làm bạn tổn thương sâu nhất, đến mức bây giờ nhắc lại vẫn hơi nhói?',
      hint: 'Nhắc lại không phải để trách móc, mà để chữa lành hẳn vết xước cũ.'
    },
    {
      id: 'v2',
      category: 'vulnerable',
      depth: 'Sâu sắc',
      text: 'Bạn từng ghen với ai xung quanh đối phương nhất, dù ngoài mặt vẫn tỏ ra bình thường và rộng lượng?',
      hint: 'Thừa nhận một chút ích kỷ trong tình yêu cũng rất đáng yêu.'
    },
    {
      id: 'v3',
      category: 'vulnerable',
      depth: 'Rất khó nói',
      text: 'Khi hai người giận nhau, điều gì ở cách phản ứng của đối phương khiến bạn thấy bất lực và mệt mỏi nhất?',
      hint: 'Ví dụ: im lặng quá lâu, nói lời lúc nóng giận, hay né tránh vấn đề...'
    },
    {
      id: 'v4',
      category: 'vulnerable',
      depth: 'Sâu sắc',
      text: 'Đã có lúc nào bạn cảm thấy tình cảm giữa hai ta không còn cân bằng — một người yêu hoặc chịu đựng nhiều hơn người kia chưa?',
      hint: 'Nói ra cảm nhận thật thay vì giữ trong lòng.'
    },
    {
      id: 'v5',
      category: 'vulnerable',
      depth: 'Sâu sắc',
      text: 'Hành động nào của đối phương với người khác giới (hoặc bạn bè) từng khiến bạn chạnh lòng nhưng bạn ngại không nói vì sợ bị cho là kiểm soát?',
      hint: 'Hãy chia sẻ ranh giới khiến bạn cảm thấy an toàn.'
    },
    {
      id: 'v6',
      category: 'vulnerable',
      depth: 'Rất khó nói',
      text: 'Có bao giờ bạn tự kiểm tra điện thoại, mạng xã hội hoặc âm thầm suy diễn về đối phương vì thiếu cảm giác an toàn chưa?',
      hint: 'Thật lòng 100% nhé!'
    },
    {
      id: 'v7',
      category: 'vulnerable',
      depth: 'Sâu sắc',
      text: 'Bạn sợ mất đối phương vì lý do nào nhiều hơn: sự xuất hiện của người thứ ba, hay hai người dần hết hiểu nhau theo thời gian?',
      hint: 'Giải thích vì sao bạn lại sợ điều đó.'
    },
    {
      id: 'v8',
      category: 'vulnerable',
      depth: 'Nhẹ nhàng',
      text: 'Khi bạn nói "không sao đâu" hoặc "tùy anh/em", thật ra 3 lần gần nhất trong lòng bạn đang mong điều gì?',
      hint: 'Giải mã những lúc dỗi hờn của bản thân.'
    },
    {
      id: 'v9',
      category: 'vulnerable',
      depth: 'Rất khó nói',
      text: 'Có vết thương nào từ gia đình hoặc mối tình trước vẫn đang vô tình ảnh hưởng đến cách bạn yêu đối phương hôm nay không?',
      hint: 'Hiểu quá khứ sẽ giúp hai bạn dịu dàng hơn với hiện tại.'
    },
    {
      id: 'v10',
      category: 'vulnerable',
      depth: 'Sâu sắc',
      text: 'Bạn nghĩ bản thân mình đôi khi đã vô tình làm đối phương tổn thương ở điểm nào mà chưa từng xin lỗi cho trọn vẹn?',
      hint: 'Nếu muốn, hãy nói lời xin lỗi ngay lúc này.'
    },
    {
      id: 'v11',
      category: 'vulnerable',
      depth: 'Sâu sắc',
      text: 'Khoảnh khắc nào bạn từng cảm thấy đối phương đặt công việc, bạn bè hoặc điện thoại lên trên cảm xúc của bạn?',
      hint: 'Chia sẻ để cả hai biết cách trân trọng thời gian bên nhau hơn.'
    },
    {
      id: 'v12',
      category: 'vulnerable',
      depth: 'Rất khó nói',
      text: 'Bạn có từng ghen với quá khứ hoặc người yêu cũ của đối phương, dù biết mọi chuyện đã qua rất lâu rồi không?',
      hint: 'Điều gì ở câu chuyện cũ đó khiến bạn hay bận tâm nhất?'
    },
    {
      id: 'v13',
      category: 'vulnerable',
      depth: 'Sâu sắc',
      text: 'Có câu nói đùa nào của đối phương từng làm bạn chạnh lòng thật sự, nhưng bạn vẫn cười cho qua để không mất vui?',
      hint: 'Đôi khi người nói không hề biết câu đùa ấy đã chạm vào nỗi đau.'
    },
    {
      id: 'v14',
      category: 'vulnerable',
      depth: 'Rất khó nói',
      text: 'Trong một trận cãi vã, bạn thường sợ điều gì hơn: bị đối phương bỏ mặc trong im lặng hay phải nghe những lời gay gắt?',
      hint: 'Hãy nói cho nhau biết cách làm hòa hiệu quả nhất với bạn.'
    },
    {
      id: 'v15',
      category: 'vulnerable',
      depth: 'Sâu sắc',
      text: 'Đã bao giờ bạn cảm thấy nỗ lực hoặc sự quan tâm của mình dành cho đối phương bị xem là điều hiển nhiên chưa?',
      hint: 'Kể lại cảm giác của bạn lúc đó.'
    },
    {
      id: 'v16',
      category: 'vulnerable',
      depth: 'Rất khó nói',
      text: 'Nếu một ngày đối phương vô tình quên một dịp quan trọng của hai đứa, mức độ tổn thương thật sự của bạn là bao nhiêu phần trăm?',
      hint: 'Bạn sẽ chọn nói thẳng hay im lặng chờ họ tự nhớ ra?'
    },
    {
      id: 'v17',
      category: 'vulnerable',
      depth: 'Sâu sắc',
      text: 'Có lúc nào bạn thấy mình quá nhạy cảm và suy nghĩ quá nhiều, đến mức tự làm mình đau rồi giận lây sang đối phương không?',
      hint: 'Nhận diện "cơn bão trong đầu" để cả hai cùng gỡ rối.'
    },
    {
      id: 'v18',
      category: 'vulnerable',
      depth: 'Nhẹ nhàng',
      text: 'Kiểu tương tác nào trên mạng xã hội của đối phương với người khác sẽ khiến bạn lập tức "nhíu mày"?',
      hint: 'Thả tim ảnh, trả lời story, hay nhắn tin khuya?'
    },
    {
      id: 'v19',
      category: 'vulnerable',
      depth: 'Rất khó nói',
      text: 'Bạn có từng cảm thấy bị đối phương phán xét hoặc không đứng về phía mình khi bạn cần sự bênh vực nhất không?',
      hint: 'Đôi khi thứ ta cần không phải đúng sai, mà là cảm giác có đồng minh.'
    },
    {
      id: 'v20',
      category: 'vulnerable',
      depth: 'Sâu sắc',
      text: 'Khi đối phương quá bận rộn và trả lời tin nhắn chậm, suy nghĩ tiêu cực nhất từng chạy qua đầu bạn là gì?',
      hint: 'Nói ra sẽ thấy hóa ra chỉ cần một tin nhắn báo trước là đủ yên tâm.'
    },
    {
      id: 'v21',
      category: 'vulnerable',
      depth: 'Sâu sắc',
      text: 'Có lần nào bạn tha thứ cho đối phương ngoài miệng, nhưng trong lòng vẫn còn giữ một chút đề phòng đến tận sau này?',
      hint: 'Điều gì có thể giúp bạn buông bỏ hoàn toàn nút thắt đó?'
    },
    {
      id: 'v22',
      category: 'vulnerable',
      depth: 'Rất khó nói',
      text: 'Bạn nghĩ tật xấu nào của chính mình khi tức giận là thứ làm tổn thương đối phương nhiều nhất?',
      hint: 'Tự nhìn lại chính mình luôn là bước khó nhất nhưng đáng quý nhất.'
    },
    {
      id: 'v23',
      category: 'vulnerable',
      depth: 'Sâu sắc',
      text: 'Đã có lúc nào bạn thấy tủi thân vì đối phương dễ dàng dịu dàng với người ngoài, nhưng lại hơi cộc cằn với bạn chưa?',
      hint: 'Người thân nhất đôi khi lại phải chịu phần mệt mỏi nhất.'
    },
    {
      id: 'v24',
      category: 'vulnerable',
      depth: 'Nhẹ nhàng',
      text: 'Khi ghen, biểu hiện rõ nhất của bạn là gì: im lặng lạnh lùng, nói giọng mỉa mai, hay hỏi thẳng ngay lập tức?',
      hint: 'Và bạn muốn đối phương dỗ bạn bằng cách nào lúc ấy?'
    },
    {
      id: 'v25',
      category: 'vulnerable',
      depth: 'Rất khó nói',
      text: 'Có chuyện gì trong quá khứ khiến bạn rất khó tin tưởng hoàn toàn vào một ai đó — kể cả người bạn đang yêu?',
      hint: 'Chia sẻ để đối phương hiểu vì sao đôi lúc bạn hay phòng vệ.'
    },
    {
      id: 'v26',
      category: 'vulnerable',
      depth: 'Sâu sắc',
      text: 'Bạn có từng cảm thấy chạnh lòng khi nhìn thấy cách một cặp đôi khác quan tâm nhau và thầm ước đối phương cũng làm thế?',
      hint: 'Cụ thể là hành động nhỏ nào?'
    },
    {
      id: 'v27',
      category: 'vulnerable',
      depth: 'Sâu sắc',
      text: 'Khi hai người có bất đồng quan điểm, điều gì khiến bạn cảm thấy đối phương đang thật sự tôn trọng mình?',
      hint: 'Giọng nói, ánh mắt hay cách họ dừng lại lắng nghe?'
    },
    {
      id: 'v28',
      category: 'vulnerable',
      depth: 'Rất khó nói',
      text: 'Có khi nào bạn cố tình nói lời làm đối phương ghen hoặc chạnh lòng chỉ để kiểm tra xem họ còn quan tâm mình không?',
      hint: 'Thú nhận thật nhé — rất nhiều người đang yêu từng làm vậy!'
    },
    {
      id: 'v29',
      category: 'vulnerable',
      depth: 'Sâu sắc',
      text: 'Nỗi sợ bị bỏ rơi trong bạn thường trỗi dậy rõ nhất vào thời điểm nào?',
      hint: 'Lúc đêm khuya, sau khi cãi nhau, hay khi đối phương thay đổi thói quen?'
    },
    {
      id: 'v30',
      category: 'vulnerable',
      depth: 'Nhẹ nhàng',
      text: 'Nếu đối phương đi chơi riêng với một người bạn khác giới thân thiết, điều gì sẽ giúp bạn hoàn toàn yên tâm thay vì ghen?',
      hint: 'Nói rõ nguyên tắc minh bạch mà cả hai đều thấy dễ chịu.'
    },
    {
      id: 'v31',
      category: 'vulnerable',
      depth: 'Rất khó nói',
      text: 'Bạn có từng giữ trong lòng một lỗi lầm cũ của đối phương và thỉnh thoảng vô tình nhắc lại mỗi khi hai người cãi nhau?',
      hint: 'Cùng nhau chọn cách khép lại chuyện cũ thật sự nhé.'
    },
    {
      id: 'v32',
      category: 'vulnerable',
      depth: 'Sâu sắc',
      text: 'Khoảnh khắc nào bạn từng thấy đối phương xa lạ nhất kể từ lúc hai người yêu nhau?',
      hint: 'Cảm giác đó kéo dài bao lâu và sau đó đã dịu lại thế nào?'
    },
    {
      id: 'v33',
      category: 'vulnerable',
      depth: 'Sâu sắc',
      text: 'Khi bạn chia sẻ một nỗi buồn không liên quan đến tình yêu, phản ứng nào của đối phương từng khiến bạn hụt hẫng?',
      hint: 'Ví dụ: vội đưa lời khuyên thay vì lắng nghe, hoặc xem nhẹ vấn đề...'
    },
    {
      id: 'v34',
      category: 'vulnerable',
      depth: 'Rất khó nói',
      text: 'Theo bạn, giữa "chiến tranh lạnh" và "cãi nhau to tiếng một lần cho xong", điều nào đang âm thầm giết chết tình cảm nhanh hơn?',
      hint: 'Hai bạn đang rơi vào kiểu nào nhiều hơn?'
    },
    {
      id: 'v35',
      category: 'vulnerable',
      depth: 'Sâu sắc',
      text: 'Bạn có từng cảm thấy đối phương chưa đủ công khai hoặc tự hào khi giới thiệu bạn với thế giới của họ không?',
      hint: 'Nói thật nhu cầu được công nhận của bạn.'
    },
    {
      id: 'v36',
      category: 'vulnerable',
      depth: 'Nhẹ nhàng',
      text: 'Lần gần nhất bạn giận đối phương vì một chuyện rất nhỏ nhưng lại không muốn xuống nước trước là chuyện gì?',
      hint: 'Giờ nghĩ lại có thấy buồn cười không?'
    },
    {
      id: 'v37',
      category: 'vulnerable',
      depth: 'Rất khó nói',
      text: 'Nếu phát hiện đối phương vẫn giữ kỷ vật hoặc ảnh cũ của người yêu trước, cảm xúc thật đầu tiên của bạn sẽ là gì?',
      hint: 'Bạn sẽ im lặng cho qua hay yêu cầu họ cất/xóa đi?'
    },
    {
      id: 'v38',
      category: 'vulnerable',
      depth: 'Sâu sắc',
      text: 'Có điều gì bạn từng hy sinh vì đối phương nhưng lại cảm thấy họ chưa từng nhận ra sự hy sinh đó?',
      hint: 'Đôi khi nói ra giúp đối phương trân trọng bạn nhiều hơn gấp bội.'
    },
    {
      id: 'v39',
      category: 'vulnerable',
      depth: 'Sâu sắc',
      text: 'Khi đối phương sai và xin lỗi, điều gì khiến bạn cảm nhận được lời xin lỗi đó là thật lòng chứ không phải cho xong chuyện?',
      hint: 'Ánh mắt, hành động thay đổi, hay cách họ nhắc lại lỗi sai?'
    },
    {
      id: 'v40',
      category: 'vulnerable',
      depth: 'Rất khó nói',
      text: 'Có vết xước nào giữa hai ta đến hôm nay vẫn còn âm ỉ mà bạn muốn hai người cùng nhau nói cho hết ngay trong đêm nay không?',
      hint: 'Nếu có, đây chính là lúc an toàn nhất để gỡ nó ra.'
    },

    // ========================================================================
    // 3. KỲ VỌNG & TƯƠNG LAI (future: f1 - f40)
    // ========================================================================
    {
      id: 'f1',
      category: 'future',
      depth: 'Sâu sắc',
      text: 'Nếu nghĩ thật nghiêm túc về tương lai 3–5 năm nữa, điều gì khiến bạn lo lắng nhất khi cả hai đi đường dài cùng nhau?',
      hint: 'Tài chính, gia đình, tính cách hay khoảng cách mục tiêu?'
    },
    {
      id: 'f2',
      category: 'future',
      depth: 'Rất khó nói',
      text: 'Nếu chỉ được đề nghị đối phương thay đổi duy nhất MỘT điều để hai người hạnh phúc hơn, bạn sẽ chọn điều gì?',
      hint: 'Và bạn cũng sẵn sàng thay đổi điều gì vì đối phương?'
    },
    {
      id: 'f3',
      category: 'future',
      depth: 'Sâu sắc',
      text: 'Trong chuyện tiền bạc, sự nghiệp hay trách nhiệm gia đình sau này, bạn đang mang một áp lực thầm lặng nào chưa kể hết?',
      hint: 'Đừng gánh một mình nữa.'
    },
    {
      id: 'f4',
      category: 'future',
      depth: 'Nhẹ nhàng',
      text: 'Một ngày cuối tuần bình thường trong tương lai khi hai ta về chung một nhà, trong tưởng tượng của bạn sẽ diễn ra thế nào?',
      hint: 'Càng chi tiết càng dễ thương.'
    },
    {
      id: 'f5',
      category: 'future',
      depth: 'Rất khó nói',
      text: 'Ranh giới cuối cùng nào mà nếu đối phương vượt qua, dù còn yêu rất nhiều, bạn vẫn sẽ buộc phải buông tay?',
      hint: 'Biết rõ giới hạn của nhau là cách giữ gìn tình yêu bền nhất.'
    },
    {
      id: 'f6',
      category: 'future',
      depth: 'Sâu sắc',
      text: 'Bạn cảm thấy hai ta đang hiểu nhau được bao nhiêu phần trăm? Phần còn thiếu nằm ở đâu?',
      hint: 'Đừng ngại chấm điểm thật lòng.'
    },
    {
      id: 'f7',
      category: 'future',
      depth: 'Nhẹ nhàng',
      text: 'Có chuyến đi, trải nghiệm hay cột mốc nào bạn nhất định muốn cùng đối phương làm trong năm tới không?',
      hint: 'Hãy cùng nhau chốt một lời hứa nhỏ.'
    },
    {
      id: 'f8',
      category: 'future',
      depth: 'Sâu sắc',
      text: 'Khi cả hai đã bước qua giai đoạn rung động ban đầu và mọi thứ trở nên quen thuộc, bạn muốn tụi mình giữ lửa bằng cách nào?',
      hint: 'Một thói quen nhỏ hằng tuần có thể thay đổi rất nhiều.'
    },
    {
      id: 'f9',
      category: 'future',
      depth: 'Rất khó nói',
      text: 'Bạn có cảm thấy đối phương đang thực sự tin tưởng và đồng hành với ước mơ, con đường bạn chọn không?',
      hint: 'Nói ra điều bạn cần nhất từ người đồng hành.'
    },
    {
      id: 'f10',
      category: 'future',
      depth: 'Sâu sắc',
      text: 'Nếu sau này hai người có một trận cãi vã rất lớn, bạn muốn cả hai đặt ra "quy tắc vàng" nào để không lạc mất nhau?',
      hint: 'Ví dụ: không đi ngủ khi còn giận, không nói lời chia tay lúc nóng tính...'
    },
    {
      id: 'f11',
      category: 'future',
      depth: 'Sâu sắc',
      text: 'Trong quan điểm về tiền bạc khi yêu và khi sống chung (chia sẻ, minh bạch, tiết kiệm), điều gì là quan trọng nhất với bạn?',
      hint: 'Nói chuyện tiền bạc sớm không hề thực dụng, mà là trưởng thành.'
    },
    {
      id: 'f12',
      category: 'future',
      depth: 'Rất khó nói',
      text: 'Bạn nghĩ điểm khác biệt lớn nhất trong tính cách hoặc lối sống của hai ta là gì — và nó sẽ là thử thách hay sự bù trừ?',
      hint: 'Thử phân tích thật khách quan nhé.'
    },
    {
      id: 'f13',
      category: 'future',
      depth: 'Sâu sắc',
      text: 'Nếu một trong hai người có cơ hội phát triển công việc ở một thành phố hoặc đất nước khác, bạn nghĩ tụi mình sẽ xử lý thế nào?',
      hint: 'Yêu xa, đi cùng nhau, hay bàn bạc lại ưu tiên?'
    },
    {
      id: 'f14',
      category: 'future',
      depth: 'Nhẹ nhàng',
      text: 'Nếu hai ta cùng nhau trang trí một căn nhà nhỏ, góc nào trong nhà là nơi bạn mong chờ nhất?',
      hint: 'Gian bếp, ban công uống rượu tối, hay góc đọc sách?'
    },
    {
      id: 'f15',
      category: 'future',
      depth: 'Sâu sắc',
      text: 'Bạn tưởng tượng vai trò của gia đình hai bên trong tương lai của tụi mình sẽ như thế nào để cả hai đều thấy thoải mái?',
      hint: 'Sự gần gũi và tính độc lập nên cân bằng ra sao?'
    },
    {
      id: 'f16',
      category: 'future',
      depth: 'Rất khó nói',
      text: 'Bạn đã sẵn sàng cho việc gắn bó lâu dài (hoặc hôn nhân) ở độ tuổi nào, và điều gì khiến bạn cảm thấy "đủ chín muồi"?',
      hint: 'Không có đáp án đúng sai, chỉ cần thành thật.'
    },
    {
      id: 'f17',
      category: 'future',
      depth: 'Sâu sắc',
      text: 'Khi nghĩ về chuyện có con (hoặc không có con) trong tương lai, quan điểm thật sự hiện tại của bạn là gì?',
      hint: 'Một chủ đề quan trọng mà các cặp đôi nên sớm hiểu nhau.'
    },
    {
      id: 'f18',
      category: 'future',
      depth: 'Nhẹ nhàng',
      text: 'Có thói quen nhỏ hằng ngày nào bạn muốn hai ta duy trì ngay cả khi đã ở bên nhau 10 năm nữa không?',
      hint: 'Hôn tạm biệt trước khi đi làm, ăn tối không điện thoại, hay đi dạo mỗi tối?'
    },
    {
      id: 'f19',
      category: 'future',
      depth: 'Sâu sắc',
      text: 'Trong giai đoạn sắp tới, bạn muốn đối phương ủng hộ bạn theo cách nào nhiều nhất để bạn bớt áp lực?',
      hint: 'Đừng ngại nói rõ điều bạn cần.'
    },
    {
      id: 'f20',
      category: 'future',
      depth: 'Rất khó nói',
      text: 'Nếu một ngày kinh tế hoặc sức khỏe của một trong hai gặp biến cố lớn, bạn lo lắng điều gì nhất ở phản ứng của hai ta?',
      hint: 'Sự đồng lòng trong lúc khó khăn là thước đo lớn nhất của tình yêu.'
    },
    {
      id: 'f21',
      category: 'future',
      depth: 'Sâu sắc',
      text: 'Bạn muốn cách phân chia việc nhà và chăm sóc tổ ấm khi sống chung của hai ta sẽ diễn ra như thế nào?',
      hint: 'Kể thử việc bạn thích làm và việc bạn cực kỳ ngại làm!'
    },
    {
      id: 'f22',
      category: 'future',
      depth: 'Nhẹ nhàng',
      text: 'Nếu có 1 tháng nghỉ phép hoàn toàn không lo công việc và tiền bạc, bạn muốn dẫn đối phương đi đâu và làm gì?',
      hint: 'Vẽ ra chuyến đi trong mơ của hai bạn.'
    },
    {
      id: 'f23',
      category: 'future',
      depth: 'Sâu sắc',
      text: 'Bạn định nghĩa thế nào là một mối quan hệ "trưởng thành" — và tụi mình đang làm tốt điểm nào, cần cố gắng điểm nào?',
      hint: 'Cùng nhau nhìn lại chặng đường đã qua.'
    },
    {
      id: 'f24',
      category: 'future',
      depth: 'Rất khó nói',
      text: 'Có nỗi sợ nào khiến bạn từng chần chừ khi nghĩ đến việc cam kết lâu dài với bất kỳ ai không?',
      hint: 'Sợ mất tự do, sợ đổ vỡ, hay sợ bản thân chưa đủ tốt?'
    },
    {
      id: 'f25',
      category: 'future',
      depth: 'Sâu sắc',
      text: 'Nếu 5 năm nữa hai ta ngồi mở lại cuộc trò chuyện đêm nay, bạn hy vọng hai người lúc đó đã đạt được điều gì cùng nhau?',
      hint: 'Một mục tiêu nhỏ và một mong ước lớn.'
    },
    {
      id: 'f26',
      category: 'future',
      depth: 'Nhẹ nhàng',
      text: 'Khi về già, bạn nghĩ hai ta sẽ là kiểu cặp đôi thế nào: vẫn hay trêu nhau, hay bình yên uống trà mỗi sáng?',
      hint: 'Tưởng tượng hình ảnh hai người lúc tóc bạc đi nào.'
    },
    {
      id: 'f27',
      category: 'future',
      depth: 'Sâu sắc',
      text: 'Bạn muốn tụi mình dành thời gian riêng cho bạn bè và sở thích cá nhân ở mức độ nào để vừa gắn bó vừa không ngột ngạt?',
      hint: 'Tôn trọng thế giới riêng của nhau là bí quyết đi đường dài.'
    },
    {
      id: 'f28',
      category: 'future',
      depth: 'Rất khó nói',
      text: 'Trong chuyện tình cảm, điều gì đối với bạn là "có thể thỏa hiệp", còn điều gì là "tuyệt đối không thể thỏa hiệp"?',
      hint: 'Nêu ít nhất 2 điều rõ ràng nhé.'
    },
    {
      id: 'f29',
      category: 'future',
      depth: 'Sâu sắc',
      text: 'Có kỹ năng hay thói quen mới nào bạn muốn hai đứa cùng nhau học và đồng hành trong năm nay không?',
      hint: 'Nấu ăn, tập thể thao, đọc sách, học ngoại ngữ hay chụp ảnh...'
    },
    {
      id: 'f30',
      category: 'future',
      depth: 'Nhẹ nhàng',
      text: 'Bạn thích một đám cưới đông vui rộn ràng hay một buổi lễ thật nhỏ, ấm cúng chỉ có những người thân thiết nhất?',
      hint: 'Kể thử khung cảnh bạn từng mơ ước.'
    },
    {
      id: 'f31',
      category: 'future',
      depth: 'Sâu sắc',
      text: 'Nếu một ngày cả hai quá bận rộn đến mức chỉ gặp nhau vào cuối ngày, bạn muốn tụi mình giữ kết nối bằng nghi thức nhỏ nào?',
      hint: 'Ví dụ: 15 phút kể chuyện trước khi ngủ không cầm điện thoại.'
    },
    {
      id: 'f32',
      category: 'future',
      depth: 'Rất khó nói',
      text: 'Bạn có cảm thấy tốc độ phát triển mối quan hệ hiện tại của hai ta là vừa vặn, quá nhanh hay hơi chậm?',
      hint: 'Nói thật nhịp độ khiến trái tim bạn thấy bình yên nhất.'
    },
    {
      id: 'f33',
      category: 'future',
      depth: 'Sâu sắc',
      text: 'Điều gì ở đối phương khiến bạn tin rằng người này có thể cùng mình đi qua những giai đoạn khó khăn nhất của cuộc đời?',
      hint: 'Hãy nói để đối phương biết bạn đặt niềm tin ở họ lớn thế nào.'
    },
    {
      id: 'f34',
      category: 'future',
      depth: 'Nhẹ nhàng',
      text: 'Bạn muốn tụi mình nuôi thú cưng trong tương lai không? Nếu có thì ai sẽ là người chịu trách nhiệm chăm nó nhiều hơn?',
      hint: 'Cẩn thận câu trả lời này sẽ bị lưu làm bằng chứng đấy!'
    },
    {
      id: 'f35',
      category: 'future',
      depth: 'Sâu sắc',
      text: 'Khi xảy ra mâu thuẫn giữa quan điểm sống của bạn và gia đình đối phương, bạn kỳ vọng đối phương sẽ xử lý thế nào?',
      hint: 'Thẳng thắn nói ra để tránh những khó xử sau này.'
    },
    {
      id: 'f36',
      category: 'future',
      depth: 'Sâu sắc',
      text: 'Bạn muốn tụi mình cải thiện điều gì nhất trong cách giao tiếp với nhau kể từ sau buổi tối hôm nay?',
      hint: 'Chọn một thay đổi nhỏ có thể áp dụng ngay ngày mai.'
    },
    {
      id: 'f37',
      category: 'future',
      depth: 'Rất khó nói',
      text: 'Nếu một ngày cảm xúc rung động tạm thời lắng xuống vì áp lực cuộc sống, bạn sẽ làm gì trước: nói thẳng với đối phương hay tự mình tìm cách?',
      hint: 'Tình yêu lâu dài luôn cần sự chủ động chọn lại nhau.'
    },
    {
      id: 'f38',
      category: 'future',
      depth: 'Nhẹ nhàng',
      text: 'Có thành phố hay vùng đất nào bạn từng mơ ước hai đứa sẽ chuyển đến sống thử một thời gian không?',
      hint: 'Biển, núi, hay một thành phố hoàn toàn xa lạ?'
    },
    {
      id: 'f39',
      category: 'future',
      depth: 'Sâu sắc',
      text: 'Bạn kỳ vọng người bạn đời tương lai của mình sẽ là người giống bạn hay khác bạn để cân bằng nhau?',
      hint: 'Đối phương hiện tại đang ở đâu trong bức tranh đó?'
    },
    {
      id: 'f40',
      category: 'future',
      depth: 'Sâu sắc',
      text: 'Hãy đặt ra một lời hứa nhỏ cho hai ta trong 30 ngày tới mà cả hai chắc chắn có thể thực hiện được.',
      hint: 'Chạm ly hoặc ngoéo tay để chốt lời hứa ngay nhé!'
    },

    // ========================================================================
    // 4. SÂU LẮNG & CHỮA LÀNH (healing: h1 - h40)
    // ========================================================================
    {
      id: 'h1',
      category: 'healing',
      depth: 'Nhẹ nhàng',
      text: 'Khoảnh khắc cụ thể nào khiến bạn nhận ra: "À, mình thực sự yêu người này nhiều hơn mình tưởng"?',
      hint: 'Đôi khi đó chỉ là một hành động rất đời thường.'
    },
    {
      id: 'h2',
      category: 'healing',
      depth: 'Sâu sắc',
      text: 'Khi bạn mệt mỏi nhất sau một ngày tệ hại, cách an ủi nào từ đối phương khiến bạn thấy dễ chịu nhất?',
      hint: 'Ôm im lặng, lắng nghe, cho lời khuyên, hay chỉ cần ngồi cạnh nhau?'
    },
    {
      id: 'h3',
      category: 'healing',
      depth: 'Nhẹ nhàng',
      text: 'Điều gì ở đối phương khiến bạn cảm thấy tự hào hoặc biết ơn nhất, nhưng lại hiếm khi nói thành lời?',
      hint: 'Hãy nhìn vào mắt đối phương khi trả lời câu này.'
    },
    {
      id: 'h4',
      category: 'healing',
      depth: 'Sâu sắc',
      text: 'Từ khi yêu đối phương, bạn thấy bản thân mình đã thay đổi và trở nên dịu dàng hơn ở điểm nào?',
      hint: 'Tình yêu đúng người luôn làm ta lớn lên một chút.'
    },
    {
      id: 'h5',
      category: 'healing',
      depth: 'Sâu sắc',
      text: 'Hành động nhỏ nào của đối phương luôn khiến trái tim bạn mềm nhũn ngay lập tức, dù đang giận đến mấy?',
      hint: 'Tiết lộ "điểm yếu" dễ thương của bạn đi nào.'
    },
    {
      id: 'h6',
      category: 'healing',
      depth: 'Nhẹ nhàng',
      text: 'Nếu chọn một kỷ niệm của hai ta để sống lại thêm một lần nữa ngay lúc này, bạn sẽ chọn ngày nào?',
      hint: 'Kể lại chi tiết bạn nhớ nhất trong ngày hôm đó.'
    },
    {
      id: 'h7',
      category: 'healing',
      depth: 'Sâu sắc',
      text: 'Ngôn ngữ yêu thương nào khiến bạn cảm thấy được yêu rõ rệt nhất: lời nói ngọt ngào, cái ôm chạm, sự quan tâm qua hành động, quà nhỏ hay thời gian bên nhau?',
      hint: 'Và bạn nghĩ đối phương thuộc kiểu nào?'
    },
    {
      id: 'h8',
      category: 'healing',
      depth: 'Sâu sắc',
      text: 'Nếu ngày mai cả hai tạm thời không thể gặp nhau một tháng, câu cuối cùng bạn muốn dặn dò đối phương là gì?',
      hint: 'Nói như thể khoảnh khắc này là thật.'
    },
    {
      id: 'h9',
      category: 'healing',
      depth: 'Nhẹ nhàng',
      text: 'Điều gì bạn thích nhất khi nhìn đối phương lúc họ không để ý (lúc ngủ, lúc tập trung làm việc, hay lúc cười)?',
      hint: 'Một chi tiết nhỏ cũng đủ làm đối phương tan chảy.'
    },
    {
      id: 'h10',
      category: 'healing',
      depth: 'Sâu sắc',
      text: 'Có điều gì bạn muốn nói lời "Cảm ơn" đối phương vì đã kiên nhẫn với bạn trong suốt thời gian qua không?',
      hint: 'Nói chậm rãi và chân thành nhất có thể.'
    },
    {
      id: 'h11',
      category: 'healing',
      depth: 'Nhẹ nhàng',
      text: 'Mùi hương, giọng nói hay âm thanh nào liên quan đến đối phương luôn mang lại cho bạn cảm giác bình yên ngay lập tức?',
      hint: 'Cảm giác "về nhà" đôi khi nằm ở những điều rất bé.'
    },
    {
      id: 'h12',
      category: 'healing',
      depth: 'Sâu sắc',
      text: 'Lần nào bạn cảm nhận rõ nhất rằng mình thật sự được đối phương thấu hiểu mà không cần phải giải thích nhiều?',
      hint: 'Kể lại khoảnh khắc đáng nhớ đó.'
    },
    {
      id: 'h13',
      category: 'healing',
      depth: 'Sâu sắc',
      text: 'Có phần tính cách nào của chính bạn mà trước đây bạn không thích, nhưng nhờ có đối phương yêu thương nên bạn dần chấp nhận nó?',
      hint: 'Tình yêu lành mạnh luôn giúp ta thương mình hơn.'
    },
    {
      id: 'h14',
      category: 'healing',
      depth: 'Nhẹ nhàng',
      text: 'Bữa ăn giản dị nhất hay buổi đi dạo bình thường nhất của hai ta mà bạn vẫn nhớ mãi là lần nào?',
      hint: 'Hạnh phúc thật sự thường không cần cầu kỳ.'
    },
    {
      id: 'h15',
      category: 'healing',
      depth: 'Sâu sắc',
      text: 'Khi đối phương trải qua giai đoạn chênh vênh hoặc tự nghi ngờ bản thân, bạn muốn nhắn nhủ họ điều gì nhất?',
      hint: 'Hãy nói ngay lúc này như một lời tiếp sức.'
    },
    {
      id: 'h16',
      category: 'healing',
      depth: 'Nhẹ nhàng',
      text: 'Trong những lúc hai người chỉ im lặng ở cạnh nhau không nói gì, cảm giác trong lòng bạn thường là gì?',
      hint: 'Sự im lặng dễ chịu là dấu hiệu của sự gắn kết sâu.'
    },
    {
      id: 'h17',
      category: 'healing',
      depth: 'Sâu sắc',
      text: 'Câu nói nào của đối phương từ trước đến nay vẫn còn ở lại trong tim bạn và tiếp thêm sức mạnh cho bạn những lúc yếu lòng?',
      hint: 'Có thể chính đối phương cũng không ngờ câu nói ấy quan trọng đến vậy.'
    },
    {
      id: 'h18',
      category: 'healing',
      depth: 'Sâu sắc',
      text: 'Điều gì khiến bạn cảm thấy an toàn nhất mỗi khi ở trong vòng tay của đối phương?',
      hint: 'Miêu tả cảm giác đó bằng lời của riêng bạn.'
    },
    {
      id: 'h19',
      category: 'healing',
      depth: 'Nhẹ nhàng',
      text: 'Nếu phải tặng đối phương một danh hiệu dễ thương nhất cho cách họ yêu bạn, bạn sẽ đặt tên là gì?',
      hint: 'Ví dụ: "Chuyên gia dỗ ngọt", "Chiếc gối biết đi"...'
    },
    {
      id: 'h20',
      category: 'healing',
      depth: 'Sâu sắc',
      text: 'Lần gần nhất bạn nhìn đối phương và thầm nghĩ "Mình thật may mắn khi có người này" là khi nào?',
      hint: 'Kể chi tiết khung cảnh lúc ấy nhé.'
    },
    {
      id: 'h21',
      category: 'healing',
      depth: 'Sâu sắc',
      text: 'Trong những lúc bạn khó tính hoặc tệ nhất, điều gì ở cách đối phương đối xử với bạn khiến bạn xúc động nhất?',
      hint: 'Ghi nhận sự bao dung của nhau.'
    },
    {
      id: 'h22',
      category: 'healing',
      depth: 'Nhẹ nhàng',
      text: 'Một chi tiết rất nhỏ về bạn mà bạn ngạc nhiên vì đối phương vẫn luôn nhớ là gì?',
      hint: 'Thói quen ăn uống, sở thích, hay nỗi sợ nhỏ nào đó?'
    },
    {
      id: 'h23',
      category: 'healing',
      depth: 'Sâu sắc',
      text: 'Bạn cảm thấy đối phương đã chữa lành cho bạn một nỗi sợ hay vết thương nào mà có thể chính họ cũng không biết?',
      hint: 'Hãy nói ra để đối phương biết sự hiện diện của họ ý nghĩa thế nào.'
    },
    {
      id: 'h24',
      category: 'healing',
      depth: 'Nhẹ nhàng',
      text: 'Khi bạn vui hoặc đạt được một thành quả nhỏ, vì sao đối phương luôn là một trong những người đầu tiên bạn muốn khoe?',
      hint: 'Phản ứng nào của họ khiến niềm vui của bạn nhân đôi?'
    },
    {
      id: 'h25',
      category: 'healing',
      depth: 'Sâu sắc',
      text: 'Nếu bạn có thể gửi một bức thư ngắn cho chính hai đứa của ngày mới quen, bạn sẽ viết gì?',
      hint: 'Đọc lên như thể đang nhắn nhủ quá khứ.'
    },
    {
      id: 'h26',
      category: 'healing',
      depth: 'Nhẹ nhàng',
      text: 'Bức ảnh chung nào của hai ta bạn thích nhất trong điện thoại, và vì sao bạn giữ nó mãi?',
      hint: 'Nếu tiện, hãy mở cho đối phương xem lại ngay bây giờ.'
    },
    {
      id: 'h27',
      category: 'healing',
      depth: 'Sâu sắc',
      text: 'Điều gì ở sự tử tế của đối phương với thế giới xung quanh khiến bạn càng thêm yêu và trân trọng họ?',
      hint: 'Cách họ đối xử với gia đình, người lạ, hay động vật...'
    },
    {
      id: 'h28',
      category: 'healing',
      depth: 'Sâu sắc',
      text: 'Nếu đêm nay bạn được quyền ôm đối phương và nói một điều mà bạn nghĩ họ đang cần nghe nhất, bạn sẽ nói gì?',
      hint: 'Hãy nói trực tiếp, gọi tên đối phương thật ấm áp.'
    },
    {
      id: 'h29',
      category: 'healing',
      depth: 'Nhẹ nhàng',
      text: 'Thói quen đáng yêu nào của đối phương khiến bạn luôn mỉm cười mỗi khi nghĩ tới dù hai người đang ở xa nhau?',
      hint: 'Kể thật tự nhiên nhé.'
    },
    {
      id: 'h30',
      category: 'healing',
      depth: 'Sâu sắc',
      text: 'Trong mắt bạn, sức mạnh lớn nhất của đối phương là gì — kể cả khi chính họ đang nghĩ mình yếu đuối?',
      hint: 'Đôi khi ta cần ánh mắt của người thương để thấy rõ giá trị của mình.'
    },
    {
      id: 'h31',
      category: 'healing',
      depth: 'Nhẹ nhàng',
      text: 'Có bài hát nào mỗi khi vang lên ở đâu đó là bạn lập tức nhớ ngay đến đối phương không?',
      hint: 'Hát thử một câu hoặc mở đoạn nhạc đó lên nhé!'
    },
    {
      id: 'h32',
      category: 'healing',
      depth: 'Sâu sắc',
      text: 'Bạn muốn được đối phương yêu theo cách nào nhiều hơn trong những ngày bạn cảm thấy chán nản với chính mình?',
      hint: 'Chia sẻ để đối phương biết cách ôm bạn đúng lúc.'
    },
    {
      id: 'h33',
      category: 'healing',
      depth: 'Nhẹ nhàng',
      text: 'Điều gì ở đối phương khiến bạn luôn cảm thấy như được trở lại làm một đứa trẻ vô tư khi ở bên họ?',
      hint: 'Ở cạnh đúng người, ta không cần phải gồng lên làm người lớn.'
    },
    {
      id: 'h34',
      category: 'healing',
      depth: 'Sâu sắc',
      text: 'Nếu có một ngày hai đứa gặp sóng gió lớn, kỷ niệm đẹp nào của hai ta sẽ là điểm tựa giúp bạn không buông tay?',
      hint: 'Hãy cùng nhau khắc ghi điểm tựa đó.'
    },
    {
      id: 'h35',
      category: 'healing',
      depth: 'Nhẹ nhàng',
      text: 'Món quà hay hành động bất ngờ nào từ đối phương — dù rất nhỏ — vẫn khiến bạn nhớ mãi đến hôm nay?',
      hint: 'Cảm giác của bạn khi nhận được nó là gì?'
    },
    {
      id: 'h36',
      category: 'healing',
      depth: 'Sâu sắc',
      text: 'Bạn học được bài học quý giá nhất nào về tình yêu kể từ ngày bước vào cuộc đời của đối phương?',
      hint: 'Sự kiên nhẫn, lắng nghe, hay cách cho đi?'
    },
    {
      id: 'h37',
      category: 'healing',
      depth: 'Nhẹ nhàng',
      text: 'Nếu mô tả tình yêu của hai ta bằng một khung cảnh thiên nhiên hoặc một mùa trong năm, bạn sẽ chọn gì?',
      hint: 'Giải thích vì sao hình ảnh đó lại giống hai bạn.'
    },
    {
      id: 'h38',
      category: 'healing',
      depth: 'Sâu sắc',
      text: 'Điều gì khiến bạn yêu đối phương ở hiện tại sâu sắc hơn cả những ngày đầu mới rung động?',
      hint: 'Tình yêu sau thời gian luôn có chiều sâu rất riêng.'
    },
    {
      id: 'h39',
      category: 'healing',
      depth: 'Sâu sắc',
      text: 'Có điều gì bạn từng làm sai trong quá khứ nhưng đối phương đã bao dung bỏ qua khiến bạn luôn trân trọng không?',
      hint: 'Lòng biết ơn là thứ giữ cho tình yêu luôn ấm.'
    },
    {
      id: 'h40',
      category: 'healing',
      depth: 'Nhẹ nhàng',
      text: 'Hãy nói 3 điều cụ thể bạn yêu ở đối phương ngay trong khoảnh khắc tối nay.',
      hint: 'Nhìn vào mắt nhau và nói thật chậm nhé.'
    },

    // ========================================================================
    // 5. TÁO BẠO & RUNG ĐỘNG (spark: s1 - s40)
    // ========================================================================
    {
      id: 's1',
      category: 'spark',
      depth: 'Rất khó nói',
      text: 'Khoảnh khắc gần gũi nào của hai ta khiến tim bạn đập mạnh nhất và vẫn nhớ rõ cho đến bây giờ?',
      hint: 'Không được ngại — không trả lời là uống nhé!'
    },
    {
      id: 's2',
      category: 'spark',
      depth: 'Sâu sắc',
      text: 'Điểm nào trên cơ thể hoặc thần thái của đối phương khiến bạn bị thu hút ngay từ cái nhìn đầu tiên và đến giờ vẫn mê?',
      hint: 'Hãy chỉ rõ hoặc chạm nhẹ vào nơi đó nếu dám.'
    },
    {
      id: 's3',
      category: 'spark',
      depth: 'Rất khó nói',
      text: 'Trong những lúc thân mật, có điều gì bạn rất thích hoặc muốn đối phương thử làm nhưng vẫn ngại chưa dám nói ra?',
      hint: 'Cởi mở sẽ làm hai người hòa hợp hơn rất nhiều.'
    },
    {
      id: 's4',
      category: 'spark',
      depth: 'Nhẹ nhàng',
      text: 'Kiểu hôn, cái ôm hoặc cử chỉ âu yếm nào của đối phương khiến bạn mất hết phòng bị ngay lập tức?',
      hint: 'Có thể minh họa luôn nếu cả hai đồng ý.'
    },
    {
      id: 's5',
      category: 'spark',
      depth: 'Rất khó nói',
      text: 'Nếu đêm nay chỉ có hai người và không ai bị phán xét, bạn muốn hai ta làm điều gì táo bạo nhất cùng nhau?',
      hint: 'Nói thật mong muốn trong đầu bạn ngay lúc này.'
    },
    {
      id: 's6',
      category: 'spark',
      depth: 'Sâu sắc',
      text: 'Lúc nào bạn thấy đối phương quyến rũ nhất — khi ăn mặc chỉn chu ra ngoài, hay một khoảnh khắc rất đời thường ở nhà?',
      hint: 'Kể cụ thể một lần khiến bạn không rời mắt được.'
    },
    {
      id: 's7',
      category: 'spark',
      depth: 'Rất khó nói',
      text: 'Giữa sự dịu dàng chậm rãi và sự cuồng nhiệt bất ngờ, điều nào khiến bạn rung động hơn khi ở riêng bên đối phương?',
      hint: 'Giải thích một chút cảm giác của bạn nhé.'
    },
    {
      id: 's8',
      category: 'spark',
      depth: 'Nhẹ nhàng',
      text: 'Bạn thích được đối phương gọi bằng biệt danh nào nhất khi hai người ở một mình?',
      hint: 'Thử gọi nhau bằng cái tên đó ngay bây giờ!'
    },
    {
      id: 's9',
      category: 'spark',
      depth: 'Sâu sắc',
      text: 'Có trang phục, mùi hương hay phong cách nào bạn cực kỳ muốn thấy đối phương diện riêng cho bạn ngắm không?',
      hint: 'Gợi ý nhỏ cho buổi hẹn tiếp theo.'
    },
    {
      id: 's10',
      category: 'spark',
      depth: 'Rất khó nói',
      text: 'Nụ hôn đáng nhớ nhất của hai ta là khi nào, và bạn chấm độ "gây nghiện" của đối phương mấy điểm trên 10?',
      hint: 'Trả lời thật lòng, không được nịnh hời hợt!'
    },
    {
      id: 's11',
      category: 'spark',
      depth: 'Sâu sắc',
      text: 'Cái chạm vô tình nào của đối phương ở nơi đông người từng khiến bạn đỏ mặt hoặc tim đập loạn nhịp?',
      hint: 'Đôi khi sự lén lút nhỏ lại tạo ra rung động lớn.'
    },
    {
      id: 's12',
      category: 'spark',
      depth: 'Rất khó nói',
      text: 'Vị trí nhạy cảm nhất trên cơ thể bạn mà chỉ cần đối phương chạm nhẹ hoặc hôn lên là bạn lập tức "tan chảy"?',
      hint: 'Trả lời thật hoặc uống rượu chịu phạt!'
    },
    {
      id: 's13',
      category: 'spark',
      depth: 'Sâu sắc',
      text: 'Bạn thích làm người chủ động dẫn dắt hay thích được đối phương bất ngờ kéo lại gần hơn?',
      hint: 'Bật mí gu của bạn để người kia biết đường chiều nhé.'
    },
    {
      id: 's14',
      category: 'spark',
      depth: 'Rất khó nói',
      text: 'Có lần nào bạn đang ở giữa đám đông hoặc đang làm việc nhưng lại bất chợt nghĩ đến những khoảnh khắc riêng tư của hai đứa không?',
      hint: 'Thú nhận thật xem mức độ "tương tư" của bạn tới đâu!'
    },
    {
      id: 's15',
      category: 'spark',
      depth: 'Nhẹ nhàng',
      text: 'Ánh mắt nào của đối phương khiến bạn biết ngay rằng họ đang muốn ôm hoặc hôn bạn?',
      hint: 'Thử diễn tả hoặc nhìn lại đúng ánh mắt đó xem nào.'
    },
    {
      id: 's16',
      category: 'spark',
      depth: 'Rất khó nói',
      text: 'Không gian hay bối cảnh lãng mạn nào (mưa đêm, ánh nến, khách sạn biển, ghế sau xe...) khiến bạn thấy cuốn hút nhất khi chỉ có hai người?',
      hint: 'Chọn một khung cảnh khiến bạn rung động nhất.'
    },
    {
      id: 's17',
      category: 'spark',
      depth: 'Sâu sắc',
      text: 'Khi đối phương thì thầm vào tai bạn, câu nói nào sẽ khiến bạn thấy quyến rũ và rung động nhất?',
      hint: 'Có thể thì thầm mẫu lại cho đối phương nghe!'
    },
    {
      id: 's18',
      category: 'spark',
      depth: 'Rất khó nói',
      text: 'Bạn có từng mơ thấy một giấc mơ khá táo bạo về đối phương và sáng dậy hơi ngượng không dám kể không?',
      hint: 'Đêm nay có chút men rượu rồi — kể đi thôi!'
    },
    {
      id: 's19',
      category: 'spark',
      depth: 'Nhẹ nhàng',
      text: 'Bạn thích cảm giác được ôm từ phía sau bất ngờ hay thích được đối phương nhìn thẳng vào mắt rồi kéo sát lại?',
      hint: 'Chọn một kiểu và giải thích vì sao nhé.'
    },
    {
      id: 's20',
      category: 'spark',
      depth: 'Rất khó nói',
      text: 'Điều gì ở giọng nói hoặc hơi thở của đối phương lúc ở rất gần luôn khiến bạn mất tập trung hoàn toàn?',
      hint: 'Thành thật thừa nhận sức hút của người ngồi đối diện.'
    },
    {
      id: 's21',
      category: 'spark',
      depth: 'Sâu sắc',
      text: 'Có khoảnh khắc nào bạn đang giận đối phương nhưng chỉ vì một cử chỉ thân mật của họ mà bạn không thể giận tiếp nổi?',
      hint: 'Kể lại lần bạn "đầu hàng" nhanh nhất đó.'
    },
    {
      id: 's22',
      category: 'spark',
      depth: 'Rất khó nói',
      text: 'Trong sự thân mật của hai người, điều gì khiến bạn cảm thấy gắn kết và thăng hoa hơn cả: cảm xúc, không khí hay sự bất ngờ?',
      hint: 'Chia sẻ điều làm bạn cảm thấy thật sự hòa quyện.'
    },
    {
      id: 's23',
      category: 'spark',
      depth: 'Nhẹ nhàng',
      text: 'Nếu chấm điểm độ "tình tứ" khi hai người hôn nhau, bạn thích một nụ hôn chậm rãi kéo dài hay nhiều nụ hôn nhỏ tinh nghịch?',
      hint: 'Đừng ngại miêu tả gu hôn của riêng bạn.'
    },
    {
      id: 's24',
      category: 'spark',
      depth: 'Rất khó nói',
      text: 'Có buổi hẹn hò táo bạo hay một đêm đổi gió nào bạn muốn tự tay lên kịch bản riêng cho hai đứa không?',
      hint: 'Bật mí một chút kịch bản trong đầu bạn đi.'
    },
    {
      id: 's25',
      category: 'spark',
      depth: 'Sâu sắc',
      text: 'Hành động chăm sóc cơ thể nào (gội đầu, massage, thoa kem, lau tóc...) bạn thấy vừa dịu dàng vừa cực kỳ quyến rũ khi đối phương làm cho mình?',
      hint: 'Gợi ý khéo cho đêm nay hoặc cuối tuần này!'
    },
    {
      id: 's26',
      category: 'spark',
      depth: 'Rất khó nói',
      text: 'Nếu đối phương hỏi bạn thích họ chủ động "hư" hơn một chút ở điểm nào, câu trả lời thật lòng của bạn là gì?',
      hint: 'Nói thật nhé — không trả lời là nâng ly!'
    },
    {
      id: 's27',
      category: 'spark',
      depth: 'Nhẹ nhàng',
      text: 'Lần đầu tiên bạn muốn nắm tay hoặc hôn đối phương là ở đâu, và lúc đó trong đầu bạn đang nghĩ gì?',
      hint: 'Hồi tưởng lại cảm giác tim đập thình thịch thuở ban đầu.'
    },
    {
      id: 's28',
      category: 'spark',
      depth: 'Sâu sắc',
      text: 'Bạn có thích những tin nhắn tán tỉnh, trêu ghẹo nhẹ nhàng giữa ngày làm việc để tối về cả hai càng nhớ nhau hơn không?',
      hint: 'Ví dụ một câu tin nhắn sẽ khiến bạn lập tức muốn về gặp đối phương.'
    },
    {
      id: 's29',
      category: 'spark',
      depth: 'Rất khó nói',
      text: 'Có điều gì bạn từng nghĩ là mình rất ngại, nhưng khi ở cạnh đối phương bạn lại thấy hoàn toàn thoải mái để thử?',
      hint: 'Sự tin tưởng luôn là chất xúc tác tuyệt vời nhất.'
    },
    {
      id: 's30',
      category: 'spark',
      depth: 'Nhẹ nhàng',
      text: 'Bạn thích ngủ ôm sát nhau cả đêm hay thích nắm tay, gác chân nhẹ để vẫn cảm nhận hơi ấm của đối phương?',
      hint: 'Tư thế ngủ chung yêu thích nhất của bạn là gì?'
    },
    {
      id: 's31',
      category: 'spark',
      depth: 'Rất khó nói',
      text: 'Nếu đêm nay hai ta chỉ được dùng ánh mắt và cử chỉ chạm nhẹ trong 1 phút mà không nói lời nào, bạn muốn truyền tải điều gì đến đối phương?',
      hint: 'Có thể thử thực hiện ngay sau khi trả lời!'
    },
    {
      id: 's32',
      category: 'spark',
      depth: 'Sâu sắc',
      text: 'Khoảnh khắc sau khi gần gũi, hành động nhỏ nào của đối phương khiến bạn cảm thấy được yêu thương và trân trọng nhất?',
      hint: 'Một cái ôm, vuốt tóc, hay lời thì thầm nhẹ nhàng?'
    },
    {
      id: 's33',
      category: 'spark',
      depth: 'Rất khó nói',
      text: 'Bạn thấy đối phương lúc hơi ngà ngà say có điểm nào đáng yêu hoặc cuốn hút hơn hẳn bình thường?',
      hint: 'Kể thật không được giấu nhé!'
    },
    {
      id: 's34',
      category: 'spark',
      depth: 'Nhẹ nhàng',
      text: 'Nếu hai ta cùng chọn một bản nhạc nền cho một buổi tối lãng mạn chỉ có ánh nến và rượu vang, bạn sẽ chọn giai điệu thế nào?',
      hint: 'Jazz êm dịu, R&B chậm rãi, hay acoustic Việt?'
    },
    {
      id: 's35',
      category: 'spark',
      depth: 'Sâu sắc',
      text: 'Có cử chỉ nhỏ nào của bạn mà bạn cố ý làm mỗi khi muốn "bật đèn xanh" cho đối phương tiến lại gần không?',
      hint: 'Tiết lộ tín hiệu bí mật để đối phương không bao giờ bỏ lỡ!'
    },
    {
      id: 's36',
      category: 'spark',
      depth: 'Rất khó nói',
      text: 'Bạn từng bất ngờ rung động lại như ngày đầu vì một khoảnh khắc rất ngẫu nhiên nào của đối phương trong thời gian gần đây?',
      hint: 'Kể rõ chi tiết làm tim bạn lỡ nhịp.'
    },
    {
      id: 's37',
      category: 'spark',
      depth: 'Sâu sắc',
      text: 'Khi ở riêng cùng nhau, bạn thích ánh đèn mờ ấm áp hay ánh sáng tự nhiên ban ngày nhìn rõ gương mặt đối phương hơn?',
      hint: 'Giải thích cảm giác của bạn trong không gian đó.'
    },
    {
      id: 's38',
      category: 'spark',
      depth: 'Rất khó nói',
      text: 'Nếu được yêu cầu đối phương làm ngay MỘT cử chỉ thân mật trong vòng 10 giây sau khi kết thúc câu này, bạn sẽ chọn gì?',
      hint: 'Nói ra điều bạn muốn nhất ngay lúc này!'
    },
    {
      id: 's39',
      category: 'spark',
      depth: 'Nhẹ nhàng',
      text: 'Điểm nào trên gương mặt đối phương (đôi mắt, khóe môi, sống mũi, nốt ruồi...) khiến bạn muốn ngắm mãi không chán?',
      hint: 'Nhìn thẳng vào điểm đó khi trả lời nhé.'
    },
    {
      id: 's40',
      category: 'spark',
      depth: 'Rất khó nói',
      text: 'Sau buổi tối trải lòng và vài ly rượu này, bạn muốn đêm nay của hai ta sẽ kết thúc bằng khoảnh khắc như thế nào?',
      hint: 'Một cái ôm thật sâu, một nụ hôn dài, hay một lời hứa?'
    }
  ],

  // Tất cả hình phạt đều tính bằng ly rượu (Random 1–3 ly), không có hình phạt hành động
  drinkFates: [
    // --- 1 LY ---
    {
      cups: 1,
      badge: '🍷',
      title: 'Uống 1 ly rượu',
      desc: 'Nhấp cạn 1 ly để lấy thêm chút can đảm cho những điều còn ngập ngừng.'
    },
    {
      cups: 1,
      badge: '🍷',
      title: 'Phạt nhẹ 1 ly',
      desc: 'Một ly êm dịu cho sự giữ bí mật lần này — nhấp hết nhé!'
    },
    {
      cups: 1,
      badge: '🥂',
      title: 'Uống 1 ly đầy',
      desc: 'Rót vừa đủ 1 ly, nâng lên rồi uống trọn vẹn không để lại giọt nào.'
    },
    {
      cups: 1,
      badge: '🍷',
      title: 'Đổi bí mật lấy 1 ly',
      desc: 'Chưa sẵn sàng kể? Vậy để 1 ly rượu thay lời muốn nói đêm nay.'
    },
    // --- 2 LY ---
    {
      cups: 2,
      badge: '🍷🍷',
      title: 'Uống 2 ly rượu',
      desc: 'Hai ly cho sự ngập ngừng — cạn liên tiếp 2 ly để giữ bí mật này!'
    },
    {
      cups: 2,
      badge: '🍷🍷',
      title: 'Phạt 2 ly liên tiếp',
      desc: 'Một ly cho câu hỏi khó nói, một ly vì không dám mở lòng.'
    },
    {
      cups: 2,
      badge: '🥂🥂',
      title: 'Cạn sạch 2 ly',
      desc: 'Hai ly rượu thay cho câu trả lời — uống chậm rãi nhưng phải hết cả hai nhé!'
    },
    {
      cups: 2,
      badge: '🍷🍷',
      title: 'Uống 2 ly đầy',
      desc: 'Đã chọn giấu kín trong lòng thì chấp nhận nhận ngay 2 ly rượu!'
    },
    // --- 3 LY ---
    {
      cups: 3,
      badge: '🍷🍷🍷',
      title: 'Uống 3 ly rượu',
      desc: 'Ba ly đầy! Đêm nay say một chút cũng được, miễn là ở bên cạnh nhau.'
    },
    {
      cups: 3,
      badge: '🍷🍷🍷',
      title: 'Phạt nặng 3 ly',
      desc: 'Bí mật này đắt giá thật đấy — cạn ngay 3 ly để giữ kín nhé!'
    },
    {
      cups: 3,
      badge: '🥂🥂🥂',
      title: 'Cạn trọn 3 ly rượu',
      desc: 'Không trả lời thì chơi lớn luôn: 3 ly liên tiếp không mặc cả!'
    }
  ]
};
