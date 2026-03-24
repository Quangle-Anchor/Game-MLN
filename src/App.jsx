import { useMemo, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import './App.css';

const TRACK_ROWS = [
  [1, 2, 3, 4, 5, 6, 7, 8],
  [16, 15, 14, 13, 12, 11, 10, 9],
  [17, 18, 19, 20, 21, 22, 23, 24],
];

const TRACK_LENGTH = 24;

const SPECIALS = {
  4: 'speed',
  7: 'swap',
  11: 'lag',
  14: 'steal',
  18: 'gift',
  21: 'speed',
  23: 'swap',
};

const SPECIAL_ICON = {
  speed: '⚡',
  swap: '⟳',
  lag: '❗',
  steal: '⚔',
  gift: '🎁',
};

const PLAYERS_TEMPLATE = [
  { id: 1, name: 'Ngựa Anh', flag: '🇬🇧', piece: '🐎', color: '#1f4f9a', position: 1 },
  { id: 2, name: 'Ngựa Mỹ', flag: '🇺🇸', piece: '🐎', color: '#a63224', position: 1 },
  { id: 3, name: 'Ngựa Nhật', flag: '🇯🇵', piece: '🐎', color: '#1f1f1f', position: 1 },
  { id: 4, name: 'Ngựa Việt Nam', flag: '🇻🇳', piece: '🐎', color: '#b11f25', position: 1 },
];

const TRIVIA = [
  {
    question: 'Vì sao cách mạng công nghiệp là bước phát triển nhảy vọt về chất?',
    options: [
      'A. Vì tăng số lượng lao động',
      'B. Vì thay đổi công cụ sản xuất đơn giản',
      'C. Vì làm biến đổi toàn diện sản xuất và xã hội',
      'D. Vì tăng diện tích sản xuất',
    ],
    answer: 'C. Vì làm biến đổi toàn diện sản xuất và xã hội',
  },
  {
    question: 'Điểm khác biệt chính của CNH hiện đại là gì?',
    options: [
      'A. Dựa vào lao động thủ công',
      'B. Dựa vào công nghệ cao và số hóa',
      'C. Dựa vào nông nghiệp',
      'D. Dựa vào tài nguyên thiên nhiên',
    ],
    answer: 'B. Dựa vào công nghệ cao và số hóa',
  },
  {
    question: 'CNH là điều kiện để xây dựng CNXH vì:',
    options: [
      'A. Tăng dân số',
      'B. Tạo cơ sở vật chất – kỹ thuật',
      'C. Tăng xuất khẩu',
      'D. Tăng tiêu dùng',
    ],
    answer: 'B. Tạo cơ sở vật chất – kỹ thuật',
  },
  {
    question: 'CNH có thể tách rời HĐH không?',
    options: [
      'A. Có',
      'B. Không',
      'C. Chỉ trong nông nghiệp',
      'D. Chỉ trong công nghiệp',
    ],
    answer: 'B. Không',
  },
  {
    question: 'Vì sao CNH–HĐH mang tính “toàn diện”?',
    options: [
      'A. Chỉ liên quan công nghiệp',
      'B. Chỉ liên quan nông nghiệp',
      'C. Bao trùm mọi lĩnh vực kinh tế – xã hội',
      'D. Chỉ liên quan xuất khẩu',
    ],
    answer: 'C. Bao trùm mọi lĩnh vực kinh tế – xã hội',
  },
  {
    question: 'Yếu tố quan trọng nhất của CNH–HĐH là:',
    options: [
      'A. Dân số',
      'B. Năng suất lao động',
      'C. Diện tích đất',
      'D. Khí hậu',
    ],
    answer: 'B. Năng suất lao động',
  },
  {
    question: 'Công nghệ số đóng vai trò gì?',
    options: [
      'A. Không quan trọng',
      'B. Là động lực chính',
      'C. Chỉ hỗ trợ nhỏ',
      'D. Chỉ dùng trong giải trí',
    ],
    answer: 'B. Là động lực chính',
  },
  {
    question: 'CNH là quá trình chuyển đổi:',
    options: [
      'A. Từ nông nghiệp sang dịch vụ',
      'B. Từ thủ công sang sản xuất hiện đại',
      'C. Từ xuất khẩu sang nhập khẩu',
      'D. Từ đô thị sang nông thôn',
    ],
    answer: 'B. Từ thủ công sang sản xuất hiện đại',
  },
  {
    question: 'Lao động thủ công trong CNH:',
    options: [
      'A. Biến mất hoàn toàn',
      'B. Giữ vai trò chính',
      'C. Giảm vai trò',
      'D. Không thay đổi',
    ],
    answer: 'C. Giảm vai trò',
  },
  {
    question: 'Các nước đi sau rút ngắn CNH nhờ:',
    options: [
      'A. Tăng dân số',
      'B. Sao chép lao động',
      'C. Tiếp thu công nghệ',
      'D. Giảm sản xuất',
    ],
    answer: 'C. Tiếp thu công nghệ',
  },
  {
    question: 'Không CNH–HĐH sẽ dẫn đến:',
    options: [
      'A. Phát triển nhanh',
      'B. Tụt hậu',
      'C. Tăng xuất khẩu',
      'D. Tăng việc làm',
    ],
    answer: 'B. Tụt hậu',
  },
  {
    question: 'CNH–HĐH là tất yếu vì:',
    options: [
      'A. Ý muốn chính phủ',
      'B. Xu hướng toàn cầu hóa',
      'C. Do dân số tăng',
      'D. Do khí hậu',
    ],
    answer: 'B. Xu hướng toàn cầu hóa',
  },
  {
    question: 'CNH liên quan quốc phòng vì:',
    options: [
      'A. Tăng dân số',
      'B. Kinh tế mạnh → quốc phòng mạnh',
      'C. Tăng nhập khẩu',
      'D. Giảm chi tiêu',
    ],
    answer: 'B. Kinh tế mạnh → quốc phòng mạnh',
  },
  {
    question: 'Kinh tế nông nghiệp thuần túy:',
    options: [
      'A. Phát triển nhanh',
      'B. Năng suất cao',
      'C. Năng suất thấp',
      'D. Hiện đại',
    ],
    answer: 'C. Năng suất thấp',
  },
  {
    question: 'CNH giúp nâng cao vị thế quốc tế vì:',
    options: [
      'A. Tăng dân số',
      'B. Tăng tiêu dùng',
      'C. Tăng sức mạnh kinh tế',
      'D. Tăng nhập khẩu',
    ],
    answer: 'C. Tăng sức mạnh kinh tế',
  },
  {
    question: 'CNH giải quyết việc làm bằng cách:',
    options: [
      'A. Giảm lao động',
      'B. Tạo ngành nghề mới',
      'C. Đóng cửa kinh tế',
      'D. Giảm sản xuất',
    ],
    answer: 'B. Tạo ngành nghề mới',
  },
  {
    question: 'Nước chậm CNH dễ:',
    options: [
      'A. Tự chủ hơn',
      'B. Phụ thuộc',
      'C. Giàu nhanh',
      'D. Không ảnh hưởng',
    ],
    answer: 'B. Phụ thuộc',
  },
  {
    question: 'Chỉ CNH mà không HĐH sẽ:',
    options: [
      'A. Phát triển nhanh',
      'B. Lạc hậu',
      'C. Hiện đại',
      'D. Ổn định',
    ],
    answer: 'B. Lạc hậu',
  },
  {
    question: 'Lực lượng sản xuất quan trọng vì:',
    options: [
      'A. Không ảnh hưởng',
      'B. Quyết định năng suất',
      'C. Chỉ lý thuyết',
      'D. Không liên quan',
    ],
    answer: 'B. Quyết định năng suất',
  },
  {
    question: 'Nhân lực chất lượng cao giúp:',
    options: [
      'A. Giảm sản xuất',
      'B. Tiếp thu công nghệ',
      'C. Giảm công nghệ',
      'D. Không ảnh hưởng',
    ],
    answer: 'B. Tiếp thu công nghệ',
  },
  {
    question: 'Chuyển dịch cơ cấu kinh tế là:',
    options: [
      'A. Tùy chọn',
      'B. Tất yếu',
      'C. Không cần',
      'D. Sai hướng',
    ],
    answer: 'B. Tất yếu',
  },
  {
    question: 'Nông nghiệp chiếm tỷ trọng lớn sẽ:',
    options: [
      'A. Giàu nhanh',
      'B. Trì trệ',
      'C. Hiện đại',
      'D. Không đổi',
    ],
    answer: 'B. Trì trệ',
  },
  {
    question: 'Thể chế kinh tế cần hoàn thiện để:',
    options: [
      'A. Tăng rủi ro',
      'B. Ổn định và phát triển',
      'C. Giảm cạnh tranh',
      'D. Đóng cửa',
    ],
    answer: 'B. Ổn định và phát triển',
  },
  {
    question: 'Công nghiệp và dịch vụ:',
    options: [
      'A. Độc lập',
      'B. Đối lập',
      'C. Hỗ trợ nhau',
      'D. Không liên quan',
    ],
    answer: 'C. Hỗ trợ nhau',
  },
  {
    question: 'Công nghệ số giúp:',
    options: [
      'A. Làm chậm phát triển',
      'B. Tăng tốc chuyển dịch',
      'C. Không ảnh hưởng',
      'D. Giảm hiệu quả',
    ],
    answer: 'B. Tăng tốc chuyển dịch',
  },
  {
    question: 'Không cải cách quản lý sẽ:',
    options: [
      'A. Thành công',
      'B. Thất bại',
      'C. Không ảnh hưởng',
      'D. Tăng trưởng nhanh',
    ],
    answer: 'B. Thất bại',
  },
  {
    question: 'Hội nhập là xu thế vì:',
    options: [
      'A. Ý thích',
      'B. Toàn cầu hóa',
      'C. Dân số',
      'D. Khí hậu',
    ],
    answer: 'B. Toàn cầu hóa',
  },
  {
    question: 'Lợi ích hội nhập:',
    options: [
      'A. Đóng cửa',
      'B. Mở rộng thị trường',
      'C. Giảm cạnh tranh',
      'D. Giảm phát triển',
    ],
    answer: 'B. Mở rộng thị trường',
  },
  {
    question: 'Hội nhập là cơ hội & thách thức vì:',
    options: [
      'A. Không có rủi ro',
      'B. Có cạnh tranh cao',
      'C. Không thay đổi',
      'D. Chỉ có lợi',
    ],
    answer: 'B. Có cạnh tranh cao',
  },
  {
    question: 'Đóng cửa kinh tế sẽ:',
    options: [
      'A. Phát triển nhanh',
      'B. Bị cô lập',
      'C. Hiện đại hóa',
      'D. Tăng xuất khẩu',
    ],
    answer: 'B. Bị cô lập',
  },
  {
    question: 'Một quốc gia thu hút nhiều FDI nhưng chủ yếu làm gia công, lắp ráp. Điều này dẫn đến hệ quả nào lớn nhất?',
    options: [
      'A. Tăng nhanh năng suất lao động',
      'B. Tăng giá trị gia tăng nội địa',
      'C. Phụ thuộc vào công nghệ nước ngoài',
      'D. Tự chủ hoàn toàn về kinh tế',
    ],
    answer: 'C. Phụ thuộc vào công nghệ nước ngoài',
  },
  {
    question: 'Một quốc gia giàu tài nguyên nhưng không đầu tư vào giáo dục và công nghệ sẽ dễ rơi vào tình trạng nào?',
    options: [
      'A. Phát triển bền vững',
      'B. Lời nguyền tài nguyên',
      'C. Kinh tế tri thức',
      'D. Công nghiệp hóa nhanh',
    ],
    answer: 'B. Lời nguyền tài nguyên',
  },
  {
    question: 'Trong bối cảnh toàn cầu hóa, điều gì là yếu tố quyết định năng lực cạnh tranh quốc gia?',
    options: [
      'A. Diện tích lãnh thổ',
      'B. Dân số đông',
      'C. Trình độ khoa học - công nghệ',
      'D. Tài nguyên thiên nhiên',
    ],
    answer: 'C. Trình độ khoa học - công nghệ',
  },
  {
    question: 'Một quốc gia tập trung phát triển công nghiệp nhưng không cải cách quản lý kinh tế sẽ dẫn đến:',
    options: [
      'A. Hiệu quả cao',
      'B. Tăng trưởng ổn định',
      'C. Kém hiệu quả, trì trệ',
      'D. Phát triển bền vững',
    ],
    answer: 'C. Kém hiệu quả, trì trệ',
  },
  {
    question: 'Việc chuyển dịch từ nông nghiệp sang công nghiệp và dịch vụ nhằm mục tiêu chính là:',
    options: [
      'A. Giảm dân số',
      'B. Tăng năng suất lao động',
      'C. Tăng diện tích đất',
      'D. Giảm công nghệ',
    ],
    answer: 'B. Tăng năng suất lao động',
  },
  {
    question: 'Nếu một quốc gia không tham gia hội nhập kinh tế quốc tế, điều gì dễ xảy ra nhất?',
    options: [
      'A. Phát triển nhanh hơn',
      'B. Bị cô lập và tụt hậu',
      'C. Tăng xuất khẩu',
      'D. Tăng đầu tư nước ngoài',
    ],
    answer: 'B. Bị cô lập và tụt hậu',
  },
  {
    question: 'Một quốc gia đầu tư mạnh vào giáo dục STEM và công nghệ số đang hướng tới mô hình nào?',
    options: [
      'A. Kinh tế nông nghiệp',
      'B. Kinh tế công nghiệp truyền thống',
      'C. Kinh tế tri thức',
      'D. Kinh tế đóng',
    ],
    answer: 'C. Kinh tế tri thức',
  },
  {
    question: 'Tại sao chuyển đổi số lại giúp rút ngắn quá trình CNH-HĐH?',
    options: [
      'A. Vì giảm lao động',
      'B. Vì tăng chi phí',
      'C. Vì tăng tốc đổi mới và năng suất',
      'D. Vì giảm công nghệ',
    ],
    answer: 'C. Vì tăng tốc đổi mới và năng suất',
  },
  {
    question: 'Một quốc gia có lực lượng lao động đông nhưng thiếu kỹ năng sẽ gặp vấn đề gì?',
    options: [
      'A. Tăng năng suất',
      'B. Thu hút công nghệ cao',
      'C. Năng suất thấp',
      'D. Tăng cạnh tranh',
    ],
    answer: 'C. Năng suất thấp',
  },
  {
    question: 'Khi hội nhập sâu, doanh nghiệp trong nước phải đối mặt với:',
    options: [
      'A. Ít cạnh tranh hơn',
      'B. Không thay đổi',
      'C. Áp lực cạnh tranh cao',
      'D. Giảm đổi mới',
    ],
    answer: 'C. Áp lực cạnh tranh cao',
  },
  {
    question: 'Một quốc gia phát triển công nghệ nhưng bỏ qua yếu tố con người sẽ:',
    options: [
      'A. Thành công bền vững',
      'B. Phát triển không bền vững',
      'C. Tăng năng suất ngay',
      'D. Không ảnh hưởng',
    ],
    answer: 'B. Phát triển không bền vững',
  },
  {
    question: 'Vai trò của thể chế kinh tế trong CNH-HĐH là:',
    options: [
      'A. Không quan trọng',
      'B. Tạo môi trường phát triển',
      'C. Chỉ hỗ trợ nhỏ',
      'D. Làm chậm phát triển',
    ],
    answer: 'B. Tạo môi trường phát triển',
  },
];

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function shuffleArray(input) {
  const list = [...input];
  for (let i = list.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = list[i];
    list[i] = list[j];
    list[j] = temp;
  }
  return list;
}

function buildCells() {
  return TRACK_ROWS.flat().map((value) => ({
    id: value,
    type: SPECIALS[value] || 'normal',
  }));
}

function GameBoard() {
  const cells = useMemo(buildCells, []);
  const [players, setPlayers] = useState(PLAYERS_TEMPLATE);
  const [currentPlayer, setCurrentPlayer] = useState(0);
  const [round, setRound] = useState(1);
  const [diceValue, setDiceValue] = useState(1);
  const [isRolling, setIsRolling] = useState(false);
  const [hasRolled, setHasRolled] = useState(false);
  const [winner, setWinner] = useState('');
  const [status, setStatus] = useState('LƯỢT HIỆN TẠI: VÒNG 1 (Ngựa Anh)');
  const [answerState, setAnswerState] = useState('neutral');
  const [trivia, setTrivia] = useState(null);
  const [questionDeck, setQuestionDeck] = useState(() => shuffleArray(TRIVIA));
  const [keepTurnAfterTrivia, setKeepTurnAfterTrivia] = useState(false);

  const active = players[currentPlayer];

  const stepMove = async (playerIndex, delta, startPosition, interval = 240) => {
    const direction = Math.sign(delta);
    const steps = Math.abs(delta);
    let finalPosition = startPosition;

    for (let step = 0; step < steps; step += 1) {
      await delay(interval);
      finalPosition = Math.max(1, Math.min(TRACK_LENGTH, finalPosition + direction));

      setPlayers((prev) => {
        const next = prev.map((player) => ({ ...player }));
        next[playerIndex].position = finalPosition;
        return next;
      });
    }

    return finalPosition;
  };

  const nextTurn = () => {
    setHasRolled(false);
    setCurrentPlayer((prev) => {
      const next = (prev + 1) % PLAYERS_TEMPLATE.length;
      if (next === 0) {
        setRound((r) => r + 1);
      }
      return next;
    });
  };

  const openTrivia = (cellId) => {
    let sourceDeck = questionDeck;
    if (sourceDeck.length === 0) {
      sourceDeck = shuffleArray(TRIVIA);
    }

    const [randomQuestion, ...restDeck] = sourceDeck;
    if (!randomQuestion) {
      return;
    }

    setQuestionDeck(restDeck);
    setTrivia({ ...randomQuestion, cellId, options: shuffleArray(randomQuestion.options) });
  };

  const applyCellEffect = async (playerIndex, landedCellId) => {
    const type = SPECIALS[landedCellId];

    if (!type) {
      setKeepTurnAfterTrivia(false);
      setAnswerState('neutral');
      setStatus(`Đã vào ô ${landedCellId}. Hãy trả lời câu hỏi để tiếp tục.`);
      openTrivia(landedCellId);
      return;
    }

    if (type === 'speed') {
      setAnswerState('neutral');
      setStatus('Ô tia sét: tăng tốc +3 bước.');
      const after = await stepMove(playerIndex, 3, landedCellId, 180);
      if (after >= TRACK_LENGTH) {
        setWinner(players[playerIndex].name);
        setStatus(`${players[playerIndex].name} đã về đích và chiến thắng.`);
        return;
      }
      setKeepTurnAfterTrivia(false);
      openTrivia(after);
      return;
    }

    if (type === 'lag') {
      setAnswerState('neutral');
      setStatus('Ô chấm than: lùi lại -2 bước.');
      const after = await stepMove(playerIndex, -2, landedCellId, 180);
      setKeepTurnAfterTrivia(false);
      openTrivia(after);
      return;
    }

    if (type === 'swap') {
      setAnswerState('neutral');
      setStatus('Ô đổi chỗ: hoán đổi vị trí với người đang dẫn đầu.');
      let afterSwapPosition = landedCellId;

      setPlayers((prev) => {
        const next = prev.map((player) => ({ ...player }));
        const me = next[playerIndex];

        const opponentIndexes = next
          .map((player, idx) => ({ idx, pos: player.position }))
          .filter((entry) => entry.idx !== playerIndex)
          .sort((a, b) => b.pos - a.pos);

        const leader = opponentIndexes[0];
        if (leader) {
          const temp = me.position;
          me.position = next[leader.idx].position;
          next[leader.idx].position = temp;
        }

        afterSwapPosition = me.position;

        return next;
      });
      await delay(280);
      setKeepTurnAfterTrivia(false);
      openTrivia(afterSwapPosition);
      return;
    }

    if (type === 'steal') {
      setAnswerState('neutral');
      setStatus('Ô đấu kiếm: bạn +2 bước, đối thủ gần nhất -2 bước.');
      let victimIndex = -1;

      setPlayers((prev) => {
        const next = prev.map((player) => ({ ...player }));
        const me = next[playerIndex];

        const nearestOpponent = next
          .map((player, idx) => ({ idx, dist: Math.abs(player.position - me.position) }))
          .filter((entry) => entry.idx !== playerIndex)
          .sort((a, b) => a.dist - b.dist)[0];

        if (nearestOpponent) {
          victimIndex = nearestOpponent.idx;
        }

        return next;
      });

      const after = await stepMove(playerIndex, 2, landedCellId, 180);

      if (victimIndex >= 0) {
        setPlayers((prev) => {
          const next = prev.map((player) => ({ ...player }));
          next[victimIndex].position = Math.max(1, next[victimIndex].position - 2);
          return next;
        });
      }

      setKeepTurnAfterTrivia(false);
      openTrivia(after);
      return;
    }

    if (type === 'gift') {
      setAnswerState('neutral');
      setStatus('Ô quà tặng: nhận lượt đổ lại ngay lập tức.');
      setKeepTurnAfterTrivia(true);
      openTrivia(landedCellId);
      return;
    }
  };

  const rollDice = async () => {
    if (winner || hasRolled || isRolling || trivia) {
      return;
    }

    setHasRolled(true);
    setIsRolling(true);

    const roll = Math.floor(Math.random() * 6) + 1;
    setDiceValue(roll);
    setAnswerState('neutral');
    setStatus(`${players[currentPlayer].name} đổ được ${roll}. Đang di chuyển...`);

    const currentPosition = players[currentPlayer].position;
    const allowed = Math.max(0, Math.min(roll, TRACK_LENGTH - currentPosition));
    const landed = await stepMove(currentPlayer, allowed, currentPosition, 220);

    setIsRolling(false);

    if (landed >= TRACK_LENGTH) {
      setWinner(players[currentPlayer].name);
      setStatus(`${players[currentPlayer].name} đã về đích và chiến thắng.`);
      return;
    }

    await applyCellEffect(currentPlayer, landed);
  };

  const answerTrivia = (selected) => {
    if (!trivia) {
      return;
    }

    const correct = selected === trivia.answer;
    if (correct) {
      setAnswerState('correct');
      setStatus('Trả lời đúng. Hoàn thành lượt chơi.');
    } else {
      setAnswerState('wrong');
      setStatus('Trả lời sai. Lùi lại 1 bước.');
      setPlayers((prev) => {
        const next = prev.map((player) => ({ ...player }));
        next[currentPlayer].position = Math.max(1, next[currentPlayer].position - 1);
        return next;
      });
    }

    setTrivia(null);
    if (keepTurnAfterTrivia) {
      setKeepTurnAfterTrivia(false);
      setHasRolled(false);
      setStatus(correct ? 'Trả lời đúng. Bạn được đổ lại ngay.' : 'Trả lời sai, nhưng vẫn được đổ lại theo ô quà tặng.');
      return;
    }

    nextTurn();
  };

  const resetGame = () => {
    setPlayers(PLAYERS_TEMPLATE);
    setCurrentPlayer(0);
    setRound(1);
    setDiceValue(1);
    setIsRolling(false);
    setHasRolled(false);
    setWinner('');
    setStatus('LƯỢT HIỆN TẠI: VÒNG 1 (Ngựa Anh)');
    setAnswerState('neutral');
    setTrivia(null);
    setQuestionDeck(shuffleArray(TRIVIA));
    setKeepTurnAfterTrivia(false);
  };

  return (
    <div className="game-page">
      <header className="browser-bar">
        <div className="tabs-row">
          <span className="tab active">CUỘC ĐUA CÔNG NGHIỆP HÓA</span>
          <span className="tab">Câu hỏi</span>
          <span className="tab">Phiên chơi</span>
        </div>
        <nav className="top-nav" aria-label="Thanh điều hướng">
          <a href="#">TRANG CHỦ</a>
          <a href="#">LUẬT CHƠI</a>
          <a href="#">BẢNG XẾP HẠNG</a>
        </nav>
      </header>

      <section className="board-wrap">
        <div className="ribbon-title">
          <h1>CUỘC ĐUA CÔNG NGHIỆP HÓA</h1>
          <p>ĐƯỜNG ĐUA CÔNG NGHIỆP HÓA</p>
        </div>

        <div className="board-controls">
          <p className="turn-label">
            LƯỢT HIỆN TẠI: VÒNG {round} ({active.name})
          </p>
          <motion.button
            className={`roll-btn ${!hasRolled && !isRolling && !trivia && !winner ? 'pulse' : ''}`}
            onClick={rollDice}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.96 }}
            animate={!hasRolled && !isRolling && !trivia && !winner ? { scale: [1, 1.05, 1] } : { scale: 1 }}
            transition={{ duration: 1.2, repeat: !hasRolled && !isRolling && !trivia && !winner ? Infinity : 0 }}
          >
            {isRolling ? 'ĐANG ĐỔ...' : 'ĐỔ XÚC XẮC'}
          </motion.button>
          <motion.button className="reset-btn" onClick={resetGame} whileHover={{ y: -2 }} whileTap={{ scale: 0.96 }}>
            CHƠI LẠI
          </motion.button>
        </div>

        <div className="status-row">
          <div className="dice-zone">
            <motion.div
              className={`dice3d ${isRolling ? 'rolling' : ''}`}
              animate={
                isRolling
                  ? { rotateX: [0, 180, 360], rotateY: [0, 240, 520], rotateZ: [0, 90, 180] }
                  : { rotateX: -18, rotateY: 26, rotateZ: 0 }
              }
              transition={{ duration: 0.95, ease: 'easeInOut' }}
            >
              <div className="face front">{diceValue}</div>
              <div className="face back">{diceValue}</div>
              <div className="face right">{diceValue}</div>
              <div className="face left">{diceValue}</div>
              <div className="face top">{diceValue}</div>
              <div className="face bottom">{diceValue}</div>
            </motion.div>
          </div>
          <motion.p
            className={`status-text ${answerState === 'correct' ? 'status-correct' : ''} ${answerState === 'wrong' ? 'status-wrong' : ''}`}
            key={winner ? `winner-${winner}` : status}
            initial={{ opacity: 0.3 }}
            animate={{ opacity: 1 }}
          >
            {winner ? `Người chiến thắng: ${winner}` : status}
          </motion.p>
        </div>

        <LayoutGroup>
          <div className="path-board" role="list" aria-label="Đường đua uốn lượn">
            <div className="s-track row-bottom" />
            <div className="s-track row-mid" />
            <div className="s-track row-top" />

            <div className="path-sign start">BẮT ĐẦU</div>
            <div className="path-sign finish">VỀ ĐÍCH</div>

            {cells.map((cell) => {
              const playersOnCell = players.filter((player) => player.position === cell.id);

              return (
                <motion.div
                  key={cell.id}
                  role="listitem"
                  className={`cell cell-${cell.id} ${cell.type !== 'normal' ? `special ${cell.type}` : ''}`}
                  whileHover={{ y: -3, scale: 1.02 }}
                >
                  <span className="cell-number">{cell.id}</span>
                  {cell.type !== 'normal' && <span className="cell-icon">{SPECIAL_ICON[cell.type]}</span>}

                  <div className="piece-stack">
                    {playersOnCell.map((player, index) => (
                      <motion.span
                        key={player.id}
                        layoutId={`player-token-${player.id}`}
                        className="piece"
                        style={{
                          borderColor: player.color,
                          left: `${index * 10}px`,
                          bottom: `${-index * 8}px`,
                          zIndex: index + 1,
                        }}
                        title={player.name}
                        transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                      >
                        {player.piece}{player.flag}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </LayoutGroup>
      </section>

      <AnimatePresence>
        {trivia && (
          <motion.div className="modal-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div
              className="trivia-modal"
              initial={{ opacity: 0, y: 26, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.96 }}
              transition={{ duration: 0.25 }}
            >
              <h2>Câu hỏi tại ô {trivia.cellId}</h2>
              <p>{trivia.question}</p>
              <div className="option-list">
                {trivia.options.map((option) => (
                  <motion.button key={option} onClick={() => answerTrivia(option)} whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
                    {option}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default GameBoard;
