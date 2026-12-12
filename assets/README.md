# Caseveil 이미지 에셋

이미지 생성·편집 원본 84장과 프로그램으로 제작한 증거 화면 302장을 담았다. [UI 이미지 매니페스트](ui-assets.json)

- 장면·인물·소품의 생성 원본은 글자 없는 그림을 기본으로 한다. 증거 카드 PNG는 사건별 카드 전문을 바탕으로 시각·수치·한글을 프로그램으로 조판한다. 비교 사진과 화면은 공개된 표식과 배치만 재현한다.
- 증거 카드에는 해당 라운드에서 읽을 수 있는 자료만 담는다. PNG와 매니페스트 alt의 기록 문구는 진행자용 원안의 같은 카드 번호를 기준으로 확인한다.
- 새 증거 PNG는 모두 가로 1,600px, 세로 1,040px다. assets의 사건 폴더에 카드 번호가 붙은 파일을 저장하고, 매니페스트의 images에 등록해 화면용 대본 조사 표에 연결한다.
- 인물 보드와 소품 보드의 영역은 atlases에 있다. x, y, width, height는 원본 PNG의 왼쪽 위가 기준인 픽셀 좌표다. 필요한 영역의 폭에 맞춰 전체 보드를 확대하고 좌표만큼 당겨 표시한다.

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

### `seedhouse/scene.png`

Original Caseveil role-playing mystery asset, wide 3:2. Empty municipal seed-conservation greenhouse at night, winter mist outside tall multipane glass, raised nursery tables with dried winter plants, a plain white specimen envelope lying on a wood-and-metal transfer table, muted green tile, warm late-night desk lamp, a dark tipped empty seedling tote on the floor in background. No people, no injuries, no blood. Wide interior establishment. Restrained hand-painted editorial digital illustration, tactile paper grain, realistic proportions, dusky greenhouse greens and soft winter amber. No logos, watermarks, legible text, or graphic content.

### `seedhouse/workroom.png`

Original Caseveil role-playing mystery asset, wide 3:2. Quiet sorting and packing workroom attached to an old Korean seed-conservation greenhouse, wooden drawer cabinets with small cream blank labels, bundle of kraft specimen envelopes on a large muted teal workshop table, cold mist beyond a narrow frosted window. Warm brass work light, empty room, no text. Restrained hand-painted editorial digital illustration, tactile paper grain, realistic proportions, dusky greenhouse greens and soft winter amber. No logos, watermarks, legible text, or graphic content.

### `seedhouse/victim.png`

Original Caseveil role-playing mystery asset, wide 3:2. Calm shoulder-up portrait of a fictional Korean male municipal seed bank director in his late fifties, rectangular dark glasses, black hair with gray sides, dark olive cardigan and cream collared shirt, soft out of focus potted winter plants visible behind him. Mild, serious expression, no text. Restrained hand-painted editorial digital illustration, tactile paper grain, realistic proportions, dusky greenhouse greens and soft winter amber. No logos, watermarks, legible text, or graphic content.

### `seedhouse/cast.png`

Original Caseveil role-playing mystery asset, wide 3:2. Four equally wide vertical portrait panels side by side, strict left to right, all fictional Korean adults: woman purchasing coordinator early forties with shoulder-length black hair and brick-red wool coat; man greenhouse engineer late forties with close-cut dark hair and charcoal blue coverall; woman seed research custodian early thirties with blunt ponytail and sage cardigan; woman night handover supervisor late thirties with a neat asymmetrical bob and warm camel work jacket. Calm natural expressions and equal emphasis, face centered horizontally within each panel and about a third from top. Restrained hand-painted editorial digital illustration, tactile paper grain, realistic proportions, dusky greenhouse greens and soft winter amber. No logos, watermarks, legible text, or graphic content.

### `seedhouse/props.png`

Original Caseveil role-playing mystery asset, wide 3:2. Three equally sized separated columns, one object per column. Left, a neatly folded white paper specimen envelope with a pale blue single circle ink mark, no writing; center, a simple olive green canvas equipment folio with two brass fasteners; right, a cream maintenance time slip held by a small wood clipboard, abstract blank lines, no writing. Each object fully inside its own column. Restrained hand-painted editorial digital illustration, tactile paper grain, realistic proportions, dusky greenhouse greens and soft winter amber. No logos, watermarks, legible text, or graphic content.

### `station/scene.png`

Original Caseveil mystery game asset in wide 3:2. Empty archive room inside a small decommissioned Korean provincial railway station converted into a community memory museum. Dark green glazed wall tiles, three slim vertical window panes and one small cobalt triangular ceramic room marker near the upper right wall. Wood sorting desk, old paper ticket ledgers, one muted green canvas edge at the desk. Winter dusk through glass, kind low amber lamp. No people, no injuries, no blood. Restrained hand-painted editorial digital illustration, tactile paper grain, muted green, indigo blue, and winter amber, realistic proportions. No brands, logos, watermarks, or legible text.

