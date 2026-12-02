// Lexicon Play — Spark Chain: the word list. Hand-picked common English words,
// 3 to 8 letters, grouped by first letter so chain coverage is easy to check.
// A word is playable only when it appears here, so the list is the referee.
import { FRIENDLY_ENDINGS } from './config.js';
export const WORDS = [
  // A
  'able', 'about', 'above', 'absent', 'accent', 'accept', 'access', 'across', 'action', 'active',
  'actor', 'actual', 'acute', 'adapt', 'admit', 'adopt', 'adult', 'advice', 'advise', 'affair',
  'affect', 'afford', 'afraid', 'after', 'again', 'agent', 'agree', 'ahead', 'alarm', 'album',
  'alert', 'alike', 'alive', 'allow', 'almost', 'alone', 'along', 'aloud', 'alpha', 'already',
  'also', 'alter', 'always', 'amaze', 'amber', 'amount', 'anchor', 'ancient', 'anger', 'angle',
  'angry', 'animal', 'answer', 'ant', 'apart', 'apple', 'apply', 'april', 'apron', 'area',
  'argue', 'arise', 'armor', 'army', 'around', 'arrange', 'arrest', 'arrive', 'arrow', 'art',
  'ash', 'aside', 'ask', 'asleep', 'aspect', 'assume', 'atlas', 'atom', 'attack', 'attempt',
  'attend', 'august', 'aunt', 'author', 'autumn', 'avoid', 'awake', 'award', 'aware', 'awful',
  // B
  'baby', 'back', 'badge', 'bag', 'bake', 'balance', 'ball', 'ban', 'band', 'bank',
  'bar', 'bare', 'bark', 'barn', 'base', 'basic', 'basket', 'bath', 'battle', 'bay',
  'beach', 'beam', 'bean', 'bear', 'beard', 'beast', 'beat', 'beauty', 'bed', 'bee',
  'beef', 'beer', 'before', 'begin', 'behalf', 'behave', 'behind', 'being', 'belief', 'bell',
  'belong', 'below', 'belt', 'bench', 'bend', 'benefit', 'berry', 'beside', 'best', 'bet',
  'better', 'beyond', 'bias', 'bid', 'big', 'bill', 'bird', 'birth', 'bit', 'bite',
  'bitter', 'black', 'blade', 'blame', 'blank', 'blast', 'bleed', 'blend', 'bless', 'blind',
  'block', 'blood', 'blow', 'blue', 'board', 'boat', 'body', 'boil', 'bold', 'bolt',
  'bomb', 'bond', 'bone', 'book', 'boost', 'boot', 'border', 'born', 'borrow', 'boss',
  'both', 'bottle', 'bottom', 'bought', 'bound', 'bowl', 'box', 'boy', 'brain', 'branch',
  'brave', 'bread', 'break', 'breath', 'breeze', 'brick', 'bridge', 'brief', 'bright', 'bring',
  'broad', 'broke', 'brook', 'brother', 'brown', 'brush', 'bubble', 'bucket', 'budget', 'build',
  'bulb', 'bulk', 'bull', 'bump', 'bunch', 'burn', 'burst', 'bury', 'bus', 'bush',
  'busy', 'butter', 'button', 'buy',
  // C
  'cabin', 'cable', 'cake', 'calm', 'camera', 'camp', 'can', 'cancel', 'cancer', 'candle',
  'candy', 'cap', 'capital', 'captain', 'car', 'carbon', 'card', 'care', 'career', 'careful',
  'carpet', 'carry', 'cart', 'case', 'cash', 'cast', 'castle', 'cat', 'catch', 'cause',
  'ceiling', 'celebrate', 'cell', 'cent', 'center', 'central', 'century', 'cereal', 'certain', 'chain',
  'chair', 'chalk', 'chance', 'change', 'channel', 'chaos', 'chapter', 'charge', 'charity', 'chart',
  'chase', 'chat', 'cheap', 'check', 'cheek', 'cheese', 'chef', 'chest', 'chicken', 'chief',
  'child', 'chip', 'choice', 'choose', 'chop', 'church', 'circle', 'citizen', 'city', 'civil',
  'claim', 'class', 'clause', 'clay', 'clean', 'clear', 'clerk', 'clever', 'click', 'client',
  'cliff', 'climb', 'clock', 'close', 'cloth', 'cloud', 'club', 'clue', 'coach', 'coal',
  'coast', 'coat', 'code', 'coffee', 'coin', 'cold', 'collect', 'college', 'color', 'column',
  'come', 'comedy', 'comfort', 'comic', 'command', 'comment', 'common', 'company', 'compare', 'compete',
  'complex', 'concept', 'concern', 'concert', 'conduct', 'confirm', 'connect', 'consider', 'consist', 'contact',
  'contain', 'content', 'contest', 'context', 'control', 'cook', 'cool', 'copper', 'copy', 'core',
  'corn', 'corner', 'correct', 'cost', 'cotton', 'couch', 'could', 'count', 'country', 'couple',
  'courage', 'course', 'court', 'cousin', 'cover', 'crack', 'craft', 'crash', 'crazy', 'cream',
  'create', 'credit', 'creek', 'crew', 'crime', 'crisis', 'crisp', 'critic', 'crop', 'cross',
  'crowd', 'crown', 'crucial', 'cruel', 'crush', 'cry', 'culture', 'cup', 'cure', 'curious',
  'current', 'curtain', 'curve', 'custom', 'cut', 'cycle',
  // D
  'dad', 'daily', 'damage', 'dance', 'danger', 'dare', 'dark', 'data', 'date', 'daughter',
  'dawn', 'day', 'dead', 'deal', 'dear', 'death', 'debate', 'debt', 'decade', 'decide',
  'decision', 'declare', 'deep', 'deer', 'defeat', 'defend', 'define', 'degree', 'delay', 'deliver',
  'demand', 'demo', 'dense', 'deny', 'depart', 'depend', 'deposit', 'depth', 'deputy', 'derive',
  'describe', 'desert', 'design', 'desire', 'desk', 'despite', 'detail', 'detect', 'develop', 'device',
  'devote', 'dialog', 'diamond', 'diary', 'dice', 'die', 'diet', 'differ', 'dinner', 'direct',
  'dirt', 'dirty', 'disc', 'discover', 'discuss', 'disease', 'dish', 'dismiss', 'display', 'distance',
  'distant', 'distinct', 'divide', 'doctor', 'dog', 'doll', 'dollar', 'door', 'double', 'doubt',
  'dough', 'down', 'dozen', 'draft', 'drag', 'dragon', 'drain', 'drama', 'draw', 'dream',
  'dress', 'drift', 'drink', 'drive', 'driver', 'drop', 'drum', 'dry', 'duck', 'due',
  'dull', 'dump', 'dust', 'duty',
  // E
  'each', 'eager', 'eagle', 'ear', 'early', 'earn', 'earth', 'ease', 'easily', 'east',
  'easy', 'eat', 'echo', 'edge', 'edit', 'educate', 'effect', 'effort', 'egg', 'eight',
  'either', 'elbow', 'elder', 'elect', 'elegant', 'element', 'elephant', 'elite', 'else', 'email',
  'ember', 'emerge', 'emotion', 'empire', 'employ', 'empty', 'enable', 'end', 'enemy', 'energy',
  'engage', 'engine', 'enjoy', 'enough', 'enter', 'entire', 'entry', 'envelope', 'envy', 'equal',
  'equip', 'error', 'escape', 'essay', 'estate', 'estimate', 'ethics', 'even', 'evening', 'event',
  'every', 'evidence', 'evil', 'exact', 'exam', 'examine', 'example', 'exceed', 'except', 'exchange',
  'excite', 'excuse', 'exercise', 'exhaust', 'exhibit', 'exist', 'exit', 'expand', 'expect', 'expert',
  'explain', 'explode', 'explore', 'export', 'expose', 'express', 'extend', 'extra', 'extreme', 'eye',
  // F
  'face', 'fact', 'factor', 'fade', 'fail', 'faint', 'fair', 'faith', 'fall', 'false',
  'fame', 'family', 'famous', 'fan', 'fancy', 'far', 'farm', 'fashion', 'fast', 'fat',
  'fate', 'father', 'fault', 'favor', 'fear', 'feast', 'feather', 'feature', 'february', 'fee',
  'feed', 'feel', 'fellow', 'fence', 'festival', 'fetch', 'fever', 'few', 'fiber', 'fiction',
  'field', 'fierce', 'fight', 'figure', 'file', 'fill', 'film', 'final', 'finance', 'find',
  'fine', 'finger', 'finish', 'fire', 'firm', 'first', 'fish', 'fit', 'fix', 'flag',
  'flame', 'flash', 'flat', 'flavor', 'flee', 'fleet', 'flesh', 'flight', 'float', 'flood',
  'floor', 'flour', 'flow', 'flower', 'fluid', 'fly', 'focus', 'fog', 'fold', 'folk',
  'follow', 'food', 'fool', 'foot', 'for', 'force', 'forest', 'forget', 'fork', 'form',
  'formal', 'former', 'forth', 'fortune', 'forward', 'found', 'frame', 'free', 'freeze', 'french',
  'frequent', 'fresh', 'friend', 'frog', 'from', 'front', 'frost', 'fruit', 'fuel', 'full',
  'fun', 'fund', 'funny', 'future',
  // G
  'gain', 'galaxy', 'game', 'gap', 'garage', 'garden', 'garlic', 'gas', 'gate', 'gather',
  'gave', 'gear', 'gem', 'gender', 'general', 'genius', 'gentle', 'genuine', 'gesture', 'ghost',
  'giant', 'gift', 'giggle', 'girl', 'give', 'glad', 'glance', 'glass', 'gleam', 'glide',
  'globe', 'glory', 'glove', 'glow', 'goal', 'goat', 'gold', 'golden', 'golf', 'good',
  'goose', 'gorgeous', 'gossip', 'govern', 'grab', 'grace', 'grade', 'grain', 'grand', 'grant',
  'grape', 'graph', 'grasp', 'grass', 'grateful', 'grave', 'gray', 'great', 'green', 'greet',
  'grid', 'grief', 'grin', 'grip', 'grocery', 'ground', 'group', 'grow', 'growth', 'guard',
  'guess', 'guest', 'guide', 'guilt', 'guitar', 'gun', 'guy',
  // H
  'habit', 'hair', 'half', 'hall', 'hand', 'handle', 'hang', 'happen', 'happy', 'hard',
  'harm', 'harvest', 'hat', 'hate', 'have', 'hawk', 'hazard', 'head', 'heal', 'health',
  'healthy', 'hear', 'heart', 'heat', 'heaven', 'heavy', 'heel', 'height', 'hello', 'helmet',
  'help', 'hence', 'herb', 'here', 'hero', 'hidden', 'hide', 'high', 'hill', 'hint',
  'hip', 'hire', 'history', 'hit', 'hobby', 'hold', 'hole', 'holiday', 'hollow', 'holy',
  'home', 'honest', 'honor', 'hook', 'hope', 'horizon', 'horn', 'horse', 'hospital', 'host',
  'hotel', 'hour', 'house', 'huge', 'human', 'humor', 'hunt', 'hurry', 'hurt', 'husband',
  // I
  'ice', 'icon', 'idea', 'ideal', 'identify', 'idle', 'ignore', 'ill', 'image', 'imagine',
  'immediate', 'impact', 'imply', 'import', 'improve', 'inch', 'income', 'indeed', 'index', 'indoor',
  'infant', 'inform', 'injury', 'inner', 'input', 'insect', 'inside', 'insight', 'insist', 'inspire',
  'install', 'instead', 'instrument', 'insult', 'intend', 'interest', 'internal', 'invite', 'involve', 'iron',
  'island', 'isolate', 'issue', 'item', 'itself',
  // J
  'jacket', 'jail', 'jam', 'january', 'japan', 'jar', 'jaw', 'jazz', 'jealous', 'jeans',
  'jelly', 'jet', 'jewel', 'job', 'join', 'joint', 'joke', 'jolly', 'journal', 'journey',
  'joy', 'judge', 'juice', 'july', 'jump', 'june', 'jungle', 'junior', 'jury', 'just',
  // K
  'keen', 'keep', 'key', 'kick', 'kid', 'kill', 'kind', 'king', 'kiss', 'kitchen',
  'kite', 'knee', 'knife', 'knock', 'know', 'knowledge',
  // L
  'lab', 'label', 'labor', 'ladder', 'lady', 'lake', 'lamp', 'land', 'language', 'lantern',
  'lap', 'large', 'laser', 'last', 'late', 'laugh', 'launch', 'law', 'lawn', 'layer',
  'lazy', 'lead', 'leader', 'leaf', 'league', 'lean', 'learn', 'leather', 'leave', 'lecture',
  'left', 'leg', 'legal', 'lemon', 'lend', 'length', 'lens', 'lesson', 'let', 'letter',
  'level', 'library', 'license', 'lie', 'life', 'lift', 'light', 'like', 'likely', 'limit',
  'line', 'link', 'lion', 'lip', 'liquid', 'list', 'listen', 'little', 'live', 'load',
  'loan', 'local', 'lock', 'log', 'logic', 'lonely', 'long', 'look', 'loose', 'lose',
  'loss', 'lost', 'lot', 'loud', 'love', 'low', 'loyal', 'luck', 'lucky', 'luggage',
  'lunch',
  // M
  'machine', 'mad', 'magic', 'mail', 'main', 'major', 'make', 'male', 'mall', 'man',
  'manage', 'manner', 'many', 'map', 'march', 'margin', 'marine', 'mark', 'market', 'marry',
  'mask', 'mass', 'master', 'match', 'mate', 'math', 'matter', 'may', 'maybe', 'mayor',
  'meal', 'mean', 'measure', 'meat', 'media', 'medical', 'meet', 'melody', 'melt', 'member',
  'memory', 'mental', 'mention', 'menu', 'mercy', 'mere', 'merit', 'message', 'metal', 'method',
  'middle', 'might', 'mild', 'mile', 'milk', 'mill', 'mind', 'mine', 'minor', 'minute',
  'miracle', 'mirror', 'miss', 'mistake', 'mix', 'mode', 'model', 'modern', 'modest', 'moment',
  'money', 'monitor', 'monkey', 'month', 'mood', 'moon', 'moral', 'more', 'morning', 'most',
  'mother', 'motion', 'motor', 'mountain', 'mouse', 'mouth', 'move', 'movie', 'much', 'mud',
  'multiple', 'murder', 'muscle', 'museum', 'music', 'must', 'mutual', 'myself', 'mystery',
  // N
  'nail', 'name', 'narrow', 'nation', 'native', 'natural', 'nature', 'navy', 'near', 'nearly',
  'neat', 'necessary', 'neck', 'need', 'needle', 'negative', 'neighbor', 'neither', 'nerve', 'nest',
  'net', 'network', 'neutral', 'never', 'new', 'news', 'next', 'nice', 'night', 'nine',
  'noble', 'nod', 'noise', 'none', 'noon', 'nor', 'normal', 'north', 'nose', 'note',
  'nothing', 'notice', 'notion', 'novel', 'november', 'now', 'number', 'nurse', 'nut',
  // O
  'oak', 'obey', 'object', 'observe', 'obtain', 'obvious', 'occasion', 'ocean', 'october', 'odd',
  'off', 'offer', 'office', 'officer', 'often', 'oil', 'okay', 'old', 'olive', 'olympic',
  'omit', 'on', 'once', 'one', 'onion', 'only', 'onto', 'open', 'opera', 'opinion',
  'opponent', 'option', 'orange', 'orbit', 'order', 'ordinary', 'organ', 'origin', 'other', 'ought',
  'ounce', 'our', 'out', 'outcome', 'outer', 'output', 'outside', 'oven', 'over', 'owe',
  'own', 'owner', 'oxygen',
  // P
  'pace', 'pack', 'package', 'page', 'pain', 'paint', 'pair', 'palace', 'pale', 'palm',
  'pan', 'panel', 'panic', 'paper', 'parade', 'parent', 'park', 'part', 'party', 'pass',
  'past', 'path', 'patient', 'pattern', 'pause', 'pay', 'peace', 'peach', 'peak', 'peanut',
  'pear', 'pen', 'pencil', 'people', 'pepper', 'perfect', 'perform', 'perhaps', 'period', 'permit',
  'person', 'pet', 'phase', 'phone', 'photo', 'phrase', 'physical', 'piano', 'pick', 'picture',
  'piece', 'pig', 'pile', 'pilot', 'pin', 'pink', 'pint', 'pioneer', 'pipe', 'pitch',
  'pizza', 'place', 'plain', 'plan', 'plane', 'planet', 'plant', 'plastic', 'plate', 'play',
  'player', 'pleasant', 'please', 'pledge', 'plenty', 'plot', 'plug', 'plus', 'pocket', 'poem',
  'poet', 'point', 'poison', 'polar', 'police', 'policy', 'polite', 'pond', 'pool', 'poor',
  'pop', 'popular', 'pork', 'port', 'pose', 'position', 'positive', 'possess', 'post', 'pot',
  'potato', 'pound', 'pour', 'powder', 'power', 'praise', 'pray', 'precise', 'predict', 'prefer',
  'prepare', 'present', 'president', 'press', 'pressure', 'pretty', 'prevent', 'price', 'pride', 'priest',
  'primary', 'prime', 'prince', 'print', 'prior', 'prison', 'private', 'prize', 'probably', 'problem',
  'proceed', 'process', 'produce', 'product', 'profile', 'profit', 'program', 'progress', 'project', 'promise',
  'prompt', 'proof', 'proper', 'propose', 'protect', 'proud', 'prove', 'provide', 'public', 'publish',
  'pull', 'pulse', 'pump', 'punch', 'pupil', 'purchase', 'pure', 'purple', 'purpose', 'pursue',
  'push', 'put', 'puzzle',
  // Q
  'quality', 'quarter', 'queen', 'question', 'quick', 'quiet', 'quit', 'quite', 'quiz',
  // R
  'rabbit', 'race', 'radio', 'rail', 'rain', 'raise', 'rally', 'random', 'range', 'rank',
  'rapid', 'rare', 'rate', 'rather', 'raw', 'reach', 'react', 'read', 'ready', 'real',
  'reason', 'rebel', 'recall', 'receive', 'recent', 'recipe', 'reckon', 'record', 'recover', 'red',
  'reduce', 'refer', 'reflect', 'reform', 'refuse', 'regard', 'region', 'regret', 'regular', 'reject',
  'relate', 'relax', 'release', 'relief', 'rely', 'remain', 'remark', 'remember', 'remind', 'remote',
  'remove', 'rent', 'repair', 'repeat', 'replace', 'reply', 'report', 'represent', 'require', 'rescue',
  'research', 'reserve', 'resist', 'resolve', 'resort', 'resource', 'respect', 'respond', 'rest', 'result',
  'return', 'reveal', 'review', 'reward', 'rice', 'rich', 'ride', 'ridge', 'right', 'ring',
  'rise', 'risk', 'river', 'road', 'roast', 'rock', 'rocket', 'role', 'roll', 'romantic',
  'roof', 'room', 'root', 'rope', 'rose', 'rough', 'round', 'route', 'royal', 'rub',
  'rude', 'rug', 'rule', 'run', 'rural', 'rush', 'rust',
  // S
  'sad', 'safe', 'sail', 'salad', 'sale', 'salt', 'same', 'sample', 'sand', 'satisfy',
  'sauce', 'save', 'say', 'scale', 'scan', 'scarce', 'scene', 'scent', 'scheme', 'school',
  'science', 'scissors', 'score', 'scout', 'scrap', 'scream', 'screen', 'script', 'sea', 'seal',
  'search', 'season', 'seat', 'second', 'secret', 'section', 'sector', 'secure', 'see', 'seed',
  'seek', 'seem', 'select', 'self', 'sell', 'send', 'senior', 'sense', 'sentence', 'separate',
  'series', 'serious', 'serve', 'session', 'set', 'settle', 'seven', 'several', 'severe', 'shade',
  'shadow', 'shake', 'shall', 'shame', 'shape', 'share', 'sharp', 'she', 'sheep', 'sheet',
  'shelf', 'shell', 'shelter', 'shift', 'shine', 'ship', 'shirt', 'shock', 'shoe', 'shoot',
  'shop', 'shore', 'short', 'should', 'shoulder', 'shout', 'show', 'shower', 'shut', 'sick',
  'side', 'sigh', 'sight', 'sign', 'signal', 'silent', 'silk', 'silly', 'silver', 'similar',
  'simple', 'since', 'sing', 'single', 'sink', 'sir', 'sister', 'sit', 'site', 'situation',
  'six', 'size', 'skate', 'sketch', 'ski', 'skill', 'skin', 'skirt', 'sky', 'slave',
  'sleep', 'slice', 'slide', 'slight', 'slim', 'slip', 'slope', 'slow', 'small', 'smart',
  'smell', 'smile', 'smoke', 'smooth', 'snake', 'snap', 'snow', 'so', 'soap', 'soccer',
  'social', 'society', 'sock', 'soft', 'soil', 'solar', 'soldier', 'solid', 'solve', 'some',
  'son', 'song', 'soon', 'sorrow', 'sort', 'soul', 'sound', 'soup', 'source', 'south',
  'space', 'spare', 'spark', 'speak', 'special', 'specific', 'speech', 'speed', 'spell', 'spend',
  'sphere', 'spill', 'spin', 'spirit', 'split', 'spoil', 'spoke', 'sponsor', 'spoon', 'sport',
  'spot', 'spray', 'spread', 'spring', 'square', 'stable', 'staff', 'stage', 'stain', 'stair',
  'stamp', 'stand', 'star', 'start', 'state', 'station', 'stay', 'steady', 'steak', 'steal',
  'steam', 'steel', 'steep', 'steer', 'stem', 'step', 'stick', 'still', 'sting', 'stir',
  'stock', 'stomach', 'stone', 'stop', 'store', 'storm', 'story', 'stove', 'straight', 'strange',
  'stream', 'street', 'stress', 'stretch', 'strict', 'strike', 'string', 'strip', 'stroke', 'strong',
  'struggle', 'student', 'studio', 'study', 'stuff', 'stupid', 'style', 'subject', 'submit', 'subtle',
  'suburb', 'succeed', 'such', 'sudden', 'suffer', 'sugar', 'suggest', 'suit', 'summer', 'sun',
  'super', 'supply', 'support', 'suppose', 'sure', 'surface', 'surprise', 'surround', 'survey', 'survive',
  'suspect', 'sweet', 'swim', 'swing', 'switch', 'symbol', 'system',
  // T
  'table', 'tackle', 'tail', 'take', 'tale', 'talent', 'talk', 'tall', 'tank', 'tape',
  'target', 'task', 'taste', 'tax', 'tea', 'teach', 'team', 'tear', 'technical', 'teen',
  'tell', 'temper', 'temple', 'ten', 'tend', 'tennis', 'tense', 'tent', 'term', 'terrible',
  'test', 'text', 'than', 'thank', 'that', 'the', 'their', 'them', 'theme', 'then',
  'theory', 'there', 'these', 'they', 'thick', 'thin', 'thing', 'think', 'third', 'thirty',
  'this', 'thorough', 'those', 'though', 'thought', 'thousand', 'threat', 'three', 'throat', 'through',
  'throw', 'thumb', 'thunder', 'ticket', 'tide', 'tie', 'tight', 'till', 'time', 'tin',
  'tiny', 'tip', 'tire', 'title', 'to', 'toast', 'today', 'toe', 'together', 'toilet',
  'token', 'told', 'tomato', 'tomorrow', 'tone', 'tongue', 'tonight', 'too', 'tool', 'tooth',
  'top', 'topic', 'total', 'touch', 'tough', 'tour', 'toward', 'tower', 'town', 'toy',
  'trace', 'track', 'trade', 'traffic', 'train', 'transfer', 'trap', 'travel', 'tray', 'treat',
  'tree', 'trend', 'trial', 'tribe', 'trick', 'trip', 'trouble', 'truck', 'true', 'truly',
  'trunk', 'trust', 'truth', 'try', 'tube', 'tune', 'turn', 'twelve', 'twenty', 'twice',
  'twin', 'two', 'type', 'typical',
  // U
  'ugly', 'ultimate', 'unable', 'uncle', 'under', 'understand', 'unfair', 'unhappy', 'uniform', 'union',
  'unique', 'unit', 'unite', 'universe', 'unknown', 'unless', 'until', 'up', 'upon', 'upper',
  'upset', 'urban', 'urge', 'us', 'use', 'used', 'useful', 'user', 'usual', 'utility',
  // V
  'vacation', 'valid', 'valley', 'value', 'van', 'variety', 'various', 'vast', 'vegetable', 'vehicle',
  'vendor', 'venture', 'verb', 'version', 'very', 'vessel', 'veteran', 'via', 'victim', 'victory',
  'video', 'view', 'village', 'vine', 'violin', 'virtual', 'virus', 'visible', 'vision', 'visit',
  'visual', 'vital', 'vivid', 'voice', 'volume', 'vote',
  // W
  'wage', 'wait', 'wake', 'walk', 'wall', 'wander', 'want', 'war', 'warm', 'warn',
  'wash', 'waste', 'watch', 'water', 'wave', 'way', 'weak', 'wealth', 'wear', 'weather',
  'web', 'wedding', 'week', 'weekend', 'weigh', 'welcome', 'well', 'west', 'wet', 'whale',
  'what', 'wheat', 'wheel', 'when', 'where', 'which', 'while', 'whisper', 'white', 'who',
  'whole', 'why', 'wide', 'wife', 'wild', 'will', 'win', 'wind', 'window', 'wine',
  'wing', 'winner', 'winter', 'wipe', 'wire', 'wise', 'wish', 'with', 'within', 'without',
  'witness', 'wolf', 'woman', 'wonder', 'wood', 'wooden', 'wool', 'word', 'work', 'worker',
  'world', 'worry', 'worth', 'would', 'wound', 'wrap', 'write', 'writer', 'wrong',
  // X
  'xenon', 'xylem',
  // Y
  'yard', 'year', 'yellow', 'yes', 'yesterday', 'yet', 'yield', 'you', 'young', 'your',
  'youth',
  // Z
  'zebra', 'zero', 'zigzag', 'zip', 'zone', 'zoo', 'zoom',
];

export const WORD_SET = new Set(WORDS);

// Index words by first letter for fast chain lookups.
export const BY_FIRST_LETTER = new Map();
for (const word of WORDS) {
  const first = word[0].toUpperCase();
  if (!BY_FIRST_LETTER.has(first)) BY_FIRST_LETTER.set(first, []);
  BY_FIRST_LETTER.get(first).push(word);
}

export function isKnownWord(word) {
  return WORD_SET.has(word.toLowerCase());
}

export function wordsStartingWith(letter) {
  return BY_FIRST_LETTER.get(letter.toUpperCase()) ?? [];
}

// Any playable word for a required start letter that also contains the spark.
export function findAnyWord(startLetter, sparkLetter, used) {
  for (const word of wordsStartingWith(startLetter)) {
    if (used.has(word)) continue;
    if (sparkLetter && !word.includes(sparkLetter.toLowerCase())) continue;
    return word;
  }
  return null;
}

// Seed words: common words ending on a friendly letter, so the chain can start.
export const SEED_WORDS = WORDS.filter(
  (w) => w.length >= 4 && w.length <= 6 && FRIENDLY_ENDINGS.has(w[w.length - 1].toUpperCase()),
);
