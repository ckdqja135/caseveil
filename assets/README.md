# Caseveil 이미지 에셋

기본 ImageGen으로 생성한 PNG 35장을 담았다. [UI 이미지 매니페스트](ui-assets.json)에서 대본에 적힌 이미지 ID를 찾을 수 있다.

- `images`의 장소 이미지는 단독 PNG다. `file`은 매니페스트 파일의 디렉터리를 기준으로 한 경로다.
- `atlases`에는 인물 보드와 소품 보드가 있다. 개별 초상 40개와 소품 30개를 ID로 찾아 필요한 영역만 표시한다. 각 `x`, `y`, `width`, `height`는 원본 PNG의 왼쪽 위를 기준으로 한 픽셀 좌표다.
- 잘라 표시할 때는 프레임을 영역의 종횡비로 만들고 바깥을 숨긴다. 프레임 폭을 영역 폭으로 나눈 배율을 원본 폭·높이와 좌표에 모두 적용한다. 보드 전체를 그 크기로 표시한 뒤 왼쪽으로 `x × 배율`, 위로 `y × 배율`만큼 이동한다. 인물 목록과 관계도에는 정사각형 프레임을 원형으로 가려 사용한다.
- 단서 카드에는 해당 소품 영역만 표시한다. 카드의 시각, 영수증 문구, 출입 기록은 시나리오 텍스트로 렌더링한다.

## 생성 프롬프트

### `archive/cast.png`

Stylized-concept asset for an original Korean role-playing mystery game. Four evenly sized portrait panels in one horizontal line, original fictional Korean adults: woman curator with navy blazer and neat bob; male sound archivist with charcoal cardigan and round glasses; woman freelance illustrator with rust scarf and tied-back hair; man security guard with teal uniform and short cropped hair. Equal visual emphasis. Wide 3:2 framing. Restrained editorial digital illustration, tactile paper grain, muted colors, soft directional light, legible silhouettes. No readable text, logos, watermarks or violence.

### `archive/scene.png`

Stylized-concept asset for an original Korean role-playing mystery game. Wide atmospheric illustrated Korean municipal sound archive listening gallery at evening, dark wood listening console, one empty circular exhibition cradle on the console, adjoining registration desk visible beyond glass. No people. Wide 3:2 framing. Restrained editorial digital illustration, tactile paper grain, muted colors, soft directional light, legible silhouettes. No readable text, logos, watermarks or violence.

### `archive/props.png`

Stylized-concept asset for an original Korean role-playing mystery game. Archival evidence board still life with three separated objects on desaturated gray tabletop: clear round audio disc with a small crescent-shaped chip at its outer edge, opaque gray archival folder, and a white paper registration receipt with abstract illegible lines. Wide 3:2 framing. Restrained editorial digital illustration, tactile paper grain, muted colors, soft directional light, legible silhouettes. No readable text, logos, watermarks or violence.

### `planetarium/cast.png`

Stylized-concept asset for an original Korean role-playing mystery game. Four evenly sized portrait panels in one horizontal line, original fictional Korean adults: woman archive manager in an olive jacket with short hair; man guest lecturer in a wine sweater with wavy hair; woman control technician in a slate blue work shirt with hair pulled back; man events coordinator in a cream jacket with dark side part. Equal visual emphasis. Wide 3:2 framing. Restrained editorial digital illustration, tactile paper grain, muted colors, soft directional light, legible silhouettes. No readable text, logos, watermarks or violence.

### `planetarium/scene.png`

Stylized-concept asset for an original Korean role-playing mystery game. Wide illustrated interior of a small Korean municipal planetarium projection booth at dusk, blank dark console monitor, amber maintenance panel, observation window overlooking a quiet planetarium dome, indigo walls. No people. Wide 3:2 framing. Restrained editorial digital illustration, tactile paper grain, muted colors, soft directional light, legible silhouettes. No readable text, logos, watermarks or violence.

### `planetarium/props.png`

Stylized-concept asset for an original Korean role-playing mystery game. Archival evidence board still life with three separated objects on desaturated indigo tabletop: folder with a single large cobalt blue circle sticker, dark compact digital timer, and cream-colored paper log with thin abstract illegible lines. Wide 3:2 framing. Restrained editorial digital illustration, tactile paper grain, muted colors, soft directional light, legible silhouettes. No readable text, logos, watermarks or violence.

### `archive/reception.png`