### `station/office.png`

Original Caseveil mystery game asset in wide 3:2. Empty restored ticket office in the same small Korean decommissioned station museum. Ticket window with two wide horizontal compartments and a small cobalt square ceramic marker, amber brass desk light, varnished wooden ticket counter, dark green baseboards, quiet winter evening. No people, no readable words. Restrained hand-painted editorial digital illustration, tactile paper grain, muted green, indigo blue, and winter amber, realistic proportions. No brands, logos, watermarks, or legible text.

### `station/cast.png`

Original Caseveil mystery game asset in wide 3:2. Four evenly sized full-height portrait panels side by side in strict order, heads centered horizontally within their own panels about a third from top, Korean fictional adults equally sympathetic: first woman audio storyteller early thirties with cropped dark bob and deep olive corduroy jacket; second man restoration assistant late twenties with soft wave hair and maroon work apron over dark shirt; third man documentary photographer early forties with short parted hair, camera shoulder strap, muted blue field jacket; fourth woman archive curator mid forties with tied dark hair and camel knit jacket. Neutral natural poses. Restrained hand-painted editorial digital illustration, tactile paper grain, muted green, indigo blue, and winter amber, realistic proportions. No brands, logos, watermarks, or legible text.

### `station/props.png`

Original Caseveil mystery game asset in wide 3:2. Three equal vertical tabletop sections and exactly one independent object centered within each section, from left to right: small sample of torn muted green canvas with one coarse loose thread; ivory note with a very simple illustration of three parallel upright bars beside a tiny cobalt triangle, no text; old dull brass ticket clip with two folded cream slips behind it, no words. Each object fully inside its own third. Top-down quiet flat lay. Restrained hand-painted editorial digital illustration, tactile paper grain, muted green, indigo blue, and winter amber, realistic proportions. No brands, logos, watermarks, or legible text.

### `station/victim.png`

Original Caseveil mystery game asset in wide 3:2. Fictional Korean woman community oral-history archivist in her early forties, steady gentle gaze, shoulder-length dark hair and charcoal eggplant coat over cream knit scarf, in a railway station archive with softly blurred green wall tiles and dusk through glass. Portrait of the living fictional character, no injuries or blood. Restrained hand-painted editorial digital illustration, tactile paper grain, muted green, indigo blue, and winter amber, realistic proportions. No brands, logos, watermarks, or legible text.

### `snowlodge/scene.png`

Original Caseveil Korean mystery game wide 3:2 scene asset. Empty reading room in a fictional Korean mountain lodge during a snowstorm at night, pine walls, one large wooden map table, faded winter route maps, folded red fabric map cover and off-white ceramic teacup, frost on window, a small warm lamp. Interior only, no people, no blood, no injuries. Wide cinematic framing. Restrained hand-painted editorial digital illustration, fine tactile paper grain, natural proportions, snowy light blue outside and warm timber indoors, no logos, violence, watermarks, or legible text.

### `snowlodge/lobby.png`

Original Caseveil Korean mystery game wide 3:2 lobby asset. Quiet common room in the same Korean mountain lodge after a blizzard closes the paths, wool coats hanging by the vestibule, a timber bench with folded blankets, old displays of mountain photographs without text, wooden beams, warm amber against the cold blue snow visible out of the multipane window. Empty room, wide picture. Restrained hand-painted editorial digital illustration, fine tactile paper grain, natural proportions, snowy light blue outside and warm timber indoors, no logos, violence, watermarks, or legible text.

### `snowlodge/cast.png`

Original Caseveil Korean mystery game wide 3:2 cast asset. Four equal full-height editorial portrait strips from edge to edge, each face horizontally centered in its own strip about a third down from top, all fictional Korean adults, strict left to right: man mountain guide in his fifties with silver at temples and burgundy fleece vest; woman local records worker early forties with straight dark hair and charcoal wool cardigan; woman exhibit planner early thirties with cropped hair and mustard-brown canvas overshirt; man cooperative administrative clerk around forty with thin square glasses and dark forest-green knit jacket. Equally expressive calm neutral portraits. Restrained hand-painted editorial digital illustration, fine tactile paper grain, natural proportions, snowy light blue outside and warm timber indoors, no logos, violence, watermarks, or legible text.

### `snowlodge/props.png`

