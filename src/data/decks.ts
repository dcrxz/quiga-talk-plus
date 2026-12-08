import { CardStage, DepthType, GroupType, LanguageType, TalkCard } from '@/types/quiga';

const STAGES: CardStage[] = ['Spark', 'Explore', 'Reflect', 'Connect', 'Closing'];

const QUESTION_BANK: Record<
  LanguageType,
  Record<DepthType, Record<GroupType, string[]>>
> = {
  English: {
    'Light & Playful': {
      Friends: [
        'What is the most oddly specific hill you are willing to die on?',
        'If our friend group had to survive a zombie apocalypse, who gets eliminated first and why?',
        'What is a tiny everyday inconvenience that disproportionately ruins your mood?',
        'Which fictional character reminds you most of someone in this room?',
        'What is one ridiculous bucket-list item we should actually do together this year?',
      ],
      Couples: [
        'What was your very first unfiltered impression of me before we started dating?',
        'If we swapped phones for 24 hours, what app or search history would surprise me most?',
        'What is a weird habit of mine that you secretly find endearing?',
        'If we could teleport anywhere for dinner tonight with zero budget limit, where are we going?',
        'What is a playful tradition we should invent just for the two of us?',
      ],
      Family: [
        'What is a family story that gets slightly more exaggerated every time it is told?',
        'Who in our family would win on a reality survival show, and who would quit on day one?',
        'What was the funniest misunderstanding we ever had at a family gathering?',
        'If our family had an official motto printed on a crest, what would it say?',
        'What is one meal or snack from our kitchen that nobody outside the family understands?',
      ],
      Team: [
        'What is the most unexpected skill you had before joining this team?',
        'If our current project were a movie genre, what would it be and who plays the lead?',
        'What is your go-to snack or ritual when a deadline is breathing down your neck?',
        'Which workplace jargon phrase do you secretly wish we could ban forever?',
        'If we had a team mascot on our desk, what would it be and why?',
      ],
      Solo: [
        'What small thing made you genuinely laugh out loud this past week?',
        'If today had a soundtrack title, what would you name the track?',
        'What is a hobby or rabbit hole you want to explore purely for fun, with zero productivity goal?',
        'Which version of your younger self would be most impressed by your current routine?',
        'What is one effortless treat you can give yourself before the week ends?',
      ],
    },
    'Warm & Nostalgic': {
      Friends: [
        'What is a memory of us that instantly puts you in a good mood whenever it crosses your mind?',
        'Which season or year of our friendship felt like a turning point?',
        'What song, smell, or place immediately takes you back to when we first became close?',
        'When was a time one of us showed up when it really mattered?',
        'Ten years from now, what do you hope we still laugh about from this chapter of our lives?',
      ],
      Couples: [
        'What is a small, ordinary moment between us that you hope you never forget?',
        'When did you first realize that being with me felt like home?',
        'What is one thing we used to do early in our relationship that you miss doing?',
        'How have we grown gentler or wiser together over the past year?',
        'What is a quiet dream for our future that makes you smile whenever you picture it?',
      ],
      Family: [
        'What is your favorite childhood memory from a regular weekend at home?',
        'Which family tradition or holiday ritual holds the warmest place in your memory?',
        'What is a lesson someone in our family taught you without ever saying it out loud?',
        'What object or photo in our home carries the richest story behind it?',
        'What is one family memory you want to make sure future generations keep alive?',
      ],
      Team: [
        'What was a project or win on this team that made you genuinely proud to be part of it?',
        'Who on this team helped you early on in a way you still appreciate?',
        'What is a messy problem we solved together that turned out better than expected?',
        'How has the way we collaborate improved since we first started working together?',
        'What is one culture habit on our team that you hope we never lose as we grow?',
      ],
      Solo: [
        'What is a simple childhood joy that you still carry in your personality today?',
        'Which past version of yourself deserves a quiet thank-you for getting you here?',
        'What place you have visited still feels like a refuge when you close your eyes?',
        'What is an old piece of advice that only started making sense recently?',
        'What moment from the past year do you want to bottle up and keep?',
      ],
    },
    'Deep & Honest': {
      Friends: [
        'What is something you have been carrying quietly lately that you haven’t had space to share?',
        'Where in your life right now do you feel the biggest gap between how things look and how they feel?',
        'What kind of friend do you need most in this current season of your life?',
        'What is a fear or insecurity you have outgrown—or are actively trying to outgrow?',
        'What is one thing you appreciate about our friendship that we rarely say out loud?',
      ],
      Couples: [
        'When do you feel most deeply seen and understood by me?',
        'Is there a topic or worry you have been tiptoeing around because you didn’t want to burden me?',
        'How can I love or support you better when you are overwhelmed?',
        'What part of yourself do you feel safest expressing only when we are alone?',
        'What promise do we want to renew to each other for the months ahead?',
      ],
      Family: [
        'What is something you wish we talked about more openly as a family?',
        'When have you felt proudest of who someone in this room has become?',
        'What is an unspoken expectation in our family that we should release or rethink?',
        'How can we better show up for each other during stressful seasons?',
        'What is one thing you want everyone here to know they are forgiven or appreciated for?',
      ],
      Team: [
        'What is one bottleneck or unspoken friction slowing us down that we should fix honestly?',
        'When do you feel most energized—and most drained—by the work we are doing right now?',
        'What kind of feedback helps you grow without feeling defensive?',
        'Where could we trust each other more instead of double-checking everything?',
        'What would make the next 90 days feel genuinely meaningful for you here?',
      ],
      Solo: [
        'What are you currently tolerating in your life that is quietly draining your energy?',
        'If you stopped trying to prove anything to anyone, what would you change tomorrow?',
        'What emotion have you been avoiding sitting with lately, and what is it trying to tell you?',
        'Where are you being harder on yourself than you would ever be on a close friend?',
        'What is one honest boundary or commitment you want to honor starting today?',
      ],
    },
  },
  한국어: {
    'Light & Playful': {
      Friends: [
        '사소하지만 절대 양보할 수 없는 나만의 고집이 있다면 무엇인가요?',
        '우리 중 좀비 아포칼립스에서 가장 먼저 탈락할 것 같은 사람과 그 이유는?',
        '하루 기분을 은근히 망치는 가장 사소한 불편함은 무엇인가요?',
        '이 자리에 있는 사람 중 영화나 드라마 캐릭터와 가장 닮은 사람은 누구인가요?',
        '올해 안에 우리가 꼭 같이 해보고 싶은 엉뚱한 버킷리스트가 있다면?',
      ],
      Couples: [
        '우리가 사귀기 전, 나에 대한 첫인상은 솔직히 어땠나요?',
        '하루 동안 서로의 휴대폰을 바꾼다면 가장 놀랄 만한 앱이나 검색 기록은?',
        '내가 가진 이상한 습관 중 은근히 귀엽다고 느끼는 점이 있다면?',
        '예산 걱정 없이 오늘 밤 어디든 순간이동해서 저녁을 먹을 수 있다면 어디로 갈까요?',
        '우리 둘만의 장난스러운 기념일이나 루틴을 하나 만든다면 무엇일까요?',
      ],
      Family: [
        '우리 가족 모임에서 이야기할 때마다 조금씩 과장되는 전설의 에피소드는?',
        '무인도 서바이벌에 나가면 끝까지 살아남을 가족과 첫날 포기할 가족은?',
        '가족끼리 겪었던 가장 웃겼던 오해나 해프닝은 무엇이었나요?',
        '우리 가족의 공식 가훈을 티셔츠에 새긴다면 어떤 문장이 어울릴까요?',
        '우리 집 식탁에서만 통하는 독특한 음식 조합이나 간식이 있다면?',
      ],
      Team: [
        '이 팀에 합류하기 전 가지고 있던 가장 의외의 재능이나 경력은 무엇인가요?',
        '지금 진행 중인 프로젝트를 영화 장르로 비유한다면 무엇이고, 주인공은 누구일까요?',
        '마감이 코앞으로 다가왔을 때 꼭 찾는 나만의 간식이나 루틴은?',
        '회사에서 가장 없애고 싶은 유행어나 비즈니스 용어가 있다면?',
        '우리 팀 책상 위에 마스코트를 하나 둔다면 어떤 모양일까요?',
      ],
      Solo: [
        '지난 일주일 동안 나를 진짜 소리 내어 웃게 만든 작은 일은 무엇이었나요?',
        '오늘 하루에 배경음악 제목을 붙인다면 어떤 이름이 어울릴까요?',
        '생산성이나 목표 없이 오직 재미로만 파고들어 보고 싶은 취미가 있다면?',
        '어린 시절의 내가 지금의 내 일상을 본다면 가장 신기해할 부분은 무엇일까요?',
        '이번 주가 끝나기 전에 나에게 선물하고 싶은 소소한 휴식은 무엇인가요?',
      ],
    },
    'Warm & Nostalgic': {
      Friends: [
        '문득 떠올리기만 해도 기분이 좋아지는 우리들의 추억은 무엇인가요?',
        '우리 우정에서 가장 큰 전환점이 되었다고 느끼는 시기는 언제였나요?',
        '우리가 처음 친해졌던 시절을 바로 떠올리게 하는 노래나 장소가 있다면?',
        '상대방이 결정적인 순간에 곁을 지켜주어 고마웠던 기억은 언제인가요?',
        '10년 뒤에도 우리가 지금 이 시절을 떠올리며 웃을 이야기는 무엇일까요?',
      ],
      Couples: [
        '평범한 일상이었지만 평생 잊고 싶지 않은 우리 둘만의 순간은 언제인가요?',
        '나와 함께 있는 시간이 비로소 ‘집처럼 편안하다’고 느낀 첫 순간은?',
        '연애 초반에 자주 했지만 요즘은 뜸해진 것 중 다시 하고 싶은 일이 있다면?',
        '지난 1년 동안 우리가 함께 성장했거나 더 깊어졌다고 느낀 부분은 무엇인가요?',
        '상상만 해도 미소가 지어지는 우리 미래의 소박한 장면이 있다면?',
      ],
      Family: [
        '어린 시절 주말 풍경 중 가장 따뜻하게 남아 있는 기억은 무엇인가요?',
        '우리 가족만의 명절이나 기념일 문화 중 가장 소중하게 느끼는 것은?',
        '가족 중 누군가가 말 대신 행동으로 가르쳐준 삶의 지혜가 있다면?',
        '집 안에 있는 물건이나 사진 중 가장 깊은 이야기가 담긴 것은 무엇인가요?',
        '앞으로도 우리 가족이 꼭 이어갔으면 하는 추억이나 약속은 무엇인가요?',
      ],
      Team: [
        '이 팀의 일원이라서 진심으로 뿌듯했던 순간이나 프로젝트는 무엇이었나요?',
        '초반에 적응할 때 큰 도움을 주었던 동료와 그 기억을 나눈다면?',
        '함께 머리를 맞대어 예상보다 훨씬 멋지게 해결했던 문제는 무엇이었나요?',
        '처음 함께 일할 때와 비교해 지금 우리의 협업 방식에서 가장 좋아진 점은?',
        '팀이 더 커지더라도 절대 잃지 않았으면 하는 우리만의 좋은 문화는 무엇인가요?',
      ],
      Solo: [
        '어린 시절 좋아했던 것 중 지금의 내 성격에도 여전히 남아 있는 모습은?',
        '지금의 나를 여기까지 데려다준 과거의 나에게 고맙다고 말해주고 싶은 순간은?',
        '눈을 감으면 마음의 피난처처럼 떠오르는 장소가 있다면 어디인가요?',
        '예전에는 이해되지 않았지만 최근 들어 깊이 와닿은 조언이 있다면?',
        '지난 1년 중 유리병에 담아 오래 간직하고 싶은 장면은 무엇인가요?',
      ],
    },
    'Deep & Honest': {
      Friends: [
        '요즘 혼자 조용히 짊어지고 있었지만 아직 꺼내놓지 못한 고민이 있다면?',
        '겉으로 보이는 모습과 실제 내 마음의 간극이 가장 크게 느껴지는 부분은 어디인가요?',
        '지금 인생의 계절에서 너에게 가장 필요한 친구의 모습은 어떤 모습인가요?',
        '예전보다 극복했거나 지금 용기 내어 벗어나려는 두려움이 있다면 무엇인가요?',
        '평소 쑥스러워서 자주 말하지 못했지만 우리 우정에서 가장 고마운 점은?',
      ],
      Couples: [
        '나에게 가장 깊이 이해받고 존중받는다고 느끼는 순간은 언제인가요?',
        '상대방에게 부담을 줄까 봐 조심스럽게 아껴두었던 걱정이나 이야기가 있다면?',
        '네가 지치고 버거울 때 내가 어떤 방식으로 곁에 있어주면 가장 힘이 될까요?',
        '둘만 있을 때 비로소 가장 솔직하게 드러낼 수 있는 나만의 모습은 무엇인가요?',
        '앞으로의 시간을 위해 오늘 우리가 서로에게 다시 건네고 싶은 약속은?',
      ],
      Family: [
        '우리 가족이 조금 더 솔직하고 편안하게 이야기 나누었으면 하는 주제가 있다면?',
        '이 자리에 있는 가족이 자랑스러웠던 순간을 진심으로 표현해본다면?',
        '가족 사이에 암묵적으로 자리 잡은 부담이나 기대 중 내려놓고 싶은 것은?',
        '각자 힘든 시기를 지날 때 우리가 서로에게 어떤 버팀목이 되어줄 수 있을까요?',
        '오늘 이 자리에서 서로에게 꼭 전하고 싶은 고마움이나 화해의 말은 무엇인가요?',
      ],
      Team: [
        '우리 팀의 속도를 늦추고 있는 보이지 않는 병목이나 불편함을 솔직히 짚어본다면?',
        '요즘 업무에서 가장 에너지를 얻는 순간과 가장 소진되는 순간은 언제인가요?',
        '방어적인 마음 없이 성장으로 받아들일 수 있는 피드백 방식은 무엇인가요?',
        '일일이 확인하기보다 서로를 더 신뢰하고 맡길 수 있는 영역은 어디일까요?',
        '앞으로의 90일이 나에게 진심으로 의미 있는 시간이 되려면 무엇이 필요할까요?',
      ],
      Solo: [
        '지금 내 에너지를 조용히 갉아먹고 있는데도 참고 견디고 있는 일은 무엇인가요?',
        '누군가에게 증명하려는 마음을 내려놓는다면 내일 당장 무엇을 바꾸고 싶나요?',
        '요즘 마주하기를 피하고 있던 감정이 있다면, 그 감정은 나에게 무엇을 말하고 있나요?',
        '가까운 친구에게는 절대 하지 않을 만큼 나 자신에게만 가혹했던 기준은 무엇인가요?',
        '오늘부터 나 자신을 위해 지키고 싶은 가장 솔직한 경계선이나 약속은 무엇인가요?',
      ],
    },
  },
  Tagalog: {
    'Light & Playful': {
      Friends: [
        'Ano ang pinaka-random na opinyon na ipaglalaban mo hanggang dulo?',
        'Kung magkakaroon ng zombie apocalypse, sino sa barkada ang unang matatanggal at bakit?',
        'Anong maliit na aberya sa araw-araw ang mabilis makasira ng mood mo?',
        'Sinong fictional character ang pinakakamukha ng ugali ng isa sa atin dito?',
        'Anong kalokohang bucket-list item ang dapat nating gawin nang magkakasama ngayong taon?',
      ],
      Couples: [
        'Ano talaga ang unang-unang impression mo sa akin bago naging tayo?',
        'Kung magpapalit tayo ng phone nang 24 oras, anong app o search history ang ikagugulat ko?',
        'Anong weird na habit ko ang palihim mong nakikita bilang cute?',
        'Kung pwede tayong mag-teleport kahit saan para mag-dinner ngayong gabi, saan tayo pupunta?',
        'Anong nakakatuwang tradisyon ang pwede nating imbentuhin para sa ating dalawa lang?',
      ],
      Family: [
        'Anong kwento ng pamilya natin ang lalong nadadagdagan tuwing ikinukwento ulit?',
        'Sino sa pamilya natin ang mananalo sa survival show at sino ang susuko sa unang araw?',
        'Ano ang pinakanakakatawang hindi pagkakaintindihan natin sa isang family gathering?',
        'Kung may official motto ang pamilya natin sa t-shirt, ano ang nakasulat doon?',
        'Anong pagkain o combo sa kusina natin ang tayo-tayo lang ang nakakaintindi?',
      ],
      Team: [
        'Ano ang pinaka-unexpected na skill o background mo bago ka pumasok sa team na ito?',
        'Kung pelikula ang current project natin, anong genre ito at sino ang bida?',
        'Ano ang go-to snack o ritwal mo kapag malapit na ang deadline?',
        'Anong corporate buzzword ang gusto mong ipagbawal na habambuhay?',
        'Kung may team mascot tayo sa desk, ano ito at bakit?',
      ],
      Solo: [
        'Anong maliit na bagay ang nagpatawa sa iyo nang malakas nitong nakaraang linggo?',
        'Kung may soundtrack title ang araw mo ngayon, ano ang pamagat nito?',
        'Anong hobby ang gusto mong subukan para lang sa saya, nang walang pressure maging productive?',
        'Aling version ng batang ikaw ang pinakabilib sa routine mo ngayon?',
        'Anong simpleng reward ang pwede mong ibigay sa sarili mo bago matapos ang linggo?',
      ],
    },
    'Warm & Nostalgic': {
      Friends: [
        'Anong alaala natin ang agad nagpapangiti sa iyo tuwing naaalala mo?',
        'Anong taon o season ng pagkakaibigan natin ang naging turning point para sa iyo?',
        'Anong kanta, amoy, o lugar ang nagbabalik sa iyo noong nagsisimula pa lang tayong maging close?',
        'Kailan mo naramdaman na nandiyan talaga ang isa sa atin noong kailangang-kailangan mo?',
        'Sampung taon mula ngayon, ano sa tingin mo ang pagtatawanan pa rin natin mula sa chapter na ito?',
      ],
      Couples: [
        'Anong simpleng moment natin ang sana ay hindi mo makalimutan kahit tumanda na tayo?',
        'Kailan mo unang naramdaman na parang “tahanan” na ang makasama ako?',
        'Ano ang isang bagay na ginagawa natin noong bago pa lang tayo na nami-miss mo?',
        'Paano tayo mas naging mahinahon o mas matatag nitong nakaraang taon?',
        'Anong tahimik na pangarap para sa future natin ang nagpapangiti sa iyo tuwing naiisip mo?',
      ],
      Family: [
        'Ano ang paborito mong childhood memory tuwing ordinaryong weekend sa bahay?',
        'Aling tradisyon ng pamilya natin ang may pinakamainit na lugar sa puso mo?',
        'Anong aral ang itinuro sa iyo ng isang kapamilya nang hindi kailangang sabihin nang direkta?',
        'Anong gamit o litrato sa bahay natin ang may pinakamalalim na kwento?',
        'Anong alaala ng pamilya natin ang gusto mong maipasa sa susunod na henerasyon?',
      ],
      Team: [
        'Anong project o panalo ng team ang nagparamdam sa iyo na proud kang maging bahagi nito?',
        'Sino sa team ang tumulong sa iyo noong nagsisimula ka pa lang na pinasasalamatan mo pa rin?',
        'Anong mahirap na problema ang nalutas natin nang magkakasama na mas gumanda pa ang resulta?',
        'Paano mas gumanda ang samahan at trabaho natin kumpara noong unang nag-start tayo?',
        'Anong magandang kultura sa team natin ang sana ay hindi mawala kahit lumaki pa tayo?',
      ],
      Solo: [
        'Anong simpleng kasiyahan noong bata ka ang dala-dala mo pa rin sa ugali mo ngayon?',
        'Aling past version ng sarili mo ang gusto mong pasalamatan dahil nakarating ka rito?',
        'Anong lugar na napuntahan mo na ang parang pahingahan pa rin kapag ipinipikit mo ang mata mo?',
        'Anong lumang payo ang ngayon lang unti-unting nagkaroon ng saysay sa buhay mo?',
        'Anong eksena nitong nakaraang taon ang gusto mong itago sa garapon para hindi malimutan?',
      ],
    },
    'Deep & Honest': {
      Friends: [
        'Ano ang matagal mo nang dinadala nang tahimik na hindi mo pa naikukwento?',
        'Saan sa buhay mo ngayon pinakamalaki ang pagitan ng itsura sa labas at nararamdaman sa loob?',
        'Anong klaseng kaibigan ang pinakakailangan mo sa season ng buhay mo ngayon?',
        'Anong takot o insecurity ang nalampasan mo na—o sinisikap mong bitawan ngayon?',
        'Ano ang isang bagay na pinahahalagahan mo sa pagkakaibigan natin na bihira nating sabihin?',
      ],
      Couples: [
        'Kailan mo nararamdaman na lubos kitang naiintindihan at nakikita?',
        'May alalahanin ka ba na iniiwasan mong banggitin dahil ayaw mo akong bigatan?',
        'Paano kita mas maaalalayan kapag pakiramdam mo ay sobrang bigat na ng lahat?',
        'Anong bahagi ng sarili mo ang pinakaligtas mong nailalabas kapag tayong dalawa lang?',
        'Anong pangako ang gusto nating sariwain para sa isa’t isa sa mga susunod na buwan?',
      ],
      Family: [
        'Ano ang isang bagay na sana ay mas napag-uusapan natin nang bukas bilang pamilya?',
        'Kailan ka pinaka-naging proud sa kung sino na ang isa sa mga nandito ngayon?',
        'Anong hindi sinasabing expectation sa pamilya natin ang dapat na nating paluwagin?',
        'Paano tayo mas makakasuporta sa isa’t isa kapag may pinagdadaanan ang bawat isa?',
        'Ano ang gusto mong malaman ng lahat dito na pinasasalamatan o pinatatawad mo na?',
      ],
      Team: [
        'Anong bottleneck o hindi napag-uusapang friction ang nagpapabagal sa atin na dapat ayusin?',
        'Kailan ka pinakagaganahan—at pinakanauubos—sa trabahong ginagawa natin ngayon?',
        'Anong klaseng feedback ang nakakatulong sa iyong lumago nang hindi nakakaramdam ng depensa?',
        'Saan natin mas mapagkakatiwalaan ang isa’t isa imbes na paulit-ulit na i-check ang lahat?',
        'Ano ang magpaparamdam sa iyo na makabuluhan talaga ang susunod na 90 araw natin dito?',
      ],
      Solo: [
        'Ano ang kasalukuyan mong tinitiis sa buhay na tahimik na umuubos ng lakas mo?',
        'Kung titigil kang patunayan ang sarili mo kahit kanino, ano ang babaguhin mo bukas?',
        'Anong emosyon ang iniiwasan mong harapin nitong mga nakaraang araw, at ano ang mensahe nito?',
        'Saan ka mas malupit sa sarili mo kumpara sa kung paano mo tratuhin ang malapit na kaibigan?',
        'Anong tapat na boundary o pangako sa sarili ang sisimulan mong tuparin ngayong araw?',
      ],
    },
  },
};

