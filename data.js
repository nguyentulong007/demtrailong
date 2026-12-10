// ==========================================================================
// Dữ liệu bộ bài "Đêm Trải Lòng" — 500 Câu hỏi tâm sự khó nói & Phạt ly rượu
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
    {
      id: 'u41',
      category: 'unspoken',
      depth: 'Rất khó nói',
      text: 'Có điều gì ở bản thân bạn từng thay đổi chỉ để chiều lòng đối phương, nhưng sâu trong lòng bạn vẫn hơi tiếc phiên bản cũ của mình?',
      hint: 'Đừng ngại nói ra phần bản sắc bạn muốn giữ lại.'
    },
    {
      id: 'u42',
      category: 'unspoken',
      depth: 'Sâu sắc',
      text: 'Bạn có bao giờ đọc lại tin nhắn cũ của hai đứa lúc mới yêu rồi tự hỏi vì sao bây giờ hai người ít nói những câu như vậy nữa không?',
      hint: 'Tin nhắn nào khiến bạn nhớ nhất?'
    },
    {
      id: 'u43',
      category: 'unspoken',
      depth: 'Rất khó nói',
      text: 'Có lần nào bạn tỏ ra vui vẻ chúc mừng thành công của đối phương, nhưng trong lòng lại có một chút chạnh lòng vì sợ mình bị bỏ lại phía sau?',
      hint: 'Nỗi sợ không theo kịp người mình yêu rất thật và rất đáng được chia sẻ.'
    },
    {
      id: 'u44',
      category: 'unspoken',
      depth: 'Nhẹ nhàng',
      text: 'Có chuyện nhỏ nào của đối phương mà bạn đã phát hiện ra từ lâu nhưng cứ giả vờ như không biết để họ khỏi ngại?',
      hint: 'Hôm nay khui nhẹ một bí mật đáng yêu đi nào!'
    },
    {
      id: 'u45',
      category: 'unspoken',
      depth: 'Sâu sắc',
      text: 'Trong những lúc mệt mỏi vì cuộc sống bên ngoài, bạn có từng vô tình trút năng lượng tiêu cực lên đối phương rồi sau đó rất hối hận?',
      hint: 'Kể lại một lần bạn nhớ rõ nhất.'
    },
    {
      id: 'u46',
      category: 'unspoken',
      depth: 'Rất khó nói',
      text: 'Có một câu hỏi nào bạn luôn muốn hỏi đối phương từ rất lâu, nhưng cứ sợ nghe câu trả lời thật nên chưa bao giờ dám mở miệng?',
      hint: 'Đêm nay có dám hỏi thẳng luôn không?'
    },
    {
      id: 'u47',
      category: 'unspoken',
      depth: 'Sâu sắc',
      text: 'Bạn có từng cảm thấy mình phải đoán ý đối phương quá nhiều thay vì được họ nói thẳng điều họ muốn không?',
      hint: 'Hãy chia sẻ ví dụ khiến bạn thấy khó đoán nhất.'
    },
    {
      id: 'u48',
      category: 'unspoken',
      depth: 'Nhẹ nhàng',
      text: 'Lúc hai người mới bắt đầu tìm hiểu, điều gì ở đối phương từng khiến bạn suýt chút nữa đã "chạy mất dép"?',
      hint: 'Kể thật nhé — giờ qua rồi nên cười xòa được mà!'
    },
    {
      id: 'u49',
      category: 'unspoken',
      depth: 'Rất khó nói',
      text: 'Có khi nào bạn cảm thấy tình yêu của mình đang bị công việc và áp lực cơm áo gạo tiền làm cho khô khan đi không?',
      hint: 'Điều gì đang hút cạn năng lượng yêu thương của bạn nhiều nhất?'
    },
    {
      id: 'u50',
      category: 'unspoken',
      depth: 'Sâu sắc',
      text: 'Có một nỗi sợ rất trẻ con nào của bạn mà bạn chưa từng kể với đối phương vì sợ bị chê là yếu đuối hoặc ngốc nghếch?',
      hint: 'Ở cạnh người thương thì không có nỗi sợ nào là ngốc nghếch cả.'
    },
    {
      id: 'u51',
      category: 'unspoken',
      depth: 'Sâu sắc',
      text: 'Khi ở bên gia đình hoặc bạn bè của bạn, có lúc nào bạn thấy áp lực vì muốn đối phương phải ghi điểm hoàn hảo không?',
      hint: 'Kể lại tình huống khiến bạn căng thẳng nhất.'
    },
    {
      id: 'u52',
      category: 'unspoken',
      depth: 'Rất khó nói',
      text: 'Bạn có từng giả vờ ngủ sớm hoặc bận việc chỉ để có một buổi tối hoàn toàn ở một mình không cần nói chuyện với ai — kể cả đối phương?',
      hint: 'Nhu cầu ở một mình là hoàn toàn bình thường, cứ thú nhận nhé!'
    },
    {
      id: 'u53',
      category: 'unspoken',
      depth: 'Nhẹ nhàng',
      text: 'Trong tủ đồ hoặc phong cách của đối phương, có món đồ nào bạn thật sự không thấy hợp nhưng chưa bao giờ nỡ chê?',
      hint: 'Góp ý nhẹ nhàng để cả hai cùng cười nhé.'
    },
    {
      id: 'u54',
      category: 'unspoken',
      depth: 'Sâu sắc',
      text: 'Bạn có từng cảm thấy bản thân mình yêu đối phương rất nhiều nhưng lại không giỏi thể hiện ra ngoài bằng lời nói hay hành động?',
      hint: 'Cách âm thầm nhất bạn thường dùng để yêu họ là gì?'
    },
    {
      id: 'u55',
      category: 'unspoken',
      depth: 'Rất khó nói',
      text: 'Có điều gì bạn từng ước đối phương đừng kể với bạn bè của họ về chuyện riêng của hai đứa không?',
      hint: 'Nói rõ ranh giới riêng tư mà bạn muốn hai người giữ kín.'
    },
    {
      id: 'u56',
      category: 'unspoken',
      depth: 'Sâu sắc',
      text: 'Lần gần nhất bạn cảm thấy mình hơi ích kỷ trong mối quan hệ này là khi nào?',
      hint: 'Thừa nhận sự ích kỷ nhỏ giúp hai người công bằng với nhau hơn.'
    },
    {
      id: 'u57',
      category: 'unspoken',
      depth: 'Nhẹ nhàng',
      text: 'Có tài khoản mạng xã hội, sở thích "hơi dị" hoặc thói quen lúc ở một mình nào bạn vẫn giấu đối phương không?',
      hint: 'Tiết lộ một góc bí mật nhỏ của bạn đi!'
    },
    {
      id: 'u58',
      category: 'unspoken',
      depth: 'Rất khó nói',
      text: 'Bạn có từng thấy hụt hẫng vì đối phương không còn khen ngoại hình hay những nỗ lực nhỏ của bạn nhiều như trước nữa?',
      hint: 'Một lời khen đúng lúc quan trọng với bạn cỡ nào?'
    },
    {
      id: 'u59',
      category: 'unspoken',
      depth: 'Sâu sắc',
      text: 'Có lúc nào bạn cảm thấy giữa hai người có một chủ đề "vùng cấm" mà cả hai đều ngầm tránh nhắc tới không?',
      hint: 'Chủ đề đó là gì, và vì sao hai bạn lại ngại chạm vào nó?'
    },
    {
      id: 'u60',
      category: 'unspoken',
      depth: 'Sâu sắc',
      text: 'Nếu đối phương đọc được toàn bộ suy nghĩ trong đầu bạn suốt 24 giờ qua, điều khiến bạn ngại nhất sẽ là suy nghĩ nào?',
      hint: 'Không được nói "không có gì" đâu nhé!'
    },
    {
      id: 'u61',
      category: 'unspoken',
      depth: 'Rất khó nói',
      text: 'Bạn có từng cảm thấy mình đang phải đóng vai "người lớn hơn" và gánh cảm xúc cho cả hai trong mối quan hệ này không?',
      hint: 'Chia sẻ thật lòng để người kia biết lúc nào cần đổi vai che chở cho bạn.'
    },
    {
      id: 'u62',
      category: 'unspoken',
      depth: 'Nhẹ nhàng',
      text: 'Có món ăn đối phương nấu hoặc quán ăn họ cực thích nhưng bạn chỉ ăn vì chiều lòng họ không?',
      hint: 'Thú nhận ngay kẻo lần sau lại bị dẫn đi ăn tiếp!'
    },
    {
      id: 'u63',
      category: 'unspoken',
      depth: 'Sâu sắc',
      text: 'Điều gì về tuổi thơ của bạn đã tạo nên một thói quen trong tình yêu hôm nay mà đối phương chưa từng biết?',
      hint: 'Hiểu gốc rễ sẽ giúp hai người bớt hiểu lầm nhau rất nhiều.'
    },
    {
      id: 'u64',
      category: 'unspoken',
      depth: 'Rất khó nói',
      text: 'Có khi nào bạn từng hối hận vì đã không nói ra cảm xúc thật của mình sớm hơn, để rồi chuyện nhỏ hóa thành chuyện lớn?',
      hint: 'Lần đó là chuyện gì?'
    },
    {
      id: 'u65',
      category: 'unspoken',
      depth: 'Sâu sắc',
      text: 'Bạn có từng thấy mình quá phụ thuộc cảm xúc vào tâm trạng của đối phương — họ vui bạn mới vui, họ buồn bạn lập tức bất an?',
      hint: 'Cảm giác đó xảy ra thường xuyên không?'
    },
    {
      id: 'u66',
      category: 'unspoken',
      depth: 'Nhẹ nhàng',
      text: 'Có bao giờ bạn cố tình đi chậm lại, tìm cớ nhờ vả hay giả vờ quên đồ chỉ để được ở cạnh đối phương lâu hơn một chút?',
      hint: 'Kể lại một "mưu kế" dễ thương của bạn!'
    },
    {
      id: 'u67',
      category: 'unspoken',
      depth: 'Rất khó nói',
      text: 'Có quyết định nào trong quá khứ bạn từng làm trái ý đối phương hoặc tự ý quyết mà đến giờ vẫn thấy hơi áy náy?',
      hint: 'Nếu chưa từng giải thích rõ lý do, hãy nói đêm nay.'
    },
    {
      id: 'u68',
      category: 'unspoken',
      depth: 'Sâu sắc',
      text: 'Bạn có từng sợ rằng một ngày nào đó hai người sẽ hết chuyện để nói với nhau khi ngồi đối diện như thế này không?',
      hint: 'Điều gì làm bạn thấy hai ta vẫn luôn kết nối?'
    },
    {
      id: 'u69',
      category: 'unspoken',
      depth: 'Sâu sắc',
      text: 'Trong những lần hai đứa đi chơi, có khoảnh khắc nào bạn thật sự chỉ muốn về nhà nghỉ ngơi nhưng sợ đối phương mất hứng nên vẫn cố đi?',
      hint: 'Nói thật để sau này cả hai biết cách tôn trọng năng lượng của nhau.'
    },
    {
      id: 'u70',
      category: 'unspoken',
      depth: 'Rất khó nói',
      text: 'Bạn có từng lén xem lại tin nhắn hoặc trang cá nhân của một người cũ không phải vì còn yêu, mà chỉ vì tò mò xem họ sống ra sao?',
      hint: 'Trả lời trung thực 100% — hoặc nâng ly nhé!'
    },
    {
      id: 'u71',
      category: 'unspoken',
      depth: 'Nhẹ nhàng',
      text: 'Câu khen nào từ đối phương mà bạn thật ra nghe bao nhiêu lần vẫn cực kỳ thích nhưng ngoài mặt cứ giả bộ ngại hoặc gạt đi?',
      hint: 'Bật mí để đối phương biết mà khen nhiều hơn!'
    },
    {
      id: 'u72',
      category: 'unspoken',
      depth: 'Sâu sắc',
      text: 'Có nỗi buồn nào của bạn trong năm qua mà đến giờ đối phương vẫn chỉ biết khoảng một nửa câu chuyện?',
      hint: 'Nếu thấy sẵn sàng, hãy kể nốt phần còn lại.'
    },
    {
      id: 'u73',
      category: 'unspoken',
      depth: 'Rất khó nói',
      text: 'Bạn có từng cảm thấy lời khuyên của đối phương đôi khi hơi áp đặt dù bạn biết họ chỉ muốn tốt cho mình?',
      hint: 'Bạn muốn họ góp ý theo cách nhẹ nhàng hơn thế nào?'
    },
    {
      id: 'u74',
      category: 'unspoken',
      depth: 'Sâu sắc',
      text: 'Điều gì ở cách tiêu tiền hoặc quản lý thời gian của đối phương từng khiến bạn hơi lo nhưng ngại nói vì sợ mất lòng?',
      hint: 'Nói thẳng bằng sự chân thành và xây dựng.'
    },
    {
      id: 'u75',
      category: 'unspoken',
      depth: 'Nhẹ nhàng',
      text: 'Có lúc nào bạn nhìn ảnh đối phương trên điện thoại rồi tự cười một mình giữa nơi đông người chưa?',
      hint: 'Tấm ảnh nào khiến bạn hay mở ra xem nhất?'
    },
    {
      id: 'u76',
      category: 'unspoken',
      depth: 'Rất khó nói',
      text: 'Nếu thành thật tuyệt đối, có điều gì ở bản thân bạn hiện tại mà bạn nghĩ chính mình cũng chưa đủ tốt cho đối phương?',
      hint: 'Đừng tự trách — hãy nghe xem đối phương nghĩ sao về điều đó.'
    },
    {
      id: 'u77',
      category: 'unspoken',
      depth: 'Sâu sắc',
      text: 'Bạn có từng cảm thấy bị hiểu lầm về ý tốt của mình trong một chuyện của hai đứa, nhưng bạn chọn im lặng không thanh minh?',
      hint: 'Đêm nay giải oan cho chính mình một lần nhé.'
    },
    {
      id: 'u78',
      category: 'unspoken',
      depth: 'Sâu sắc',
      text: 'Có một giấc mơ cá nhân nào bạn tạm gác lại kể từ khi yêu đối phương, dù họ chưa bao giờ yêu cầu bạn phải từ bỏ?',
      hint: 'Hãy nói ra để đối phương cổ vũ bạn làm lại nó.'
    },
    {
      id: 'u79',
      category: 'unspoken',
      depth: 'Rất khó nói',
      text: 'Bạn có từng cảm thấy ghen tị một chút với khoảng thời gian vui vẻ của đối phương khi không có mặt bạn không?',
      hint: 'Một chút cảm giác muốn được có mặt trong mọi niềm vui của họ.'
    },
    {
      id: 'u80',
      category: 'unspoken',
      depth: 'Nhẹ nhàng',
      text: 'Có câu nói cửa miệng hay thói quen nhắn tin nào của đối phương khiến bạn từng hiểu nhầm rằng họ đang giận?',
      hint: 'Ví dụ: nhắn "ừ", "ok", hay dấu chấm cuối câu!'
    },
    {
      id: 'u81',
      category: 'unspoken',
      depth: 'Sâu sắc',
      text: 'Khi bạn cần được giúp đỡ, vì sao đôi khi bạn vẫn chọn tự xoay xở một mình thay vì mở lời nhờ đối phương?',
      hint: 'Sợ làm phiền, ngại yếu đuối, hay thói quen tự lập từ nhỏ?'
    },
    {
      id: 'u82',
      category: 'unspoken',
      depth: 'Rất khó nói',
      text: 'Có điều gì bạn từng hứa với chính bản thân mình trước khi yêu đối phương, nhưng cuối cùng lại phá lệ hoàn toàn vì họ?',
      hint: 'Phá lệ vì yêu đôi khi lại là điều ngọt ngào nhất.'
    },
    {
      id: 'u83',
      category: 'unspoken',
      depth: 'Sâu sắc',
      text: 'Bạn có từng lo rằng gia đình bạn sẽ đánh giá hoặc chưa hiểu hết con người thật tốt đẹp của đối phương không?',
      hint: 'Chia sẻ cảm giác của bạn khi đứng giữa hai bên.'
    },
    {
      id: 'u84',
      category: 'unspoken',
      depth: 'Nhẹ nhàng',
      text: 'Lần đầu tiên bạn nhận ra mình đã "lỡ thích" đối phương thật rồi là sau một chi tiết nhỏ nào?',
      hint: 'Có phải bạn từng cố chối với chính mình lúc đó không?'
    },
    {
      id: 'u85',
      category: 'unspoken',
      depth: 'Rất khó nói',
      text: 'Có khi nào bạn cảm thấy hai ta đang yêu nhau rất bình yên, nhưng sâu thẳm bạn lại hơi thiếu một chút bất ngờ và lãng mạn?',
      hint: 'Một bất ngờ nhỏ thế nào sẽ làm bạn vui cả tuần?'
    },
    {
      id: 'u86',
      category: 'unspoken',
      depth: 'Sâu sắc',
      text: 'Điều gì ở cách đối phương đối xử với chính bản thân họ (thức khuya, bỏ bữa, tự áp lực...) khiến bạn xót mà nói mãi họ không nghe?',
      hint: 'Nhắc lại bằng sự lo lắng thật lòng đêm nay.'
    },
    {
      id: 'u87',
      category: 'unspoken',
      depth: 'Sâu sắc',
      text: 'Bạn có từng giả vờ mình đã quên một ngày kỷ niệm hoặc chuyện cũ, nhưng thật ra bạn vẫn nhớ rõ từng chi tiết?',
      hint: 'Chuyện gì mà bạn nhớ dai đến thế?'
    },
    {
      id: 'u88',
      category: 'unspoken',
      depth: 'Rất khó nói',
      text: 'Nếu một người bạn thân hỏi thật bạn rằng: "Ở cạnh người ấy bạn có thực sự hạnh phúc không?", phản ứng đầu tiên trong lòng bạn là gì?',
      hint: 'Trả lời bằng sự thành thật tuyệt đối.'
    },
    {
      id: 'u89',
      category: 'unspoken',
      depth: 'Nhẹ nhàng',
      text: 'Có kỷ niệm "quê độ" nào trước mặt đối phương mà bạn vẫn muốn quên đi nhưng chắc chắn họ còn nhớ như in?',
      hint: 'Kể lại xem ai cười lớn hơn!'
    },
    {
      id: 'u90',
      category: 'unspoken',
      depth: 'Sâu sắc',
      text: 'Bạn có từng cảm thấy khó mở lời khi muốn từ chối một kế hoạch hoặc yêu cầu của đối phương vì sợ họ buồn?',
      hint: 'Học cách nói "không" nhẹ nhàng cũng là cách giữ tình yêu bền lâu.'
    },
    {
      id: 'u91',
      category: 'unspoken',
      depth: 'Rất khó nói',
      text: 'Trong những lúc yếu lòng nhất, đã bao giờ bạn thử tìm lời khuyên từ người lạ, bói bài tarot hay mạng xã hội về tình yêu của hai ta chưa?',
      hint: 'Thú nhận thật nhé — rất nhiều người đã từng!'
    },
    {
      id: 'u92',
      category: 'unspoken',
      depth: 'Sâu sắc',
      text: 'Điều gì bạn từng rất muốn đối phương hiểu về công việc hoặc áp lực hằng ngày của bạn nhưng khó giải thích thành lời?',
      hint: 'Thử kể bằng cách đơn giản nhất ngay lúc này.'
    },
    {
      id: 'u93',
      category: 'unspoken',
      depth: 'Nhẹ nhàng',
      text: 'Có một biệt danh thầm kín hoặc cách bạn miêu tả đối phương khi kể với bạn bè mà họ chưa từng nghe qua không?',
      hint: 'Khai thật đi nào!'
    },
    {
      id: 'u94',
      category: 'unspoken',
      depth: 'Rất khó nói',
      text: 'Có bao giờ bạn cảm thấy tình yêu này khiến bạn trở nên nhạy cảm và dễ tổn thương hơn trước rất nhiều không?',
      hint: 'Vì khi yêu thật lòng, ta mới trao cho ai đó quyền làm mình buồn.'
    },
    {
      id: 'u95',
      category: 'unspoken',
      depth: 'Sâu sắc',
      text: 'Lần gần nhất bạn muốn ôm đối phương thật chặt ngay giữa lúc đang nói chuyện bình thường nhưng lại ngại không làm là khi nào?',
      hint: 'Lần sau đừng ngại nữa nhé!'
    },
    {
      id: 'u96',
      category: 'unspoken',
      depth: 'Sâu sắc',
      text: 'Có điều gì bạn từng đánh giá sai về đối phương lúc mới yêu, nhưng càng ở lâu bạn lại càng thấy mình đã nhìn nhầm?',
      hint: 'Nhầm theo hướng bất ngờ dễ thương hay bất ngờ hài hước?'
    },
    {
      id: 'u97',
      category: 'unspoken',
      depth: 'Rất khó nói',
      text: 'Bạn có từng giữ lại một bức thư, tin nhắn cũ hoặc món đồ từ quá khứ mà không biết có nên vứt đi hay không?',
      hint: 'Nói thật cảm giác của bạn về nó.'
    },
    {
      id: 'u98',
      category: 'unspoken',
      depth: 'Nhẹ nhàng',
      text: 'Nếu được chọn một khoảnh khắc trong tuần qua để đối phương khen bạn thật lòng, bạn muốn được khen về điều gì?',
      hint: 'Nói ra để người kia bù ngay một lời khen xứng đáng!'
    },
    {
      id: 'u99',
      category: 'unspoken',
      depth: 'Sâu sắc',
      text: 'Có điều gì bạn luôn thầm cầu chúc cho đối phương mỗi ngày nhưng chưa từng nói ra miệng?',
      hint: 'Đêm nay nói thành lời để đối phương nghe thấy nhé.'
    },
    {
      id: 'u100',
      category: 'unspoken',
      depth: 'Rất khó nói',
      text: 'Trong suốt thời gian yêu nhau đến giờ, điều khó nói nhất nhưng bạn thấy nhẹ nhõm nhất nếu nói ra đêm nay là gì?',
      hint: 'Dành trọn 1 phút thật bình tĩnh cho câu trả lời này.'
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
    {
      id: 'v41',
      category: 'vulnerable',
      depth: 'Sâu sắc',
      text: 'Có kiểu tin nhắn hay giọng điệu nào của đối phương ngay lập tức kích hoạt nỗi lo trong bạn rằng "họ đang chán mình"?',
      hint: 'Nói rõ để đối phương tránh vô tình làm bạn bất an.'
    },
    {
      id: 'v42',
      category: 'vulnerable',
      depth: 'Rất khó nói',
      text: 'Lần nào bạn cảm thấy lòng tự trọng của mình bị chạm mạnh nhất trong một cuộc tranh luận giữa hai đứa?',
      hint: 'Tôn trọng nhau ngay cả lúc giận là điều rất khó nhưng rất cần.'
    },
    {
      id: 'v43',
      category: 'vulnerable',
      depth: 'Sâu sắc',
      text: 'Bạn có từng ghen với chính khoảng thời gian đối phương dành cho game, công việc hoặc sở thích riêng quá nhiều không?',
      hint: 'Không phải ghen với người, mà là ghen vì thiếu thời gian bên nhau.'
    },
    {
      id: 'v44',
      category: 'vulnerable',
      depth: 'Rất khó nói',
      text: 'Khi bạn đang rất buồn mà đối phương lại vô tình gạt đi kiểu "chuyện nhỏ ấy mà", cảm giác thật trong bạn lúc đó thế nào?',
      hint: 'Giải thích để đối phương hiểu cảm xúc không có chuyện nhỏ hay lớn.'
    },
    {
      id: 'v45',
      category: 'vulnerable',
      depth: 'Nhẹ nhàng',
      text: 'Nếu đối phương khen một người khác giới trước mặt bạn (dù chỉ là diễn viên hay đồng nghiệp), trong lòng bạn có gợn lên chút nào không?',
      hint: 'Thành thật thừa nhận độ "hay ghen ngầm" của bạn trên thang 10!'
    },
    {
      id: 'v46',
      category: 'vulnerable',
      depth: 'Sâu sắc',
      text: 'Bạn có từng cảm thấy mình bị tổn thương vì đối phương không chủ động làm hòa trước dù họ biết bạn đang chờ?',
      hint: 'Ai thường là người xuống nước trước giữa hai bạn?'
    },
    {
      id: 'v47',
      category: 'vulnerable',
      depth: 'Rất khó nói',
      text: 'Có lúc nào bạn cảm thấy sự ghen tuông của đối phương hơi quá mức khiến bạn thấy ngột ngạt không?',
      hint: 'Chia sẻ nhẹ nhàng ranh giới giữa quan tâm và kiểm soát.'
    },
    {
      id: 'v48',
      category: 'vulnerable',
      depth: 'Sâu sắc',
      text: 'Điều gì khiến bạn cảm thấy mất niềm tin nhanh nhất: một lời nói dối nhỏ bị phát hiện hay sự giấu giếm kéo dài?',
      hint: 'Vì sao điều đó lại ảnh hưởng mạnh đến bạn như vậy?'
    },
    {
      id: 'v49',
      category: 'vulnerable',
      depth: 'Rất khó nói',
      text: 'Đã bao giờ bạn khóc một mình sau khi cúp máy hoặc sau khi đối phương ra về vì một chuyện chưa nói rõ ràng chưa?',
      hint: 'Kể lại để đối phương biết bạn từng tủi thân thế nào.'
    },
    {
      id: 'v50',
      category: 'vulnerable',
      depth: 'Sâu sắc',
      text: 'Khi đối phương kể về một người bạn khác giới quá nhiệt tình, suy nghĩ đầu tiên nảy ra trong đầu bạn thường là gì?',
      hint: 'Cứ nói thật góc nhìn của bạn, không cần cố tỏ ra rộng lượng.'
    },
    {
      id: 'v51',
      category: 'vulnerable',
      depth: 'Nhẹ nhàng',
      text: 'Lần ghen vô lý nhất (hoặc buồn cười nhất) mà bạn từng có từ lúc yêu đối phương là lần nào?',
      hint: 'Nhớ lại để cả hai cùng cười xòa!'
    },
    {
      id: 'v52',
      category: 'vulnerable',
      depth: 'Rất khó nói',
      text: 'Bạn có từng cảm thấy bị so sánh ngầm với một ai đó (bạn bè, người cũ, hay hình mẫu trên mạng) bởi lời nói vô tình của đối phương?',
      hint: 'Nói ra để đối phương không bao giờ lặp lại điều đó nữa.'
    },
    {
      id: 'v53',
      category: 'vulnerable',
      depth: 'Sâu sắc',
      text: 'Khi hai người cãi nhau qua tin nhắn, điều gì khiến hiểu lầm càng lúc càng tệ hơn?',
      hint: 'Có nên đặt quy ước "giận nhau thì gọi điện hoặc gặp mặt, không nhắn tin" không?'
    },
    {
      id: 'v54',
      category: 'vulnerable',
      depth: 'Rất khó nói',
      text: 'Bạn có từng thấy đau lòng vì cảm giác mình không phải là người đầu tiên đối phương tìm đến khi họ gặp chuyện vui hoặc buồn?',
      hint: 'Cảm giác bị đứng ngoài thế giới của người yêu thật sự rất trống trải.'
    },
    {
      id: 'v55',
      category: 'vulnerable',
      depth: 'Sâu sắc',
      text: 'Có một nỗi tổn thương nào bạn đã tự mình chịu đựng từ lâu chỉ vì nghĩ "nói ra cũng chẳng thay đổi được gì"?',
      hint: 'Hãy cho đối phương một cơ hội chứng minh họ sẵn sàng thay đổi.'
    },
    {
      id: 'v56',
      category: 'vulnerable',
      depth: 'Nhẹ nhàng',
      text: 'Khi bạn đang dỗi, câu nói nào của đối phương sẽ khiến bạn "bốc hỏa" thêm thay vì nguôi ngoai?',
      hint: 'Cảnh báo trước để đối phương tránh đạp trúng mìn!'
    },
    {
      id: 'v57',
      category: 'vulnerable',
      depth: 'Rất khó nói',
      text: 'Bạn có từng cảm thấy bất an khi đối phương thay đổi đột ngột một thói quen (như úp màn hình điện thoại, đổi mật khẩu, về muộn)?',
      hint: 'Sự minh bạch nhỏ luôn mang lại cảm giác an toàn lớn.'
    },
    {
      id: 'v58',
      category: 'vulnerable',
      depth: 'Sâu sắc',
      text: 'Lần nào bạn thấy đối phương thờ ơ nhất trong lúc bạn thật sự rất cần một cái ôm hoặc lời hỏi han?',
      hint: 'Chia sẻ bằng giọng bình tĩnh nhất để cùng rút kinh nghiệm.'
    },
    {
      id: 'v59',
      category: 'vulnerable',
      depth: 'Rất khó nói',
      text: 'Nếu một ngày phát hiện có người đang cố tình tán tỉnh đối phương dù biết họ đã có người yêu, bạn muốn đối phương phản ứng dứt khoát tới mức nào?',
      hint: 'Nói rõ kỳ vọng của bạn về cách giữ ranh giới.'
    },
    {
      id: 'v60',
      category: 'vulnerable',
      depth: 'Sâu sắc',
      text: 'Bạn có từng tự trách mình quá nặng nề sau mỗi lần hai đứa cãi nhau, dù lỗi không hoàn toàn thuộc về bạn?',
      hint: 'Đừng nhận hết mọi lỗi lầm về phía mình nhé.'
    },
    {
      id: 'v61',
      category: 'vulnerable',
      depth: 'Sâu sắc',
      text: 'Điều gì khiến bạn dễ chạnh lòng hơn: đối phương hủy hẹn phút chót hay đến gặp nhưng tâm trí vẫn để ở nơi khác?',
      hint: 'Kể lại cảm giác của bạn nếu từng gặp tình huống đó.'
    },
    {
      id: 'v62',
      category: 'vulnerable',
      depth: 'Rất khó nói',
      text: 'Có bao giờ bạn cảm thấy đối phương hơi bảo thủ và rất khó thừa nhận khi họ sai không?',
      hint: 'Thảo luận nhẹ nhàng cách hai người có thể hạ cái tôi xuống.'
    },
    {
      id: 'v63',
      category: 'vulnerable',
      depth: 'Nhẹ nhàng',
      text: 'Giữa việc đối phương quên trả lời tin nhắn 5 tiếng và việc họ "đã xem" nhưng không trả lời, điều nào làm bạn khó chịu hơn?',
      hint: 'Giải thích vì sao cảm giác đó lại khó chịu đến vậy!'
    },
    {
      id: 'v64',
      category: 'vulnerable',
      depth: 'Rất khó nói',
      text: 'Có lần nào bạn cảm thấy tình yêu của mình giống như đang "xin xỏ" sự chú ý từ đối phương không?',
      hint: 'Một cảm giác rất nhói — hãy nói thật để đối phương không bao giờ để bạn thấy thế nữa.'
    },
    {
      id: 'v65',
      category: 'vulnerable',
      depth: 'Sâu sắc',
      text: 'Khi bạn kể về nỗi ghen của mình, bạn sợ điều gì nhất ở phản ứng của đối phương?',
      hint: 'Sợ bị nói là trẻ con, suy diễn, hay sợ hai người lại cãi nhau?'
    },
    {
      id: 'v66',
      category: 'vulnerable',
      depth: 'Sâu sắc',
      text: 'Bạn có từng bị tổn thương bởi ánh mắt thất vọng hoặc tiếng thở dài của đối phương hơn cả lời trách mắng trực tiếp?',
      hint: 'Những tín hiệu không lời đôi khi nặng nề hơn cả câu nói.'
    },
    {
      id: 'v67',
      category: 'vulnerable',
      depth: 'Rất khó nói',
      text: 'Có một lỗi sai cũ của chính bạn trong mối quan hệ này khiến bạn đến giờ vẫn sợ đối phương chưa thật sự quên được?',
      hint: 'Hãy hỏi thẳng đối phương xem họ đã thật sự buông xuống chưa.'
    },
    {
      id: 'v68',
      category: 'vulnerable',
      depth: 'Sâu sắc',
      text: 'Trong một nhóm đông người, hành động nào của đối phương từng khiến bạn cảm thấy mình hơi bị bỏ rơi hoặc lạc lõng?',
      hint: 'Chia sẻ để lần sau đi cùng nhau, đối phương luôn để ý tới bạn hơn.'
    },
    {
      id: 'v69',
      category: 'vulnerable',
      depth: 'Nhẹ nhàng',
      text: 'Nếu đối phương đi nhậu hoặc đi chơi khuya với bạn bè, khung giờ nào sẽ bắt đầu khiến bạn đứng ngồi không yên?',
      hint: 'Chốt luôn một "giờ giới nghiêm" hợp lý cho cả hai nhé!'
    },
    {
      id: 'v70',
      category: 'vulnerable',
      depth: 'Rất khó nói',
      text: 'Bạn có từng sợ rằng nếu mình ngừng chủ động nhắn tin hay rủ đi chơi, đối phương sẽ mất bao lâu mới nhận ra?',
      hint: 'Nỗi sợ về sự chủ động một chiều trong tình yêu.'
    },
    {
      id: 'v71',
      category: 'vulnerable',
      depth: 'Sâu sắc',
      text: 'Khi hai người bất đồng, bạn có hay bị cuốn vào việc muốn chứng minh mình đúng thay vì muốn hiểu cảm xúc của đối phương không?',
      hint: 'Tự thú nhận thói quen khi tranh luận của mình.'
    },
    {
      id: 'v72',
      category: 'vulnerable',
      depth: 'Rất khó nói',
      text: 'Có lời nhận xét nào từ người ngoài (bạn bè, gia đình) về tình yêu của hai ta từng khiến bạn bị lung lay hoặc buồn rất lâu?',
      hint: 'Hai bạn đã vượt qua áp lực đó như thế nào?'
    },
    {
      id: 'v73',
      category: 'vulnerable',
      depth: 'Sâu sắc',
      text: 'Lúc đối phương nổi nóng, điều gì khiến bạn thấy sợ hoặc muốn thu mình lại ngay lập tức?',
      hint: 'Âm lượng giọng nói, nét mặt, hay cách họ bỏ đi?'
    },
    {
      id: 'v74',
      category: 'vulnerable',
      depth: 'Nhẹ nhàng',
      text: 'Bạn có thấy khó chịu nếu đối phương giữ liên lạc bình thường với người từng thích họ (hoặc người họ từng thích đơn phương) không?',
      hint: 'Nói rõ quan điểm thật của bạn.'
    },
    {
      id: 'v75',
      category: 'vulnerable',
      depth: 'Rất khó nói',
      text: 'Đã có bao giờ bạn cảm thấy cô đơn ngay trong ngày lễ, sinh nhật hoặc dịp đặc biệt vì kỳ vọng của bạn không khớp với cách đối phương thể hiện?',
      hint: 'Chia sẻ điều bạn thật sự mong chờ vào những ngày đặc biệt.'
    },
    {
      id: 'v76',
      category: 'vulnerable',
      depth: 'Sâu sắc',
      text: 'Khi bạn mắc lỗi nhỏ, cách góp ý nào từ đối phương khiến bạn dễ tiếp thu thay vì cảm thấy bị chỉ trích?',
      hint: 'Chỉ cho đối phương "chìa khóa" góp ý không gây tổn thương.'
    },
    {
      id: 'v77',
      category: 'vulnerable',
      depth: 'Rất khó nói',
      text: 'Bạn có từng giữ khoảng cách lạnh lùng với đối phương như một cách tự bảo vệ mình khỏi bị tổn thương thêm?',
      hint: 'Đằng sau vẻ lạnh lùng thường là một trái tim đang rất sợ đau.'
    },
    {
      id: 'v78',
      category: 'vulnerable',
      depth: 'Sâu sắc',
      text: 'Có bao giờ bạn thấy mình đang ghen với chính phiên bản "vô tư, ít lo nghĩ" của đối phương khi bạn đang quá nhiều áp lực?',
      hint: 'Kể thật cảm xúc đó để cả hai hiểu nhịp tâm lý của nhau.'
    },
    {
      id: 'v79',
      category: 'vulnerable',
      depth: 'Sâu sắc',
      text: 'Điều gì ở sự vô tâm nhỏ nhặt lặp đi lặp lại khiến bạn buồn hơn cả một sai lầm lớn nhưng chỉ xảy ra một lần?',
      hint: 'Ví dụ cụ thể nhất bạn đang nghĩ tới là gì?'
    },
    {
      id: 'v80',
      category: 'vulnerable',
      depth: 'Rất khó nói',
      text: 'Nếu đối phương từng nói lời làm bạn tổn thương trong lúc quá nóng giận, bạn mất bao lâu để thật sự quên được câu nói đó?',
      hint: 'Lời nói lúc giận thường để lại vết hằn lâu hơn ta tưởng.'
    },
    {
      id: 'v81',
      category: 'vulnerable',
      depth: 'Nhẹ nhàng',
      text: 'Khi hai người cùng xem điện thoại, bạn có hay lén liếc xem đối phương đang nhắn tin với ai không?',
      hint: 'Thú nhận thật — không nói dối nhé!'
    },
    {
      id: 'v82',
      category: 'vulnerable',
      depth: 'Sâu sắc',
      text: 'Bạn có từng cảm thấy bị tổn thương khi đối phương quên mất một chuyện bạn đã tâm sự rất nghiêm túc trước đó?',
      hint: 'Chuyện đó từng quan trọng với bạn thế nào?'
    },
    {
      id: 'v83',
      category: 'vulnerable',
      depth: 'Rất khó nói',
      text: 'Trong mối quan hệ này, nỗi sợ lớn hơn của bạn là "yêu sai người" hay "mình chưa đủ tốt để giữ đúng người"?',
      hint: 'Giải thích cảm giác thật đằng sau lựa chọn của bạn.'
    },
    {
      id: 'v84',
      category: 'vulnerable',
      depth: 'Sâu sắc',
      text: 'Khi bạn đang kể chuyện rất hào hứng mà đối phương lại mất tập trung hoặc cắt ngang, mức độ hụt hẫng của bạn ra sao?',
      hint: 'Nói ra để cả hai tập thói quen cất điện thoại khi trò chuyện.'
    },
    {
      id: 'v85',
      category: 'vulnerable',
      depth: 'Rất khó nói',
      text: 'Có lần nào bạn từng nghĩ "nếu hôm nay mình biến mất một ngày, liệu đối phương có hoảng hốt đi tìm mình không"?',
      hint: 'Khoảnh khắc đó xảy ra vì điều gì?'
    },
    {
      id: 'v86',
      category: 'vulnerable',
      depth: 'Sâu sắc',
      text: 'Bạn nghĩ lý do lớn nhất khiến các cuộc cãi nhau của hai ta thường kéo dài là do ai — hay do cách cả hai cùng im lặng?',
      hint: 'Nhìn thẳng vào vòng lặp để lần sau dừng lại sớm hơn.'
    },
    {
      id: 'v87',
      category: 'vulnerable',
      depth: 'Nhẹ nhàng',
      text: 'Nếu một người bạn khác giới nhờ đối phương đưa đón lúc tối muộn, bạn sẽ đồng ý thoải mái hay lập tức thấy không ổn?',
      hint: 'Cùng nhau thống nhất quan điểm rõ ràng về những tình huống này.'
    },
    {
      id: 'v88',
      category: 'vulnerable',
      depth: 'Rất khó nói',
      text: 'Có vết thương lòng nào từ lần bị phản bội hoặc bị bỏ rơi trước đây khiến bạn đôi khi nghi ngờ ngay cả khi đối phương không làm gì sai?',
      hint: 'Nói ra để đối phương biết cách kiên nhẫn trấn an bạn.'
    },
    {
      id: 'v89',
      category: 'vulnerable',
      depth: 'Sâu sắc',
      text: 'Khi đối phương gặp chuyện không vui và thu mình lại, bạn có hay tự đổ lỗi rằng "chắc tại mình đã làm gì sai" không?',
      hint: 'Nhắc nhau rằng đôi khi im lặng chỉ là do mệt mỏi bên ngoài.'
    },
    {
      id: 'v90',
      category: 'vulnerable',
      depth: 'Rất khó nói',
      text: 'Bạn có từng cảm thấy bị đối phương đặt tiêu chuẩn khắt khe hơn so với cách họ đối xử dễ dãi với người khác không?',
      hint: 'Nêu một ví dụ cụ thể để đối phương nhận ra.'
    },
    {
      id: 'v91',
      category: 'vulnerable',
      depth: 'Sâu sắc',
      text: 'Trong những lúc ghen tuông hoặc nghi ngờ, điều đơn giản nhất đối phương có thể làm ngay lập tức để xoa dịu bạn là gì?',
      hint: 'Một cái ôm, giải thích rõ ràng, hay một câu khẳng định?'
    },
    {
      id: 'v92',
      category: 'vulnerable',
      depth: 'Rất khó nói',
      text: 'Có khi nào bạn cảm thấy tình yêu của hai ta đang có một hiểu lầm ngầm kéo dài nhiều tuần mà chưa ai chịu ngồi xuống gỡ?',
      hint: 'Nếu có, thử gọi tên nó ngay đêm nay.'
    },
    {
      id: 'v93',
      category: 'vulnerable',
      depth: 'Nhẹ nhàng',
      text: 'Khi giận nhau, bạn thích đối phương nhắn tin dỗ dành ngay lập tức hay đến tận nơi mua đồ ăn rồi xin lỗi?',
      hint: 'Cho đối phương "bí kíp sinh tồn" khi bạn giận!'
    },
    {
      id: 'v94',
      category: 'vulnerable',
      depth: 'Sâu sắc',
      text: 'Bạn từng cảm thấy tủi thân nhất vào lúc nào khi đang ốm, mệt hoặc gặp thất bại?',
      hint: 'Khi yếu đuối, sự có mặt của người yêu quý giá hơn mọi thứ.'
    },
    {
      id: 'v95',
      category: 'vulnerable',
      depth: 'Rất khó nói',
      text: 'Bạn có từng dùng từ ngữ hơi sắc bén hoặc lạnh lùng để đẩy đối phương ra xa chỉ vì trong lòng bạn đang quá sợ bị tổn thương?',
      hint: 'Thừa nhận cơ chế phòng vệ của chính mình.'
    },
    {
      id: 'v96',
      category: 'vulnerable',
      depth: 'Sâu sắc',
      text: 'Điều gì khiến bạn cảm thấy buồn hơn: đối phương không hiểu bạn, hay đối phương hiểu nhưng vẫn không chịu thay đổi?',
      hint: 'Giải thích cảm giác của bạn khi đối mặt với điều đó.'
    },
    {
      id: 'v97',
      category: 'vulnerable',
      depth: 'Rất khó nói',
      text: 'Nếu một ngày cả hai lỡ cãi nhau lớn đến mức suýt nói lời chia tay, điều gì sẽ khiến bạn dừng lại và chọn ôm lấy nhau?',
      hint: 'Ghi nhớ "phanh khẩn cấp" này cho tương lai.'
    },
    {
      id: 'v98',
      category: 'vulnerable',
      depth: 'Sâu sắc',
      text: 'Có lần nào bạn thấy đối phương ghen rất rõ nhưng họ cứ chối bay chối biến rằng "có ghen đâu"?',
      hint: 'Kể lại xem đối phương có chối tiếp đêm nay không!'
    },
    {
      id: 'v99',
      category: 'vulnerable',
      depth: 'Rất khó nói',
      text: 'Bạn nghĩ bản thân mình cần học cách buông bỏ điều gì nhất để không còn tự làm đau mình và làm đau đối phương?',
      hint: 'Sự kiểm soát, cái tôi, hay nỗi ám ảnh quá khứ?'
    },
    {
      id: 'v100',
      category: 'vulnerable',
      depth: 'Sâu sắc',
      text: 'Nếu ngay bây giờ hai ta được xóa sạch hoàn toàn một trận cãi vã hoặc một ký ức buồn trong quá khứ, bạn muốn xóa lần nào nhất?',
      hint: 'Nói ra rồi cùng nhau khép nó lại vĩnh viễn nhé.'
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
    {
      id: 'f41',
      category: 'future',
      depth: 'Sâu sắc',
      text: 'Khi nghĩ về việc sống chung một mái nhà, thói quen sinh hoạt nào của đối phương bạn nghĩ sẽ mất thời gian nhất để thích nghi?',
      hint: 'Giờ ngủ, độ gọn gàng, điều hòa, hay khẩu vị ăn uống?'
    },
    {
      id: 'f42',
      category: 'future',
      depth: 'Rất khó nói',
      text: 'Bạn muốn sau này tài chính gia đình sẽ là "tiền chung hoàn toàn", "quỹ chung + quỹ riêng", hay "ai tự quản của người nấy"?',
      hint: 'Nói rõ lý do vì sao mô hình đó khiến bạn thấy yên tâm nhất.'
    },
    {
      id: 'f43',
      category: 'future',
      depth: 'Sâu sắc',
      text: 'Nếu một trong hai muốn nghỉ việc để khởi nghiệp hoặc chuyển hướng sự nghiệp đầy rủi ro, bạn sẵn sàng đồng hành tới mức nào?',
      hint: 'Cùng thử tưởng tượng kịch bản đó diễn ra thật.'
    },
    {
      id: 'f44',
      category: 'future',
      depth: 'Nhẹ nhàng',
      text: 'Truyền thống riêng nào của hai ta bạn muốn duy trì vào mỗi dịp cuối năm hoặc ngày kỷ niệm suốt nhiều năm tới?',
      hint: 'Ví dụ: viết thư cho năm sau, đi cùng một nơi, hay mở một chai rượu vang.'
    },
    {
      id: 'f45',
      category: 'future',
      depth: 'Rất khó nói',
      text: 'Bạn có lo lắng về việc sau khi kết hôn hoặc yêu quá lâu, hai người sẽ ít chăm chút cho bản thân và mất dần sức hút không?',
      hint: 'Hai ta nên nhắc nhau thế nào để luôn hấp dẫn trong mắt nhau?'
    },
    {
      id: 'f46',
      category: 'future',
      depth: 'Sâu sắc',
      text: 'Điều gì ở cách nuôi dạy con (hoặc chăm sóc gia đình) trong nhà bạn hồi nhỏ mà bạn chắc chắn muốn giữ lại — và điều gì bạn nhất định không muốn lặp lại?',
      hint: 'Câu hỏi cực kỳ sâu sắc giúp hai người hiểu giá trị cốt lõi của nhau.'
    },
    {
      id: 'f47',
      category: 'future',
      depth: 'Sâu sắc',
      text: 'Nếu phải chọn giữa một cuộc sống rất giàu có nhưng cực kỳ bận rộn và một cuộc sống đủ đầy nhưng có nhiều thời gian cho nhau, bạn nghiêng về phía nào?',
      hint: 'Xem hai bạn có đang cùng một nhịp sống mong muốn không.'
    },
    {
      id: 'f48',
      category: 'future',
      depth: 'Nhẹ nhàng',
      text: 'Bữa sáng cuối tuần lý tưởng của hai ta trong ngôi nhà tương lai sẽ có món gì và ai là người dậy sớm pha cà phê?',
      hint: 'Nói thật xem ai hay ngủ nướng hơn nào!'
    },
    {
      id: 'f49',
      category: 'future',
      depth: 'Rất khó nói',
      text: 'Trong chuyện nhà cửa sau này, bạn nghĩ việc sống gần gia đình hai bên hay sống hoàn toàn độc lập ở nơi riêng sẽ tốt hơn cho hai ta?',
      hint: 'Thẳng thắn chia sẻ mong muốn thực tế của bạn.'
    },
    {
      id: 'f50',
      category: 'future',
      depth: 'Sâu sắc',
      text: 'Khi cả hai gặp bất đồng về một quyết định lớn (mua nhà, đổi việc, chi tiêu lớn), bạn muốn quy trình bàn bạc của tụi mình thế nào?',
      hint: 'Làm sao để không ai cảm thấy bị lép vế?'
    },
    {
      id: 'f51',
      category: 'future',
      depth: 'Nhẹ nhàng',
      text: 'Nếu 1 năm nữa tụi mình có một buổi hẹn hò kỷ niệm hoành tráng, bạn muốn chủ đề hay địa điểm sẽ như thế nào?',
      hint: 'Bãi biển lúc hoàng hôn, đỉnh núi lạnh, hay một nhà hàng ấm cúng?'
    },
    {
      id: 'f52',
      category: 'future',
      depth: 'Rất khó nói',
      text: 'Bạn có cảm thấy hai ta đang có chung định nghĩa về "hạnh phúc" hay mỗi người vẫn đang theo đuổi một bức tranh khá khác nhau?',
      hint: 'Thử vẽ bức tranh hạnh phúc của riêng bạn trong 3 câu ngắn.'
    },
    {
      id: 'f53',
      category: 'future',
      depth: 'Sâu sắc',
      text: 'Có mục tiêu tài chính hoặc tiết kiệm chung nào bạn muốn hai ta bắt đầu cùng nhau xây dựng ngay từ năm nay không?',
      hint: 'Ví dụ: quỹ du lịch chung, quỹ dự phòng...'
    },
    {
      id: 'f54',
      category: 'future',
      depth: 'Sâu sắc',
      text: 'Trong tương lai, nếu có một giai đoạn một người kiếm được ít tiền hơn hoặc tạm nghỉ làm, bạn nghĩ tâm lý của cả hai sẽ đối diện thế nào?',
      hint: 'Sự tôn trọng không bao giờ nên đo bằng thu nhập.'
    },
    {
      id: 'f55',
      category: 'future',
      depth: 'Nhẹ nhàng',
      text: 'Một cuốn sách, bộ phim hoặc chuyến phượt nào bạn muốn hai đứa nhất định phải trải qua cùng nhau trước năm 35 tuổi?',
      hint: 'Lên danh sách "bucket list" của hai đứa ngay!'
    },
    {
      id: 'f56',
      category: 'future',
      depth: 'Rất khó nói',
      text: 'Bạn nghĩ điểm yếu nào của mối quan hệ hiện tại nếu không sửa từ bây giờ sẽ trở thành rào cản lớn nhất trong 3 năm tới?',
      hint: 'Nhìn xa một bước để bảo vệ tình yêu của cả hai.'
    },
    {
      id: 'f57',
      category: 'future',
      depth: 'Sâu sắc',
      text: 'Bạn muốn cách hai ta đối đãi với bố mẹ của đối phương sẽ gần gũi ở mức nào?',
      hint: 'Những dịp lễ Tết, hỏi thăm hay cách xưng hô...'
    },
    {
      id: 'f58',
      category: 'future',
      depth: 'Sâu sắc',
      text: 'Khi cả hai đã bước vào guồng quay bận rộn, bạn muốn tụi mình giữ ít nhất bao nhiêu "buổi hẹn hò đúng nghĩa" mỗi tháng?',
      hint: 'Hẹn hò không cần đắt tiền, chỉ cần trọn vẹn dành cho nhau.'
    },
    {
      id: 'f59',
      category: 'future',
      depth: 'Nhẹ nhàng',
      text: 'Nếu hai ta cùng mở một dự án nhỏ hoặc một quán nhỏ trong tương lai (quán cà phê, tiệm bánh, homestay...), bạn nghĩ tụi mình sẽ làm gì hợp nhất?',
      hint: 'Ai làm sếp quản lý, ai làm người sáng tạo?'
    },
    {
      id: 'f60',
      category: 'future',
      depth: 'Rất khó nói',
      text: 'Bạn có kỳ vọng ngầm nào về vai trò của "người đàn ông" hay "người phụ nữ" trong mối quan hệ mà chưa từng nói thẳng với đối phương không?',
      hint: 'Nói rõ để cả hai không bị áp lực bởi những khuôn mẫu vô hình.'
    },
    {
      id: 'f61',
      category: 'future',
      depth: 'Sâu sắc',
      text: 'Điều gì ở bản thân bạn muốn rèn luyện và hoàn thiện hơn trong năm nay để trở thành chỗ dựa tốt hơn cho đối phương?',
      hint: 'Sức khỏe, sự kiên nhẫn, tài chính hay cách quản lý cảm xúc?'
    },
    {
      id: 'f62',
      category: 'future',
      depth: 'Sâu sắc',
      text: 'Nếu sau này hai người bắt buộc phải yêu xa 6 tháng đến 1 năm vì công việc hoặc học tập, quy tắc nào bạn nghĩ sẽ giúp hai ta vượt qua dễ nhất?',
      hint: 'Gọi video cố định, lên lịch gặp mặt, hay gửi quà bất ngờ?'
    },
    {
      id: 'f63',
      category: 'future',
      depth: 'Nhẹ nhàng',
      text: 'Trong ngôi nhà tương lai, bạn thích phong cách tối giản tinh gọn, ấm cúng gỗ đèn vàng, hay đầy cây xanh và đồ kỷ niệm?',
      hint: 'Xem gu thẩm mỹ của hai bạn có hợp nhau không!'
    },
    {
      id: 'f64',
      category: 'future',
      depth: 'Rất khó nói',
      text: 'Nếu một ngày bố mẹ một trong hai bên chưa hoàn toàn đồng ý với lựa chọn của hai ta, bạn kỳ vọng cả hai sẽ cùng đối mặt ra sao?',
      hint: 'Sự kiên định và khéo léo sẽ quyết định tất cả.'
    },
    {
      id: 'f65',
      category: 'future',
      depth: 'Sâu sắc',
      text: 'Bạn muốn tụi mình đón các dịp Tết, Giáng sinh hay lễ lớn như thế nào để cả hai bên gia đình và hai đứa đều thấy vui vẻ?',
      hint: 'Câu chuyện thực tế mà cặp đôi lâu năm nào cũng cần bàn.'
    },
    {
      id: 'f66',
      category: 'future',
      depth: 'Sâu sắc',
      text: 'Theo bạn, một cặp đôi đi cùng nhau được 10–20 năm cần điều gì nhiều nhất: tình yêu mãnh liệt, sự tôn trọng, hay khả năng làm bạn thân của nhau?',
      hint: 'Và hiện tại hai bạn đang mạnh nhất ở yếu tố nào?'
    },
    {
      id: 'f67',
      category: 'future',
      depth: 'Nhẹ nhàng',
      text: 'Có quốc gia nào bạn cực kỳ muốn cùng đối phương đặt chân tới ít nhất một lần trong đời?',
      hint: 'Kể lý do vì sao bạn muốn đi nơi đó cùng người này.'
    },
    {
      id: 'f68',
      category: 'future',
      depth: 'Rất khó nói',
      text: 'Bạn có bao giờ lo rằng càng trưởng thành, mỗi người sẽ thay đổi theo hướng khác nhau đến mức không còn tìm thấy điểm chung không?',
      hint: 'Làm sao để hai ta trưởng thành cùng nhau thay vì rời xa nhau?'
    },
    {
      id: 'f69',
      category: 'future',
      depth: 'Sâu sắc',
      text: 'Trong chuyện sức khỏe và lối sống (ăn uống, tập luyện, giờ ngủ), bạn muốn hai ta cùng cải thiện thói quen nào trước tiên?',
      hint: 'Khỏe mạnh cùng nhau mới ở bên nhau thật lâu được.'
    },
    {
      id: 'f70',
      category: 'future',
      depth: 'Sâu sắc',
      text: 'Nếu một ngày bạn đạt được thành công lớn nhất đời mình, bạn muốn đối phương ở cạnh bạn lúc đó như thế nào?',
      hint: 'Hình ảnh ăn mừng đầu tiên hiện ra trong đầu bạn là gì?'
    },
    {
      id: 'f71',
      category: 'future',
      depth: 'Rất khó nói',
      text: 'Bạn nghĩ mức độ chia sẻ quyền riêng tư (mật khẩu điện thoại, định vị, mạng xã hội) giữa hai người yêu lâu dài nên ở mức nào là lành mạnh nhất?',
      hint: 'Nói thật ranh giới khiến bạn vừa tin tưởng vừa thấy được tôn trọng.'
    },
    {
      id: 'f72',
      category: 'future',
      depth: 'Nhẹ nhàng',
      text: 'Khi về già, bạn muốn hai đứa sống ở thành phố nhộn nhịp gần con cháu hay về một vùng quê/biển yên tĩnh trồng cây?',
      hint: 'Mơ mộng một chút về tuổi 60 của hai ta!'
    },
    {
      id: 'f73',
      category: 'future',
      depth: 'Sâu sắc',
      text: 'Nếu tụi mình đặt ra một buổi "họp định kỳ tâm sự" mỗi tháng một lần để nói hết những điều khó chịu nhỏ trước khi nó tích tụ, bạn nghĩ sao?',
      hint: 'Có thể dùng chính bộ bài này cho buổi hẹn đó!'
    },
    {
      id: 'f74',
      category: 'future',
      depth: 'Sâu sắc',
      text: 'Điều gì bạn mong đối phương sẽ không bao giờ thay đổi — dù 5 năm hay 20 năm nữa trôi qua?',
      hint: 'Nét tính cách quý giá nhất của họ trong mắt bạn là gì?'
    },
    {
      id: 'f75',
      category: 'future',
      depth: 'Rất khó nói',
      text: 'Trong chuyện chi tiêu hằng ngày khi yêu nhau, có điều gì bạn mong hai ta điều chỉnh để cả hai đều thấy công bằng và thoải mái hơn không?',
      hint: 'Thẳng thắn nói ra giúp tình yêu nhẹ nhàng hơn rất nhiều.'
    },
    {
      id: 'f76',
      category: 'future',
      depth: 'Nhẹ nhàng',
      text: 'Nếu có thể lưu giữ một chiếc hộp thời gian hôm nay để 5 năm sau mở ra, bạn sẽ bỏ món đồ gì và viết câu gì vào trong?',
      hint: 'Biết đâu sau tối nay hai bạn làm thật luôn!'
    },
    {
      id: 'f77',
      category: 'future',
      depth: 'Sâu sắc',
      text: 'Bạn muốn cách hai ta đối xử với nhau trước mặt bạn bè và gia đình sẽ khác hay giống lúc ở riêng?',
      hint: 'Sự tinh tế nơi đông người quan trọng với bạn ở điểm nào?'
    },
    {
      id: 'f78',
      category: 'future',
      depth: 'Rất khó nói',
      text: 'Bạn đã bao giờ hình dung lễ cầu hôn hoặc lời ngỏ ý gắn bó lâu dài mà bạn mơ ước sẽ diễn ra trong không gian thế nào chưa?',
      hint: 'Riêng tư hai người hay có bạn bè chứng kiến?'
    },
    {
      id: 'f79',
      category: 'future',
      depth: 'Sâu sắc',
      text: 'Khi bạn gặp thất bại lớn trong sự nghiệp, bạn muốn đối phương ở bên đóng vai người an ủi dịu dàng hay người thẳng thắn kéo bạn đứng dậy?',
      hint: 'Nói rõ cách tiếp năng lượng phù hợp nhất với bạn.'
    },
    {
      id: 'f80',
      category: 'future',
      depth: 'Nhẹ nhàng',
      text: 'Có môn thể thao, trò chơi hay hoạt động ngoài trời nào bạn muốn rủ đối phương thử cùng nhau trong vài tháng tới?',
      hint: 'Cầu lông, chạy bộ, cắm trại, lặn biển hay làm gốm?'
    },
    {
      id: 'f81',
      category: 'future',
      depth: 'Sâu sắc',
      text: 'Trong mắt bạn, dấu hiệu rõ ràng nhất cho thấy hai người đã thực sự sẵn sàng bước sang một chương mới nghiêm túc hơn là gì?',
      hint: 'Tài chính, sự ổn định cảm xúc, hay cách giải quyết mâu thuẫn?'
    },
    {
      id: 'f82',
      category: 'future',
      depth: 'Rất khó nói',
      text: 'Nếu một ngày hai người có con nhỏ và cực kỳ thiếu ngủ, mệt mỏi, bạn lo lắng điều gì nhất ở cách cả hai cư xử với nhau?',
      hint: 'Chuẩn bị tâm lý trước luôn tốt hơn bị động.'
    },
    {
      id: 'f83',
      category: 'future',
      depth: 'Sâu sắc',
      text: 'Có điều gì bạn đang ấp ủ làm trong tương lai gần mà bạn rất cần sự góp ý thật lòng từ đối phương?',
      hint: 'Chia sẻ kế hoạch đó ngay bây giờ.'
    },
    {
      id: 'f84',
      category: 'future',
      depth: 'Nhẹ nhàng',
      text: 'Nếu tụi mình tự đặt một câu khẩu hiệu (slogan) cho tình yêu của hai đứa, bạn sẽ đặt là gì?',
      hint: 'Vui nhộn hay sâu lắng đều được!'
    },
    {
      id: 'f85',
      category: 'future',
      depth: 'Sâu sắc',
      text: 'Bạn muốn sau này khi hai ta về chung nhà, căn bếp sẽ là nơi cả hai cùng nấu hay phân công rõ ai nấu ai rửa bát?',
      hint: 'Chốt kèo luôn kẻo sau này tị nạnh!'
    },
    {
      id: 'f86',
      category: 'future',
      depth: 'Rất khó nói',
      text: 'Có nỗi lo nào về sức khỏe, công việc hay gia đình của chính bạn mà bạn nghĩ đối phương nên biết sớm để cùng tính đường dài?',
      hint: 'Đi cùng nhau nghĩa là chia sẻ cả những điều thực tế nhất.'
    },
    {
      id: 'f87',
      category: 'future',
      depth: 'Sâu sắc',
      text: 'Bạn kỳ vọng điều gì ở sự cân bằng giữa "chăm lo cho bản thân" và "chăm lo cho mối quan hệ" của cả hai?',
      hint: 'Yêu nhau nhưng vẫn giữ được ánh sáng riêng của mỗi người.'
    },
    {
      id: 'f88',
      category: 'future',
      depth: 'Nhẹ nhàng',
      text: 'Nếu được chọn một ngày trong tuần làm "ngày không công việc, chỉ dành cho hai đứa", bạn muốn ngày đó tụi mình sẽ làm gì?',
      hint: 'Lên lịch trình lý tưởng từ sáng đến tối.'
    },
    {
      id: 'f89',
      category: 'future',
      depth: 'Sâu sắc',
      text: 'Bạn nghĩ tụi mình nên dành một phần thu nhập cho trải nghiệm (du lịch, tận hưởng hiện tại) và một phần cho tiết kiệm theo tỷ lệ thế nào?',
      hint: 'Sống cho hôm nay hay lo cho ngày mai nhiều hơn?'
    },
    {
      id: 'f90',
      category: 'future',
      depth: 'Rất khó nói',
      text: 'Nếu một người bạn thân nhất của bạn phản đối một quyết định chung của hai ta, bạn sẽ xử lý thế nào?',
      hint: 'Cân bằng giữa lắng nghe bên ngoài và bảo vệ người bên cạnh.'
    },
    {
      id: 'f91',
      category: 'future',
      depth: 'Sâu sắc',
      text: 'Có điều gì trong cách giao tiếp của bố mẹ bạn (hoặc bố mẹ đối phương) mà bạn thấy rất đáng học hỏi cho tương lai của hai ta?',
      hint: 'Một chi tiết đẹp bạn muốn mang vào tổ ấm tương lai.'
    },
    {
      id: 'f92',
      category: 'future',
      depth: 'Nhẹ nhàng',
      text: 'Trong tương lai, bạn thích hai đứa đi du lịch kiểu "nghỉ dưỡng sang chảnh nằm chill" hay kiểu "đi phượt khám phá mệt rã rời nhưng vui"?',
      hint: 'Nếu hai người khác gu thì thỏa hiệp thế nào đây?'
    },
    {
      id: 'f93',
      category: 'future',
      depth: 'Sâu sắc',
      text: 'Khi một trong hai người bước vào giai đoạn chán nản, mất phương hướng, bạn muốn người kia nhắc nhở mình điều gì?',
      hint: 'Gửi gắm trước một "mật mã" để kéo nhau dậy lúc khó khăn.'
    },
    {
      id: 'f94',
      category: 'future',
      depth: 'Rất khó nói',
      text: 'Bạn có cảm thấy hai ta đang thực sự đi chung một tốc độ trưởng thành, hay đôi lúc bạn sợ một người đang chạy nhanh hơn người kia?',
      hint: 'Nói thật cảm nhận của bạn để cả hai nắm tay đi đều nhịp hơn.'
    },
    {
      id: 'f95',
      category: 'future',
      depth: 'Sâu sắc',
      text: 'Nếu phải chọn 3 giá trị nền tảng cho ngôi nhà tương lai của hai ta (ví dụ: trung thực, bình yên, tự do, hài hước...), bạn chọn 3 từ nào?',
      hint: 'So sánh 3 từ của bạn với 3 từ của đối phương.'
    },
    {
      id: 'f96',
      category: 'future',
      depth: 'Nhẹ nhàng',
      text: 'Một buổi tối kỷ niệm 10 năm yêu nhau trong tưởng tượng của bạn sẽ có gì trên bàn?',
      hint: 'Rượu vang, nến, đồ ăn tự nấu hay bộ ảnh cũ?'
    },
    {
      id: 'f97',
      category: 'future',
      depth: 'Sâu sắc',
      text: 'Bạn muốn đối phương nhớ đến điều gì đầu tiên mỗi khi họ nghĩ về tương lai có bạn ở trong đó?',
      hint: 'Cảm giác bạn muốn mang lại cho cuộc đời người ấy.'
    },
    {
      id: 'f98',
      category: 'future',
      depth: 'Rất khó nói',
      text: 'Có một điều gì bạn rất sợ sẽ xảy ra giữa hai ta trong tương lai mà chưa từng nói ra vì sợ "nói trước bước không qua"?',
      hint: 'Nói ra để cùng nhau phòng tránh, không phải để lo âu.'
    },
    {
      id: 'f99',
      category: 'future',
      depth: 'Sâu sắc',
      text: 'Nếu ngày mai bạn được nhìn thấy trước một bức ảnh chụp hai ta của 10 năm sau, bạn hy vọng bức ảnh đó đang chụp khoảnh khắc gì?',
      hint: 'Miêu tả bức ảnh đẹp nhất trong lòng bạn.'
    },
    {
      id: 'f100',
      category: 'future',
      depth: 'Sâu sắc',
      text: 'Điều gì khiến bạn vẫn muốn chọn đi tiếp cùng đối phương vào ngày mai — và rất nhiều ngày mai sau nữa?',
      hint: 'Câu trả lời giản dị nhất thường là câu chạm tim nhất.'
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
    {
      id: 'h41',
      category: 'healing',
      depth: 'Sâu sắc',
      text: 'Lần nào trong đời bạn cảm thấy được đối phương bảo vệ và che chở rõ ràng nhất?',
      hint: 'Kể lại chi tiết khiến bạn nhớ mãi hôm đó.'
    },
    {
      id: 'h42',
      category: 'healing',
      depth: 'Nhẹ nhàng',
      text: 'Một câu nói hoặc tin nhắn bình thường hằng ngày của đối phương (như "ăn cơm chưa", "về tới nhà nhắn nhé") khiến bạn ấm lòng cỡ nào?',
      hint: 'Sự quan tâm nhỏ lặp lại mỗi ngày chính là tình yêu.'
    },
    {
      id: 'h43',
      category: 'healing',
      depth: 'Sâu sắc',
      text: 'Khi bạn cảm thấy thế giới ngoài kia quá ồn ào và khắc nghiệt, điều gì ở đối phương là "nơi trú ẩn" êm ái nhất của bạn?',
      hint: 'Ánh mắt, giọng nói, hay chỉ cần tựa đầu vào vai họ?'
    },
    {
      id: 'h44',
      category: 'healing',
      depth: 'Sâu sắc',
      text: 'Có lần nào bạn định bỏ cuộc với một mục tiêu cá nhân, nhưng nhờ sự tin tưởng của đối phương mà bạn đã đi tiếp được không?',
      hint: 'Nhắc lại để cảm ơn người cổ vũ thầm lặng của bạn.'
    },
    {
      id: 'h45',
      category: 'healing',
      depth: 'Nhẹ nhàng',
      text: 'Nụ cười của đối phương vào lúc nào là khoảnh khắc đẹp nhất mà bạn luôn muốn đóng khung giữ lại?',
      hint: 'Lúc cười phá lên vì chuyện ngốc nghếch hay nụ cười nhẹ lúc mới thức dậy?'
    },
    {
      id: 'h46',
      category: 'healing',
      depth: 'Sâu sắc',
      text: 'Bạn cảm thấy mình đã học được cách yêu bản thân mình hơn ở điểm nào kể từ khi nhìn thấy cách đối phương yêu bạn?',
      hint: 'Đôi khi nhờ người khác thương mình, ta mới biết mình xứng đáng.'
    },
    {
      id: 'h47',
      category: 'healing',
      depth: 'Sâu sắc',
      text: 'Nếu đêm nay bạn có thể gánh bớt một nỗi lo lớn nhất đang đè nặng trên vai đối phương, bạn nghĩ nỗi lo đó là gì?',
      hint: 'Thử đoán xem bạn hiểu đối phương sâu đến đâu.'
    },
    {
      id: 'h48',
      category: 'healing',
      depth: 'Nhẹ nhàng',
      text: 'Có một thói quen tốt nào bạn vô tình "lây" từ đối phương từ lúc yêu nhau đến giờ không?',
      hint: 'Yêu nhau lâu thường mang theo bóng dáng của nhau trong đời sống.'
    },
    {
      id: 'h49',
      category: 'healing',
      depth: 'Sâu sắc',
      text: 'Khoảnh khắc đối phương chăm sóc bạn lúc bạn bị ốm hoặc kiệt sức nào khiến bạn xúc động nhất?',
      hint: 'Kể lại một chi tiết nhỏ bạn vẫn nhớ như in.'
    },
    {
      id: 'h50',
      category: 'healing',
      depth: 'Sâu sắc',
      text: 'Trong mắt bạn, khoảnh khắc nào đối phương trông đáng thương và cần được ôm ấp nhất?',
      hint: 'Nói ra để đối phương biết họ luôn được bạn nhìn thấy.'
    },
    {
      id: 'h51',
      category: 'healing',
      depth: 'Nhẹ nhàng',
      text: 'Điều gì ở sự hài hước hoặc ngây ngô của đối phương luôn có thể kéo tâm trạng bạn từ đáy đi lên?',
      hint: 'Một câu đùa hay biểu cảm nào của họ khiến bạn không nhịn được cười?'
    },
    {
      id: 'h52',
      category: 'healing',
      depth: 'Sâu sắc',
      text: 'Có lần nào sau một trận cãi vã, cách đối phương làm hòa lại khiến bạn thấy yêu họ nhiều hơn cả trước lúc cãi nhau không?',
      hint: 'Điều gì ở cách làm hòa đó chạm vào trái tim bạn?'
    },
    {
      id: 'h53',
      category: 'healing',
      depth: 'Sâu sắc',
      text: 'Nếu phải cảm ơn số phận vì đã sắp đặt cho hai ta gặp nhau vào đúng thời điểm đó, bạn nghĩ vì sao thời điểm ấy lại hoàn hảo?',
      hint: 'Gặp sớm hơn hay muộn hơn liệu hai ta có còn hiểu nhau như bây giờ?'
    },
    {
      id: 'h54',
      category: 'healing',
      depth: 'Nhẹ nhàng',
      text: 'Bạn thích cảm giác nắm tay đối phương vào thời điểm nào nhất: lúc sang đường, lúc đi dạo trời lạnh, hay lúc ngồi yên trên xe?',
      hint: 'Chi tiết nhỏ nhưng đầy ấm áp.'
    },
    {
      id: 'h55',
      category: 'healing',
      depth: 'Sâu sắc',
      text: 'Có nỗi buồn cũ từ thời thơ ấu hoặc quá khứ nào mà bạn thấy dịu đi rất nhiều kể từ khi có đối phương bước vào đời?',
      hint: 'Sự hiện diện đúng người có sức chữa lành kỳ diệu.'
    },
    {
      id: 'h56',
      category: 'healing',
      depth: 'Nhẹ nhàng',
      text: 'Món ăn nào chỉ cần ăn cùng đối phương thì dù bình dân đến mấy bạn vẫn thấy ngon hơn mọi nhà hàng sang trọng?',
      hint: 'Nhắc tên món đó ra để hôm nào đi ăn lại nhé!'
    },
    {
      id: 'h57',
      category: 'healing',
      depth: 'Sâu sắc',
      text: 'Điều gì ở cách đối phương kiên nhẫn lắng nghe những câu chuyện dài dòng của bạn khiến bạn thấy mình thật đặc biệt?',
      hint: 'Được ai đó lắng nghe trọn vẹn là món quà hiếm có nhất.'
    },
    {
      id: 'h58',
      category: 'healing',
      depth: 'Sâu sắc',
      text: 'Lần gần nhất bạn cảm thấy trái tim mình hoàn toàn bình yên, không chút lo âu nào khi ở cạnh đối phương là khi nào?',
      hint: 'Hai bạn lúc đó đang làm gì?'
    },
    {
      id: 'h59',
      category: 'healing',
      depth: 'Nhẹ nhàng',
      text: 'Nếu bạn có thể đặt tên cho chương tình yêu hiện tại của hai ta như tên một bộ phim, bạn sẽ đặt tên gì?',
      hint: 'Một cái tên thật tình và đúng chất của hai bạn.'
    },
    {
      id: 'h60',
      category: 'healing',
      depth: 'Sâu sắc',
      text: 'Điều gì ở lòng tốt hoặc sự chân thành của đối phương khiến bạn luôn tin tưởng họ dù thế giới ngoài kia nhiều hoài nghi?',
      hint: 'Nói để đối phương biết sự tử tế của họ luôn được trân trọng.'
    },
    {
      id: 'h61',
      category: 'healing',
      depth: 'Sâu sắc',
      text: 'Có lần nào bạn từng giận bản thân mình rất nhiều, nhưng đối phương lại dịu dàng ôm bạn và nói "không sao đâu"?',
      hint: 'Cảm giác nhẹ nhõm lúc đó thế nào?'
    },
    {
      id: 'h62',
      category: 'healing',
      depth: 'Nhẹ nhàng',
      text: 'Một cuộc trò chuyện thâu đêm nào của hai ta mà đến giờ nghĩ lại bạn vẫn thấy ấm áp lạ thường?',
      hint: 'Hai người đã nói về chuyện gì trong đêm đó?'
    },
    {
      id: 'h63',
      category: 'healing',
      depth: 'Sâu sắc',
      text: 'Bạn cảm thấy đối phương đã giúp bạn mở lòng và bớt phòng thủ với cuộc sống như thế nào?',
      hint: 'So sánh bản thân bạn trước và sau khi yêu người này.'
    },
    {
      id: 'h64',
      category: 'healing',
      depth: 'Sâu sắc',
      text: 'Khi hai người ở xa nhau vài ngày, điều đầu tiên bạn nhớ về đối phương thường là gì?',
      hint: 'Hơi ấm, tiếng cười, hay cảm giác quen thuộc mỗi tối?'
    },
    {
      id: 'h65',
      category: 'healing',
      depth: 'Nhẹ nhàng',
      text: 'Có hành động vụng về nào của đối phương khi cố gắng làm bạn vui khiến bạn thấy đáng yêu đến mức muốn tan chảy?',
      hint: 'Sự chân thành đôi khi nằm ở chính sự vụng về đó!'
    },
    {
      id: 'h66',
      category: 'healing',
      depth: 'Sâu sắc',
      text: 'Nếu hôm nay đối phương đang mệt mỏi đến mức không muốn cố gắng nữa, bạn sẽ nói điều gì để họ thấy họ vẫn đủ tốt rồi?',
      hint: 'Nói trực tiếp với đối phương như một lời vỗ về.'
    },
    {
      id: 'h67',
      category: 'healing',
      depth: 'Nhẹ nhàng',
      text: 'Khoảnh khắc bình dị nào trong tuần vừa qua bên đối phương đã âm thầm làm bạn vui cả ngày?',
      hint: 'Đôi khi chỉ là một ánh nhìn hay một tin nhắn bất ngờ.'
    },
    {
      id: 'h68',
      category: 'healing',
      depth: 'Sâu sắc',
      text: 'Bạn trân trọng sự cố gắng thầm lặng nào nhất của đối phương trong công việc hoặc cuộc sống dạo gần đây?',
      hint: 'Cho họ biết rằng bạn luôn nhìn thấy nỗ lực của họ.'
    },
    {
      id: 'h69',
      category: 'healing',
      depth: 'Sâu sắc',
      text: 'Điều gì ở mối quan hệ này khiến bạn cảm thấy đây là nơi bạn không cần phải đeo bất kỳ chiếc mặt nạ nào?',
      hint: 'Được là chính mình là cảm giác tự do lớn nhất trong tình yêu.'
    },
    {
      id: 'h70',
      category: 'healing',
      depth: 'Nhẹ nhàng',
      text: 'Nếu chọn một khoảnh khắc của hai ta để làm kỷ niệm đẹp nhất năm nay, bạn sẽ chọn ngày nào?',
      hint: 'Kể lại điều làm ngày hôm đó tỏa sáng.'
    },
    {
      id: 'h71',
      category: 'healing',
      depth: 'Sâu sắc',
      text: 'Có khi nào bạn cảm thấy chỉ cần nhìn thấy đối phương bình an và khỏe mạnh là mọi áp lực của bạn đều nhẹ đi một nửa?',
      hint: 'Khi yêu sâu, hạnh phúc của người kia trở thành bình yên của mình.'
    },
    {
      id: 'h72',
      category: 'healing',
      depth: 'Sâu sắc',
      text: 'Trong tất cả những lời hứa đối phương từng nói với bạn, lời hứa nào khiến bạn cảm thấy ấm lòng nhất mỗi khi nhớ lại?',
      hint: 'Nhắc lại để cả hai cùng giữ gìn lời hứa đó.'
    },
    {
      id: 'h73',
      category: 'healing',
      depth: 'Nhẹ nhàng',
      text: 'Tiếng cười của đối phương lúc nào khiến bạn thấy hạnh phúc nhất?',
      hint: 'Có phải khi chính bạn là người làm họ bật cười không?'
    },
    {
      id: 'h74',
      category: 'healing',
      depth: 'Sâu sắc',
      text: 'Bạn cảm thấy đối phương đã dạy cho bạn cách tha thứ và bao dung hơn như thế nào?',
      hint: 'Kể về một lần hai người cùng chọn dịu dàng thay vì hơn thua.'
    },
    {
      id: 'h75',
      category: 'healing',
      depth: 'Nhẹ nhàng',
      text: 'Có đồ vật nhỏ nào (chiếc áo, móc khóa, tấm vé xem phim...) bạn vẫn giữ kỹ vì nó gắn với đối phương không?',
      hint: 'Kể câu chuyện phía sau món kỷ vật đó.'
    },
    {
      id: 'h76',
      category: 'healing',
      depth: 'Sâu sắc',
      text: 'Nếu một người lạ hỏi bạn "Yêu người ngồi đối diện có cảm giác thế nào?", bạn sẽ miêu tả bằng 3 tính từ nào?',
      hint: 'Chọn 3 từ đúng nhất với trái tim bạn lúc này.'
    },
    {
      id: 'h77',
      category: 'healing',
      depth: 'Sâu sắc',
      text: 'Lần nào bạn nhận ra rằng đối phương hiểu những lúc bạn mệt ngay cả khi bạn cố cười và nói "mình ổn"?',
      hint: 'Có một người đọc được nỗi buồn sau nụ cười thật sự rất quý.'
    },
    {
      id: 'h78',
      category: 'healing',
      depth: 'Nhẹ nhàng',
      text: 'Bạn thích nhất điều gì trong cách đối phương chăm sóc những chi tiết nhỏ cho bạn (gạt chân chống xe, nhường miếng ngon, đi phía ngoài đường...)?',
      hint: 'Gọi tên hành động nhỏ mà bạn luôn âm thầm để ý.'
    },
    {
      id: 'h79',
      category: 'healing',
      depth: 'Sâu sắc',
      text: 'Có nỗi sợ nào về tuổi tác, tương lai hay cô đơn đã biến mất kể từ khi có đối phương nắm tay bạn đi cùng?',
      hint: 'Chia sẻ cảm giác vững chãi mà người ấy mang lại.'
    },
    {
      id: 'h80',
      category: 'healing',
      depth: 'Nhẹ nhàng',
      text: 'Chuyến đi chơi hoặc buổi hẹn đầu tiên của hai ta còn chi tiết hài hước nào mà đến giờ bạn vẫn nhớ như mới hôm qua?',
      hint: 'Kể lại theo góc nhìn của riêng bạn xem đối phương có nhớ giống không!'
    },
    {
      id: 'h81',
      category: 'healing',
      depth: 'Sâu sắc',
      text: 'Khi bạn nhìn lại phiên bản của hai đứa lúc mới yêu so với bây giờ, điều gì khiến bạn tự hào nhất về hành trình hai ta đã đi qua?',
      hint: 'Những sóng gió đã vượt qua chính là minh chứng đẹp nhất.'
    },
    {
      id: 'h82',
      category: 'healing',
      depth: 'Sâu sắc',
      text: 'Có một lời khen sâu sắc nào về nhân cách hoặc trái tim của đối phương mà bạn chưa từng nói đủ rõ cho họ nghe?',
      hint: 'Hãy nói trọn vẹn ngay bây giờ.'
    },
    {
      id: 'h83',
      category: 'healing',
      depth: 'Nhẹ nhàng',
      text: 'Cảm giác nằm nghe mưa hoặc xem một bộ phim chán ngắt nhưng có đối phương ngồi cạnh đối với bạn có gì đặc biệt?',
      hint: 'Đi đâu hay làm gì không quan trọng bằng đi cùng ai.'
    },
    {
      id: 'h84',
      category: 'healing',
      depth: 'Sâu sắc',
      text: 'Bạn cảm thấy mình đã trở nên mạnh mẽ hơn hay mềm mại hơn kể từ ngày yêu đối phương — và bạn thích sự thay đổi đó không?',
      hint: 'Tình yêu đẹp thường giúp ta vừa vững vàng hơn vừa dịu dàng hơn.'
    },
    {
      id: 'h85',
      category: 'healing',
      depth: 'Sâu sắc',
      text: 'Nếu đêm nay hai ta đặt hết mọi áp lực công việc và điện thoại sang một bên, bạn chỉ muốn cảm ơn đối phương vì điều giản dị nào nhất?',
      hint: 'Đôi khi chỉ cần "Cảm ơn vì đã ở đây".'
    },
    {
      id: 'h86',
      category: 'healing',
      depth: 'Nhẹ nhàng',
      text: 'Có biểu cảm nào của đối phương lúc tập trung làm việc, lái xe hay nấu ăn khiến bạn thấy cực kỳ đáng tin cậy?',
      hint: 'Miêu tả ánh nhìn của bạn lúc ngắm họ.'
    },
    {
      id: 'h87',
      category: 'healing',
      depth: 'Sâu sắc',
      text: 'Điều gì ở cách đối phương tôn trọng cảm xúc của bạn khiến bạn luôn cảm thấy mình có giá trị?',
      hint: 'Sự tôn trọng là nền móng bền nhất của mọi tình yêu.'
    },
    {
      id: 'h88',
      category: 'healing',
      depth: 'Nhẹ nhàng',
      text: 'Nếu được chọn một ngày trong năm để "tôn vinh đối phương" và chiều họ vô điều kiện, bạn sẽ tổ chức ngày đó thế nào?',
      hint: 'Vẽ ra một ngày trọn vẹn theo đúng sở thích của người ấy.'
    },
    {
      id: 'h89',
      category: 'healing',
      depth: 'Sâu sắc',
      text: 'Lần nào bạn cảm thấy tình yêu của đối phương dành cho bạn không ồn ào, không phô trương nhưng lại sâu sắc đến mức khiến bạn lặng người?',
      hint: 'Những yêu thương thầm lặng luôn ở lại lâu nhất.'
    },
    {
      id: 'h90',
      category: 'healing',
      depth: 'Sâu sắc',
      text: 'Có điều gì bạn từng ước được nghe từ gia đình hoặc quá khứ nhưng cuối cùng lại được nghe từ chính đối phương?',
      hint: 'Một câu nói có thể chữa lành cả nhiều năm đợi chờ.'
    },
    {
      id: 'h91',
      category: 'healing',
      depth: 'Nhẹ nhàng',
      text: 'Giữa hàng nghìn người ngoài kia, điều kỳ diệu nhỏ nào khiến bạn thấy hai ta thật sự có duyên với nhau?',
      hint: 'Một sự trùng hợp đáng nhớ của hai bạn.'
    },
    {
      id: 'h92',
      category: 'healing',
      depth: 'Sâu sắc',
      text: 'Khi bạn bị cả thế giới hiểu lầm, bạn tin rằng đối phương sẽ là người đứng cạnh bạn đến cùng chứ? Vì sao?',
      hint: 'Nói ra niềm tin bạn đặt ở người ngồi trước mặt.'
    },
    {
      id: 'h93',
      category: 'healing',
      depth: 'Nhẹ nhàng',
      text: 'Kỷ niệm đi dưới mưa, đi đêm hoặc bị lạc đường nào cùng đối phương lại hóa thành một trong những lần vui nhất?',
      hint: 'Những sự cố bất ngờ thường tạo nên kỷ niệm khó quên.'
    },
    {
      id: 'h94',
      category: 'healing',
      depth: 'Sâu sắc',
      text: 'Nếu hôm nay là ngày cuối cùng của năm, nhìn lại tất cả những gì đã xảy ra, bạn muốn nói câu gì với đối phương trước khi sang năm mới?',
      hint: 'Một lời tổng kết ấm áp từ trái tim.'
    },
    {
      id: 'h95',
      category: 'healing',
      depth: 'Sâu sắc',
      text: 'Điều gì ở đối phương khiến bạn luôn cảm thấy dù ngoài kia có bão giông, về đến bên họ là mọi thứ đều sẽ ổn?',
      hint: 'Gọi tên cảm giác "nhà" mà họ mang lại cho bạn.'
    },
    {
      id: 'h96',
      category: 'healing',
      depth: 'Nhẹ nhàng',
      text: 'Có câu nói nào của bạn mà đối phương nhớ mãi rồi hay lặp lại theo cách rất dễ thương không?',
      hint: 'Cả hai chắc hẳn đã có hẳn một "từ điển ngôn ngữ riêng"!'
    },
    {
      id: 'h97',
      category: 'healing',
      depth: 'Sâu sắc',
      text: 'Bạn muốn đối phương biết rằng họ không cần phải hoàn hảo để được bạn yêu — cụ thể là khuyết điểm đáng yêu nào của họ mà bạn vẫn thương?',
      hint: 'Yêu cả những mảnh ghép chưa hoàn hảo mới là yêu thật.'
    },
    {
      id: 'h98',
      category: 'healing',
      depth: 'Sâu sắc',
      text: 'Khoảnh khắc nào trong buổi tối hôm nay khiến bạn cảm thấy hai ta vừa xích lại gần nhau thêm một chút?',
      hint: 'Chia sẻ cảm giác của bạn ngay lúc này.'
    },
    {
      id: 'h99',
      category: 'healing',
      depth: 'Nhẹ nhàng',
      text: 'Nếu được gửi một lời chúc thật dịu dàng cho "đứa trẻ bên trong" của đối phương, bạn sẽ nói gì?',
      hint: 'Ai trong chúng ta cũng có một đứa trẻ cần được vỗ về.'
    },
    {
      id: 'h100',
      category: 'healing',
      depth: 'Sâu sắc',
      text: 'Nếu chỉ còn được nói một câu duy nhất để đối phương nhớ mãi về tình yêu của bạn dành cho họ, bạn sẽ nói câu nào?',
      hint: 'Nói thật chậm và nhìn thẳng vào mắt nhau.'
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
    },
    {
      id: 's41',
      category: 'spark',
      depth: 'Rất khó nói',
      text: 'Khoảnh khắc đối phương bước ra từ phòng tắm hoặc lúc vừa mới thức dậy còn ngái ngủ có sức hút với bạn ở điểm nào nhất?',
      hint: 'Vẻ tự nhiên không phòng bị đôi khi lại quyến rũ nhất.'
    },
    {
      id: 's42',
      category: 'spark',
      depth: 'Sâu sắc',
      text: 'Bạn thích cảm giác đối phương chủ động kéo eo, vuốt tóc, hay khẽ chạm vào gáy của bạn hơn?',
      hint: 'Chọn cử chỉ khiến bạn rùng mình nhẹ vì rung động.'
    },
    {
      id: 's43',
      category: 'spark',
      depth: 'Rất khó nói',
      text: 'Có một nơi bất ngờ nào trong nhà hoặc trong chuyến du lịch mà bạn từng thầm nghĩ "ước gì hai đứa hôn nhau ngay ở đây" không?',
      hint: 'Thú nhận thật nhé — hoặc uống phạt ly!'
    },
    {
      id: 's44',
      category: 'spark',
      depth: 'Nhẹ nhàng',
      text: 'Mùi hương nào trên người đối phương (nước hoa, dầu gội, hay mùi da thịt tự nhiên) khiến bạn chỉ muốn dụi mặt vào mãi không thôi?',
      hint: 'Kể rõ cảm giác mỗi lần ngửi thấy mùi hương đó.'
    },
    {
      id: 's45',
      category: 'spark',
      depth: 'Rất khó nói',
      text: 'Trong những lúc hai người thân mật nhất, âm thanh hoặc lời nói nhỏ nào của đối phương khiến bạn bị cuốn hút mạnh nhất?',
      hint: 'Đừng ngại chia sẻ điều khiến cảm xúc bạn dâng trào.'
    },
    {
      id: 's46',
      category: 'spark',
      depth: 'Sâu sắc',
      text: 'Giữa một nụ hôn bất ngờ khi đang nói chuyện bình thường và một nụ hôn chậm rãi sau ánh nhìn rất lâu, kiểu nào làm tim bạn đập loạn hơn?',
      hint: 'Giải thích vì sao kiểu đó lại "hạ gục" bạn.'
    },
    {
      id: 's47',
      category: 'spark',
      depth: 'Rất khó nói',
      text: 'Bạn từng có lần nào cố tình mặc một bộ đồ hoặc xịt một mùi hương riêng chỉ với mục đích duy nhất là khiến đối phương không rời mắt được chưa?',
      hint: 'Và kết quả hôm đó có đúng như bạn mong đợi không?'
    },
    {
      id: 's48',
      category: 'spark',
      depth: 'Nhẹ nhàng',
      text: 'Nếu chấm điểm độ ngọt ngào khi ôm của đối phương trên thang 10, bạn cho mấy điểm và họ có thể làm gì để lên 11 điểm?',
      hint: 'Một gợi ý nhỏ cho cái ôm ngay sau lượt bài này!'
    },
    {
      id: 's49',
      category: 'spark',
      depth: 'Rất khó nói',
      text: 'Có điều gì trong chuyện gần gũi của hai ta mà bạn muốn diễn ra chậm rãi và kéo dài màn dạo đầu hơn nữa không?',
      hint: 'Nói thật nhịp độ khiến bạn cảm thấy trọn vẹn nhất.'
    },
    {
      id: 's50',
      category: 'spark',
      depth: 'Sâu sắc',
      text: 'Khoảnh khắc nào khi đối phương ghen nhẹ hoặc hơi chiếm hữu lại bất ngờ khiến bạn thấy họ cực kỳ quyến rũ?',
      hint: 'Một chút chiếm hữu tinh tế đôi khi lại rất cuốn.'
    },
    {
      id: 's51',
      category: 'spark',
      depth: 'Rất khó nói',
      text: 'Nếu hai ta chơi trò "1 đêm không dùng điện thoại, chỉ có ánh đèn vàng và hai ly rượu", hoạt động đầu tiên bạn muốn làm là gì?',
      hint: 'Chia sẻ khung cảnh trong đầu bạn ngay lúc này.'
    },
    {
      id: 's52',
      category: 'spark',
      depth: 'Nhẹ nhàng',
      text: 'Kiểu đụng chạm công khai (PDA) nào khiến bạn thấy vừa tinh tế vừa xao xuyến nhất khi đi cùng đối phương ra ngoài?',
      hint: 'Đan ngón tay, khoác tay, đặt tay lên eo, hay hôn nhẹ lên má?'
    },
    {
      id: 's53',
      category: 'spark',
      depth: 'Rất khó nói',
      text: 'Bạn có từng bị cuốn hút bởi đôi tay, bờ vai, xương quai xanh hay ánh mắt của đối phương đến mức quên mất họ đang nói gì không?',
      hint: 'Khai thật lần mất tập trung gần nhất của bạn!'
    },
    {
      id: 's54',
      category: 'spark',
      depth: 'Sâu sắc',
      text: 'Điều gì ở đối phương khiến bạn luôn cảm thấy mình thật hấp dẫn và được khao khát khi ở bên họ?',
      hint: 'Ánh mắt ngắm nhìn hay lời khen bất ngờ của họ?'
    },
    {
      id: 's55',
      category: 'spark',
      depth: 'Rất khó nói',
      text: 'Giữa buổi sáng sớm lười biếng trên giường và đêm khuya tĩnh lặng có chút men rượu, thời điểm nào bạn thích gần gũi đối phương nhất?',
      hint: 'Vì sao thời điểm đó lại mang lại cảm giác khác biệt?'
    },
    {
      id: 's56',
      category: 'spark',
      depth: 'Nhẹ nhàng',
      text: 'Nếu hai ta đang xem phim ở nhà nhưng bạn thật ra chỉ muốn ôm hôn đối phương, bạn thường làm dấu hiệu gì trước?',
      hint: 'Nép sát vào vai, nghịch ngón tay, hay nhìn chằm chằm?'
    },
    {
      id: 's57',
      category: 'spark',
      depth: 'Rất khó nói',
      text: 'Có kiểu hôn nào (hôn cổ, hôn tay, hôn trán, hôn sâu...) mà bạn thích nhưng đối phương vẫn ít làm cho bạn nhất?',
      hint: 'Bật mí ngay để đối phương cập nhật "menu" nhé!'
    },
    {
      id: 's58',
      category: 'spark',
      depth: 'Sâu sắc',
      text: 'Lần gần nhất bạn cảm thấy "sức hút hóa học" giữa hai ta bùng lên mạnh mẽ như hồi mới yêu là trong hoàn cảnh nào?',
      hint: 'Kể lại khoảnh khắc làm tim bạn đập nhanh đó.'
    },
    {
      id: 's59',
      category: 'spark',
      depth: 'Rất khó nói',
      text: 'Bạn thích đối phương khen bạn theo kiểu dịu dàng lãng mạn hay khen trực diện đầy táo bạo khi chỉ có hai người?',
      hint: 'Thử đọc một câu mẫu bạn muốn nghe nhất!'
    },
    {
      id: 's60',
      category: 'spark',
      depth: 'Nhẹ nhàng',
      text: 'Trong tất cả các trang phục đối phương từng mặc trước mặt bạn, bộ nào là "vũ khí sát thương" mạnh nhất trong mắt bạn?',
      hint: 'Sơ mi, váy ôm, đồ ngủ rộng, hay áo phông đơn giản ở nhà?'
    },
    {
      id: 's61',
      category: 'spark',
      depth: 'Rất khó nói',
      text: 'Có một ý tưởng hẹn hò riêng tư hơi "hư" hoặc mới lạ nào bạn từng đọc/xem thấy và muốn thử cùng đối phương một lần không?',
      hint: 'Nói thật đi — biết đâu người kia cũng đang nghĩ y hệt!'
    },
    {
      id: 's62',
      category: 'spark',
      depth: 'Sâu sắc',
      text: 'Khi đối phương đứng rất gần bạn đến mức chỉ cách vài centimet nhưng chưa hôn ngay, cảm giác hồi hộp trong bạn lúc đó thế nào?',
      hint: 'Khoảng dừng 3 giây trước nụ hôn luôn là lúc tim đập nhanh nhất.'
    },
    {
      id: 's63',
      category: 'spark',
      depth: 'Rất khó nói',
      text: 'Bạn có thích việc hai người đôi lúc đổi vai — người bình thường hay dịu dàng lại trở nên chủ động và quyết liệt hơn không?',
      hint: 'Sự bất ngờ luôn làm cảm xúc bùng nổ hơn.'
    },
    {
      id: 's64',
      category: 'spark',
      depth: 'Nhẹ nhàng',
      text: 'Nếu bạn được chọn một từ tiếng Việt mô tả đúng nhất sức hút của đối phương, bạn sẽ chọn từ nào: cuốn, ngọt, ngoan, sắc, hay gây nghiện?',
      hint: 'Giải thích vì sao từ đó lại hợp với họ đến vậy.'
    },
    {
      id: 's65',
      category: 'spark',
      depth: 'Rất khó nói',
      text: 'Có điều gì khi thân mật có thể vô tình làm bạn tụt cảm xúc ngay lập tức mà đối phương nên tránh không?',
      hint: 'Chia sẻ thật khéo để hai người luôn hòa hợp nhất.'
    },
    {
      id: 's66',
      category: 'spark',
      depth: 'Sâu sắc',
      text: 'Giữa việc đối phương nắm tay kéo bạn đi giữa phố đêm và việc họ ôm chặt bạn trong thang máy vắng người, cảnh nào làm bạn rung động hơn?',
      hint: 'Cảnh nào giống thước phim tình cảm trong đầu bạn hơn?'
    },
    {
      id: 's67',
      category: 'spark',
      depth: 'Rất khó nói',
      text: 'Bạn có từng giả vờ lạnh hoặc mệt chỉ để được đối phương ôm sát và ủ ấm không?',
      hint: 'Một chiêu "nhõng nhẽo" kinh điển nhưng chưa bao giờ hết hiệu quả!'
    },
    {
      id: 's68',
      category: 'spark',
      depth: 'Sâu sắc',
      text: 'Nếu đêm nay hai ta cùng đi du lịch ở một phòng khách sạn có ban công nhìn ra biển hoặc núi, bạn muốn tối đầu tiên ở đó diễn ra ra sao?',
      hint: 'Tưởng tượng chi tiết từ lúc hoàng hôn đến khuya nhé.'
    },
    {
      id: 's69',
      category: 'spark',
      depth: 'Rất khó nói',
      text: 'Cử chỉ tinh nghịch hoặc trêu ghẹo nào của đối phương khiến bạn vừa hơi ngại vừa thấy cực kỳ thích thú?',
      hint: 'Thú nhận thật nhé — đừng giấu!'
    },
    {
      id: 's70',
      category: 'spark',
      depth: 'Nhẹ nhàng',
      text: 'Bạn thích đối phương để kiểu tóc, màu son hay phụ kiện nào nhất mỗi khi hai người đi hẹn hò buổi tối?',
      hint: 'Nói rõ gu thẩm mỹ của bạn cho người kia biết.'
    },
    {
      id: 's71',
      category: 'spark',
      depth: 'Rất khó nói',
      text: 'Khi đối phương nhìn bạn từ đầu đến chân với nụ cười nửa miệng đầy ẩn ý, phản ứng thật của bạn là ngại ngùng quay đi hay nhìn thẳng thách thức lại?',
      hint: 'Thử đối mắt với nhau 5 giây xem sao!'
    },
    {
      id: 's72',
      category: 'spark',
      depth: 'Sâu sắc',
      text: 'Có một động tác nhỏ nào khi đối phương đang lái xe, rót rượu, hay cài nút áo lại vô tình làm bạn thấy họ cực kỳ cuốn hút?',
      hint: 'Những khoảnh khắc tự nhiên luôn có ma lực kỳ lạ.'
    },
    {
      id: 's73',
      category: 'spark',
      depth: 'Rất khó nói',
      text: 'Nếu bạn có thể gửi một tin nhắn "hơi táo bạo" vào lúc 11 giờ đêm khi hai người không ở cạnh nhau, bạn sẽ nhắn câu gì?',
      hint: 'Đọc thử tin nhắn đó lên ngay bây giờ!'
    },
    {
      id: 's74',
      category: 'spark',
      depth: 'Nhẹ nhàng',
      text: 'Bạn thích cảm giác được đối phương hôn chào buổi sáng hay hôn chúc ngủ ngon hơn?',
      hint: 'Hay là cả hai đều không thể thiếu?'
    },
    {
      id: 's75',
      category: 'spark',
      depth: 'Rất khó nói',
      text: 'Trong chuyện gần gũi, điều gì khiến bạn thấy tin tưởng và thả lỏng hoàn toàn khi ở bên đối phương?',
      hint: 'Sự dịu dàng, lắng nghe cảm xúc hay cách họ luôn hỏi ý kiến bạn?'
    },
    {
      id: 's76',
      category: 'spark',
      depth: 'Sâu sắc',
      text: 'Có lúc nào bạn chỉ muốn bỏ hết mọi lịch trình cuối tuần để hai đứa ở lì trong phòng cùng nhau cả ngày không ra khỏi cửa?',
      hint: 'Một ngày "trốn thế giới" lý tưởng của bạn sẽ có những gì?'
    },
    {
      id: 's77',
      category: 'spark',
      depth: 'Rất khó nói',
      text: 'Bạn thích sự gần gũi có thêm chút hương vị của rượu vang/cocktail hay hoàn toàn tỉnh táo để cảm nhận rõ từng giây phút hơn?',
      hint: 'Chia sẻ cảm giác thật của bạn khi có chút men nhẹ.'
    },
    {
      id: 's78',
      category: 'spark',
      depth: 'Nhẹ nhàng',
      text: 'Một cái ôm kiểu nào từ đối phương khiến bạn thấy mình bé nhỏ và được yêu chiều nhất?',
      hint: 'Ôm nhấc bổng, ôm trọn từ phía sau, hay ôm nằm gọn trong lòng?'
    },
    {
      id: 's79',
      category: 'spark',
      depth: 'Rất khó nói',
      text: 'Có điều gì đối phương từng làm một lần rất tình cờ khi thân mật khiến bạn nhớ mãi nhưng lại ngại không dám bảo họ làm lại?',
      hint: 'Nói ra đêm nay để không phải tiếc nữa nhé!'
    },
    {
      id: 's80',
      category: 'spark',
      depth: 'Sâu sắc',
      text: 'Khi đi du lịch cùng nhau, khoảnh khắc nào khiến bạn thấy hai ta giống một cặp đôi trong phim lãng mạn nhất?',
      hint: 'Nhắc lại cảnh phim đẹp nhất của hai bạn.'
    },
    {
      id: 's81',
      category: 'spark',
      depth: 'Rất khó nói',
      text: 'Bạn thích được đối phương chạm vào tay, lưng, eo hay gương mặt nhiều nhất khi hai người ngồi sát nhau như lúc này?',
      hint: 'Thử nói ra và xem đối phương có làm ngay không!'
    },
    {
      id: 's82',
      category: 'spark',
      depth: 'Nhẹ nhàng',
      text: 'Nếu hai ta đang đi dưới trời mưa bất chợt và ướt nhẹ, bạn muốn chạy thật nhanh tìm chỗ trú hay dừng lại ôm hôn một cái cho lãng mạn?',
      hint: 'Độ "mộng mơ" của bạn đang ở mức nào?'
    },
    {
      id: 's83',
      category: 'spark',
      depth: 'Rất khó nói',
      text: 'Điều gì ở sự tương tác cơ thể giữa hai ta mà bạn thấy ngày càng ăn ý hơn theo thời gian?',
      hint: 'Sự hiểu nhau không cần lời luôn là điều kỳ diệu nhất.'
    },
    {
      id: 's84',
      category: 'spark',
      depth: 'Sâu sắc',
      text: 'Có khi nào bạn đang rất bận nhưng chỉ nhận được một tấm ảnh selfie hoặc giọng nói của đối phương là lập tức muốn gặp họ ngay lập tức?',
      hint: 'Tấm ảnh hay đoạn ghi âm kiểu gì dễ khiến bạn "đứng hình" nhất?'
    },
    {
      id: 's85',
      category: 'spark',
      depth: 'Rất khó nói',
      text: 'Nếu phải bí mật chấm điểm mức độ "hòa hợp" giữa hai ta lúc ở riêng từ 1 đến 10, bạn cho mấy điểm và muốn nâng lên bằng cách nào?',
      hint: 'Thành thật để cùng nhau chạm mốc 10/10 nhé!'
    },
    {
      id: 's86',
      category: 'spark',
      depth: 'Nhẹ nhàng',
      text: 'Bạn thích cảm giác được đối phương cài dây an toàn, chỉnh lại cổ áo, hay lau vết bẩn ở khóe miệng cho mình nhất?',
      hint: 'Những cử chỉ chạm nhẹ nhưng khiến tim mềm nhũn.'
    },
    {
      id: 's87',
      category: 'spark',
      depth: 'Rất khó nói',
      text: 'Có lần nào bạn đang ngồi gần đối phương và cố ý thử xem mất bao lâu họ mới không chịu nổi mà kéo bạn lại hôn không?',
      hint: 'Thú nhận trò "thả thính" ngầm của bạn đi!'
    },
    {
      id: 's88',
      category: 'spark',
      depth: 'Sâu sắc',
      text: 'Khi hai người ở trong một không gian tối dịu chỉ có ánh nến hoặc đèn ngủ, điều gì khiến bạn thấy cuốn hút nhất ở đối phương?',
      hint: 'Ánh mắt phản chiếu ánh đèn hay giọng nói trầm ấm?'
    },
    {
      id: 's89',
      category: 'spark',
      depth: 'Rất khó nói',
      text: 'Bạn có từng muốn thử một trò chơi cặp đôi táo bạo hơn nữa sau bộ bài này vào một cuối tuần chỉ có hai người không?',
      hint: 'Gợi ý thử ý tưởng bạn đang nghĩ đến!'
    },
    {
      id: 's90',
      category: 'spark',
      depth: 'Nhẹ nhàng',
      text: 'Nếu đối phương mặc áo của bạn (hoặc bạn mặc áo rộng của đối phương), bạn thấy hình ảnh đó đáng yêu hay quyến rũ hơn?',
      hint: 'Nói thật cảm nhận của bạn khi nhìn thấy cảnh đó.'
    },
    {
      id: 's91',
      category: 'spark',
      depth: 'Rất khó nói',
      text: 'Trong một buổi tối hẹn hò hoàn hảo, điều gì là "chất xúc tác" mạnh nhất với bạn: một bữa ăn ngon, vài ly rượu vang, nhạc hay, hay cuộc trò chuyện sâu?',
      hint: 'Xếp thứ tự ưu tiên từ cao nhất đến thấp nhất nhé.'
    },
    {
      id: 's92',
      category: 'spark',
      depth: 'Sâu sắc',
      text: 'Khoảnh khắc đối phương ghé sát và khẽ gọi đúng tên bạn bằng giọng rất trầm hoặc rất mềm thường làm bạn có cảm giác thế nào?',
      hint: 'Đôi khi chỉ một tiếng gọi tên thôi cũng đủ xao xuyến.'
    },
    {
      id: 's93',
      category: 'spark',
      depth: 'Rất khó nói',
      text: 'Bạn có từng tưởng tượng ra một đêm kỷ niệm đặc biệt chỉ có hoa, nến, rượu và hai người mà chưa từng kể cho đối phương nghe không?',
      hint: 'Kể thử để đối phương biết đường chuẩn bị bất ngờ!'
    },
    {
      id: 's94',
      category: 'spark',
      depth: 'Nhẹ nhàng',
      text: 'Cảm giác tựa đầu lên ngực đối phương nghe tiếng nhịp tim đập đều đặn mang lại cho bạn cảm xúc gì?',
      hint: 'Bình yên, rung động, hay chỉ muốn ngủ quên luôn ở đó?'
    },
    {
      id: 's95',
      category: 'spark',
      depth: 'Rất khó nói',
      text: 'Nếu tối nay được đổi luật 10 phút: đối phương phải lắng nghe và thực hiện mọi mong muốn lãng mạn nhẹ nhàng của bạn, bạn sẽ muốn gì đầu tiên?',
      hint: 'Đừng lãng phí 10 phút quyền lực này nhé!'
    },
    {
      id: 's96',
      category: 'spark',
      depth: 'Sâu sắc',
      text: 'Điều gì khiến bạn vẫn cảm thấy rung động và hồi hộp mỗi khi gặp lại đối phương dù hai người đã quen nhau lâu rồi?',
      hint: 'Bí mật giữ lửa nằm ngay trong câu trả lời này.'
    },
    {
      id: 's97',
      category: 'spark',
      depth: 'Rất khó nói',
      text: 'Bạn thích cảm giác một nụ hôn bất ngờ khi hai người vừa cãi nhau xong làm hòa hay một nụ hôn thật êm lúc đang vui vẻ?',
      hint: 'Nụ hôn làm hòa có sức mạnh kỳ diệu cỡ nào với bạn?'
    },
    {
      id: 's98',
      category: 'spark',
      depth: 'Nhẹ nhàng',
      text: 'Trong khoảnh khắc hiện tại ngay lúc này, trên thang điểm 10, bạn đang muốn ôm hoặc hôn đối phương ở mức mấy điểm?',
      hint: 'Trả lời thật lòng — nếu trên 8 điểm thì đừng ngồi yên nữa!'
    },
    {
      id: 's99',
      category: 'spark',
      depth: 'Rất khó nói',
      text: 'Có điều gì ở sức hút của đối phương mà bạn tin rằng dù 5 năm hay 10 năm nữa bạn vẫn sẽ còn mê mẩn như hôm nay?',
      hint: 'Nói cho họ biết điểm quyến rũ bền bỉ nhất của họ.'
    },
    {
      id: 's100',
      category: 'spark',
      depth: 'Rất khó nói',
      text: 'Nếu khép lại trò chơi ngay sau lá bài này, điều đầu tiên bạn muốn làm cùng đối phương là gì — nói thật không được ngại!',
      hint: 'Không nói được thì uống hết ly rượu trên tay nhé!'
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