Caseveil scene illustration, wide 3:2. The receptionist's side of the same Korean municipal sound archive in the reference. Closed public registration desk with a compact receipt printer, waiting bench and floor lamp, doorway to a dark timber corridor that leads to the listening gallery. Dusk. No humans, no legible lettering or numbers. Use the source image only as a continuity reference for the building materials, restrained palette and editorial hand-painted paper-grain style. The camera has moved to a different room. The desk printer should be immediately recognizable.

### `planetarium/lobby.png`

Caseveil scene illustration, wide 3:2. Empty public lobby of the same small Korean municipal planetarium in the reference at dusk. Cream freestanding blank event sign, a few stackable chairs, a curved wall and dark indigo double doors leading to the auditorium. Muted warm lights and deep blue architecture. Restrained hand-painted editorial illustration on paper, same world and art direction as reference but a distinct public space. No humans, no legible words, no watermarks.

### `auction/scene.png`

Original Caseveil Korean role-playing mystery game scene illustration, wide 3:2. Empty interior of a restored Korean textile mill used as a charity auction gallery at night, pine rafters, low timber stage, central display with an indigo rectangular textile artwork embroidered with two white waves, a few empty folding chairs. Cool dusk through tall windows and warm lamps. Wide establishing view. Restrained hand-painted editorial digital illustration with visible fine paper grain, high clarity and natural proportions, muted warm wood and dusty indigo palette, same art direction as an atmospheric contemporary illustrated mystery. No logos, violence, or watermarks.

### `auction/dispatch.png`

Original Caseveil Korean role-playing mystery game dispatch illustration, wide 3:2. Inside the loading annex of a restored Korean textile mill at night, closed cream freight door, pine shelving, one shallow open kraft archive box lined with cool indigo cloth, a clipboard on a little table. Empty room, warm spot lighting and muted indigo shadows. Wide establishing view. Restrained hand-painted editorial digital illustration with visible fine paper grain, high clarity and natural proportions, muted warm wood and dusty indigo palette, same art direction as an atmospheric contemporary illustrated mystery. No logos, violence, or watermarks.

### `auction/cast.png`

Original Caseveil Korean role-playing mystery game cast illustration, wide 3:2. Four equal, clearly bounded edge-to-edge editorial portrait panels in one horizontal line. Strict left-to-right order, four distinct fictional Korean adults: 1 woman with mid-length dark hair and oatmeal blazer, auction manager; 2 woman with short curls and burgundy artisan apron, textile restorer; 3 man with neat wavy hair and moss green suit with fine metal glasses, sponsor liaison; 4 man with cropped hair, faded indigo zip work jacket, transport coordinator. Each head centered horizontally within its own panel at about 32 percent from the top, visible shoulders. Equal visual emphasis. Restrained hand-painted editorial digital illustration with visible fine paper grain, high clarity and natural proportions, muted warm wood and dusty indigo palette, same art direction as an atmospheric contemporary illustrated mystery. No logos, violence, or watermarks.

### `auction/props.png`

Original Caseveil Korean role-playing mystery game props illustration, wide 3:2. Objects arranged from left to right in three separate equally wide columns on a dusky warm gray tabletop, each fully contained within its third of the frame: left a rectangular neatly folded deep indigo embroidered cloth with two simple white stitched wave lines; center one blank pale official paper slip with a thin faint grid and a dark blue double-dot margin icon; right a single tied kraft tag on a parcel string with two black dots. Flat lay, no legible letters or numbers. Restrained hand-painted editorial digital illustration with visible fine paper grain, high clarity and natural proportions, muted warm wood and dusty indigo palette, same art direction as an atmospheric contemporary illustrated mystery. No logos, violence, or watermarks.

### `courtyard/scene.png`

Illustration scene asset for the original Korean role-playing mystery game Caseveil. Wide 3:2 composition. Closed upper-level corridor of a small restored Korean museum looking through square windows at an interior courtyard, three identifiable architectural landmarks: a round clock above the far wall, a narrow triangular timber brace in a window, and one blue tiled planter. In the courtyard an abstract stone sculpture under a cream cloth. Overcast morning. No people. Restrained hand-painted editorial digital art, tactile paper grain, believable anatomy and construction, muted atmospheric palette and clear silhouettes. No logos, watermarks, or legible text.

### `courtyard/cast.png`