Original Caseveil Korean mystery game wide 3:2 props asset. Three distinct objects each inside its own equal-width third of a warm gray still-life table. Left an old red folded cloth cover for a large map. Middle two small rectangular translucent phosphorescent bookmark tabs, one teal with two narrow raised stripes and a small square notch, one pale lilac with a single broad embossed round motif on darker slate backing. Right a small heavy brown cardboard folder tied with neat string and a blank cream label. Top-down graphic but realistically painted as objects, no words, no numbers. Restrained hand-painted editorial digital illustration, fine tactile paper grain, natural proportions, snowy light blue outside and warm timber indoors, no logos, violence, watermarks, or legible text.

### `snowlodge/victim.png`

Original Caseveil Korean mystery game wide 3:2 victim asset. Living portrait of a fictional Korean male mountain archives researcher in his late forties, tousled black hair, dark navy wool shirt and a faded silver-gray scarf, steady eyes, against softly blurred maps inside a winter mountain lodge, no blood. Restrained hand-painted editorial digital illustration, fine tactile paper grain, natural proportions, snowy light blue outside and warm timber indoors, no logos, violence, watermarks, or legible text.

### `archive/inspection-first.png`

A1의 19시 22분 자동 점검 사진. `archive/scene.png`를 편집 대상으로, `archive/props.png`의 음반을 형태 참고로 사용했다.

Use case: precise-object-edit. Produce the first automated display-inspection photo for the original Caseveil mystery game. Image 1 is the edit target showing the empty circular cradle in the archive listening room. Image 2 is a reference only for the transparent chipped disc on its left; never copy the image-2 composition or its other items. Add exactly one thin clear glass audio disc with a small center hole, seated flat in the existing bronze circular cradle in image 1. It must be visibly glass, with a controlled pale reflection and one small semicircular crescent or scallop chip in the outer glass rim at approximately the upper-right as seen in the photo. The chip is negative space in the glass edge, not a drawn crescent symbol. Make it possible to see the notch when inspecting the full-size picture, without enlarging or highlighting it out of proportion. Preserve the entire camera angle, composition, cradle, headphones, lamp and surrounding dusky listening room as closely as possible so this is recognizably the same fixed inspection camera. Subtle amber reflections are fine. Do not add a person, letters, labels, UI, arrows, timestamps or watermarks. Match aspect ratio and existing hand-painted editorial style.

### `lighthouse/scene.png`

Use case: stylized-concept. Original Korean Caseveil mystery-game chapter cover. Wide 3:2 illustration of the empty fog-bell room of an old converted Korean lighthouse during a windstorm at night. Square stone room, dark worn blue timber panels, one large antique black maritime fog bell hanging at the center, plain wooden bench, a brass table lamp and pale stormlight from a narrow salt streaked window. Nearby wooden doors on opposite sides; no people, no bodies or blood. Facing the bell, clear spatial composition. Restrained editorial digital painting with tactile paper grain, natural proportions, stormy navy and ochre light. No readable text, letters, labels, logo or watermark.

### `lighthouse/cast.png`

Use case: stylized-concept. Wide 3:2 character portrait atlas for original Korean mystery game. Four EQUAL vertical panels, strict hard vertical dividers at 25%, 50%, 75%, each contains exactly one different fictional Korean adult. Each face centered horizontally in its panel and at 39% image height, head and shoulders. From left to right: (1) woman lighthouse keeper in her late forties, short permed hair, worn wine-colored wool vest over utility shirt; (2) woman marine textiles restorer in her thirties, long dark hair tied low, bone-colored collared coat; (3) man family representative in his early forties, rough cropped hair, steel-blue fisherman pullover; (4) woman exhibition documentarian in her early forties, jaw-length straight hair, dark evergreen sweater. Neutral, equally attentive expressions, equal lighting and importance. Restrained hand-painted editorial digital illustration, tangible paper grain, natural proportions. Color backgrounds respectively dusty sienna, desaturated navy, pale gray, muted olive. No text, symbols, labels, border, watermark.

### `portrait/scene.png`

Use case: stylized-concept. Landscape 3:2 cover illustration for a Korean literary detective game. The empty portrait room of a well-kept older Korean townhouse, former cellist's family home now slowly becoming a chamber-music foundation. A single painted portrait of a middle-aged Korean female cellist on the wall seen at an angle, rosewood table with angular corner visible, carefully folded shawl on an empty chair, closed inherited walnut cabinet on opposite wall. Cool late November rain beyond broad window and one warm table lamp. Atmospheric stillness. Hand-painted restrained editorial illustration, tactile paper grain, subdued honey brown, blue gray, burgundy. Natural proportions. No people in the room, no bodies, no blood, no readable text, no logo.

### `portrait/cast.png`