const FOLLOWUP_TEMPLATES: Record<LanguageType, Record<CardStage, string>> = {
  English: {
    Spark: 'What detail in that answer surprised everyone else the most?',
    Explore: 'When did you first notice that pattern showing up in your life?',
    Reflect: 'If you could revisit that moment with what you know now, what would you tell yourself?',
    Connect: 'How does hearing that from each other change how we show up this week?',
    Closing: 'What is one concrete action or reminder we want to carry out of this conversation?',
  },
  한국어: {
    Spark: '방금 나온 이야기 중 다른 사람들을 가장 놀라게 한 디테일은 무엇인가요?',
    Explore: '그러한 모습이 내 삶에서 처음 드러났다고 느낀 순간은 언제였나요?',
    Reflect: '지금 알고 있는 마음으로 그 순간에 다시 돌아간다면 자신에게 어떤 말을 해주고 싶나요?',
    Connect: '서로의 이야기를 듣고 나니 이번 주 우리가 서로를 대하는 마음이 어떻게 달라질까요?',
    Closing: '오늘 대화를 마치며 꼭 기억하거나 실천하고 싶은 한 가지는 무엇인가요?',
  },
  Tagalog: {
    Spark: 'Anong detalye sa sagot na iyon ang pinakanakagulat para sa ibang nakikinig?',
    Explore: 'Kailan mo unang napansin na lumalabas ang ganyang ugali o kwento sa buhay mo?',
    Reflect: 'Kung babalikan mo ang sandaling iyon gamit ang alam mo ngayon, ano ang sasabihin mo sa sarili mo?',
    Connect: 'Paano nababago ng narinig natin mula sa isa’t isa ang pakikitungo natin ngayong linggo?',
    Closing: 'Anong isang konkretong paalala o hakbang ang baon natin pagkatapos ng usapang ito?',
  },
};

export function getSessionDeck(
  group: GroupType,
  depth: DepthType,
  language: LanguageType
): TalkCard[] {
  const questions = QUESTION_BANK[language][depth][group];
  return STAGES.map((stage, idx) => ({
    id: `${group}-${depth}-${language}-${idx + 1}`,
    stage,
    question: questions[idx],
    fallbackFollowUp: FOLLOWUP_TEMPLATES[language][stage],
  }));
}

export function getFallbackFollowUp(cardId: string, language: LanguageType): string {
  const parts = cardId.split('-');
  const index = Number(parts[parts.length - 1]) - 1;
  const stage: CardStage = STAGES[index] ?? 'Explore';
  return FOLLOWUP_TEMPLATES[language][stage];
}