Illustration cast asset for the original Korean role-playing mystery game Caseveil. Wide 3:2 composition. Strictly four equally wide side-by-side portrait panels. Heads centered in each panel around one third from the top. Left to right: Korean woman exhibition curator with wine-colored bob and ivory coat; Korean male architectural photographer with straight hair and a brown scarf; Korean woman facilities supervisor with dark ponytail and faded navy utility jacket; Korean man sponsor liaison with brushed-back hair and green blazer. Equal emphasis. Restrained hand-painted editorial digital art, tactile paper grain, believable anatomy and construction, muted atmospheric palette and clear silhouettes. No logos, watermarks, or legible text.

### `courtyard/props.png`

Illustration props asset for the original Korean role-playing mystery game Caseveil. Wide 3:2 composition. Three separate equal columns, each object wholly within its own third. Left a small photographic print of a cloth-covered sculpture in a museum courtyard, center a small brass room key tied to a plain blue tag, right a graphite sketch of a round clock overlapping a triangular window brace, no written words. Restrained hand-painted editorial digital art, tactile paper grain, believable anatomy and construction, muted atmospheric palette and clear silhouettes. No logos, watermarks, or legible text.

### `market/scene.png`

Illustration scene asset for the original Korean role-playing mystery game Caseveil. Wide 3:2 composition. Empty community market hall in Korea at the end of an evening fundraiser, canvas bunting, folded stalls, jade-painted wooden exchange counter with an open grouping tray and simple order slips, late evening lights. No people. Restrained hand-painted editorial digital art, tactile paper grain, believable anatomy and construction, muted atmospheric palette and clear silhouettes. No logos, watermarks, or legible text.

### `market/cast.png`

Illustration cast asset for the original Korean role-playing mystery game Caseveil. Wide 3:2 composition. Strictly four equally wide side-by-side portrait panels. Heads centered in each panel around one third from the top. Left to right: Korean woman in brown cashmere cardigan with silver-toned short hair, market treasurer; Korean man with tousled black hair and peach apron, pantry stall owner; Korean woman with round glasses and teal corduroy work jacket, counting volunteer; Korean man with cream work shirt and black apron, brew stall owner. Equal emphasis. Restrained hand-painted editorial digital art, tactile paper grain, believable anatomy and construction, muted atmospheric palette and clear silhouettes. No logos, watermarks, or legible text.

### `market/props.png`

Illustration props asset for the original Korean role-playing mystery game Caseveil. Wide 3:2 composition. Three separate equal columns, each object wholly within its own third. Left a short pile of amber wood counting tokens with simple circular stamp, center a blank sum slip partly clipped to a carbonless cream ledger, right a deep teal linen pouch with turned-over edge. No legible numbers or words. Restrained hand-painted editorial digital art, tactile paper grain, believable anatomy and construction, muted atmospheric palette and clear silhouettes. No logos, watermarks, or legible text.

### `radio/scene.png`

Illustration scene asset for the original Korean role-playing mystery game Caseveil. Wide 3:2 composition. Quiet Korean harbor community radio booth, ocean rain visible through thick rectangular studio glass, dark mixing desk, two old wired microphones, warm desk lamp, analog headphones, a little red on-air lamp without text. Coastal night, empty room. Restrained hand-painted editorial digital art, tactile paper grain, believable anatomy and construction, muted atmospheric palette and clear silhouettes. No logos, watermarks, or legible text.

### `radio/cast.png`

Illustration cast asset for the original Korean role-playing mystery game Caseveil. Wide 3:2 composition. Strictly four equally wide side-by-side portrait panels. Heads centered in each panel around one third from the top. Left to right: Korean woman host with cropped black hair and russet knit sweater; Korean man sound engineer with long hair tied back and navy overshirt; Korean woman archive producer with blunt fringe and muted green collarless jacket; Korean man sponsor representative with brushed wavy hair and cream wool coat. Equal emphasis. Restrained hand-painted editorial digital art, tactile paper grain, believable anatomy and construction, muted atmospheric palette and clear silhouettes. No logos, watermarks, or legible text.

### `radio/props.png`

Illustration props asset for the original Korean role-playing mystery game Caseveil. Wide 3:2 composition. Three separate equal columns, each group wholly within its own third. Left closed old-fashioned dark gray handheld voice recorder with blank display, center three small cream studio cue cards with abstract colored bars without words, right brown shell-shaped paperweight on the corner of a dark script folder. No readable text. Restrained hand-painted editorial digital art, tactile paper grain, believable anatomy and construction, muted atmospheric palette and clear silhouettes. No logos, watermarks, or legible text.