Use case: stylized-concept. Landscape 3:2 portrait sprite board for a Korean literary murder mystery game. Four exactly equal tall vertical panels with boundaries at 25%, 50%, 75%, each with one different original fictional Korean adult at eye level, head and shoulders. Center each face horizontally in its panel at 39% canvas height and keep the entire head inside the panel. From left to right: (1) man in his late fifties, salt-and-pepper hair combed neatly, heavy brow, sand-gray suit and scarf, retired arts foundation director; (2) woman in late forties, shoulder-length hair pinned back, olive quilted vest and beige knit, house steward; (3) woman in her mid thirties, short sloping bob, dark red wool blouse, professional chamber musician; (4) man in early thirties, round glasses, slightly wavy hair, deep blue cotton jacket, foundation registrar. Neutral expressions and equal lighting/emphasis. Hand-painted restrained Korean editorial illustration, tactile paper grain, believable anatomy. Soft distinct backgrounds, no text, no logo, no shared objects.

### `sluice/scene.png`

Use case: stylized-concept. Wide 3:2 chapter cover for an original Korean literary horror mystery game. Empty immersive theater set inside a former river pumping station, built to resemble a night waterkeeper's room. Shallow dry painted water channel, old concrete sluice frame, sparse wooden bench, dark folded curtains, greenish industrial glass, a single overhead amber practical light. Bare stage areas, haunting negative space and distinct simple silhouettes. Slight theatrical mist, no actual flood. Restrained Korean editorial digital painting, atmospheric tactile paper grain, shadowy blue-green and rust hues, natural texture, no people, no bodies, no blood, no readable text, logo or identifiable modern equipment.

### `sluice/cast.png`

Use case: stylized-concept. Wide 3:2 character portrait atlas for an original Korean literary horror mystery. Exactly four equal-width vertical panels with clean divisions on the quarter boundaries. Four different adult fictional Korean theater workers, one in each panel, face centered horizontally and at 39% canvas height. From left to right: (1) woman in her late forties, short straight graying hair, plum shirt and long charcoal overshirt, art director; (2) woman in her mid thirties, long hair tied back and uneven bangs, rusty brown canvas jacket, prop maker; (3) woman in her late twenties, blunt short black bob, one small silver stud and desaturated teal sweater, sound recordist; (4) man in his early forties, loosely tousled hair, washed black zip cardigan, understudy actor. Same neutral attention and lighting for everyone. Restrained Korean editorial digital painting with tactile paper grain, natural anatomy, dusky neutral backdrops. No text, logo, symbols, watermark or props.

### `dancearchive/scene.png`

Use case: stylized-concept. Wide 3:2 chapter cover for an original Korean literary detective game. Empty stage of a historic Korean modern dance archive the night before an award ceremony, viewed from just offstage. A large semitransparent gauze curtain on the left, one low plain wooden stool onstage, a stand with a blank frame and a small lamp in the wings, subdued strip lights reflecting on old dark wood floor, hints of a small auditorium. Elegant intimate backstage, muted black cherry and blue gray with restrained amber. Editorial hand-painted digital illustration with tactile paper grain and believable proportions. No people, no bodies, no blood, no readable text, no logo or watermarks.

### `dancearchive/cast.png`

Use case: stylized-concept. Wide 3:2 Korean literary mystery character portrait atlas, exactly four equal-width vertical panels, boundaries at 25 50 75 percent. One different fictional Korean adult per panel, face centered horizontally and at 39 percent canvas height, head and shoulders. Left to right: (1) man in his early fifties, tidy graying hair swept back, quiet black ballet warm-up coat with plum shirt, artistic director; (2) woman in her late fifties, wavy dark silver hair fastened in a loose bun, olive chore jacket, costume conservator; (3) younger woman in her thirties, straight black collar-length hair and round glasses, soft indigo shirt, archive registrar; (4) man in his late thirties, dark uneven fringe, understated rust knit over cream shirt, restoration photographer. Equal neutral expressions and soft lighting, natural anatomy. Restrained hand-painted editorial illustration with gentle paper grain, muted different backgrounds. No text or logo, no shared objects or figures crossing panels.

### `bathhouse/scene.png`

Use case: stylized-concept. Wide 3:2 environment illustration for an original Korean literary detective game, set in 1998. Empty back office and adjacent washroom corridor of a small South Korean neighborhood bathhouse after closing. Worn cream mosaic tiles and mint horizontal band, dark green wood half-door, tiny old office with an analog cassette recorder on laminate counter, spare wooden stool and a folded white towel, condensation on patterned glass, greenish fluorescent light with subdued warm desk lamp. Intimate worn textures, architectural clarity, restrained hand-painted Korean editorial illustration with tactile paper grain, believable late-1990s analog objects. No people, no bodies, no blood, no fire, no readable text, no logo, no watermark.

### `bathhouse/cast.png`