### `rink/scene.png`

Original Caseveil Korean role-playing mystery game scene illustration in wide 3:2 framing. Quiet neighborhood Korean roller skating club trophy lobby after a small reunion, timeworn tan wooden wall, teal tile trim, glass display with a central silver medal on wide slate-blue ribbon, roller-rink wooden floor visible beyond open doors, winter evening, no people. Restrained hand-painted editorial digital illustration with paper grain, muted colors, natural proportions, and clear silhouettes. No logos, watermarks, violence, or legible text.

### `rink/cast.png`

Original Caseveil Korean role-playing mystery game cast illustration in wide 3:2 framing. Four equal vertical portrait panels from edge to edge. Face centered in its panel about one third from the top. Strict left to right: Korean middle-aged woman club steward, shoulder-length dark hair, burnt-orange knit vest; Korean young man former skater turned coach, dark tight curls, teal track jacket; Korean middle-aged woman equipment custodian, salt-and-pepper short haircut, dark navy work shirt; Korean young man memorabilia dealer and former club member, squared black glasses and beige coat. All portrayed with equal emphasis. Restrained hand-painted editorial digital illustration with paper grain, muted colors, natural proportions, and clear silhouettes. No logos, watermarks, violence, or legible text.

### `rink/props.png`

Original Caseveil Korean role-playing mystery game props illustration in wide 3:2 framing. Three distinct evenly spaced subjects, one wholly inside each equal vertical third. Left, a silver medal with a blue fabric ribbon and one tiny nick on the outer edge. Center, a gray tabletop parcel scale with blank screen. Right, compact olive tin pouch or small case with a shallow lid. Overhead flat lay, subdued warehouse gray tabletop. Restrained hand-painted editorial digital illustration with paper grain, muted colors, natural proportions, and clear silhouettes. No logos, watermarks, violence, or legible text.

### `letterpress/scene.png`

Original Caseveil Korean role-playing mystery game scene illustration in wide 3:2 framing. Small restored Korean letterpress workshop in an old downtown brick unit, rows of lead type drawers on wooden shelving, a manual platen press, warm pool of amber lamplight falling on cream proof sheets, faint cold street light through frosted glass, no people. Restrained hand-painted editorial digital illustration with paper grain, muted colors, natural proportions, and clear silhouettes. No logos, watermarks, violence, or legible text.

### `letterpress/cast.png`

Original Caseveil Korean role-playing mystery game cast illustration in wide 3:2 framing. Four equal vertical portrait panels from edge to edge. Face centered in each panel about one third from the top. Strict left to right: Korean middle-aged man print-fair curator with a short black quiff, gray-blue wool jacket; Korean woman letterpress compositor with cropped auburn curls, black apron; Korean man paper conservator with longish black side part, dusty blue cardigan and thin round glasses; Korean woman visiting bookseller with straight shoulder-length hair, dark plum scarf and oatmeal coat. Equal emphasis. Restrained hand-painted editorial digital illustration with paper grain, muted colors, natural proportions, and clear silhouettes. No logos, watermarks, violence, or legible text.

### `letterpress/props.png`

Original Caseveil Korean role-playing mystery game props illustration in wide 3:2 framing. Three distinct evenly spaced subjects, one wholly inside each equal vertical third. Left, two small rectangular lead letterpress blocks and wooden type spacer. Center, an ivory stationery proof card with one ornamental star and abstract ink borders. Right, an old cream paper stock envelope closed with a blue paper band. Overhead flat lay. No legible words. Restrained hand-painted editorial digital illustration with paper grain, muted colors, natural proportions, and clear silhouettes. No logos, watermarks, violence, or legible text.

### `regatta/scene.png`

Original Caseveil Korean role-playing mystery game scene illustration in wide 3:2 framing. Korean community model boat club's indoor exhibition pool, long waist-high narrow lanes, a cobalt model sailboat and a cream model sailboat, little removable triangular finish bunting dockside, plywood rafters and dusk window light. Quiet and empty. Restrained hand-painted editorial digital illustration with paper grain, muted colors, natural proportions, and clear silhouettes. No logos, watermarks, violence, or legible text.

### `regatta/cast.png`

Original Caseveil Korean role-playing mystery game cast illustration in wide 3:2 framing. Four equal vertical portrait panels from edge to edge. Face centered in each panel about one third from the top. Strict left to right: Korean woman club judge with slick low bun, gray cardigan and light shirt; Korean man hobby model builder with short black wavy hair, ochre canvas jacket; Korean woman dock volunteer, long black braid and forest green sweatshirt; Korean man event commentator with neat cropped hair, burgundy sweater and thin rectangular glasses. Equal emphasis. Restrained hand-painted editorial digital illustration with paper grain, muted colors, natural proportions, and clear silhouettes. No logos, watermarks, violence, or legible text.

### `regatta/props.png`

Original Caseveil Korean role-playing mystery game props illustration in wide 3:2 framing. Three distinct subjects, each wholly inside its own equal vertical third. Left one small cobalt model sailboat with off-white triangular cloth sail. Center one wooden buoy with a bold dark horizontal stripe. Right one canvas dock badge with a plain amber circular patch and blue lanyard. Overhead flat lay, neutral desaturated blue-gray surface. Restrained hand-painted editorial digital illustration with paper grain, muted colors, natural proportions, and clear silhouettes. No logos, watermarks, violence, or legible text.

### `dongbaek/scene.png`

Original Caseveil mystery game bitmap asset scene, wide 3:2. Unoccupied film storage annex of a small fictional Korean neighborhood movie theater called Dongbaek. Dim amber desk lamp on old oak table, single pale loose ticket-shaped paper, a faded green metal cabinet and metal shelves of round film tins. A partly open interior door looks towards a projector booth. Rainy night light. No humans, no bodies, no blood, nothing resembling an assault. Wide establishing view. Restrained hand-painted editorial digital illustration, tactile fine paper grain, muted amber, dark teal and burgundy, realistic natural light and proportions, no logos or watermarks.

### `dongbaek/lobby.png`

Original Caseveil mystery game bitmap asset lobby, wide 3:2. Quiet foyer of a small Korean neighborhood single-screen cinema in its last week. Amber wall lamps, muted burgundy auditorium doors, wooden ticket counter and a kindly worn brass stanchion; an understated framed camellia flower print. Contemporary story in an old building. Rainy night. Empty room, no legible lettering, no people. Restrained hand-painted editorial digital illustration, tactile fine paper grain, muted amber, dark teal and burgundy, realistic natural light and proportions, no logos or watermarks.

### `dongbaek/cast.png`

Original Caseveil mystery game bitmap asset cast, wide 3:2. Four equally wide editorial portrait panels in one row left to right. Head centered in its own column one third from the top, framed to shoulders. Four distinct fictional Korean adults: first a woman cinema programmer early thirties, dark blunt bob and dark wine jacket; second a man veteran projectionist late forties with greying temples and slate workwear; third a woman community fundraising coordinator late thirties with side-swept hair and deep green coat; fourth a man building maintenance contractor with wavy hair and camel knit collar. Natural neutral expressions, all equally sympathetic. No badges or visual hints to guilt. Restrained hand-painted editorial digital illustration, tactile fine paper grain, muted amber, dark teal and burgundy, realistic natural light and proportions, no logos or watermarks.

### `dongbaek/props.png`

Original Caseveil mystery game bitmap asset props, wide 3:2. Three objects, one per equal-width column on a dark warm gray evidence tabletop. Left a simple brushed brass staff tag with a burgundy woven strap whose free end is frayed; center one brown folded ticket envelope without text; right an old charcoal round film can with a worn blue paper band. Each item wholly inside its third, overhead flat lay. No handwriting, blood, or legible numbers. Restrained hand-painted editorial digital illustration, tactile fine paper grain, muted amber, dark teal and burgundy, realistic natural light and proportions, no logos or watermarks.

### `dongbaek/victim.png`

Original Caseveil mystery game bitmap asset victim, wide 3:2. Single centered shoulder-up portrait of an entirely fictional Korean male neighborhood cinema proprietor in his early sixties, short gray hair, faintly tired eyes and a warm modest expression, wearing a brown corduroy jacket with an olive cardigan, against the softly blurred amber interior of a local single-screen theater, dignified quietly observant mood, no text. Restrained hand-painted editorial digital illustration, tactile fine paper grain, muted amber, dark teal and burgundy, realistic natural light and proportions, no logos or watermarks.