Use case: stylized-concept. A 3:2 landscape asset board of exactly four equally wide vertical portrait panels for an original Korean literary mystery, hard dividers at 25 50 75 percent. A different fictional Korean adult in each panel, head and shoulders with entire head inside, each face centered horizontally near 39 percent canvas height. Left to right: (1) Korean woman in her early fifties, short neat dark waved hair with some silver, slate-blue blouse with a dark vest, former bathhouse cashier; (2) Korean man in his late twenties, short black hair slightly mussed, gray-green woven work shirt, repair worker; (3) Korean woman in her mid-forties, side-parted hair tied back, muted plum quilted coat, hardware-shop owner; (4) Korean woman in her mid-thirties, hair in a low braid, worn russet windbreaker, neighborhood delivery cyclist. Neutral expressions and equally soft lighting. Restrained hand-painted Korean editorial art, subtle textured paper grain, distinct muted background hues. No props, words, logo, watermark, or characters crossing borders.

### `lanternfinal/scene.png`

Use case: stylized-concept. Wide 3:2 location art for an original Korean literary mystery game. Empty inspection room behind a lavish contemporary lighting-design competition, viewed from backstage. Closely spaced small design-lamp prototypes of paper and frosted acrylic on a bench, a tall half-open wooden model transport chest, dark teal room dividers, warm stage glow striking through a screen, glossy neutral floor and soft gray walls. Quiet contrast with the bright live-broadcast stage beyond. Elegant restrained editorial digital painting with subtle tactile paper texture and believable proportions, muted teal, apricot and paper white. No people, bodies, blood, readable writing, numbers, brands or watermark.

### `lanternfinal/cast.png`

Use case: stylized-concept. Wide 3:2 character sprite board for an original Korean literary mystery. Exactly four equal-width vertical panels with hard boundaries at 25%, 50%, 75%; each head centered in its own panel near 39% height, entirely inside panel. Four distinct fictional Korean adults, left to right: (1) young adult woman contestant and lighting designer in late twenties, jaw-length dark bob with side part, bone-white denim jacket with muted ochre shirt; (2) male broadcast floor producer in late forties, brushed-back slightly gray hair, charcoal utility jacket and dark mauve collar; (3) female prior champion and mentor in mid forties, long dark brown hair tied low, deep jade jacket, subtle calm features; (4) male arts journalist in early thirties, uneven short hair, round glasses, desaturated navy overshirt. Equally soft lighting and neutral attentive expressions, natural anatomy, distinct muted plain backgrounds. Korean hand-painted editorial illustration with tactile paper grain. No logo, text, number, watermark or shared objects across panels.

### `gardenstudio/scene.png`

Use case: stylized-concept. Wide 3:2 environment cover for an original Korean literary detective game. Empty interior of an old tasteful Korean estate house adapted into a textile atelier, at night just after a private reception. A tall shadowy window shows an adjacent wing beyond a small courtyard, folding screens, faded cream walls, a small two-step wooden landing between atelier and narrow hall, a maple worktable with quietly folded fabrics and a single low lamp, sparse putty-gray and brown textiles. Layered spatial depth and low reflections, restrained Korean hand-painted editorial digital illustration with tactile paper-grain, muted umber, deep plum and warm amber against cool darkness. Believable anatomy of the space. No people, injuries, bodies, blood, readable marks, numbers, logos or watermark.

### `gardenstudio/cast.png`

Use case: stylized-concept. A wide 3:2 portrait atlas for an original Korean literary mystery. Exactly four equal-width vertical panels with hard borders at 25%, 50%, 75%. One separate fictional Korean adult in each panel, face centered horizontally near 39% canvas height and entire head inside its panel, head-and-shoulders. Left to right: (1) man in late thirties with neat swept-back black hair, graphite-gray suit and dark plum shirt, controlled expression, wealthy former fiancé; (2) man in mid thirties with curly short hair, soft clay-colored chore jacket, childhood friend and set carpenter; (3) mature woman in early sixties, short wavy gray hair, dark brown woven coat, experienced textile conservator and mentor; (4) woman in early thirties with a blunt dark bob, muted blue-gray jacket and solid cream scarf, independent arts editor. Equal visual emphasis and neutral soft lighting. Restrained hand-painted Korean editorial illustration with tactile paper grain, muted different neutral backdrops. No words, symbols, logos, watermark or shared objects across panels.

### `nightship/scene.png`

Use case: stylized-concept. Wide 3:2 original Korean literary mystery location art. Empty inner exhibition storeroom on a restored luxury overnight passenger ship named only in the game's text. Narrow brass handrail, ribbed varnished wood, closed dark canvas exhibit crates and a plain registration desk, dim jade-blue reflection from a small porthole, faint gold harbor lights, intimate nocturnal atmosphere. Restrained hand-painted Korean editorial digital illustration with tactile paper grain and believable material depth. No people, bodies, blood, weapon, legible text or logo.

### `nightship/cast.png`

Use case: stylized-concept. Wide 3:2 character atlas for an original Korean literary mystery. Exactly four equal-width vertical panels, straight boundaries at 25%, 50%, 75%. One different fictional Korean adult with face centered in each panel at 39% canvas height, head and shoulders. Left to right: (1) man in early fifties, dark silver narrow side part, charcoal casual captain jacket with no insignia; (2) man in late thirties, neat wavy dark hair, russet waistcoat over plain dark shirt, ship restaurant supervisor; (3) woman in early thirties, short black blunt bob, dusty teal work jacket, video archive conservator; (4) woman in early forties, shoulder-length brown hair tied loosely low, warm gray soft wool blazer, ship performance coordinator. Equal neutral emphasis, no props, no text or logos. Restrained paper-grain Korean editorial digital painting, natural proportions, four distinct dim backdrops.

### `nightport/scene.png`

Use case: stylized-concept. Wide 3:2 original Korean literary mystery location art. Empty passenger ferry terminal at midnight outside a refined exhibition ship at berth, seen from the covered gangway, a single row of muted overhead amber lights, damp blue-gray paving, empty baggage desk, gray green metal walls and an illuminated but textless information panel, dock reflections through windows. Atmospheric Korean editorial digital painting, grainy softly rendered material, sparse composed shapes, contemporary South Korean port. No people, bodies, wounds, readable text, logo or watermark.

### `nightport/cast.png`

Use case: stylized-concept. 3:2 landscape character atlas, exactly two equal-width portrait panels separated cleanly at center, one original fictional Korean adult head-and-shoulders in each panel, heads horizontally centered near 39% height. Left woman in late forties with a short lightly silvered cut, deep navy terminal staff jacket over a taupe shirt, reflective steady face. Right man in early forties with short dark work-worn hair, slight brow line, faded indigo chambray shirt and olive utility layer, port repair supervisor. Equal neutral expressions and emphasis, muted warm gray backdrops. Restrained hand-painted Korean editorial portrait with tactile paper grain and natural anatomy. No badges, words, symbols, weapons, or logo.

### `courtyardbench/scene.png`

Use case: stylized-concept. Wide 3:2 original Korean literary detective game location art. Empty residents' community repair room at the ground floor of a lived-in Seoul apartment complex, late evening. Pale worn walls, cork pegboard neatly hung with a few ordinary hand tools, craft workbench and card box, cream and pine storage shelves, sliding glass window with the courtyard bench and planted hedge faintly visible beyond. A warm task lamp and cool blue lights from residents' windows. Believable everyday Seoul apartment atmosphere. Restrained hand-painted Korean editorial digital illustration with subtle tactile paper grain. No people, bodies, blood, fire, readable writing, brand, logo, or watermark.

### `courtyardbench/cast.png`

Use case: stylized-concept. Wide 3:2 landscape character portrait atlas for an original Korean literary mystery. Exactly four equal-width vertical panels with clear lines at quarters, each face centered horizontally at 39 percent height with entire head inside the panel, head and shoulders. Left to right: (1) Korean woman around 61, short wavy salt-and-pepper hair, earthy ochre knit vest and cream shirt, apartment seamstress and workshop resident; (2) Korean man around 31, dark straight hair falling slightly across forehead, charcoal casual work jacket and gray crew neck, adult son and community room accountant; (3) Korean man in late forties, simple short dark hair and broad tired face, faded teal utility jacket, facilities repair technician; (4) Korean woman in early forties, straight chin-length dark hair with a few gray strands, soft blue cardigan, resident representative. Neutral expressions and equal soft lighting. Restrained hand-painted Korean editorial illustration with natural anatomy, visible paper grain, different muted neutral backgrounds. No numbers, text, logos, props, borders outside the four panels, or people crossing them.

### `rainyard/scene.png`

Use case: stylized-concept. Wide 3:2 original Korean literary detective game location illustration. Empty small two-lane fork by a closed old neighborhood market undergoing redevelopment in the South Korean outskirts shortly before dawn. Oblique street view, damp crosswalk and patched asphalt, shuttered low shops, ordinary silver compact press car stopped at the curb near a slightly tilted blank rolling site notice stand, dim amber streetlamp, blue-gray mist, weathered construction hoarding with no legible text, dark footpath beyond one fork. Quiet mundane believable road setting. Restrained hand-painted Korean editorial digital art, tactile paper grain, richly observed worn surfaces and soft color. No people, bodies, blood, broken glass closeups, text, logos or watermarks.

### `rainyard/cast.png`

Use case: stylized-concept. Wide 3:2 original Korean literary detective game portrait atlas. Exactly four equal-width vertical panels separated at quarters. Each contains one distinct fictional Korean adult, face centered horizontally near 39 percent height and entire head in own panel. Left to right: (1) woman around 41, shoulder-length black hair in low loose knot, aubergine knit over beige shirt, neighborhood redevelopment liaison with a steady expression; (2) man around 35, short casually tousled hair, faded teal work jacket, night courier and former source; (3) woman around 34, short side-parted bob, pale gray collared raincoat over a navy shirt, competing regional journalist; (4) man in late forties, black hair lightly graying, simple charcoal canvas vest over warm navy long-sleeve, site sign surveyor. Consistent quiet expression, evenly soft light and different muted flat backdrops. Restrained hand-painted Korean editorial art with tactile paper grain and natural anatomy. No readable text, brand, logo, props, watermark or person crossing panel lines.

### `stormarchive/scene.png`

Use case: stylized-concept. Website murder mystery game background, landscape 3:2. Korean noir illustrated webtoon, painterly realistic line and muted navy indigo. Old Korean wooden mountain lodge converted to a small photographic archive during a torrential midnight storm, wide exterior at dark tree line with a single amber lit window on the ground floor, storm-cloud light catches the forest and wet slate path. Emphasize window with simple clear rectangular panes and low timber eaves. Quiet isolation. No silhouettes, people, bodies, injuries, weapons, lettering, marks or logos.

### `stormarchive/cast.png`

Use case: illustration-story. Four character portraits atlas for Korean mystery game in four equal adjoining vertical panels across a 3:2 landscape canvas. Detailed restrained Korean noir webtoon brush line, chest-up, each head centered horizontally at 12.5%,37.5%,62.5%,87.5% and vertically at about 35% of canvas, equal sized full heads. Left to right four fictional contemporary South Korean adults: 54-year-old man lodge owner wavy graying black hair, dark green knit; 29-year-old woman archival assistant neat short wavy bob, cream cardigan; 46-year-old woman mountain surveyor straight shoulder length hair tied low, navy field jacket; 39-year-old man fine photography dealer side-parted black hair, charcoal cardigan. Similar size and lighting each, cool slate neutral backdrop. Evenly present natural neutral expressions, no singled-out threatening pose. No borders, typography, numbers, gore or weapons.

### `finalcue/scene.png`

Use case: stylized-concept. Original Korean web mystery game visual, wide 3:2 landscape. Empty contemporary Korean independent television studio's small late-night editing room, viewed from the entrance. Dark desk, empty overturned-in-angle but upright chair, several small monitors with abstract timeline blocks but no legible characters, headphones lying neatly, muted blue-gray upholstery and dim amber practical light, still after-hours quiet. Korean editorial graphic novel digital painting, natural proportions, subtle paper grain. No people, bodies, blood, weapons, typography, logos or watermark.

### `finalcue/cast.png`

Use case: illustration-story. Four head-and-shoulders portraits atlas for an original Korean literary mystery game. Wide 3:2 canvas with four exactly equal-width adjacent vertical portrait panels; no gutters, each head fully centered on x=12.5%,37.5%,62.5%,87.5% within its own panel, head center y=37%, similarly sized. Left to right four fictional contemporary Korean adults: male television mystery panellist about 39 with short center-parted hair and gray fitted knit blazer; female head writer about 43 with asymmetrical dark wavy shoulder-length hair and rust cardigan; female stage panellist about 32 with pixie black hair and green-gray jacket; male sound director about 51 with silver-streaked dark curls, square glasses and indigo overshirt. All have calm everyday expressions and neutral equal emphasis. Restrained painterly Korean graphic novel character art, natural anatomy, soft paper grain, four muted backdrops. No text, logos, props, badges or weaponry.

### `rawrecord/scene.png`

Use case: stylized-concept. Original Korean web mystery game background, 3:2 landscape. Back archive room of a small Korean indie TV production studio in early dawn, modest listening station and partially open shallow drawer of organized paper sleeves, vintage monitor showing abstract blank bars without numbers, orderly file boxes, pale bluish windows, a low amber desk light. Painted Korean editorial graphic novel, tactile matte paper and dusty muted grays. Quiet, believable work space. No people, bodies, wounds, weapons, readable text, logos or watermark.

### `pollsquare/scene.png`

Use case: stylized-concept. 3:2 landscape visual for an original Korean literary mystery game. Empty equipment return courtyard immediately behind a modest campaign-stage complex in a fictional Korean city at night, view from ground level. Wet tiled paving, stacked lightweight stage flight cases along a painted low concrete wall, dark unoccupied wheeled platform, soundstage entrance and one distant amber security light, backdrop of plain urban brick buildings. Restrained hand-painted Korean graphic novel with graphite lines, tactile paper grain, cool gray-blue with subtle warm ochre. Realistic scale and ordinary municipal architecture. No people, bodies, injuries, weapons, campaign branding, symbols, text, or watermark.

### `pollsquare/cast.png`

Use case: illustration-story. 3:2 landscape portrait atlas for an original Korean literary mystery. Exactly four adjacent equal-width vertical panels without gutters, head and shoulders and the whole head inside its own panel, each face centered horizontally within its panel and around 37% of canvas height. Four distinct fictional Korean adults left to right: (1) woman around 48, rival presidential candidate, thoughtful wide-set face, long bob with a few gray streaks and muted navy blazer; (2) man around 46, campaign treasurer, narrow face and tidy side-parted black hair, dark taupe suit with no tie; (3) woman around 53, runs a neighborhood relief foundation, wavy short black hair with silver at temples and olive knit jacket over ochre blouse; (4) man around 34, live audio producer, slightly wavy short hair and rust work jacket with plain dark shirt. Equal soft lighting and similar head sizes, quiet composed neutral expressions. Contemporary Korean editorial hand-painted art with tactile paper grain and natural anatomy. No text, flags, pins, weapons, gore, logos or watermark.

### `lastorder/scene.png.png`

Use case: stylized-concept. Original Korean web mystery game, 3:2 landscape. An empty midsize high-end contemporary Korean tasting restaurant's professional kitchen just before dawn, cold-storage door at far right with frosted metal surface and small industrial frame, bare open stainless plating counter to left, orderly beige crates and slate green tile wall, dim cool blue task light, soft early morning amber through narrow high window. View from kitchen entrance. Observed everyday architecture with believable small restaurant scale, restrained hand-painted Korean editorial graphic novel with tactile paper grain and cool slate tones. No people, bodies, injury, knives, blood, food packaging text, letters, logo or watermark.

### `lastorder/cast.png.png`

Use case: illustration-story. 3:2 landscape portrait atlas for an original Korean literary mystery. Four exactly equal-width adjoining vertical panels, no gutters, center each full head horizontally at 12.5%,37.5%,62.5%,87.5% and vertically around 38%. Equal head size, head and shoulders. Left to right four distinct fictional contemporary Korean adults: (1) a woman in her late thirties, sous-chef, loosely tied back dark wavy hair and cream chef jacket with no text, thoughtful; (2) a man in his late forties, restaurant operations director, dark side-parted hair with a little gray and dark blue overshirt over knit tee, reserved; (3) a woman in early thirties, dining floor manager, sharp short bob, dusty ochre collared shirt, attentive; (4) a man in late thirties, prep hand, slightly tousled short hair, round glasses and muted sage apron, quiet. Consistent neutral everyday expressions, same emphasis and soft lighting in each panel. Korean editorial character painting with natural anatomy, tactile paper grain, four distinct soft slate and neutral backdrops. No writing, branding, props, logos, weapons or gore.

### `secondinspection/scene.png.png`

Use case: stylized-concept. Original Korean web mystery game, landscape 3:2. Empty police training institute reconstruction classroom at dusk, with a mock municipal inspection-room doorway built in a practical old beige concrete classroom, glazed transom and simple modern classroom lights, archiving board with blank cards, no writing, a dark-green vinyl floor, and one windowsill catching gray late light. Dim realistic Korean public educational building. Restrained hand-painted Korean editorial graphic novel, natural shadows, tactile paper grain, beige and blue-green accents. No people, bodies, mannequins, weapons, injury, blood, readable typography, symbols, badges, logos or watermark.

### `secondinspection/cast.png.png`

Use case: illustration-story. 3:2 landscape atlas for an original Korean literary mystery. Four exactly equal-width vertical portrait panels adjacent without gutters. Place each entire head centered horizontally at 12.5%, 37.5%, 62.5% and 87.5% and vertically at approximately 40%, with similar head sizes. Left to right four fictional contemporary Korean adults: (1) a middle-aged high-ranking academy administrator man in his mid-fifties, graying neatly swept hair and subdued dark cardigan over gray shirt; (2) a woman police-academy instructor in her late forties, precise chin-length dark hair, slate jacket with no insignia; (3) a woman trainee around thirty, wavy hair pulled low with a pale sand blouse beneath gray-green training jacket; (4) a man trainee in his early thirties, short tousled dark hair, deep rust knit under neutral charcoal training jacket. Even lighting, neutral expressions, restrained paper-grain Korean editorial character painting and natural anatomy. No figures crossing the partitions, lettering, branding, props, insignia, weapons, blood or watermark.
